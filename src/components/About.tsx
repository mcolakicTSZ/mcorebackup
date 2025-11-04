import React, { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return;
      
      const elementTop = imageRef.current.getBoundingClientRect().top;
      const elementHeight = imageRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrollPercent = Math.max(0, Math.min(1, (windowHeight - elementTop) / (windowHeight + elementHeight)));
      
      const translateY = 50 - (scrollPercent * 50);
      imageRef.current.style.transform = `translateY(${translateY}px)`;
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O <span className="text-purple-600">M Core Solutions</span>
          </h1>
          <p className="text-lg text-gray-600">
            Mi smo mladi tim strastvenih developera i dizajnera koji donosi svježi pristup digitalnom razvoju.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Naša Priča</h2>
            <p className="text-lg text-gray-600 mb-6">
              Osnovani 2023. godine, M Core Solutions je nastao iz zajedničke strasti prema web developmentu i želje 
              za stvaranjem inovativnih digitalnih rješenja. Kao mlada tvrtka, donosimo svježi pogled i moderne 
              pristupe razvoju web stranica i aplikacija.
            </p>
            <p className="text-lg text-gray-600">
              Iako smo tek na početku našeg putovanja, već smo uspješno realizirali nekoliko značajnih projekata 
              i izgradili snažne partnerske odnose s našim klijentima. Naša prednost je u tome što kombiniramo 
              najnovije tehnologije s personaliziranim pristupom svakom projektu.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            
            <div className="relative rounded-2xl shadow-2xl overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="M Core Solutions Tim" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {[
            {
              title: "Naša Misija",
              description: "Stvarati inovativna digitalna rješenja koja pomažu tvrtkama rasti i uspjeti u modernom digitalnom svijetu."
            },
            {
              title: "Naša Vizija",
              description: "Postati prepoznatljiv partner za tvrtke koje traže svježa i učinkovita digitalna rješenja."
            },
            {
              title: "Naše Vrijednosti",
              description: "Inovativnost, kvaliteta, transparentnost i uspjeh klijenata su temelj našeg poslovanja."
            }
          ].map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Zašto Odabrati Nas?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Svježi Pristup",
                points: [
                  "Moderna tehnološka rješenja",
                  "Inovativne ideje",
                  "Agilna metodologija",
                  "Brza prilagodba promjenama"
                ]
              },
              {
                title: "Osobni Pristup",
                points: [
                  "Posvećena pažnja svakom projektu",
                  "Direktna komunikacija",
                  "Fleksibilnost u razvoju",
                  "Brz odziv na zahtjeve"
                ]
              },
              {
                title: "Fokus na Rezultate",
                points: [
                  "Orijentiranost na ciljeve",
                  "Mjerljivi rezultati",
                  "Kontinuirano poboljšanje",
                  "Dugoročno partnerstvo"
                ]
              }
            ].map((section, index) => (
              <div key={index}>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start">
                      <CheckCircle2 className="text-purple-600 mt-1 mr-3 flex-shrink-0" size={20} />
                      <span className="text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;