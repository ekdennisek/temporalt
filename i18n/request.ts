import { getRequestConfig } from "next-intl/server";
import { headers } from "next/headers";
import { localeFromAcceptLanguage } from "../lib/locale";

export default getRequestConfig(async () => {
    const locale = localeFromAcceptLanguage((await headers()).get("accept-language"));
    return {
        locale,
        messages: (await import("../messages/sv.json")).default,
    };
});
