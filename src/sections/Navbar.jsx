import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'py-3 bg-darkBg/75 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/30' 
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="h-9 w-9 rounded-lg bg-gradient-to-br from-neonPurple to-neonCyan flex items-center justify-center font-bold text-darkBg text-lg transform transition-transform group-hover:rotate-12 duration-300">
              {portfolioData.personal.name[0]}
            </span>
            <span className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 group-hover:from-neonCyan group-hover:to-neonPurple transition-all duration-300">
              {portfolioData.personal.name}
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm font-medium text-gray-400 hover:text-white transition-colors duration-200 py-1 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neonPurple to-neonCyan transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Glowing CTA Resume Button */}
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-neonPurple/20 to-neonCyan/20 border border-neonCyan/40 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-neonCyan hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] cursor-pointer"
            >
              <Download size={14} className="animate-bounce" />
              Resume
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-white/[0.08] bg-darkBg/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="space-y-1 px-4 pb-4 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-all"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={portfolioData.personal.resumeUrl}
                download
                onClick={() => setIsOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-neonPurple to-neonCyan py-2 text-center text-base font-semibold text-darkBg transition-all"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
