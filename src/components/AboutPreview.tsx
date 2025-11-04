import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Zap, Brain, Rocket, Code, Users, Target, ArrowRight, Cpu } from 'lucide-react';


const AboutPreview: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeFeature, setActiveFeature] = useState(0);


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Moderne Tehnologije',
      description: 'Koristimo najnovije tehnologije za brze i sigurne aplikacije',
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Brza Izrada',
      description: 'Vaš projekt možemo završiti u rekordnom vremenu',
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Kvalitetan Kod',
      description: 'Čist, održavan kod koji se lako proširuje',
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section id="about" className="py-32 bg-cyber relative overflow-hidden">
      {/* Neural network background */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
          </defs>
          {[...Array(20)].map((_, i) => (
            <circle
              key={i}
              cx={`${Math.random() * 100}%`}
              cy={`${Math.random() * 100}%`}
              r="2"
              fill="url(#neuralGrad)"
              className="animate-pulse"
              style={{ animationDelay: `${Math.random() * 2}s` }}
            />
          ))}
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold border-glow">
              <Users className="w-5 h-5 mr-2 animate-pulse" />
              <span className="holographic">O NAMA</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              <span className="neon-text">O NAMA</span><br />
              <span className="holographic animate-text-glow">M CORE SOLUTIONS</span>
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed text-shadow-glow">
              M Core Solutions je tvrtka za izradu web stranica u Zagrebu. Specijalizirani smo za izradu modernih, responzivnih web stranica koje privlače kupce i konvertiraju posjete u prodaju.
            </p>
            
            {/* Animated features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`cyber-card rounded-xl p-6 transition-all duration-500 cursor-pointer ${
                    activeFeature === index ? 'glow-purple scale-105' : 'hover:scale-102'
                  }`}
                  onClick={() => setActiveFeature(index)}
                  style={{ 
                    transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center animate-hologram`}>
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-shadow-glow">
                        {feature.title}
                      </h3>
                      <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Active indicator */}
                  {activeFeature === index && (
                    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${feature.color} rounded-r-full animate-pulse`}></div>
                  )}
                </div>
              ))}
            </div>
            
            <Link
              to="/about"
              className="group inline-flex items-center cyber-button liquid-button text-lg font-bold"
            >
              <Target className="w-6 h-6 mr-3" />
              <span>O NAMA</span>
              <ArrowRight className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </div>
          
          {/* Holographic team image */}
          <div className="relative">
            {/* Morphing background blobs */}
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full animate-liquid-morph filter blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full animate-morphing filter blur-3xl" style={{ animationDelay: '2s' }}></div>
            
            {/* Main image container */}
            <div 
              className="relative cyber-card rounded-3xl overflow-hidden group animate-hologram"
              style={{ 
                transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px) rotateY(${mousePosition.x * 0.1}deg) rotateX(${mousePosition.y * -0.1}deg)`,
              }}
            >
              <img 
                src="https://images.pexels.com/photos/3182811/pexels-photo-3182811.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="M Core Solutions Cyber Team" 
                className="w-full h-auto transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              
              {/* Holographic overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-cyan-500/20 group-hover:opacity-80 transition-opacity duration-500"></div>
              
              {/* Cyber scan lines */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500">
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
              
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400 animate-pulse"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400 animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            </div>
            
            {/* Floating tech elements */}
            <div className="absolute -top-8 -right-8 w-16 h-16 cyber-glass rounded-full flex items-center justify-center animate-float glow-purple">
              <Zap className="w-8 h-8 text-purple-400 animate-pulse" />
            </div>
            <div className="absolute -bottom-8 -left-8 w-12 h-12 cyber-glass rounded-full flex items-center justify-center animate-float glow-blue" style={{ animationDelay: '1s' }}>
              <Cpu className="w-6 h-6 text-blue-400 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;