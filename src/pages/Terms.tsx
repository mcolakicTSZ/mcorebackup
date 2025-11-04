import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, AlertTriangle, CheckCircle2, Scale, Shield } from 'lucide-react';

const Terms: React.FC = () => {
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
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Uvjeti <span className="text-purple-600">Korištenja</span>
            </h1>
            <p className="text-lg text-gray-600">
              Molimo pročitajte ove uvjete pažljivo prije korištenja naših usluga.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Zadnje ažuriranje: 31. siječnja 2025.
            </p>
          </header>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Scale className="w-6 h-6 text-purple-600 mr-3" />
                1. Prihvaćanje Uvjeta
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
                <p className="text-blue-800 leading-relaxed">
                  Pristupanjem i korištenjem web stranice <strong>mcore-solutions.com</strong> ("Stranica") 
                  i usluga tvrtke M Core Solutions d.o.o. ("Tvrtka", "mi", "naš"), pristajete biti vezani 
                  ovim Uvjetima korištenja ("Uvjeti"). Ako se ne slažete s bilo kojim dijelom ovih uvjeta, 
                  molimo ne koristite našu Stranicu ili usluge.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Opis Usluga</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">Naše usluge uključuju:</h3>
                  <ul className="space-y-2 text-green-700">
                    <li>• Izrada web stranica</li>
                    <li>• E-commerce rješenja</li>
                    <li>• Web aplikacije</li>
                    <li>• SEO optimizacija</li>
                    <li>• Održavanje web stranica</li>
                    <li>• Hosting usluge</li>
                    <li>• Tehnička podrška</li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-purple-800 mb-4">Dodatne usluge:</h3>
                  <ul className="space-y-2 text-purple-700">
                    <li>• Konzultacije</li>
                    <li>• Obuka korisnika</li>
                    <li>• Sigurnosne provjere</li>
                    <li>• Performance optimizacija</li>
                    <li>• Backup usluge</li>
                    <li>• Domain registracija</li>
                    <li>• Email hosting</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Korisničke Obveze</h2>
              
              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Zabranjeno je:
                  </h3>
                  <ul className="space-y-2 text-yellow-700">
                    <li>• Korištenje Stranice za nezakonite aktivnosti</li>
                    <li>• Pokušaj neovlaštenog pristupa našim sustavima</li>
                    <li>• Slanje spam poruka ili malicioznog sadržaja</li>
                    <li>• Kršenje autorskih prava ili intelektualnog vlasništva</li>
                    <li>• Ometanje rada Stranice ili servera</li>
                    <li>• Lažno predstavljanje identiteta</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Obvezujete se:
                  </h3>
                  <ul className="space-y-2 text-green-700">
                    <li>• Pružiti točne i ažurne informacije</li>
                    <li>• Poštovati sve primjenjive zakone</li>
                    <li>• Ne narušavati sigurnost naših sustava</li>
                    <li>• Odgovorno koristiti naše usluge</li>
                    <li>• Obavijestiti nas o sigurnosnim problemima</li>
                    <li>• Poštovati prava drugih korisnika</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Intelektualno Vlasništvo</h2>
              
              <div className="bg-purple-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-purple-800 mb-4">4.1 Naše autorske prava</h3>
                <p className="text-purple-700 mb-4">
                  Sav sadržaj na ovoj Stranici, uključujući ali ne ograničavajući se na tekst, grafike, 
                  logotipe, ikone, slike, audio klipove, digitalne preuzimanja, kompilacije podataka i 
                  softver, vlasništvo je M Core Solutions ili naših dobavljača sadržaja.
                </p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">4.2 Vaši sadržaji</h3>
                <p className="text-blue-700 mb-4">
                  Zadržavate sva prava na sadržaje koje nam pružite. Međutim, davanjem sadržaja, 
                  dajete nam neekskluzivnu licencu za korištenje, modificiranje i prikazivanje 
                  tih sadržaja u svrhu pružanja naših usluga.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Plaćanja i Refundiranje</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-3">Uvjeti plaćanja:</h4>
                  <ul className="space-y-2 text-gray-700 text-sm">
                    <li>• Plaćanje unaprijed za sve projekte</li>
                    <li>• Mogućnost plaćanja u ratama (dogovor)</li>
                    <li>• Prihvaćamo bankovne transfere i kartice</li>
                    <li>• Sve cijene su u eurima (EUR)</li>
                    <li>• PDV je uključen u cijene</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 rounded-lg p-6">
                  <h4 className="font-bold text-orange-800 mb-3">Politika refundiranja:</h4>
                  <ul className="space-y-2 text-orange-700 text-sm">
                    <li>• 14 dana za povrat novca (prije početka rada)</li>
                    <li>• Djelomični povrat za nedovršene projekte</li>
                    <li>• Nema povrata za dovršene projekte</li>
                    <li>• Hosting i domene se ne refundiraju</li>
                    <li>• Povrat u roku od 30 radnih dana</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Shield className="w-6 h-6 text-purple-600 mr-3" />
                6. Ograničenje Odgovornosti
              </h2>
              
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
                <p className="text-red-800 mb-4">
                  <strong>VAŽNO:</strong> M Core Solutions neće biti odgovorna za:
                </p>
                <ul className="space-y-2 text-red-700">
                  <li>• Indirektne, slučajne ili posljedične štete</li>
                  <li>• Gubitak podataka ili profita</li>
                  <li>• Prekide u radu zbog vanjskih faktora</li>
                  <li>• Štete uzrokovane trećim stranama</li>
                  <li>• Probleme s internetskim vezama</li>
                  <li>• Nekompatibilnost s određenim sustavima</li>
                </ul>
                <p className="text-red-800 mt-4">
                  Naša ukupna odgovornost ograničena je na iznos koji ste platili za naše usluge.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Prekid Usluga</h2>
              
              <div className="bg-yellow-50 rounded-xl p-6">
                <p className="text-yellow-800 mb-4">
                  Zadržavamo pravo prekida ili ograničavanja pristupa našim uslugama u sljedećim slučajevima:
                </p>
                <ul className="space-y-2 text-yellow-700">
                  <li>• Kršenje ovih Uvjeta korištenja</li>
                  <li>• Neplaćanje usluga</li>
                  <li>• Sumnja na nezakonite aktivnosti</li>
                  <li>• Tehnički problemi ili održavanje</li>
                  <li>• Zahtjevi nadležnih tijela</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Primjenjivo Pravo</h2>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <p className="text-blue-800 mb-4">
                  Ovi Uvjeti korištenja regulirani su i tumače se u skladu sa zakonima Republike Hrvatske. 
                  Svi sporovi rješavaju se pred nadležnim sudovima u Zagrebu, Hrvatska.
                </p>
                <p className="text-blue-700">
                  Ako je bilo koja odredba ovih Uvjeta nevažeća ili neprovediva, ostale odredbe 
                  ostaju na snazi.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Promjene Uvjeta</h2>
              
              <div className="bg-green-50 rounded-xl p-6">
                <p className="text-green-800 mb-4">
                  Zadržavamo pravo mijenjanja ovih Uvjeta korištenja u bilo kojem trenutku. 
                  O značajnim promjenama obavijestit ćemo vas:
                </p>
                <ul className="space-y-2 text-green-700">
                  <li>• Email obavijesti postojećim klijentima</li>
                  <li>• Obavijesti na web stranici</li>
                  <li>• Ažuriranje datuma na vrhu ove stranice</li>
                </ul>
                <p className="text-green-800 mt-4">
                  Nastavak korištenja naših usluga nakon promjena znači prihvaćanje novih uvjeta.
                </p>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Kontakt Informacije</h2>
              
              <div className="bg-purple-50 rounded-xl p-6">
                <p className="text-purple-800 mb-4">
                  Za pitanja o ovim Uvjetima korištenja, kontaktirajte nas:
                </p>
                <div className="space-y-2 text-purple-700">
                  <p><strong>M Core Solutions d.o.o.</strong></p>
                  <p>Email: <a href="mailto:legal@mcore-solutions.com" className="hover:underline">legal@mcore-solutions.com</a></p>
                  <p>Telefon: <a href="tel:+385955828788" className="hover:underline">+385 95 582 8788</a></p>
                  <p>Adresa: Zagreb, Hrvatska</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Terms;