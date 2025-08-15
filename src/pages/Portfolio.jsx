import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import BeforeAfterCarousel from "../components/BeforeAfterCarousel";

export default function Portfolio() {
  const { t } = useTranslation("portfolio");

  const allImgs = import.meta.glob("../assets/portfolio/*.{png,jpg,jpeg,webp,avif}", {
    eager: true,
    import: "default",
  });

  const items = useMemo(() => {
    // Raggruppa per basename: "<base>_(before|after).ext"
    const byBase = {};
    Object.entries(allImgs).forEach(([path, url]) => {
      const m = path.match(/(?:^|\/)([^\/]+)_(before|after)\.(png|jpe?g|webp|avif)$/i);
      if (!m) return;
      const [, base, kind] = m;
      byBase[base] ??= {};
      byBase[base][kind.toLowerCase()] = url;
    });

    // Costruisci items completi, ordinati per base
    return Object.keys(byBase)
      .sort((a, b) => a.localeCompare(b))
      .map((base, i) => {
        const pair = byBase[base];
        if (!pair.before || !pair.after) {
          // eslint-disable-next-line no-console
          console.warn(`[Portfolio] Coppia incompleta per "${base}"`, pair);
          return null;
        }
        return {
          key: base,
          before: pair.before,
          after: pair.after,
          alt: t("beforeAfterAlt", { index: i + 1, base }),
          title: t(`items.${base}.title`, base),         // es. "items.plate.title"
          location: t(`items.${base}.location`, ""),     // es. "items.plate.location"
          ratio: "3 / 2",
        };
      })
      .filter(Boolean);
  }, [t, allImgs]);

  // Debug
  // eslint-disable-next-line no-console
  console.log("[Portfolio] Slides:", items.length, items.map(s => s.key));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-6xl mx-auto">
        <div className="flex justify-center items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold">{t("title")}</h1>
        </div>

        <p className="text-gray-600 mb-6 mt-20 text-center whitespace-pre-line">
          {t("intro")}
        </p>

        <div className="mb-12 pt-20 pb-20">
          {items.length > 0 ? (
            <BeforeAfterCarousel items={items} />
          ) : (
            <div className="text-center text-sm text-gray-500">
              {t("noPairsFound", "Nessuna coppia trovata. Nominare i file come <nome>_before.* e <nome>_after.*")}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
