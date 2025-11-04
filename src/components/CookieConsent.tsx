import React, { useState, useEffect } from 'react';
import { Cookie, Settings, X, Check } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Always true, cannot be disabled
    analytics: false,
    functional: false,
    marketing: false
  });

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Load saved preferences
      try {
        const savedPreferences = JSON.parse(consent);
        setPreferences(savedPreferences);
      } catch (error) {
        console.error('Error parsing cookie preferences:', error);
      }
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      functional: true,
      marketing: true
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    setShowBanner(false);
    setShowSettings(false);
    
    // Initialize analytics if accepted
    if (allAccepted.analytics) {
      initializeAnalytics();
    }
  };

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      functional: false,
      marketing: false
    };
    setPreferences(onlyNecessary);
    localStorage.setItem('cookieConsent', JSON.stringify(onlyNecessary));
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    setShowBanner(false);
    setShowSettings(false);
    
    // Initialize analytics if accepted
    if (preferences.analytics) {
      initializeAnalytics();
    }
  };

  const initializeAnalytics = () => {
    // Initialize Google Analytics or other analytics tools
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('consent', 'update', {
        analytics_storage: 'granted'
      });
    }
  };

  const handlePreferenceChange = (type: keyof typeof preferences) => {
    if (type === 'necessary') return; // Cannot disable necessary cookies
    
    setPreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Cookie Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Cookie className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Koristimo kolačiće za bolje iskustvo
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Koristimo kolačiće za analizu prometa, personalizaciju sadržaja i poboljšanje funkcionalnosti. 
                  Možete upravljati svojim postavkama ili prihvatiti sve kolačiće.{' '}
                  <a 
                    href="/cookie-policy" 
                    className="text-purple-600 hover:text-purple-700 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Saznajte više
                  </a>
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <button
                onClick={() => setShowSettings(true)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center gap-2"
                aria-label="Otvori postavke kolačića"
              >
                <Settings className="w-4 h-4" />
                Postavke
              </button>
              <button
                onClick={handleRejectAll}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                aria-label="Odbaci sve kolačiće"
              >
                Odbaci sve
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300 flex items-center justify-center gap-2"
                aria-label="Prihvati sve kolačiće"
              >
                <Check className="w-4 h-4" />
                Prihvati sve
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cookie Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <Cookie className="w-6 h-6 text-purple-600" />
                  Postavke Kolačića
                </h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  aria-label="Zatvori postavke kolačića"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <p className="text-gray-600">
                Upravljajte svojim postavkama kolačića. Možete omogućiti ili onemogućiti različite 
                vrste kolačića prema vašim preferencijama.
              </p>
              
              {/* Necessary Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900">Nužni kolačići</h3>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={preferences.necessary}
                      disabled
                      className="sr-only"
                    />
                    <div className="w-12 h-6 bg-green-500 rounded-full shadow-inner">
                      <div className="w-5 h-5 bg-white rounded-full shadow transform translate-x-6 transition-transform"></div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Ovi kolačići su neophodni za osnovno funkcioniranje web stranice i ne mogu se onemogućiti. 
                  Uključuju sigurnosne funkcije i osnovnu navigaciju.
                </p>
              </div>

              {/* Analytics Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900">Analitički kolačići</h3>
                  <button
                    onClick={() => handlePreferenceChange('analytics')}
                    className="relative"
                    aria-label={`${preferences.analytics ? 'Onemogući' : 'Omogući'} analitičke kolačiće`}
                    role="switch"
                    aria-checked={preferences.analytics}
                  >
                    <div className={`w-12 h-6 rounded-full shadow-inner transition-colors ${
                      preferences.analytics ? 'bg-purple-500' : 'bg-gray-300'
                    }`}>
                      <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                        preferences.analytics ? 'translate-x-6' : 'translate-x-1'
                      }`}></div>
                    </div>
                  </button>
                </div>
                <p className="text-gray-600 text-sm">
                  Pomažu nam razumjeti kako korisnici koriste našu web stranicu kroz Google Analytics. 
                  Podaci su anonimizirani i koriste se za poboljšanje korisničkog iskustva.
                </p>
              </div>

              {/* Functional Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900">Funkcionalni kolačići</h3>
                  <button
                    onClick={() => handlePreferenceChange('functional')}
                    className="relative"
                    aria-label={`${preferences.functional ? 'Onemogući' : 'Omogući'} funkcionalne kolačiće`}
                    role="switch"
                    aria-checked={preferences.functional}
                  >
                    <div className={`w-12 h-6 rounded-full shadow-inner transition-colors ${
                      preferences.functional ? 'bg-purple-500' : 'bg-gray-300'
                    }`}>
                      <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                        preferences.functional ? 'translate-x-6' : 'translate-x-1'
                      }`}></div>
                    </div>
                  </button>
                </div>
                <p className="text-gray-600 text-sm">
                  Omogućavaju poboljšano funkcioniranje i personalizaciju, kao što je pamćenje 
                  vaših postavki i preferencija.
                </p>
              </div>

              {/* Marketing Cookies */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-900">Marketing kolačići</h3>
                  <button
                    onClick={() => handlePreferenceChange('marketing')}
                    className="relative"
                    aria-label={`${preferences.marketing ? 'Onemogući' : 'Omogući'} marketing kolačiće`}
                    role="switch"
                    aria-checked={preferences.marketing}
                  >
                    <div className={`w-12 h-6 rounded-full shadow-inner transition-colors ${
                      preferences.marketing ? 'bg-purple-500' : 'bg-gray-300'
                    }`}>
                      <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                        preferences.marketing ? 'translate-x-6' : 'translate-x-1'
                      }`}></div>
                    </div>
                  </button>
                </div>
                <p className="text-gray-600 text-sm">
                  Koriste se za praćenje korisnika kroz web stranice radi prikazivanja relevantnih 
                  oglasa. Trenutno ih ne koristimo aktivno.
                </p>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleRejectAll}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                  aria-label="Odbaci sve kolačiće"
                >
                  Odbaci sve
                </button>
                <button
                  onClick={handleSavePreferences}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300"
                  aria-label="Spremi postavke kolačića"
                >
                  Spremi postavke
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300"
                  aria-label="Prihvati sve kolačiće"
                >
                  Prihvati sve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent;