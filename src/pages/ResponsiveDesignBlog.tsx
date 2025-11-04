import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Smartphone, Monitor, Tablet, Clock, CheckCircle2, TrendingUp, Users, BarChart3, AlertTriangle, Zap, Eye, Target } from 'lucide-react';

const ResponsiveDesignBlogArticle: React.FC = () => {
  return (
    <article className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link 
            to="/blog" 
            className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Povratak na blog
          </Link>
        </nav>

        {/* Article Header */}
        <header className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-purple-600">Responsive dizajn</span>: što znači da je stranica 'prilagođena mobitelima'?
          </h1>
          
          <div className="flex flex-wrap justify-center items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-purple-600" />
              <span>31. siječnja 2025.</span>
            </div>
            <div className="flex items-center">
              <User className="w-5 h-5 mr-2 text-purple-600" />
              <span>M Core Solutions</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-purple-600" />
              <span>9 min čitanja</span>
            </div>
          </div>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            U svijetu gdje 78% web prometa dolazi s mobilnih uređaja, responsive dizajn nije opcija - 
            to je nužnost. Saznajte što točno znači i zašto je ključan za uspjeh vaše web stranice.
          </p>
        </header>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto prose prose-lg">
          
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Zamislite da otvorite web stranicu na svom mobitelu i morate zumirati, pomicati se lijevo-desno 
              i čekati da se učita. <strong>Frustrirajuće, zar ne?</strong> Upravo zato što 57% korisnika 
              neće preporučiti tvrtku s loše dizajniranom mobilnom stranicom, responsive dizajn je postao 
              temelj modernog web developmenta.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-blue-800 mb-3 flex items-center">
                <Smartphone className="w-6 h-6 mr-2" />
                Mobilna revolucija u brojkama
              </h3>
              <p className="text-blue-700 text-lg">
                <strong>78% web prometa</strong> dolazi s mobilnih uređaja, a <strong>Google prioritizira 
                mobile-friendly stranice</strong> u rezultatima pretraživanja. Bez responzivnog dizajna, 
                vaša stranica je praktički nevidljiva!
              </p>
            </div>
          </section>

          {/* What is Responsive Design */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Monitor className="w-8 h-8 text-purple-600 mr-3" />
              Što je Responsive Dizajn?
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <strong>Responsive dizajn</strong> je pristup web dizajnu koji omogućuje web stranici da se 
              automatski prilagodi veličini ekrana na kojem se prikazuje - bilo da je to mobitel, tablet, 
              laptop ili desktop računalo.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Mobitel</h4>
                <p className="text-gray-600 text-sm">320px - 768px širine<br/>Vertikalni layout, veći gumbovi</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Tablet className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Tablet</h4>
                <p className="text-gray-600 text-sm">768px - 1024px širine<br/>Hibridni layout, touch-friendly</p>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Desktop</h4>
                <p className="text-gray-600 text-sm">1024px+ širine<br/>Horizontalni layout, hover efekti</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-4">Ključne karakteristike responzivnog dizajna:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Fleksibilni grid sustav
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Prilagodljive slike i mediji
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    CSS Media Queries
                  </li>
                </ul>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Touch-friendly elementi
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Optimizirana navigacija
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    Brže učitavanje
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Why Mobile-First */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <TrendingUp className="w-8 h-8 text-purple-600 mr-3" />
              Zašto je Mobile-First Pristup Ključan?
            </h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Google Mobile-First Indexing</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Od 2021. godine, <strong>Google primarno koristi mobilnu verziju stranice za indeksiranje i rangiranje</strong>. 
                    To znači da ako vaša stranica nije mobile-friendly, Google je neće dobro rangirati.
                  </p>
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-4">
                    <p className="text-yellow-800 text-sm">
                      <strong>Važno:</strong> Čak i ako većina vaših korisnika dolazi s desktopa, 
                      Google će vašu stranicu rangirati na temelju mobilne verzije!
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Promjena Korisničkih Navika</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Korisnici danas očekuju da sve radi savršeno na njihovom mobitelu. 
                    <strong>88% korisnika neće se vratiti na stranicu koja loše radi na mobitelu.</strong>
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-bold text-red-800 mb-2">Bez responzivnog dizajna:</h4>
                      <ul className="text-sm text-red-700 space-y-1">
                        <li>• Korisnici odmah odlaze (bounce rate 90%+)</li>
                        <li>• Loše korisničko iskustvo</li>
                        <li>• Gubite potencijalne kupce</li>
                        <li>• Google vas kažnjava u rangiranju</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-bold text-green-800 mb-2">S responzivnim dizajnom:</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Korisnici ostaju duže</li>
                        <li>• Bolje konverzije</li>
                        <li>• Više prodaje/upita</li>
                        <li>• Bolje SEO rangiranje</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Brzina Učitavanja</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Responzivne stranice su optimizirane za mobilne mreže i uređaje, što rezultira 
                    <strong> 40% bržim učitavanjem</strong> u odnosu na neresponzivne stranice.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Impresivne Statistike o Mobilnom Korištenju</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">78%</div>
                  <p className="text-gray-600 text-sm">web prometa dolazi s mobilnih uređaja</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">57%</div>
                  <p className="text-gray-600 text-sm">korisnika neće preporučiti tvrtku s lošom mobilnom stranicom</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">3 sek</div>
                  <p className="text-gray-600 text-sm">maksimalno vrijeme čekanja na mobilnim uređajima</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">61%</div>
                  <p className="text-gray-600 text-sm">korisnika će otići na konkurentsku stranicu ako vaša ne radi</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-lg text-gray-700">
                  <strong>Zaključak:</strong> Bez responzivnog dizajna, gubite više od 3/4 potencijalnih kupaca!
                </p>
              </div>
            </div>
          </section>

          {/* Common Problems */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <AlertTriangle className="w-8 h-8 text-red-500 mr-3" />
              Česti Problemi Neresponzivnih Stranica
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h4 className="font-bold text-red-800 mb-3 flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Vizualni Problemi
                  </h4>
                  <ul className="space-y-2 text-red-700 text-sm">
                    <li>• Tekst je premali za čitanje</li>
                    <li>• Gumbovi su premaleni za dodir</li>
                    <li>• Sadržaj se preklapa</li>
                    <li>• Slike se ne prilagođavaju</li>
                    <li>• Horizontalno skrolanje</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                  <h4 className="font-bold text-orange-800 mb-3 flex items-center">
                    <Zap className="w-5 h-5 mr-2" />
                    Funkcionalni Problemi
                  </h4>
                  <ul className="space-y-2 text-orange-700 text-sm">
                    <li>• Sporo učitavanje</li>
                    <li>• Teška navigacija</li>
                    <li>• Forme se ne mogu ispuniti</li>
                    <li>• Linkovi su teški za klik</li>
                    <li>• Video/audio ne radi</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <h4 className="font-bold text-purple-800 mb-3 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Poslovni Utjecaj
                  </h4>
                  <ul className="space-y-2 text-purple-700 text-sm">
                    <li>• Visoka bounce rate (90%+)</li>
                    <li>• Niske konverzije</li>
                    <li>• Loše SEO rangiranje</li>
                    <li>• Izgubljena prodaja</li>
                    <li>• Negativne recenzije</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Korisničko Iskustvo
                  </h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Frustracija korisnika</li>
                    <li>• Gubitak povjerenja</li>
                    <li>• Negativan dojam o brendu</li>
                    <li>• Prelazak na konkurenciju</li>
                    <li>• Nema preporuka</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Benefits of Responsive Design */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Prednosti Responzivnog Dizajna</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Bolje SEO Rangiranje</h4>
                    <p className="text-gray-600 text-sm">Google prioritizira mobile-friendly stranice u rezultatima pretraživanja.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Veće Konverzije</h4>
                    <p className="text-gray-600 text-sm">Korisnici su 67% skloniji kupovini na mobile-friendly stranicama.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Niži Bounce Rate</h4>
                    <p className="text-gray-600 text-sm">Korisnici ostaju duže na stranicama koje dobro rade na svim uređajima.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Lakše Održavanje</h4>
                    <p className="text-gray-600 text-sm">Jedna stranica za sve uređaje umjesto zasebnih verzija.</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Brže Učitavanje</h4>
                    <p className="text-gray-600 text-sm">Optimizirane stranice se učitavaju 40% brže na mobilnim uređajima.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Bolje Korisničko Iskustvo</h4>
                    <p className="text-gray-600 text-sm">Intuitivna navigacija i optimizirani sadržaj za sve uređaje.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Veći Doseg</h4>
                    <p className="text-gray-600 text-sm">Pristupite korisnicima na svim uređajima bez ograničenja.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Budućnost-Proof</h4>
                    <p className="text-gray-600 text-sm">Priprema za nove uređaje i veličine ekrana.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How to Test */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Kako Testirati Je li Vaša Stranica Responzivna?</h2>
            
            <div className="bg-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-blue-900 mb-4">Brzi testovi:</h4>
                  <ol className="space-y-3 text-blue-800">
                    <li className="flex items-start">
                      <span className="bg-blue-200 text-blue-900 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">1</span>
                      <div>
                        <strong>Google Mobile-Friendly Test</strong>
                        <p className="text-sm text-blue-700">Idite na search.google.com/test/mobile-friendly</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-blue-200 text-blue-900 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">2</span>
                      <div>
                        <strong>Browser Developer Tools</strong>
                        <p className="text-sm text-blue-700">F12 → Device Toolbar → Testirajte različite uređaje</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-blue-200 text-blue-900 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0">3</span>
                      <div>
                        <strong>Fizički Test</strong>
                        <p className="text-sm text-blue-700">Otvorite stranicu na svom mobitelu i tabletu</p>
                      </div>
                    </li>
                  </ol>
                </div>
                
                <div>
                  <h4 className="font-bold text-blue-900 mb-4">Na što obratiti pažnju:</h4>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Tekst je čitljiv bez zumiranja</span>
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Gumbovi su dovoljno veliki za dodir</span>
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Nema horizontalnog skrolanja</span>
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Navigacija je lako dostupna</span>
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Stranica se brzo učitava</span>
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span>Forme se lako ispunjavaju</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Najbolje Prakse za Responzivni Dizajn</h2>
            
            <div className="space-y-8">
              <div className="bg-green-50 rounded-xl p-6">
                <h4 className="font-bold text-green-800 mb-4">Mobile-First Pristup</h4>
                <p className="text-green-700 mb-4">
                  Počnite dizajnirati za najmanji ekran (mobitel) pa proširujte prema većim ekranima.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">1. Mobitel</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Jednostavan layout</li>
                      <li>• Veliki gumbovi</li>
                      <li>• Minimalan sadržaj</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">2. Tablet</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Dodajte stupce</li>
                      <li>• Više sadržaja</li>
                      <li>• Hover efekti</li>
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">3. Desktop</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Kompleksan layout</li>
                      <li>• Sidebar elementi</li>
                      <li>• Napredne funkcije</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-purple-50 rounded-lg p-6">
                  <h4 className="font-bold text-purple-800 mb-3">Optimizacija Performansi</h4>
                  <ul className="space-y-2 text-purple-700 text-sm">
                    <li>• Kompresija slika</li>
                    <li>• Minifikacija CSS/JS</li>
                    <li>• Lazy loading</li>
                    <li>• CDN korištenje</li>
                    <li>• Caching strategije</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 rounded-lg p-6">
                  <h4 className="font-bold text-orange-800 mb-3">Touch-Friendly Elementi</h4>
                  <ul className="space-y-2 text-orange-700 text-sm">
                    <li>• Gumbovi min. 44px visoki</li>
                    <li>• Dovoljno razmaka između linkova</li>
                    <li>• Swipe gestures</li>
                    <li>• Optimizirane forme</li>
                    <li>• Accessible navigation</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Future of Responsive Design */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Budućnost Responzivnog Dizajna</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 mb-6">
                Responzivni dizajn se kontinuirano razvija s novim tehnologijama i uređajima:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Novi trendovi:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Container Queries</li>
                    <li>• CSS Grid i Flexbox napredne tehnike</li>
                    <li>• Progressive Web Apps (PWA)</li>
                    <li>• Voice User Interface (VUI)</li>
                    <li>• Augmented Reality (AR) integracija</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Novi uređaji:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Foldable telefoni</li>
                    <li>• Smart watches</li>
                    <li>• Smart TV-ovi</li>
                    <li>• VR/AR headsets</li>
                    <li>• IoT uređaji s ekranima</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Zaključak</h2>
            
            <div className="bg-purple-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Responzivni dizajn nije više opcija - to je <strong>temelj modernog web developmenta</strong>. 
                U svijetu gdje 78% prometa dolazi s mobilnih uređaja, svaka stranica koja nije responzivna 
                gubi ogromnu većinu potencijalnih korisnika.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Ključne točke:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Google prioritizira mobile-friendly stranice
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Korisnici očekuju savršeno iskustvo na svim uređajima
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Responzivni dizajn povećava konverzije i prodaju
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Sljedeći koraci:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">1.</span>
                      Testirajte svoju trenutnu stranicu
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">2.</span>
                      Identificirajte probleme
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">3.</span>
                      Planirajte responzivnu redesign
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Trebate Responzivnu Web Stranicu?</h3>
            <p className="text-lg mb-6 opacity-90">
              M Core Solutions stvara moderne, responzivne web stranice koje savršeno rade na svim uređajima. 
              Kontaktirajte nas za besplatnu analizu vaše trenutne stranice!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                Zatražite Besplatnu Analizu
                <Smartphone className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                Pogledajte Naše Responzivne Stranice
                <Monitor className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};

export default ResponsiveDesignBlogArticle;