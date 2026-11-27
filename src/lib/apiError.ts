/**
 * Safely extracts an error message from an unknown RTK Query or JavaScript error.
 */
export function getApiErrorMessage(err: unknown, fallback: string): string {
    if (err && typeof err === "object") {
        const maybeData = (err as { data?: unknown }).data;
        if (maybeData && typeof maybeData === "object" && "message" in maybeData) {
            const msg = (maybeData as { message?: unknown }).message;
            if (typeof msg === "string" && msg.trim()) {
                return msg;
            }
        }
        if ("message" in err) {
            const msg = (err as { message?: unknown }).message;
            if (typeof msg === "string" && msg.trim()) {
                return msg;
            }
        }
    }
    return fallback;
}
