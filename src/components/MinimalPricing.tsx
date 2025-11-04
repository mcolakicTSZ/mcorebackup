import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Zap, Star, Rocket, Crown, Diamond, Cpu, Shield } from 'lucide-react';


const MinimalPricing: React.FC = () => {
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

  const categories = [
    { 
      id: 'websites', 
      name: 'Cyber Websites', 
      icon: <Rocket className="w-6 h-6" />,
      color: 'from-blue-500 to-purple-600',
      description: 'Futuristic & Neural'
    },
    { 
      id: 'ecommerce', 
      name: 'Quantum Shops', 
      icon: <Diamond className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-600',
      description: 'AI-Powered Commerce'
    },
    { 
      id: 'webapps', 
      name: 'Neural Apps', 
      icon: <Cpu className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-600',
      description: 'Intelligent Systems'
    }
  ];

  const pricingData = {
    websites: [
      {
        name: 'Cyber Basic',
        price: '450€',
        popular: false,
        features: ['Neural Responsive Design', 'AI SEO Optimization', 'Quantum Contact Forms', 'Holographic SSL', 'Cyber Hosting (1 year)'],
        color: 'from-blue-400 to-blue-600',
        icon: <Rocket className="w-8 h-8" />
      },
      {
        name: 'Cyber Premium',
        price: '800€',
        popular: true,
        features: ['Advanced Neural Design', 'AI Content Management', 'Predictive Analytics', 'Holographic Animations', 'Quantum Security'],
        color: 'from-purple-500 to-purple-700',
        icon: <Crown className="w-8 h-8" />
      },
      {
        name: 'Cyber Advanced',
        price: '1200€',
        popular: false,
        features: ['Unlimited Neural Pages', 'AI-Powered CMS', 'Machine Learning SEO', 'Holographic UI/UX', 'Quantum Maintenance'],
        color: 'from-indigo-500 to-indigo-700',
        icon: <Diamond className="w-8 h-8" />
      }
    ],
    ecommerce: [
      {
        name: 'Quantum Basic',
        price: '800€',
        popular: false,
        features: ['AI Product Catalog', 'Crypto Payment Gateway', 'Neural Inventory', 'Blockchain Analytics', 'Cyber Security'],
        color: 'from-green-400 to-green-600',
        icon: <Rocket className="w-8 h-8" />
      },
      {
        name: 'Quantum Premium',
        price: '1500€',
        popular: true,
        features: ['AR Product Preview', 'Multi-Crypto Payments', 'AI Recommendations', 'Global Quantum Commerce', 'Neural Customer Support'],
        color: 'from-emerald-500 to-emerald-700',
        icon: <Crown className="w-8 h-8" />
      },
      {
        name: 'Quantum Advanced',
        price: '2500€',
        popular: false,
        features: ['Unlimited AI Products', 'Quantum Payment Systems', 'Neural ERP Integration', 'Holographic Shopping', 'Cyber Maintenance'],
        color: 'from-teal-500 to-teal-700',
        icon: <Diamond className="w-8 h-8" />
      }
    ],
    webapps: [
      {
        name: 'Neural Basic',
        price: '600€',
        popular: false,
        features: ['AI-Powered Logic', 'Neural Responsive Design', 'Quantum Authentication', 'Cyber Security', 'Cloud Hosting'],
        color: 'from-purple-400 to-purple-600',
        icon: <Rocket className="w-8 h-8" />
      },
      {
        name: 'Neural Premium',
        price: '1200€',
        popular: true,
        features: ['Machine Learning Core', 'Quantum Database', 'AI API Integration', 'Neural Administration', 'Predictive Security'],
        color: 'from-pink-500 to-pink-700',
        icon: <Crown className="w-8 h-8" />
      },
      {
        name: 'Neural Advanced',
        price: '3500€',
        popular: false,
        features: ['Advanced AI Logic', 'Quantum Multi-User', 'Neural Enterprise Features', 'Holographic Architecture', 'Cyber Maintenance'],
        color: 'from-violet-500 to-violet-700',
        icon: <Diamond className="w-8 h-8" />
      }
    ]
  };

  const currentPlans = pricingData[activeCategory as keyof typeof pricingData];

  return (
    <section id="pricing" className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Floating data streams */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              width: '300px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Neural particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Star className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">CIJENE</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">CIJENE</span>
            <br />
            <span className="holographic">USLUGA</span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
                      <p className="text-xl text-gray-300 leading-relaxed text-shadow-glow">
              Odaberite plan koji odgovara vašim potrebama
            </p>
        </div>

        {/* Interactive Category Selector */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative px-8 py-6 rounded-2xl font-bold transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 ${
                activeCategory === category.id
                  ? 'cyber-card glow-purple scale-110'
                  : 'cyber-glass hover:glow-blue'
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
                  <div className={`font-bold text-lg transition-colors duration-300 ${
                    activeCategory === category.id ? 'text-purple-300' : 'text-white group-hover:text-purple-300'
                  }`}>
                    {category.name}
                  </div>
                  <div className="text-sm text-gray-400">{category.description}</div>
                </div>
              </div>
              
              {activeCategory === category.id && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
              )}
            </button>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {currentPlans.map((plan, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative cyber-card rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-8 hover:rotate-1 ${
                plan.popular 
                  ? 'glow-purple scale-105 border-2 border-purple-400/50' 
                  : 'hover:glow-blue border border-white/10'
              } ${hoveredCard === index ? 'z-10' : ''}`}
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-6 py-3 rounded-bl-2xl flex items-center gap-2 animate-pulse">
                  <Star className="w-4 h-4 fill-current" />
                  NAJPOPULARNIJI
                </div>
              )}

              {/* Animated background particles */}
              {hoveredCard === index && (
                <div className="absolute inset-0">
                  {[...Array(20)].map((_, i) => (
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
              
              <div className="relative p-10">
                {/* Plan icon and name */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {plan.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-shadow-glow transition-all duration-300">
                      {plan.name}
                    </h3>
                    <div className="text-sm text-gray-400 uppercase tracking-wider">
                      {activeCategory === 'websites' && 'Neural Website'}
                      {activeCategory === 'ecommerce' && 'Quantum Commerce'}
                      {activeCategory === 'webapps' && 'AI Application'}
                    </div>
                  </div>
                </div>
                
                {/* Pricing with glow effect */}
                <div className="mb-10">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-sm text-gray-400 uppercase tracking-wider">FROM</span>
                    <span className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent group-hover:animate-text-glow transition-all duration-300`}>
                      {plan.price}
                    </span>
                  </div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider">One-time quantum payment</div>
                </div>
                
                {/* Features with cyber styling */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-start gap-4 transform transition-all duration-300 hover:translate-x-2"
                      style={{ transitionDelay: `${featureIndex * 50}ms` }}
                    >
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center flex-shrink-0 mt-0.5 animate-pulse`}>
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Link
                  to="/contact"
                  className={`group/btn w-full py-5 rounded-2xl font-bold transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 text-lg ${
                    plan.popular 
                      ? 'cyber-button liquid-button' 
                      : 'cyber-glass text-white hover:glow-blue border border-white/20 hover:border-white/40'
                  }`}
                >
                  <Zap className="w-5 h-5" />
                  <span>POČNI SADA</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-2" />
                </Link>
              </div>

              {/* Hover glow effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${plan.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none blur-xl`}></div>
              
              {/* Corner tech accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom Cyber CTA */}
        <div className="text-center mt-20">
          <div className="cyber-card rounded-3xl p-12 max-w-4xl mx-auto relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
            
            {/* Floating particles */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-40"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Zap className="w-8 h-8 text-purple-400 animate-pulse" />
                <h3 className="text-3xl font-bold text-white animate-text-glow">
                  Quantum <span className="holographic">Hosting</span> Included
                </h3>
              </div>
              
              <p className="text-xl text-gray-300 mb-8 text-shadow-glow max-w-2xl mx-auto">
                Every package includes <span className="gradient-text-cyber font-bold">quantum-powered hosting</span> 
                and neural domain management with advanced AI security protocols.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="cyber-glass rounded-xl p-6 border border-purple-400/30">
                  <h4 className="font-bold text-purple-300 mb-4 flex items-center gap-2">
                    <Rocket className="w-5 h-5" />
                    Quantum Hosting Features:
                  </h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>99.99% Quantum Uptime</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span>Edge Computing Network</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span>AI-Powered Optimization</span>
                    </li>
                  </ul>
                </div>
                
                <div className="cyber-glass rounded-xl p-6 border border-cyan-400/30">
                  <h4 className="font-bold text-cyan-300 mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Neural Security:
                  </h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Quantum SSL Encryption</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span>AI Threat Detection</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span>Blockchain Backup</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <Link
                to="/pricing"
                className="group cyber-button liquid-button text-xl font-bold px-12 py-6 transform hover:scale-105"
              >
                <Diamond className="w-6 h-6 mr-3" />
                <span>VIEW ALL PACKAGES</span>
                <ArrowRight className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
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

export default MinimalPricing;