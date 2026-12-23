import { site, ui } from '../content'
import { APP_STORE_URL } from '../config'
import { href } from '../i18n'
import type { Subpage } from '../subpages'
import { Visual } from '../visuals'
import { Footer } from './Footer'

export function Page({ page }: { page: Subpage | null }) {
  if (!page) {
    return (
      <main className="page">
        <h1 className="page__title">404</h1>
        <p className="page__lead">{ui.notFound}</p>
        <a className="page__cta" href={href('')}>{ui.home}</a>
        <Footer />
      </main>
    )
  }
  return (
    <main className="page">
      <span className="eyebrow">{page.eyebrow}</span>
      <h1 className="page__title">{page.title}</h1>
      <p className="page__lead">{page.lead}</p>
      {page.visual && <Visual kind={page.visual} />}
      <div className="page__sections">
        {page.sections.map((s) => (
          <section className="page__section" key={s.title}>
            <h2>{s.title}</h2>
            <div>
              {s.text && <p>{s.text}</p>}
              {s.items && (
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {s.link && <a className="page__link" href={s.link.href}>{s.link.label}</a>}
            </div>
          </section>
        ))}
      </div>
      <a className="page__cta" href={APP_STORE_URL}>{site.availability}</a>
      <Footer />
    </main>
  )
}
