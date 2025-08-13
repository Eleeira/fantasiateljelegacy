import { useTranslation, Trans } from "react-i18next";

export default function About() {
  const { t } = useTranslation("about");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-5xl mx-auto"> {/* ← più largo */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <h1 className="text-4xl font-bold text-center">{t("title")}</h1>
        </div>
        
        <article className="prose prose-zinc dark:prose-invert md:prose-lg lg:prose-xl mx-auto max-w-none px-4 sm:px-6 lg:px-8">
          <div className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed text-left space-y-6">
            <p><Trans i18nKey="who" ns="about" /></p>
            <p><Trans i18nKey="how" ns="about" /></p>
            <p><Trans i18nKey="lang" ns="about" /></p>
          </div>
        </article>
      </section>
    </div>
  );
}
