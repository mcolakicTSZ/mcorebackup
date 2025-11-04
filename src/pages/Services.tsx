import React, { useState, useEffect } from 'react';
import { Code, Server, ShoppingBag, Smartphone, RefreshCw, Globe, Wrench, Shield, Brain, Cpu, Rocket, Zap, Eye, Target, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServiceDetail: React.FC<{
  icon: JSX.Element;
  title: string;
  description: string;
  features: string[];
  benefits: string[];
  color: string;
  index: number;
  mousePosition: { x: number; y: number };
}> = ({ icon, title, description, features, benefits, color, index, mousePosition }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group cyber-card rounded-3xl p-10 cyber-hover relative overflow-hidden cursor-pointer"
      onClick={() => navigate('/contact')}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
        animationDelay: `${index * 0.1}s`
      }}
    >
      {/* Animated background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
      
      {/* Particle effects on hover */}
      {isHovered && (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-gradient-to-r ${color} rounded-full animate-particle-float opacity-60`}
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
        {/* Icon with holographic effect */}
        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${color} flex items-center justify-center mb-8 animate-hologram group-hover:scale-110 transition-transform duration-500 glow-purple`}>
          <div className="text-white text-3xl">
            {icon}
          </div>
        </div>
        
        <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-shadow-glow transition-all duration-300">
          {title}
        </h3>
        
        <p className="text-xl text-gray-300 mb-10 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
          {description}
        </p>
        
        <div className="space-y-10">
          {/* Features */}
          <div className="cyber-glass rounded-2xl p-8 transition-all duration-300 hover:glow-blue border border-white/10">
                          <h4 className="font-bold text-white mb-6 flex items-center text-lg">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center mr-4 animate-pulse`}>
                  <Code size={20} className="text-white" />
                </div>
                ZNAČAJKE
              </h4>
            <ul className="space-y-4">
              {features.map((feature, featureIndex) => (
                <li 
                  key={featureIndex} 
                  className="flex items-start transform transition-all duration-300 hover:translate-x-3"
                  style={{ transitionDelay: `${featureIndex * 50}ms` }}
                >
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-4 mt-2 animate-pulse"></div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Benefits */}
          <div className="cyber-glass rounded-2xl p-8 transition-all duration-300 hover:glow-green border border-white/10">
                          <h4 className="font-bold text-white mb-6 flex items-center text-lg">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mr-4 animate-pulse">
                  <Shield size={20} className="text-white" />
                </div>
                PREDNOSTI
              </h4>
            <ul className="space-y-4">
              {benefits.map((benefit, benefitIndex) => (
                <li 
                  key={benefitIndex} 
                  className="flex items-start transform transition-all duration-300 hover:translate-x-3"
                  style={{ transitionDelay: `${benefitIndex * 50}ms` }}
                >
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-4 mt-2 animate-pulse"></div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-10">
          <div className={`group/btn inline-flex items-center px-8 py-4 cyber-glass rounded-2xl text-white font-bold transition-all duration-300 hover:glow-purple border border-white/20 hover:border-white/40 bg-gradient-to-r ${color} hover:scale-105`}>
            <Rocket className="w-5 h-5 mr-3 animate-pulse" />
            <span className="uppercase tracking-wide">LAUNCH PROJECT</span>
            <ArrowRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover/btn:translate-x-2" />
          </div>
        </div>
      </div>
      
      {/* Corner tech accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl blur-xl`}></div>
    </div>
  );
};

