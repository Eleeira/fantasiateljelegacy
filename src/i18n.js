import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";



const BASE = import.meta.env.BASE_URL || "/";

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "sv",
    supportedLngs: ["sv", "it", "en"],
    ns: ["common","about", "home", "portfolio", "prices", "contact", "contactForm", "modal"],
    ns: ["common"],
    defaultNS: "common",
    load: "languageOnly",
    debug: false,
    interpolation: { escapeValue: false },
    detection: { order: ["localStorage", "navigator", "htmlTag"], caches: ["localStorage"] },
    backend: {
      

      loadPath: `${BASE}locales/{{lng}}/{{ns}}.json`
    },
    react: { useSuspense: false }
  });

export default i18n;
