import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, Filter, X } from 'lucide-react';
import Reveal from './Reveal';

const Projects: React.FC = () => {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Get all unique tags from projects and sort them
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    PROJECTS.forEach(project => {
      project.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  // Filter projects based on selected tags (AND logic: project must have ALL selected tags)
  const filteredProjects = useMemo(() => {
    if (selectedTags.length === 0) return PROJECTS;
    
    return PROJECTS.filter(project => 
      selectedTags.every(tag => project.tags.includes(tag))
    );
  }, [selectedTags]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag) 
        : [...prev, tag]
    );
  };

  return (
    <section id="projects" className="py-20 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal width="100%">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-8"></div>
          </Reveal>
          
          {/* Filter Section */}
          <Reveal delay={200} width="100%">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2 text-slate-400 mb-4 text-sm font-medium">
                <Filter className="w-4 h-4" />
                <span>Filter by tags (select multiple to narrow down):</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
                {allTags.map(tag => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                        isSelected
                          ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-105'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-primary/50 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
                
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => setSelectedTags([])}
                    className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/60 flex items-center gap-1.5"
                  >
                    <X className="w-3.5 h-3.5" /> Clear
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 100}>
                <div className="group glass-card rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full hover:-translate-y-2">
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 flex-grow line-clamp-3">
                      {project.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border transition-colors ${
                            selectedTags.includes(tag) 
                              ? 'bg-primary/20 text-primary border-primary/50' 
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 mt-auto">
                      <a href={project.githubUrl} className="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors">
                        <Github className="w-4 h-4" /> Code
                      </a>
                      <a href={project.demoUrl} className="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors">
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center text-slate-500 py-12 animate-fade-in-up">
              <Filter className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-lg font-medium mb-2">No projects found</p>
              <p className="text-sm mb-6">Try removing some filters to see more results.</p>
              <button 
                onClick={() => setSelectedTags([])}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full text-sm font-medium transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;