import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ShoppingBag, Code, Server, Smartphone, RefreshCw } from 'lucide-react';
import { services } from '../constants/data';

const ServiceCard: React.FC<{
  icon: JSX.Element;
  title: string;
  description: string;
}> = ({ icon, title, description }) => {
  return (
    <div className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-purple-200 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 rounded-full -mr-12 -mt-12 transition-all duration-500 group-hover:bg-purple-200"></div>
      
      <div className="relative z-10">
        <div className="text-purple-600 mb-4 transition-transform duration-500 transform group-hover:scale-110 w-14 h-14 flex items-center justify-center bg-purple-100 rounded-lg group-hover:bg-purple-200">
          {icon}
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        
        <p className="text-gray-600 mb-4">
          {description}
        </p>
        
        <Link to="/services" className="inline-flex items-center text-purple-600 font-medium hover:text-purple-700 transition-colors">
          Saznaj više
          <svg className="w-4 h-4 ml-1 transition-transform duration-300 transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

const ServicesPreview: React.FC = () => {
  const serviceIcons = [
    <Globe size={28} />,
    <ShoppingBag size={28} />,
    <Smartphone size={28} />,
    <Code size={28} />,
    <Server size={28} />,
    <RefreshCw size={28} />
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Transformiramo Vaše <span className="text-purple-600">Digitalne Snove</span> u Stvarnost
          </h2>
          <div className="w-20 h-1 bg-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Stvaramo digitalna rješenja koja pokreću rast vašeg poslovanja. 
            Od inovativnih web stranica do naprednih e-commerce platformi, 
            pretvaramo vaše ideje u uspješne digitalne projekte.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard
              key={index}
              icon={serviceIcons[index]}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Pogledaj Sve Usluge
            <svg className="w-4 h-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;