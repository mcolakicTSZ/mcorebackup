import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight, Eye, Brain, Rocket, Star, Zap } from 'lucide-react';

const BlogList: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredPost, setHoveredPost] = useState<number | null>(null);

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

  const blogPosts = [
    {
      id: 1,
      title: 'Zašto svaka firma u 2025. treba web stranicu',
      excerpt: 'U 2025. godini, web stranica nije više opcija - to je nužnost za opstanak i rast svakog poslovanja u digitalnom svijetu.',
      date: '31. siječnja 2025.',
      author: 'M Core Team',
      readTime: '12 min',
      category: 'Digitalna Transformacija',
      slug: 'zasto-svaka-firma-u-2025-treba-web-stranicu',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      featured: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 5,
      title: 'Brzina Web Stranice: Zašto Svaka Sekunda Računa',
      excerpt: 'U digitalnom svijetu gdje pažnja korisnika traje sekunde, brzina vaše web stranice može biti razlika između uspjeha i neuspjeha.',
      date: '31. siječnja 2025.',
      author: 'M Core Team',
      readTime: '11 min',
      category: 'Performanse',
      slug: 'brzina-web-stranice-zasto-svaka-sekunda-racuna',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      featured: false,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Responzivni Dizajn: Prilagodba za Mobilne Uređaje',
      excerpt: 'U digitalnom svijetu gdje 78% prometa dolazi s mobilnih uređaja, responzivni dizajn nije opcija - to je nužnost za uspjeh.',
      date: '31. siječnja 2025.',
      author: 'M Core Team',
      readTime: '9 min',
      category: 'Dizajn',
      slug: 'responsive-dizajn-sto-znaci-da-je-stranica-prilagodena-mobitelima',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      featured: false,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      title: 'Kako Odabrati Tvrtku za Web Development',
      excerpt: 'Vodič koji će vam pomoći pronaći savršenog partnera za izradu vaše web stranice u Zagrebu.',
      date: '31. siječnja 2025.',
      author: 'M Core Team',
      readTime: '8 min',
      category: 'Savjeti',
      slug: 'kako-odabrati-tvrtku-za-izradu-web-stranica-u-zagrebu',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      featured: false,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      title: 'SEO: Optimizacija za Pretraživače',
      excerpt: 'Saznajte kako SEO optimizacija može transformirati vašu web stranicu u alat za privlačenje kupaca.',
      date: '31. siječnja 2025.',
      author: 'M Core Team',
      readTime: '10 min',
      category: 'SEO',
      slug: 'sto-je-seo-i-kako-vam-pomaze-privuci-vise-kupaca',
      image: 'https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      featured: false,
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section className="py-32 bg-cyber relative overflow-hidden">
      {/* Cyber background effects */}
      <div className="absolute inset-0">
        {/* Matrix grid */}
        <div className="absolute inset-0 cyber-grid opacity-10"></div>
        
        {/* Neural network */}
        <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="blogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#764ba2" />
              <stop offset="100%" stopColor="#f093fb" />
            </linearGradient>
          </defs>
          {[...Array(30)].map((_, i) => (
            <line
              key={i}
              x1={`${Math.random() * 100}%`}
              y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`}
              y2={`${Math.random() * 100}%`}
              stroke="url(#blogGrad)"
              strokeWidth="1"
              strokeDasharray="4,4"
              className="animate-neural-network"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </svg>
        
        {/* Floating particles */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-8 border-glow">
            <Brain className="w-5 h-5 mr-2 animate-pulse" />
            <span className="holographic">BLOG</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="neon-text animate-text-glow">BLOG</span>
            <br />
            <span className="holographic">ARTIKLI</span>
          </h1>
          
          <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 mx-auto mb-8 rounded-full animate-cyberpunk"></div>
          
          <p className="text-xl text-gray-300 text-shadow-glow">
            Vrijedni uvid, trendovi i <span className="gradient-text-cyber font-bold">znanje</span> iz 
            digitalne granice. Naučite kako dominirati digitalnim svijetom.
          </p>
        </div>

        {/* Featured Post */}
        {blogPosts.filter(post => post.featured).map(post => (
          <div key={post.id} className="mb-20">
            <div className="cyber-card rounded-3xl p-12 md:p-16 relative overflow-hidden">
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${post.color} opacity-10 animate-cyberpunk`}></div>
              
              {/* Featured particles */}
              <div className="absolute inset-0">
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className={`absolute w-1 h-1 bg-gradient-to-r ${post.color} rounded-full animate-particle-float opacity-50`}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`
                    }}
                  />
                ))}
              </div>
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex items-center px-4 py-2 cyber-glass rounded-full text-purple-300 font-bold mb-6 border border-purple-400/30">
                    <Star className="w-4 h-4 mr-2 animate-pulse" />
                    <span className="text-sm uppercase tracking-wider">ISTAKNUTI ČLANAK</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight animate-text-glow">
                    {post.title}
                  </h2>
                  
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed text-shadow-glow">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-8">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-purple-400" />
                      <span className="font-medium">{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-cyan-400" />
                      <span className="font-medium">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-pink-400" />
                      <span className="font-medium">{post.readTime} čitanja</span>
                    </div>
                  </div>
                  
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    <Eye className="w-5 h-5 mr-3" />
                    <span>PROČITAJ ČLANAK</span>
                    <ArrowRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:translate-x-2" />
                  </Link>
                </div>
                
                <div className="relative">
                  <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl"></div>
                  <div 
                    className="relative cyber-card rounded-2xl overflow-hidden animate-hologram"
                    style={{ 
                      transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
                    }}
                  >
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-64 md:h-80 object-cover transition-all duration-700 hover:scale-110 hover:brightness-110"
                    />
                    
                    {/* Cyber overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-cyan-500/20 hover:opacity-80 transition-opacity duration-500"></div>
                    
                    {/* Corner accents */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-purple-400 animate-pulse"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400 animate-pulse"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-pink-400 animate-pulse"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* All Posts Grid */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 animate-text-glow">
              Svi <span className="holographic">Članci</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article 
                key={post.id} 
                className="cyber-card rounded-2xl overflow-hidden cyber-hover group relative"
                onMouseEnter={() => setHoveredPost(index)}
                onMouseLeave={() => setHoveredPost(null)}
                style={{ 
                  transform: `translate(${mousePosition.x * (index % 2 === 0 ? 0.1 : -0.1)}px, ${mousePosition.y * 0.1}px)`,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Particle effects for hovered post */}
                {hoveredPost === index && (
                  <div className="absolute inset-0 z-10">
                    {[...Array(15)].map((_, i) => (
                      <div
                        key={i}
                        className={`absolute w-1 h-1 bg-gradient-to-r ${post.color} rounded-full animate-particle-float opacity-60`}
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animationDelay: `${Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                )}
                
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover transform transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  
                  {/* Cyber overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/0 group-hover:from-purple-500/20 group-hover:to-cyan-500/20 transition-all duration-500"></div>
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 cyber-glass rounded-full text-xs font-bold uppercase tracking-wider border bg-gradient-to-r ${post.color} text-white`}>
                      {post.category}
                    </span>
                  </div>
                  
                  {/* Featured badge */}
                  {post.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 cyber-glass rounded-full text-xs font-bold uppercase tracking-wider border border-purple-400/30 text-purple-300 animate-pulse">
                        ISTAKNUTO
                      </span>
                    </div>
                  )}
                  
                  {/* Scan lines */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500">
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-data-stream"
                        style={{
                          top: `${i * 16.66}%`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="p-8 relative z-20">
                  <h3 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-shadow-glow transition-all duration-300">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 line-clamp-3 group-hover:text-gray-200 transition-colors duration-300">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-purple-400" />
                      <span className="font-medium">{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span className="font-medium">{post.readTime}</span>
                    </div>
                  </div>
                  
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group/link inline-flex items-center text-purple-300 font-bold hover:text-purple-200 transition-all duration-300 hover:text-shadow-glow"
                  >
                    <span className="uppercase tracking-wide">PROČITAJ VIŠE</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/link:translate-x-2" />
                  </Link>
                </div>
                
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${post.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl blur-xl`}></div>
              </article>
            ))}
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="text-center cyber-card rounded-3xl p-12 mb-16 relative overflow-hidden">
          {/* Background particles */}
          <div className="absolute inset-0">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-particle-float opacity-30"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 4}s`
                }}
              />
            ))}
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-6 border-glow">
              <Rocket className="w-5 h-5 mr-2 animate-pulse" />
              <span className="holographic">UČITAVANJE</span>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-6 animate-text-glow">
              Više <span className="holographic">Sadržaja</span> U Pripremi!
            </h3>
            
            <p className="text-xl text-gray-300 mb-8 text-shadow-glow">
              Naši pisci stvaraju nove članke o web developmentu, 
              SEO optimizaciji i digitalnim trendovima.
            </p>
            
            <div className="inline-flex items-center justify-center px-6 py-3 cyber-glass rounded-2xl text-purple-300 border-glow">
              <div className="cyber-loading w-6 h-6 mr-3"></div>
              <span className="font-bold uppercase tracking-wider">OBRADA U TOKU...</span>
            </div>
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="cyber-card rounded-3xl p-12 text-center relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 animate-cyberpunk"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center px-6 py-3 cyber-glass rounded-full text-purple-300 font-bold mb-6 border-glow">
              <Zap className="w-5 h-5 mr-2 animate-pulse" />
              <span className="holographic">OSTANITE POVEZANI</span>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-6 animate-text-glow">
              Želite <span className="holographic">Obavijesti</span> o Novim Člancima?
            </h3>
            
            <p className="text-xl text-gray-300 mb-8 text-shadow-glow">
              Povežite se s nama i otkrijte kako možemo pomoći vašem poslovanju rasti u digitalnom svijetu.
            </p>
            
            <Link
              to="/contact"
              className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <Brain className="w-5 h-5 mr-3" />
              <span>KONTAKTIRAJTE NAS</span>
              <ArrowRight className="w-5 h-5 ml-3 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </div>
          
          {/* Corner tech accents */}
          <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-purple-400/50 animate-pulse"></div>
          <div className="absolute top-6 right-6 w-12 h-12 border-r-2 border-t-2 border-cyan-400/50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-6 left-6 w-12 h-12 border-l-2 border-b-2 border-pink-400/50 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-green-400/50 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>
    </section>
  );
};

export default BlogList;