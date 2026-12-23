import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { splits, ui, zones, type VisualKind } from '../content'
import { units } from '../i18n'
import { EASE, STAGGER, prefersReducedMotion } from '../motion/ease'

// Cada visual recibe su propio contenedor como scope y declara una animación
// de entrada. El trigger es siempre el propio visual.
function useEnter(build: (root: HTMLDivElement) => void) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!prefersReducedMotion()) build(ref.current!)
    },
    { scope: ref },
  )
  return ref
}

const enterAt = (trigger: Element) => ({ trigger, start: 'top 78%' })

function PaceVisual() {
  const ref = useEnter((root) => {
    const line = root.querySelector<SVGPathElement>('.pace__line')!
    const length = line.getTotalLength()
    gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
    gsap
      .timeline({ scrollTrigger: { trigger: root, start: 'top 80%', end: 'center 45%', scrub: 0.5 } })
      .to(line, { strokeDashoffset: 0, ease: 'none' })
      .from('.pace__area', { autoAlpha: 0, ease: 'none' }, 0.35)
      .from('.pace__tag', { autoAlpha: 0, y: 12, ease: 'none', duration: 0.2 }, 0.8)
  })
  const d = 'M 0 150 C 40 150, 60 96, 110 104 S 170 136, 220 92 S 290 40, 340 66 S 400 118, 450 74 S 520 20, 600 44'
  return (
    <div className="visual pace" ref={ref}>
      <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="pace-gradient" x1="0" x2="1">
            <stop offset="0" stopColor="var(--metric-pace-1)" />
            <stop offset="0.5" stopColor="var(--metric-pace-2)" />
            <stop offset="1" stopColor="var(--metric-pace-3)" />
          </linearGradient>
          <linearGradient id="pace-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--metric-pace-2)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--metric-pace-2)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[50, 100, 150].map((y) => (
          <line key={y} x1="0" x2="600" y1={y} y2={y} className="pace__grid" />
        ))}
        <path className="pace__area" d={`${d} L 600 200 L 0 200 Z`} fill="url(#pace-fill)" />
        <path className="pace__line" d={d} stroke="url(#pace-gradient)" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="pace__tag">
        {units('4:58', '7:59')} <small>{units('/km', '/mi')}</small>
      </span>
    </div>
  )
}

function ZonesVisual() {
  const ref = useEnter((root) => {
    gsap.from('.zones__bar', {
      scaleY: 0,
      duration: 1.2,
      ease: EASE.out,
      stagger: STAGGER.items,
      scrollTrigger: enterAt(root),
    })
    gsap.from('.zones__meta', { autoAlpha: 0, y: 10, duration: 0.6, stagger: STAGGER.items, delay: 0.3, scrollTrigger: enterAt(root) })
  })
  const max = Math.max(...zones.map((z) => z.share))
  return (
    <div className="visual zones" ref={ref}>
      {zones.map((z) => (
        <div className="zones__col" key={z.label}>
          <div className="zones__track">
            <span className="zones__bar" style={{ height: `${(z.share / max) * 100}%`, background: z.color }} />
          </div>
          <div className="zones__meta">
            <strong>{z.label}</strong>
            <span>{Math.round(z.share * 100)}%</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function SplitsVisual() {
  const ref = useEnter((root) => {
    const tl = gsap.timeline({ scrollTrigger: enterAt(root) })
    tl.from('.splits__row', { autoAlpha: 0, x: -24, duration: 0.8, ease: EASE.out, stagger: STAGGER.items }).from(
      '.splits__fill',
      { scaleX: 0, duration: 1, ease: EASE.out, stagger: STAGGER.items },
      0.15,
    )
  })
  return (
    <div className="visual splits" ref={ref}>
      {splits.map((s) => (
        <div className="splits__row" key={s.km}>
          <span className="splits__km">{s.km}</span>
          <span className="splits__bar">
            <span className="splits__fill" style={{ width: `${s.rel * 100}%` }} />
          </span>
          <span className="splits__pace">{s.pace}</span>
          <span className="splits__bpm">{s.bpm} {ui.bpm}</span>
        </div>
      ))}
    </div>
  )
}

function LiveVisual() {
  const ref = useEnter((root) => {
    const clockEl = root.querySelector<HTMLElement>('.live__clock')!
    const state = { t: 754 }
    const paint = () => {
      const s = Math.floor(state.t)
      clockEl.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
    }
    // On pace, drops behind the target ("faster"), catches up.
    gsap
      .timeline({ repeat: -1, scrollTrigger: { trigger: root, start: 'top 85%', toggleActions: 'play pause resume pause' } })
      .set(root, { '--paused': 0 })
      .fromTo('.live__runner', { left: '0%' }, { left: '46%', duration: 2.2, ease: 'power2.out' })
      .to(state, { t: '+=6', duration: 2.2, ease: 'power2.out', onUpdate: paint }, '<')
      .to(root, { '--paused': 1, duration: 0.35 })
      .to({}, { duration: 1.6 })
      .to(root, { '--paused': 0, duration: 0.35 })
      .to('.live__runner', { left: '100%', duration: 2.2, ease: 'power2.in' })
      .to(state, { t: '+=6', duration: 2.2, ease: 'power2.in', onUpdate: paint }, '<')
      .to('.live__runner', { autoAlpha: 0, duration: 0.2 })
      .set('.live__runner', { left: '0%' })
      .to('.live__runner', { autoAlpha: 1, duration: 0.2 })
  })
  return (
    <div className="visual live" ref={ref}>
      <div className="live__head">
        <span className="live__clock">12:34</span>
        <span className="live__badge live__badge--run">{ui.moving}</span>
        <span className="live__badge live__badge--pause">{ui.faster}</span>
      </div>
      <div className="live__track">
        <span className="live__stop" />
        <span className="live__runner" />
      </div>
    </div>
  )
}

function DevicesVisual() {
  const ref = useEnter((root) => {
    // Parallax: cada pantalla se mueve a una velocidad distinta.
    gsap.utils.toArray<HTMLElement>('.device').forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 30 + i * 18 },
        { y: -(16 + i * 10), ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
    gsap.from('.device__icon', { scale: 0, duration: 1, ease: EASE.out, stagger: STAGGER.items, scrollTrigger: enterAt(root) })
  })
  return (
    <div className="visual devices" ref={ref} aria-hidden="true">
      {(['watch', 'phone', 'tablet', 'mac'] as const).map((kind) => (
        <div className={`device device--${kind}`} key={kind}>
          <img className="device__icon" src="/icon.png" alt="" width={180} height={180} />
        </div>
      ))}
    </div>
  )
}

const registry: Record<VisualKind, () => ReactNode> = {
  pace: PaceVisual,
  zones: ZonesVisual,
  splits: SplitsVisual,
  live: LiveVisual,
  devices: DevicesVisual,
}

export function Visual({ kind }: { kind: VisualKind }) {
  const Component = registry[kind]
  return <Component />
}
