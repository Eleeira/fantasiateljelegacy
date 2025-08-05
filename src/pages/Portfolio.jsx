import BeforeAfterSlider from "../components/BeforeAfterSlider";
import before from "../assets/images/plate0.webp";
import after from "../assets/images/plate.png";
import LightroomEmbed from "../components/LightroomEmbed";
import Candle from "../components/Candle";

export default function Portfolio() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 max-w-6xl mx-auto">

<div className="flex justify-center items-center gap-4 mb-4">
          <Candle />
          <h1 className="text-4xl font-bold">PORTFOLIO</h1>
          <Candle />
        </div>



        <p className="text-gray-600 mb-6 mt-20 text-center">
          Fotografi, mitt eviga ögonblick av mörker och ljus.
Jag är fotograf, specialiserad på landskapens poesi, svartvit magi, konstnärlig bildproduktion och – förstås – bildredigering med fingertoppskänsla. Basen är Stockholm, men min blick vandrar fritt.<br/>
Här finner du ett urval av mina verk, min vision – min konstnärliga själ på bild.
Jag är tillgänglig för samarbeten med kulturella aktörer, frilansare och andra kreativa varelser som vet att uppskatta skönhet när de ser den.
        </p>

        {/* 👉 BEFORE/AFTER SLIDER */}
        <div className="mb-12 pt-20 pb-20">
          <BeforeAfterSlider
            beforeSrc={before}
            afterSrc={after}
            alt="Editing fotografico"
          />
        </div>

        {/* GALLERIA FINTA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="aspect-square bg-gray-200 flex items-center justify-center text-gray-500 text-xl font-semibold rounded"
            >
              Foto {n}
            </div>
          ))}
        </div>

      <div className="mb-12 pt-20 pb-20">     
          <LightroomEmbed url="https://.adobe.ly/47caJR6" />
          </div>


      </section>
    </div>
  );
}
