
import React from 'react';
import { EXPERIENCES } from '../constants';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-slate-950 relative overflow-hidden">
       {/* Circuit lines */}
      <div className="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M400 100H200V300H0" stroke="white" strokeWidth="2"/>
          <path d="M400 500H250V700H0" stroke="white" strokeWidth="2"/>
        </svg>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="mb-20">
          <h2 className="text-sm font-bold text-cyan-500 uppercase tracking-[0.3em] mb-4">Timeline</h2>
          <h3 className="text-5xl font-black text-white">Expérience <span className="text-slate-800 outline-text">Professionnelle</span></h3>
        </div>

        <div className="max-w-4xl space-y-16">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-12 border-l-2 border-slate-800 group"
            >
              {/* Timeline marker */}
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500 group-hover:shadow-[0_0_15px_rgba(6,182,212,1)] group-hover:bg-cyan-500 transition-all duration-300"></div>
              
              <div className="glass p-8 rounded-3xl border-white/5 group-hover:border-cyan-500/20 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <h4 className="text-2xl font-black text-white mb-1">{exp.role}</h4>
                    <p className="text-cyan-500 font-bold uppercase tracking-widest text-sm">{exp.company}, {exp.location}</p>
                  </div>
                  <div className="mt-2 md:mt-0 px-4 py-1 rounded-full bg-slate-900 border border-white/5 text-[10px] font-mono text-slate-400">
                    {exp.period}
                  </div>
                </div>
                
                <p className="text-slate-400 text-lg leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
