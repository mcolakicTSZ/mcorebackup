import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  Play,
  Pause,
  RotateCcw,
  Eye,
  MapPin,
  Info,
  MessageSquare,
  Palette,
  Code,
  Zap,
  CheckCircle,
  Rocket,
  Users,
  BarChart3,
  Settings,
  Shield,
  Globe,
  Smartphone,
  ShoppingCart,
  Search,
  TrendingUp
} from 'lucide-react';

interface Step {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  features: string[];
  duration: string;
  deliverables: string[];
  nextStep: string;
}

const VirtualTour: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [selectedService, setSelectedService] = useState<'web' | 'ecommerce' | 'app' | 'seo'>('web');

  const steps: Step[] = [
    {
      id: 0,
      title: "🎯 KONZULTACIJA & ANALIZA",
      subtitle: "Razumijevanje vaših potreba",
      description: "Počinjemo s detaljnom analizom vašeg poslovanja, ciljeva i potreba. Definiramo opseg projekta i kreiramo strategiju.",
      icon: <MessageSquare className="w-16 h-16" />,
      color: "blue",
      gradient: "from-blue-600 to-cyan-600",
      features: ["Analiza konkurencije", "Definiranje ciljeva", "Tehnička analiza", "Planiranje vremenskog okvira"],
      duration: "1-2 dana",
      deliverables: ["Kratak opis projekta", "Tehnička specifikacija", "Vremenski okvir", "Cjenovnik"],
      nextStep: "Dizajn & Prototip"
    },
    {
      id: 1,
      title: "🎨 DIZAJN & PROTOTIP",
      subtitle: "Vizualizacija ideja",
      description: "Kreiramo moderan, responzivan dizajn koji odgovara vašem brendu i ciljnoj publici. Radimo prototipe za testiranje.",
      icon: <Palette className="w-16 h-16" />,
      color: "purple",
      gradient: "from-purple-600 to-pink-600",
      features: ["UI/UX dizajn", "Wireframe", "Prototip", "Branding"],
      duration: "3-7 dana",
      deliverables: ["Figma prototip", "Dizajn sustav", "Vodič za stil", "Responzivni mockupovi"],
      nextStep: "Razvoj"
    },
    {
      id: 2,
      title: "💻 RAZVOJ",
      subtitle: "Programiranje & Implementacija",
      description: "Implementiramo dizajn koristeći najnovije tehnologije. Fokus na performanse, sigurnost i SEO optimizaciju.",
      icon: <Code className="w-16 h-16" />,
      color: "green",
      gradient: "from-green-600 to-emerald-600",
      features: ["Frontend razvoj", "Backend razvoj", "Dizajn baze podataka", "API integracija"],
      duration: "7-21 dana",
      deliverables: ["Funkcionalna aplikacija", "Admin panel", "API dokumentacija", "Testiranje"],
      nextStep: "Optimizacija"
    },
    {
      id: 3,
      title: "⚡ OPTIMIZACIJA",
      subtitle: "Performanse & SEO",
      description: "Optimiziramo brzinu učitavanja, SEO, sigurnost i korisničko iskustvo. Testiramo na svim uređajima.",
      icon: <Zap className="w-16 h-16" />,
      color: "yellow",
      gradient: "from-yellow-600 to-orange-600",
      features: ["Optimizacija performansi", "SEO postavljanje", "Jačanje sigurnosti", "Testiranje na različitim browserima"],
      duration: "2-3 dana",
      deliverables: ["Optimizirana web stranica", "SEO izvještaj", "Sigurnosna provjera", "Metrike performansi"],
      nextStep: "Objavljivanje"
    },
    {
      id: 4,
      title: "🚀 OBJAVLJIVANJE",
      subtitle: "Pokretanje projekta",
      description: "Objavljujemo projekt na produkciju, postavljamo hosting, SSL certifikate i sustave za praćenje.",
      icon: <Rocket className="w-16 h-16" />,
      color: "red",
      gradient: "from-red-600 to-pink-600",
      features: ["Postavljanje hostinga", "SSL certifikat", "Konfiguracija domene", "Praćenje"],
      duration: "1 dan",
      deliverables: ["Živa web stranica", "Pristup hostinga", "SSL certifikat", "Postavljanje praćenja"],
      nextStep: "Održavanje"
    },
    {
      id: 5,
      title: "🔧 ODRŽAVANJE & PODRŠKA",
      subtitle: "Kontinuirana podrška",
      description: "Pružamo kontinuiranu podršku, ažuriranja, sigurnosne kopije i praćenje vašeg projekta.",
      icon: <Settings className="w-16 h-16" />,
      color: "gray",
      gradient: "from-gray-600 to-slate-600",
      features: ["24/7 praćenje", "Redovita ažuriranja", "Upravljanje sigurnosnim kopijama", "Tehnička podrška"],
      duration: "Kontinuirano",
      deliverables: ["Portal za podršku", "Raspored ažuriranja", "Izvještaji o sigurnosnim kopijama", "Izvještaji o performansama"],
      nextStep: "Analitika"
    },
    {
      id: 6,
      title: "📊 ANALITIKA & MARKETING",
      subtitle: "Rast & optimizacija",
      description: "Analiziramo performanse, implementiramo marketinške strategije i optimiziramo za rast.",
      icon: <BarChart3 className="w-16 h-16" />,
      color: "indigo",
      gradient: "from-indigo-600 to-purple-600",
      features: ["Postavljanje analitike", "Marketinška strategija", "A/B testiranje", "Optimizacija konverzije"],
      duration: "Kontinuirano",
      deliverables: ["Analitička nadzorna ploča", "Marketinški izvještaji", "Rezultati A/B testova", "Preporuke za rast"],
      nextStep: "Konzultacija"
    }
  ];

  const services = [
    {
      id: 'web',
      name: 'Web Stranice',
      icon: <Globe className="w-6 h-6" />,
      description: 'Moderne, responzivne web stranice',
      price: '500€ - 3.000€'
    },
    {
      id: 'ecommerce',
      name: 'E-trgovina',
      icon: <ShoppingCart className="w-6 h-6" />,
      description: 'Online trgovine s sustavima za plaćanje',
      price: '1.500€ - 8.000€'
    },
    {
      id: 'app',
      name: 'Web Aplikacije',
      icon: <Smartphone className="w-6 h-6" />,
      description: 'Kompleksne web aplikacije',
      price: '3.000€ - 15.000€'
    },
    {
      id: 'seo',
      name: 'SEO & Marketing',
      icon: <Search className="w-6 h-6" />,
      description: 'Optimizacija i digitalni marketing',
      price: '300€ - 1.500€'
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % steps.length);
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, steps.length]);

  const nextStep = () => {
    setCurrentStep((prev) => (prev + 1) % steps.length);
  };

  const prevStep = () => {
    setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length);
  };

  const goToStep = (stepId: number) => {
    setCurrentStep(stepId);
  };

  const currentStepData = steps[currentStep];

  return (
    <section className="virtual-tour-section py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden min-h-screen">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]"></div>
        </div>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-pulse opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-purple-300 font-bold mb-8 border border-white/20">
            <MapPin className="w-5 h-5 mr-2" />
            <span>NAŠ RADNI PROCES</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              INTERAKTIVNI TOUR
            </span>
            <br />
            <span className="text-white">NAŠEG PROCESA</span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full"></div>
          
          <p className="text-xl text-gray-300">
            Pratite korak po korak kako stvaramo vaš digitalni uspjeh
          </p>
        </div>

        {/* Service Selection */}
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-white text-center mb-8">Odaberite uslugu:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service.id as any)}
                className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  selectedService === service.id
                    ? 'border-purple-400 bg-purple-500/20 shadow-lg shadow-purple-500/25'
                    : 'border-white/20 bg-white/5 hover:border-purple-400/60'
                }`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 text-white/80">
                    {service.icon}
                  </div>
                  <p className="text-white font-medium text-sm mb-1">{service.name}</p>
                  <p className="text-white/60 text-xs mb-2">{service.description}</p>
                  <p className="text-purple-400 font-bold text-xs">{service.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Tour Container */}
        <div className="max-w-6xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white/80 text-sm">Korak {currentStep + 1} od {steps.length}</span>
              <span className="text-white/80 text-sm">{Math.round(((currentStep + 1) / steps.length) * 100)}% završeno</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step Display */}
          <div className="relative mb-12">
            <div className={`rounded-3xl overflow-hidden border border-white/10 relative min-h-[700px] bg-gradient-to-br ${currentStepData.gradient}`}>
              {/* Step Background Effects */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
              </div>

              {/* Step Content */}
              <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-8 md:p-12">
                <div className="mb-6 md:mb-8">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-4 md:mb-6 border border-white/20">
                    <div className="text-white">
                      {currentStepData.icon}
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
                  {currentStepData.title}
                </h3>

                <p className="text-lg md:text-xl text-white/80 mb-3 md:mb-4 font-medium">
                  {currentStepData.subtitle}
                </p>

                <p className="text-base md:text-lg text-white/90 mb-6 md:mb-8 max-w-3xl">
                  {currentStepData.description}
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8 max-w-4xl">
                  {currentStepData.features.map((feature, index) => (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/20 text-white/90 text-xs md:text-sm font-medium"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Deliverables and Duration */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center mb-4 md:mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/20">
                    <p className="text-white/80 text-xs md:text-sm">Trajanje</p>
                    <p className="text-white font-bold text-base md:text-lg">{currentStepData.duration}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/20">
                    <p className="text-white/80 text-xs md:text-sm">Sljedeći korak</p>
                    <p className="text-white font-bold text-base md:text-lg">{currentStepData.nextStep}</p>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 border border-white/20 max-w-2xl">
                  <p className="text-white/80 text-xs md:text-sm mb-2">Dostavljeno:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {currentStepData.deliverables.map((deliverable, index) => (
                      <span key={index} className="bg-white/20 rounded-full px-2 md:px-3 py-1 text-white text-xs">
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevStep}
                className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </button>

              <button
                onClick={nextStep}
                className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center mb-8 md:mb-12">
            <div className="flex flex-wrap gap-3 md:gap-4 justify-center">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="bg-gradient-to-r from-purple-600 to-cyan-600 px-4 md:px-6 py-2 md:py-3 rounded-xl flex items-center gap-2 text-white font-medium hover:from-purple-700 hover:to-cyan-700 transition-all duration-300 text-sm md:text-base"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4 md:w-5 md:h-5" /> : <Play className="w-4 h-4 md:w-5 md:h-5" />}
                <span>{isAutoPlaying ? 'Pauza' : 'Auto-play'}</span>
              </button>

              <button
                onClick={() => setCurrentStep(0)}
                className="bg-white/10 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center gap-2 text-white text-sm md:text-base"
              >
                <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />
                <span>Početak</span>
              </button>

              <button
                onClick={() => setShowInfo(!showInfo)}
                className="bg-white/10 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center gap-2 text-white text-sm md:text-base"
              >
                <Info className="w-4 h-4 md:w-5 md:h-5" />
                <span>Info</span>
              </button>
            </div>
          </div>

          {/* Step Thumbnails */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4 mb-8">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => goToStep(index)}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-3 md:p-4 border transition-all duration-300 hover:scale-105 ${
                  currentStep === index
                    ? 'border-purple-400 bg-purple-500/20 shadow-lg shadow-purple-500/25'
                    : 'border-white/20 hover:border-purple-400/60'
                }`}
              >
                <div className="text-center">
                  <div className="w-8 h-8 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 text-white/80">
                    {step.icon}
                  </div>
                  <p className="text-white/80 text-xs font-medium">
                    {step.title.split(' ')[0]}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Info Panel */}
          {showInfo && (
            <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-white/10">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 text-center">
                🎯 Kako koristiti Interactive Tour
              </h3>
              <div className="grid md:grid-cols-2 gap-4 md:gap-6 text-gray-300">
                <div>
                  <h4 className="text-white font-bold mb-3">Kontrole:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong>Strelicama</strong> - Navigirajte kroz korake</li>
                    <li>• <strong>Auto-play</strong> - Automatska promjena koraka</li>
                    <li>• <strong>Thumbnaili</strong> - Direktan pristup koraku</li>
                    <li>• <strong>Početak</strong> - Povratak na prvi korak</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-3">Proces uključuje:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong>Konzultaciju</strong> - Analiza potreba i planiranje</li>
                    <li>• <strong>Dizajn</strong> - UI/UX i prototip</li>
                    <li>• <strong>Razvoj</strong> - Programiranje i implementacija</li>
                    <li>• <strong>Optimizaciju</strong> - Performanse i SEO</li>
                    <li>• <strong>Objavljivanje</strong> - Pokretanje</li>
                    <li>• <strong>Održavanje</strong> - Kontinuirana podrška</li>
                    <li>• <strong>Analitiku</strong> - Marketing i optimizacija</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-12 md:mt-16 text-center">
            <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-3xl p-6 md:p-8 border border-white/10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Spreman za početak?
              </h3>
              <p className="text-lg md:text-xl text-gray-300 mb-6 md:mb-8">
                Kontaktirajte nas i započnite svoj digitalni uspjeh
              </p>
              <button 
                onClick={() => navigate('/contact')}
                className="bg-gradient-to-r from-purple-600 to-cyan-600 px-6 md:px-8 py-3 md:py-4 rounded-xl text-white font-bold text-base md:text-lg hover:from-purple-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105"
              >
                Započnite Projekt
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTour;

