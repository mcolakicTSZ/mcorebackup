import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Brain, Rocket, Zap, Code, Users, Target, Eye, Cpu, Shield } from 'lucide-react';

const About: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;
      
      const elementTop = imageRef.current.getBoundingClientRect().top;
      const elementHeight = imageRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrollPercent = Math.max(0, Math.min(1, (windowHeight - elementTop) / (windowHeight + elementHeight)));
      
      const translateY = 50 - (scrollPercent * 50);
      imageRef.current.style.transform = `translateY(${translateY}px) rotateY(${scrollPercent * 10}deg)`;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % 3);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);

  const sections = [
    {
      title: "Naša Misija",
      description: "Stvarati revolucionarna digitalna rješenja koja transformiraju tvrtke u lidere budućnosti.",
      icon: <Brain className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Naša Vizija", 
      description: "Postati globalno prepoznati kao pioniri web developmenta i digitalnih rješenja u digitalnom svijetu.",
      icon: <Eye className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Naše Vrijednosti",
      description: "Inovativnost, visoka kvaliteta, transparentnost i uspjeh klijenata su DNA našeg poslovanja.",
      icon: <Target className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500"
    }
  ];

  const advantages = [
    {
      title: "Tehnološki Pristup",
      points: [
        "Napredna tehnološka rješenja",
        "Inovativne ideje",
        "Agilna metodologija",
        "Brza prilagodba"
      ],
      color: "from-purple-500 to-pink-500",
      icon: <Rocket className="w-6 h-6" />
    },
    {
      title: "Personalizirani Pristup",
      points: [
        "Posvećena pažnja prema svakom projektu",
        "Direktna komunikacija",
        "Fleksibilnost u razvoju",
        "Trenutni odziv na zahtjeve"
      ],
      color: "from-blue-500 to-cyan-500",
      icon: <Brain className="w-6 h-6" />
    },
    {
      title: "Mjerljivi Rezultati",
      points: [
        "Jasno definirani ciljevi",
        "Mjerljivi rezultati",
        "Kontinuirano poboljšanje",
        "Dugoročno partnerstvo"
      ],
      color: "from-green-500 to-emerald-500",
      icon: <Target className="w-6 h-6" />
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
            <linearGradient id="aboutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(30)].map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#aboutGrad)"
              strokeWidth="1"
              strokeDasharray="4,4"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.1}s` }}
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
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 6}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Users className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">O NAMA</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">DIGITALNI</span>
            <br />
            <span className="holographic">INOVATORI</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-2xl text-gray-300 leading-relaxed text-shadow-glow">
            Mi smo <span className="gradient-text-cyber font-bold">mladi tim web developera</span> 
            koji donosi svježe pristupe digitalnoj evoluciji.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Story Section */}
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-white mb-8 animate-text-glow">
              Naša <span className="holographic">Priča</span>
            </h2>
            
            <div className="space-y-6 text-xl text-gray-300 leading-relaxed">
              <p className="text-shadow-glow">
                Osnovana <span className="gradient-text-cyber font-bold">2023. godine</span>, M Core Solutions nastala je iz 
                zajedničke strasti za <span className="text-purple-300 font-bold">web development</span> i 
                želje za stvaranje revolucionarnih digitalnih rješenja koja nadilaze tradicionalne granice.
              </p>
              
              <p className="text-shadow-glow">
                Kao <span className="gradient-text-cyber font-bold">mlada web agencija</span>, donosimo svježe 
                perspektive i najnovije pristupe web developmentu, kombinirajući najnovije 
                <span className="text-cyan-300 font-bold"> tehnologije</span> s personaliziranom pažnjom prema svakom projektu.
              </p>
              
              <p className="text-shadow-glow">
                Iako smo na početku našeg <span className="text-pink-300 font-bold">digitalnog putovanja</span>, 
                već smo uspješno realizirali nekoliko revolucionarnih projekata i izgradili jaka 
                partnerstva s našim klijentima u digitalnom svijetu.
              </p>
            </div>
          </div>
          
          {/* Holographic Team Image */}
          <div className="relative" ref={imageRef}>
            {/* Morphing background blobs */}
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full animate-liquid-morph filter blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full animate-morphing filter blur-3xl" style={{ animationDelay: '3s' }}></div>
            
            {/* Main image with cyber effects */}
            <div 
              className="relative cyber-card rounded-3xl overflow-hidden group animate-hologram"
              style={{ 
                transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px) rotateY(${mousePosition.x * 0.1}deg) rotateX(${mousePosition.y * -0.1}deg)`,
              }}
            >
              <img 
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="M Core Solutions Tim" 
                className="w-full h-auto transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              
              {/* Holographic overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-cyan-500/20 group-hover:opacity-80 transition-opacity duration-500"></div>
              
              {/* Cyber scan lines */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-data-stream"
                    style={{
                      top: `${i * 8.33}%`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
              
              {/* Corner tech accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-purple-400 animate-pulse"></div>
              <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-cyan-400 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-pink-400 animate-pulse" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-green-400 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
            </div>
            
            {/* Floating tech elements */}
            <div className="absolute -top-12 -right-12 w-20 h-20 cyber-glass rounded-full flex items-center justify-center animate-float glow-purple">
              <Zap className="w-10 h-10 text-purple-400 animate-pulse" />
            </div>
            <div className="absolute -bottom-12 -left-12 w-16 h-16 cyber-glass rounded-full flex items-center justify-center animate-float glow-blue" style={{ animationDelay: '1s' }}>
              <Cpu className="w-8 h-8 text-blue-400 animate-pulse" />
            </div>
            <div className="absolute top-1/2 -left-16 w-12 h-12 cyber-glass rounded-full flex items-center justify-center animate-float glow-pink" style={{ animationDelay: '2s' }}>
              <Code className="w-6 h-6 text-pink-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values with interactive cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {sections.map((section, index) => (
            <div 
              key={index}
              className={`cyber-card rounded-2xl p-8 cursor-pointer transition-all duration-500 relative overflow-hidden ${
                activeSection === index ? 'glow-purple scale-105' : 'hover:scale-102'
              }`}
              onClick={() => setActiveSection(index)}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-0 hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              {/* Active section particles */}
              {activeSection === index && (
                <div className="absolute inset-0">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${section.color} rounded-full animate-particle-float opacity-60`}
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
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${section.color} flex items-center justify-center mb-6 animate-hologram hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {section.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 hover:text-shadow-glow transition-all duration-300">
                  {section.title}
                </h3>
                
                <p className="text-gray-300 hover:text-gray-200 transition-colors duration-300 leading-relaxed">
                  {section.description}
                </p>
                
                {/* Active indicator */}
                {activeSection === index && (
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${section.color} rounded-r-full animate-pulse`}></div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us - Cyber Style */}
        <div className="cyber-card rounded-3xl p-12 md:p-16 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5 animate-cyberpunk"></div>
          
          {/* Floating particles */}
          <div className="absolute inset-0">
            {[...Array(40)].map((_, i) => (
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
                <Shield className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">ZAŠTO ODABRATI NAS</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-text-glow">
                Naše <span className="holographic">Prednosti</span>
              </h2>
              
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto rounded-full animate-cyberpunk"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {advantages.map((advantage, index) => (
                <div 
                  key={index}
                  className="space-y-6"
                  style={{ 
                    transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.05 : -0.05)}px, ${mousePosition.y * 0.05}px)`,
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${advantage.color} flex items-center justify-center animate-hologram`}>
                      <div className="text-white">
                        {advantage.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white hover:text-shadow-glow transition-all duration-300">
                      {advantage.title}
                    </h3>
                  </div>
                  
                  <ul className="space-y-4">
                    {advantage.points.map((point, pointIndex) => (
                      <li 
                        key={pointIndex} 
                        className="flex items-start group hover:translate-x-2 transition-transform duration-300"
                        style={{ transitionDelay: `${pointIndex * 50}ms` }}
                      >
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${advantage.color} flex items-center justify-center mr-4 mt-1 animate-pulse group-hover:scale-110 transition-transform duration-300`}>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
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

export default About;