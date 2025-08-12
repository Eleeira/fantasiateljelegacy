import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";

// Vite setta questa variabile in base alla tua config (es. "/fantasiatelje/")
const BASE = import.meta.env.BASE_URL || "/";

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "sv",
    supportedLngs: ["sv", "it", "en"],
    ns: ["common","about"],
    ns: ["common"],
    defaultNS: "common",
    load: "languageOnly",
    debug: false,
    interpolation: { escapeValue: false },
    detection: { order: ["localStorage", "navigator", "htmlTag"], caches: ["localStorage"] },
    backend: {
      // 👇 carica da /fantasiatelje/locales/... in prod, e da /locales/... in dev
      loadPath: `${BASE}locales/{{lng}}/{{ns}}.json`
    },
    react: { useSuspense: true }
  });

export default i18n;