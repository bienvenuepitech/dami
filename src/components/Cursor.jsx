import { useRef } from 'react'
import { gsap, useIsoLayoutEffect, prefersReducedMotion } from '../lib/gsap'
import './Cursor.css'

/**
 * Two-part cursor: a hard dot that tracks instantly and a soft ring that
 * lags behind, swelling over anything interactive.
 */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return
    if (window.matchMedia('(hover: none)').matches) return

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })

    gsap.set([dot.current, ring.current], { autoAlpha: 0 })

    const move = (e) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 })
    }

    const INTERACTIVE = 'a, button, input, textarea, [data-cursor="grow"]'
    const over = (e) => {
      if (e.target.closest?.(INTERACTIVE))
        gsap.to(ring.current, { scale: 2.1, borderColor: 'rgba(243,169,203,.9)', duration: 0.4 })
    }
    const out = (e) => {
      if (e.target.closest?.(INTERACTIVE))
        gsap.to(ring.current, { scale: 1, borderColor: 'rgba(243,169,203,.45)', duration: 0.4 })
    }
    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 })

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerout', out)
    document.addEventListener('pointerleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerout', out)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <span className="cursor-dot" ref={dot} aria-hidden="true" />
      <span className="cursor-ring" ref={ring} aria-hidden="true" />
    </>
  )
}
