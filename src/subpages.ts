// Copy of every page other than the home page.
import { APPLE_EULA_URL, legal } from './config'
import { pick, type Route, units } from './i18n'
import type { VisualKind } from './content'

export interface Section {
  title: string
  text?: string
  items?: string[]
  link?: { label: string; href: string }
}
export interface Subpage {
  eyebrow: string
  title: string
  lead: string
  visual?: VisualKind
  sections: Section[]
}

const owner = legal.owner || '[legal owner — to be completed]'
const email = legal.email || '[contact email — to be completed]'
const updated = pick(`Last updated ${legal.updated}`, `Última actualización: ${legal.updated}`)
const mail = legal.email ? { label: legal.email, href: `mailto:${legal.email}` } : undefined

const en: Record<Exclude<Route, ''>, Subpage> = {
  'features/sessions/': {
    eyebrow: 'Sessions', title: 'Understand every run', lead: 'Your whole history, and what happened inside each run.', visual: 'splits',
    sections: [
      { title: 'Splits', text: units('A split for every full kilometre.', 'A split for every full mile.') },
      { title: 'Charts', text: 'Pace and heart rate drawn over the whole distance.' },
      { title: 'Zones, cadence, elevation', items: ['Time in each heart-rate zone', 'Cadence', 'Elevation profile'] },
      { title: 'History', text: 'Every run, with filters and sorting, synced through your own iCloud.' },
    ],
  },
  'features/plans/': {
    eyebrow: 'Plans', title: 'Train with a plan', lead: 'From one set of intervals to a whole race preparation.', visual: 'pace',
    sections: [
      { title: 'Interval workouts', text: 'Distance, target pace and rest for every interval.' },
      { title: 'Realistic paces', text: 'Start from your last run and Runr suggests paces you can hold.' },
      { title: 'Race goals', text: 'Pick a 5K, 10K, half marathon or marathon and get a training plan for it, generated on your device with Apple Intelligence. Premium, on supported devices.' },
      { title: 'Start anywhere', text: 'Start a saved plan from the iPhone, the Apple Watch or a widget.' },
    ],
  },
  'features/coach/': {
    eyebrow: 'Coach', title: 'What to run today', lead: 'A coach that looks at what you have done before it says what comes next.', visual: 'zones',
    sections: [
      { title: 'Today', text: 'A proposed session based on your recent running.' },
      { title: 'Your week', text: 'Weekly plans that adapt to how the week actually goes.' },
      { title: 'Ask for a session', text: 'Ask the coach for the workout you want. Premium removes the limit.' },
      { title: 'Not medical advice', text: 'Coach suggestions are training guidance. Check with a doctor before starting or changing your training.' },
    ],
  },
  'features/live-run/': {
    eyebrow: 'Live run', title: 'Eyes on the road', lead: 'Everything you need while running, without stopping to look.', visual: 'live',
    sections: [
      { title: 'Live metrics', text: 'Pace, distance, heart rate and cadence.' },
      { title: 'Voice', text: units('Spoken announcements for every kilometre and interval.', 'Spoken announcements for every mile and interval.') },
      { title: 'Target pace', text: 'Faster and Slower cues against the pace you set.' },
      { title: 'Lock Screen', text: 'A Live Activity on the Lock Screen and Dynamic Island.' },
      { title: 'Music', text: 'Control what is playing in Apple Music without leaving your run.' },
    ],
  },
  'features/watch-widgets/': {
    eyebrow: 'Watch & widgets', title: 'One tap away', lead: 'Leave the phone at home, or start without opening the app.', visual: 'devices',
    sections: [
      { title: 'Apple Watch', items: ['Start and record runs from your wrist', 'Pick a saved plan on the watch', 'Always-On display with the metrics that matter'] },
      { title: 'Widgets', text: "Today's training, last run, weekly progress and race-day countdown." },
      { title: 'Controls', text: 'Start a run from the Home Screen, Lock Screen or Control Center.' },
    ],
  },
  'premium/': {
    eyebrow: 'Premium', title: 'Train further', lead: 'Recording, splits and history are free forever. Premium adds the coaching.',
    sections: [
      { title: 'What Premium adds', items: ['Goal-based training plans', 'Adaptive weekly plans', 'Unlimited AI coach', 'Pace challenges'] },
      { title: 'Plans and trial', text: 'Monthly or yearly, with a 7-day free trial. The price for your country is shown in the app before you buy.' },
      { title: 'Billing', text: 'Payment is charged to your Apple Account. The subscription renews automatically unless cancelled at least 24 hours before the period ends. Any unused part of a free trial is forfeited when you subscribe.', link: { label: 'Manage your subscriptions', href: 'https://apps.apple.com/account/subscriptions' } },
    ],
  },
  'support/': {
    eyebrow: 'Support', title: 'How can we help?', lead: 'Common questions first. If yours is not here, write to us.',
    sections: [
      { title: 'My runs do not appear', text: 'Check that Runr can read and write workouts in Settings → Health → Data Access & Devices, and that you are signed in to iCloud with iCloud Drive enabled.' },
      { title: 'Distance or pace looks wrong', text: 'Allow precise location for Runr, and wait a few seconds for a GPS signal before starting.' },
      { title: 'Cancel a subscription', text: 'Subscriptions are managed by Apple, in Settings → your name → Subscriptions.' },
      { title: 'Restore a purchase', text: 'Open the Premium screen in the app and tap Restore purchases.' },
      { title: 'Contact', text: email, link: mail },
    ],
  },
  'privacy/': {
    eyebrow: updated, title: 'Privacy Policy', lead: `${owner} is responsible for the Runr app and this website. Contact: ${email}.`,
    sections: [
      { title: 'The short version', text: 'Your runs stay on your devices and in your own iCloud. We run no server that receives them, and the app contains no advertising or third-party analytics.' },
      { title: 'What the app uses, with your permission', items: ['Health: reads and writes workouts and related measurements such as heart rate', 'Location: route, distance and pace of your runs', 'Motion: step length and cadence', 'Apple Music: shows and controls what is playing during a run', 'Notifications: reminders you turn on'] },
      { title: 'Where it is stored', text: 'On your device and, if you use iCloud, in the private database of your Apple Account. We cannot read it. Health data is not used for advertising or sold.' },
      { title: 'Services contacted', items: ['Apple iCloud, to sync your plans and runs', 'Apple Weather, which receives a location to return the weather for a run', 'Apple App Store, for purchases and to check for a newer app version'] },
      { title: 'Coach', text: "Training plans are generated on your device with Apple's on-device models." },
      { title: 'This website', text: 'It is hosted on GitHub Pages, which logs visitor IP addresses for security. If, and only if, you press Accept, we use Google Analytics for Firebase to measure which pages and sections are seen and what is clicked, which sets cookies and sends data to Google. You can change your choice at any time with the Cookies link at the foot of every page.', link: { label: 'How Google uses data', href: 'https://policies.google.com/technologies/partner-sites' } },
      { title: 'Deleting your data', text: 'Delete runs in the app or in Health, remove Runr data in your iCloud settings, and delete the app. For analytics data about this website, write to us.' },
      { title: 'Your rights', text: 'Under the GDPR you can ask to access, correct, delete or export your data, object to its processing, and complain to your supervisory authority (in Spain, the AEPD). The legal basis for website analytics is your consent.' },
    ],
  },
  'terms/': {
    eyebrow: updated, title: 'Terms and Conditions', lead: `These terms cover the Runr app and this website, provided by ${owner}.`,
    sections: [
      { title: 'Licence', text: "The app is licensed to you under Apple's standard End User License Agreement. These terms add to it.", link: { label: "Apple's standard EULA", href: APPLE_EULA_URL } },
      { title: 'Health and safety', text: 'Runr is not a medical device and gives no medical advice. Pace suggestions, plans and coach messages may be wrong or unsuitable for you. Check with a doctor before training, stop if you feel unwell, and pay attention to traffic and your surroundings. You run at your own risk.' },
      { title: 'Measurements', text: 'GPS, heart-rate and motion readings come from your devices and can be inaccurate.' },
      { title: 'Subscriptions', text: 'Premium is an auto-renewing subscription billed by Apple, monthly or yearly, with a 7-day free trial where offered. Cancel at least 24 hours before the period ends to avoid renewal. Refunds are handled by Apple.' },
      { title: 'Your use', text: 'Do not misuse the app or website, interfere with them, or copy them beyond what the law allows.' },
      { title: 'Liability', text: 'The app and website are provided as they are. To the extent the law allows, we are not liable for indirect damage or lost data. Nothing here limits your rights as a consumer or liability that cannot be limited by law.' },
      { title: 'Changes and law', text: 'We may update these terms; the date above says when. Spanish law applies, without removing the protection your country of residence gives consumers.' },
      { title: 'Contact', text: email, link: mail },
    ],
  },
}

