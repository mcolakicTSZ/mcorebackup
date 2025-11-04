import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, ChevronDown, Sparkles, Zap, Code } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useHeroContent } from '../hooks/useStrapi';


const ElegantHero: React.FC = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { heroContent, loading, error } = useHeroContent();
  const navigate = useNavigate();


  const words = ['STRANICE', 'APLIKACIJE', 'SHOPOVE', 'SVE'];

  useEffect(() => {
    // Set loaded state after initial render
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);



  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const deleteSpeed = 50;

    const typeText = () => {
      const currentWord = words[currentWordIndex];

      if (isTyping && displayedText.length < currentWord.length) {
        setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1));
        }, typeSpeed);
      } else if (isTyping && displayedText.length === currentWord.length) {
        setTimeout(() => {
          setIsTyping(false);
          setIsDeleting(true);
        }, 2000);
      } else if (isDeleting && displayedText.length > 0) {
        setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, deleteSpeed);
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setCurrentWordIndex((prev: number) => (prev + 1) % words.length);
        setIsTyping(true);
      }
    };

    const timer = setTimeout(typeText, 100);
    return () => clearTimeout(timer);
  }, [displayedText, isTyping, isDeleting, currentWordIndex, words]);

  // Fallback content if Strapi data is not available
  const title = heroContent?.attributes?.title || 'MI KREIRAMO';
  const subtitle = heroContent?.attributes?.subtitle || 'WEB';
  const description = heroContent?.attributes?.description || 'Profesionalna izrada web stranica u Zagrebu. Moderne, responzivne stranice koje privlače kupce.';
  const ctaText = heroContent?.attributes?.cta_button_text || 'Počnite sada';
  const ctaLink = heroContent?.attributes?.cta_button_link || '/contact';

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-pink-900 relative overflow-hidden">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Učitavanje sadržaja...</p>
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Hero content error:', error);
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-cyber relative overflow-hidden">
      {/* Simplified Background Elements */}
      <div className="absolute inset-0">
        {/* Reduced number of animated elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        
        {/* Reduced floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>

        {/* Simplified grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          <span className="block text-purple-300">{title}</span>
          <span className="block text-white">{subtitle}</span>
          <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            {displayedText}
            <span className={`inline-block w-1 h-16 bg-purple-400 ml-1 ${isTyping ? 'animate-pulse' : ''}`}></span>
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          {description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={() => navigate('/contact')}
            className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
          
          <button 
            onClick={() => navigate('/virtual-tour')}
            className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105 border border-white/20 flex items-center gap-3"
          >
            <Play className="w-5 h-5" />
            <span>Pogledajte demo</span>
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Moderne Tehnologije</h3>
            <p className="text-gray-300">Koristimo najnovije tehnologije za brze i sigurne aplikacije</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Brza Izrada</h3>
            <p className="text-gray-300">Vaš projekt možemo završiti u rekordnom vremenu</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Kvalitetan Kod</h3>
            <p className="text-gray-300">Čist, održavan kod koji se lako proširuje</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </div>
    </section>
  );
};

export default ElegantHero;