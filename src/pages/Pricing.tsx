import React, { useState, useEffect } from 'react';
import { Check, X, Zap, Star, Crown, Diamond, Rocket, Brain, Cpu, Shield, Eye, Target } from 'lucide-react';
import { websitePricingPlans, ecommercePricingPlans, webAppPricingPlans } from '../constants/data';
import { useNavigate } from 'react-router-dom';

const Pricing: React.FC = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('websites');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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

  const getPricingPlans = () => {
    switch (activeCategory) {
      case 'websites':
        return websitePricingPlans.map((plan, index) => ({
          ...plan,
          cyberTitle: ['Osnovni', 'Premium', 'Napredni'][index],
          icon: [<Rocket className="w-8 h-8" />, <Crown className="w-8 h-8" />, <Diamond className="w-8 h-8" />][index],
          color: ['from-blue-400 to-blue-600', 'from-purple-500 to-purple-700', 'from-indigo-500 to-indigo-700'][index]
        }));
      case 'ecommerce':
        return ecommercePricingPlans.map((plan, index) => ({
          ...plan,
          cyberTitle: ['Osnovni', 'Premium', 'Napredni'][index],
          icon: [<Rocket className="w-8 h-8" />, <Crown className="w-8 h-8" />, <Diamond className="w-8 h-8" />][index],
          color: ['from-green-400 to-green-600', 'from-emerald-500 to-emerald-700', 'from-teal-500 to-teal-700'][index]
        }));
      case 'webapps':
        return webAppPricingPlans.map((plan, index) => ({
          ...plan,
          cyberTitle: ['Osnovni', 'Premium', 'Napredni'][index],
          icon: [<Rocket className="w-8 h-8" />, <Crown className="w-8 h-8" />, <Diamond className="w-8 h-8" />][index],
          color: ['from-purple-400 to-purple-600', 'from-pink-500 to-pink-700', 'from-violet-500 to-violet-700'][index]
        }));
      default:
        return [];
    }
  };

  const getCategoryTitle = () => {
    switch (activeCategory) {
      case 'websites':
        return 'Web Stranice';
      case 'ecommerce':
        return 'E-commerce';
      case 'webapps':
        return 'Web Aplikacije';
      default:
        return 'Digitalna Rješenja';
    }
  };

  const categories = [
    { 
      id: 'websites', 
      name: 'Web Stranice', 
      description: 'Responzivna iskustva',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-blue-500 to-purple-600'
    },
    { 
      id: 'ecommerce', 
      name: 'E-commerce', 
      description: 'E-commerce platforme',
      icon: <Zap className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-600'
    },
    { 
      id: 'webapps', 
      name: 'Web Aplikacije', 
      description: 'Web aplikacije',
      icon: <Cpu className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-600'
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
            <linearGradient id="pricingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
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
              stroke="url(#pricingGrad)"
              strokeWidth="1"
              strokeDasharray="4,4"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </svg>
        
        {/* Data streams */}
        {[...Array(18)].map((_, i) => (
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
            <Star className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">CJENIK 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">PAKETI</span>
            <br />
            <span className="holographic">USLUGA</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-2xl text-gray-300 leading-relaxed text-shadow-glow">
            Odaberite svoj <span className="gradient-text-cyber font-bold">digitalni evolucijski</span> paket s 
            naprednim značajkama i optimizacijom.
          </p>
        </div>

        {/* Category Selection */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group px-8 py-6 rounded-2xl font-bold transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 ${
                activeCategory === category.id
                  ? 'cyber-card glow-purple scale-110'
                  : 'cyber-glass hover:glow-blue border border-white/20'
              }`}
              style={{ 
                transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}></div>
              
              <div className="relative flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} text-white transition-transform duration-300 group-hover:scale-110 group-hover:animate-hologram`}>
                  {category.icon}
                </div>
                <div className="text-left">
                  <div className={`font-bold text-xl transition-colors duration-300 ${
                    activeCategory === category.id ? 'text-purple-300' : 'text-white group-hover:text-purple-300'
                  }`}>
                    {category.name}
                  </div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">{category.description}</div>
                </div>
              </div>
              
              {activeCategory === category.id && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
              )}
            </button>
          ))}
        </div>

        {/* Category Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6 animate-text-glow">
            Packages for <span className="holographic">{getCategoryTitle()}</span>
          </h2>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {getPricingPlans().map((plan: any, index: number) => (
            <div 
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative cyber-card rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-8 hover:rotate-1 flex flex-col ${
                plan.isPopular ? 'glow-purple scale-105 border-2 border-purple-400/50' : 'hover:glow-blue border border-white/10'
              } ${hoveredCard === index ? 'z-10' : ''}`}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Popular badge */}
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-6 py-3 rounded-bl-2xl flex items-center gap-2 animate-pulse z-20">
                  <Star className="w-4 h-4 fill-current" />
                  NAJPOPULARNIJE
                </div>
              )}

              {/* Particle effects for hovered card */}
              {hoveredCard === index && (
                <div className="absolute inset-0">
                  {[...Array(25)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${plan.color} rounded-full animate-particle-float opacity-60`}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Gradient background effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative p-10 flex-grow">
                {/* Plan header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {plan.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-shadow-glow transition-all duration-300">
                      {plan.cyberTitle}
                    </h3>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">
                      {activeCategory === 'websites' && 'Web Stranica'}
                      {activeCategory === 'ecommerce' && 'E-commerce'}
                      {activeCategory === 'webapps' && 'Web Aplikacija'}
                    </div>
                  </div>
                </div>
                
                {/* Pricing */}
                <div className="mb-10">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-sm text-gray-400 uppercase tracking-wider">OD</span>
                    <span className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent group-hover:animate-text-glow transition-all duration-300`}>
                      {plan.price}€
                    </span>
                  </div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">Jednokratna investicija</div>
                </div>
                
                {/* Features */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature: any, featureIndex: number) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-start gap-4 transform transition-all duration-300 hover:translate-x-3"
                      style={{ transitionDelay: `${featureIndex * 50}ms` }}
                    >
                      {feature.included ? (
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center flex-shrink-0 mt-0.5 animate-pulse`}>
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <X className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                      <span className={`font-medium transition-colors duration-300 ${
                        feature.included ? "text-gray-300 group-hover:text-white" : "text-gray-500"
                      }`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* CTA Button */}
              <div className="p-10 pt-0">
                <button 
                  onClick={() => navigate('/contact')}
                  className={`w-full py-5 rounded-2xl font-bold transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 text-lg ${
                    plan.isPopular 
                      ? 'cyber-button liquid-button' 
                      : 'cyber-glass text-white hover:glow-blue border border-white/20 hover:border-white/40'
                  }`}
                >
                  <Rocket className="w-5 h-5" />
                  <span className="uppercase tracking-wide">POKRENI PROJEKT</span>
                  <Zap className="w-5 h-5" />
                </button>
              </div>
              
              {/* Corner tech accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              
              {/* Hover glow effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${plan.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none blur-xl`}></div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="cyber-card rounded-3xl p-12 max-w-5xl mx-auto mt-20 mb-20 relative overflow-hidden">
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
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-6 border-glow">
                <Shield className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">UKLJUČENO U SVE</span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-6 animate-text-glow">
                Što je uključeno u sve <span className="holographic">pakete</span>?
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="cyber-glass rounded-2xl p-8 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300 hover:glow-purple">
                <h4 className="font-bold text-purple-300 mb-6 flex items-center gap-3 text-lg">
                  <Rocket className="w-6 h-6 animate-pulse" />
                  Hosting i Domena:
                </h4>
                <ul className="space-y-3">
                  {[
                    'Hosting (1 godina)',
                    'Upravljanje domenom (1 godina)', 
                    'SSL certifikati',
                    'Optimizacija',
                    'Mreža'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-gray-300 hover:text-white transition-colors duration-300">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-4 animate-pulse"></div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="cyber-glass rounded-2xl p-8 border border-cyan-400/30 hover:border-cyan-400/60 transition-all duration-300 hover:glow-blue">
                <h4 className="font-bold text-cyan-300 mb-6 flex items-center gap-3 text-lg">
                  <Brain className="w-6 h-6 animate-pulse" />
                  Podrška:
                </h4>
                <ul className="space-y-3">
                  {[
                    'Tehnička podrška',
                    'Korisnički trening',
                    'Dokumentacija',
                    '24/7 monitoring',
                    'Preventivno održavanje'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-gray-300 hover:text-white transition-colors duration-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-4 animate-pulse"></div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          {/* Corner tech accents */}
          <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-purple-400/50 animate-pulse"></div>
          <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-cyan-400/50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-pink-400/50 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-green-400/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
        
        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="cyber-card rounded-3xl p-12 max-w-3xl mx-auto relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-6 border-glow">
                <Target className="w-5 h-5 mr-2 animate-pulse" />
                <span className="holographic">PRILAGOĐENA RJEŠENJA</span>
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-6 animate-text-glow">
                Trebate <span className="holographic">Prilagođeno Rješenje</span>?
              </h2>
              
              <p className="text-xl text-gray-300 mb-8 text-shadow-glow">
                Stvaramo prilagođena <span className="gradient-text-cyber font-bold">rješenja</span> za 
                tvrtke s jedinstvenim zahtjevima u digitalnom svijetu.
              </p>
              
              <button 
                onClick={() => navigate('/contact')}
                className="group cyber-button liquid-button text-xl font-bold px-12 py-6 transform hover:scale-105"
              >
                <Brain className="w-6 h-6 mr-3" />
                <span>ZATRAŽITE PRILAGOĐENU PONUDU</span>
                <Rocket className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:rotate-12" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;