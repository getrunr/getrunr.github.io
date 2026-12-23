import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { prefersReducedMotion } from '../motion/ease'

// Punto que sigue al puntero y crece sobre los elementos interactivos.
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current!
    if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    gsap.set(el, { xPercent: -50, yPercent: -50 })
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })

    const move = (e: PointerEvent) => {
      el.classList.add('is-visible')
      x(e.clientX)
      y(e.clientY)
      const target = (e.target as Element | null)?.closest?.('a, button, [data-cursor]')
      el.classList.toggle('is-active', Boolean(target))
    }
    const leave = () => el.classList.remove('is-visible')
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <div className="cursor" ref={ref} aria-hidden="true" />
}
