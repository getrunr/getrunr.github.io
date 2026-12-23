import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { nav, site, ui } from '../content'
import { href, route } from '../i18n'
import { APP_STORE_URL } from '../config'
import { EASE, STAGGER, prefersReducedMotion } from '../motion/ease'
import { useLenis } from '../motion/SmoothScroll'

type Theme = 'light' | 'dark'

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme
  if (set === 'light' || set === 'dark') return set
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function Header({ ready, intro }: { ready: boolean; intro: boolean }) {
  const lenis = useLenis()
  const root = useRef<HTMLElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('runr-theme')
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved
    } catch {
      /* almacenamiento no disponible */
    }
    setTheme(currentTheme())
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('runr-theme', next)
    } catch {
      /* almacenamiento no disponible */
    }
  }

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      gsap.set('.menu', { autoAlpha: 0 })
      tl.current = gsap
        .timeline({ paused: true })
        .set('.menu', { autoAlpha: 1 })
        .fromTo(
          '.menu',
          { clipPath: 'circle(0% at calc(100% - 4rem) 2.5rem)' },
          { clipPath: 'circle(150% at calc(100% - 4rem) 2.5rem)', duration: reduced ? 0 : 0.9, ease: EASE.inOut },
        )
        .from(
          '.menu__item',
          { yPercent: 110, duration: reduced ? 0 : 0.8, ease: EASE.out, stagger: STAGGER.items },
          reduced ? 0 : '-=0.45',
        )
        .from('.menu__foot', { autoAlpha: 0, duration: reduced ? 0 : 0.4 }, '-=0.4')
      tl.current.eventCallback('onReverseComplete', () => {
        gsap.set('.menu', { autoAlpha: 0 })
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!intro || !ready || prefersReducedMotion()) return
      gsap.from('.header__pill', { y: -24, autoAlpha: 0, duration: 1, ease: EASE.out, stagger: 0.1, delay: 0.2 })
    },
    { scope: root, dependencies: [ready] },
  )

  useEffect(() => {
    if (open) {
      tl.current?.timeScale(1).play()
      lenis?.stop()
    } else {
      tl.current?.timeScale(1.6).reverse()
      lenis?.start()
    }
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  return (
    <header className="header" ref={root} data-area="header">
      <a className="header__pill header__logo" href={href('')}>
        <svg className="header__mark" viewBox="50 50 591.1 483" aria-hidden="true">
          {/* runr_mark from the app's asset catalog */}
          <path d="M50 326 365.1 50V257L50 533ZM326 326 641.1 50V257L326 533Z" />
        </svg>
        {site.name}
      </a>
      <button className="header__pill header__toggle" data-track={open ? 'menu_close' : 'menu_open'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        {open ? ui.close : ui.menu}
        <span className={`header__burger${open ? ' is-open' : ''}`} aria-hidden="true" />
      </button>

      <nav data-area="menu" className="menu" id="menu" aria-label={ui.pages} inert={!open}>
        <ol className="menu__list">
          {nav.map((item, i) => (
            <li key={item.to} className="menu__row">
              <a className="menu__item" href={href(item.to)} aria-current={route === item.to ? 'page' : undefined}>
                <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="menu__foot">
          <a href={APP_STORE_URL}>{site.availability}</a>
          <button className="menu__theme" data-track={`theme_to_${theme === 'dark' ? 'light' : 'dark'}`} onClick={toggleTheme}>
            {ui.theme}: {theme === 'dark' ? ui.dark : ui.light}
          </button>
        </div>
      </nav>
    </header>
  )
}
