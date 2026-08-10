import { useRef, useState } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { identity, socials } from '../data/content'
import AnimatedText from './AnimatedText'
import MagneticPill from './MagneticPill'
import './Contact.css'

export default function Contact() {
  const root = useRef(null)
  const [sent, setSent] = useState(false)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact__field, .contact__row',
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.contact__grid',
            start: 'top 82%',
            once: true,
          },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const { name, email, message } = form.elements
    const subject = encodeURIComponent(`Message from ${name.value}`)
    const body = encodeURIComponent(
      `${message.value}\n\n— ${name.value} (${email.value})`
    )
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`
    setSent(true)
    gsap.fromTo(
      '.contact__sent',
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }
    )
  }

  return (
    <section id="contact" className="section contact" ref={root}>
      <div className="wrap">
        <div className="kicker">
          <span className="kicker__index">08</span>
          <span className="kicker__label">Let's work together</span>
        </div>

        <h2 className="display contact__title">
          <AnimatedText as="span" type="chars">
            CONTACT
          </AnimatedText>
        </h2>

        <div className="contact__grid">
          <div className="contact__info">
            <p className="contact__row contact__lead">
              Looking for someone for customer support, student support or
              English tutoring? Write to me — I answer every message myself.
            </p>
            <a
              href={`mailto:${identity.email}`}
              className="contact__row contact__mail"
            >
              {identity.email}
            </a>
            <div className="contact__row contact__phones">
              <a href={`tel:${identity.phoneNG.replace(/\s/g, '')}`}>
                {identity.phoneNG} <span>Nigeria</span>
              </a>
              <a href={`tel:${identity.phoneBJ.replace(/\s/g, '')}`}>
                {identity.phoneBJ} <span>Benin</span>
              </a>
            </div>
            <span className="contact__row contact__place">{identity.location}</span>
            <div className="contact__row contact__socials">
              {socials.map((s) => (
                <MagneticPill
                  as="a"
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="pill--ghost contact__social"
                  strength={0.25}
                >
                  {s.label}
                </MagneticPill>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={onSubmit}>
            <label className="contact__field">
              <input type="text" name="name" placeholder=" " required />
              <span className="contact__label">Your name</span>
              <span className="contact__underline" />
            </label>
            <label className="contact__field">
              <input type="email" name="email" placeholder=" " required />
              <span className="contact__label">Your email</span>
              <span className="contact__underline" />
            </label>
            <label className="contact__field">
              <textarea name="message" rows="4" placeholder=" " required />
              <span className="contact__label">How can I help?</span>
              <span className="contact__underline" />
            </label>
            <MagneticPill
              as="button"
              type="submit"
              className="pill--solid contact__submit"
              strength={0.3}
            >
              Send message
            </MagneticPill>
            {sent && (
              <span className="contact__sent">
                Your mail app is opening — see you in the inbox.
              </span>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
