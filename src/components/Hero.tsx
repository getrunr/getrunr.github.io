import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { hero, ui } from '../content'
import { Words } from '../motion/Words'
import { EASE, STAGGER, prefersReducedMotion } from '../motion/ease'

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)

  // Entrada tras el preloader: la línea se dibuja desde el centro y el texto sube.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      if (!ready) {
        gsap.set('.hero__line', { scaleX: 0 })
        gsap.set('.hero__pulse', { scale: 0 })
        gsap.set('.hero__intro .wi', { yPercent: 115 })
        gsap.set('.hero__hint', { autoAlpha: 0 })
        return
      }
      gsap
        .timeline({ defaults: { ease: EASE.out } })
        .to('.hero__pulse', { scale: 1, duration: 1.2 })
        .to('.hero__line', { scaleX: 1, duration: 1.6, ease: EASE.inOut }, 0.1)
        .to('.hero__intro .wi', { yPercent: 0, duration: 1.1, stagger: STAGGER.words }, 0.5)
        .to('.hero__hint', { autoAlpha: 1, duration: 0.8 }, 1.4)
    },
    { scope: ref, dependencies: [ready] },
  )

  // Con el scroll, la intro se aleja y la frase grande entra línea a línea.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.to('.hero__stage', {
        yPercent: -30,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: '45% top', scrub: true },
      })
      gsap.utils.toArray<HTMLElement>('.hero__statement-line').forEach((line) => {
        gsap.from(line.firstElementChild, {
          yPercent: 105,
          ease: 'none',
          scrollTrigger: { trigger: line, start: 'top 98%', end: 'top 62%', scrub: 0.6 },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section className="hero" id="top" data-view="hero" ref={ref}>
      <div className="hero__stage">
        <div className="hero__rule" aria-hidden="true">
          <span className="hero__line" />
          <span className="hero__pulse">
            <span className="hero__pulse-dot" />
          </span>
        </div>
        <Words as="p" className="hero__intro" text={hero.intro} />
        <span className="hero__hint">{ui.scroll}</span>
      </div>

      <h1 className="hero__statement" aria-label={hero.statement.join(' ')}>
        {hero.statement.map((line, i) => (
          <span className="hero__statement-line" aria-hidden="true" key={i}>
            <span className={i % 2 ? 'is-accent' : undefined}>{line}</span>
          </span>
        ))}
      </h1>
    </section>
  )
}
