import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, ShoppingBag, Code, Server, Smartphone, RefreshCw, ArrowRight, Zap, Cpu, Database, Shield, Rocket, Brain } from 'lucide-react';


const CleanServices: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);


  const serviceIcons = [
    <Globe size={32} />,
    <ShoppingBag size={32} />,
    <Brain size={32} />,
    <Rocket size={32} />,
    <Database size={32} />,
    <Shield size={32} />
  ];

  const serviceColors = [
    "from-purple-500 to-pink-500",
    "from-blue-500 to-cyan-500", 
    "from-green-500 to-emerald-500",
    "from-orange-500 to-red-500",
    "from-indigo-500 to-purple-500",
    "from-red-500 to-pink-500"
  ];

  // Create services array with Croatian text
  const services = React.useMemo(() => [
    {
      title: 'Web Stranice',
      description: 'Profesionalne web stranice koje privlače kupce i konvertiraju posjete u prodaju.',
      features: ['Responzivni dizajn', 'SEO optimizacija', 'Brzo učitavanje', 'Moderne tehnologije']
    },
    {
      title: 'E-commerce',
      description: 'Online trgovine koje prodaju 24/7 i rastu vaš posao.',
      features: ['Sigurno plaćanje', 'Upravljanje zalihama', 'Analitika prodaje', 'Mobilna aplikacija']
    },
    {
      title: 'Web Aplikacije',
      description: 'Napredne aplikacije koje automatiziraju vaše poslovne procese.',
      features: ['Cloud hosting', 'API integracija', 'Real-time podaci', 'Skalabilnost']
    },
    {
      title: 'Mobile First',
      description: 'Aplikacije prilagođene mobilnim uređajima za najbolje korisničko iskustvo.',
      features: ['PWA tehnologija', 'Offline funkcionalnost', 'Push notifikacije', 'Brza instalacija']
    },
    {
      title: 'Hosting',
      description: 'Siguran i brz hosting s 99.9% dostupnosti i 24/7 podrškom.',
      features: ['SSL certifikati', 'Backup sustav', 'CDN mreža', 'Tehnička podrška']
    },
    {
      title: 'SEO Optimizacija',
      description: 'Poboljšajte vidljivost vaše stranice u Google pretraživanju.',
      features: ['Analiza ključnih riječi', 'Optimizacija sadržaja', 'Link building', 'Analitika']
    }
  ].map((service, index) => ({
    ...service,
    icon: serviceIcons[index],
    color: serviceColors[index],
    particles: ["purple", "blue", "green", "orange", "indigo", "red"][index]
  })), []);

  return (
    <section id="services" className="py-32 bg-cyber relative overflow-hidden">
      {/* Simplified background grid */}
      <div className="absolute inset-0 cyber-grid opacity-10"></div>
      
      {/* Reduced floating data streams */}
      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              width: '200px',
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Cpu className="w-5 h-5 mr-2" />
            <span>NAŠE USLUGE</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="neon-text">NAŠE</span>
            <br />
            <span>USLUGE</span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full"></div>
          
                      <p className="text-xl text-gray-300 leading-relaxed">
              Profesionalne usluge za vaš digitalni uspjeh
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group cyber-card rounded-2xl p-8 cyber-hover relative overflow-hidden"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Simplified background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-all duration-300 rounded-2xl`}></div>
              
              {/* Reduced particle effects on hover */}
              {hoveredIndex === index && (
                <div className="absolute inset-0">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${service.color} rounded-full animate-particle-float opacity-40`}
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
                {/* Icon with simplified effects */}
                <div className={`w-20 h-20 cyber-glass rounded-2xl flex items-center justify-center mb-8 transition-all duration-300 bg-gradient-to-br ${service.color} group-hover:scale-105`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 transition-all duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 mb-8 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {service.description}
                </p>
                
                {/* Features with simplified styling */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex} 
                      className="flex items-center text-gray-300 group-hover:text-white transition-all duration-300"
                      style={{ transitionDelay: `${featureIndex * 50}ms` }}
                    >
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-4`}></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link
                  to="/services"
                  className="inline-flex items-center text-purple-600 font-bold hover:text-purple-700 transition-all duration-300 group/link"
                >
                  <span className="mr-2">Saznajte više</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/link:translate-x-2" />
                </Link>
              </div>
              
              {/* Simplified glow border effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl blur-xl`}></div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link
            to="/services"
            className="group inline-flex items-center px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
          >
            <span>Pogledajte sve usluge</span>
            <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CleanServices;