// src/pages/About.jsx
import { useTranslation, Trans } from "react-i18next";

export default function About() {
  const { t } = useTranslation("about"); // usa il namespace "about"

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-3xl mx-auto">
        <div className="flex justify-center items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold">{t("title")}</h1>
        </div>

        <div className="text-gray-600 dark:text-gray-300 text-md leading-relaxed text-center px-10 pt-10 space-y-6">
          <p><Trans i18nKey="who" ns="about" /></p>
          <p><Trans i18nKey="how" ns="about" /></p>
          <p><Trans i18nKey="lang" ns="about" /></p>
        </div>
      </section>
    </div>
  );
}
