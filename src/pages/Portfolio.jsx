import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import BeforeAfterSlider from "../components/BeforeAfterSlider";

export default function Portfolio() {
  const { t } = useTranslation("portfolio");

  // ⚠️ Assicurati che il path punti davvero alla tua cartella immagini:
  // Se i file stanno in: src/assets/portfolio/..., e questo file è in: src/pages/Portfolio.jsx,
  // allora il path relativo qui sotto è corretto.
  const allImgs = import.meta.glob("../assets/portfolio/*.{png,jpg,jpeg,webp,avif}", {
    eager: true,
    import: "default",
  });

  const pairs = useMemo(() => {
    // Raggruppa per basename (es. "plate_before.webp" e "plate_after.webp" -> "plate")
    // Pattern: "<basename>_(before|after).ext"
    const byBase = {};
    Object.entries(allImgs).forEach(([path, url]) => {
      const m = path.match(/(?:^|\/)([^\/]+)_(before|after)\.(png|jpe?g|webp|avif)$/i);
      if (!m) {
        // Se non segue la convenzione, non entra nelle coppie
        // Esempio: "plate0.webp" e "plate.png" non verranno accoppiati.
        return;
      }
      const [, base, kind] = m;
      byBase[base] ??= {};
      byBase[base][kind.toLowerCase()] = url;
    });

    // Avvisa se manca una metà
    Object.entries(byBase).forEach(([base, obj]) => {
      if (!obj.before || !obj.after) {
        // eslint-disable-next-line no-console
        console.warn(`[Portfolio] Coppia incompleta per "${base}":`, obj);
      }
    });

    // Costruisci l’array finale, filtrando coppie complete e ordinando per base
    return Object.keys(byBase)
      .sort((a, b) => a.localeCompare(b))
      .map((base, idx) => ({
        key: base,
        before: byBase[base].before,
        after: byBase[base].after,
        alt: t("beforeAfterAlt", { index: idx + 1, base }),
      }))
      .filter(p => p.before && p.after);
  }, [t, allImgs]);

  // Debug veloce: quante coppie ha trovato?
  // eslint-disable-next-line no-console
  console.log("[Portfolio] Coppie trovate:", pairs.length, pairs.map(p => p.key));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-6xl mx-auto">
        <div className="flex justify-center items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold">{t("title")}</h1>
        </div>

        <p className="text-gray-600 mb-6 mt-20 text-center whitespace-pre-line">
          {t("intro")}
        </p>

        <div className="mb-12 pt-20 pb-20 space-y-16">
          {pairs.map((p) => (
            <BeforeAfterSlider
              key={p.key}                // chiave unica stabile
              beforeSrc={p.after}
              afterSrc={p.before}
              alt={p.alt}
              initial={0.5}
              ratio="3 / 2"
            />
          ))}

          {/* Se non trova coppie, mostra un messaggio utile */}
          {pairs.length === 0 && (
            <div className="text-center text-sm text-gray-500">
              {t("noPairsFound", "Nessuna coppia trovata. Assicurati di nominare i file come <nome>_before.* e <nome>_after.*")}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
