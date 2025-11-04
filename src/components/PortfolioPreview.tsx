import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../constants/data';
import ProjectModal from './ProjectModal';
import { ExternalLink, Zap, Eye, Rocket, Star, Code } from 'lucide-react';

const PortfolioPreview: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Filter only the projects we want to show in preview
  const previewProjects = projectsData.filter(project => 
    ['Soirée', 'Cipelice', 'PE Cosmetics'].includes(project.title)
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleProjectClick = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="portfolio" className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Animated grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Floating data particles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Neural network connections */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#connectionGrad)"
              strokeWidth="1"
              strokeDasharray="3,3"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </svg>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Eye className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">FEATURED PROJECTS</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">CYBER</span>
            <br />
            <span className="holographic">PORTFOLIO</span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-xl text-gray-300 leading-relaxed text-shadow-glow">
            Istražite naše <span className="gradient-text-cyber font-bold">futurističke projekte</span> koji 
            redefiniraju granice digitalnog dizajna i funkcionalnosti.
          </p>
        </div>
        
        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewProjects.map((project, index) => (
            <div 
              key={index} 
              className="group cyber-card rounded-2xl overflow-hidden cyber-hover cursor-pointer relative"
              onClick={() => handleProjectClick(project)}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.2}s`
              }}
              role="button"
              tabIndex={0}
              aria-label={`Otvori detalje cyber projekta ${project.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleProjectClick(project);
                }
              }}
            >
              {/* Project image with cyber effects */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
                
                {/* Cyber overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/0 group-hover:from-purple-500/20 group-hover:to-cyan-500/20 transition-all duration-500"></div>
                
                {/* Scan lines effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-data-stream"
                      style={{
                        top: `${i * 12.5}%`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
                
                {/* Status badges */}
                {(project as any).status === 'testing' && (
                  <div className="absolute top-4 left-4">
                    <div className="px-4 py-2 cyber-glass rounded-full text-orange-300 font-bold text-xs uppercase tracking-wider border border-orange-400/30 animate-pulse">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-ping"></div>
                        TESTING MODE
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100">
                    <div className="cyber-glass rounded-full p-6 border-glow">
                      <Eye className="w-8 h-8 text-purple-300 animate-pulse" />
                    </div>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Project info */}
              <div className="p-8 relative">
                {/* Animated background */}
                {hoveredProject === index && (
                  <div className="absolute inset-0">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-60"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                )}
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-shadow-glow transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 line-clamp-3 group-hover:text-gray-200 transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  {/* Cyber tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="px-3 py-1 cyber-glass rounded-full text-sm font-medium text-purple-300 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-3 py-1 cyber-glass rounded-full text-sm font-medium text-cyan-300 border border-cyan-400/30">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  {/* Project link */}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 cyber-glass rounded-lg text-cyan-300 hover:text-cyan-200 transition-all duration-300 border border-cyan-400/30 hover:border-cyan-400/60 hover:glow-blue"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Posjeti cyber web stranicu ${project.title} (otvara se u novom tabu)`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="font-medium">VISIT SITE</span>
                    </a>
                  )}
                </div>
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 transition-all duration-500 rounded-2xl"></div>
            </div>
          ))}
        </div>
        
        {/* Cyber CTA */}
        <div className="text-center mt-20">
          <div className="cyber-card rounded-3xl p-12 max-w-3xl mx-auto relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-6 border-glow">
                <Rocket className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">MORE PROJECTS</span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-6 animate-text-glow">
                Ready to See More <span className="holographic">Cyber Magic</span>?
              </h3>
              
              <p className="text-xl text-gray-300 mb-8 text-shadow-glow">
                Explore our complete portfolio of futuristic digital solutions and cutting-edge innovations.
              </p>
              
              <Link
                to="/portfolio"
                className="group cyber-button liquid-button text-xl font-bold px-12 py-6 transform hover:scale-105"
              >
                <Star className="w-6 h-6 mr-3" />
                <span>EXPLORE FULL PORTFOLIO</span>
                <Code className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:rotate-180" />
              </Link>
            </div>
            
            {/* Corner tech accents */}
            <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-purple-400 animate-pulse"></div>
            <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-cyan-400 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-pink-400 animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-green-400 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Project Modal */}
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default PortfolioPreview;