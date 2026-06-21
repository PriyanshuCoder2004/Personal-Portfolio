import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, FileText } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';
import Canvas3D from '../components/Canvas3D';

function RotatingTagline({ tags }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % tags.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [tags]);

  return (
    <div className="h-10 md:h-12 overflow-hidden flex items-center justify-center lg:justify-start">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neonCyan via-neonBlue to-neonPurple"
        >
          {tags[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const { name, tagline, taglines, bio, github, linkedin, email, resumeUrl } = portfolioData.personal;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 lg:py-0 overflow-hidden bg-grid-dots"
    >
      {/* 3D background elements */}
      <div className="absolute inset-0 z-0">
        <Canvas3D />
      </div>

      {/* Decorative glow overlays */}
      <div className="absolute top-[20%] left-[-10%] h-[300px] w-[300px] rounded-full bg-neonPurple/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] h-[350px] w-[350px] rounded-full bg-neonCyan/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left flex flex-col justify-center order-2 lg:order-1"
          >
            <motion.div variants={itemVariants} className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md mb-6 hover:border-neonCyan/40 transition-colors">
              <span className="h-2 w-2 rounded-full bg-neonCyan animate-ping" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Open to Opportunities</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-3"
            >
              Hi, I'm <span className="gradient-text-purple-blue text-glow-purple">{name}</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="mb-4">
              <RotatingTagline tags={taglines} />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {bio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <a
                href="#projects"
                className="group relative flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-neonPurple to-neonBlue text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(161,0,255,0.4)]"
              >
                View Projects
                <ArrowRight size={16} className="transform transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={resumeUrl}
                download
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.02] border border-white/[0.1] text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.06] hover:border-neonCyan/50 hover:shadow-[0_0_15px_rgba(0,242,254,0.25)]"
              >
                <FileText size={16} />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              <span className="text-xs uppercase tracking-widest text-gray-500 font-bold mr-2">Connect:</span>
              {[
                { icon: <Github size={20} />, href: github, label: 'GitHub' },
                { icon: <Linkedin size={20} />, href: linkedin, label: 'LinkedIn' },
                { icon: <Mail size={20} />, href: `mailto:${email}`, label: 'Email' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="p-3 rounded-full bg-white/[0.02] border border-white/[0.05] text-gray-400 hover:text-neonCyan hover:border-neonCyan/30 hover:bg-neonCyan/5 hover:scale-110 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Model Placeholder Container for Mobile Layout structuring */}
          <div className="lg:col-span-5 h-[350px] sm:h-[450px] lg:h-[500px] w-full order-1 lg:order-2 pointer-events-none select-none relative" />
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="hidden lg:flex absolute bottom-6 left-1/2 transform -translate-x-1/2 flex-col items-center gap-1 cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Scroll Down</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1.5">
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-1.5 h-1.5 rounded-full bg-neonCyan"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
