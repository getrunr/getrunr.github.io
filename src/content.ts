// Home page and shared interface copy, in English and Spanish.
import { pick, units, type Route } from './i18n'

export type VisualKind = 'pace' | 'zones' | 'splits' | 'live' | 'devices'

export interface Chapter {
  id: string
  title: string
  lead: string
  body: string
  visual: VisualKind
  caption: string
  /** Para qué sirve cada dispositivo; si está, sustituye al pie. */
  devices?: { name: string; purpose: string }[]
  to: Route
}

export const site = {
  name: 'runr',
  tagline: pick('Run your plan. We measure the rest.', 'Corre tu plan. El resto lo medimos nosotros.'),
  availability: pick('Download on the App Store', 'Descargar en el App Store'),
}

export const ui = pick(
  {
    menu: 'menu',
    close: 'close',
    pages: 'Pages',
    scroll: 'Scroll',
    theme: 'Theme',
    dark: 'dark',
    light: 'light',
    more: 'Learn more',
    otherLang: 'Español',
    distance: 'Distance',
    pace: 'Pace',
    time: 'Time',
    routeLabel: units('Route of a ten kilometre run', 'Route of a six mile run'),
    bpm: 'bpm',
    decimal: '.',
    moving: 'On target',
    faster: 'Faster',
    notFound: 'This page does not exist.',
    home: 'Back to the home page',
    support: 'Support',
    privacy: 'Privacy',
    terms: 'Terms',
    cookies: 'Cookies',
  },
  {
    menu: 'menú',
    close: 'cerrar',
    pages: 'Páginas',
    scroll: 'Desliza',
    theme: 'Tema',
    dark: 'oscuro',
    light: 'claro',
    more: 'Saber más',
    otherLang: 'English',
    distance: 'Distancia',
    pace: 'Ritmo',
    time: 'Tiempo',
    routeLabel: units('Recorrido de una carrera de diez kilómetros', 'Recorrido de una carrera de seis millas'),
    bpm: 'ppm',
    decimal: ',',
    moving: 'En ritmo',
    faster: 'Más rápido',
    notFound: 'Esta página no existe.',
    home: 'Volver al inicio',
    support: 'Soporte',
    privacy: 'Privacidad',
    terms: 'Términos',
    cookies: 'Cookies',
  },
)

// Same order as the app's tabs (Sessions, Plans, Coach), then what surrounds them.
export const nav: { to: Route; label: string }[] = [
  { to: 'features/sessions/', label: pick('Sessions', 'Sesiones') },
  { to: 'features/plans/', label: pick('Plans', 'Planes') },
  { to: 'features/coach/', label: 'Coach' },
  { to: 'features/live-run/', label: pick('Live run', 'En carrera') },
  { to: 'features/watch-widgets/', label: pick('Watch & widgets', 'Watch y widgets') },
  { to: 'premium/', label: 'Premium' },
]

export const hero = pick(
  {
    intro: 'Runr is the running app for people who train with a plan, on iPhone and Apple Watch.',
    statement: ['Every stride', 'counts.', 'Every number', 'too.'],
  },
  {
    intro: 'Runr es la app de running para quien entrena con plan, en iPhone y Apple Watch.',
    statement: ['Cada zancada', 'cuenta.', 'Cada dato', 'también.'],
  },
)

export const manifesto = pick(
  'Running is simple. Understanding how you run should not be any harder. Runr turns GPS, heart rate and time into clear answers: how fast you are going, what it is costing you and how much you have improved.',
  'Correr es sencillo. Entender cómo corres no debería ser más difícil. Runr convierte el GPS, el pulso y el tiempo en respuestas claras: a qué ritmo vas, cuánto te está costando y cuánto has mejorado.',
)

