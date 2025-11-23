
import React from 'react';
import { TestimonialsSection } from './ui/testimonials-with-marquee';

const testimonials = [
  {
    author: {
      name: "Lucia Bianchi",
      handle: "Dirigente Scolastico",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Lucia",
    },
    text: "Grazie a Quadrante, la gestione della nostra infrastruttura digitale è diventata semplice e sicura. Il supporto è sempre proattivo e i docenti si sentono finalmente sicuri.",
  },
  {
    author: {
      name: "Marco Rossi",
      handle: "Avvocato",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Marco",
    },
    text: "Da quando ci siamo affidati ai loro servizi MSP, la produttività è aumentata e non dobbiamo più preoccuparci di backup o minacce. Indispensabili.",
  },
  {
    author: {
      name: "Anna Verdi",
      handle: "Cittadina",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Anna",
    },
    text: "Lo sportello digitale è stato preziosissimo. Ho imparato a usare lo SPID e a fare pagamenti online in autonomia. Team paziente e preparatissimo.",
  },
  {
    author: {
      name: "Giovanni Esposito",
      handle: "Ristoratore",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Giovanni",
    },
    text: "Avevamo problemi costanti con il Wi-Fi del locale. Quadrante ha rifatto l'infrastruttura e ora i clienti volano. Servizio eccellente.",
  },
  {
    author: {
      name: "Elena Costa",
      handle: "Insegnante",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Elena",
    },
    text: "I corsi di formazione sono chiarissimi. Finalmente uso la LIM con confidenza e riesco a coinvolgere gli studenti come volevo.",
  },
  {
    author: {
      name: "Roberto Ferri",
      handle: "Pensionato",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Roberto",
    },
    text: "Pensavo di essere troppo vecchio per la tecnologia, ma allo sportello sono stati gentilissimi. Ora videochiamo i miei nipoti ogni giorno.",
  },
  {
    author: {
      name: "Sara Neri",
      handle: "Startupper",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Sara",
    },
    text: "Cercavo un partner IT locale ma con competenze enterprise. L'infrastruttura cloud scalabile che hanno progettato è perfetta per la nostra crescita.",
  },
  {
    author: {
      name: "Luca Moretti",
      handle: "Studente Universitario",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Luca",
    },
    text: "Ho preso la certificazione ECDL grazie ai loro corsi intensivi. Molto utili per il CV e spiegati davvero bene.",
  },
  {
    author: {
      name: "Giulia Rizzo",
      handle: "Architetto",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Giulia",
    },
    text: "Backup automatici e sicurezza top. Non ho più il terrore di perdere i file di progetto. Dormo sonni tranquilli.",
  },
  {
    author: {
      name: "Antonio De Luca",
      handle: "Preside",
      avatar: "https://api.dicebear.com/8.x/avataaars/svg?seed=Antonio",
    },
    text: "Un partner affidabile per la digitalizzazione complessa della nostra scuola. Hanno capito subito le nostre esigenze specifiche.",
  }
];

const Testimonials: React.FC = () => {
  return (
    <div id="testimonials" className="bg-gray-50">
      <TestimonialsSection
        title="Dicono di Noi"
        description="La soddisfazione dei nostri clienti è la nostra migliore referenza. Scopri le storie di chi ha scelto di innovare con noi."
        testimonials={testimonials}
      />
    </div>
  );
};

export default Testimonials;
