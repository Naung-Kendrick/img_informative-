import React, { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useGetAllStatisticsQuery } from "../store/statisticApiSlice";
import { Users, Home, CreditCard, Activity, Briefcase, MapPin, Map, Database, Globe, UserCheck, ShieldCheck, Heart, Landmark, Building2, Trees } from "lucide-react";

// Helper map for dynamic lucide icons
const IconMap: Record<string, React.ElementType> = {
    Users,
    Home,
    CreditCard,
    Activity,
    Briefcase,
    MapPin,
    Map,
    Database,
    Globe,
    UserCheck,
    ShieldCheck,
    Heart,
    Landmark,
    Building2,
    Trees
};

// Shared AudioContext - created once, resumed on first user interaction
let audioCtx: AudioContext | null = null;
let audioReady = false;
let lastTickProgress = 0;

const getAudioContext = (): AudioContext | null => {
    try {
        if (!audioCtx) {
            const AC = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
            if (!AC) return null;
            audioCtx = new AC();
        }
        return audioCtx;
    } catch {
        return null;
    }
};

// Resume AudioContext on first user click/tap/keydown (browser autoplay policy)
const resumeAudioOnInteraction = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const resume = () => {
        if (ctx.state === "suspended") {
            ctx.resume().then(() => {
                audioReady = true;
            });
        } else {
            audioReady = true;
        }
        // Remove listeners after first interaction
        document.removeEventListener("click", resume);
        document.removeEventListener("touchstart", resume);
        document.removeEventListener("keydown", resume);
    };

    if (ctx.state === "running") {
        audioReady = true;
    } else {
        document.addEventListener("click", resume, { once: false });
        document.addEventListener("touchstart", resume, { once: false });
        document.addEventListener("keydown", resume, { once: false });
    }
};

// Initialize on module load
resumeAudioOnInteraction();

const playTick = (progress: number) => {
    const ctx = getAudioContext();
    if (!ctx || !audioReady || ctx.state !== "running") return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    // Pitch rises as progress increases
    osc.type = "sine";
    osc.frequency.value = 800 + (progress * 400);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.start(now);
    osc.stop(now + 0.07);
};

const playFinishChime = () => {
    const ctx = getAudioContext();
    if (!ctx || !audioReady || ctx.state !== "running") return;

    const notes = [783.99, 1046.50]; // G5, C6
    notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.value = freq;

        const start = ctx.currentTime + (i * 0.1);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.1, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);

        osc.start(start);
        osc.stop(start + 0.5);
    });
};

let audioRefCount = 0;

// Custom CountUp Component
const CountUp = ({ end, duration = 2000, index = 0 }: { end: number, duration?: number, index?: number }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) observer.observe(countRef.current);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        // Reset tick tracking for first counter
        if (index === 0) {
            lastTickProgress = 0;
        }
        audioRefCount++;

        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Ease out expo function
            const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            setCount(Math.floor(easeOutProgress * end));

            // Play tick sound as numbers go up (only from first counter to avoid overlap)
            if (index === 0) {
                const timeSinceLastTick = progress - lastTickProgress;
                const threshold = 0.02 - (progress * 0.015);
                if (timeSinceLastTick >= Math.max(threshold, 0.005)) {
                    playTick(progress);
                    lastTickProgress = progress;
                }
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                setCount(end); // Ensure we end accurately
                audioRefCount--;
                if (audioRefCount <= 0) {
                    playFinishChime();
                }
            }
        };

        window.requestAnimationFrame(step);

        return () => {
            // Cleanup on unmount
        };
    }, [end, duration, isVisible, index]);

    return (
        <div ref={countRef}>
            {count.toLocaleString('en-US')}
        </div>
    );
};

export default function StatisticsSection() {
    const { t, i18n } = useTranslation();
    const { data: statistics, isLoading } = useGetAllStatisticsQuery();

    if (isLoading || !statistics || statistics.length === 0) {
        return null; // Return nothing if there are no stats or it is loading.
    }

    const currentLang = i18n.language || "mm";

    return (
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-y border-slate-800 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"></div>
                {/* Decorative map/grid pattern overlay */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
            </div>

            <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-12 mx-auto max-w-[1920px] relative z-10">
                <div className="text-center mb-8 sm:mb-10 md:mb-14 max-w-3xl mx-auto">
                    <h2 className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase mb-3">
                        {t("stats.reach")}
                    </h2>
                    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white padauk-bold mb-4 sm:mb-6">
                        {currentLang === 'mm' ? 'တအာင်းပြည် လူဦးရေ နှင့် မှတ်ပုံတင်ခြင်း စာရင်းများ' : 'Ta\'ang Land Population & Registration Statistics'}
                    </h1>
                    <div className="w-24 h-1 bg-primary/50 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5 w-full mx-auto">
                    {statistics.map((stat, idx) => {
                        const IconElement = IconMap[stat.icon] || Activity;
                        const title = currentLang === 'mm' ? stat.title_mm : stat.title_en;
                        const dateText = currentLang === 'mm' ? (stat.date_mm || stat.date_en) : (stat.date_en || stat.date_mm);

                        return (
                            <div key={stat._id} className="relative group perspective-1000 h-full">
                                {/* Hover Light effect */}
                                <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl -z-10"></div>

                                <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 p-3 sm:p-4 lg:p-5 rounded-2xl flex flex-col items-center text-center transform transition-transform duration-500 hover:-translate-y-2 group-hover:border-primary/30 h-full shadow-2xl justify-between">
                                    {/* Icon Slot */}
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-900/80 border border-slate-700 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-500 shadow-inner group-hover:shadow-primary/20 shrink-0">
                                        <IconElement size={24} className="text-primary sm:hidden" />
                                        <IconElement size={28} className="text-primary hidden sm:block" />
                                    </div>

                                    {/* Count / Number Slot */}
                                    <div className="h-9 sm:h-11 flex items-center justify-center text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-extrabold text-white tracking-tight font-sans drop-shadow-md tabular-nums">
                                        <CountUp end={stat.value} duration={2500 + (idx * 300)} index={idx} />
                                    </div>

                                    {/* Date Badge Slot */}
                                    <div className="h-6 flex items-center justify-center my-1 sm:my-1.5">
                                        {dateText ? (
                                            <div className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-wider bg-slate-900/60 px-2 py-0.5 rounded-full border border-slate-700/50 shadow-inner whitespace-nowrap">
                                                {t("stats.asOf")} {dateText}
                                            </div>
                                        ) : (
                                            <div className="h-full"></div>
                                        )}
                                    </div>

                                    {/* Title / Label Slot */}
                                    <div className="h-12 sm:h-14 flex items-center justify-center w-full mt-1">
                                        <h3 className="text-xs sm:text-sm lg:text-[13px] xl:text-[14px] font-bold text-slate-300 padauk-bold leading-tight group-hover:text-white transition-colors text-center line-clamp-2">
                                            {title}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
