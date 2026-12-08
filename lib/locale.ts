/** BCP 47 locale tag used when the browser locale cannot be determined */
export const FALLBACK_LOCALE = "sv-SE";

/**
 * Picks the preferred locale from an Accept-Language header value.
 * Entries are ranked by their q-value (ties keep header order); wildcards, q=0 entries
 * and tags that Intl rejects or doesn't support are skipped. Falls back to FALLBACK_LOCALE.
 */
export function localeFromAcceptLanguage(header: string | null | undefined): string {
    if (!header) return FALLBACK_LOCALE;

    const candidates = header
        .split(",")
        .map((entry) => {
            const [tag, ...params] = entry.trim().split(";");
            const qParam = params.find((p) => p.trim().startsWith("q="));
            const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1;
            return { tag: tag.trim(), q: isNaN(q) ? 0 : q };
        })
        .filter(({ tag, q }) => tag && tag !== "*" && q > 0)
        .sort((a, b) => b.q - a.q);

    for (const { tag } of candidates) {
        try {
            const [supported] = Intl.DateTimeFormat.supportedLocalesOf(tag);
            if (supported) return supported;
        } catch {
            // Malformed tag: RangeError from Intl, try the next one
        }
    }

    return FALLBACK_LOCALE;
}
