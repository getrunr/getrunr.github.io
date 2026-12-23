import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { outro, site } from '../content'
import { APP_STORE_URL } from '../config'
import { Footer } from './Footer'
import { Reveal } from '../motion/Reveal'
import { prefersReducedMotion } from '../motion/ease'

export function Outro() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // El bloque de color se abre como una máscara mientras se entra en él.
      gsap.fromTo(
        '.outro__panel',
        { clipPath: 'inset(18% 12% 0% 12% round 48px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top 15%', scrub: true },
        },
      )
      gsap.from('.outro__line > span', {
        yPercent: 105,
        ease: 'none',
        stagger: 0.2,
        scrollTrigger: { trigger: ref.current, start: 'top 55%', end: 'top 5%', scrub: 0.6 },
      })
    },
    { scope: ref },
  )

  return (
    <footer className="outro" data-view="outro" ref={ref}>
      <div className="outro__panel">
        <h2 className="outro__title" aria-label={outro.title.join(' ')}>
          {outro.title.map((line) => (
            <span className="outro__line" aria-hidden="true" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h2>
        <Reveal as="p" className="outro__body" text={outro.body} />
        <a className="outro__badge" href={APP_STORE_URL}>
          <span className="live-dot" />
          {site.availability}
        </a>
        <Footer />
      </div>
    </footer>
  )
}
