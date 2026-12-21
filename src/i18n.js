import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ar from './locales/ar.json'

// اللغة بتتحدد من الصفحة نفسها: /ar/ أو /en/
export const LANG =
  (document.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en'

i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
  lng: LANG,
  fallbackLng: 'ar',
  returnObjects: true,
  interpolation: { escapeValue: false },
})

export default i18n
