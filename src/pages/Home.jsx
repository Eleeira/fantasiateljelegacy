// src/pages/Home.jsx
import logo2 from "../assets/logo2.png";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="p-8 text-center">
        <div className="flex justify-center items-center gap-2">
          <div className="flex items-center justify-center mb-40">
            <img
              src={logo2}
              alt="Fantasiateljé"
              className="w-auto h-auto object-contain"
            />
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-lg px-5 md:px-20 leading-relaxed">
          Hej där. Jag är Adina – frilansfotograf och översättare med förkärlek
          för landskap, konst och allt som får själen att darra till.<br/>
          Jag rör mig mellan bild och ord, med känsla för berättelser, stämningar
          och detaljer. Kulturella texter, kreativa samarbeten?
          Jag tar mig an dem som en vampyr på midnattsbal – med precision, passion
          och ett öga för det subtila. <br/>
          Jag jobbar med konstnärer, privatpersoner, kulturaktörer och andra
          fascinerande själar – alltid med skräddarsydd elegans och kaffe nära
          till hands. ☕<br/>
          Skriv för en kostnadsfri offert... innan gryningen kanske? <br/>
          <strong>OBSERVERA:</strong> EFTERSOM JAG NYLIGEN HAR FÅTT ETT ANONYMT HOT, ÄR NI VÄLKOMNA
          ATT KONTAKTA MIG DIREKT OM NI VILL SE MITT CV, YTTERLIGARE PORTFOLIO
          ELLER REFERENSER. JAG SVARAR GÄRNA PÅ ALLA ERA FRÅGOR! TACK SÅ MYCKET!
        </p>
      </section>
    </div>
  );
}
