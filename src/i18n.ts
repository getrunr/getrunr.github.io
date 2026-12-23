import pages from './pages.json'

export type Lang = 'en' | 'es'
export type Route = keyof typeof pages

const segments = location.pathname.replace(/^\/+|index\.html$/g, '')
export const lang: Lang = segments === 'es' || segments.startsWith('es/') ? 'es' : 'en'
const rest = segments.replace(/^es(\/|$)/, '').replace(/\/?$/, '/').replace(/^\/$/, '')
/** null means the address matches no page. */
export const route: Route | null = rest in pages ? (rest as Route) : null

export const href = (to: Route, l: Lang = lang) => `${l === 'es' ? '/es/' : '/'}${to}`
export const pick = <T>(en: T, es: T): T => (lang === 'es' ? es : en)
document.documentElement.lang = lang
/** Visitors whose browser is set to a US locale read distances in miles. */
export const imperial = /-US$/i.test(navigator.language)
export const units = <T>(metric: T, us: T): T => (imperial ? us : metric)
