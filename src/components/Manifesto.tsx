import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { manifesto } from '../content'
import { Words } from '../motion/Words'
import { prefersReducedMotion } from '../motion/ease'

// El texto se "enciende" palabra a palabra al ritmo del scroll.
export function Manifesto() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '.wi',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 60%', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <section className="manifesto" data-view="manifesto" ref={ref}>
      <Words as="p" className="manifesto__text" text={manifesto} />
    </section>
  )
}
