import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import Stars from './components/Stars';
import Navbar from './components/Navbar';
import IntroExperience from './components/IntroExperience';
import Hero from './components/Hero';
import GlassShowcase3D from './components/GlassShowcase3D';
import Portfolio from './components/Portfolio';
import Certificates from './components/Certificates';
import MotionReel from './components/MotionReel';
import MusicSection from './components/MusicSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      const seen = sessionStorage.getItem('portfolio_intro_seen_v1') === '1';
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      return !seen && !reduced;
    } catch {
      return true;
    }
  });

  return (
    <LanguageProvider>
      <AnimatePresence>
        {showIntro && <IntroExperience onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <div className="relative min-h-screen bg-[#080808] text-[#94A3B8] selection:bg-[#DC2626]/40 selection:text-white overflow-x-hidden">
        <Stars />

        <Navbar />

        <main>
          <Hero />

          <GlassShowcase3D />

          <Portfolio />

          <Certificates />

          <MotionReel />

          <MusicSection />

          <Contact />
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
}
