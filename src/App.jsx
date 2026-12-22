import { useEffect, useState } from 'react'
import Reveal from './components/Reveal.jsx'
import Counter from './components/Counter.jsx'
import Logo from './components/Logo.jsx'
import { useTranslation } from 'react-i18next'
import { LANG } from './i18n.js'
import { WHATSAPP, waLink, EMAIL, FACEBOOK, MAP } from './copy.js'

// Sub-folder the site is served from ('' at a domain root), set by Vite's base.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const url = (path) => BASE + path


function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'scrolled' : ''} id="top">
      <div className="wrap nav">
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <Logo />
          <span className="txt">
            <span className="mae">MAE</span>
            <span className="rule" />
            <span className="sub">METALS GROUP</span>
          </span>
        </a>
        <nav>
          <ul>
            {t('nav', { returnObjects: true }).map((item) => (
              <li key={item.href}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="hact">
          <a className="lang" href={url(LANG === 'ar' ? '/en/' : '/ar/') + (typeof window !== 'undefined' ? window.location.hash : '')}>{t('langLabel')}</a>
          <a className="btn" href="#contact">{t('headerCta')}</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const { t } = useTranslation()
  return (
    <div className="hero">
      <img src={url('/img/hero.jpg')} alt="معدات تعدين في موقع عمل مصري" />
      <div className="wrap inner">
        <h1>{t('hero.h1')}</h1>
        <p>{t('hero.p')}</p>
        <div className="cta">
          <a className="btn solid" href="#materials">{t('hero.primary')}</a>
          <a className="btn" href="#contact">{t('hero.secondary')}</a>
        </div>
      </div>
    </div>
  )
}

function Stats() {
  const { t } = useTranslation()
  return (
    <div className="stats">
      <div className="wrap grid">
        {t('stats', { returnObjects: true }).map((s, i) => (
          <Reveal key={s.label} delay={i || 0} className="stat">
            <Counter to={s.value} />
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

const ABOUT_GALLERY = ['/img/about.jpg', '/img/gold-hand.jpg', '/img/a1-sponge.jpg', '/img/a2-ore-rock.jpg', '/img/a3-sample.jpg', '/img/a4-ore-hand.jpg'].map(url)

function About() {
  const { t, i18n } = useTranslation()
  const isAr = (i18n.language || 'ar').startsWith('ar')
  const [active, setActive] = useState(0)
  const stats = t('stats', { returnObjects: true }) || []
  const cap = isAr ? 'موقع التعدين — أسوان' : 'Mining site — Aswan'
  return (
    <section id="about" className="aboutsec">
      <div className="wrap aboutgrid">
        <Reveal className="aboutcopy">
          <span className="pill"><i className="pdot" />{isAr ? 'من نحن — ABOUT US' : 'ABOUT US — من نحن'}</span>
          <h2>{t('about.h2')}</h2>
          <p className="lead">{t('about.p1')}</p>
          <p className="lead">{t('about.p2')}</p>
          <div className="stats3">
            {stats.map((s) => (
              <div className="scard" key={s.label}>
                <b dir="ltr">{s.value}{s.plus ? '+' : ''}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="aboutmedia" delay={1}>
          <div className="am-frame">
            <div className="am-media">
              <img className="am-bg" src={ABOUT_GALLERY[active]} alt="" aria-hidden="true" />
              <img className="am-main" key={ABOUT_GALLERY[active]} src={ABOUT_GALLERY[active]} alt="" />
              <span className="am-chip">{cap}</span>
            </div>
            <div className="am-thumbs" role="tablist" aria-label={t('about.h2')}>
              {ABOUT_GALLERY.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={i === active ? 'on' : ''}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="am-arrows">
              <button type="button" aria-label="prev" onClick={() => setActive((a) => (a - 1 + ABOUT_GALLERY.length) % ABOUT_GALLERY.length)}>&#8249;</button>
              <button type="button" aria-label="next" onClick={() => setActive((a) => (a + 1) % ABOUT_GALLERY.length)}>&#8250;</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const FIELD = [
  { img: '/img/f1-site.jpg', ar: { place: 'موقع أسوان', title: 'أعمال الحفر داخل المنجم', desc: 'استخراج وتجهيز طبقات التعدين في مناطق التنقيب' }, en: { place: 'Aswan site', title: 'Drilling inside the mine', desc: 'Extraction and preparation of mining layers across the exploration areas' } },
  { img: '/img/f2-survey.jpg', ar: { place: 'المنطقة الشرقية', title: 'مساحة موقع تنقيب', desc: 'أعمال المسح الجيولوجي وتحديد احتياطات الخام' }, en: { place: 'Eastern Desert', title: 'Survey area', desc: 'Geological survey work and assessment of ore reserves' } },
  { img: '/img/f3-team.jpg', ar: { place: 'طريق العمل البديل', title: 'فريق الاستكشاف في الموقع', desc: 'الجيولوجيون والمهندسون الميدانيون أثناء المسح والتقييم' }, en: { place: 'Access road', title: 'Exploration team on site', desc: 'Geologists and field engineers during survey and assessment' } },
]

function Field() {
  const { t, i18n } = useTranslation()
  const isAr = (i18n.language || 'ar').startsWith('ar')
  return (
    <section id="field" className="fieldsec">
      <div className="wrap">
        <Reveal className="fhead">
          <span className="pill"><i className="pdot" />{isAr ? 'من مواقع العمل — FIELD OPERATIONS' : 'FIELD OPERATIONS — من مواقع العمل'}</span>
          <h2>{t('field.h2')}</h2>
          <p className="lead">{t('field.lead')}</p>
        </Reveal>
        <div className="fgal">
          {FIELD.map((f, i) => {
            const c = isAr ? f.ar : f.en
            return (
              <Reveal key={f.img} delay={i} className="fcard">
                <div className="fph">
                  <img src={url(f.img)} alt={c.title} loading="lazy" />
                  <span className="fchip"><i className="pdot" />{c.place}</span>
                </div>
                <div className="fbody">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useTranslation()
  return (
    <section id="services">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{t('services.eyebrow')}</div>
          <h2>{t('services.h2')}</h2>
        </Reveal>
        <div className="cards">
          {t('services.items', { returnObjects: true }).map((s, i) => (
            <Reveal key={s.title} className="card" delay={i}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const CARBON_GALLERY = [
  '/img/c10-suncarb-container.jpg', '/img/c01-container-carbon.jpg', '/img/c02-granules-hand.jpg',
  '/img/c03-carbon-coffee.jpg', '/img/c04-carbon-types.jpg',
  '/img/c06-sacks-new.jpg', '/img/c07-jacobi.jpg', '/img/c08-ege-kof.jpg',
  '/img/c09-carbon-green.jpg', '/img/c11-single-suncarb.jpg',
  '/img/c12-6x12-mesh.jpg', '/img/c13-carbon-macro.jpg',
]

const JINCHAN_GALLERY = ['/img/jc02-warehouse.jpg','/img/jc01-bag-white.png','/img/jc03-dish.jpg','/img/jc05-bag-open.jpg']

const MATERIAL_GALLERIES = [CARBON_GALLERY, JINCHAN_GALLERY, ['/img/p4c.jpg','/img/cn-granules.jpg'], ['/img/p5c.jpg','/img/hg1.jpg','/img/hg3.jpg']]

function MaterialRow({ p, gallery, idx }) {
  const [active, setActive] = useState(0)
  const imgs = (gallery && gallery.length ? gallery : ['/img/p1c.jpg']).map(url)
  return (
    <Reveal className={'mrow' + (idx % 2 ? ' rev' : '')}>
      <div className="mrow-media">
        <div className="mrow-inner">
          <div className="mrow-main"><img key={imgs[active]} src={imgs[active]} alt={p.title} /></div>
          {imgs.length > 1 && (
            <div className="thumbs" role="tablist" aria-label={p.title}>
              {imgs.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  className={i === active ? 'on' : ''}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          {imgs.length > 1 && (
            <div className="mrow-arrows">
              <button type="button" aria-label="prev" onClick={() => setActive((a) => (a - 1 + imgs.length) % imgs.length)}>&#8249;</button>
              <button type="button" aria-label="next" onClick={() => setActive((a) => (a + 1) % imgs.length)}>&#8250;</button>
            </div>
          )}
        </div>
      </div>
      <div className="mrow-body">
        <span className="mnum">{String(idx + 1).padStart(2, '0')}</span>
        <h3>{p.title}</h3>
        {p.sub && <em>{p.sub}</em>}
        <p>{p.text}</p>
        {p.specs && (
          <ul className="specs">
            {p.specs.map((sp) => <li key={sp}>{sp}</li>)}
          </ul>
        )}
        {p.note && <p className="note">{p.note}</p>}
      </div>
    </Reveal>
  )
}

function Materials() {
  const { t } = useTranslation()
  const P = t('products', { returnObjects: true })
  const M = P.materials
  return (
    <section id="materials">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{M.eyebrow || P.eyebrow}</div>
          <h2>{M.title}</h2>
          <p className="lead">{M.lead}</p>
        </Reveal>
        <div className="mrows">
          {M.items.map((p, i) => (
            <MaterialRow key={p.title} p={p} idx={i} gallery={MATERIAL_GALLERIES[i]} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Equipment() {
  const { t } = useTranslation()
  const P = t('products', { returnObjects: true })
  const E = P.equipment
  useEffect(() => {
    const fit = () => {
      document.querySelectorAll('.prod.eq .ph .phfg').forEach((img) => {
        const frame = img.parentElement
        const fw = frame.clientWidth, fh = frame.clientHeight
        const nw = img.naturalWidth, nh = img.naturalHeight
        if (!fw || !fh || !nw || !nh) return
        const fitScale = Math.min(fw / nw, fh / nh)
        const dw = nw * fitScale, dh = nh * fitScale
        const z = Math.max(fw / dw, fh / dh, 1)
        img.style.setProperty('--z', z.toFixed(3))
      })
    }
    fit()
    window.addEventListener('resize', fit)
    const t1 = setTimeout(fit, 400)
    const t2 = setTimeout(fit, 1400)
    return () => { window.removeEventListener('resize', fit); clearTimeout(t1); clearTimeout(t2) }
  }, [])
  return (
    <section id="equipment">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{P.eyebrow}</div>
          <h2>{E.title}</h2>
          <p className="lead">{E.lead}</p>
        </Reveal>
        <div className="prod eq">
          {E.items.map((p, i) => (
            <Reveal key={p.title} className="pcard" delay={i}>
              <div className="ph">
                <img className="phbg" src={url(p.img)} alt="" aria-hidden="true" />
                <img className="phfg" src={url(p.img)} alt={p.title} loading="lazy" />
              </div>
              <div className="body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t } = useTranslation()
  return (
    <section id="process">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{t('process.eyebrow')}</div>
          <h2>{t('process.h2')}</h2>
        </Reveal>
        <div className="steps">
          {t('process.items', { returnObjects: true }).map((s, i) => (
            <Reveal key={s.n} className="step" delay={i}>
              <b>{s.n}</b>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  const { t } = useTranslation()
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{t('why.eyebrow')}</div>
          <h2>{t('why.h2')}</h2>
        </Reveal>
        <div className="why">
          {t('why.items', { returnObjects: true }).map((r, i) => (
            <Reveal key={r.title} delay={i}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Trade() {
  const { t } = useTranslation()
  return (
    <section className="trade">
      <div className="wrap tgrid">
        <Reveal className="tcopy">
          <div className="eyebrow">{t('trade.eyebrow')}</div>
          <h2>{t('trade.h2')}</h2>
          <p className="lead">{t('trade.p')}</p>
        </Reveal>
        <Reveal className="timg" delay={1}>
          <img src={url('/img/trade.jpg')} alt="" loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const { t } = useTranslation()
  const items = t('contact.items', { returnObjects: true })
  const links = [
    { icon: 'wa', href: waLink(), label: t('contact.wa'), ext: true },
    { icon: 'fb', href: FACEBOOK, label: t('contact.facebook'), ext: true },
    { icon: 'pin', href: MAP, label: t('contact.map'), ext: true },
    { icon: 'mail', href: 'mailto:' + EMAIL, label: t('contact.mail'), ext: false },
  ]
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{t('contact.eyebrow')}</div>
          <h2>{t('contact.h2')}</h2>
          <p className="lead">{t('contact.lead')}</p>
        </Reveal>
        <div className="cgrid">
          <Reveal className="clist">
            {items.map((c) => (
              <div key={c.label}>
                <span>{c.label}</span>
                <strong {...(c.ltr ? { dir: 'ltr' } : {})}>{c.value}</strong>
              </div>
            ))}
          </Reveal>
          <Reveal delay={2}>
            <p className="lead" style={{ marginTop: 0 }}>{t('contact.ask')}</p>
            <div className="cicons">
              {links.map((l) => (
                <a
                  key={l.icon}
                  className="cicon"
                  href={l.href}
                  {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <i><Icon name={l.icon} /></i>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const ICONS = {
  fb: 'M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5H16.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.45-4 4.1v2.3H7.6V14h2.7v8h3.2z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3 4.1c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.7 4.2 3.7 2.1.8 2.5.7 2.9.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3l-2-.9c-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.1.2-.3.2-.6.1-.3-.2-1.2-.5-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.4z',
  mail: 'M3 5.5h18c.6 0 1 .4 1 1v11c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1v-11c0-.6.4-1 1-1zm.9 1.7v.2L12 13l8.1-5.6v-.2H3.9zM3 8.9v7.6h18V8.9l-8.4 5.8c-.4.3-.9.3-1.3 0L3 8.9z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={ICONS[name]} />
    </svg>
  )
}

function Footer() {
  const { t } = useTranslation()
  const nav = t('nav', { returnObjects: true })
  const fb = t('footerBlock', { returnObjects: true })
  const items = t('contact.items', { returnObjects: true })
  const office = items[0]
  const wa = items[2]
  const tel = items[4]
  const mail = items[5]
  const socials = [
    { icon: 'fb', href: FACEBOOK, label: 'Facebook', ext: true },
    { icon: 'wa', href: waLink(), label: 'WhatsApp', ext: true },
    { icon: 'mail', href: 'mailto:' + EMAIL, label: 'Email', ext: false },
    { icon: 'pin', href: MAP, label: 'Location', ext: true },
  ]
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <a href="#top" className="flogo" aria-label="MAE Metals Group">
              <img src={url('/img/mae-logo-light.png')} alt="MAE Metals Group" />
            </a>
            <p>{fb.tagline}</p>
            <div className="fsocial">
              {socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <div className="fcol">
            <h4>{fb.quick}</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}><a href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="fcol">
            <h4>{fb.contact}</h4>
            <ul>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer" dir="ltr">{wa.value}</a></li>
              <li><span dir="ltr">{tel.value}</span></li>
              <li><a href={'mailto:' + EMAIL}>{mail.value}</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h4>{fb.office}</h4>
            <p className="faddr">{office.value}</p>
          </div>
        </div>
        <div className="fbottom">
          <span>{fb.rights}</span>
          <span dir="ltr">www.maemetalsgroup.com</span>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppFab() {
  return (
    <a className="wafloat" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.2 1.8.7 2.5.8 3.4.7.5-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3zM12 21.5c-1.7 0-3.4-.5-4.8-1.4l-.3-.2-3.5.9.9-3.4-.2-.4c-1-1.5-1.5-3.2-1.5-5 0-5 4.1-9.1 9.1-9.1 2.4 0 4.7.9 6.4 2.7 1.7 1.7 2.7 4 2.7 6.4 0 5-4.1 9.1-9.1 9.1zM12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 1.9.5 3.7 1.4 5.3L1 23l5.9-1.5c1.5.8 3.3 1.3 5.1 1.3 5.8 0 10.5-4.7 10.5-10.5S17.8 1.5 12 1.5z" />
      </svg>
    </a>
  )
}

const SITE = 'https://www.maemetalsgroup.com'
const URL_EN = SITE + '/en/'
const URL_AR = SITE + '/ar/'

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href, hreflang) {
  const sel = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector(sel)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function App() {
  const { t } = useTranslation()
  useEffect(() => {
    const canonical = LANG === 'ar' ? URL_AR : URL_EN
    document.documentElement.lang = LANG
    document.documentElement.dir = t('dir')
    document.title = t('title')

    upsertMeta('name', 'description', t('desc'))
    upsertLink('canonical', canonical)
    upsertLink('alternate', URL_EN, 'en')
    upsertLink('alternate', URL_AR, 'ar')
    upsertLink('alternate', URL_AR, 'x-default')

    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', 'MAE Metals Group')
    upsertMeta('property', 'og:title', t('title'))
    upsertMeta('property', 'og:description', t('desc'))
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', SITE + '/img/og.jpg')
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta('property', 'og:locale', LANG === 'ar' ? 'ar_EG' : 'en_US')
    upsertMeta('property', 'og:locale:alternate', LANG === 'ar' ? 'en_US' : 'ar_EG')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', t('title'))
    upsertMeta('name', 'twitter:description', t('desc'))
    upsertMeta('name', 'twitter:image', SITE + '/img/og.jpg')

    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'MAE Metals Group',
      url: SITE,
      logo: SITE + '/img/mae-logo-dark.png',
      image: SITE + '/img/og.jpg',
      description: t('desc'),
      email: EMAIL,
      telephone: '+20 2 3303 2627',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '7 Queen Zobeida Sq, Ahmed Oraby St, Mohandessin',
        addressLocality: 'Giza',
        addressCountry: 'EG',
      },
      sameAs: [FACEBOOK, MAP],
    }
    let ldEl = document.getElementById('org-jsonld')
    if (!ldEl) {
      ldEl = document.createElement('script')
      ldEl.type = 'application/ld+json'
      ldEl.id = 'org-jsonld'
      document.head.appendChild(ldEl)
    }
    ldEl.textContent = JSON.stringify(ld)
  }, [])

  return (
    <>
      <Header />
      <Hero />
      <About />
      <Field />
      <Materials />
      <Equipment />
      <Services />
      <Trade />
      <Process />
      <Why />
      <Contact />
      <Footer />
      <WhatsAppFab />
    </>
  )
}
