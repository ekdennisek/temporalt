import { describe, it, expect } from "@jest/globals";
import { FALLBACK_LOCALE, localeFromAcceptLanguage } from "../locale";

describe("localeFromAcceptLanguage", () => {
    it("falls back when the header is missing or empty", () => {
        expect(localeFromAcceptLanguage(null)).toBe(FALLBACK_LOCALE);
        expect(localeFromAcceptLanguage(undefined)).toBe(FALLBACK_LOCALE);
        expect(localeFromAcceptLanguage("")).toBe(FALLBACK_LOCALE);
        expect(localeFromAcceptLanguage("  ")).toBe(FALLBACK_LOCALE);
    });

    it("uses a single tag", () => {
        expect(localeFromAcceptLanguage("en-GB")).toBe("en-GB");
    });

    it("picks the first tag when q-values are equal or absent", () => {
        expect(localeFromAcceptLanguage("en-US, sv-SE")).toBe("en-US");
    });

    it("picks the tag with the highest q-value", () => {
        expect(localeFromAcceptLanguage("en-US;q=0.5, sv-SE;q=0.9")).toBe("sv-SE");
        expect(localeFromAcceptLanguage("sv-SE;q=1.0, en-SE;q=0.9")).toBe("sv-SE");
    });

    it("skips wildcards and q=0 entries", () => {
        expect(localeFromAcceptLanguage("*")).toBe(FALLBACK_LOCALE);
        expect(localeFromAcceptLanguage("*, de-DE;q=0.8")).toBe("de-DE");
        expect(localeFromAcceptLanguage("en-US;q=0, de-DE;q=0.5")).toBe("de-DE");
    });

    it("skips malformed tags", () => {
        expect(localeFromAcceptLanguage("not a locale!, fr-FR")).toBe("fr-FR");
        expect(localeFromAcceptLanguage("@@@")).toBe(FALLBACK_LOCALE);
    });

    it("canonicalizes casing", () => {
        expect(localeFromAcceptLanguage("EN-us")).toBe("en-US");
    });
});
