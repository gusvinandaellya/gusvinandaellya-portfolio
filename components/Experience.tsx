import React from 'react';
import { EXPERIENCES } from '../constants';
import { Briefcase } from 'lucide-react';
import Reveal from './Reveal';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-dark/50 scroll-mt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display mb-4">Work Experience</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto"></div>
          </Reveal>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {EXPERIENCES.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <Reveal key={exp.id} delay={index * 200} width="100%">
                <div className="relative flex items-center justify-between md:justify-normal group is-active">
                  
                  {/* Icon Dot - Mobile: Relative Left, Desktop: Absolute Center */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 group-hover:border-primary group-hover:bg-primary/20 transition-all duration-300 shadow shrink-0 z-10 
                    md:absolute md:left-1/2 md:-translate-x-1/2
                  ">
                    <Briefcase className="w-4 h-4 text-slate-300 group-hover:text-primary" />
                  </div>
                  
                  {/* Content Card - Desktop: Alternating Left/Right */}
                  <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-xl border border-slate-800 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1
                    ${isLeft ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'}
                  `}>
                    <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                      <h3 className="font-bold text-white text-lg">{exp.role}</h3>
                      <time className="text-xs font-medium text-primary px-2 py-1 rounded bg-primary/10">{exp.period}</time>
                    </div>
                    <div className="text-secondary font-medium mb-3 text-sm">{exp.company}</div>
                    <ul className={`space-y-2 inline-block text-left`}>
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-slate-400 text-sm flex items-start">
                          <span className="mr-2 text-primary">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;