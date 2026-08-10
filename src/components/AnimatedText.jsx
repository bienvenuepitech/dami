import { useRef } from 'react'
import { gsap, ScrollTrigger, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import { splitChars, splitWords } from '../lib/split'

/**
 * Scroll-triggered type reveal.
 * `type="chars"` for display headlines, `"words"` for body copy.
 */
export default function AnimatedText({
  as: Tag = 'p',
  children,
  type = 'words',
  className = '',
  stagger,
  delay = 0,
  duration = 1.1,
  start = 'top 85%',
  ...rest
}) {
  const ref = useRef(null)

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) return

    let ctx
    let cancelled = false

    document.fonts.ready.then(() => {
      if (cancelled || !ref.current) return
      ctx = gsap.context(() => {
        const units = type === 'chars' ? splitChars(el) : splitWords(el)
        gsap.set(units, { yPercent: 115, rotate: type === 'chars' ? 4 : 0 })
        gsap.to(units, {
          yPercent: 0,
          rotate: 0,
          duration,
          delay,
          ease: 'expo.out',
          stagger: stagger ?? (type === 'chars' ? 0.04 : 0.015),
          scrollTrigger: { trigger: el, start, once: true },
        })
      }, el)
      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [type, delay, duration, stagger, start])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
