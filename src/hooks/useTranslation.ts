import { useState, useEffect, useCallback } from 'react';
import hrTranslations from '../translations/hr.json';
import enTranslations from '../translations/en.json';

type Language = 'hr' | 'en';
type TranslationKey = string;

const translations = {
  hr: hrTranslations,
  en: enTranslations
};

export const useTranslation = () => {
  const [language, setLanguage] = useState<Language>('hr');
  const [forceUpdate, setForceUpdate] = useState(0);

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'hr' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save language to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('language', language);
    // Update document language attribute
    document.documentElement.lang = language;
    // Force re-render of all components
    setForceUpdate(prev => prev + 1);
  }, [language]);

  const t = useCallback((key: TranslationKey): string => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Fallback to Croatian if translation not found
        value = translations.hr;
        for (const fallbackKey of keys) {
          if (value && typeof value === 'object' && fallbackKey in value) {
            value = value[fallbackKey];
          } else {
            return key; // Return key if translation not found
          }
        }
        break;
      }
    }

    return typeof value === 'string' ? value : key;
  }, [language]);

  const tArray = useCallback((key: TranslationKey): string[] => {
    const keys = key.split('.');
    let value: any = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Fallback to Croatian if translation not found
        value = translations.hr;
        for (const fallbackKey of keys) {
          if (value && typeof value === 'object' && fallbackKey in value) {
            value = value[fallbackKey];
          } else {
            return [key]; // Return key if translation not found
          }
        }
        break;
      }
    }

    return Array.isArray(value) ? value : [key];
  }, [language]);

  const changeLanguage = useCallback((newLanguage: Language) => {
    setLanguage(newLanguage);
  }, []);

  const getCurrentLanguage = useCallback(() => language, [language]);

  return {
    t,
    tArray,
    language,
    changeLanguage,
    getCurrentLanguage,
    forceUpdate
  };
};
