// GitHub Pages has no rewrites: write a real index.html per page and language, with its own metadata.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const origin = 'https://getrunr.github.io'
const pages = JSON.parse(readFileSync('src/pages.json', 'utf8'))
const shell = readFileSync('dist/index.html', 'utf8')
const url = (lang, route) => `${origin}${lang === 'es' ? '/es/' : '/'}${route}`
// The app's own copy, loaded through Vite once per language so the static HTML says what the page says.
async function copy(lang) {
  const server = await createServer({
    mode: 'production',
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
  })
  // What i18n.ts reads from the browser, only while the copy loads.
  const fake = {
    location: { pathname: lang === 'es' ? '/es/' : '/' },
    document: { documentElement: {} },
    navigator: { language: lang === 'es' ? 'es-ES' : 'en-GB' },
  }
  const saved = Object.keys(fake).map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)])
  for (const [name, value] of Object.entries(fake)) Object.defineProperty(globalThis, name, { value, configurable: true, writable: true })
  try {
    return { content: await server.ssrLoadModule('/src/content.ts'), subpages: (await server.ssrLoadModule('/src/subpages.ts')).subpages }
  } finally {
    for (const [name, descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor)
      else delete globalThis[name]
    }
    await server.close()
  }
}
const copies = { en: await copy('en'), es: await copy('es') }

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// What a crawler reads before the app runs: heading, summary and links. React replaces it.
const block = (title, text = '', items = []) =>
  `<h2>${escape(title)}</h2>${text ? `<p>${escape(text)}</p>` : ''}${items.length ? `<ul>${items.map((x) => `<li>${escape(x)}</li>`).join('')}</ul>` : ''}`

const body = (lang, route) => {
  const { content, subpages } = copies[lang]
  if (route) {
    const page = subpages[route]
    return `<h1>${escape(page.title)}</h1><p>${escape(page.lead)}</p>${page.sections.map((x) => block(x.title, x.text, x.items)).join('')}`
  }
  return [
    `<h1>${escape(content.hero.statement.join(' '))}</h1><p>${escape(content.hero.intro)}</p><p>${escape(content.manifesto)}</p>`,
    block(content.privacy.title, content.privacy.body, content.privacy.points.map((x) => `${x.title}. ${x.text}`)),
    `<p>${escape(content.privacy.note)}</p>`,
    ...content.chapters.map((x) => block(x.title, x.body, x.devices?.map((d) => `${d.name}: ${d.purpose}`))),
  ].join('')
}

const fallback = (lang, route) =>
  `<main class="sr-only">${body(lang, route)}<nav><ul>${Object.entries(pages)
    .map(([to, meta]) => `<li><a href="${url(lang, to).slice(origin.length)}">${escape(meta[lang][0])}</a></li>`)
    .join('')}</ul></nav></main>`

// Tells search engines the name of the site, and where each page sits in it.
const data = (lang, route, [title]) =>
  route === ''
    ? { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Runr', alternateName: 'Runr running app', url: url(lang, ''), inLanguage: lang }
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Runr', item: url(lang, '') },
          { '@type': 'ListItem', position: 2, name: title, item: url(lang, route) },
        ],
      }
const jsonLd = (value) => `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, '\\u003c')}</script>`

const app = (lang, description) => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Runr',
  description,
  url: url(lang, ''),
  image: `${origin}/icon.png`,
  operatingSystem: 'iOS 26, watchOS 26',
  applicationCategory: 'HealthApplication',
  installUrl: 'https://apps.apple.com/app/id1627313100',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
})

// Google Search Console ownership token, from the Pages environment.
const verification = process.env.GOOGLE_SITE_VERIFICATION

const html = (lang, route, [title, description]) =>
  shell
    .replace('<div id="root"></div>', () => `<div id="root">${fallback(lang, route)}</div>`)
    .replace(
      '</head>',
      `  <meta name="apple-itunes-app" content="app-id=1627313100" />
    <link rel="alternate" hreflang="x-default" href="${url('en', route)}" />
    ${jsonLd(data(lang, route, [title]))}
    ${route === '' ? jsonLd(app(lang, description)) : ''}
    ${verification ? `<meta name="google-site-verification" content="${escape(verification)}" />` : ''}
  </head>`,
    )
    // holds the first paint until the app has rendered, so transitions never show a blank page
    .replace('<script type="module"', '<script type="module" blocking="render"')
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<title>.*<\/title>/, `<title>${escape(title)}</title>`)
    .replace(
      '<meta name="description" content="" />',
      `<meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${url(lang, route)}" />
    <link rel="alternate" hreflang="en" href="${url('en', route)}" />
    <link rel="alternate" hreflang="es" href="${url('es', route)}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${url(lang, route)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Runr" />
    <meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_US'}" />
    <meta property="og:image" content="${origin}/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${lang === 'es' ? 'Runr: corre tu plan, el resto lo medimos nosotros' : 'Runr: run your plan, we measure the rest'}" />
    <meta name="twitter:card" content="summary_large_image" />`,
    )

for (const [route, meta] of Object.entries(pages)) {
  for (const lang of ['en', 'es']) {
    const dir = `dist/${lang === 'es' ? 'es/' : ''}${route}`
    mkdirSync(dir, { recursive: true })
    const out = html(lang, route, meta[lang])
    if (!out.includes('rel="canonical"')) throw new Error(`metadata not written for ${dir}`)
    writeFileSync(`${dir}index.html`, out)
  }
}
writeFileSync('dist/404.html', html('en', '', pages[''].en).replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>'))
const entry = (route, lang) =>
  `  <url><loc>${url(lang, route)}</loc>${['en', 'es'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(l, route)}"/>`).join('')}</url>`
const entries = Object.keys(pages).flatMap((route) => ['en', 'es'].map((lang) => entry(route, lang)))
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`${entries.length} pages written`)
