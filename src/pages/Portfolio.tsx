import React, { useState, useEffect } from 'react';
import { projectsData, projectCategories } from '../constants/data';
import ProjectModal from '../components/ProjectModal';
import { Eye, Filter, Rocket, Star, Code, Zap, Brain, Target } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  
  const filteredProjects = activeCategory === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.category === activeCategory);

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

  const categoryIcons = {
    'all': <Star className="w-5 h-5" />,
    'websites': <Code className="w-5 h-5" />,
    'e-commerce': <Zap className="w-5 h-5" />,
    'applications': <Brain className="w-5 h-5" />
  };

  const categoryColors = {
    'all': 'from-purple-500 to-pink-500',
    'websites': 'from-blue-500 to-cyan-500',
    'e-commerce': 'from-green-500 to-emerald-500',
    'applications': 'from-orange-500 to-red-500'
  };

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Neural network connections */}
        <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="portfolioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(35)].map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#portfolioGrad)"
              strokeWidth="1"
              strokeDasharray="3,3"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </svg>
        
        {/* Floating data streams */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-25"
            style={{
              top: `${Math.random() * 100}%`,
              width: '350px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          />
        ))}
        
        {/* Neural particles */}
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 6}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Eye className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">PORTFOLIO</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">NAŠI</span>
            <br />
            <span className="holographic">PROJEKTI</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-2xl text-gray-300 leading-relaxed text-shadow-glow">
            Istražite naše <span className="gradient-text-cyber font-bold">napredne projekte</span> koji 
            redefiniraju granice digitalnog dizajna i funkcionalnosti.
          </p>
        </div>
        
        {/* Cyber Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`group px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 flex items-center gap-3 ${
              activeCategory === 'all' 
                ? 'cyber-card glow-purple scale-110' 
                : 'cyber-glass hover:glow-blue border border-white/20'
            }`}
          >
            <div className={`p-2 rounded-lg bg-gradient-to-r ${categoryColors['all']} text-white transition-transform duration-300 group-hover:scale-110 group-hover:animate-hologram`}>
              {categoryIcons['all']}
            </div>
            <span className="text-white uppercase tracking-wider">SVI PROJEKTI</span>
          </button>
          
          {projectCategories.map((category, index) => (
            <button 
              key={index}
              onClick={() => setActiveCategory(category.id)}
              className={`group px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 flex items-center gap-3 ${
                activeCategory === category.id 
                  ? 'cyber-card glow-purple scale-110' 
                  : 'cyber-glass hover:glow-blue border border-white/20'
              }`}
            >
              <div className={`p-2 rounded-lg bg-gradient-to-r ${categoryColors[category.id as keyof typeof categoryColors]} text-white transition-transform duration-300 group-hover:scale-110 group-hover:animate-hologram`}>
                {categoryIcons[category.id as keyof typeof categoryIcons]}
              </div>
              <span className="text-white uppercase tracking-wider">{category.name}</span>
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project, index) => (
            <div 
              key={index} 
              className="group cyber-card rounded-3xl overflow-hidden cyber-hover cursor-pointer relative"
              onClick={() => handleProjectClick(project)}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.1}s`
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
                
                {/* Holographic overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/0 group-hover:from-purple-500/20 group-hover:to-cyan-500/20 transition-all duration-500"></div>
                
                {/* Cyber scan lines */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500">
                  {[...Array(10)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-data-stream"
                      style={{
                        top: `${i * 10}%`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
                
                {/* Status badges */}
                {(project as any).status === 'testing' && (
                  <div className="absolute top-6 left-6">
                    <div className="px-4 py-2 cyber-glass rounded-full text-orange-300 font-bold text-sm uppercase tracking-wider border border-orange-400/30 animate-pulse">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-ping"></div>
                        U TESTIRANJU
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Hover overlay with cyber effect */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100">
                    <div className="cyber-glass rounded-full p-8 border-glow glow-purple">
                      <Eye className="w-12 h-12 text-purple-300 animate-pulse" />
                    </div>
                  </div>
                </div>
                
                {/* Corner tech accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              </div>
              
              {/* Project info with cyber styling */}
              <div className="p-8 relative">
                {/* Particle effects for hovered project */}
                {hoveredProject === index && (
                  <div className="absolute inset-0">
                    {[...Array(15)].map((_, i) => (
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
                  
                  <p className="text-gray-300 mb-6 line-clamp-3 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Cyber tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="px-4 py-2 cyber-glass rounded-full text-sm font-medium text-purple-300 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300 animate-pulse"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-4 py-2 cyber-glass rounded-full text-sm font-medium text-cyan-300 border border-cyan-400/30 animate-pulse">
                        +{project.tags.length - 3} više
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 transition-all duration-500 rounded-3xl blur-xl"></div>
            </div>
          ))}
        </div>

        {/* Upcoming Projects Section */}
        <div className="mt-32 text-center max-w-4xl mx-auto">
          <div className="cyber-card rounded-3xl p-12 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
            
            {/* Floating particles */}
            <div className="absolute inset-0">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-40"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 4}s`
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
                <Target className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">BUDUĆI PROJEKTI</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-text-glow">
                <span className="holographic">Novi</span> Projekti Učitavanje...
              </h2>
              
              <p className="text-xl text-gray-300 mb-10 text-shadow-glow max-w-2xl mx-auto">
                Uzbudljivi novi <span className="gradient-text-cyber font-bold">projekti</span> se stvaraju u našim 
                razvojnim odjelima! Pratite nas za revolucionarne digitalne inovacije.
              </p>
              
              <div className="inline-flex items-center justify-center px-8 py-4 cyber-glass rounded-2xl text-purple-300 border-glow">
                <div className="cyber-loading w-8 h-8 mr-4"></div>
                <span className="font-bold uppercase tracking-wider">OBRADA U TOKU...</span>
              </div>
            </div>
            
            {/* Corner tech accents */}
            <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-purple-400/50 animate-pulse"></div>
            <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-cyan-400/50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-pink-400/50 animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-green-400/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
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

export default Portfolio;