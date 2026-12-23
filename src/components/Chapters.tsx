import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { chapters, chaptersIntro, ui, type Chapter } from '../content'
import { href } from '../i18n'
import { Reveal } from '../motion/Reveal'
import { EASE, prefersReducedMotion } from '../motion/ease'
import { Visual } from '../visuals'

function ChapterSection({ chapter, index }: { chapter: Chapter; index: number }) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.chapter__rule', {
        scaleX: 0,
        duration: 1.4,
        ease: EASE.inOut,
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
      gsap.from('.chapter__num span', {
        yPercent: 100,
        duration: 1.2,
        ease: EASE.out,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
      gsap.from('.chapter__figure', {
        y: 60,
        autoAlpha: 0,
        duration: 1.2,
        ease: EASE.out,
        scrollTrigger: { trigger: '.chapter__figure', start: 'top 90%' },
      })
    },
    { scope: ref },
  )

  return (
    <section className="chapter" id={chapter.id} data-view={`chapter_${chapter.id}`} ref={ref}>
      <span className="chapter__rule" aria-hidden="true" />
      <div className="chapter__aside">
        <span className="chapter__num" aria-hidden="true">
          <span>{index + 1}</span>
        </span>
        <Reveal as="h2" className="chapter__title" text={chapter.title} />
      </div>
      <div className="chapter__body">
        <Reveal as="p" className="chapter__lead" text={chapter.lead} />
        <Reveal as="p" className="chapter__text" text={chapter.body} delay={0.15} />
        <a className="page__link" href={href(chapter.to)}>
          {ui.more}<span className="sr-only">: {chapter.title}</span>
        </a>
        <figure className="chapter__figure">
          <Visual kind={chapter.visual} />
          <figcaption>
            {chapter.devices ? (
              <dl className="device-list">
                {chapter.devices.map((d) => (
                  <div key={d.name}>
                    <dt>{d.name}</dt>
                    <dd>{d.purpose}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              chapter.caption
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export function Chapters() {
  return (
    <div className="chapters">
      <header className="chapters__intro" data-view="chapters_intro">
        <span className="eyebrow">{chaptersIntro.eyebrow}</span>
        <h2 className="chapters__title" aria-label={chaptersIntro.title.join(' ')}>
          {chaptersIntro.title.map((line, i) => (
            <Reveal as="span" key={line} text={line} delay={i * 0.08} />
          ))}
        </h2>
        <Reveal as="p" className="chapters__body" text={chaptersIntro.body} />
      </header>
      {chapters.map((chapter, i) => (
        <ChapterSection chapter={chapter} index={i} key={chapter.id} />
      ))}
    </div>
  )
}
