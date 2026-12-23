import { ui, site } from '../content'
import { legal } from '../config'
import { href, lang, route } from '../i18n'
import { OPEN_CONSENT } from './Consent'

export function Footer() {
  return (
    <div className="foot" data-area="footer">
      <span>© {new Date().getFullYear()} {legal.owner || site.name}</span>
      <a href={href('support/')}>{ui.support}</a>
      <a href={href('privacy/')}>{ui.privacy}</a>
      <a href={href('terms/')}>{ui.terms}</a>
      <button data-track="cookie_settings" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT))}>{ui.cookies}</button>
      <a href={href(route ?? '', lang === 'en' ? 'es' : 'en')} hrefLang={lang === 'en' ? 'es' : 'en'}>
        {ui.otherLang}
      </a>
    </div>
  )
}
