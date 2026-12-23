import ar from '../locales/ar.json'
import en from '../locales/en.json'

// Address and sub-folder of the build, set in astro.config.mjs.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
export const PRODUCTION_SITE = 'https://www.maemetalsgroup.com'
export const SITE = (import.meta.env.SITE || PRODUCTION_SITE).replace(/\/$/, '') + BASE
// Any other host is a preview copy and is kept out of search engines.
export const IS_PRODUCTION = SITE === PRODUCTION_SITE

/** Path of a page or of a file in public/, valid wherever the site is hosted. */
export const url = (path) => BASE + path

export const WHATSAPP = 'https://wa.me/201035133043'

// Text that opens in WhatsApp when a visitor taps the button.
const WA_TEXT = {
  ar: 'أهلاً بك في المجموعة المصرية للتعدين.\nيسعدنا تواصلك معنا.\nبرجاء ترك تفاصيل استفسارك: نوع الخدمة أو المنتج، والكمية المطلوبة.\nوسيتواصل معك فريقنا في أقرب وقت ممكن.',
  en: 'Welcome to MAE Metals Group.\nWe are glad to hear from you.\nPlease leave your inquiry details: the service or product, and the quantity required.\nOur team will get back to you as soon as possible.',
}
export const waLink = (lang) => `${WHATSAPP}?text=${encodeURIComponent(WA_TEXT[lang] || WA_TEXT.ar)}`
export const FACEBOOK = 'https://www.facebook.com/MAEMETALSGROUP'
export const MAP = 'https://maps.google.com/?q=30.0696861,31.2011413'
export const EMAIL = 'info@maemetalsgroup.com'

export const LANGS = ['ar', 'en']
const DICTS = { ar, en }

export function getDict(lang) {
  return DICTS[lang] || DICTS.ar
}

export const ABOUT_GALLERY = [
  '/img/about.jpg',
  '/img/gold-hand.jpg',
  '/img/a1-sponge.jpg',
  '/img/a2-ore-rock.jpg',
  '/img/a3-sample.jpg',
  '/img/a4-ore-hand.jpg',
]

const CARBON_GALLERY = [
  '/img/c10-suncarb-container.jpg',
  '/img/c01-container-carbon.jpg',
  '/img/c02-granules-hand.jpg',
  '/img/c03-carbon-coffee.jpg',
  '/img/c04-carbon-types.jpg',
  '/img/c06-sacks-new.jpg',
  '/img/c07-jacobi.jpg',
  '/img/c08-ege-kof.jpg',
  '/img/c09-carbon-green.jpg',
  '/img/c11-single-suncarb.jpg',
  '/img/c12-6x12-mesh.jpg',
  '/img/c13-carbon-macro.jpg',
]

const JINCHAN_GALLERY = [
  '/img/jc02-warehouse.jpg',
  '/img/jc01-bag-white.png',
  '/img/jc03-dish.jpg',
  '/img/jc05-bag-open.jpg',
]

// Same order as products.materials.items in the locale files.
export const MATERIAL_GALLERIES = [
  CARBON_GALLERY,
  JINCHAN_GALLERY,
  ['/img/p4c.jpg', '/img/cn-granules.jpg'],
  ['/img/p5c.jpg', '/img/hg1.jpg', '/img/hg3.jpg'],
]

export const ICONS = {
  fb: 'M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H16.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.45-4 4.1v2.3H7.6V14h2.7v8h3.2z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3 4.1c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2.1.8 2.5.7 2.9.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3l-2-.9c-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.1.2-.3.2-.6.1-.3-.2-1.2-.5-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.4z',
  mail: 'M3 5.5h18c.6 0 1 .4 1 1v11c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1v-11c0-.6.4-1 1-1zm.9 1.7v.2L12 13l8.1-5.6v-.2H3.9zM3 8.9v7.6h18V8.9l-8.4 5.8c-.4.3-.9.3-1.3 0L3 8.9z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
}