const es: typeof en = {
  'features/sessions/': {
    eyebrow: 'Sesiones', title: 'Entiende cada carrera', lead: 'Todo tu historial, y lo que pasó dentro de cada carrera.', visual: 'splits',
    sections: [
      { title: 'Parciales', text: units('Un parcial por cada kilómetro completo.', 'Un parcial por cada milla completa.') },
      { title: 'Gráficas', text: 'Ritmo y pulsaciones en todo el recorrido.' },
      { title: 'Zonas, cadencia, altitud', items: ['Tiempo en cada zona de frecuencia cardiaca', 'Cadencia', 'Perfil de altitud'] },
      { title: 'Historial', text: 'Todas tus carreras, con filtros y orden, sincronizadas con tu iCloud.' },
    ],
  },
  'features/plans/': {
    eyebrow: 'Planes', title: 'Entrena con plan', lead: 'Desde unas series hasta la preparación de una carrera entera.', visual: 'pace',
    sections: [
      { title: 'Series', text: 'Distancia, ritmo objetivo y descanso de cada intervalo.' },
      { title: 'Ritmos realistas', text: 'Parte de tu última carrera y Runr te sugiere ritmos que puedes sostener.' },
      { title: 'Objetivos', text: 'Elige 5K, 10K, media maratón o maratón y recibe un plan, generado en tu dispositivo con Apple Intelligence. Premium, en dispositivos compatibles.' },
      { title: 'Empieza donde quieras', text: 'Inicia un plan guardado desde el iPhone, el Apple Watch o un widget.' },
    ],
  },
  'features/coach/': {
    eyebrow: 'Coach', title: 'Qué correr hoy', lead: 'Un entrenador que mira lo que has hecho antes de decirte qué toca.', visual: 'zones',
    sections: [
      { title: 'Hoy', text: 'Una sesión propuesta a partir de lo que has corrido.' },
      { title: 'Tu semana', text: 'Planes semanales que se adaptan a cómo va la semana de verdad.' },
      { title: 'Pide una sesión', text: 'Pide al coach el entrenamiento que quieres. Premium quita el límite.' },
      { title: 'No es consejo médico', text: 'Las sugerencias del coach son orientación deportiva. Consulta a un médico antes de empezar o cambiar tu entrenamiento.' },
    ],
  },
  'features/live-run/': {
    eyebrow: 'En carrera', title: 'La vista en el camino', lead: 'Todo lo que necesitas mientras corres, sin pararte a mirar.', visual: 'live',
    sections: [
      { title: 'Métricas en vivo', text: 'Ritmo, distancia, pulsaciones y cadencia.' },
      { title: 'Voz', text: units('Avisos hablados de cada kilómetro e intervalo.', 'Avisos hablados de cada milla e intervalo.') },
      { title: 'Ritmo objetivo', text: 'Indicaciones de Más rápido y Más lento respecto al ritmo que marcas.' },
      { title: 'Pantalla de bloqueo', text: 'Una Live Activity en la pantalla de bloqueo y la Dynamic Island.' },
      { title: 'Música', text: 'Controla lo que suena en Apple Music sin salir de la carrera.' },
    ],
  },
  'features/watch-widgets/': {
    eyebrow: 'Watch y widgets', title: 'A un toque', lead: 'Deja el móvil en casa, o empieza sin abrir la app.', visual: 'devices',
    sections: [
      { title: 'Apple Watch', items: ['Empieza y registra carreras desde la muñeca', 'Elige un plan guardado en el reloj', 'Pantalla siempre activa con las métricas que importan'] },
      { title: 'Widgets', text: 'Entrenamiento de hoy, última carrera, progreso semanal y cuenta atrás de la carrera.' },
      { title: 'Controles', text: 'Empieza a correr desde la pantalla de inicio, la de bloqueo o el Centro de control.' },
    ],
  },
  'premium/': {
    eyebrow: 'Premium', title: 'Entrena más lejos', lead: 'Registrar, parciales e historial son gratis para siempre. Premium añade el entrenador.',
    sections: [
      { title: 'Qué incluye Premium', items: ['Planes por objetivo', 'Planes semanales adaptables', 'Coach de IA ilimitado', 'Retos de ritmo'] },
      { title: 'Planes y prueba', text: 'Mensual o anual, con 7 días de prueba gratis. La app muestra el precio de tu país antes de comprar.' },
      { title: 'Facturación', text: 'El pago se carga en tu cuenta de Apple. La suscripción se renueva sola salvo que la canceles al menos 24 horas antes de que termine el periodo. La parte no usada de la prueba se pierde al suscribirte.', link: { label: 'Gestionar tus suscripciones', href: 'https://apps.apple.com/account/subscriptions' } },
    ],
  },
  'support/': {
    eyebrow: 'Soporte', title: '¿En qué te ayudamos?', lead: 'Primero las preguntas frecuentes. Si la tuya no está, escríbenos.',
    sections: [
      { title: 'No aparecen mis carreras', text: 'Comprueba que Runr puede leer y escribir entrenamientos en Ajustes → Salud → Acceso a datos y dispositivos, y que has iniciado sesión en iCloud con iCloud Drive activado.' },
      { title: 'La distancia o el ritmo no cuadran', text: 'Permite la ubicación precisa a Runr y espera unos segundos a tener señal GPS antes de empezar.' },
      { title: 'Cancelar la suscripción', text: 'Las suscripciones las gestiona Apple, en Ajustes → tu nombre → Suscripciones.' },
      { title: 'Restaurar una compra', text: 'Abre la pantalla Premium en la app y pulsa Restaurar compras.' },
      { title: 'Contacto', text: email, link: mail },
    ],
  },
  'privacy/': {
    eyebrow: updated, title: 'Política de privacidad', lead: `${owner} es responsable de la app Runr y de esta web. Contacto: ${email}.`,
    sections: [
      { title: 'En resumen', text: 'Tus carreras se quedan en tus dispositivos y en tu iCloud. No tenemos ningún servidor que las reciba, y la app no incluye publicidad ni analítica de terceros.' },
      { title: 'Lo que usa la app, con tu permiso', items: ['Salud: lee y escribe entrenamientos y medidas relacionadas como la frecuencia cardiaca', 'Ubicación: ruta, distancia y ritmo', 'Movimiento: longitud de zancada y cadencia', 'Apple Music: muestra y controla lo que suena durante la carrera', 'Notificaciones: los recordatorios que actives'] },
      { title: 'Dónde se guarda', text: 'En tu dispositivo y, si usas iCloud, en la base de datos privada de tu cuenta de Apple. No podemos leerla. Los datos de salud no se usan para publicidad ni se venden.' },
      { title: 'Servicios a los que se conecta', items: ['Apple iCloud, para sincronizar planes y carreras', 'Apple Weather, que recibe una ubicación para devolver el tiempo de una carrera', 'Apple App Store, para las compras y para comprobar si hay una versión nueva'] },
      { title: 'Coach', text: 'Los planes de entrenamiento se generan en tu dispositivo con los modelos locales de Apple.' },
      { title: 'Esta web', text: 'Se aloja en GitHub Pages, que registra las direcciones IP por seguridad. Solo si pulsas Aceptar usamos Google Analytics para Firebase para medir qué páginas y secciones se ven y en qué se pulsa, lo que instala cookies y envía datos a Google. Puedes cambiar tu decisión en cualquier momento con el enlace Cookies al pie de cada página.', link: { label: 'Cómo usa Google los datos', href: 'https://policies.google.com/technologies/partner-sites' } },
      { title: 'Borrar tus datos', text: 'Borra carreras en la app o en Salud, elimina los datos de Runr en los ajustes de iCloud y borra la app. Para los datos de analítica de la web, escríbenos.' },
      { title: 'Tus derechos', text: 'Según el RGPD puedes pedir acceso, rectificación, supresión o portabilidad, oponerte al tratamiento y reclamar ante la autoridad de control (en España, la AEPD). La base legal de la analítica web es tu consentimiento.' },
    ],
  },
  'terms/': {
    eyebrow: updated, title: 'Términos y condiciones', lead: `Estas condiciones regulan la app Runr y esta web, ofrecidas por ${owner}.`,
    sections: [
      { title: 'Licencia', text: 'La app se licencia bajo el contrato estándar de Apple (EULA). Estas condiciones lo complementan.', link: { label: 'EULA estándar de Apple', href: APPLE_EULA_URL } },
      { title: 'Salud y seguridad', text: 'Runr no es un producto sanitario ni da consejo médico. Los ritmos, planes y mensajes del coach pueden ser erróneos o no adecuados para ti. Consulta a un médico antes de entrenar, para si te encuentras mal y presta atención al tráfico y a tu entorno. Corres bajo tu responsabilidad.' },
      { title: 'Mediciones', text: 'Las lecturas de GPS, pulso y movimiento proceden de tus dispositivos y pueden ser inexactas.' },
      { title: 'Suscripciones', text: 'Premium es una suscripción con renovación automática facturada por Apple, mensual o anual, con 7 días de prueba cuando se ofrezca. Cancela al menos 24 horas antes de que termine el periodo para evitar la renovación. Los reembolsos los gestiona Apple.' },
      { title: 'Uso', text: 'No hagas un uso indebido de la app o la web, no interfieras en ellas ni las copies más allá de lo que permita la ley.' },
      { title: 'Responsabilidad', text: 'La app y la web se ofrecen tal cual. En lo que permita la ley, no respondemos de daños indirectos ni de pérdida de datos. Nada limita tus derechos como consumidor ni la responsabilidad que la ley no permita limitar.' },
      { title: 'Cambios y ley aplicable', text: 'Podemos actualizar estas condiciones; la fecha indica cuándo. Se aplica la ley española, sin privarte de la protección al consumidor de tu país de residencia.' },
      { title: 'Contacto', text: email, link: mail },
    ],
  },
}

export const subpages = pick(en, es)
