import React from 'react';
import { SKILLS, ABOUT_CONTENT } from '../constants';
import Reveal from './Reveal';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  // Use separate hook for skills to trigger the bar width animation
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-20 relative scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-6">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
                About <span className="text-primary">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mt-2"></div>
            </Reveal>
            
            <Reveal delay={200}>
              <p className="text-slate-300 leading-relaxed text-lg">
                {ABOUT_CONTENT}
              </p>
            </Reveal>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <Reveal delay={400}>
                <div className="p-4 glass-card rounded-xl hover:bg-white/5 transition-colors">
                  <h3 className="text-3xl font-bold text-white">5+</h3>
                  <p className="text-sm text-slate-400">Years Experience</p>
                </div>
              </Reveal>
              <Reveal delay={600}>
                <div className="p-4 glass-card rounded-xl hover:bg-white/5 transition-colors">
                  <h3 className="text-3xl font-bold text-white">50+</h3>
                  <p className="text-sm text-slate-400">Projects Completed</p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Skills Grid */}
          <div id="skills" ref={skillsRef} className="grid grid-cols-2 sm:grid-cols-3 gap-4 scroll-mt-28">
            {SKILLS.map((skill, index) => (
              <div 
                key={index}
                className={`glass-card p-6 rounded-xl flex flex-col items-center justify-center gap-3 hover:scale-105 transition-all duration-500 group hover:border-primary/50 transform ${skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <skill.icon className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors duration-300" />
                <span className="text-slate-200 font-medium text-sm text-center">{skill.name}</span>
                
                {/* Progress bar visual */}
                <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1500 ease-out" 
                    style={{ 
                      width: skillsVisible ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 100 + 300}ms`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;