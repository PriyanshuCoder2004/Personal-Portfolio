import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Award, FileSpreadsheet } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Card3D from '../components/Card3D';

export default function About() {
  const { name, college, branch, year, bio } = portfolioData.personal;
  const stats = portfolioData.stats;

  const statIcons = [
    <Code className="text-neonCyan" size={24} />,
    <FileSpreadsheet className="text-neonBlue" size={24} />,
    <Award className="text-neonPurple" size={24} />,
    <GraduationCap className="text-purple-400" size={24} />
  ];

  return (
    <section id="about" className="relative py-24 bg-darkBg overflow-hidden border-t border-white/[0.03]">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-[30%] right-[-10%] h-[300px] w-[300px] rounded-full bg-neonCyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] h-[300px] w-[300px] rounded-full bg-neonPurple/5 blur-[120px] pointer-events-none" />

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
            About <span className="gradient-text-purple-blue">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Avatar */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group cursor-pointer"
            >
              {/* Spinning gradient border */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-neonPurple via-neonBlue to-neonCyan opacity-75 blur-sm transition duration-1000 group-hover:duration-200 group-hover:opacity-100 animate-pulse-slow" />
              
              {/* Floating inner box */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative h-[280px] w-[280px] sm:h-[320px] sm:w-[320px] rounded-2xl bg-darkBg overflow-hidden border border-white/10"
              >
                <img
                  src="/avatar.png"
                  alt={name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay filter */}
                <div className="absolute inset-0 bg-gradient-to-t from-darkBg/60 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Bio & Credentials */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* College & Credentials Chips */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs font-semibold text-neonCyan uppercase tracking-wider">
                  <GraduationCap size={14} />
                  {college}
                </span>
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs font-semibold text-neonPurple uppercase tracking-wider">
                  {branch}
                </span>
                <span className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.02] border border-white/10 text-xs font-semibold text-neonBlue uppercase tracking-wider">
                  {year}
                </span>
              </div>

              <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
                {bio}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <Card3D key={index}>
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col items-center lg:items-start text-center lg:text-left h-full"
                    >
                      <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 mb-3">
                        {statIcons[index % statIcons.length]}
                      </div>
                      <span className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                        {stat.value}
                      </span>
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">
                        {stat.label}
                      </span>
                    </motion.div>
                  </Card3D>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
