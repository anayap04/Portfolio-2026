/// <reference types="vite/client" />
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import es from './locales/es.json';

function getInitialLocale(): 'en' | 'es' {
  if (typeof window === 'undefined') return 'en';

  const storedLocale = window.localStorage.getItem('retro-locale');
  if (storedLocale === 'en' || storedLocale === 'es') return storedLocale;

  const browserLanguage = navigator.language || navigator.languages?.[0] || 'en';
  return browserLanguage.toLowerCase().startsWith('es') ? 'es' : 'en';
}

i18n
  .use(initReactI18next)
  .init({
    lng: getInitialLocale(),
    debug: import.meta.env.MODE === 'development',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    resources: {
      en: {
        translation: en
      },
      es: {
        translation: es
      }
    }
  });

export default i18n;