export const route = {
  eyebrow: pick('Live', 'En directo'),
  captions: pick(
    ['Your route, distance and pace as you go.', units('Voice announcements for every kilometre and interval.', 'Voice announcements for every mile and interval.'), units('Ten kilometres. All recorded.', '6.2 miles. All recorded.')],
    ['Tu ruta, distancia y ritmo mientras corres.', units('Avisos por voz de cada kilómetro e intervalo.', 'Avisos por voz de cada milla e intervalo.'), units('Diez kilómetros. Todos registrados.', '6,2 millas. Todos registrados.')],
  ),
  totalDistance: units(10, 6.21),
  totalSeconds: 3124,
  basePace: units(312, 502),
}

export const chaptersIntro = pick(
  {
    eyebrow: 'What Runr does',
    title: ['Plan it,', 'run it,', 'understand it'],
    body: 'Every screen is made to be read at a glance, halfway through an interval or right after it, with your heart still racing.',
  },
  {
    eyebrow: 'Lo que hace Runr',
    title: ['Planifica,', 'corre,', 'entiende'],
    body: 'Cada pantalla está pensada para leerse de un vistazo, en mitad de una serie o al acabar, con el pulso todavía alto.',
  },
)

export const chapters: Chapter[] = pick<Chapter[]>(
  [
    { id: 'sessions', to: 'features/sessions/', title: 'Sessions', lead: units('Kilometre by kilometre.', 'Mile by mile.'), body: units('Every full kilometre', 'Every full mile') + ' is kept as a split, with charts of pace and heart rate over the whole distance. See where you gained time and where it slipped.', visual: 'splits', caption: units('Splits per kilometre', 'Splits per mile') },
    { id: 'plans', to: 'features/plans/', title: 'Plans', lead: 'Intervals in seconds.', body: 'Set distance, target pace and rest for each interval, or set a race goal and get a training plan for it.', visual: 'pace', caption: 'Pace curve of a session' },
    { id: 'coach', to: 'features/coach/', title: 'Coach', lead: 'What to run today.', body: 'The coach proposes a session from your recent running and adapts to your week.', visual: 'zones', caption: 'Time in each heart-rate zone' },
    { id: 'live-run', to: 'features/live-run/', title: 'Live guidance', lead: 'Faster. Slower. Spot on.', body: 'Runr compares your pace with the target and tells you, by voice and on screen, so you can keep your eyes on the road.', visual: 'live', caption: 'Target pace cues' },
    { id: 'devices', to: 'features/watch-widgets/', title: 'Watch and widgets', lead: 'On your wrist. One tap away.', body: 'Record from Apple Watch, follow from the Lock Screen and Dynamic Island, and start a run from a widget or Control Center.', visual: 'devices', caption: 'Apple Watch · iPhone · iPad · Mac (coming soon)', devices: [{ name: 'Apple Watch', purpose: 'Record your run from your wrist' }, { name: 'iPhone', purpose: 'Run with live guidance and review each session' }, { name: 'iPad', purpose: 'Explore and analyse your data' }, { name: 'Mac (coming soon)', purpose: 'Explore and analyse your data' }] },
  ],
  [
    { id: 'sessions', to: 'features/sessions/', title: 'Sesiones', lead: units('Kilómetro a kilómetro.', 'Milla a milla.'), body: units('Cada kilómetro completo', 'Cada milla completa') + ' queda como parcial, con gráficas de ritmo y pulsaciones de todo el recorrido. Mira dónde ganaste tiempo y dónde se te fue.', visual: 'splits', caption: units('Parciales por kilómetro', 'Parciales por milla') },
    { id: 'plans', to: 'features/plans/', title: 'Planes', lead: 'Series en segundos.', body: 'Define distancia, ritmo objetivo y descanso de cada intervalo, o marca una carrera y recibe un plan para prepararla.', visual: 'pace', caption: 'Curva de ritmo de una sesión' },
    { id: 'coach', to: 'features/coach/', title: 'Coach', lead: 'Qué correr hoy.', body: 'El coach propone una sesión a partir de lo que has corrido y se adapta a tu semana.', visual: 'zones', caption: 'Tiempo en cada zona de frecuencia cardiaca' },
    { id: 'live-run', to: 'features/live-run/', title: 'Guía en directo', lead: 'Más rápido. Más lento. Clavado.', body: 'Runr compara tu ritmo con el objetivo y te lo dice, por voz y en pantalla, para que no apartes la vista del camino.', visual: 'live', caption: 'Indicaciones de ritmo' },
    { id: 'devices', to: 'features/watch-widgets/', title: 'Watch y widgets', lead: 'En la muñeca. A un toque.', body: 'Registra desde el Apple Watch, síguelo en la pantalla de bloqueo y la Dynamic Island, y empieza a correr desde un widget o el Centro de control.', visual: 'devices', caption: 'Apple Watch · iPhone · iPad · Mac (próximamente)', devices: [{ name: 'Apple Watch', purpose: 'Registra tu carrera desde la muñeca' }, { name: 'iPhone', purpose: 'Corre con guía en directo y revisa cada sesión' }, { name: 'iPad', purpose: 'Explora y analiza tus datos' }, { name: 'Mac (próximamente)', purpose: 'Explora y analiza tus datos' }] },
  ],
)

