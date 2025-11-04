import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, CheckCircle2, AlertTriangle, Star, Clock } from 'lucide-react';

const BlogArticle: React.FC = () => {
  return (
    <article className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-purple-600 hover:text-purple-700 transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Povratak na početnu
          </Link>
        </nav>

        {/* Article Header */}
        <header className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Kako Odabrati Tvrtku za <span className="text-purple-600">Izradu Web Stranica</span> u Zagrebu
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
              <span>8 min čitanja</span>
            </div>
          </div>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Odabir prave tvrtke za izradu web stranice ključan je za uspjeh vašeg online poslovanja. 
            Evo detaljnog vodiča koji će vam pomoći donijeti najbolju odluku.
          </p>
        </header>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto prose prose-lg">
          
          {/* Introduction */}
          <section className="mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              U današnjem digitalnom svijetu, <strong>kvalitetna web stranica nije luksuz već nužnost</strong> za svako 
              uspješno poslovanje. Zagreb kao glavni grad Hrvatske dom je mnogih tvrtki koje se bave izradom web stranica, 
              što može otežati izbor prave. Ovaj vodič će vam pomoći navigirati kroz proces odabira i pronaći partnera 
              koji će vaše digitalne snove pretvoriti u stvarnost.
            </p>
          </section>

          {/* Key Factors Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
              <CheckCircle2 className="w-8 h-8 text-purple-600 mr-3" />
              Ključni Faktori za Razmotriti
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">1. Portfolio i Iskustvo</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Pregledajte prethodne projekte tvrtke
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Provjerite raznolikost industrija s kojima rade
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Potražite case studies i rezultate
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Testirajte funkcionalnost postojećih stranica
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">2. Tehnološka Ekspertiza</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Moderne tehnologije i frameworks
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Responzivni dizajn za sve uređaje
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    SEO optimizacija i brzina učitavanja
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Sigurnosni standardi i SSL certifikati
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Warning Signs */}
          <section className="mb-12">
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2" />
                Crvene Zastavice - Čega se Kloniti
              </h3>
              <ul className="space-y-3 text-red-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠</span>
                  <strong>Nerazumno niske cijene</strong> - kvaliteta ima svoju cijenu
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠</span>
                  <strong>Nedostatak portfolija</strong> - nema dokaza o prethodnom radu
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠</span>
                  <strong>Loša komunikacija</strong> - spori odgovori ili nejasnoće
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠</span>
                  <strong>Nema jasnog ugovora</strong> - nejasni uvjeti i rokovi
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠</span>
                  <strong>Zastarjele tehnologije</strong> - koriste outdated pristupe
                </li>
              </ul>
            </div>
          </section>

          {/* Process Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Proces Odabira - Korak po Korak</h2>
            
            <div className="space-y-8">
              {[
                {
                  step: "1",
                  title: "Definirajte Svoje Potrebe",
                  content: "Prije kontaktiranja tvrtki, jasno definirajte što trebate: osnovnu web stranicu, e-commerce shop ili složenu web aplikaciju. Odredite budžet i rokove."
                },
                {
                  step: "2", 
                  title: "Istražite Tržište",
                  content: "Napravite listu potencijalnih tvrtki u Zagrebu. Koristite Google pretraživanje, preporuke i profesionalne mreže za pronalaženje kandidata."
                },
                {
                  step: "3",
                  title: "Analizirajte Portfolio",
                  content: "Detaljno pregledajte portfolio svake tvrtke. Obratite pažnju na dizajn, funkcionalnost i korisničko iskustvo njihovih projekata."
                },
                {
                  step: "4",
                  title: "Zatražite Ponude",
                  content: "Kontaktirajte 3-5 tvrtki i zatražite detaljne ponude. Dobra tvrtka će postaviti pitanja o vašim potrebama prije davanja ponude."
                },
                {
                  step: "5",
                  title: "Usporedite i Odlučite",
                  content: "Ne birajte samo na temelju cijene. Usporedite vrijednost, iskustvo, komunikaciju i ukupan dojam o tvrtki."
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold mr-6 flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-700 leading-relaxed">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Questions to Ask */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Ključna Pitanja za Postaviti</h2>
            
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">O Procesu Rada:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Kako izgleda vaš proces razvoja?</li>
                    <li>• Koliko dugo traje projekt?</li>
                    <li>• Kako komunicirate tijekom projekta?</li>
                    <li>• Mogu li vidjeti napredak u realnom vremenu?</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">O Podršci:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Nudite li obuku za korištenje?</li>
                    <li>• Kakva je podrška nakon lansiranja?</li>
                    <li>• Tko će održavati web stranicu?</li>
                    <li>• Što uključuje hosting paket?</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Local Advantages */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Prednosti Rada s Lokalnom Tvrtkom u Zagrebu</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-green-50 rounded-xl">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Osobni Kontakt</h4>
                <p className="text-gray-600">Mogućnost osobnih sastanaka i boljeg razumijevanja vaših potreba</p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🇭🇷</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Lokalno Tržište</h4>
                <p className="text-gray-600">Bolje razumijevanje hrvatskog tržišta i korisničkih navika</p>
              </div>
              
              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Brža Komunikacija</h4>
                <p className="text-gray-600">Ista vremenska zona i jezik za efikasniju suradnju</p>
              </div>
            </div>
          </section>

          {/* Pricing Guide */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Vodič za Cijene u Zagrebu</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h4 className="font-bold text-gray-900 mb-4">Osnovna Web Stranica</h4>
                  <div className="text-2xl font-bold text-purple-600 mb-2">450€ - 800€</div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Do 5 stranica</li>
                    <li>• Responzivni dizajn</li>
                    <li>• Osnovna SEO optimizacija</li>
                    <li>• Kontakt forma</li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-6 shadow-md border-2 border-purple-200">
                  <h4 className="font-bold text-gray-900 mb-4">Napredna Web Stranica</h4>
                  <div className="text-2xl font-bold text-purple-600 mb-2">800€ - 1500€</div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Do 15 stranica</li>
                    <li>• CMS sustav</li>
                    <li>• Napredna SEO optimizacija</li>
                    <li>• Integracije</li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h4 className="font-bold text-gray-900 mb-4">E-commerce Shop</h4>
                  <div className="text-2xl font-bold text-purple-600 mb-2">1200€ - 3000€</div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Online trgovina</li>
                    <li>• Sustav plaćanja</li>
                    <li>• Upravljanje zalihama</li>
                    <li>• Analitika prodaje</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  <strong>Napomena:</strong> Cijene variraju ovisno o složenosti projekta i dodatnim funkcionalnostima.
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Zaključak</h2>
            
            <div className="bg-purple-50 rounded-xl p-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Odabir prave tvrtke za izradu web stranice investicija je u budućnost vašeg poslovanja. 
                <strong> Ne žurite s odlukom</strong> - uložite vrijeme u istraživanje i razgovore s potencijalnim partnerima.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Zapamtite:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Kvaliteta je važnija od cijene
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Komunikacija je ključna
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Portfolio govori više od riječi
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Sljedeći koraci:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">1.</span>
                      Definirajte svoje potrebe i budžet
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">2.</span>
                      Napravite listu potencijalnih tvrtki
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2 mt-0.5">3.</span>
                      Zatražite ponude i usporedite
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Trebate Pomoć s Odabirom?</h3>
            <p className="text-lg mb-6 opacity-90">
              M Core Solutions vam može pomoći u stvaranju savršene web stranice za vaše poslovanje. 
              Kontaktirajte nas za besplatnu konzultaciju!
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
            >
              Zatražite Besplatnu Konzultaciju
              <svg className="w-5 h-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
};

export default BlogArticle;