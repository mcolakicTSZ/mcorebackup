import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Code, Phone, Mail, Menu, X, ArrowRight, Sparkles } from 'lucide-react';


const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', text: 'POČETNA', url: '/' },
    { id: 'services', text: 'USLUGE', url: '/services' },
    { id: 'about', text: 'O NAMA', url: '/about' },
    { id: 'portfolio', text: 'PORTFOLIO', url: '/portfolio' },
    { id: 'pricing', text: 'CIJENE', url: '/pricing' },
    { id: 'virtual-tour', text: 'VIRTUALNA TURNEJA', url: '/virtual-tour' },
    { id: 'blog', text: 'BLOG', url: '/blog' }
  ];

  const isActiveRoute = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 text-white text-sm py-3 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 animate-pulse"></div>
        
        <div className="container mx-auto px-6 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 hover:text-purple-200 transition-all duration-300 cursor-pointer group">
              <div className="p-1 rounded-full bg-purple-500/20 group-hover:bg-purple-500/40 transition-all duration-300">
                <Phone className="w-4 h-4" />
              </div>
              <span className="font-medium">+385 95 582 8788</span>
            </div>
            <div className="flex items-center gap-2 hover:text-purple-200 transition-all duration-300 cursor-pointer group">
              <div className="p-1 rounded-full bg-purple-500/20 group-hover:bg-purple-500/40 transition-all duration-300">
                <Mail className="w-4 h-4" />
              </div>
              <span className="font-medium">info@mcore-solutions.com</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
              <span className="text-purple-200 font-medium">Radimo 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`w-full z-50 transition-all duration-500 ease-out sticky top-0 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-100/50' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            {/* Modern Logo */}
            <button 
              onClick={() => handleNavigation('/')}
              className="group flex items-center gap-3 transition-all duration-300 hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-360 ${
                scrolled 
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg group-hover:shadow-purple-500/25' 
                  : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg group-hover:shadow-purple-500/25'
              }`}>
                <Code className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-bold whitespace-nowrap transition-colors duration-300 ${
                  scrolled ? 'text-purple-900' : 'text-white'
                }`}>
                  M CORE SOLUTIONS
                </span>
                <span className={`text-xs transition-colors duration-300 ${
                  scrolled ? 'text-purple-600' : 'text-purple-200'
                }`}>
                  Web Development Agency
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavigation(link.url)}
                  className={`relative px-4 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${
                    scrolled 
                      ? 'text-gray-700 hover:text-purple-600 hover:bg-purple-50' 
                      : 'text-white hover:text-purple-200 hover:bg-white/10'
                  } ${isActiveRoute(link.url) ? 'bg-purple-100/20 text-purple-600' : ''}`}
                >
                  {link.text}
                  
                  {/* Active indicator */}
                  {isActiveRoute(link.url) && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"></div>
                  )}
                </button>
              ))}
            </nav>

            {/* Contact Button & Mobile Menu */}
            <div className="flex items-center gap-4">
              {/* Language Switcher */}
  
              
              {/* Contact Button */}
              <button
                onClick={() => handleNavigation('/contact')}
                className="hidden lg:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/25 group"
              >
                <span>KONTAKT</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className={`lg:hidden w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  scrolled
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                    : 'bg-white/20 text-white hover:bg-white/30 hover:scale-105 backdrop-blur-sm border border-white/30'
                }`}
                aria-label="Toggle mobile menu"
              >
                <div className="relative w-6 h-6">
                  <span className={`absolute top-0 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-2.5' : ''
                  }`}></span>
                  <span className={`absolute top-2 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}></span>
                  <span className={`absolute top-4 left-0 w-6 h-0.5 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''
                  }`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden transition-all duration-500 ease-out overflow-hidden ${
            isMobileMenuOpen 
              ? 'max-h-screen opacity-100' 
              : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`${
            scrolled
              ? 'bg-white/95 backdrop-blur-xl border-t border-gray-200/50'
              : 'bg-black/90 backdrop-blur-xl border-t border-white/20'
          }`}>
            <div className="container mx-auto px-6 py-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavigation(link.url)}
                  className={`w-full text-left py-4 px-4 rounded-xl font-medium transition-all duration-300 ${
                    scrolled
                      ? 'text-gray-700 hover:text-purple-600 hover:bg-purple-50'
                      : 'text-white hover:text-purple-300 hover:bg-white/10'
                  } ${isActiveRoute(link.url) ? 'bg-purple-100/20 text-purple-600' : ''}`}
                >
                  {link.text}
                </button>
              ))}
              
              {/* Mobile Contact Button */}
              <button
                onClick={() => handleNavigation('/contact')}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 mt-6 shadow-lg flex items-center justify-center gap-2"
              >
                <span>KONTAKT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;