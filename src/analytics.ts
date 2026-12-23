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
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest('a')
    if (!link) return
    const name = link.href.startsWith('https://apps.apple.com/app/') ? 'app_store_click' : link.origin !== location.origin ? 'outbound_click' : null
    if (name) logEvent(analytics, name, { link_url: link.href, page_path: location.pathname, site_language: lang })
  })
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
