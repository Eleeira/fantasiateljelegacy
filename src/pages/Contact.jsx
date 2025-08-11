import ContactForm from "../components/ContactForm";
import Candle from "../components/Candle";

export default function Contact() {
  return (
    <section className="p-8 max-w-2xl mx-auto">
     

     <div className="flex justify-center items-center gap-4 mb-4">
               
               <h1 className="text-4xl font-bold">KONTAKTA MIG</h1>
               
             </div>
     

      <p className=" text-gray-700 mt-20 mb-10">
      Vill du samarbeta, boka en tjänst eller bara ställa en fråga?
      Fyll i formuläret nedan eller skriv direkt till mig!
      </p>

      <ContactForm />

   
    </section>
  );
}
