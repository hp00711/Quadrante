
import React from 'react';
import { ChevronRightIcon } from './IconComponents';

const Hero: React.FC = () => {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-white min-h-[90vh] flex items-center">
      {/* Decorative background */}
      <svg
        className="absolute inset-0 -z-10 h-full w-full stroke-slate-200/50 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid-pattern"
            width={80}
            height={80}
            x="50%"
            y={-1}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill="url(#grid-pattern)" />
      </svg>
      
      <div className="absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)] animate-pulse-slow" aria-hidden="true">
        <div className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-20" style={{ clipPath: 'polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-24 sm:py-32 lg:py-40 text-center relative">
            <div className="hidden sm:mb-10 sm:flex sm:justify-center">
                <div className="relative rounded-full px-4 py-1.5 text-sm leading-6 text-slate-600 ring-1 ring-slate-900/10 hover:ring-blue-600/30 bg-white/60 backdrop-blur-sm transition-all hover:bg-white shadow-sm">
                  Il futuro digitale è arrivato a San Liberale. <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="font-semibold text-blue-600 ml-1"><span className="absolute inset-0" aria-hidden="true"></span>Scopri di più <span aria-hidden="true">&rarr;</span></a>
                </div>
            </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 mb-8">
            <span className="block mb-2">Quadrante</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-4xl sm:text-6xl lg:text-7xl leading-tight pb-2">
               La tua bussola digitale
            </span>
          </h1>
          
          <p className="mt-8 text-lg sm:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-light">
            Un ecosistema integrato di <span className="font-semibold text-slate-800">infrastrutture</span>, <span className="font-semibold text-slate-800">sicurezza</span> e <span className="font-semibold text-slate-800">formazione</span> per trasformare il quartiere in una comunità connessa e competitiva.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-x-8">
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, '#services')}
              className="w-full sm:w-auto rounded-full bg-blue-600 px-10 py-4 text-lg font-bold text-white shadow-xl shadow-blue-600/20 hover:bg-blue-500 hover:shadow-blue-600/40 hover:-translate-y-1 transition-all duration-200"
            >
              Esplora i Servizi
            </a>
            <a 
                href="#about" 
                onClick={(e) => handleNavClick(e, '#about')} 
                className="w-full sm:w-auto rounded-full bg-white px-10 py-4 text-lg font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 hover:text-slate-900 hover:ring-slate-300 hover:-translate-y-1 transition-all duration-200 flex items-center justify-center group"
            >
              Chi Siamo <ChevronRightIcon className="h-5 w-5 ml-2 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
