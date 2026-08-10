import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { skills, about } from '../data/content'
import AnimatedText from './AnimatedText'
import MagneticPill from './MagneticPill'
import './Skills.css'

export default function Skills() {
  const root = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills__pill',
        { y: 46, autoAlpha: 0, scale: 0.86 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.85,
          ease: 'back.out(1.6)',
          stagger: { each: 0.055, from: 'random' },
          scrollTrigger: { trigger: '.skills__grid', start: 'top 85%', once: true },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" className="section skills" ref={root}>
      <div className="wrap skills__layout">
        <div className="skills__head">
          <div className="kicker">
            <span className="kicker__index">03</span>
            <span className="kicker__label">Toolbox</span>
          </div>
          <h2 className="display skills__title">
            <AnimatedText as="span" type="chars" className="skills__title-line">
              PERSONAL
            </AnimatedText>
            <AnimatedText
              as="span"
              type="chars"
              className="skills__title-line"
              delay={0.1}
            >
              SKILL
            </AnimatedText>
          </h2>
          <p className="skills__note">{about.note}</p>
        </div>

        <div className="skills__grid">
          {skills.map((skill) => (
            <MagneticPill
              as="span"
              key={skill}
              className="skills__pill pill--solid"
              strength={0.22}
              scale={1.06}
            >
              {skill}
            </MagneticPill>
          ))}
        </div>
      </div>
    </section>
  )
}
