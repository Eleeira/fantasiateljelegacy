import { useTranslation } from "react-i18next";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import before from "../assets/images/plate0.webp";
import after from "../assets/images/plate.png";



export default function Portfolio() {
  const { t } = useTranslation("portfolio"); // namespace: "portfolio"

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-6xl mx-auto">
        <div className="flex justify-center items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold">{t("title")}</h1>
        </div>

        <p className="text-gray-600 mb-6 mt-20 text-center whitespace-pre-line">
          {t("intro")}
        </p>

        {/* 👉 BEFORE/AFTER SLIDER */}
        <div className="mb-12 pt-20 pb-20">
          <BeforeAfterSlider
            beforeSrc={before}
            afterSrc={after}
            alt={t("beforeAfterAlt")}
          />
        </div>

        
      </section>
    </div>
  );
}
