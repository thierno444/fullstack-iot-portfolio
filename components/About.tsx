
import React from 'react';
import { PERSONAL_INFO, EDUCATION } from '../constants';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden glass p-2 border-white/5">
              <img 
                src="/projects/mon_PP.png" 
                alt="Profile" 
                className="w-full rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-cyan-500 rounded-2xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-violet-600 rounded-full -z-10 blur-2xl"></div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-sm font-bold text-cyan-500 uppercase tracking-[0.3em] mb-4">Profil</h2>
            <h3 className="text-5xl font-black text-white mb-8">Maître du <span className="text-cyan-400">Code</span> et des <span className="text-violet-400">Circuits</span></h3>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>{PERSONAL_INFO.summary}</p>
              <p>
                Je conçois des architectures complètes allant du microcontrôleur (<span className="text-white font-bold">Arduino,ESP32, capteurs</span>) jusqu’aux interfaces web performantes, sécurisées et orientées utilisateur. Mon approche est axée sur la fiabilité, le temps réel et l’intégration fluide entre le logiciel et le matériel.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12">
              {[
                { label: "Années Exp.", val: "3+" },
                { label: "Projets IoT", val: "15+" },
                { label: "Clients Sat.", val: "100%" }
              ].map((stat, i) => (
                <div key={i} className="glass p-6 rounded-2xl border-white/5">
                  <div className="text-3xl font-black text-white mb-1">{stat.val}</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-4">
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Formation Académique</h4>
               {EDUCATION.map((edu, idx) => (
                 <div key={idx} className="flex gap-4 items-start">
                   <div className="mt-1.5 w-2 h-2 rounded-full bg-cyan-500"></div>
                   <div>
                     <p className="text-white font-bold leading-tight">{edu.degree}</p>
                     <p className="text-slate-500 text-sm">{edu.school} • {edu.period}</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
