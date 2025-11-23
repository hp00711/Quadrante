
import React from 'react';

const teamMembers = [
  {
    name: 'Hoan Piaser',
    role: 'Founder & CEO',
    description: 'Visione strategica e sviluppo del business, con un focus sulla creazione di ecosistemi digitali sostenibili per il territorio.',
    imageUrl: `https://api.dicebear.com/8.x/avataaars/svg?seed=Hoan&top=shortHair&facialHair=beardMedium&clotheType=blazerShirt`,
  },
  {
    name: 'Nicolò Martorana',
    role: 'CTO & Lead MSP',
    description: 'Responsabile delle infrastrutture IT e dei servizi gestiti, garantisce sicurezza, efficienza e continuità operativa ai nostri partner.',
    imageUrl: `https://api.dicebear.com/8.x/avataaars/svg?seed=NicoloMartorana`,
  },
  {
    name: 'Matteo Andreuzza',
    role: 'Head of Training & Support',
    description: 'Guida i programmi di formazione e lo sportello digitale, con la passione di rendere la tecnologia accessibile a tutti i cittadini.',
    imageUrl: `https://api.dicebear.com/8.x/avataaars/svg?seed=MatteoAndreuzza`,
  },
];

const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 lg:py-32 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-base font-bold leading-7 text-blue-600 uppercase tracking-widest">Le Persone</h2>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">Il Team di Quadrante</h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
             Esperti appassionati che lavorano ogni giorno per connettere il quartiere al futuro.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="group relative flex flex-col items-center text-center bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:-translate-y-2">
              <div className="relative w-40 h-40 mb-8 rounded-full overflow-hidden ring-4 ring-slate-50 group-hover:ring-blue-100 transition-all">
                 <img className="w-full h-full object-cover bg-slate-100" src={member.imageUrl} alt={member.name} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-6 text-sm uppercase tracking-widest mt-2">{member.role}</p>
              <p className="text-slate-600 leading-relaxed text-base">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
