import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { identity } from '../data/content'
import './Preloader.css'

/**
 * Loading curtain: a counter climbs to 100 while a pink bar tracks it,
 * then two diagonal panels slice the screen open onto the hero.
 */
export default function Preloader({ onComplete }) {
  const root = useRef(null)
  const counter = useRef(null)
  const bar = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(root.current, { display: 'none' })
      onComplete?.()
      return
    }

    const ctx = gsap.context(() => {
      const count = { v: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.()
          gsap.set(root.current, { display: 'none' })
        },
      })

      tl.to(count, {
        v: 100,
        duration: 1.9,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counter.current)
            counter.current.textContent = String(Math.round(count.v)).padStart(3, '0')
        },
      })
        .to(bar.current, { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
        .to('.preloader__word', {
          yPercent: -120,
          duration: 0.7,
          stagger: 0.06,
          ease: 'expo.in',
        })
        .to(
          ['.preloader__track', '.preloader__counter'],
          { autoAlpha: 0, duration: 0.45, ease: 'power2.out' },
          '<'
        )
        .to(
          '.preloader__panel',
          {
            yPercent: (i) => (i === 0 ? -140 : 140),
            duration: 1.05,
            ease: 'expo.inOut',
            stagger: 0.06,
          },
          '-=0.35'
        )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div className="preloader" ref={root}>
      <div className="preloader__panel" />
      <div className="preloader__panel" />
      <div className="preloader__content">
        <div className="preloader__line">
          <span className="preloader__word">{identity.short}</span>
        </div>
        <div className="preloader__line preloader__line--role">
          <span className="preloader__word">{identity.role}</span>
        </div>
        <div className="preloader__track">
          <span className="preloader__bar" ref={bar} />
        </div>
        <span className="preloader__counter" ref={counter}>
          000
        </span>
      </div>
    </div>
  )
}
