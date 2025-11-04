import React, { useState, useEffect } from 'react';
import { Shield, RefreshCw, Zap, Clock, Bell, Settings, Brain, Cpu, Rocket, Target, Eye } from 'lucide-react';

const Maintenance: React.FC = () => {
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
      icon: <Shield className="w-10 h-10" />,
      title: "Quantum Security Protection",
      description: "Advanced AI-powered security updates and protection against cyber threats in the digital realm.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <RefreshCw className="w-10 h-10" />,
      title: "Neural System Updates",
      description: "Keeping all system components updated with the latest quantum technologies for optimal performance.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "AI Performance Optimization",
      description: "Continuous optimization of loading speeds and overall performance through machine learning algorithms.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "24/7 Cyber Monitoring",
      description: "Constant monitoring of availability and performance of your website through our neural network.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Bell className="w-10 h-10" />,
      title: "Predictive Support",
      description: "Identifying and resolving potential problems before they affect your business operations.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: "Neural Technical Support",
      description: "Expert technical support for all aspects of your website through our AI-powered assistance.",
      color: "from-pink-500 to-rose-500"
    }
  ];

  const maintenanceAspects = [
    {
      title: "Cyber Technical Aspects",
      items: [
        "Quantum security updates",
        "Neural data backups",
        "AI database optimization",
        "Cyber server monitoring",
        "Blockchain SSL certificates"
      ],
      color: "from-purple-500 to-pink-500",
      icon: <Cpu className="w-8 h-8" />
    },
    {
      title: "Neural Support & Development",
      items: [
        "AI-powered technical support",
        "Quantum content modifications",
        "Cyber consulting services",
        "Neural monthly reports",
        "Emergency quantum interventions"
      ],
      color: "from-blue-500 to-cyan-500",
      icon: <Brain className="w-8 h-8" />
    }
  ];

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Neural particles */}
        {[...Array(45)].map((_, i) => (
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
        
        {/* Data streams */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-25"
            style={{
              top: `${Math.random() * 100}%`,
              width: '300px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Shield className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">NEURAL MAINTENANCE</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">CYBER</span>
            <br />
            <span className="holographic">MAINTENANCE</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-2xl text-gray-300 leading-relaxed text-shadow-glow">
            Ensure uninterrupted operation of your website with our 
            <span className="gradient-text-cyber font-bold"> AI-powered maintenance</span> and quantum technical support.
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
                  {[...Array(12)].map((_, i) => (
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
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-shadow-glow transition-all duration-300">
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
            </div>
          ))}
        </div>

        {/* What's Included Section */}
        <div className="cyber-card rounded-3xl p-12 md:p-16 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
                <Target className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">INCLUDED FEATURES</span>
              </div>
              
              <h2 className="text-4xl font-bold text-white mb-8 animate-text-glow">
                What's Included in Our <span className="holographic">Neural Maintenance</span>?
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {maintenanceAspects.map((aspect, index) => (
                <div 
                  key={index}
                  className="cyber-glass rounded-2xl p-8 border border-white/10 hover:glow-purple transition-all duration-300 relative overflow-hidden"
                  style={{ 
                    transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                  }}
                >
                  {/* Background particles */}
                  <div className="absolute inset-0">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className={`absolute w-1 h-1 bg-gradient-to-r ${aspect.color} rounded-full animate-particle-float opacity-40`}
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${aspect.color} flex items-center justify-center animate-hologram`}>
                        <div className="text-white">
                          {aspect.icon}
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white hover:text-shadow-glow transition-all duration-300">
                        {aspect.title}
                      </h3>
                    </div>
                    
                    <ul className="space-y-4">
                      {aspect.items.map((item, itemIndex) => (
                        <li 
                          key={itemIndex} 
                          className="flex items-center text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2"
                          style={{ transitionDelay: `${itemIndex * 50}ms` }}
                        >
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${aspect.color} mr-4 animate-pulse`}></div>
                          <span className="font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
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

export default Maintenance;