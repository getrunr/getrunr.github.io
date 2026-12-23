import { privacy } from '../content'
import { href } from '../i18n'
import { Reveal } from '../motion/Reveal'

export function Privacy() {
  return (
    <section className="privacy" id="privacy" data-view="privacy">
      <p className="privacy__eyebrow">{privacy.eyebrow}</p>
      <Reveal as="h2" className="privacy__title" text={privacy.title} />
      <Reveal as="p" className="privacy__body" text={privacy.body} />
      <ul className="privacy__points">
        {privacy.points.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ul>
      <p className="privacy__note">{privacy.note}</p>
      <a className="page__link" href={href('privacy/')}>{privacy.link}</a>
    </section>
  )
}
