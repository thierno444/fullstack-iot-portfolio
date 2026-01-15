
import React from 'react';
import { SKILL_GROUPS } from '../constants';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-slate-950">
      {/* Laser line effect */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">Core Systems Architecture</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-white">
            Arsenal <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Cognitif</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative"
            >
              {/* Card background with glass effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-violet-500/5 rounded-[2rem] -z-10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="h-full glass p-10 rounded-[2rem] border border-white/5 group-hover:border-cyan-500/30 transition-all duration-500 overflow-hidden relative">
                {/* HUD corner accents */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-800 group-hover:border-cyan-500 transition-colors"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-800 group-hover:border-violet-500 transition-colors"></div>

                <div className="flex items-center justify-between mb-12">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-white/5 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all">
                    {group.icon === 'code' && <svg className="w-8 h-8 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
                    {group.icon === 'iot' && <svg className="w-8 h-8 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>}
                    {group.icon === 'terminal' && <svg className="w-8 h-8 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 font-bold group-hover:text-cyan-400">MODULE_0{idx + 1}</span>
                </div>

                <h3 className="text-2xl font-black text-white mb-10 tracking-tight">{group.category}</h3>

                <div className="space-y-8">
                  {group.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{skill}</span>
                        <span className="text-[10px] font-mono text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity">100%</span>
                      </div>
                      <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '100%' }}
                          transition={{ duration: 1.5, delay: 0.2 + (sIdx * 0.1) }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
