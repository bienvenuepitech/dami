import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { splitChars } from '../lib/split'
import { identity } from '../data/content'
import { useScrollTo } from '../hooks/useSmoothScroll'
import './ThankYou.css'

export default function ThankYou() {
  const root = useRef(null)
  const title = useRef(null)
  const scrollTo = useScrollTo()

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const chars = splitChars(title.current)
      gsap.fromTo(
        chars,
        { yPercent: 130, rotate: 10 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.05,
          scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
        }
      )
      gsap.fromTo(
        '.ty__fade',
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 65%', once: true },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <footer id="thank-you" className="ty" ref={root}>
      <div className="wrap ty__inner">
        <div className="kicker ty__kicker">
          <span className="kicker__index">09</span>
          <span className="kicker__label">Creative Presentation</span>
        </div>

        <h2 className="display display--tilt display--shadow ty__title" ref={title}>
          THANK YOU
        </h2>

        <p className="ty__lead ty__fade">
          Thank you for reading. I would love to hear about the role or the
          learner you have in mind.
        </p>

        <div className="ty__meta ty__fade">
          <span>{identity.short}</span>
          <span className="ty__handle">{identity.locationShort}</span>
        </div>

        <button
          className="ty__top ty__fade"
          onClick={() => scrollTo('#hero')}
          aria-label="Back to top"
        >
          Back to top
          <span className="ty__arrow">↑</span>
        </button>

        <span className="ty__credit ty__fade">
          © {new Date().getFullYear()} {identity.fullName} — built with React,
          GSAP &amp; Lenis
        </span>
      </div>
    </footer>
  )
}
