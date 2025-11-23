
import React from 'react';
import { CheckCircleIcon } from './IconComponents';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 sm:mb-24">
          <h2 className="text-base font-bold leading-7 text-blue-600 uppercase tracking-widest">Visione & Missione</h2>
          <p className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Una Piattaforma Territoriale Unica</p>
          <p className="mt-6 text-xl leading-8 text-slate-600 max-w-3xl mx-auto">
            Trasformare il quartiere in un ecosistema digitale condiviso, connettendo scuole, PMI e cittadini.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
             <div className="prose prose-lg text-slate-600">
                <p className="leading-relaxed">
                  <span className="font-bold text-slate-900 text-xl">Quadrante</span> offre servizi IT gestiti, formazione e supporto in un'unica piattaforma. Creiamo un circolo virtuoso che riduce il divario digitale, crea occupazione e attrae investimenti.
                </p>
                <p className="leading-relaxed">
                  Il nostro modello contribuisce attivamente agli obiettivi dell'Agenda 2030 dell'ONU, in particolare Istruzione di Qualità (4), Innovazione (9) e Riduzione delle Disuguaglianze (10).
                </p>
             </div>
             
             <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Visione e Opportunità</h3>
                <ul className="space-y-4">
                  {[
                      { title: "Scalabilità", desc: "Crescita regionale tramite bandi PNRR." },
                      { title: "Espansione", desc: "Nuovi settori per i servizi MSP." },
                      { title: "Certificazione & Inclusione", desc: "Più cittadini competenti e hub per l'innovazione." }
                  ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                          <div className="flex-none mt-1 text-blue-600">
                             <CheckCircleIcon className="w-6 h-6" />
                          </div>
                          <div>
                             <span className="font-bold text-slate-900 block">{item.title}</span>
                             <span className="text-slate-600 text-sm leading-relaxed">{item.desc}</span>
                          </div>
                      </li>
                  ))}
                </ul>
             </div>
          </div>
          
          <div className="relative lg:h-auto">
             {/* Decorative blobs */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-2000"></div>

            <div className="relative bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 p-8 sm:p-12 overflow-hidden transform transition-transform duration-500">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <h3 className="text-3xl font-bold text-slate-900 mb-8">
                    Perché <span className="text-blue-600">San Liberale?</span>
                </h3>
                <div className="space-y-8">
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                     <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg flex-shrink-0">1</div>
                     <div>
                        <h4 className="font-bold text-slate-900">Domanda reale di aiuto</h4>
                        <p className="text-slate-600 text-sm mt-1">Lo sportello risponde a un bisogno reale e quotidiano del quartiere.</p>
                     </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                     <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg flex-shrink-0">2</div>
                     <div>
                        <h4 className="font-bold text-slate-900">Tanti piccoli negozi e PMI</h4>
                        <p className="text-slate-600 text-sm mt-1">Realtà prive di un tecnico IT fisso, ideali per i nostri servizi.</p>
                     </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                     <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold text-lg flex-shrink-0">3</div>
                     <div>
                        <h4 className="font-bold text-slate-900">Quartiere in trasformazione</h4>
                        <p className="text-slate-600 text-sm mt-1">Disponibilità di spazi pubblici riconvertibili in punti digitali.</p>
                     </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                     <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold text-lg flex-shrink-0">4</div>
                     <div>
                        <h4 className="font-bold text-slate-900">Posizione strategica</h4>
                        <p className="text-slate-600 text-sm mt-1">Ben collegato al centro e alle zone industriali.</p>
                     </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
