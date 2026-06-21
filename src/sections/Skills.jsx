import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SkillIcon from '../components/SkillIcon';
import Card3D from '../components/Card3D';

export default function Skills() {
  const categories = portfolioData.skills;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="skills" className="relative py-24 bg-darkBg overflow-hidden border-t border-white/[0.03] bg-grid-lines">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-[20%] left-[-10%] h-[350px] w-[350px] rounded-full bg-neonPurple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] h-[350px] w-[350px] rounded-full bg-neonCyan/5 blur-[120px] pointer-events-none" />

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
            Technical <span className="gradient-text-purple-blue">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category, index) => (
            <Card3D key={index} className="h-full">
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover p-6 rounded-2xl h-full flex flex-col border border-white/[0.05]"
              >
                <h3 className="text-lg font-bold text-white mb-6 border-b border-white/[0.08] pb-3 tracking-wider flex items-center justify-between">
                  <span>{category.category}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-neonCyan" />
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/10 hover:border-neonCyan/30 hover:bg-neonCyan/[0.02] transition-colors cursor-pointer group"
                    >
                      <SkillIcon name={skill.icon} className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                      <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Card3D>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
