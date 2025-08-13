import { useTranslation } from "react-i18next";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  const { t } = useTranslation("contact");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-3xl mx-auto">
        <div className="flex justify-center items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold">{t("title")}</h1>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-md mt-6 leading-normal text-center">
          {t("intro")}
        </p>

        <div className="mt-8 pt-20">
          <ContactForm />
        </div>

        <p className="text-center text-gray-600 dark:text-gray-300 mt-8">
          {t("alt_contact")}{" "}
          <a
            href="mailto:info@fantasiatelje.se"
            className="text-blue-600 dark:text-blue-400 underline"
          >
            info@fantasiatelje.se
          </a>
        </p>
      </section>
    </div>
  );
}
