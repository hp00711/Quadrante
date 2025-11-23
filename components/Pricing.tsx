
import React from 'react';
import { CheckCircleIcon } from './IconComponents';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-100/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center mb-20 relative z-10">
          <h2 className="text-base font-bold leading-7 text-blue-600 uppercase tracking-widest">Investi nel futuro</h2>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Piani e Prezzi Trasparenti</h2>
          <p className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto">
            Soluzioni scalabili e competitive, pensate per il territorio.
          </p>
        </div>

        <div className="space-y-24 relative z-10">
          
          {/* MSP Pricing */}
          <div>
            <div className="flex items-center justify-center mb-12">
                <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-800 font-bold text-sm tracking-wide">MSP (Managed Service Provider)</span>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
              <PricingCard
                title="Per le Scuole"
                price="50€"
                period="/10 dispositivi /mese"
                features={["Aule digitali e gestione LIM", "Mobile Device Management (MDM)", "Filtri contenuti e sicurezza", "Backup e continuità didattica", "Supporto remoto continuo"]}
                highlight={false}
                buttonVariant="outline"
              />
              <PricingCard
                title="Per PMI e Studi"
                price="50€"
                period="/utente /mese"
                features={["Monitoraggio remoto continuo", "Sicurezza e backup dati", "Gestione M365/Google Workspace", "Supporto IT specializzato", "Reportistica periodica"]}
                highlight={false}
                buttonVariant="solid"
              />
            </div>
          </div>

          {/* Other Services Pricing */}
          <div className="pt-16 border-t border-slate-200">
            <h3 className="text-3xl font-bold text-slate-900 text-center mb-12">Servizi a consumo e Formazione</h3>
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
               <ServiceCard 
                  title="Assistenza On-Site" 
                  price="80€ /ora"
                  items={["Interventi tecnici diretti", "Installazione reti Wi-Fi", "Configurazioni hardware", "Preventivi personalizzati per progetti"]}
                  bg="bg-white"
               />
               <ServiceCard 
                  title="Formazione Digitale" 
                  price="da 50€"
                  items={["Corsi Pubblici: da 50€", "Corsi Certificati (ICDL): ~100€", "Corsi Aziendali: Preventivo", "Livelli base, intermedio e avanzato"]}
                  bg="bg-gradient-to-br from-indigo-50 to-white"
                  featured={true}
               />
               <ServiceCard 
                  title="Sportello Digitale" 
                  price="da 20€"
                  items={["Prestazione singola: 20€", "Pacchetto 3 servizi: 50€", "Supporto SPID, CIE, PagoPA", "Accesso servizi pubblici"]}
                  bg="bg-white"
               />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};


interface PricingCardProps {
    title: string;
    price: string;
    period: string;
    features: string[];
    highlight: boolean;
    buttonVariant: 'solid' | 'outline';
    tag?: string;
}

const PricingCard: React.FC<PricingCardProps> = ({ title, price, period, features, highlight, buttonVariant, tag }) => (
    <div className={`relative flex flex-col overflow-hidden rounded-3xl p-8 sm:p-10 transition-all duration-300 h-full ${highlight ? 'bg-slate-900 text-white shadow-2xl shadow-blue-900/40 ring-1 ring-slate-900' : 'bg-white text-slate-900 ring-1 ring-slate-200 shadow-xl'}`}>
        {tag && (
            <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                {tag}
            </div>
        )}
        <h4 className={`text-xl font-bold ${highlight ? 'text-blue-200' : 'text-blue-600'}`}>{title}</h4>
        <div className="mt-6 flex items-baseline gap-x-2">
            <span className={`text-5xl font-extrabold tracking-tight ${highlight ? 'text-white' : 'text-slate-900'}`}>{price}</span>
            <span className={`text-base font-medium ${highlight ? 'text-slate-400' : 'text-slate-500'}`}>{period}</span>
        </div>
        <ul className={`mt-8 space-y-4 text-sm leading-6 flex-1 ${highlight ? 'text-slate-300' : 'text-slate-600'}`}>
            {features.map(feature => (
                <li key={feature} className="flex gap-x-3 items-start">
                    <CheckCircleIcon className={`h-6 w-6 flex-none ${highlight ? 'text-blue-400' : 'text-blue-600'}`} />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
        <a href="#contact" onClick={(e) => {
              e.preventDefault();
              const targetElement = document.getElementById('contact');
              if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
              }
            }} 
            className={`mt-10 block w-full rounded-xl px-6 py-4 text-center text-base font-bold leading-6 shadow-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transform active:scale-95 ${
                buttonVariant === 'solid' 
                ? 'bg-blue-600 text-white hover:bg-blue-500 focus-visible:outline-blue-600 shadow-blue-500/30' 
                : 'bg-slate-100 text-slate-900 hover:bg-slate-200 ring-1 ring-inset ring-slate-200'
            }`}>
            Richiedi Preventivo
        </a>
    </div>
);

interface ServiceCardProps {
    title: string;
    items: string[];
    price: string;
    bg: string;
    featured?: boolean;
}
const ServiceCard: React.FC<ServiceCardProps> = ({title, items, price, bg, featured}) => (
    <div className={`${bg} p-8 rounded-3xl shadow-lg border ${featured ? 'border-indigo-100 ring-4 ring-indigo-50' : 'border-slate-100'} hover:-translate-y-1 transition-transform duration-300 flex flex-col h-full`}>
        <div className="mb-6">
            <h4 className="text-xl font-bold text-slate-900">{title}</h4>
            <p className="text-blue-600 font-bold text-lg mt-2">{price}</p>
        </div>
        <ul className="space-y-3 text-slate-600 flex-1">
            {items.map(item => (
                <li key={item} className="flex items-start text-sm">
                    <div className="flex-shrink-0 mt-1 mr-3">
                        <div className={`h-2 w-2 rounded-full ${featured ? 'bg-indigo-500' : 'bg-slate-400'}`}></div>
                    </div>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);


export default Pricing;
