import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { HERO_CONTENT } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0 scroll-mt-28">
      {/* Background Blobs Animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-secondary/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-pink-500/20 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12 z-10">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <p className="text-secondary font-medium tracking-wide text-lg animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            {HERO_CONTENT.greeting}
          </p>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-white tracking-tight animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {HERO_CONTENT.name} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {HERO_CONTENT.title}
            </span>
          </h1>

          <p className="max-w-2xl mx-auto lg:mx-0 text-lg text-slate-300 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            {HERO_CONTENT.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <a href="#projects" className="px-8 py-3.5 rounded-full bg-primary hover:bg-indigo-600 text-white font-medium transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group">
              {HERO_CONTENT.ctaPrimary}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="px-8 py-3.5 rounded-full glass-card hover:bg-white/10 text-white font-medium transition-all flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>
        </div>

        {/* Image Content */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
              <img 
                src={HERO_CONTENT.profileImage} 
                alt={HERO_CONTENT.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400 hidden md:block">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;