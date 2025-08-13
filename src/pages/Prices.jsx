import { Trans, useTranslation } from "react-i18next";

export default function Prices() {
  const { t } = useTranslation("prices");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-3xl mx-auto">
        <div className="flex justify-center items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold text-center">{t("title")}</h1>
        </div>

        <div className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-7 sm:leading-8 text-left px-4 sm:px-6 md:px-10 pt-10 space-y-10">
          <p><Trans i18nKey="retouch" ns="prices" /></p>
          <p><Trans i18nKey="social" ns="prices" /></p>
          <p><Trans i18nKey="trans_se_it" ns="prices" /></p>
          <p><Trans i18nKey="trans_en_it" ns="prices" /></p>
          <p><Trans i18nKey="proof_en_it" ns="prices" /></p>
          <p><Trans i18nKey="custom" ns="prices" /></p>
        </div>
      </section>
    </div>
  );
}
