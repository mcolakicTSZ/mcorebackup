import React from 'react';
import { Code, Server, ShoppingBag, Smartphone, RefreshCw, Globe, Wrench, Shield, ArrowRight, CheckCircle, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServiceCard: React.FC<{
  icon: JSX.Element;
  title: string;
  description: string;
  features: string[];
  price: string;
  popular?: boolean;
}> = ({ icon, title, description, features, price, popular = false }) => {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
  };

  return (
    <div className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-2 ${popular ? 'border-purple-500 shadow-purple-100' : 'border-gray-100'}`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
            <Star size={16} className="mr-1" />
            Najpopularnije
          </span>
        </div>
      )}
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl mb-6 transform transition-transform duration-300 hover:scale-110">
          {icon}
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        
        <div className="text-3xl font-bold text-purple-600 mb-2">{price}</div>
        <p className="text-gray-500 text-sm mb-8">Početna cijena</p>
      </div>
      
      <div className="space-y-4 mb-8">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          <CheckCircle size={20} className="text-green-500 mr-2" />
          Uključeno u cijenu:
        </h4>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <button
        onClick={handleContactClick}
        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center ${
          popular 
            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700' 
            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
        }`}
      >
        Zatražite besplatnu ponudu
        <ArrowRight size={20} className="ml-2" />
      </button>
    </div>
  );
};

const Services: React.FC = () => {
  const navigate = useNavigate();
  const services = [
    {
      icon: <Globe size={32} />,
      title: "Web Stranice",
      description: "Profesionalne web stranice koje privlače pažnju i donose rezultate. Savršen spoj dizajna i funkcionalnosti.",
      features: [
        "Responzivni dizajn za sve uređaje",
        "SEO optimizacija",
        "Brzo učitavanje",
        "Jednostavno upravljanje sadržajem",
        "Google Analytics integracija",
        "Besplatna domenska domena (1 godina)"
      ],
      price: "od 500€"
    },
    {
      icon: <ShoppingBag size={32} />,
      title: "E-commerce",
      description: "Napredne online trgovine koje maksimiziraju vašu prodaju. Od jednostavnih do kompleksnih rješenja.",
      features: [
        "Sigurni sustavi plaćanja",
        "Upravljanje zalihama",
        "Automatizirane narudžbe",
        "Korisnički računi",
        "Sustav ocjena i recenzija",
        "Besplatna domenska domena (1 godina)"
      ],
      price: "od 1.500€",
      popular: true
    },
    {
      icon: <Code size={32} />,
      title: "Web Aplikacije",
      description: "Prilagođene web aplikacije koje digitaliziraju vaše poslovne procese i povećavaju efikasnost.",
      features: [
        "Prilagođena poslovna logika",
        "Napredna autentifikacija",
        "Integracija s postojećim sustavima",
        "API razvoj",
        "Skalabilna arhitektura",
        "Tehnička podrška 6 mjeseci"
      ],
      price: "od 3.000€"
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobilni Razvoj",
      description: "Mobilno-optimizirana rješenja koja pružaju izvrsno korisničko iskustvo na svim uređajima.",
      features: [
        "Mobilno-optimizirano sučelje",
        "Progresivne web aplikacije (PWA)",
        "Brze performanse",
        "Responzivni dizajn",
        "Cross-platform kompatibilnost",
        "Push notifikacije"
      ],
      price: "od 800€"
    },
    {
      icon: <Wrench size={32} />,
      title: "Održavanje",
      description: "Kontinuirana podrška i održavanje kako bi vaša web stranica uvijek radila optimalno.",
      features: [
        "Redovita ažuriranja",
        "Sigurnosni nadzor",
        "Optimizacija performansi",
        "Tehnička podrška 24/7",
        "Sigurnosne kopije",
        "Monitoring sustava"
      ],
      price: "od 100€/mj"
    },
    {
      icon: <Shield size={32} />,
      title: "Sigurnost & SEO",
      description: "Napredne sigurnosne mjere i SEO optimizacija za maksimalnu vidljivost i zaštitu.",
      features: [
        "SSL certifikati",
        "Zaštita od cyber napada",
        "SEO optimizacija",
        "Google Search Console",
        "Analitika i izvještaji",
        "Redoviti sigurnosni pregledi"
      ],
      price: "od 200€/mj"
    }
  ];

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-6">
            <Star size={16} className="mr-2" />
            Naše usluge
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            Digitalna <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Izvrsnost</span> 
            <br />u Svakom Projektu
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Stvaramo inovativna digitalna rješenja koja pokreću rast vašeg poslovanja. 
            Svaki projekt je prilika za stvaranje nečeg izvanrednog i jedinstvenog.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              Besplatne konsultacije
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              Brza izrada
            </div>
            <div className="flex items-center">
              <CheckCircle size={16} className="text-green-500 mr-2" />
              Tehnička podrška
            </div>
          </div>
        </div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Spremni za početak vašeg projekta?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Kontaktirajte nas za besplatnu konsultaciju i personaliziranu ponudu prilagođenu vašim potrebama.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/contact')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                Zatražite besplatnu ponudu
                <ArrowRight size={20} className="ml-2" />
              </button>
              <button
                onClick={() => navigate('/virtual-tour')}
                className="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                Pogledajte naš proces
                <ArrowRight size={20} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;