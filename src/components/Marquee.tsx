import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { marquee } from '../content'
import { prefersReducedMotion } from '../motion/ease'

// Cinta infinita cuya velocidad y sentido responden a la velocidad del scroll.
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const loop = gsap.to('.marquee__track', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 })
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 250)
          const direction = Math.sign(v || 1)
          loop.timeScale(Math.abs(v) > 1 ? v : direction)
          gsap.to(loop, { timeScale: direction, duration: 0.8, ease: 'power2.out', overwrite: true })
        },
      })
    },
    { scope: ref },
  )

  const items = [...marquee, ...marquee, ...marquee, ...marquee]
  return (
    <div className="marquee" data-view="marquee" ref={ref} aria-label={marquee.join(', ')}>
      <div className="marquee__track" aria-hidden="true">
        {items.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
