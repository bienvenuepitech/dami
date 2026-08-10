import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import AnimatedText from './AnimatedText'
import './Timeline.css'

/** Education / Experience — the spine draws itself as you scroll it. */
export default function Timeline({ id, index, label, title, items }) {
  const root = useRef(null)
  const line = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.tl__list',
            start: 'top 78%',
            end: 'bottom 72%',
            scrub: 0.5,
          },
        }
      )

      gsap.utils.toArray('.tl__item').forEach((item) => {
        gsap
          .timeline({
            scrollTrigger: { trigger: item, start: 'top 82%', once: true },
          })
          .fromTo(
            item.querySelector('.tl__dot'),
            { scale: 0 },
            { scale: 1, duration: 0.7, ease: 'back.out(3)' }
          )
          .fromTo(
            item.querySelectorAll('.tl__date, .tl__title, .tl__desc'),
            { y: 26, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: 'expo.out',
            },
            0.05
          )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id={id} className="section tl" ref={root}>
      <div className="wrap">
        <div className="kicker">
          <span className="kicker__index">{index}</span>
          <span className="kicker__label">{label}</span>
        </div>

        <h2 className="display tl__heading">
          <AnimatedText as="span" type="chars">
            {title}
          </AnimatedText>
        </h2>

        <div className="tl__list">
          <span className="tl__spine">
            <span className="tl__spine-fill" ref={line} />
          </span>
          {items.map((item) => (
            <article className="tl__item" key={item.title}>
              <span className="tl__dot" />
              <span className="tl__date">{item.date}</span>
              <h3 className="tl__title">{item.title}</h3>
              <p className="tl__desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
