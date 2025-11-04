import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import ResourcePreloader from './components/ResourcePreloader';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import SEO from './pages/SEO';
import Maintenance from './pages/Maintenance';
import Blog from './pages/Blog';
import BlogList from './pages/BlogList';
import SEOBlog from './pages/SEOBlog';
import WhyWebsiteBlog from './pages/WhyWebsiteBlog';
import ResponsiveDesignBlog from './pages/ResponsiveDesignBlog';
import WebsiteSpeedBlog from './pages/WebsiteSpeedBlog';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import CookiePolicy from './pages/CookiePolicy';
import VirtualTour from './components/VirtualTour';
import CustomCursor from './components/CustomCursor';

import './index.css';

const ScrollToTop: React.FC = () => {
  const location = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return null;
};

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      className={`fixed bottom-8 right-8 p-3 bg-purple-600 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-purple-700 hover:shadow-xl transform hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'
      }`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <ArrowUp size={24} />
    </button>
  );
};

function App() {
  const [isPreloading, setIsPreloading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
          reveal.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePreloadComplete = () => {
    setIsPreloading(false);
  };

  // Critical images to preload
  const criticalImages = [
    '/logo.png',
    '/image.png'
  ];

  return (
    <Router>
      <div className="relative overflow-x-hidden">
        {/* Resource Preloader */}
        {isPreloading && (
          <ResourcePreloader
            criticalImages={criticalImages}
            onComplete={handlePreloadComplete}
            showProgress={true}
          />
        )}
        
        {/* Skip to main content for screen readers */}
        <a href="#main-content" className="skip-link">
          Preskoči na glavni sadržaj
        </a>
        
        <ScrollToTop />
        <Header />
        <main id="main-content" role="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/seo" element={<SEO />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/kako-odabrati-tvrtku-za-izradu-web-stranica-u-zagrebu" element={<Blog />} />
            <Route path="/blog/sto-je-seo-i-kako-vam-pomaze-privuci-vise-kupaca" element={<SEOBlog />} />
            <Route path="/blog/zasto-svaka-firma-u-2025-treba-web-stranicu" element={<WhyWebsiteBlog />} />
            <Route path="/blog/responsive-dizajn-sto-znaci-da-je-stranica-prilagodena-mobitelima" element={<ResponsiveDesignBlog />} />
            <Route path="/blog/brzina-web-stranice-zasto-svaka-sekunda-racuna" element={<WebsiteSpeedBlog />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/virtual-tour" element={<VirtualTour />} />
          </Routes>
        </main>
        <Footer />
        <CookieConsent />
        <ScrollToTopButton />
        <CustomCursor />
      </div>
    </Router>
  );
}

export default App;