import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Spotlight from './components/Spotlight';
import MusicPlayer from './components/MusicPlayer';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const name = portfolioData.personal.name;

  useEffect(() => {
    // Simulate loading WebGL textures and assets
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-darkBg text-gray-300">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0, 
              y: -80,
              transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } 
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030308]"
          >
            {/* Ambient background glows for preloader */}
            <div className="absolute top-[35%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-[220px] w-[220px] rounded-full bg-neonPurple/10 blur-[80px] pointer-events-none" />
            <div className="absolute bottom-[35%] left-1/2 transform -translate-x-1/2 translate-y-1/2 h-[220px] w-[220px] rounded-full bg-neonCyan/10 blur-[80px] pointer-events-none" />

            <div className="relative flex flex-col items-center gap-6 z-10">
              {/* Premium double spinner */}
              <div className="relative h-24 w-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-white/5" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-neonPurple border-r-neonPurple/40"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-2 rounded-full border-2 border-transparent border-b-neonCyan border-l-neonCyan/40"
                />
                <span className="text-xl font-black text-white select-none">{name[0]}</span>
              </div>

              {/* Typewriter text reveal */}
              <div className="flex flex-col items-center gap-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.4, delay: 0.5, ease: 'easeInOut' }}
                  className="overflow-hidden whitespace-nowrap border-r-2 border-neonCyan pr-1 flex justify-center"
                >
                  <h2 className="text-2xl font-extrabold tracking-widest text-white uppercase select-none">
                    {name}
                  </h2>
                </motion.div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500 mt-2 select-none animate-pulse-slow">
                  Loading Creative Engine
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* Glow Spotlight follower */}
            <Spotlight />

            {/* Background Music Player */}
            <MusicPlayer />

            {/* Layout container */}
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Achievements />
                <Contact />
              </main>
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
