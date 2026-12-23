import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { route, ui } from '../content'
import { units } from '../i18n'
import { prefersReducedMotion } from '../motion/ease'
import { contours, elevations } from '../visuals/contours'

const PATH =
  'M 70 470 C 160 380, 140 260, 250 230 S 420 300, 470 210 S 520 80, 640 100 S 800 170, 780 280 S 640 380, 720 460 S 880 520, 930 400'

const clock = (seconds: number) => {
  const s = Math.round(seconds)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}
const pace = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`

// Escena fijada: el scroll "corre" la ruta. El trazo se dibuja, el punto avanza
// y las métricas crecen con el mismo progreso.
export function RouteScene() {
  const ref = useRef<HTMLElement>(null)
  const path = useRef<SVGPathElement>(null)
  const runner = useRef<SVGGElement>(null)
  const km = useRef<HTMLSpanElement>(null)
  const time = useRef<HTMLSpanElement>(null)
  const rhythm = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const line = path.current!
      const length = line.getTotalLength()
      const captions = gsap.utils.toArray<HTMLElement>('.route__caption')

      const render = (p: number) => {
        line.style.strokeDasharray = `${length}`
        line.style.strokeDashoffset = `${length * (1 - p)}`
        const point = line.getPointAtLength(length * p)
        runner.current!.setAttribute('transform', `translate(${point.x} ${point.y})`)
        km.current!.textContent = (route.totalDistance * p).toFixed(2).replace('.', ui.decimal)
        time.current!.textContent = clock(route.totalSeconds * p)
        rhythm.current!.textContent = p === 0 ? '–:––' : pace(route.basePace + Math.sin(p * 14) * 9 - p * 6)
        const active = Math.min(captions.length - 1, Math.floor(p * captions.length))
        captions.forEach((c, i) => c.classList.toggle('is-active', i === active))
      }

      if (prefersReducedMotion()) return render(1)
      render(0)
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => render(self.progress),
      })
      gsap.from('.route__map', {
        scale: 0.86,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'top top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section className="route" data-view="route_scene" ref={ref}>
      <div className="route__sticky">
        <span className="eyebrow route__eyebrow">
          <span className="live-dot" />
          {route.eyebrow}
        </span>

        <svg className="route__map" viewBox="0 0 1000 600" role="img" aria-label={ui.routeLabel}>
          <defs>
            <linearGradient id="route-gradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--metric-distance-1)" />
              <stop offset="0.5" stopColor="var(--metric-distance-2)" />
              <stop offset="1" stopColor="var(--metric-distance-3)" />
            </linearGradient>
            {/* El mapa se desvanece hacia los bordes para no competir con el texto. */}
            <radialGradient id="route-fade">
              <stop offset="0.45" stopColor="white" />
              <stop offset="1" stopColor="black" />
            </radialGradient>
            <mask id="route-mask" maskUnits="userSpaceOnUse" x="-200" y="-60" width="1400" height="720">
              <rect x="-200" y="-60" width="1400" height="720" fill="url(#route-fade)" />
            </mask>
          </defs>
          <g className="route__contours" mask="url(#route-mask)" aria-hidden="true">
            {contours.map((c, i) => (
              <path key={i} d={c.d} className={c.major ? 'route__contour route__contour--major' : 'route__contour'} />
            ))}
            {elevations.map((e) => (
              <text key={e.metres} x={e.x} y={e.y}>{units(`${e.metres} m`, `${Math.round((e.metres * 3.28084) / 10) * 10} ft`)}</text>
            ))}
          </g>
          <path d={PATH} className="route__ghost" />
          <path d={PATH} className="route__line" ref={path} stroke="url(#route-gradient)" />
          <g ref={runner}>
            <circle r="22" className="route__halo" />
            <circle r="9" className="route__runner" />
          </g>
        </svg>

        <dl className="route__hud">
          <div>
            <dt>{ui.distance}</dt>
            <dd>
              <span ref={km}>0{ui.decimal}00</span> <small>{units('km', 'mi')}</small>
            </dd>
          </div>
          <div>
            <dt>{ui.pace}</dt>
            <dd>
              <span ref={rhythm}>–:––</span> <small>{units('/km', '/mi')}</small>
            </dd>
          </div>
          <div>
            <dt>{ui.time}</dt>
            <dd>
              <span ref={time}>00:00</span>
            </dd>
          </div>
        </dl>

        <div className="route__captions">
          {route.captions.map((caption) => (
            <p className="route__caption" key={caption}>
              {caption}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
