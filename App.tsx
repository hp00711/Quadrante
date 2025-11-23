
import React from 'react';
import { Header1 as Header } from './components/ui/header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TargetAudience from './components/TargetAudience';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Stats from './components/Stats';
import Team from './components/Team';
import Testimonials from './components/Testimonials';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Stats />
        <TargetAudience />
        <Team />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
