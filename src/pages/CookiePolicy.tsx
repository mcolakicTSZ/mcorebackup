import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Cookie, Settings, BarChart3, Target, Shield } from 'lucide-react';

const CookiePolicy: React.FC = () => {
  return (
    <section className="py-20 bg-white">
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

        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Cookie className="w-8 h-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Politika <span className="text-purple-600">Kolačića</span>
            </h1>
            <p className="text-lg text-gray-600">
              Saznajte kako koristimo kolačiće za poboljšanje vašeg iskustva na našoj web stranici.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Zadnje ažuriranje: 31. siječnja 2025.
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Cookie className="w-6 h-6 text-purple-600 mr-3" />
                1. Što su Kolačići?
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
                <p className="text-blue-800 leading-relaxed mb-4">
                  Kolačići (cookies) su male tekstualne datoteke koje se pohranjuju na vašem uređaju 
                  (računalo, tablet, mobitel) kada posjećujete web stranicu. Oni omogućavaju web stranici 
                  da "zapamti" vaše akcije i postavke kroz određeno vrijeme.
                </p>
                <p className="text-blue-700">
                  Kolačići ne mogu oštetiti vaš uređaj ili datoteke, ali pomažu nam pružiti vam 
                  bolje i personalizirano iskustvo korištenja.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Vrste Kolačića koje Koristimo</h2>
              
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    2.1 Nužni Kolačići (Uvijek Aktivni)
                  </h3>
                  <p className="text-green-700 mb-4">
                    Ovi kolačići su neophodni za osnovno funkcioniranje web stranice i ne mogu se onemogućiti.
                  </p>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-2">Što rade:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Omogućavaju navigaciju kroz stranicu</li>
                      <li>• Pamte vaše postavke tijekom sesije</li>
                      <li>• Osiguravaju sigurnost i sprječavaju prijevare</li>
                      <li>• Omogućavaju korištenje kontakt formi</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    2.2 Analitički Kolačići
                  </h3>
                  <p className="text-blue-700 mb-4">
                    Pomažu nam razumjeti kako korisnici koriste našu web stranicu.
                  </p>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-2">Google Analytics kolačići:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• <strong>_ga</strong> - identificira jedinstvene korisnike (2 godine)</li>
                      <li>• <strong>_ga_*</strong> - čuva stanje sesije (2 godine)</li>
                      <li>• <strong>_gid</strong> - razlikuje korisnike (24 sata)</li>
                      <li>• <strong>_gat</strong> - ograničava brzinu zahtjeva (1 minuta)</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    2.3 Funkcionalni Kolačići
                  </h3>
                  <p className="text-purple-700 mb-4">
                    Omogućavaju poboljšano funkcioniranje i personalizaciju.
                  </p>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-2">Što pamte:</h4>
                    <ul className="space-y-1 text-gray-700 text-sm">
                      <li>• Vaš izbor jezika</li>
                      <li>• Postavke prikaza</li>
                      <li>• Prethodno unesene informacije u forme</li>
                      <li>• Vaše preferencije kolačića</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    2.4 Marketing Kolačići (Opcionalni)
                  </h3>
                  <p className="text-orange-700 mb-4">
                    Koriste se za praćenje korisnika kroz web stranice radi prikazivanja relevantnih oglasa.
                  </p>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-2">Napomena:</h4>
                    <p className="text-gray-700 text-sm">
                      Trenutno ne koristimo marketing kolačiće, ali zadržavamo pravo njihovog korištenja 
                      u budućnosti uz vaš eksplicitni pristanak.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Kako Upravljati Kolačićima</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3">Kroz naše postavke:</h4>
                  <p className="text-gray-700 text-sm mb-4">
                    Možete upravljati kolačićima kroz naš banner za pristanak koji se pojavljuje 
                    pri prvom posjetu stranice.
                  </p>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors">
                    Upravljaj Kolačićima
                  </button>
                </div>
                
                <div className="bg-yellow-50 rounded-lg p-6">
                  <h4 className="font-bold text-yellow-800 mb-3">Kroz preglednik:</h4>
                  <ul className="space-y-2 text-yellow-700 text-sm">
                    <li>• <strong>Chrome:</strong> Postavke → Privatnost i sigurnost → Kolačići</li>
                    <li>• <strong>Firefox:</strong> Postavke → Privatnost i sigurnost</li>
                    <li>• <strong>Safari:</strong> Postavke → Privatnost</li>
                    <li>• <strong>Edge:</strong> Postavke → Kolačići i dozvole stranica</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Kolačići Trećih Strana</h2>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-red-800 mb-4">Google Analytics</h3>
                <p className="text-red-700 mb-4">
                  Koristimo Google Analytics za analizu prometa na web stranici. Google može koristiti 
                  prikupljene podatke za kontekstualizaciju i personalizaciju oglasa vlastite oglasne mreže.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Kako onemogućiti Google Analytics:</h4>
                  <ul className="space-y-1 text-gray-700 text-sm">
                    <li>• Instalirajte <a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a></li>
                    <li>• Koristite naše postavke kolačića</li>
                    <li>• Onemogućite kolačiće u vašem pregledniku</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Utjecaj Onemogućavanja Kolačića</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-red-50 rounded-lg p-6">
                  <h4 className="font-bold text-red-800 mb-3">Ako onemogućite sve kolačiće:</h4>
                  <ul className="space-y-2 text-red-700 text-sm">
                    <li>• Neki dijelovi stranice možda neće raditi</li>
                    <li>• Nećete moći koristiti kontakt forme</li>
                    <li>• Postavke se neće pamtiti</li>
                    <li>• Iskustvo korištenja bit će ograničeno</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 rounded-lg p-6">
                  <h4 className="font-bold text-green-800 mb-3">Ako onemogućite samo analitičke:</h4>
                  <ul className="space-y-2 text-green-700 text-sm">
                    <li>• Stranica će normalno funkcionirati</li>
                    <li>• Nećemo moći poboljšavati korisničko iskustvo</li>
                    <li>• Neće utjecati na osnovne funkcionalnosti</li>
                    <li>• Vaša privatnost bit će dodatno zaštićena</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Ažuriranja Politike</h2>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <p className="text-blue-800 mb-4">
                  Ova Politika kolačića može se povremeno ažurirati kako bismo odrazili promjene 
                  u našoj praksi korištenja kolačića ili iz drugih operativnih, pravnih ili 
                  regulatornih razloga.
                </p>
                <p className="text-blue-700">
                  Preporučujemo da povremeno pregledate ovu stranicu kako biste bili informirani 
                  o našoj upotrebi kolačića.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Kontakt</h2>
              
              <div className="bg-purple-50 rounded-xl p-6">
                <p className="text-purple-800 mb-4">
                  Ako imate pitanja o našoj upotrebi kolačića, kontaktirajte nas:
                </p>
                <div className="space-y-2 text-purple-700">
                  <p><strong>M Core Solutions d.o.o.</strong></p>
                  <p>Email: <a href="mailto:privacy@mcore-solutions.com" className="hover:underline">privacy@mcore-solutions.com</a></p>
                  <p>Telefon: <a href="tel:+385955828788" className="hover:underline">+385 95 582 8788</a></p>
                  <p>Zagreb, Hrvatska</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CookiePolicy;