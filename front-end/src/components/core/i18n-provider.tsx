import { ReactNode, useEffect } from "react";
import { use as initI18n } from "i18next";
import { logger } from "@/lib/default-logger";
import { useTranslation, initReactI18next } from "react-i18next";
import { useSettings } from "@/store/settings-provider/hooks";
import { en } from "@/locales/en";

initI18n(initReactI18next).init({
    debug: false,
    ns: Object.keys(en),
    defaultNS: "common",
    fallbackNS: "common",
    fallbackLng: "en",
    resources: {
        en
    },
}).catch((error: unknown) => {
    logger.error("[I18nProvider] Failed to initialize i18n", error);
})

const I18nProvider = ({ children }: { children: ReactNode }) => {
    const { i18n } = useTranslation()
    const { settings } = useSettings()

    useEffect(() => {
        if (settings) {
            i18n.changeLanguage(settings.language).catch(() => {
                logger.error(`[I18nProvider] Failed to change language to ${settings.language}`);
            });
        }
    }, [i18n, settings])
    return (
        <>
            {
                children
            }
        </>
    )
}

export default I18nProvider