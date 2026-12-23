// Google Analytics for Firebase. Nothing is loaded, and no cookie is set, until the visitor accepts.
import { firebaseConfig } from './config'
import { lang } from './i18n'

const KEY = 'runr-consent'
export const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.measurementId)

export const consent = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

let started = false

export async function start() {
  if (started || !configured || consent() !== 'granted') return
  started = true
  const [{ initializeApp }, { initializeAnalytics, isSupported, logEvent }] = await Promise.all([
    import('firebase/app'),
    import('firebase/analytics'),
  ])
  if (!(await isSupported())) return
  const analytics = initializeAnalytics(initializeApp(firebaseConfig))
  // page_view is automatic: every page is a full document load.
  const log = (name: string, params: Record<string, string>) =>
    logEvent(analytics, name, { page_path: location.pathname, site_language: lang, ...params })

  // Every link and button, without naming them one by one. Capture phase: read the label before React changes it.
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element).closest('a, button')
      const area = el?.closest('[data-area]')?.getAttribute('data-area') ?? 'page'
      if (!el || area === 'consent') return
      const element = el.getAttribute('data-track') ?? el.getAttribute('href') ?? el.textContent?.trim() ?? ''
      log('ui_click', { element, area })
      if (!(el instanceof HTMLAnchorElement)) return
      if (el.href.startsWith('https://apps.apple.com/app/')) log('app_store_click', { link_url: el.href, area })
      else if (el.origin !== location.origin) log('outbound_click', { link_url: el.href, area })
    },
    true,
  )

  // Everything marked data-view counts once, when half of it (or half the screen) is visible.
  const views = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, intersectionRatio, intersectionRect } of entries) {
        if (!isIntersecting || (intersectionRatio < 0.5 && intersectionRect.height < innerHeight / 2)) continue
        views.unobserve(target)
        log('content_view', { content_id: target.getAttribute('data-view')! })
      }
    },
    { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
  )
  document.querySelectorAll('[data-view]').forEach((el) => views.observe(el))
}

export function choose(value: 'granted' | 'denied') {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    /* storage unavailable: the banner will ask again */
  }
  if (value === 'granted') void start()
  // Withdrawing needs a reload so the loaded SDK stops; its cookies are removed first.
  else if (started) {
    for (const c of document.cookie.split(';')) {
      const name = c.split('=')[0].trim()
      if (name.startsWith('_ga')) {
        for (const domain of ['', `; domain=.${location.hostname}`]) document.cookie = `${name}=; max-age=0; path=/${domain}`
      }
    }
    location.reload()
  }
}
