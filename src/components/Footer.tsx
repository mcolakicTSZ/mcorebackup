import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowRight, Code, Zap, Brain, Cpu, Rocket, Shield } from 'lucide-react';
import { navLinks } from '../constants/data';


const Footer: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Force re-render when language changes
  useEffect(() => {
    // This will trigger re-render when language changes
  }, []);

  return (
    <footer className="bg-cyber pt-20 pb-8 relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Neural grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Floating data streams */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              width: '200px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 3}s`
            }}
          />
        ))}
        
        {/* Neural particles */}
        {[...Array(30)].map((_, i) => (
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
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <div 
              className="group flex items-center gap-3 mb-6"
              style={{ 
                transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
              }}
            >
              <div className="w-12 h-12 cyber-glass rounded-xl flex items-center justify-center border-glow group-hover:glow-purple transition-all duration-300 group-hover:animate-hologram">
                <Code className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold">
                <span className="holographic animate-text-glow">M</span>
                <span className="text-white"> Core Solutions</span>
              </h3>
            </div>
            
            <p className="text-gray-300 leading-relaxed text-shadow-glow">
              M Core Solutions - Vaš partner za digitalnu transformaciju
            </p>
            
            {/* Social Links with cyber styling */}
            <div className="flex space-x-4">
              {[
                { name: 'facebook', icon: '📘', color: 'from-blue-500 to-blue-600' },
                { name: 'twitter', icon: '🐦', color: 'from-cyan-500 to-cyan-600' },
                { name: 'instagram', icon: '📷', color: 'from-pink-500 to-pink-600' },
                { name: 'linkedin', icon: '💼', color: 'from-indigo-500 to-indigo-600' }
              ].map((social, index) => (
                <a 
                  key={index}
                  href="#" 
                  className={`w-12 h-12 cyber-glass rounded-xl flex items-center justify-center text-white hover:glow-purple transition-all duration-300 transform hover:scale-110 hover:animate-hologram bg-gradient-to-r ${social.color} hover:shadow-lg`}
                  style={{ 
                    transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px)`,
                    animationDelay: `${index * 0.1}s`
                  }}
                  aria-label={`Pratite nas na ${social.name}`}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              <span className="neon-text">BRZE POVEZNICE</span>
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 animate-cyberpunk"></span>
            </h3>
            <ul className="space-y-4">
              {[
                            { id: 'home', text: 'POČETNA', url: '/' },
            { id: 'services', text: 'USLUGE', url: '/services' },
            { id: 'about', text: 'O NAMA', url: '/about' },
            { id: 'portfolio', text: 'PORTFOLIO', url: '/portfolio' },
            { id: 'pricing', text: 'CIJENE', url: '/pricing' },
            { id: 'contact', text: 'KONTAKT', url: '/contact' },
            { id: 'blog', text: 'BLOG', url: '/blog' }
              ].map((link, index) => (
                <li key={link.id}>
                  <Link 
                    to={link.url} 
                    className="group text-gray-300 hover:text-white transition-all duration-300 flex items-center transform hover:translate-x-2"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    aria-label={`Navigiraj na ${link.text}`}
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 animate-pulse group-hover:bg-cyan-400 transition-colors duration-300"></div>
                    <span className="font-medium uppercase tracking-wide group-hover:text-shadow-glow">
                      {link.text}
                    </span>
                    <ArrowRight size={14} className="ml-2 text-purple-400 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Cyber Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              <span className="neon-text">USLUGE</span>
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-cyan-500 to-pink-500 animate-cyberpunk"></span>
            </h3>
            <ul className="space-y-4">
              {[
                            { name: 'Web Stranice', url: '/services', icon: <Brain className="w-4 h-4" /> },
            { name: 'E-commerce', url: '/services', icon: <Zap className="w-4 h-4" /> },
            { name: 'Web Aplikacije', url: '/services', icon: <Cpu className="w-4 h-4" /> },
            { name: 'SEO Optimizacija', url: '/seo', icon: <Rocket className="w-4 h-4" /> },
            { name: 'Hosting', url: '/maintenance', icon: <Shield className="w-4 h-4" /> }
              ].map((service, index) => (
                <li key={index}>
                  <Link 
                    to={service.url} 
                    className="group text-gray-300 hover:text-white transition-all duration-300 flex items-center transform hover:translate-x-2"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    aria-label={`Saznaj više o ${service.name}`}
                  >
                    <div className="text-purple-400 mr-3 group-hover:text-cyan-400 transition-colors duration-300 group-hover:animate-pulse">
                      {service.icon}
                    </div>
                    <span className="font-medium uppercase tracking-wide group-hover:text-shadow-glow">
                      {service.name}
                    </span>
                    <ArrowRight size={14} className="ml-2 text-purple-400 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact with cyber styling */}
          <div>
            <h3 className="text-xl font-bold mb-6 relative inline-block">
              <span className="neon-text">KONTAKT INFORMACIJE</span>
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 animate-cyberpunk"></span>
            </h3>
            <ul className="space-y-6">
              <li className="group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 cyber-glass rounded-lg flex items-center justify-center border border-purple-400/30 group-hover:border-purple-400/60 transition-all duration-300 group-hover:glow-purple">
                    <Phone size={20} className="text-purple-400 group-hover:text-purple-300 group-hover:animate-pulse" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider mb-1">QUANTUM LINE</div>
                    <a 
                      href="tel:+385955828788" 
                      className="text-white hover:text-purple-300 transition-colors duration-300 font-medium group-hover:text-shadow-glow"
                      aria-label="Pozovi M Core Solutions"
                    >
                      +385 95 582 8788
                    </a>
                  </div>
                </div>
              </li>
              
              <li className="group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 cyber-glass rounded-lg flex items-center justify-center border border-cyan-400/30 group-hover:border-cyan-400/60 transition-all duration-300 group-hover:glow-blue">
                    <Mail size={20} className="text-cyan-400 group-hover:text-cyan-300 group-hover:animate-pulse" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 uppercase tracking-wider mb-1">NEURAL MAIL</div>
                    <a 
                      href="mailto:info@mcore-solutions.com" 
                      className="text-white hover:text-cyan-300 transition-colors duration-300 font-medium group-hover:text-shadow-glow break-all"
                      aria-label="Pošalji email M Core Solutions"
                    >
                      info@mcore-solutions.com
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom section with cyber styling */}
        <div className="border-t border-white/10 pt-8 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0 font-medium">
              © 2024 M Core Solutions. Sva prava pridržana.
            </p>
            
            <div className="flex space-x-8">
              <Link 
                to="/privacy-policy" 
                className="text-gray-400 hover:text-purple-300 text-sm transition-all duration-300 font-medium uppercase tracking-wide hover:text-shadow-glow"
                aria-label="Pročitaj pravila privatnosti"
              >
                Politika privatnosti
              </Link>
              <Link 
                to="/terms" 
                className="text-gray-400 hover:text-cyan-300 text-sm transition-all duration-300 font-medium uppercase tracking-wide hover:text-shadow-glow"
                aria-label="Pročitaj uvjete korištenja"
              >
                Uvjeti korištenja
              </Link>
              <Link 
                to="/cookie-policy" 
                className="text-gray-400 hover:text-pink-300 text-sm transition-all duration-300 font-medium uppercase tracking-wide hover:text-shadow-glow"
                aria-label="Pročitaj politiku kolačića"
              >
                Kolačići
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating tech elements */}
      <div className="absolute bottom-20 left-10 w-12 h-12 cyber-glass rounded-xl flex items-center justify-center animate-float glow-purple opacity-60">
        <Brain className="w-6 h-6 text-purple-400 animate-pulse" />
      </div>
      <div className="absolute bottom-32 right-20 w-10 h-10 cyber-glass rounded-xl flex items-center justify-center animate-float glow-blue opacity-40" style={{ animationDelay: '1s' }}>
        <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
      </div>
      <div className="absolute bottom-40 left-1/3 w-8 h-8 cyber-glass rounded-xl flex items-center justify-center animate-float glow-pink opacity-50" style={{ animationDelay: '2s' }}>
        <Zap className="w-4 h-4 text-pink-400 animate-pulse" />
      </div>
    </footer>
  );
};

export default Footer;