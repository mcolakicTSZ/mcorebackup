import React from 'react';
import { Award, Users, Clock, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-indigo-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Zašto <span className="text-purple-600">Odabrati Nas</span>
          </h2>
          <div className="w-20 h-1 bg-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Naša predanost kvaliteti i inovacijama čini nas pouzdanim partnerom za vaš digitalni uspjeh.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: <Clock size={40} />,
              stat: "2+",
              label: "Godine Iskustva",
              description: "Iskustvo u digitalnoj industriji"
            },
            {
              icon: <Award size={40} />,
              stat: "10+",
              label: "Uspješnih Projekata",
              description: "Realiziranih projekata za zadovoljne klijente"
            },
            {
              icon: <Users size={40} />,
              stat: "5+",
              label: "Stručnjaka",
              description: "Iskusnih developera i dizajnera"
            },
            {
              icon: <Star size={40} />,
              stat: "100%",
              label: "Uspješnost",
              description: "Projekata završenih u roku i unutar budžeta"
            }
          ].map((item, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-purple-600 mb-4">
                {item.icon}
              </div>
              
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {item.stat}
              </div>
              
              <div className="text-lg font-semibold text-gray-800 mb-2">
                {item.label}
              </div>
              
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;