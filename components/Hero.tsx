
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      const topOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-slate-950">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px] animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border-cyan-500/30 mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">System Ready: Full Stack & IoT</span>
          </motion.div>

          <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
            <span className="block text-white">Bâtir le</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 glow-text">
              Futur Connecté
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Moi c'est <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>. 
            Je fusionne le <span className="text-cyan-400 mono italic">Développement Web</span> et l'<span className="text-violet-400 mono italic">IoT</span> pour créer des solutions qui respirent.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="#projects" 
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="group relative px-10 py-5 bg-cyan-500 text-slate-950 rounded-full font-black text-lg transition-all overflow-hidden cursor-pointer"
            >
              <span className="relative z-10 uppercase tracking-widest">Explorer mes projets</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </motion.a>
            
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.95 }}
              href="#contact" 
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="px-10 py-5 glass text-white rounded-full font-bold text-lg border border-slate-700 hover:border-slate-500 transition-all cursor-pointer"
            >
              ME CONTACTER
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-0 w-full flex justify-center pointer-events-none">
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-slate-700 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-cyan-500 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