const Services: React.FC = () => {
  const navigate = useNavigate();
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

  const services = [
    {
      icon: <Globe size={48} />,
      title: "Web Stranice",
      description: "Profesionalne web stranice koje privlače pažnju i donose rezultate. Savršen spoj dizajna i funkcionalnosti.",
      features: [
        "Responzivni dizajn za sve uređaje",
        "SEO optimizacija", 
        "Brzo učitavanje stranica",
        "Jednostavno upravljanje sadržajem",
        "Google Analytics integracija"
      ],
      benefits: [
        "Povećana digitalna vidljivost",
        "Poboljšano korisničko iskustvo",
        "Optimizacija konverzija",
        "Profesionalni brend identitet",
        "Jednostavno održavanje"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <ShoppingBag size={48} />,
      title: "E-commerce Rješenja",
      description: "Napredne online trgovine koje maksimiziraju vašu prodaju. Od jednostavnih do kompleksnih rješenja.",
      features: [
        "Sigurni sustavi plaćanja",
        "Upravljanje zalihama",
        "Praćenje narudžbi",
        "Korisnički računi",
        "Sustav ocjena i recenzija"
      ],
      benefits: [
        "24/7 automatizirana prodaja",
        "Optimizirani poslovni procesi",
        "Proširena tržišna dostupnost",
        "Napredna analitika prodaje",
        "Mogućnosti eksponencijalnog rasta"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Brain size={48} />,
      title: "Web Aplikacije",
      description: "Prilagođene web aplikacije koje digitaliziraju vaše poslovne procese i povećavaju efikasnost.",
      features: [
        "Prilagođena poslovna logika",
        "Napredna autentifikacija",
        "Integracija s postojećim sustavima",
        "API razvoj",
        "Skalabilna arhitektura"
      ],
      benefits: [
        "Povećana poslovna efikasnost",
        "Automatizacija radnih procesa",
        "Centralizirano upravljanje podacima",
        "Poboljšana produktivnost",
        "Nepremostiva konkurentska prednost"
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Smartphone size={48} />,
      title: "Mobilni Razvoj",
      description: "Mobilno-optimizirana rješenja koja pružaju izvrsno korisničko iskustvo na svim uređajima.",
      features: [
        "Mobilno-optimizirano sučelje",
        "Progresivne web aplikacije (PWA)",
        "Brze performanse",
        "Responzivni dizajn",
        "Kompatibilnost s različitim platformama"
      ],
      benefits: [
        "Maksimalna mobilna angažiranost",
        "Superiorno korisničko iskustvo",
        "Smanjeni bounce rate",
        "Proširena dostupnost publike",
        "Poboljšani Google ranking"
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Wrench size={48} />,
      title: "Održavanje i Podrška",
      description: "Kontinuirana podrška i održavanje kako bi vaša web stranica uvijek radila optimalno.",
      features: [
        "Automatizirana ažuriranja sustava",
        "Proaktivni sigurnosni nadzor",
        "Optimizacija performansi",
        "Tehnička podrška 24/7",
        "Automatizirani backup i oporavak"
      ],
      benefits: [
        "Neprekidni poslovni rad",
        "Maksimalna sigurnosna zaštita",
        "Optimalne performanse",
        "Trenutna tehnička podrška",
        "Potpuna digitalna sigurnost"
      ],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Shield size={48} />,
      title: "Sigurnost i Optimizacija",
      description: "Napredne sigurnosne mjere i optimizacija za maksimalnu vidljivost i zaštitu vašeg digitalnog poslovanja.",
      features: [
        "SSL certifikati i enkripcija",
        "Sustavi za detekciju prijetnji",
        "Automatizirani sigurnosni backupi",
        "Monitoring sustava",
        "Optimizacija brzine učitavanja"
      ],
      benefits: [
        "Maksimalna zaštita podataka",
        "Brzo učitavanje stranica",
        "Poboljšani SEO rezultati",
        "Povećano povjerenje korisnika",
        "Nepokolebljiva stabilnost sustava"
      ],
      color: "from-red-500 to-pink-500"
    }
  ];

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Neural network connections */}
        <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="serviceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
              stroke="url(#serviceGrad)"
              strokeWidth="1"
              strokeDasharray="3,3"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </svg>
        
        {/* Floating data streams */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-25"
            style={{
              top: `${Math.random() * 100}%`,
              width: '300px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Eye className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">DIGITALNE USLUGE 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">DIGITALNA</span>
            <br />
            <span className="holographic">EVOLUCIJA</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-2xl text-gray-300 leading-relaxed text-shadow-glow">
            Doživite budućnost digitalnih rješenja kroz naše 
            <span className="gradient-text-cyber font-bold"> najnovije tehnologije</span> i 
            inovativne pristupe razvoju.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <ServiceDetail 
              key={index} 
              {...service} 
              index={index}
              mousePosition={mousePosition}
            />
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="cyber-card rounded-3xl p-12 max-w-4xl mx-auto relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
            
            {/* Floating particles */}
            <div className="absolute inset-0">
              {[...Array(25)].map((_, i) => (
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
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-6 border-glow">
                <Target className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">SPREMNO ZA POKRETANJE</span>
              </div>
              
              <h3 className="text-4xl font-bold text-white mb-6 animate-text-glow">
                Spremni za ulazak u <span className="holographic">Digitalnu Budućnost</span>?
              </h3>
              
              <p className="text-xl text-gray-300 mb-10 text-shadow-glow max-w-2xl mx-auto">
                Transformirajte svoje poslovanje s našim naprednim rješenjima i inovacijama. 
                Budućnost digitalnog je ovdje.
              </p>
              
              <button
                onClick={() => navigate('/contact')}
                className="group cyber-button liquid-button text-2xl font-bold px-16 py-6 transform hover:scale-105"
              >
                <Brain className="w-8 h-8 mr-4" />
                <span>POKRENI PROJEKT</span>
                <Rocket className="w-8 h-8 ml-4 transition-transform duration-300 group-hover:rotate-12" />
              </button>
            </div>
            
            {/* Corner tech accents */}
            <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-purple-400/50 animate-pulse"></div>
            <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-cyan-400/50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-pink-400/50 animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-green-400/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;