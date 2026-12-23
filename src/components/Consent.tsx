import { useEffect, useState } from 'react'
import { choose, configured, consent } from '../analytics'
import { href, pick } from '../i18n'

export const OPEN_CONSENT = 'runr:consent'

export function Consent() {
  const [open, setOpen] = useState(() => configured && !consent())

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener(OPEN_CONSENT, show)
    return () => window.removeEventListener(OPEN_CONSENT, show)
  }, [])

  if (!open) return null
  const answer = (value: 'granted' | 'denied') => {
    setOpen(false)
    choose(value)
  }

  return (
    <section data-area="consent" className="consent" role="dialog" aria-label="Cookies">
      <p>
        {pick('We would like to count visits with Google Analytics, which sets cookies.', 'Nos gustaría contar las visitas con Google Analytics, que usa cookies.')}{' '}
        <a href={href('privacy/')}>{pick('Privacy', 'Privacidad')}</a>
      </p>
      <div className="consent__actions">
        <button onClick={() => answer('denied')}>{pick('Reject', 'Rechazar')}</button>
        <button onClick={() => answer('granted')}>{pick('Accept', 'Aceptar')}</button>
      </div>
    </section>
  )
}
