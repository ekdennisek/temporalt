import { describe, it, expect } from "@jest/globals";
import { generateCalendar, generateCalendarMonth } from "../utils/generateCalendar";

describe("generateCalendarMonth", () => {
    it("wraps the weeks with the year and the month's number and name", () => {
        const result = generateCalendarMonth(2026, 12, "sv-SE");

        expect(result.year).toBe(2026);
        expect(result.monthNumber).toBe(12);
        expect(result.monthName).toBe("december");
        expect(result.weeks).toEqual(generateCalendar(2026, 12));
    });

    it("localizes the month name", () => {
        expect(generateCalendarMonth(2026, 3, "sv-SE").monthName).toBe("mars");
        expect(generateCalendarMonth(2026, 3, "en-GB").monthName).toBe("March");
        expect(generateCalendarMonth(2026, 3, "de-DE").monthName).toBe("März");
    });
});
