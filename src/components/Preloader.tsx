import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { EASE, prefersReducedMotion } from '../motion/ease'

export function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const [gone, setGone] = useState(false)

  useGSAP(
    () => {
      const finish = () => {
        setGone(true)
        onDone()
      }
      if (prefersReducedMotion()) return finish()

      const progress = { value: 0 }
      gsap
        .timeline({ onComplete: finish })
        .to(progress, {
          value: 100,
          duration: 1.5,
          ease: 'power2.inOut',
          onUpdate: () => {
            count.current!.textContent = String(Math.round(progress.value)).padStart(3, '0')
          },
        })
        .to('.preloader__dot', { scale: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to('.preloader__dot', { scale: 60, duration: 0.9, ease: EASE.inOut })
        .to('.preloader__count', { autoAlpha: 0, duration: 0.3 }, '<')
        .to(ref.current, { autoAlpha: 0, duration: 0.4 }, '-=0.15')
    },
    { scope: ref },
  )

  if (gone) return null
  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <span className="preloader__dot" />
      <span className="preloader__count" ref={count}>
        000
      </span>
    </div>
  )
}
