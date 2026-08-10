import { useRef, useState } from 'react'
import {
  gsap,
  Flip,
  ScrollTrigger,
  useIsoLayoutEffect,
  prefersReducedMotion,
} from '../lib/gsap'
import { filters, services } from '../data/content'
import AnimatedText from './AnimatedText'
import './Portfolio.css'

/** The mockup's project grid, carrying what she actually does. */
export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const root = useRef(null)
  const flipState = useRef(null)

  const matches = (s) => filter === 'all' || s.category === filter

  /* capture the grid geometry BEFORE React re-renders it */
  const changeFilter = (id) => {
    if (id === filter) return
    if (!prefersReducedMotion()) {
      flipState.current = Flip.getState('.pf__card', { props: 'opacity' })
    }
    setFilter(id)
  }

  /* …then let Flip animate every card from where it used to be */
  useIsoLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, {
      duration: 0.75,
      ease: 'expo.out',
      scale: true,
      absolute: true,
      stagger: 0.03,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0.82 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' }
        ),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0.82, duration: 0.35, ease: 'power2.in' }),
      onComplete: () => ScrollTrigger.refresh(),
    })
    flipState.current = null
  }, [filter])

  /* first appearance */
  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pf__card',
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '.pf__grid', start: 'top 84%', once: true },
        }
      )
      gsap.fromTo(
        '.pf__filter',
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.pf__bar', start: 'top 90%', once: true },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  const shown = services.filter(matches)

  return (
    <section id="services" className="section pf" ref={root}>
      <div className="wrap">
        <div className="kicker">
          <span className="kicker__index">07</span>
          <span className="kicker__label">How I can help</span>
        </div>

        <div className="pf__head">
          <h2 className="display pf__title">
            <AnimatedText as="span" type="chars" className="pf__title-line">
              WHAT I
            </AnimatedText>
            <AnimatedText
              as="span"
              type="chars"
              className="pf__title-line"
              delay={0.1}
            >
              DO
            </AnimatedText>
          </h2>
          <span className="pf__count">
            {shown.length} / {services.length} services
          </span>
        </div>

        <div className="pf__bar" role="tablist" aria-label="Filter services">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`pf__filter${filter === f.id ? ' is-active' : ''}`}
              onClick={() => changeFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="pf__grid">
          {shown.map((s, i) => (
            <article
              className="pf__card"
              key={s.id}
              data-flip-id={s.id}
              data-category={s.category}
            >
              <div className="pf__thumb">
                <span className="pf__index">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="pf__veil" />
                <span className="pf__hover">{s.meta}</span>
              </div>
              <div className="pf__meta">
                <h3 className="pf__name">{s.title}</h3>
                <span className="pf__tag">{s.tag}</span>
                <p className="pf__desc">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
