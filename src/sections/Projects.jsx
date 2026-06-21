import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon as Github } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';
import Card3D from '../components/Card3D';

export default function Projects() {
  const projects = portfolioData.projects;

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
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="projects" className="relative py-24 bg-darkBg overflow-hidden border-t border-white/[0.03]">
      {/* Decorative glows */}
      <div className="absolute top-[40%] right-[-10%] h-[400px] w-[400px] rounded-full bg-neonCyan/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] h-[350px] w-[350px] rounded-full bg-neonPurple/5 blur-[120px] pointer-events-none" />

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
            Featured <span className="gradient-text-purple-blue">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-neonPurple to-neonCyan mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {projects.map((project) => (
            <Card3D key={project.id} className="h-full">
              <motion.div
                variants={cardVariants}
                className="glass-card glass-card-hover rounded-2xl overflow-hidden h-full flex flex-col border border-white/[0.05]"
              >
                {/* Project Image Viewport */}
                <div className="relative h-48 sm:h-56 w-full overflow-hidden group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Subtle dark overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/10 to-transparent opacity-80" />
                </div>

                {/* Project Info Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neonCyan transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((techItem, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/10 text-xs font-semibold text-gray-400 hover:text-neonCyan hover:border-neonCyan/20 transition-colors"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* External Links Buttons */}
                  <div className="flex items-center gap-4 mt-auto border-t border-white/[0.06] pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neonCyan hover:text-white transition-colors duration-200 ml-auto group/link"
                    >
                      Live Demo
                      <ExternalLink size={14} className="transform transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <div className="text-center mt-16">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-white/10 hover:border-neonCyan/50 bg-white/[0.01] hover:bg-neonCyan/5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,242,254,0.2)]"
          >
            <Github size={18} />
            View All Projects on GitHub
          </motion.a>
        </div>
      </div>
    </section>
  );
}
