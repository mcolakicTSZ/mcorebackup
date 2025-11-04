import React from 'react';
import { Check, X } from 'lucide-react';
import { pricingPlans } from '../constants/data';
import { useNavigate } from 'react-router-dom';

const Pricing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="pt-32 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Naši <span className="text-purple-600">Cjenovni Paketi</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Odaberite savršen paket za vaše poslovne potrebe. Svi paketi uključuju naše stručne usluge dizajna i razvoja,
            uz besplatan hosting i domenu za vašu web stranicu.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index}
              className={`group bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-xl relative flex flex-col ${
                plan.isPopular ? 'border-2 border-purple-500 scale-105 z-10 lg:scale-100 lg:hover:scale-105' : 'border border-gray-200'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1 uppercase tracking-wide">
                  Popularno
                </div>
              )}
              
              <div className="p-6 md:p-8 flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.title}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-sm font-medium text-gray-500 mr-1">OD</span>
                    <span className="text-3xl md:text-4xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                      {plan.price}€
                    </span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start transform transition-transform duration-300 hover:translate-x-1">
                      {feature.included ? (
                        <Check className="text-green-500 mt-1 mr-3 flex-shrink-0\" size={18} />
                      ) : (
                        <X className="text-gray-400 mt-1 mr-3 flex-shrink-0" size={18} />
                      )}
                      <span className={feature.included ? "text-gray-600" : "text-gray-400"}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-6 md:p-8 pt-0">
                <button 
                  onClick={() => navigate('/contact')}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md ${
                    plan.isPopular 
                      ? 'bg-purple-600 text-white hover:bg-purple-700' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  Odaberi Paket
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-purple-50 rounded-xl p-8 max-w-3xl mx-auto mt-16 mb-16">
          <h3 className="text-2xl font-bold text-purple-600 mb-4 text-center">Besplatan Hosting i Domena</h3>
          <p className="text-lg text-gray-600 text-center mb-6">
            Uz svaki paket dobivate besplatan hosting i domenu za vašu web stranicu. 
            Bez skrivenih troškova i dodatnih naknada za održavanje.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Hosting Uključuje:</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <Check className="text-green-500 mr-2" size={16} />
                  SSL certifikat
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="text-green-500 mr-2" size={16} />
                  Neograničen promet
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="text-green-500 mr-2" size={16} />
                  24/7 monitoring
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Domena Uključuje:</h4>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-600">
                  <Check className="text-green-500 mr-2" size={16} />
                  Besplatna registracija
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="text-green-500 mr-2" size={16} />
                  DNS upravljanje
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="text-green-500 mr-2" size={16} />
                  Email podrška
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Trebate Prilagođeno Rješenje?</h2>
          <p className="text-lg text-gray-600 mb-6">
            Nudimo prilagođena rješenja za tvrtke s posebnim zahtjevima.
            Kontaktirajte nas za razgovor o vašem projektu i dobivanje prilagođene ponude.
          </p>
          <button 
            onClick={() => navigate('/contact')}
            className="group px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg border-2 border-purple-600 hover:bg-purple-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md inline-flex items-center"
          >
            Kontaktirajte nas za Ponudu
            <svg 
              className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;