import { localeFromAcceptLanguage } from "@/lib/locale";
import { generateCalendarMonth } from "@/lib/utils/generateCalendar";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ year: string; month: string }> },
) {
    const { year: yearRaw, month: monthRaw } = await params;
    const year = parseInt(yearRaw, 10);
    const month = parseInt(monthRaw, 10);
    if (isNaN(year) || isNaN(month) || month < 1 || month > 12) {
        return Response.json({ error: "Bad request" }, { status: 400 });
    }

    const locale = localeFromAcceptLanguage(request.headers.get("accept-language"));

    return Response.json(generateCalendarMonth(year, month, locale), {
        headers: { "Content-Language": locale, Vary: "Accept-Language" },
    });
}
