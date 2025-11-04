import React, { useState, useEffect } from 'react';
import { Star, Award, Users, Clock, TrendingUp, Brain, Zap, Shield, Rocket } from 'lucide-react';


const SimpleTestimonials: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });


  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const testimonials = React.useMemo(() => [
    {
      name: 'Ana Horvat',
      company: 'Digital Marketing Agency',
      text: 'M Core Solutions je izradio našu web stranicu u rekordnom vremenu. Rezultat je premašio naša očekivanja!',
      rating: 5
    },
    {
      name: 'Marko Novak',
      company: 'E-commerce Store',
      text: 'Profesionalni pristup i kvalitetan kod. Naša online trgovina je porasla za 300% u prvih 6 mjeseci.',
      rating: 5
    },
    {
      name: 'Ivana Kovač',
      company: 'Startup Founder',
      text: 'Odlična komunikacija i brza izrada. Preporučujem svima koji traže kvalitetnu web stranicu.',
      rating: 5
    }
  ], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const testimonialsWithData = React.useMemo(() => {
    const colors = ['from-purple-500 to-pink-500', 'from-blue-500 to-cyan-500', 'from-green-500 to-emerald-500'];
    const avatars = [
      'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
    ];
    
    return testimonials.map((testimonial: any, index: number) => ({
      ...testimonial,
      rating: 5,
      avatar: avatars[index] || avatars[0],
      color: colors[index] || colors[0]
    }));
  }, [testimonials]);

  const stats = [
    { 
      icon: <Brain size={24} />, 
      stat: "AI", 
      label: "Powered Solutions",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: <Rocket size={24} />, 
      stat: "15+", 
      label: "Cyber Projects",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: <Zap size={24} />, 
      stat: "200%", 
      label: "Average Growth",
      color: "from-green-500 to-emerald-500"
    },
    { 
      icon: <Shield size={24} />, 
      stat: "24/7", 
      label: "Neural Support",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Floating neural connections */}
        <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="testimonialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(15)].map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#testimonialGrad)"
              strokeWidth="1"
              strokeDasharray="4,4"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </svg>
        
        {/* Data streams */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-data-stream opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              width: '250px',
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Users className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">RECENZIJE</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">RECENZIJE</span>
            <br />
            <span className="holographic">KLIJENATA</span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
                      <p className="text-xl text-gray-300 leading-relaxed text-shadow-glow">
              Što naši klijenti kažu o našem radu
            </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-20">
          {stats.map((item, index) => (
            <div 
              key={index} 
              className="cyber-card rounded-2xl p-8 text-center cyber-hover group relative overflow-hidden"
              style={{ 
                transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center animate-hologram group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {item.icon}
                  </div>
                </div>
                
                <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-3 animate-text-glow`}>
                  {item.stat}
                </div>
                
                <div className="text-sm font-bold text-gray-300 uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
              
              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl blur-xl`}></div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main testimonial display */}
            <div className="cyber-card rounded-3xl p-12 relative overflow-hidden">
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonialsWithData[activeTestimonial]?.color} opacity-5 animate-cyberpunk`}></div>
              
              {/* Floating particles for active testimonial */}
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className={`absolute w-1 h-1 bg-gradient-to-r ${testimonialsWithData[activeTestimonial]?.color} rounded-full animate-particle-float opacity-30`}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`
                    }}
                  />
                ))}
              </div>
              
              <div className="relative z-10 text-center">
                {/* Stars */}
                <div className="flex justify-center mb-8">
                  {[...Array(testimonialsWithData[activeTestimonial]?.rating || 5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-6 h-6 text-yellow-400 fill-current animate-pulse mx-1" 
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-2xl text-white mb-10 leading-relaxed font-medium text-shadow-glow max-w-3xl mx-auto">
                  "{testimonialsWithData[activeTestimonial]?.text}"
                </blockquote>

                {/* Author with holographic avatar */}
                <div className="flex items-center justify-center gap-6">
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${testimonialsWithData[activeTestimonial]?.color} p-1 animate-hologram`}>
                      <img 
                        src={testimonialsWithData[activeTestimonial]?.avatar}
                        alt={testimonialsWithData[activeTestimonial]?.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 cyber-glass rounded-full flex items-center justify-center border border-purple-400/50">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  
                  <div className="text-left">
                    <div className="font-bold text-xl text-white group-hover:text-shadow-glow">
                      {testimonialsWithData[activeTestimonial]?.name}
                    </div>
                    <div className="text-gray-400 font-medium">
                      {testimonialsWithData[activeTestimonial]?.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Testimonial navigation */}
            <div className="flex justify-center gap-4 mt-8">
              {testimonialsWithData.map((testimonial, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    activeTestimonial === index
                      ? `bg-gradient-to-r ${testimonial.color} animate-pulse scale-125`
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Prikaži testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleTestimonials;