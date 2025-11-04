import React, { useState, useEffect } from 'react';
import { Sparkles, Search, BarChart3, Globe, LineChart, Share2, Brain, Rocket, Zap, Target, Eye, Cpu } from 'lucide-react';

const SEO: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeService, setActiveService] = useState(0);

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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 6);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: <Search className="w-10 h-10" />,
      title: "Neural Keyword Analysis",
      description: "AI-powered identification of quantum keywords that bring high-quality cyber traffic to your digital realm.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Quantum On-Page Optimization",
      description: "Advanced neural optimization of all page elements for superior search engine positioning in the cyber matrix.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Share2 className="w-10 h-10" />,
      title: "Cyber Link Building",
      description: "Building high-authority quantum backlinks that increase your website's neural authority in the digital ecosystem.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <BarChart3 className="w-10 h-10" />,
      title: "AI Results Tracking",
      description: "Continuous monitoring and analysis of SEO campaign results with predictive neural adjustments.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <LineChart className="w-10 h-10" />,
      title: "Quantum Competitor Analysis",
      description: "Deep neural analysis of your competition to identify cyber opportunities for digital domination.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Neural Technical Optimization",
      description: "Ensuring your website functions flawlessly for search engines with quantum-level technical precision.",
      color: "from-pink-500 to-rose-500"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Neural Analysis",
      description: "Deep AI analysis of your current website state and identification of quantum optimization opportunities.",
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "2", 
      title: "Cyber Strategy",
      description: "Development of customized SEO strategy based on your goals and neural market analysis.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: "3",
      title: "Quantum Implementation",
      description: "Execution of all necessary optimizations and improvements according to the defined cyber strategy.",
      color: "from-green-500 to-emerald-500"
    },
    {
      step: "4",
      title: "AI Monitoring & Adaptation",
      description: "Continuous tracking of results and neural strategy adjustments for maximum quantum performance.",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Neural network */}
        <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="seoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(25)].map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#seoGrad)"
              strokeWidth="1"
              strokeDasharray="3,3"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </svg>
        
        {/* Floating particles */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Eye className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">CYBER SEO 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">NEURAL</span>
            <br />
            <span className="holographic">SEO OPTIMIZATION</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-2xl text-gray-300 leading-relaxed text-shadow-glow">
            Increase your website's <span className="gradient-text-cyber font-bold">quantum visibility</span> and 
            attract more high-quality visitors through our advanced AI-powered SEO optimization.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`cyber-card rounded-2xl p-8 cyber-hover relative overflow-hidden cursor-pointer transition-all duration-500 ${
                activeService === index ? 'glow-purple scale-105' : 'hover:scale-102'
              }`}
              onClick={() => setActiveService(index)}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              {/* Active service particles */}
              {activeService === index && (
                <div className="absolute inset-0">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${service.color} rounded-full animate-particle-float opacity-60`}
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
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-shadow-glow transition-all duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Active indicator */}
                {activeService === index && (
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${service.color} rounded-r-full animate-pulse`}></div>
                )}
              </div>
              
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl blur-xl`}></div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="cyber-card rounded-3xl p-12 md:p-16 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
          
          {/* Floating particles */}
          <div className="absolute inset-0">
            {[...Array(35)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-30"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
                <Target className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">NEURAL PROCESS</span>
              </div>
              
              <h2 className="text-4xl font-bold text-white mb-8 animate-text-glow">
                Our <span className="holographic">Cyber SEO Process</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {processSteps.map((phase, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-6 group"
                  style={{ 
                    transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.05 : -0.05)}px, ${mousePosition.y * 0.05}px)`,
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  <div className={`w-16 h-16 cyber-glass rounded-2xl flex items-center justify-center text-white font-bold text-xl border-glow flex-shrink-0 bg-gradient-to-r ${phase.color} animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                    {phase.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-shadow-glow transition-all duration-300">
                      {phase.title}
                    </h3>
                    <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed text-lg">
                      {phase.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Corner tech accents */}
          <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-purple-400/50 animate-pulse"></div>
          <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-cyan-400/50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-pink-400/50 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-green-400/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>
    </section>
  );
};

export default SEO;