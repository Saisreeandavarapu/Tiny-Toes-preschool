import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';
import { TrainAnimation } from './components/TrainAnimation';
import { SunAnimation } from './components/SunAnimation';
import { AdmissionsBanner } from './components/AdmissionsBanner';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative font-sans scroll-smooth">
      <AnimatePresence>
        {showSplash && <AdmissionsBanner onEnter={() => setShowSplash(false)} />}
      </AnimatePresence>

      <Navbar />

      {/* Premium smooth scrolling container */}
      <main className="w-full overflow-x-hidden relative">
        <div className="fixed top-1/3 -right-20 z-[-1] opacity-60 scale-150 pointer-events-none">
          <SunAnimation />
        </div>

        <Hero />
        <AboutUs />
        <WhyChooseUs />
        <TrainAnimation />
        <Testimonials />
        <Gallery />
        <ContactUs />
        <Footer />
      </main>

      <FloatingWhatsApp />

      {/* Hide scrollbar visually but keep functionality */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

export default App;
