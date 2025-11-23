
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, School, Briefcase, Users, Landmark } from 'lucide-react';

const audiences = [
  {
    name: 'Scuole Statali e Paritarie',
    description: 'Soluzioni per l\'istruzione digitale moderna: Aule digitali, LIM, Mobile Device Management (MDM), filtri contenuti e backup per la continuità didattica.',
    icon: School
  },
  {
    name: 'PMI e Studi Professionali',
    description: 'Servizi MSP completi per la crescita e sicurezza: monitoraggio, protezione dati, gestione ambienti M365/Google Workspace e supporto IT specializzato.',
    icon: Briefcase
  },
  {
    name: 'Pubblico Privato (B2C)',
    description: 'Corsi base e servizi di cittadinanza digitale con focus sull\'inclusione e riduzione del divario digitale, accessibili a tutti (inclusi over 50).',
    icon: Users
  },
  {
    name: 'Enti Locali (B2B)',
    description: 'Collaborazione con comuni e biblioteche come partner territoriali per promuovere sportelli digitali mensili e l\'inclusione nella comunità.',
    icon: Landmark
  }
];

const TargetAudience: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % audiences.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + audiences.length) % audiences.length);
  };

  const manualNext = () => {
    nextSlide();
  };

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(nextSlide, 4500);
      return () => clearInterval(interval);
    }
  }, [isPaused, nextSlide, currentIndex]);

  return (
    <section id="audience" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">I Nostri Clienti Chiave</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Segmenti di clientela diversificati per creare valore diffuso sul territorio.
          </p>
        </div>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl bg-gray-50 shadow-xl ring-1 ring-gray-900/5 relative z-0">
            <div 
              className="flex transition-transform duration-700 ease-in-out" 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {audiences.map((audience, index) => (
                <div key={index} className="w-full flex-shrink-0 px-12 py-20 sm:px-20 sm:py-24 flex flex-col items-center text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-900 text-white mb-8 shadow-lg transform hover:scale-110 transition-transform duration-300">
                    <audience.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                    {audience.name}
                  </h3>
                  <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                    {audience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button 
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/90 text-gray-900 shadow-lg hover:bg-gray-100 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-gray-900 z-10 backdrop-blur-sm border border-gray-200"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button 
            onClick={manualNext}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/90 text-gray-900 shadow-lg hover:bg-gray-100 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-gray-900 z-10 backdrop-blur-sm border border-gray-200"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
            {audiences.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 shadow-sm ${
                  index === currentIndex ? 'bg-gray-900 w-8' : 'bg-gray-400/60 w-2.5 hover:bg-gray-600'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