export const marquee = ['iPhone', 'Apple Watch', 'Widgets', 'Live Activities']

export const outro = pick(
  { title: ['Go for', 'a run.'], body: 'Recording, splits and history are free forever.' },
  { title: ['Sal a', 'correr.'], body: 'Registrar, parciales e historial son gratis para siempre.' },
)

export const zones = pick(
  ['Recovery', 'Base', 'Tempo', 'Threshold', 'Max'],
  ['Recuperación', 'Base', 'Tempo', 'Umbral', 'Máximo'],
).map((name, i) => ({
  label: `Z${i + 1}`,
  name,
  share: [0.14, 0.38, 0.27, 0.15, 0.06][i],
  color: ['var(--color-colored-on-surface-1)', 'var(--color-colored-on-surface-2)', 'var(--color-zone-3)', 'var(--color-zone-4)', 'var(--color-zone-5)'][i],
}))

export const splits = [
  { km: 1, pace: units('5:21', '8:37'), bpm: 142, rel: 0.62 },
  { km: 2, pace: units('5:14', '8:25'), bpm: 151, rel: 0.7 },
  { km: 3, pace: units('5:09', '8:17'), bpm: 156, rel: 0.78 },
  { km: 4, pace: units('5:12', '8:22'), bpm: 158, rel: 0.74 },
  { km: 5, pace: units('4:58', '7:59'), bpm: 164, rel: 0.92 },
  { km: 6, pace: units('5:03', '8:08'), bpm: 166, rel: 0.86 },
]

export const privacy = pick(
  {
    eyebrow: 'Privacy first',
    title: 'Your data stays yours.',
    body: 'We don’t host your runs. We have no server that receives them.',
    points: [
      { title: 'On your devices', text: 'Your runs are recorded and analysed on your own devices, not on our servers.' },
      { title: 'In your account', text: 'Syncing goes through your own iCloud. We cannot read it.' },
      { title: 'No ads, no tracking', text: 'The app has no advertising or third-party analytics.' },
    ],
    note: 'To show the weather for a run, the app sends its location to Apple Weather.',
    link: 'Read the privacy policy',
  },
  {
    eyebrow: 'La privacidad primero',
    title: 'Tus datos son tuyos.',
    body: 'No alojamos tus carreras. No tenemos ningún servidor que las reciba.',
    points: [
      { title: 'En tus dispositivos', text: 'Tus carreras se registran y analizan en tus dispositivos, no en nuestros servidores.' },
      { title: 'En tu cuenta', text: 'La sincronización pasa por tu propio iCloud. No podemos leerlo.' },
      { title: 'Sin anuncios ni rastreo', text: 'La app no incluye publicidad ni analítica de terceros.' },
    ],
    note: 'Para mostrar el tiempo de una carrera, la app envía su ubicación a Apple Weather.',
    link: 'Leer la política de privacidad',
  },
)
