import ContactForm from "../components/ContactForm";
import Candle from "../components/Candle";

export default function Contact() {
  return (
    <section className="p-8 max-w-2xl mx-auto">
     

     <div className="flex justify-center items-center gap-4 mb-4">
               <Candle />
               <h1 className="text-4xl font-bold">KONTAKTA MIG!</h1>
               <Candle />
             </div>
     

      <p className="mb-6 text-gray-700 mt-20 mb-20">
        Vuoi collaborare, prenotare uno shooting o semplicemente fare una domanda?
        Compila il modulo qui sotto o scrivimi direttamente.
      </p>

      <ContactForm />

   
    </section>
  );
}
