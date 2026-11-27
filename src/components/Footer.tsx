import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { Facebook, MessageCircle, Send, Mail, Phone, MapPin } from "lucide-react"
import { useGetContactInfoQuery } from "../store/contactInfoApiSlice"
import { getSafeExternalUrl } from "../lib/sanitize"

const Footer = () => {
    const { t, i18n } = useTranslation();
    const { data: info } = useGetContactInfoQuery();
    const currentLang = i18n.language || "mm";

    return (
        <footer className="bg-foreground text-background/80 border-t border-background/10 relative overflow-hidden">
            {/* Ta'ang Land Government Emblem Corner Watermark Background */}
            <div
                className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 md:-bottom-10 md:-right-10 pointer-events-none select-none opacity-[0.08] transition-opacity"
                aria-hidden="true"
            >
                <img
                    src="/image.png"
                    alt=""
                    className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[340px] lg:h-[340px] object-contain"
                />
            </div>

            {/* Main Footer Content */}
            <div className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 mx-auto max-w-[1920px] py-10 sm:py-16 md:py-24 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-16">

                    {/* Column 1: Department Identity */}
                    <div className="flex flex-col gap-6 lg:col-span-1">
                        <div className="flex items-center gap-4">
                            <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-white/20 shrink-0">
                                <img loading="lazy" src="/photo_2026-03-09_14-35-44-removebg-preview.png" alt="Dept Seal" className="h-16 w-16 object-contain" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-background font-bold leading-tight tracking-tight uppercase text-sm">Immigration Department</span>
                                <span className="p-small text-primary">Ta'ang Land Government</span>
                            </div>
                        </div>
                        <p className="p-muted text-background/60 leading-relaxed">
                            The official portal for immigration services, news, and policy updates of the Ta'ang Land Government. Committed to transparency, and public service.
                        </p>
                        <div className="flex items-center gap-3">
                            {getSafeExternalUrl(info?.facebook) && (
                                <a href={getSafeExternalUrl(info?.facebook)!} target="_blank" rel="noopener noreferrer" className="h-10 w-10 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 hover:bg-primary hover:border-primary text-background/50 hover:text-background transition-all duration-300">
                                    <Facebook size={18} />
                                </a>
                            )}
                            {getSafeExternalUrl(info?.telegram) && (
                                <a href={getSafeExternalUrl(info?.telegram)!} target="_blank" rel="noopener noreferrer" className="h-10 w-10 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 hover:bg-primary hover:border-primary text-background/50 hover:text-background transition-all duration-300">
                                    <Send size={18} />
                                </a>
                            )}
                            {getSafeExternalUrl(info?.viber) && (
                                <a href={getSafeExternalUrl(info?.viber)!} target="_blank" rel="noopener noreferrer" className="h-10 w-10 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 hover:bg-primary hover:border-primary text-background/50 hover:text-background transition-all duration-300">
                                    <MessageCircle size={18} />
                                </a>
                            )}
                            {!info && [Facebook, Send, MessageCircle].map((Icon, idx) => (
                                <a key={idx} href="#" className="h-10 w-10 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 hover:bg-primary hover:border-primary text-background/50 hover:text-background transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="flex flex-col gap-8">
                        <h4 className="text-background p-small flex items-center gap-2">
                            Navigation Center
                            <span className="w-8 h-[1px] bg-primary"></span>
                        </h4>
                        <ul className="flex flex-col gap-4">
                            {["home", "activities", "services", "districts", "announcements", "help-center"].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item === "home" ? "" : item}`} className="text-sm font-semibold hover:text-primary transition-colors flex items-center group">
                                        <span className="w-0 group-hover:w-3 h-[1px] bg-primary transition-all duration-300 mr-0 group-hover:mr-2"></span>
                                        {t(`nav.${item === "help-center" ? "helpCenter" : item}`)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 & 4: Contact & Location */}
                    <div className="flex flex-col gap-8 lg:col-span-2">
                        <h4 className="text-background p-small flex items-center gap-2">
                            Contact Information
                            <span className="w-8 h-[1px] bg-primary"></span>
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {/* Left column: Location + Office Hours */}
                            <div className="flex flex-col gap-4">
                                <div className="flex gap-4">
                                    <div className="h-11 w-11 shrink-0 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 text-primary">
                                        <MapPin size={20} />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="p-small text-background/40">{t("footer.location")}</span>
                                        <span className="text-sm leading-relaxed text-background/60">
                                            {info ? (currentLang === 'mm' ? info.address_mm : info.address_en) : t("footer.address")}
                                        </span>
                                    </div>
                                </div>
                                {/* Office Hours */}
                                <div className="flex items-center gap-4 group">
                                    <div className="h-11 w-11 shrink-0 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 text-primary group-hover:bg-primary group-hover:text-background transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                                        </svg>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="p-small text-background/40">Office Hours</span>
                                        <span className="text-sm font-bold text-background/80 leading-snug">9:00 AM – 4:00 PM &nbsp;·&nbsp; Mon – Fri</span>
                                    </div>
                                </div>
                            </div>
                            {/* Right column: Phone + Email */}
                            <div className="flex flex-col gap-4">
                                <div className="flex items-center gap-4 group">
                                    <div className="h-11 w-11 shrink-0 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 text-primary group-hover:bg-primary group-hover:text-background transition-all">
                                        <Phone size={20} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="p-small text-background/40">{t("footer.phone")}</span>
                                        <span className="text-sm font-bold text-background/80 leading-snug">{info?.phone || "+95 9 123 456 789"}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="h-11 w-11 shrink-0 flex items-center justify-center rounded-sm bg-background/5 border border-background/10 text-primary group-hover:bg-primary group-hover:text-background transition-all">
                                        <Mail size={20} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="p-small text-background/40">{t("footer.email")}</span>
                                        <span className="text-sm font-bold text-background/80 leading-snug truncate max-w-[200px] sm:max-w-none">{info?.email || "[EMAIL_ADDRESS]"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar: Ethics & Copyright */}
            <div className="border-t border-background/10 py-6 sm:py-8 bg-black/20 relative z-10">
                <div className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 mx-auto max-w-[1920px] flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
                    <div className="p-small text-background/40 text-center md:text-left">
                        {t("footer.copyright")}
                    </div>
                    <div className="flex flex-col items-center md:flex-row md:items-center gap-2 md:gap-6 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-white/5 md:border-primary/20 md:pl-8 w-full md:w-auto">
                        <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 whitespace-nowrap">
                            DESIGNED & DEVELOPED BY
                        </span>
                        <div className="flex items-center gap-2 sm:gap-3">
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary px-2 py-0.5 bg-primary/5 rounded-sm border border-primary/10 shadow-sm">
                                MAI NAUNG NAUNG
                            </span>
                            <span className="text-white/10 font-bold text-[10px]">&</span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary px-2 py-0.5 bg-primary/5 rounded-sm border border-primary/10 shadow-sm">
                                MAI NAY LIN
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
