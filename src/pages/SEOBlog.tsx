import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Search, TrendingUp, Target, Users, BarChart3, Clock, CheckCircle2, Lightbulb, AlertCircle } from 'lucide-react';

const SEOBlogArticle: React.FC = () => {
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
            Što je <span className="text-purple-600">SEO</span> i kako vam pomaže privući više kupaca?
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
              <span>10 min čitanja</span>
            </div>
          </div>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            SEO (Search Engine Optimization) je ključ uspjeha u digitalnom svijetu. Saznajte kako pravilna 
            SEO strategija može transformirati vašu web stranicu u moćan alat za privlačenje novih kupaca.
          </p>
        </header>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto prose prose-lg">
          
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Zamislite da imate najljepšu trgovinu na svijetu, ali je smještena u zabačenoj uličici gdje je nitko ne može pronaći. 
              Upravo tako funkcionira vaša web stranica bez SEO optimizacije. <strong>SEO je most koji povezuje vašu web stranicu 
              s potencijalnim kupcima</strong> koji aktivno traže vaše proizvode ili usluge na internetu.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-blue-800 mb-3 flex items-center">
                <Lightbulb className="w-6 h-6 mr-2" />
                Zašto je SEO toliko važan?
              </h3>
              <p className="text-blue-700">
                <strong>93% svih online iskustava počinje pretraživanjem</strong>, a 75% korisnika nikad ne prođe prvu stranicu 
                rezultata pretraživanja. Bez SEO-a, vaša web stranica je praktički nevidljiva potencijalnim kupcima.
              </p>
            </div>
          </section>

          {/* What is SEO */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Search className="w-8 h-8 text-purple-600 mr-3" />
              Što je SEO?
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <strong>SEO (Search Engine Optimization)</strong> je skup tehnika i strategija koje se koriste za poboljšanje 
              vidljivosti web stranice u rezultatima pretraživanja na tražilicama poput Googlea, Binga i Yahoo-a.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">On-Page SEO</h4>
                <p className="text-gray-600 text-sm">Optimizacija sadržaja i strukture vaše web stranice</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Off-Page SEO</h4>
                <p className="text-gray-600 text-sm">Izgradnja autoriteta kroz vanjske linkove i signale</p>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Tehnički SEO</h4>
                <p className="text-gray-600 text-sm">Optimizacija brzine, strukture i tehničkih aspekata</p>
              </div>
            </div>
          </section>

          {/* How SEO Attracts Customers */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <Users className="w-8 h-8 text-purple-600 mr-3" />
              Kako SEO privlači više kupaca?
            </h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Povećava Vidljivost</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    SEO optimizacija pomaže vašoj web stranici da se pojavi na vrhu rezultata pretraživanja kada 
                    potencijalni kupci traže proizvode ili usluge koje nudite.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">
                      <strong>Primjer:</strong> Ako ste frizerski salon u Zagrebu, SEO će pomoći da se vaša stranica 
                      pojavi kada netko pretražuje "frizerski salon Zagreb\" ili \"šišanje Zagreb".
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Privlači Kvalitetne Posjetitelje</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    SEO ne donosi bilo kakve posjetitelje - donosi one koji aktivno traže ono što nudite. 
                    To znači veću vjerojatnost konverzije u kupce.
                  </p>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-sm text-green-700">
                      <strong>Statistika:</strong> Organski promet iz pretraživanja ima 8x veću stopu konverzije 
                      od društvenih mreža i plaćenih oglasa.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Gradi Povjerenje i Kredibilitet</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Korisnici više vjeruju web stranicama koje se pojavljuju na vrhu organskih rezultata pretraživanja. 
                    Visoka pozicija signalizira autoritet i kvalitetu.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Dugoročni Rezultati</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Za razliku od plaćenih oglasa koji prestaju raditi čim prestanete plaćati, SEO rezultati su 
                    dugoročni i kontinuirano donose nove kupce.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SEO Benefits */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Konkretne Prednosti SEO-a za Vaše Poslovanje</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Povećanje Prometa</h4>
                    <p className="text-gray-600">Više posjetitelja znači više potencijalnih kupaca i veće prihode.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Bolja Konverzija</h4>
                    <p className="text-gray-600">Kvalitetniji promet rezultira višim stopama pretvaranja posjetitelja u kupce.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Smanjeni Troškovi Marketinga</h4>
                    <p className="text-gray-600">Organski promet je besplatan i smanjuje ovisnost o plaćenim oglasima.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Lokalna Vidljivost</h4>
                    <p className="text-gray-600">Posebno važno za lokalne tvrtke - pojavljivanje u "near me" pretraživanjima.</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Konkurentska Prednost</h4>
                    <p className="text-gray-600">Biti ispred konkurencije u rezultatima pretraživanja donosi značajnu prednost.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Bolje Korisničko Iskustvo</h4>
                    <p className="text-gray-600">SEO optimizacija poboljšava brzinu i funkcionalnost web stranice.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Mjerljivi Rezultati</h4>
                    <p className="text-gray-600">Možete pratiti napredak i ROI kroz detaljne analitike.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">24/7 Marketing</h4>
                    <p className="text-gray-600">Vaša web stranica radi za vas non-stop, privlačeći kupce i dok spavate.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SEO Statistics */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Impresivne SEO Statistike</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">68%</div>
                  <p className="text-gray-600 text-sm">svih online iskustava počinje pretraživanjem</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">53%</div>
                  <p className="text-gray-600 text-sm">web stranica dobiva promet iz organskog pretraživanja</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">0.78%</div>
                  <p className="text-gray-600 text-sm">korisnika klikne na rezultate s druge stranice</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">14.6%</div>
                  <p className="text-gray-600 text-sm">je prosječna stopa konverzije SEO leadova</p>
                </div>
              </div>
            </div>
          </section>

          {/* Common SEO Mistakes */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <AlertCircle className="w-8 h-8 text-red-500 mr-3" />
              Česte SEO Greške koje Koštaju Kupaca
            </h2>
            
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-red-800 mb-3">Tehnički Problemi:</h4>
                  <ul className="space-y-2 text-red-700">
                    <li>• Spora web stranica (preko 3 sekunde)</li>
                    <li>• Neresponzivni dizajn za mobitele</li>
                    <li>• Nedostaju meta opisi i naslovi</li>
                    <li>• Pokvareni linkovi (404 greške)</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-red-800 mb-3">Sadržaj i Strategija:</h4>
                  <ul className="space-y-2 text-red-700">
                    <li>• Nedostatak kvalitetnog sadržaja</li>
                    <li>• Preoptimizacija ključnih riječi</li>
                    <li>• Ignoriranje lokalnog SEO-a</li>
                    <li>• Nedosljednost u objavljivanju</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* SEO Process */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Kako Početi s SEO Optimizacijom?</h2>
            
            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "SEO Audit",
                  description: "Analiza trenutnog stanja vaše web stranice i identificiranje problema koji sprječavaju bolje rangiranje."
                },
                {
                  step: "2",
                  title: "Istraživanje Ključnih Riječi",
                  description: "Pronalaženje riječi i fraza koje vaši potencijalni kupci koriste za pretraživanje vaših proizvoda/usluga."
                },
                {
                  step: "3",
                  title: "On-Page Optimizacija",
                  description: "Optimizacija sadržaja, meta tagova, naslova i strukture stranice za bolje rangiranje."
                },
                {
                  step: "4",
                  title: "Tehnička Optimizacija",
                  description: "Poboljšanje brzine učitavanja, mobilne prilagodbe i tehničkih aspekata web stranice."
                },
                {
                  step: "5",
                  title: "Stvaranje Sadržaja",
                  description: "Redovito objavljivanje kvalitetnog, korisnog sadržaja koji privlači i zadržava posjetitelje."
                },
                {
                  step: "6",
                  title: "Link Building",
                  description: "Izgradnja autoriteta kroz kvalitetne vanjske linkove i lokalne citacije."
                },
                {
                  step: "7",
                  title: "Praćenje i Analiza",
                  description: "Kontinuirano praćenje rezultata i prilagođavanje strategije na temelju podataka."
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Local SEO */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Lokalni SEO - Ključ za Lokalne Tvrtke</h2>
            
            <div className="bg-blue-50 rounded-xl p-8">
              <p className="text-lg text-blue-800 mb-6">
                <strong>46% svih Google pretraživanja traži lokalne informacije.</strong> Ako imate fizičku lokaciju 
                ili služite određeno geografsko područje, lokalni SEO je ključan za vaš uspjeh.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-blue-900 mb-3">Lokalni SEO uključuje:</h4>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Google My Business optimizaciju</li>
                    <li>• Lokalne citacije i direktorije</li>
                    <li>• Recenzije i ocjene kupaca</li>
                    <li>• Lokalizirani sadržaj</li>
                    <li>• "Near me" optimizaciju</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-blue-900 mb-3">Rezultati lokalnog SEO-a:</h4>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Pojavljivanje u Google Maps</li>
                    <li>• Više poziva i upita</li>
                    <li>• Povećanje fizičkih posjeta</li>
                    <li>• Bolja online reputacija</li>
                    <li>• Prednost nad konkurencijom</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ROI Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Povrat Investicije (ROI) u SEO</h2>
            
            <div className="bg-green-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">5.3x</div>
                  <p className="text-green-700 font-medium">Prosječni ROI SEO-a u prvoj godini</p>
                </div>
                
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">61%</div>
                  <p className="text-green-700 font-medium">marketera kaže da je SEO njihov glavni prioritet</p>
                </div>
                
                <div>
                  <div className="text-4xl font-bold text-green-600 mb-2">40%</div>
                  <p className="text-green-700 font-medium">povećanje prihoda kroz SEO optimizaciju</p>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-lg text-green-800">
                  <strong>SEO je jedna od najisplativijih digitalnih marketing strategija</strong> s dugoročnim rezultatima 
                  koji se povećavaju s vremenom.
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Zaključak</h2>
            
            <div className="bg-purple-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                SEO nije samo tehnička optimizacija - to je <strong>investicija u budućnost vašeg poslovanja</strong>. 
                Pravilno implementiran SEO može transformirati vašu web stranicu u najmoćniji alat za privlačenje novih kupaca.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Ključne točke:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      SEO donosi kvalitetne, zainteresirane posjetitelje
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      Rezultati su dugoročni i kontinuirano rastu
                    </li>
                    <li className="flex items-start">
                      <Target className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                      ROI je značajno veći od drugih marketing kanala
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Sljedeći koraci:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">1.</span>
                      Napravite SEO audit vaše web stranice
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">2.</span>
                      Definirajte SEO ciljeve i strategiju
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">3.</span>
                      Počnite s osnovnim optimizacijama
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Spremni za SEO Transformaciju?</h3>
            <p className="text-lg mb-6 opacity-90">
              M Core Solutions može pomoći vašoj web stranici da postigne vrhunske SEO rezultate. 
              Kontaktirajte nas za besplatnu SEO analizu!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                Zatražite Besplatnu SEO Analizu
                <BarChart3 className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/seo"
                className="inline-flex items-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all duration-300"
              >
                Saznajte Više o SEO Uslugama
                <Search className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};

export default SEOBlogArticle;