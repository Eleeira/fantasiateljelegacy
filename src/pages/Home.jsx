import { Trans, useTranslation } from "react-i18next";
import logo2 from "../assets/logo2.png";
import logo5 from "../assets/logo5.png"

export default function Home() {
  useTranslation("home"); // namespace

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 text-center">
        <div className="flex justify-center items-center gap-2">
          <div className="flex items-center justify-center mb-20">
            <img
              src={logo2}
              alt="Fantasiateljé"
              className="w-auto h-auto object-contain hidden dark:block"
            />

            <img
              src={logo5}
              alt="Fantasiateljé"
              className="w-auto h-auto object-contain dark:hidden"
            />


          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-lg px-5 md:px-20 leading-relaxed">
          <Trans i18nKey="intro" ns="home" />
        </p>
      </section>
    </div>
  );
}