// GitHub Pages has no rewrites: write a real index.html per page and language, with its own metadata.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const origin = 'https://getrunr.github.io'
const pages = JSON.parse(readFileSync('src/pages.json', 'utf8'))
const shell = readFileSync('dist/index.html', 'utf8')
const url = (lang, route) => `${origin}${lang === 'es' ? '/es/' : '/'}${route}`
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// What a crawler reads before the app runs: heading, summary and links. React replaces it.
const fallback = (lang, [title, description]) =>
  `<main class="sr-only"><h1>${escape(title)}</h1><p>${escape(description)}</p><nav><ul>${Object.entries(pages)
    .map(([to, meta]) => `<li><a href="${url(lang, to).slice(origin.length)}">${escape(meta[lang][0])}</a></li>`)
    .join('')}</ul></nav></main>`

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
    .replace('<div id="root"></div>', `<div id="root">${fallback(lang, [title, description])}</div>`)
    .replace(
      '</head>',
      `  <meta name="apple-itunes-app" content="app-id=1627313100" />
    <link rel="alternate" hreflang="x-default" href="${url('en', route)}" />
    ${route === '' ? `<script type="application/ld+json">${JSON.stringify(app(lang, description))}</script>` : ''}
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
    <meta property="og:image:alt" content="Runr: run your plan, we measure the rest" />
    <meta name="twitter:card" content="summary_large_image" />`,
    )

const urls = []
for (const [route, meta] of Object.entries(pages)) {
  for (const lang of ['en', 'es']) {
    const dir = `dist/${lang === 'es' ? 'es/' : ''}${route}`
    mkdirSync(dir, { recursive: true })
    const out = html(lang, route, meta[lang])
    if (!out.includes('rel="canonical"')) throw new Error(`metadata not written for ${dir}`)
    writeFileSync(`${dir}index.html`, out)
    urls.push(url(lang, route))
  }
}
writeFileSync('dist/404.html', html('en', '', pages[''].en).replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>'))
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`${urls.length} pages written`)
