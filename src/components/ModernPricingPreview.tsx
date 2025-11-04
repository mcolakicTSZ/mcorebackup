import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Zap, Star, Globe, ShoppingCart, Code, Sparkles } from 'lucide-react';

const ModernPricingPreview: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('websites');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const categories = [
    { 
      id: 'websites', 
      name: 'Web Stranice', 
      icon: <Globe className="w-5 h-5" />,
      color: 'from-blue-500 to-purple-600',
      description: 'Moderne i responzivne'
    },
    { 
      id: 'ecommerce', 
      name: 'Web Shopovi', 
      icon: <ShoppingCart className="w-5 h-5" />,
      color: 'from-green-500 to-emerald-600',
      description: 'E-commerce platforme'
    },
    { 
      id: 'webapps', 
      name: 'Web Aplikacije', 
      icon: <Code className="w-5 h-5" />,
      color: 'from-purple-500 to-pink-600',
      description: 'Prilagođene aplikacije'
    }
  ];

  const pricingData = {
    websites: [
      {
        name: 'Basic',
        price: '450€',
        popular: false,
        features: ['Do 5 stranica', 'Responzivni dizajn', 'Osnovna SEO optimizacija', 'Kontakt forma', 'SSL certifikat'],
        color: 'from-blue-400 to-blue-600'
      },
      {
        name: 'Premium',
        price: '800€',
        popular: true,
        features: ['Do 15 stranica', 'Napredna SEO optimizacija', 'CMS sustav', 'Google Analytics', 'Prilagođene animacije'],
        color: 'from-purple-500 to-purple-700'
      },
      {
        name: 'Advanced',
        price: '1200€',
        popular: false,
        features: ['Neograničeno stranica', 'Kompletna SEO optimizacija', 'Napredno CMS', 'Premium animacije', '2 mjeseca održavanja'],
        color: 'from-indigo-500 to-indigo-700'
      }
    ],
    ecommerce: [
      {
        name: 'Basic Shop',
        price: '800€',
        popular: false,
        features: ['Do 50 proizvoda', 'Osnovni sustav plaćanja', 'Upravljanje zalihama', 'Osnovne analitike', 'SSL certifikat'],
        color: 'from-green-400 to-green-600'
      },
      {
        name: 'Premium Shop',
        price: '1500€',
        popular: true,
        features: ['Do 500 proizvoda', 'Višestruki načini plaćanja', 'Napredne analitike', 'Međunarodna prodaja', 'Višejezična podrška'],
        color: 'from-emerald-500 to-emerald-700'
      },
      {
        name: 'Advanced Shop',
        price: '2500€',
        popular: false,
        features: ['Neograničeno proizvoda', 'Enterprise funkcije', 'ERP/CRM integracije', 'Globalna prodaja', 'Potpuna lokalizacija'],
        color: 'from-teal-500 to-teal-700'
      }
    ],
    webapps: [
      {
        name: 'Basic App',
        price: '600€',
        popular: false,
        features: ['Jednostavna aplikacija', 'Osnovna funkcionalnost', 'Responzivni dizajn', 'SSL certifikat', 'Hosting uključen'],
        color: 'from-purple-400 to-purple-600'
      },
      {
        name: 'Premium App',
        price: '1200€',
        popular: true,
        features: ['Autentifikacija korisnika', 'Baza podataka', 'API integracija', 'Administracija', 'Napredne sigurnosne mjere'],
        color: 'from-pink-500 to-pink-700'
      },
      {
        name: 'Advanced App',
        price: '3500€',
        popular: false,
        features: ['Složena logika', 'Višerazinski korisnici', 'Enterprise funkcije', 'Skalabilna arhitektura', '3 mjeseca održavanja'],
        color: 'from-violet-500 to-violet-700'
      }
    ]
  };

  const currentPlans = pricingData[activeCategory as keyof typeof pricingData];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-50 via-white to-purple-50 relative overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Cjenovni Paketi 2025
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-purple-600">Cjenovni</span> Paketi
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Odaberite savršen paket za vaše poslovne potrebe. 
            Svi paketi uključuju besplatan hosting i domenu.
          </p>
        </div>

        {/* Interactive Category Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative px-6 py-4 rounded-2xl font-semibold transition-all duration-500 transform hover:-translate-y-2 hover:shadow-xl ${
                activeCategory === category.id
                  ? 'bg-white shadow-xl scale-105'
                  : 'bg-white/80 hover:bg-white shadow-lg'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white transition-transform duration-300 group-hover:scale-110`}>
                  {category.icon}
                </div>
                <div className="text-left">
                  <div className={`font-bold transition-colors duration-300 ${
                    activeCategory === category.id ? 'text-purple-600' : 'text-gray-700 group-hover:text-purple-600'
                  }`}>
                    {category.name}
                  </div>
                  <div className="text-sm text-gray-500">{category.description}</div>
                </div>
              </div>
              
              {activeCategory === category.id && (
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {currentPlans.map((plan, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative bg-white rounded-3xl overflow-hidden transition-all duration-500 transform hover:-translate-y-6 hover:rotate-1 ${
                plan.popular 
                  ? 'shadow-2xl scale-105 border-2 border-purple-200' 
                  : 'shadow-xl hover:shadow-2xl border border-gray-100'
              } ${hoveredCard === index ? 'z-10' : ''}`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Najpopularniji
                </div>
              )}

              {/* Gradient background effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative p-8">
                {/* Plan name with simple M */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="text-purple-600 font-bold text-2xl transition-transform duration-300 group-hover:scale-110">
                    M
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                      {plan.name}
                    </h3>
                    <div className="text-sm text-gray-500">
                      {activeCategory === 'websites' && 'Web Stranica'}
                      {activeCategory === 'ecommerce' && 'Web Shop'}
                      {activeCategory === 'webapps' && 'Web Aplikacija'}
                    </div>
                  </div>
                </div>
                
                {/* Pricing */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-sm text-gray-500">OD</span>
                    <span className="text-3xl md:text-4xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                      {plan.price}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">Jednokratno plaćanje</div>
                </div>
                
                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-start gap-3 transform transition-all duration-300 hover:translate-x-2"
                      style={{ transitionDelay: `${featureIndex * 50}ms` }}
                    >
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA Button */}
                <Link
                  to="/contact"
                  className={`group/btn w-full py-4 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center gap-2 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white'
                  }`}
                >
                  <span>Odaberi Paket</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>

              {/* Hover glow effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${plan.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-xl border border-white/60">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-900">Besplatan Hosting i Domena</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Uz svaki paket dobivate besplatan hosting i domenu za vašu web stranicu, 
              čime štedite na dodatnim troškovima održavanja.
            </p>
            <Link
              to="/pricing"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg gap-2"
            >
              <span>Pogledaj Sve Pakete</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModernPricingPreview;