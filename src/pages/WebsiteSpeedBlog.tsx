import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Zap, Clock, TrendingUp, AlertTriangle, CheckCircle2, BarChart3, Target, Smartphone, Globe } from 'lucide-react';

const WebsiteSpeedBlogArticle: React.FC = () => {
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
            Brzina Web Stranice: <span className="text-purple-600">Zašto Svaka Sekunda Računa</span>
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
              <span>11 min čitanja</span>
            </div>
          </div>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            U digitalnom svijetu gdje pažnja korisnika traje sekunde, brzina vaše web stranice može 
            biti razlika između uspjeha i neuspjeha. Saznajte zašto je brzina ključna i kako je poboljšati.
          </p>
        </header>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto prose prose-lg">
          
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Zamislite da ulazite u trgovinu, a vrata se otvaraju tek nakon 10 sekundi čekanja. 
              <strong>Vjerojatno biste otišli, zar ne?</strong> Upravo tako se osjećaju korisnici kada 
              vaša web stranica sporo učitava. U 2025. godini, brzina nije luksuz - to je osnovna 
              očekivanja koja određuje uspjeh ili neuspjeh vašeg online poslovanja.
            </p>
            
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-red-800 mb-3 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2" />
                Šokantna realnost
              </h3>
              <p className="text-red-700 text-lg">
                <strong>53% korisnika napušta web stranicu ako se učitava duže od 3 sekunde!</strong> 
                To znači da spore stranice gube više od polovice potencijalnih kupaca prije nego što 
                im uopće pokažu što nude.
              </p>
            </div>
          </section>

          {/* Speed Statistics */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <BarChart3 className="w-8 h-8 text-purple-600 mr-3" />
              Statistike koje Govore Sve
            </h2>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-red-600 mb-2">53%</div>
                  <p className="text-gray-600 text-sm">korisnika odlazi nakon 3 sekunde čekanja</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-600 mb-2">1 sek</div>
                  <p className="text-gray-600 text-sm">kašnjenja smanjuje konverzije za 7%</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">40%</div>
                  <p className="text-gray-600 text-sm">povećanje bounce rate-a za svaku dodatnu sekundu</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">2.5x</div>
                  <p className="text-gray-600 text-sm">veća vjerojatnost kupovine na brzim stranicama</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-lg text-gray-700">
                  <strong>Amazon je izračunao:</strong> Svaka 100ms poboljšanja brzine povećava prihode za 1%!
                </p>
              </div>
            </div>
          </section>

          {/* Why Speed Matters */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Zap className="w-8 h-8 text-purple-600 mr-3" />
              Zašto je Brzina Toliko Važna?
            </h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="w-6 h-6 text-purple-600 mr-2" />
                    Google Rangiranje
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    <strong>Brzina je službeni Google ranking faktor od 2010. godine</strong>, a od 2018. 
                    utječe i na mobilno pretraživanje. Brže stranice se rangiraju bolje u rezultatima pretraživanja.
                  </p>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-sm text-blue-700">
                      <strong>Core Web Vitals:</strong> Google sada koristi LCP, FID i CLS kao ključne 
                      metrike za rangiranje stranica u pretraživanju.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <Target className="w-6 h-6 text-purple-600 mr-2" />
                    Konverzije i Prodaja
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Brzina direktno utječe na vašu prodaju. <strong>Walmart je otkrio da za svaku sekundu 
                    poboljšanja brzine, konverzije rastu za 2%</strong>.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-bold text-green-800 mb-2">Brze stranice (1-2s):</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Konverzije: 3.05%</li>
                        <li>• Bounce rate: 32%</li>
                        <li>• Zadovoljstvo: 95%</li>
                        <li>• Povrat korisnika: 70%</li>
                      </ul>
                    </div>
                    <div className="bg-red-50 rounded-lg p-4">
                      <h4 className="font-bold text-red-800 mb-2">Spore stranice (5s+):</h4>
                      <ul className="text-sm text-red-700 space-y-1">
                        <li>• Konverzije: 0.6%</li>
                        <li>• Bounce rate: 90%</li>
                        <li>• Zadovoljstvo: 15%</li>
                        <li>• Povrat korisnika: 5%</li>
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
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <Smartphone className="w-6 h-6 text-purple-600 mr-2" />
                    Mobilno Iskustvo
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Na mobilnim uređajima, brzina je još važnija. <strong>70% mobilnih stranica treba 
                    više od 5 sekundi za učitavanje</strong>, što objašnjava zašto toliko korisnika 
                    napušta stranice.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* What Slows Down Websites */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <AlertTriangle className="w-8 h-8 text-red-500 mr-3" />
              Što Usporava Vašu Web Stranicu?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h4 className="font-bold text-red-800 mb-4">Najčešći Uzroci Sporosti:</h4>
                  <ul className="space-y-3 text-red-700">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Velike slike</strong> - neoptimizirana fotografija od 5MB
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Previše pluginova</strong> - svaki plugin dodaje kod
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Loš hosting</strong> - jeftini serveri s ograničenjima
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Zastarjeli kod</strong> - neoptimiziran CSS i JavaScript
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Nedostatak cachinga</strong> - svaki put se sve učitava iznova
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                  <h4 className="font-bold text-orange-800 mb-4">Skriveni Problemi:</h4>
                  <ul className="space-y-3 text-orange-700">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Vanjski resursi</strong> - spori CDN-ovi i API pozivi
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Neoptimizirana baza</strong> - spori database upiti
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Render-blocking resursi</strong> - CSS/JS blokira prikaz
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Nedostatak kompresije</strong> - veliki fajlovi bez Gzip-a
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-2 mt-1">•</span>
                      <div>
                        <strong>Loša optimizacija slika</strong> - pogrešni formati i veličine
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Speed Optimization Techniques */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Kako Ubrzati Vašu Web Stranicu?</h2>
            
            <div className="space-y-8">
              <div className="bg-green-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
                  <Zap className="w-6 h-6 mr-2" />
                  Brze Poboljšanja (Rezultati u 24h)
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-green-900 mb-3">Optimizacija Slika:</h4>
                    <ul className="space-y-2 text-green-700 text-sm">
                      <li>• Kompresija slika (TinyPNG, ImageOptim)</li>
                      <li>• WebP format umjesto JPEG/PNG</li>
                      <li>• Lazy loading za slike</li>
                      <li>• Responsive images (srcset)</li>
                      <li>• Uklanjanje nekorištenih slika</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-green-900 mb-3">Kod Optimizacija:</h4>
                    <ul className="space-y-2 text-green-700 text-sm">
                      <li>• Minifikacija CSS i JavaScript</li>
                      <li>• Uklanjanje nekorištenog koda</li>
                      <li>• Kombiniranje CSS/JS fajlova</li>
                      <li>• Gzip kompresija</li>
                      <li>• Optimizacija fontova</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-blue-800 mb-6">Napredne Optimizacije</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-blue-900 mb-3">Server i Hosting:</h4>
                    <ul className="space-y-2 text-blue-700 text-sm">
                      <li>• SSD storage umjesto HDD</li>
                      <li>• CDN (Content Delivery Network)</li>
                      <li>• HTTP/2 protokol</li>
                      <li>• Server-side caching</li>
                      <li>• Database optimizacija</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-blue-900 mb-3">Tehnička Poboljšanja:</h4>
                    <ul className="space-y-2 text-blue-700 text-sm">
                      <li>• Critical CSS inline</li>
                      <li>• Preload ključnih resursa</li>
                      <li>• Service Workers za caching</li>
                      <li>• Tree shaking za JavaScript</li>
                      <li>• Code splitting</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Speed Testing Tools */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Alati za Testiranje Brzine</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-purple-50 rounded-xl p-6">
                <h4 className="font-bold text-purple-800 mb-4">Besplatni Alati:</h4>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">Google PageSpeed Insights</h5>
                    <p className="text-sm text-gray-600 mb-2">Službeni Google alat s konkretnim preporukama</p>
                    <div className="text-xs text-purple-600">pagespeed.web.dev</div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">GTmetrix</h5>
                    <p className="text-sm text-gray-600 mb-2">Detaljne analize s waterfall dijagramima</p>
                    <div className="text-xs text-purple-600">gtmetrix.com</div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">WebPageTest</h5>
                    <p className="text-sm text-gray-600 mb-2">Napredni testovi iz različitih lokacija</p>
                    <div className="text-xs text-purple-600">webpagetest.org</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-orange-50 rounded-xl p-6">
                <h4 className="font-bold text-orange-800 mb-4">Ključne Metrike:</h4>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">LCP (Largest Contentful Paint)</h5>
                    <p className="text-sm text-gray-600">Vrijeme učitavanja glavnog sadržaja</p>
                    <div className="text-xs text-green-600 mt-1">{"Cilj: < 2.5 sekundi"}</div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">FID (First Input Delay)</h5>
                    <p className="text-sm text-gray-600">Vrijeme odziva na prvi klik</p>
                    <div className="text-xs text-green-600 mt-1">{"Cilj: < 100 milisekundi"}</div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-bold text-gray-900 mb-2">CLS (Cumulative Layout Shift)</h5>
                    <p className="text-sm text-gray-600">Stabilnost layout-a tijekom učitavanja</p>
                    <div className="text-xs text-green-600 mt-1">{"Cilj: < 0.1"}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Real World Examples */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Primjeri iz Stvarnog Svijeta</h2>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-4">🛒 E-commerce Trgovina "Fashion Store"</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-2"><strong>Prije optimizacije:</strong></p>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• Brzina učitavanja: 8.2 sekunde</li>
                      <li>• Bounce rate: 85%</li>
                      <li>• Konverzije: 0.8%</li>
                      <li>• Mjesečna prodaja: 15.000€</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2"><strong>Nakon optimizacije:</strong></p>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Brzina učitavanja: 1.8 sekunde</li>
                      <li>• Bounce rate: 35%</li>
                      <li>• Konverzije: 3.2%</li>
                      <li>• Mjesečna prodaja: 48.000€ (+220%)</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-4">🏨 Booking Stranica "Villa Adriatica"</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-2"><strong>Prije optimizacije:</strong></p>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• Brzina učitavanja: 6.5 sekundi</li>
                      <li>• Napuštanje rezervacije: 70%</li>
                      <li>• Mjesečne rezervacije: 45</li>
                      <li>• Mobilni promet: 40%</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2"><strong>Nakon optimizacije:</strong></p>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• Brzina učitavanja: 2.1 sekunda</li>
                      <li>• Napuštanje rezervacije: 25%</li>
                      <li>• Mjesečne rezervacije: 128 (+184%)</li>
                      <li>• Mobilni promet: 75%</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mobile Speed Importance */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Mobilna Brzina - Posebno Važna</h2>
            
            <div className="bg-blue-50 rounded-xl p-8">
              <p className="text-lg text-blue-800 mb-6">
                <strong>78% web prometa dolazi s mobilnih uređaja</strong>, a mobilni korisnici su još 
                manje strpljivi od desktop korisnika.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-blue-900 mb-3">Mobilni Izazovi:</h4>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Sporije internetske veze</li>
                    <li>• Ograničena procesorska snaga</li>
                    <li>• Manja količina RAM memorije</li>
                    <li>• Ograničena baterija</li>
                    <li>• Manje strpljenja korisnika</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-blue-900 mb-3">Mobilne Optimizacije:</h4>
                  <ul className="space-y-2 text-blue-700">
                    <li>• AMP (Accelerated Mobile Pages)</li>
                    <li>• Progressive Web Apps (PWA)</li>
                    <li>• Touch-optimized elementi</li>
                    <li>• Reduced JavaScript execution</li>
                    <li>• Prioritized content loading</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Cost of Slow Websites */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Koliko Vas Košti Spora Web Stranica?</h2>
            
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <p className="text-lg text-red-800 mb-6">
                Izračunajmo koliko novca gubite zbog spore web stranice:
              </p>
              
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4">Primjer: Online trgovina (1000 posjetitelja dnevno)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-red-700 mb-2"><strong>Spora stranica (6 sekundi):</strong></p>
                      <ul className="space-y-1 text-red-600">
                        <li>• Bounce rate: 85% (850 korisnika odlazi)</li>
                        <li>• Konverzije: 0.5% (5 kupaca)</li>
                        <li>• Prosječna kupovina: 80€</li>
                        <li>• Dnevni prihod: 400€</li>
                        <li>• Mjesečni prihod: 12.000€</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-green-700 mb-2"><strong>Brza stranica (2 sekunde):</strong></p>
                      <ul className="space-y-1 text-green-600">
                        <li>• Bounce rate: 35% (350 korisnika odlazi)</li>
                        <li>• Konverzije: 3.2% (32 kupca)</li>
                        <li>• Prosječna kupovina: 80€</li>
                        <li>• Dnevni prihod: 2.560€</li>
                        <li>• Mjesečni prihod: 76.800€</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                    <p className="text-yellow-800 font-bold">
                      💰 Mjesečni gubitak zbog spore stranice: 64.800€!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Speed Optimization Checklist */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Checklist za Optimizaciju Brzine</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 mb-4">✅ Osnove (Must-Have):</h4>
                {[
                  'Optimizirajte sve slike',
                  'Minimizirajte CSS i JavaScript',
                  'Omogućite Gzip kompresiju',
                  'Koristite browser caching',
                  'Uklonite nekorištene pluginove',
                  'Optimizirajte bazu podataka',
                  'Koristite kvalitetan hosting'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 mb-4">🚀 Napredne Optimizacije:</h4>
                {[
                  'Implementirajte CDN',
                  'Koristite HTTP/2',
                  'Lazy loading za sve resurse',
                  'Critical CSS inline',
                  'Preload ključnih resursa',
                  'Service Workers',
                  'Progressive Web App (PWA)'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <Zap className="w-5 h-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Speed Goals */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Ciljevi Brzine za 2025. Godinu</h2>
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">{"< 1s"}</div>
                  <p className="text-green-700 font-medium mb-2">First Contentful Paint</p>
                  <p className="text-green-600 text-sm">Prvi sadržaj se pojavljuje</p>
                </div>
                
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{"< 2.5s"}</div>
                  <p className="text-blue-700 font-medium mb-2">Largest Contentful Paint</p>
                  <p className="text-blue-600 text-sm">Glavni sadržaj je učitan</p>
                </div>
                
                <div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">{"< 100ms"}</div>
                  <p className="text-purple-700 font-medium mb-2">First Input Delay</p>
                  <p className="text-purple-600 text-sm">Stranica reagira na klik</p>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-lg text-gray-700">
                  <strong>Ovi ciljevi osiguravaju izvrsno korisničko iskustvo</strong> i maksimalne konverzije.
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Zaključak</h2>
            
            <div className="bg-purple-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Brzina web stranice nije tehnički detalj - to je <strong>ključni poslovni faktor</strong> 
                koji direktno utječe na vaše prihode, SEO rangiranje i zadovoljstvo korisnika. 
                U 2025. godini, brze stranice nisu opcija, već nužnost.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Zapamtite:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      Svaka sekunda kašnjenja košta vas novac
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      Google rangira brže stranice bolje
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      Korisnici očekuju instant rezultate
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Sljedeći koraci:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">1.</span>
                      Testirajte brzinu vaše stranice
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">2.</span>
                      Identificirajte glavne probleme
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">3.</span>
                      Implementirajte optimizacije
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Trebate Brzu Web Stranicu?</h3>
            <p className="text-lg mb-6 opacity-90">
              M Core Solutions stvara lightning-fast web stranice optimizirane za maksimalne performanse. 
              Kontaktirajte nas za besplatnu analizu brzine vaše stranice!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                Zatražite Speed Audit
                <Zap className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                Naše Optimizacijske Usluge
                <TrendingUp className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};

export default WebsiteSpeedBlogArticle;