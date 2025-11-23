
import React from 'react';
import { ComputerDesktopIcon, AcademicCapIcon, LifebuoyIcon } from './IconComponents';
import { Sparkles } from 'lucide-react';

const services = [
  {
    name: 'Servizi IT Gestiti (MSP)',
    description: 'Monitoraggio remoto continuo, sicurezza avanzata e interventi on-site ottimizzati. Una gestione proattiva che riduce costi e tempi morti.',
    icon: ComputerDesktopIcon,
    color: 'bg-blue-600'
  },
  {
    name: 'Formazione Digitale',
    description: 'Corsi pratici per docenti, dipendenti e cittadini (inclusi over 50). Livelli base, intermedio, avanzato e certificazioni riconosciute.',
    icon: AcademicCapIcon,
    color: 'bg-indigo-600'
  },
  {
    name: 'Sportello Digitale',
    description: 'Facilitiamo l\'accesso ai servizi pubblici digitali (SPID, CIE, IO App, PagoPA) supportando i cittadini nella configurazione.',
    icon: LifebuoyIcon,
    color: 'bg-sky-500'
  },
  {
    name: 'Agenda 2030',
    description: 'Allineamento agli SDG 4, 9 e 10: Istruzione di qualità, Innovazione e Riduzione delle disuguaglianze tramite l\'inclusione digitale.',
    icon: Sparkles,
    color: 'bg-violet-600'
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-blue-100/30 blur-3xl"></div>
          <div className="absolute bottom-[10%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-100/30 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-base font-bold uppercase tracking-wider text-blue-600">Cosa offriamo</h2>
          <p className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Valore concreto per il territorio
          </p>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Un ecosistema integrato di servizi per connettere, proteggere e formare.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={service.name} className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-slate-100 hover:border-blue-200 overflow-hidden h-full flex flex-col">
              <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 p-8 flex flex-col h-full">
                <div className={`flex items-center justify-center h-16 w-16 rounded-2xl ${service.color} text-white mb-6 shadow-lg shadow-blue-900/10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-6 mb-3 group-hover:text-blue-700 transition-colors">{service.name}</h3>
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 text-base">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
