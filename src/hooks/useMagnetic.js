import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

/**
 * Magnetic hover: the element leans toward the cursor and springs back.
 * Pointer-coarse devices and reduced-motion users are skipped.
 */
export function useMagnetic({ strength = 0.35, scale = 1.04 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) return
    if (window.matchMedia('(hover: none)').matches) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const onEnter = () =>
      gsap.to(el, { scale, duration: 0.4, ease: 'power3.out' })
    const onLeave = () => {
      xTo(0)
      yTo(0)
      gsap.to(el, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [strength, scale])

  return ref
}
