import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useForm } from '@formspree/react';
import MemoryGame from './MemoryGame';

const Contact: React.FC = () => {
  const [state, handleSubmit] = useForm("mwpoggjy");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    position: '',
    socialMedia: '',
    subject: '',
    message: ''
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (state.succeeded) {
    return (
      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center mb-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 transform scale-100 transition-transform duration-500 hover:scale-110">
                <svg 
                  className="w-10 h-10 text-green-500" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2.5" 
                    d="M5 13l4 4L19 7"
                    className="animate-[dash_1s_ease-in-out_forwards]"
                    style={{
                      strokeDasharray: 40,
                      strokeDashoffset: 40,
                    }}
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hvala na vašoj poruci!</h2>
              <p className="text-gray-600 mb-8">
                Uspješno smo zaprimili vašu poruku. Javit ćemo vam se u najkraćem mogućem roku.
              </p>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Dok Čekate Naš Odgovor...
              </h3>
              <p className="text-gray-600 mb-8">
                Zabavite se igrajući našu Memory igru! Pronađite parove ikona koje predstavljaju 
                naše usluge i testirajte svoje pamćenje.
              </p>
            </div>

            <MemoryGame />

            <div className="text-center mt-8">
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
              >
                Pošalji novu poruku
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }
  
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Kontaktirajte <span className="text-purple-600">Nas</span>
          </h2>
          <div className="w-20 h-1 bg-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-gray-600">
            Imate projekt na umu ili želite saznati više o našim uslugama? Javite nam se danas i razgovarajmo o tome kako možemo pomoći vašem poslovanju uspjeti online.
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Vaše Ime <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="Ivan Horvat"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Vaš Email <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="ivan@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                    Naziv Tvrtke
                  </label>
                  <input 
                    type="text" 
                    id="company" 
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="Vaša tvrtka d.o.o."
                  />
                </div>
                
                <div>
                  <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
                    Pozicija u Tvrtci
                  </label>
                  <input 
                    type="text" 
                    id="position" 
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                    placeholder="Direktor, Marketing Manager..."
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="socialMedia" className="block text-sm font-medium text-gray-700 mb-1">
                  Društvene Mreže
                  <span className="text-gray-500 text-xs ml-1">(Instagram, Facebook, LinkedIn...)</span>
                </label>
                <input 
                  type="text" 
                  id="socialMedia" 
                  name="socialMedia"
                  value={formData.socialMedia}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                  placeholder="@vaša_tvrtka, facebook.com/vaša-tvrtka..."
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Predmet <span className="text-red-500">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Odaberite predmet</option>
                  <option value="website-development">Izrada Web Stranice</option>
                  <option value="e-commerce">E-commerce Razvoj</option>
                  <option value="web-application">Web Aplikacija</option>
                  <option value="maintenance">Održavanje Web Stranice</option>
                  <option value="seo-optimization">SEO Optimizacija</option>
                  <option value="consultation">Konzultacije</option>
                  <option value="other">Ostalo</option>
                </select>
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Vaša Poruka <span className="text-red-500">*</span>
                </label>
                <textarea 
                  id="message" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                  placeholder="Opišite nam svoj projekt, ciljeve i što očekujete od naše suradnje..."
                ></textarea>
              </div>

              {state.errors && (
                <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg">
                  Došlo je do greške prilikom slanja poruke. Molimo pokušajte ponovno.
                </div>
              )}
              
              <button 
                type="submit"
                disabled={state.submitting}
                className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center w-full bg-purple-600 text-white hover:bg-purple-700 transform hover:-translate-y-1 hover:shadow-lg"
              >
                {state.submitting ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Šaljem...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Send className="w-5 h-5 mr-2" />
                    Pošalji Poruku
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;