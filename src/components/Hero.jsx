import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { splitChars } from '../lib/split'
import { identity, images, hero as heroContent } from '../data/content'
import { useScrollTo } from '../hooks/useSmoothScroll'
import './Hero.css'

const WORD = heroContent.word

/**
 * Mockup hero.
 * The portrait sits in the background; PORTFOLIO runs on top of it.
 * Over the dark ground the letters are solid pink — the moment they cross
 * the photo they turn transparent and only the outline remains.
 *
 * Two identical type layers do it, wearing complementary masks whose seam
 * is measured from the photo's real box (--cut-l / --cut-r) so it stays
 * exact at every viewport size.
 */
export default function Hero({ ready }) {
  const root = useRef(null)
  const stage = useRef(null)
  const fill = useRef(null)
  const outline = useRef(null)
  const photo = useRef(null)
  const img = useRef(null)
  const scrollTo = useScrollTo()

  /* ---------- fit the word to the column, then lock the
       transparent window onto the photo ---------- */
  useIsoLayoutEffect(() => {
    /* real painted width of the word, split into chars or not */
    const textWidth = (el) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      return range.getBoundingClientRect().width
    }

    const measure = () => {
      if (!photo.current || !fill.current || !stage.current) return
      const box = stage.current.getBoundingClientRect()
      if (!box.width) return

      /* 1. scale the type until PORTFOLIO spans the column exactly */
      const current = parseFloat(getComputedStyle(fill.current).fontSize)
      const w = textWidth(fill.current)
      if (w > 0) {
        const target = (box.width / w) * current
        if (Math.abs(target - current) > 0.5) {
          stage.current.style.setProperty('--hero-size', `${target}px`)
        }
      }

      /* 2. window where the letters go transparent = the photo's box */
      const p = photo.current.getBoundingClientRect()
      const t = fill.current.getBoundingClientRect()
      const pad = p.width * 0.04 // let the seam breathe past her silhouette
      const l = ((p.left - pad - t.left) / t.width) * 100
      const r = ((p.right + pad - t.left) / t.width) * 100
      stage.current.style.setProperty('--cut-l', `${gsap.utils.clamp(0, 100, l)}%`)
      stage.current.style.setProperty('--cut-r', `${gsap.utils.clamp(0, 100, r)}%`)
    }

    measure()
    const ro = new ResizeObserver(measure)
    if (stage.current) ro.observe(stage.current)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    img.current?.addEventListener('load', measure)

    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  /* ---------- hidden state, before first paint ---------- */
  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const chars = [...splitChars(fill.current), ...splitChars(outline.current)]
      gsap.set(chars, { yPercent: 118, rotate: 5 })
      gsap.set(photo.current, { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set('.hero__meta > *', { autoAlpha: 0, yPercent: 130 })
      gsap.set('.hero__cue', { autoAlpha: 0, y: 16 })
    }, root)
    return () => ctx.revert()
  }, [])

  /* ---------- entrance (waits for the preloader) ---------- */
  useIsoLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const chars = [...splitChars(fill.current), ...splitChars(outline.current)]
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(
          '.hero__eyebrow',
          { yPercent: 130, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1 }
        )
        .to(photo.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7 }, 0)
        .fromTo(img.current, { scale: 1.18 }, { scale: 1, duration: 2.2 }, 0)
        .to(chars, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.055 }, 0.35)
        .to(
          '.hero__meta > *',
          { autoAlpha: 1, yPercent: 0, duration: 1.1, stagger: 0.1 },
          1.1
        )
        .to('.hero__cue', { autoAlpha: 1, y: 0, duration: 0.9 }, 1.5)
    }, root)

    return () => ctx.revert()
  }, [ready])

  /* ---------- scroll parallax + pointer drift ---------- */
  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
        .to('.hero__title', { yPercent: -24, ease: 'none' }, 0)
        .to(photo.current, { yPercent: 8, ease: 'none' }, 0)
        .to(img.current, { scale: 1.07, ease: 'none' }, 0)
        .to('.hero__glow', { scale: 1.25, opacity: 0.4, ease: 'none' }, 0)
        .to('.hero__meta', { yPercent: -70, opacity: 0.15, ease: 'none' }, 0)

      /* the whole composition drifts as one block, so the seam between
         the solid and the outlined letters never breaks */
      if (!window.matchMedia('(hover: none)').matches) {
        const block = gsap.quickTo(['.hero__title', '.hero__photo'], 'x', {
          duration: 1.2,
          ease: 'power3',
        })
        const glow = gsap.quickTo('.hero__glow', 'x', { duration: 1.7, ease: 'power3' })
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          block(nx * 16)
          glow(nx * 46)
        }
        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="hero" ref={root}>
      <span className="hero__glow" aria-hidden="true" />

      {/* background layer — the portrait */}
      <div className="hero__photo" ref={photo}>
        <img
          ref={img}
          className="hero__img"
          src={images.blackCut}
          alt={`${identity.fullName}, designer`}
          fetchpriority="high"
        />
      </div>

      <div className="wrap hero__inner">
        <div className="hero__top">
          <span className="hero__eyebrow">{heroContent.eyebrow}</span>
        </div>

        <div className="hero__stage" ref={stage}>
          {/* solid everywhere except across the photo */}
          <h1 className="hero__title hero__title--fill" ref={fill}>
            {WORD}
          </h1>
          {/* outline only, and only across the photo */}
          <span
            className="hero__title hero__title--outline"
            aria-hidden="true"
            ref={outline}
          >
            {WORD}
          </span>
        </div>

        <div className="hero__meta">
          <span className="hero__name">{identity.fullName}</span>
          <span className="hero__handle">{identity.locationShort}</span>
        </div>

        <button
          className="hero__cue"
          onClick={() => scrollTo('#toc')}
          aria-label="Scroll to contents"
        >
          <span>Scroll</span>
          <span className="hero__cue-line" />
        </button>
      </div>
    </section>
  )
}
