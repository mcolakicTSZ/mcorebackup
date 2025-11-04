import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Lock, Database, Mail, Phone } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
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
              <Shield className="w-8 h-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Pravila <span className="text-purple-600">Privatnosti</span>
            </h1>
            <p className="text-lg text-gray-600">
              Vaša privatnost je naš prioritet. Evo kako čuvamo i koristimo vaše podatke.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Zadnje ažuriranje: 31. siječnja 2025.
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Eye className="w-6 h-6 text-purple-600 mr-3" />
                1. Uvod
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                M Core Solutions d.o.o. ("mi", "naša tvrtka", "M Core Solutions") posvećena je zaštiti vaše privatnosti. 
                Ova Politika privatnosti objašnjava kako prikupljamo, koristimo, čuvamo i štitimo vaše osobne podatke 
                kada koristite našu web stranicu <strong>mcore-solutions.com</strong> i naše usluge.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Korištenjem naše web stranice pristajete na prikupljanje i korištenje podataka u skladu s ovom politikom.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Database className="w-6 h-6 text-purple-600 mr-3" />
                2. Podaci koje Prikupljamo
              </h2>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">2.1 Osobni podaci</h3>
                <p className="text-gray-700 mb-4">Prikupljamo sljedeće osobne podatke kada nam ih dobrovoljno pružite:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Ime i prezime</strong> - za personalizaciju komunikacije</li>
                  <li>• <strong>Email adresa</strong> - za komunikaciju i odgovaranje na upite</li>
                  <li>• <strong>Broj telefona</strong> - za direktnu komunikaciju (opcionalno)</li>
                  <li>• <strong>Sadržaj poruke</strong> - za razumijevanje vaših potreba i zahtjeva</li>
                  <li>• <strong>Tvrtka/organizacija</strong> - za bolje razumijevanje konteksta (opcionalno)</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">2.2 Tehnički podaci</h3>
                <p className="text-gray-700 mb-4">Automatski prikupljamo određene tehničke podatke:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>IP adresa</strong> - za sigurnost i analitiku</li>
                  <li>• <strong>Tip preglednika</strong> - za optimizaciju korisničkog iskustva</li>
                  <li>• <strong>Operacijski sustav</strong> - za tehničku kompatibilnost</li>
                  <li>• <strong>Stranice koje posjećujete</strong> - za poboljšanje sadržaja</li>
                  <li>• <strong>Vrijeme provedeno na stranici</strong> - za analizu angažmana</li>
                  <li>• <strong>Referrer URL</strong> - za razumijevanje kako ste došli do nas</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">2.3 Kolačići (Cookies)</h3>
                <p className="text-gray-700 mb-4">Koristimo kolačiće za:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Nužni kolačići</strong> - za osnovno funkcioniranje stranice</li>
                  <li>• <strong>Analitički kolačići</strong> - Google Analytics za razumijevanje korištenja</li>
                  <li>• <strong>Funkcionalni kolačići</strong> - za pamćenje vaših postavki</li>
                  <li>• <strong>Marketing kolačići</strong> - za prilagođene sadržaje (samo uz pristanak)</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Kako Koristimo Vaše Podatke</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-purple-50 rounded-lg p-6">
                  <h4 className="font-bold text-purple-800 mb-3">Primarna svrha:</h4>
                  <ul className="space-y-2 text-purple-700 text-sm">
                    <li>• Odgovaranje na vaše upite</li>
                    <li>• Pružanje traženih usluga</li>
                    <li>• Komunikacija o projektima</li>
                    <li>• Tehnička podrška</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 rounded-lg p-6">
                  <h4 className="font-bold text-orange-800 mb-3">Sekundarna svrha:</h4>
                  <ul className="space-y-2 text-orange-700 text-sm">
                    <li>• Poboljšanje naših usluga</li>
                    <li>• Analiza korištenja web stranice</li>
                    <li>• Marketing komunikacija (uz pristanak)</li>
                    <li>• Sigurnost i prevencija prijevara</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Lock className="w-6 h-6 text-purple-600 mr-3" />
                4. Zaštita Podataka
              </h2>
              
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mb-6">
                <h3 className="text-xl font-bold text-red-800 mb-3">Sigurnosne mjere</h3>
                <ul className="space-y-2 text-red-700">
                  <li>• <strong>SSL enkripcija</strong> - svi podaci se prenose sigurno</li>
                  <li>• <strong>Sigurni serveri</strong> - podaci se čuvaju na zaštićenim serverima</li>
                  <li>• <strong>Ograničen pristup</strong> - samo ovlašteno osoblje ima pristup</li>
                  <li>• <strong>Redovite sigurnosne provjere</strong> - kontinuirano praćenje sigurnosti</li>
                  <li>• <strong>Backup sustavi</strong> - redovito sigurnosno kopiranje</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Dijeljenje Podataka s Trećim Stranama</h2>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <p className="text-yellow-800 mb-4">
                  <strong>Ne prodajemo, ne iznajmljujemo niti ne dijelimo vaše osobne podatke s trećim stranama</strong> 
                  osim u sljedećim slučajevima:
                </p>
                <ul className="space-y-2 text-yellow-700">
                  <li>• <strong>Pružatelji usluga</strong> - Google Analytics, hosting partneri (samo potrebni podaci)</li>
                  <li>• <strong>Pravni zahtjevi</strong> - ako to zahtijeva zakon ili sudski nalog</li>
                  <li>• <strong>Zaštita prava</strong> - za zaštitu naših prava, imovine ili sigurnosti</li>
                  <li>• <strong>Vaš pristanak</strong> - ako eksplicitno pristanete na dijeljenje</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Vaša Prava (GDPR)</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-bold text-blue-800 mb-2">Pravo pristupa</h4>
                    <p className="text-blue-700 text-sm">Možete zatražiti kopiju svih podataka koje imamo o vama</p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-bold text-green-800 mb-2">Pravo ispravka</h4>
                    <p className="text-green-700 text-sm">Možete zatražiti ispravak netočnih podataka</p>
                  </div>
                  
                  <div className="bg-red-50 rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2">Pravo brisanja</h4>
                    <p className="text-red-700 text-sm">Možete zatražiti brisanje svojih podataka</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-purple-50 rounded-lg p-4">
                    <h4 className="font-bold text-purple-800 mb-2">Pravo ograničavanja</h4>
                    <p className="text-purple-700 text-sm">Možete ograničiti obradu svojih podataka</p>
                  </div>
                  
                  <div className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-bold text-orange-800 mb-2">Pravo prenosivosti</h4>
                    <p className="text-orange-700 text-sm">Možete zatražiti prijenos podataka drugom pružatelju</p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-bold text-gray-800 mb-2">Pravo prigovora</h4>
                    <p className="text-gray-700 text-sm">Možete se usprotiviti obradi svojih podataka</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Zadržavanje Podataka</h2>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li>• <strong>Kontakt podaci</strong> - čuvaju se 3 godine od zadnje komunikacije</li>
                  <li>• <strong>Projektni podaci</strong> - čuvaju se 5 godina radi pravnih obveza</li>
                  <li>• <strong>Analitički podaci</strong> - anonimni podaci se čuvaju 26 mjeseci (Google Analytics)</li>
                  <li>• <strong>Marketing podaci</strong> - brišu se odmah nakon odjave</li>
                  <li>• <strong>Sigurnosni logovi</strong> - čuvaju se 12 mjeseci</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Mail className="w-6 h-6 text-purple-600 mr-3" />
                8. Kontakt
              </h2>
              
              <div className="bg-purple-50 rounded-xl p-6">
                <p className="text-purple-800 mb-4">
                  Za sva pitanja o ovoj Politici privatnosti ili vašim podacima, kontaktirajte nas:
                </p>
                <div className="space-y-2 text-purple-700">
                  <p><strong>M Core Solutions d.o.o.</strong></p>
                  <p className="flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    <a href="mailto:privacy@mcore-solutions.com" className="hover:underline">
                      privacy@mcore-solutions.com
                    </a>
                  </p>
                  <p className="flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    <a href="tel:+385955828788" className="hover:underline">
                      +385 95 582 8788
                    </a>
                  </p>
                  <p>Zagreb, Hrvatska</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Promjene Politike</h2>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <p className="text-blue-800 mb-4">
                  Zadržavamo pravo mijenjanja ove Politike privatnosti. O svim značajnim promjenama 
                  obavijestit ćemo vas putem:
                </p>
                <ul className="space-y-2 text-blue-700">
                  <li>• Email obavijesti (ako imate aktivnu komunikaciju s nama)</li>
                  <li>• Obavijesti na web stranici</li>
                  <li>• Ažuriranje datuma "Zadnje ažuriranje" na vrhu ove stranice</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;