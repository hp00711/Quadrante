
import React from 'react';
import { Building2, Users, Heart, Clock } from 'lucide-react';

const stats = [
  {
    id: 1,
    name: 'Scuole e PMI Partner',
    value: '10+',
    icon: Building2,
    description: 'Collaborazioni attive'
  },
  {
    id: 2,
    name: 'Cittadini Formati',
    value: '300+',
    icon: Users,
    description: 'Competenze digitali'
  },
  {
    id: 3,
    name: 'Tasso di Soddisfazione',
    value: '98,5%',
    icon: Heart,
    description: 'Utenti soddisfatti'
  },
  {
    id: 4,
    name: 'Ore di Supporto',
    value: '2300+',
    icon: Clock,
    description: 'Assistenza erogata'
  },
];

const Stats: React.FC = () => {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 py-24 sm:py-32">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      
      {/* Background decorative gradient */}
      <div className="absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]" aria-hidden="true">
        <div className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#3b82f6] to-[#6366f1] opacity-20" style={{ clipPath: 'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)' }}></div>
      </div>
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl lg:max-w-none text-center mb-16 lg:mb-24">
           <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">I numeri di Quadrante</h2>
           <p className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto">L'impatto concreto del nostro ecosistema sul territorio, misurato giorno per giorno.</p>
        </div>
        
        <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="mx-auto flex w-full max-w-xs flex-col gap-y-4 items-center group">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/5 transition-all duration-500 group-hover:bg-blue-600 group-hover:scale-110 ring-1 ring-white/10 group-hover:ring-blue-400 shadow-2xl backdrop-blur-sm">
                    <stat.icon className="h-9 w-9 text-blue-200 group-hover:text-white transition-colors" />
                </div>
                <dt className="text-base leading-7 text-slate-400 font-medium uppercase tracking-wider text-xs mt-2">{stat.name}</dt>
                <dd className="order-first text-5xl font-bold tracking-tight text-white sm:text-6xl drop-shadow-md bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
                  {stat.value}
                </dd>
                <p className="text-sm text-slate-500 group-hover:text-slate-300 transition-colors duration-300">{stat.description}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Stats;
