import { useEffect, useRef, useState } from 'react'
import {
  gsap,
  ScrollTrigger,
  useIsoLayoutEffect,
  prefersReducedMotion,
} from '../lib/gsap'
import { nav, identity } from '../data/content'
import { useLenis, useScrollTo } from '../hooks/useSmoothScroll'
import './Nav.css'

export default function Nav() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const overlay = useRef(null)
  const progress = useRef(null)
  const lenis = useLenis()
  const scrollTo = useScrollTo()

  /* show past the hero + scrollspy + progress bar */
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'bottom 90px',
        onEnter: () => setVisible(true),
        onLeaveBack: () => setVisible(false),
      })

      nav.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => self.isActive && setActive(id),
        })
      })

      gsap.to(progress.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      })
    })
    return () => ctx.revert()
  }, [])

  /* mobile overlay */
  useEffect(() => {
    if (!overlay.current) return
    const links = overlay.current.querySelectorAll('.nav__mobile-link')
    const reduced = prefersReducedMotion()

    if (open) {
      lenis?.stop()
      gsap.set(overlay.current, { display: 'flex' })
      if (reduced) return
      gsap
        .timeline()
        .fromTo(
          overlay.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.inOut' }
        )
        .fromTo(
          links,
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: 'expo.out' },
          '-=0.35'
        )
    } else {
      lenis?.start()
      if (reduced) {
        gsap.set(overlay.current, { display: 'none' })
        return
      }
      gsap.to(overlay.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.6,
        ease: 'expo.inOut',
        onComplete: () => gsap.set(overlay.current, { display: 'none' }),
      })
    }
  }, [open, lenis])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    scrollTo(`#${id}`, -70)
  }

  return (
    <>
      <span className="nav__progress" ref={progress} />

      <header
        ref={root}
        className={`nav${visible ? ' is-visible' : ''}${open ? ' is-open' : ''}`}
      >
        <a href="#hero" className="nav__brand" onClick={(e) => go(e, 'hero')}>
          {identity.name}
          <span className="nav__brand-dot" />
        </a>

        <nav className="nav__links" aria-label="Sections">
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav__link${active === id ? ' is-active' : ''}`}
              onClick={(e) => go(e, id)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav__cta" onClick={(e) => go(e, 'contact')}>
          Let's talk
        </a>

        <button
          className={`nav__burger${open ? ' is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>

      <div className="nav__mobile" ref={overlay}>
        <nav className="nav__mobile-list">
          {nav.map(({ id, label }, i) => (
            <a
              key={id}
              href={`#${id}`}
              className="nav__mobile-link"
              onClick={(e) => go(e, id)}
            >
              <span className="nav__mobile-index">0{i + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <span className="nav__mobile-handle">{identity.handle}</span>
      </div>
    </>
  )
}
