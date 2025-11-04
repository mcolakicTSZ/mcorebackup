import React, { useState, useEffect } from 'react';
import { projectSteps } from '../constants/data';
import { Zap, Brain, Rocket, Shield, Eye, Target, Code, Cpu } from 'lucide-react';


const ProjectSteps: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });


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

  const steps = React.useMemo(() => [
    {
      title: 'Analiza i Planiranje',
      description: 'Analiziramo vaše potrebe i kreiramo detaljan plan projekta'
    },
    {
      title: 'Dizajn i Prototip',
      description: 'Kreiramo moderan dizajn i interaktivni prototip'
    },
    {
      title: 'Razvoj',
      description: 'Programiramo vašu web stranicu koristeći najnovije tehnologije'
    },
    {
      title: 'Testiranje',
      description: 'Testiramo sve funkcionalnosti i optimiziramo performanse'
    },
    {
      title: 'Lansiranje',
      description: 'Lansiramo vašu web stranicu i osiguravamo glatko funkcioniranje'
    },
    {
      title: 'Održavanje',
      description: 'Pružamo kontinuiranu podršku i održavanje'
    }
  ], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [steps.length]);

  const stepIcons = [
    <Brain className="w-8 h-8" />,
    <Eye className="w-8 h-8" />,
    <Code className="w-8 h-8" />,
    <Shield className="w-8 h-8" />,
    <Rocket className="w-8 h-8" />,
    <Target className="w-8 h-8" />
  ];

  const stepColors = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-purple-500',
    'from-pink-500 to-rose-500'
  ];

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Neural network grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Floating data particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        ))}
        
        {/* Neural connections */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="processGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(projectSteps.length - 1)].map((_, i) => (
            <line
              key={i}
              x1="20%"
              y1={`${20 + i * 15}%`}
              x2="80%"
              y2={`${35 + i * 15}%`}
              stroke="url(#processGrad)"
              strokeWidth="2"
              strokeDasharray="5,5"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          ))}
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Cpu className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">PROCES RADA</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">PROCES</span>
            <br />
            <span className="holographic">RADA</span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
                      <p className="text-xl text-gray-300 leading-relaxed text-shadow-glow">
              Kako radimo na vašem projektu
            </p>
        </div>

        {/* Interactive Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`group cyber-card rounded-2xl p-8 cyber-hover relative overflow-hidden cursor-pointer transition-all duration-500 ${
                activeStep === index ? 'glow-purple scale-105' : 'hover:scale-102'
              }`}
              onClick={() => setActiveStep(index)}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stepColors[index]} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              {/* Active step particles */}
              {activeStep === index && (
                <div className="absolute inset-0">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${stepColors[index]} rounded-full animate-particle-float opacity-60`}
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
                {/* Step number and icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${stepColors[index]} flex items-center justify-center animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {stepIcons[index]}
                    </div>
                  </div>
                  <div className={`w-12 h-12 cyber-glass rounded-full flex items-center justify-center text-white font-bold text-xl border-glow ${
                    activeStep === index ? 'animate-pulse' : ''
                  }`}>
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-shadow-glow transition-all duration-300">
                  {step.title}
                </h3>
                
                <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Progress indicator */}
                {activeStep === index && (
                  <div className="mt-6">
                    <div className={`w-full h-1 bg-gradient-to-r ${stepColors[index]} rounded-full animate-pulse`}></div>
                  </div>
                )}
              </div>
              
              {/* Corner accents for active step */}
              {activeStep === index && (
                <>
                  <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-purple-400 animate-pulse"></div>
                  <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-cyan-400 animate-pulse"></div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-pink-400 animate-pulse"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-green-400 animate-pulse"></div>
                </>
              )}
              
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${stepColors[index]} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl blur-xl`}></div>
            </div>
          ))}
        </div>

        {/* Process Navigation */}
        <div className="flex justify-center gap-3 mt-12">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeStep === index
                  ? `bg-gradient-to-r ${stepColors[index]} animate-pulse scale-150`
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              aria-label={`Prikaži korak ${index + 1} cyber procesa`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSteps;