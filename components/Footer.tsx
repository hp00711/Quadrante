
import React from 'react';
import { QuadranteLogo } from './IconComponents';

const navLinks = [
  { name: 'Chi Siamo', href: '#about' },
  { name: 'Servizi', href: '#services' },
  { name: 'Team', href: '#team' },
  { name: 'Prezzi', href: '#pricing' },
  { name: 'Contatti', href: '#contact' },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80; // h-20 = 5rem = 80px
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex justify-center md:justify-start md:order-1">
            <a href="#" onClick={(e) => handleNavClick(e, '#')} className="flex items-center space-x-3 group">
              <div className="bg-slate-900 p-2 rounded-lg group-hover:bg-slate-800 transition-colors">
                 <QuadranteLogo className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">Quadrante</span>
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 md:order-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)} 
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col items-center md:flex-row md:justify-between">
          <p className="text-sm">
            &copy; {currentYear} Quadrante. Tutti i diritti riservati.
          </p>
          <p className="text-xs text-slate-600 mt-4 md:mt-0">
            Design & Development by Hoan, Nicolò & Matteo.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
