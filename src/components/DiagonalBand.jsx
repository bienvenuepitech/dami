import { useRef } from 'react'
import {
  gsap,
  ScrollTrigger,
  useIsoLayoutEffect,
  prefersReducedMotion,
} from '../lib/gsap'
import { marqueeWords } from '../data/content'
import './DiagonalBand.css'

/**
 * The signature pink diagonal from the mockup, turned into a moving part:
 * it wipes open as it enters the viewport and carries an endless marquee
 * whose speed follows the scroll velocity.
 */
export default function DiagonalBand({
  words = marqueeWords,
  direction = -1,
  speed = 26,
}) {
  const root = useRef(null)
  const slab = useRef(null)
  const track = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      /* wipe open on entry */
      gsap.fromTo(
        slab.current,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 95%',
            end: 'top 50%',
            scrub: 0.6,
          },
        }
      )

      /* endless loop */
      const loop = gsap.to(track.current, {
        xPercent: direction * 50,
        duration: speed,
        ease: 'none',
        repeat: -1,
      })

      /* scroll velocity bends the loop */
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = Math.abs(gsap.utils.clamp(-3, 3, self.getVelocity() / 900))
          gsap.to(loop, { timeScale: 1 + v * 2.2, duration: 0.5, overwrite: true })
        },
      })
    }, root)

    return () => ctx.revert()
  }, [direction, speed])

  const group = (key) => (
    <span className="band__group" key={key} aria-hidden={key !== 0}>
      {words.map((w, i) => (
        <span className="band__item" key={`${key}-${i}`}>
          {w}
          <span className="band__dot" />
        </span>
      ))}
    </span>
  )

  return (
    <div className="band" ref={root}>
      <div className="band__slab" ref={slab}>
        <div className="band__track" ref={track}>
          {group(0)}
          {group(1)}
        </div>
      </div>
    </div>
  )
}
