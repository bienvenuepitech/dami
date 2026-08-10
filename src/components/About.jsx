import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { about, images, identity } from '../data/content'
import AnimatedText from './AnimatedText'
import './About.css'

export default function About() {
  const root = useRef(null)
  const frame = useRef(null)
  const swap = useRef(null)
  const img = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      /* frame opens, image un-zooms */
      gsap
        .timeline({
          scrollTrigger: { trigger: frame.current, start: 'top 82%', once: true },
        })
        .fromTo(
          frame.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out' }
        )
        .fromTo(
          img.current,
          { scale: 1.3 },
          { scale: 1, duration: 1.8, ease: 'expo.out' },
          0
        )

      /* slow parallax inside the frame */
      gsap.fromTo(
        '.about__plate',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: frame.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      /* principles */
      gsap.fromTo(
        '.about__principle',
        { x: -24, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.about__principles',
            start: 'top 88%',
            once: true,
          },
        }
      )

      /* outfit swap on hover */
      const el = frame.current
      const enter = () =>
        gsap.to(swap.current, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'expo.out',
        })
      const leave = () =>
        gsap.to(swap.current, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 0.7,
          ease: 'expo.inOut',
        })
      el.addEventListener('pointerenter', enter)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointerenter', enter)
        el.removeEventListener('pointerleave', leave)
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section about" ref={root}>
      <div className="wrap">
        <div className="kicker">
          <span className="kicker__index">04</span>
          <span className="kicker__label">Get to know her</span>
        </div>

        <div className="about__layout">
          <div className="about__figure">
            <div className="about__frame" ref={frame}>
              <div className="about__plate">
                <img
                  ref={img}
                  className="about__img"
                  src={images.black}
                  alt={identity.fullName}
                />
              </div>
              <div className="about__swap" ref={swap}>
                <div className="about__plate">
                  <img className="about__img" src={images.pink} alt="" aria-hidden="true" />
                </div>
              </div>
              <span className="portrait__grade" />
            </div>

            {/* rotating seal */}
            <div className="about__seal" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path
                    id="sealPath"
                    d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
                  />
                </defs>
                <text>
                  {/* keep this short — it must fit the circle exactly once */}
                  <textPath href="#sealPath" startOffset="0">
                    ENGLISH • CUSTOMER CARE • SALES •
                  </textPath>
                </text>
              </svg>
              <span className="about__seal-dot" />
            </div>
          </div>

          <div className="about__body">
            <h2 className="display about__title">
              <AnimatedText as="span" type="chars">
                ABOUT ME
              </AnimatedText>
            </h2>
            <AnimatedText as="p" type="words" className="about__text">
              {about.paragraph}
            </AnimatedText>
            <ul className="about__principles">
              {about.principles.map((p) => (
                <li className="about__principle" key={p}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
