
import React from 'react';
import { PROJECTS } from '../constants';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-cyan-500 uppercase tracking-[0.3em] mb-4">Portfolio</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white leading-none">
              Projets <span className="text-slate-800 outline-text italic">Sélectionnés</span>
            </h3>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-slate-500 max-w-xs">Chaque projet est une exploration de nouvelles frontières technologiques.</p>
          </div>
        </div>

        <div className="space-y-32">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Project Image Container */}
              <div className="w-full lg:w-3/5 group relative overflow-hidden rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-20 transition-opacity"></div>
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src={project.image} 
                  alt={project.title} 
                  className="w-full aspect-video object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-8 left-8 z-20">
                  <div className="flex gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase font-bold text-white bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="w-full lg:w-2/5">
                <span className="text-cyan-500 font-mono text-lg mb-4 block">0{idx + 1}.</span>
                <h4 className="text-4xl md:text-5xl font-black text-white mb-6 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-8">
                  <motion.a 
                    whileHover={{ x: 10 }}
                    href={project.githubUrl}
                    target="_blank"
                    className="flex items-center space-x-3 text-white font-bold group"
                  >
                    <span className="border-b-2 border-cyan-500 pb-1">VOIR LE GITHUB</span>
                    <svg className="w-5 h-5 group-hover:text-cyan-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
