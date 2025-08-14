// src/components/Footer.jsx
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-200 dark:bg-[#381912] mt-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-300">
        <p>
          &copy; {new Date().getFullYear()} {t("footer.text")}
        </p>
        <div className="space-x-4 mt-2 md:mt-0">
          <a
            href="https://www.instagram.com/josefsdotterfotografi"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://linkedin.com/in/adadigitalservices"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:info@fantasiatelje.se"
            className="hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
