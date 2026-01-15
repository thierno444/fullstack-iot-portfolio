
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { PERSONAL_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="py-12 border-t border-slate-900 text-center">
        <div className="container mx-auto px-6">
          <p className="text-slate-500 mb-4 tracking-tighter font-bold">
            THIERNO<span className="text-cyan-500">.</span>NGOM
          </p>
          <div className="flex justify-center space-x-6 mb-6">
             <a href={PERSONAL_INFO.github} className="text-slate-500 hover:text-white transition-colors">GitHub</a>
             <a href={PERSONAL_INFO.linkedin} className="text-slate-500 hover:text-white transition-colors">LinkedIn</a>
             <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-500 hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Thierno Ngom. Construit avec React, TypeScript & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
