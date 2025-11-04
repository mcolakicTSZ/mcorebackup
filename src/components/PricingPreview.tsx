import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { websitePricingPlans } from '../constants/data';

const PricingPreview: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="text-purple-600">Cjenovni</span> Paketi
          </h2>
          <div className="w-20 h-1 bg-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Odaberite savršen paket za vaše poslovne potrebe. 
            Nudimo pakete za web stranice, web shopove i web aplikacije.
          </p>
        </div>

        {/* Category Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-blue-500">
            <div className="flex items-center mb-3">
              <span className="text-blue-500 mr-2 font-bold text-lg">M</span>
              <h3 className="text-xl font-bold text-gray-900">Web Stranice</h3>
            </div>
            <p className="text-gray-600 mb-4">Moderne i responzivne web stranice za vašu online prisutnost</p>
            <div className="text-2xl font-bold text-blue-600 mb-2">450€ - 1200€</div>
            <p className="text-sm text-gray-500">Basic • Premium • Advanced</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-green-500">
            <div className="flex items-center mb-3">
              <span className="text-green-500 mr-2 font-bold text-lg">M</span>
              <h3 className="text-xl font-bold text-gray-900">Web Shopovi</h3>
            </div>
            <p className="text-gray-600 mb-4">E-commerce platforme za online prodaju vaših proizvoda</p>
            <div className="text-2xl font-bold text-green-600 mb-2">800€ - 2500€</div>
            <p className="text-sm text-gray-500">Basic • Premium • Advanced</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-purple-500">
            <div className="flex items-center mb-3">
              <span className="text-purple-500 mr-2 font-bold text-lg">M</span>
              <h3 className="text-xl font-bold text-gray-900">Web Aplikacije</h3>
            </div>
            <p className="text-gray-600 mb-4">Prilagođene web aplikacije za vaše poslovne procese</p>
            <div className="text-2xl font-bold text-purple-600 mb-2">600€ - 3500€</div>
            <p className="text-sm text-gray-500">Basic • Premium • Advanced</p>
          </div>
        </div>

        {/* Featured Plan - Website Premium */}
        <div className="max-w-md mx-auto mb-12">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg border-2 border-purple-500 relative">
            <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 uppercase tracking-wide">
              Najpopularniji
            </div>
            
            <div className="p-6">
              <div className="flex items-center mb-4">
                <span className="text-purple-600 mr-3 font-bold text-xl">M</span>
                <h3 className="text-xl font-bold text-gray-900">Premium Web Stranica</h3>
              </div>
              <p className="text-gray-600 mb-6">Savršeno za rastuće tvrtke koje trebaju naprednije funkcije</p>
              
              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-sm font-medium text-gray-500 mr-1">OD</span>
                  <span className="text-3xl font-bold text-gray-900">800€</span>
                </div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {[
                  'Do 15 stranica',
                  'Responzivni dizajn',
                  'Napredna SEO optimizacija',
                  'CMS sustav',
                  'Besplatan hosting i domena'
                ].map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="text-green-500 mt-1 mr-3 flex-shrink-0" size={18} />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <div className="bg-purple-50 rounded-lg p-6 max-w-2xl mx-auto mb-8">
            <h3 className="text-lg font-semibold text-purple-600 mb-2">Besplatan Hosting i Domena</h3>
            <p className="text-gray-600">
              Uz svaki paket dobivate besplatan hosting i domenu za vašu web stranicu, 
              čime štedite na dodatnim troškovima održavanja.
            </p>
          </div>
          <Link
            to="/pricing"
            className="inline-flex items-center px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-all duration-300"
          >
            Pogledaj Sve Pakete
            <svg className="w-4 h-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;