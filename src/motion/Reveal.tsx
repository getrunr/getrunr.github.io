import { useRef, type ElementType } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { Words } from './Words'
import { EASE, STAGGER, prefersReducedMotion } from './ease'

// Texto que entra palabra a palabra desde debajo de su máscara al llegar al viewport.
export function Reveal({ text, as = 'p', className, delay = 0 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(ref.current!.querySelectorAll('.wi'), {
        yPercent: 115,
        duration: 1.1,
        ease: EASE.out,
        stagger: STAGGER.words,
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className="reveal">
      <Words as={as} text={text} className={className} />
    </div>
  )
}
