import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { toc } from '../data/content'
import { useScrollTo } from '../hooks/useSmoothScroll'
import AnimatedText from './AnimatedText'
import MagneticPill from './MagneticPill'
import './TableOfContents.css'

export default function TableOfContents() {
  const root = useRef(null)
  const scrollTo = useScrollTo()

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.toc__pill',
        { y: 40, autoAlpha: 0, scale: 0.9 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.9,
          ease: 'back.out(1.7)',
          stagger: { each: 0.07, from: 'start' },
          scrollTrigger: { trigger: '.toc__cols', start: 'top 85%', once: true },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="toc" className="section toc" ref={root}>
      <div className="wrap">
        <div className="kicker">
          <span className="kicker__index">01</span>
          <span className="kicker__label">Creative Presentation</span>
        </div>

        <div className="toc__layout">
          <div className="toc__cols">
            {toc.map((col, ci) => (
              <div
                className={`toc__col${ci === 1 ? ' toc__col--offset' : ''}`}
                key={ci}
              >
                {col.map(({ id, label }) => (
                  <MagneticPill
                    key={id}
                    as="a"
                    href={`#${id}`}
                    className={`toc__pill ${ci === 1 ? 'pill--solid' : 'pill--outline'}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(`#${id}`, -70)
                    }}
                  >
                    {label}
                  </MagneticPill>
                ))}
              </div>
            ))}
          </div>

          <h2 className="display toc__title">
            <AnimatedText as="span" type="chars" className="toc__title-line">
              TABLE OF
            </AnimatedText>
            <AnimatedText
              as="span"
              type="chars"
              className="toc__title-line"
              delay={0.12}
            >
              CONTENTS
            </AnimatedText>
          </h2>
        </div>
      </div>
    </section>
  )
}
