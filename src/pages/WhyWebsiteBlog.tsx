import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Globe, TrendingUp, Users, ShoppingCart, Clock, CheckCircle2, Smartphone, BarChart3, Shield, Zap, AlertTriangle, Star } from 'lucide-react';

const WhyWebsiteBlogArticle: React.FC = () => {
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
          <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2" />
            Istaknuti članak
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Zašto svaka firma u <span className="text-purple-600">2025.</span> treba web stranicu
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
              <span>12 min čitanja</span>
            </div>
          </div>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            U digitalnoj eri 2025. godine, web stranica nije više opcija - to je nužnost za opstanak i rast svakog 
            poslovanja. Saznajte zašto vaša firma ne može si priuštiti biti bez profesionalne online prisutnosti.
          </p>
        </header>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto prose prose-lg">
          
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Zamislite da pokušavate pronaći restoran, frizerski salon ili bilo koju uslugu, a ta tvrtka nema web stranicu. 
              Što mislite o njoj? <strong>Vjerojatno ćete pomisliti da nije ozbiljna, moderna ili pouzdana.</strong> 
              U 2025. godini, web stranica je digitalna vizitka koja govori sve o vašoj tvrtki prije nego što kupac 
              uopće stupi u kontakt s vama.
            </p>
            
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-red-800 mb-3 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2" />
                Šokantna statistika
              </h3>
              <p className="text-red-700 text-lg">
                <strong>97% kupaca pretražuje lokalne tvrtke online</strong> prije donošenja odluke o kupovini. 
                Ako nemate web stranicu, gubite 97% potencijalnih kupaca prije nego što vam se uopće obrate!
              </p>
            </div>
          </section>

          {/* Digital Transformation in 2025 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Globe className="w-8 h-8 text-purple-600 mr-3" />
              Digitalna Transformacija u 2025. Godini
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Godina 2025. označava potpunu digitalnu transformaciju načina kako ljudi traže, istražuju i kupuju 
              proizvode i usluge. Evo ključnih trendova koji oblikuju poslovno okruženje:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Smartphone className="w-6 h-6 text-blue-600 mr-2" />
                  Mobilno-First Ponašanje
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    78% pretraživanja se vrši na mobilnim uređajima
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Kupci očekuju instant informacije na dlanu
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Mobilne kupovine čine 60% ukupne e-trgovine
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Google prioritizira mobile-friendly stranice
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="w-6 h-6 text-green-600 mr-2" />
                  Promjena Kupovnih Navika
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    88% kupaca istražuje online prije kupovine
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Prosječno 12 touchpointa prije odluke
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Online recenzije utječu na 93% odluka
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Instant gratification postaje standard
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Key Reasons */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">10 Ključnih Razloga Zašto Trebate Web Stranicu</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <Users className="w-6 h-6 text-purple-600 mr-2" />
                    Kredibilitet i Profesionalnost
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    <strong>75% korisnika priznaje da sudi o kredibilitetu tvrtke na temelju dizajna web stranice.</strong> 
                    Profesionalna web stranica instantly pozicionira vašu tvrtku kao ozbiljnu i pouzdanu.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">
                      <strong>Primjer:</strong> Dva frizerska salona - jedan s profesionalnom web stranicom s galerijom radova, 
                      cijenama i online rezervacijama, drugi samo s Facebook stranicom. Koji biste odabrali?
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
                    <Globe className="w-6 h-6 text-purple-600 mr-2" />
                    24/7 Dostupnost
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Vaša web stranica radi za vas non-stop. Dok spavate, vaši potencijalni kupci mogu:
                  </p>
                  <ul className="space-y-2 text-gray-700 ml-4">
                    <li>• Pregledavati vaše proizvode/usluge</li>
                    <li>• Čitati recenzije i testimoniale</li>
                    <li>• Kontaktirati vas putem formi</li>
                    <li>• Rezervirati termine ili kupovati online</li>
                    <li>• Pronaći vaše kontakt informacije</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <TrendingUp className="w-6 h-6 text-purple-600 mr-2" />
                    Povećanje Prodaje i Prihoda
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Tvrtke s web stranicom u prosjeku imaju <strong>40% veće prihode</strong> od onih bez online prisutnosti. 
                    Web stranica omogućuje:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-bold text-green-800 mb-2">Direktna prodaja:</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Online trgovina</li>
                        <li>• Rezervacije usluga</li>
                        <li>• Digitalni proizvodi</li>
                        <li>• Subscription modeli</li>
                      </ul>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-bold text-blue-800 mb-2">Lead generiranje:</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Kontakt forme</li>
                        <li>• Newsletter prijave</li>
                        <li>• Besplatni sadržaj</li>
                        <li>• Konzultacije</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <Shield className="w-6 h-6 text-purple-600 mr-2" />
                    Kontrola nad Vašim Brendom
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Društvene mreže mogu promijeniti algoritme, zatvoriti račune ili ograničiti doseg. 
                    <strong>Web stranica je jedini digitalni prostor koji u potpunosti kontrolirate.</strong>
                  </p>
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-4">
                    <p className="text-yellow-800">
                      <strong>Upozorenje:</strong> Oslanjanje samo na Facebook ili Instagram znači da vaš biznis 
                      ovisi o platformama koje ne kontrolirate i koje se mogu promijeniti preko noći.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  5
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                    <Zap className="w-6 h-6 text-purple-600 mr-2" />
                    Konkurentska Prednost
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Vjerovali ili ne, <strong>još uvijek 28% malih tvrtki nema web stranicu</strong>. 
                    To znači da možete lako nadmašiti skoro trećinu svoje konkurencije jednostavno 
                    postojanjem online!
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Industry Statistics */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Statistike koje Govore Sve</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">97%</div>
                  <p className="text-gray-600 text-sm">kupaca pretražuje online prije kupovine</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">75%</div>
                  <p className="text-gray-600 text-sm">sudi o kredibilitetu na temelju web dizajna</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">88%</div>
                  <p className="text-gray-600 text-sm">neće se vratiti na loše dizajniranu stranicu</p>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl font-bold text-purple-600 mb-2">3 sek</div>
                  <p className="text-gray-600 text-sm">maksimalno vrijeme čekanja učitavanja</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-lg text-gray-700">
                  <strong>Zaključak:</strong> Bez web stranice, gubite ogromnu većinu potencijalnih kupaca 
                  prije nego što vam se uopće obrate.
                </p>
              </div>
            </div>
          </section>

          {/* Cost of Not Having Website */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <AlertTriangle className="w-8 h-8 text-red-500 mr-3" />
              Koliko Vas Košta Nepostojanje Web Stranice?
            </h2>
            
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <p className="text-lg text-red-800 mb-6">
                Izračunajmo koliko novca gubite svaki mjesec bez web stranice:
              </p>
              
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4">Primjer: Lokalni restoran</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-red-700 mb-2"><strong>Mjesečni gubici:</strong></p>
                      <ul className="space-y-1 text-red-600">
                        <li>• 200 propuštenih rezervacija × 50€ = 10.000€</li>
                        <li>• 150 dostava koje su otišle konkurenciji = 3.000€</li>
                        <li>• Izgubljena reputacija i recenzije = neprocjenjivo</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-red-700 mb-2"><strong>Godišnji gubici:</strong></p>
                      <ul className="space-y-1 text-red-600">
                        <li>• Direktni gubici: 156.000€</li>
                        <li>• Troškovi web stranice: 800€</li>
                        <li>• <strong>Neto gubitak: 155.200€</strong></li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-6 border border-red-200">
                  <h4 className="font-bold text-red-900 mb-4">Primjer: Frizerski salon</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-red-700 mb-2"><strong>Mjesečni gubici:</strong></p>
                      <ul className="space-y-1 text-red-600">
                        <li>• 80 propuštenih termina × 30€ = 2.400€</li>
                        <li>• Izgubljeni novi klijenti = 1.500€</li>
                        <li>• Nema online rezervacija = neugoda za klijente</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-red-700 mb-2"><strong>Godišnji gubici:</strong></p>
                      <ul className="space-y-1 text-red-600">
                        <li>• Direktni gubici: 46.800€</li>
                        <li>• Troškovi web stranice: 600€</li>
                        <li>• <strong>Neto gubitak: 46.200€</strong></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What Website Should Include */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Što Mora Sadržavati Moderna Web Stranica u 2025.?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-green-50 rounded-lg p-6">
                  <h4 className="font-bold text-green-800 mb-4 flex items-center">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Osnove (Must-Have)
                  </h4>
                  <ul className="space-y-2 text-green-700">
                    <li>• Responzivni dizajn (mobile-friendly)</li>
                    <li>• Brzo učitavanje (pod 3 sekunde)</li>
                    <li>• Jasne kontakt informacije</li>
                    <li>• O nama stranica</li>
                    <li>• Proizvodi/usluge s cijenama</li>
                    <li>• Testimoniali i recenzije</li>
                    <li>• SSL certifikat (sigurnost)</li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-6">
                  <h4 className="font-bold text-blue-800 mb-4 flex items-center">
                    <Zap className="w-5 h-5 mr-2" />
                    Napredne Funkcije
                  </h4>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Online rezervacije/naručivanje</li>
                    <li>• Live chat podrška</li>
                    <li>• Blog s korisnim sadržajem</li>
                    <li>• Integracija s društvenim mrežama</li>
                    <li>• Newsletter prijave</li>
                    <li>• Google Analytics praćenje</li>
                    <li>• SEO optimizacija</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-purple-50 rounded-lg p-6">
                  <h4 className="font-bold text-purple-800 mb-4 flex items-center">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    E-commerce Funkcije
                  </h4>
                  <ul className="space-y-2 text-purple-700">
                    <li>• Online katalog proizvoda</li>
                    <li>• Košarica za kupovinu</li>
                    <li>• Sigurni sustavi plaćanja</li>
                    <li>• Upravljanje zalihama</li>
                    <li>• Praćenje narudžbi</li>
                    <li>• Korisnički računi</li>
                    <li>• Wishlist funkcionalnost</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 rounded-lg p-6">
                  <h4 className="font-bold text-orange-800 mb-4 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Analitika i Praćenje
                  </h4>
                  <ul className="space-y-2 text-orange-700">
                    <li>• Google Analytics 4</li>
                    <li>• Conversion tracking</li>
                    <li>• Heat maps (ponašanje korisnika)</li>
                    <li>• A/B testiranje</li>
                    <li>• Performance monitoring</li>
                    <li>• ROI mjerenje</li>
                    <li>• Mjesečni izvještaji</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Common Excuses */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Česti Izgovori i Zašto Ne Drže Vodu</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">💬 "Previše je skupo"</h4>
                <p className="text-gray-700 mb-3">
                  <strong>Realnost:</strong> Osnovna profesionalna web stranica košta 450-800€, što je manje od 
                  mjesečnog troška za kavu u uredu. ROI se vraća već u prvom mjesecu.
                </p>
                <div className="bg-green-100 p-3 rounded">
                  <p className="text-green-800 text-sm">
                    <strong>Izračun:</strong> Ako web stranica donese samo 2 nova kupca mjesečno po 100€, 
                    već ste u plusu!
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">💬 "Imam Facebook stranicu, to je dovoljno"</h4>
                <p className="text-gray-700 mb-3">
                  <strong>Realnost:</strong> Facebook doseg organskih objava je pao na samo 5.2%. 
                  Plus, ne kontrolirate platformu - oni mogu promijeniti pravila kad god žele.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">💬 "Moji kupci ne koriste internet"</h4>
                <p className="text-gray-700 mb-3">
                  <strong>Realnost:</strong> 92% Hrvata koristi internet, a 89% pretražuje lokalne tvrtke online. 
                  Vaši kupci SU online - samo vas ne mogu pronaći.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">💬 "Nemam vremena za održavanje"</h4>
                <p className="text-gray-700 mb-3">
                  <strong>Realnost:</strong> Moderna web stranica s CMS-om zahtijeva 30 minuta mjesečno za 
                  ažuriranje. Manje nego što provodite na društvenim mrežama dnevno.
                </p>
              </div>
            </div>
          </section>

          {/* Success Stories */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Priče Uspjeha: Prije i Poslije Web Stranice</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-4">🍕 Pizzeria "Napoli" - Zagreb</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1"><strong>Prije web stranice:</strong></p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• 20 narudžbi dnevno</li>
                      <li>• Samo lokalni kupci</li>
                      <li>• Telefonske narudžbe</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1"><strong>Poslije web stranice:</strong></p>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• 65 narudžbi dnevno (+225%)</li>
                      <li>• Prošireni doseg na cijeli Zagreb</li>
                      <li>• Online naručivanje i plaćanje</li>
                      <li>• Mjesečni prihod: +180%</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-4">💄 Salon ljepote "Bella" - Split</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1"><strong>Prije web stranice:</strong></p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• 15 klijenata tjedno</li>
                      <li>• Samo preporuke</li>
                      <li>• Telefonsko rezerviranje</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1"><strong>Poslije web stranice:</strong></p>
                    <ul className="text-sm text-purple-700 space-y-1">
                      <li>• 45 klijenata tjedno (+200%)</li>
                      <li>• Online rezervacije 24/7</li>
                      <li>• Galerija radova privlači nove klijente</li>
                      <li>• Mjesečni prihod: +150%</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Action Plan */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Vaš Plan Akcije za 2025. Godinu</h2>
            
            <div className="bg-purple-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">1</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Ovaj Tjedan</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Analizirajte konkurenciju</li>
                    <li>• Definirajte ciljeve</li>
                    <li>• Zatražite ponude</li>
                    <li>• Odaberite domenu</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">2</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Sljedeći Mjesec</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Odaberite web agenciju</li>
                    <li>• Pripremite sadržaj</li>
                    <li>• Počnite s razvojem</li>
                    <li>• Planirajte marketing</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">3</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Za 3 Mjeseca</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Lansirajte web stranicu</li>
                    <li>• Pokrenite SEO kampanju</li>
                    <li>• Pratite rezultate</li>
                    <li>• Optimizirajte performanse</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Zaključak: Vrijeme je za Akciju</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                U 2025. godini, <strong>web stranica nije više pitanje "trebam li je" već "kada ću je napraviti"</strong>. 
                Svaki dan bez web stranice je dan izgubljenih prilika, propuštenih kupaca i zaostajanja za konkurencijom.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Zapamtite:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      97% kupaca pretražuje online
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Web stranica radi 24/7 za vas
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      ROI se vraća već u prvom mjesecu
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Konkurentska prednost je ogromna
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Pitanje nije:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2 mt-0.5">✗</span>
                      "Mogu li si priuštiti web stranicu?"
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2 mt-0.5">✓</span>
                      <strong>"Mogu li si priuštiti da je NEMAM?"</strong>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="text-center bg-white rounded-lg p-6">
                <p className="text-xl font-bold text-purple-600 mb-2">
                  Svaki dan čekanja košta vas novac!
                </p>
                <p className="text-gray-600">
                  Počnite danas i do kraja godine bit ćete korak ispred 28% konkurencije koja još uvijek nema web stranicu.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Spremni Pokrenuti Svoju Digitalnu Transformaciju?</h3>
            <p className="text-lg mb-6 opacity-90">
              M Core Solutions pomaže tvrtkama u Hrvatskoj da stvore web stranice koje donose rezultate. 
              Počnimo s vašom već danas!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                Zatražite Besplatnu Konzultaciju
                <Globe className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                Pogledajte Naše Radove
                <TrendingUp className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};

export default WhyWebsiteBlogArticle;