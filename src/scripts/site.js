// Page behaviour. The markup is fully rendered at build time; this only adds
// the scroll reveal, the header shadow, the photo galleries and the equipment zoom.

// ---- scroll reveal ----
const reveals = document.querySelectorAll('.reveal')
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('in')
        io.unobserve(entry.target)
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  )
  reveals.forEach((el) => io.observe(el))
} else {
  reveals.forEach((el) => el.classList.add('in'))
}

// ---- header ----
const header = document.querySelector('header')
if (header) {
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

const brand = document.querySelector('header .brand')
if (brand) {
  brand.addEventListener('click', (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
}

// The language switch keeps the section the visitor is on.
const langLink = document.querySelector('header a.lang')
if (langLink) {
  const base = langLink.getAttribute('href')
  const sync = () => langLink.setAttribute('href', base + window.location.hash)
  sync()
  window.addEventListener('hashchange', sync)
}

// ---- photo galleries ----
function gallery(root, sel) {
  const buttons = Array.from(root.querySelectorAll(sel.thumbs + ' button'))
  if (buttons.length < 2) return
  const srcs = buttons.map((b) => b.querySelector('img').getAttribute('src'))
  let active = 0

  const show = (i) => {
    const next = (i + srcs.length) % srcs.length
    if (next === active) return
    active = next
    // A fresh <img> restarts the swap-in animation.
    const old = root.querySelector(sel.main)
    const img = old.cloneNode(false)
    img.setAttribute('src', srcs[active])
    old.replaceWith(img)
    if (sel.bg) root.querySelector(sel.bg).setAttribute('src', srcs[active])
    buttons.forEach((b, j) => {
      b.classList.toggle('on', j === active)
      b.setAttribute('aria-pressed', String(j === active))
    })
  }

  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)))
  const arrows = root.querySelectorAll(sel.arrows + ' button')
  if (arrows.length === 2) {
    arrows[0].addEventListener('click', () => show(active - 1))
    arrows[1].addEventListener('click', () => show(active + 1))
  }
}

document.querySelectorAll('.am-frame').forEach((el) =>
  gallery(el, { main: '.am-main', bg: '.am-bg', thumbs: '.am-thumbs', arrows: '.am-arrows' })
)
document.querySelectorAll('.mrow-inner').forEach((el) =>
  gallery(el, { main: '.mrow-main img', thumbs: '.thumbs', arrows: '.mrow-arrows' })
)

// ---- equipment cards: zoom factor that makes the contained photo fill its frame on hover ----
const eqImages = document.querySelectorAll('.prod.eq .ph .phfg')
if (eqImages.length) {
  const fit = () => {
    eqImages.forEach((img) => {
      const frame = img.parentElement
      const fw = frame.clientWidth
      const fh = frame.clientHeight
      const nw = img.naturalWidth
      const nh = img.naturalHeight
      if (!fw || !fh || !nw || !nh) return
      const fitScale = Math.min(fw / nw, fh / nh)
      const dw = nw * fitScale
      const dh = nh * fitScale
      const z = Math.max(fw / dw, fh / dh, 1)
      img.style.setProperty('--z', z.toFixed(3))
    })
  }
  fit()
  window.addEventListener('resize', fit)
  eqImages.forEach((img) => img.addEventListener('load', fit))
  setTimeout(fit, 400)
  setTimeout(fit, 1400)
}
