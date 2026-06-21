import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ShieldCheck, Zap, X, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Card3D from '../components/Card3D';

export default function Achievements() {
  const achievements = portfolioData.achievements;
  const [selectedCert, setSelectedCert] = useState(null);

  const icons = [
    <Trophy className="text-neonPurple" size={26} />,
    <Zap className="text-neonCyan" size={26} />,
    <ShieldCheck className="text-neonBlue" size={26} />
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 90, damping: 14 },
    },
  };

  return (
    <section id="achievements" className="relative py-24 bg-darkBg overflow-hidden border-t border-white/[0.03] bg-grid-dots">
      {/* Glow backgrounds */}
      <div className="absolute top-[20%] left-[-10%] h-[300px] w-[300px] rounded-full bg-neonPurple/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] h-[300px] w-[300px] rounded-full bg-neonCyan/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            Honors & <span className="gradient-text-purple-blue">Achievements</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Achievements Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((item, index) => (
            <Card3D key={index} className="h-full">
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 rounded-2xl h-full flex flex-col justify-between border border-white/[0.05]"
              >
                <div>
                  {/* Badge & Icon Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                      {icons[index % icons.length]}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-neonCyan/10 border border-neonCyan/20 text-[10px] font-bold uppercase tracking-wider text-neonCyan">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-3 text-left">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed text-left">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Row: Verified Indicator & Action */}
                <div className="mt-8 flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-neonPurple animate-pulse-slow" />
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Verified Badge</span>
                  </div>
                  {item.image && (
                    <button
                      onClick={() => setSelectedCert(item.image)}
                      className="text-[10px] font-bold text-neonCyan hover:text-white uppercase tracking-widest transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      View Certificate &rarr;
                    </button>
                  )}
                </div>
              </motion.div>
            </Card3D>
          ))}
        </motion.div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative max-w-4xl w-full bg-darkBg/95 border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Certificate Title */}
              <div className="w-full text-center mt-2 mb-4 px-8">
                <h4 className="text-lg font-bold text-white tracking-wide">
                  {achievements.find(a => a.image === selectedCert)?.title}
                </h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Verified Credential</p>
              </div>

              {/* Image Container */}
              <div className="relative w-full max-h-[70vh] rounded-xl overflow-hidden border border-white/5 flex items-center justify-center bg-black/40">
                <img
                  src={selectedCert}
                  alt="Certificate"
                  className="max-w-full max-h-[60vh] object-contain rounded-lg"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex gap-3">
                <a
                  href={selectedCert}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-neonPurple/20 to-neonCyan/20 border border-neonCyan/30 hover:from-neonPurple/40 hover:to-neonCyan/40 text-white flex items-center gap-1.5 transition-all hover:scale-[1.02]"
                >
                  <ExternalLink size={14} />
                  Open in New Tab
                </a>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] text-gray-300 hover:text-white transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
