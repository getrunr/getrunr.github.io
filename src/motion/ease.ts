// Vocabulario de movimiento compartido: toda la web usa las mismas curvas y
// los mismos desfases para que se sienta como una sola pieza.
export const EASE = {
  out: 'expo.out',
  inOut: 'expo.inOut',
  soft: 'power3.out',
} as const

export const STAGGER = { words: 0.045, items: 0.08 } as const

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
