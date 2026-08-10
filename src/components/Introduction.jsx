import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { splitChars } from '../lib/split'
import { identity, images, intro } from '../data/content'
import AnimatedText from './AnimatedText'
import './Introduction.css'

/**
 * Full-bleed editorial band.
 * As you scroll through it a seam travels across the portrait and the
 * black suit becomes the pink one — the two shoots read as one shot.
 */
export default function Introduction() {
  const root = useRef(null)
  const over = useRef(null)
  const seam = useRef(null)
  const media = useRef(null)
  const title = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      /* ---- outfit wipe, scrubbed ---- */
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.8,
          },
        })
        .fromTo(
          over.current,
          { clipPath: 'inset(0% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 100%)', ease: 'none' },
          0
        )
        .fromTo(
          seam.current,
          { left: '0%', autoAlpha: 0 },
          { left: '100%', autoAlpha: 1, ease: 'none' },
          0
        )

      /* ---- parallax on both plates ---- */
      gsap.fromTo(
        '.intro__img',
        { yPercent: -8, scale: 1.14 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      /* ---- band opens like a shutter ---- */
      gsap.fromTo(
        media.current,
        { clipPath: 'inset(50% 0% 50% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
        }
      )

      /* ---- tilted title: chars drop in, then drift on scroll ---- */
      const chars = splitChars(title.current)
      gsap.fromTo(
        chars,
        { yPercent: 120, rotate: 8 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.035,
          scrollTrigger: { trigger: root.current, start: 'top 62%', once: true },
        }
      )
      gsap.fromTo(
        title.current,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="introduction" className="intro" ref={root}>
      <div className="intro__stage">
        <div className="intro__band">
          <div className="intro__media" ref={media}>
            <img
              className="intro__img intro__img--under"
              src={images.pink}
              alt=""
              aria-hidden="true"
            />
            <div className="intro__over" ref={over}>
              <img
                className="intro__img"
                src={images.black}
                alt={`${identity.fullName} portrait`}
              />
            </div>
            <span className="intro__seam" ref={seam} />
          </div>
          <span className="intro__tag">{identity.fullName}</span>
        </div>

        <h2 className="intro__title display display--tilt" ref={title}>
          INTRODUCTION
        </h2>
      </div>

      <div className="wrap intro__bio-wrap">
        <div className="kicker">
          <span className="kicker__index">02</span>
          <span className="kicker__label">Nice to meet you</span>
        </div>
        <AnimatedText as="p" type="words" className="intro__bio">
          {intro}
        </AnimatedText>
      </div>
    </section>
  )
}
