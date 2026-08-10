import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'

const LenisContext = createContext(null)

/**
 * Lenis drives the scroll, GSAP's ticker drives Lenis, and every
 * ScrollTrigger updates from Lenis' own scroll event — one single
 * rAF loop for the whole page, zero jitter between the two engines.
 */
export function SmoothScrollProvider({ children }) {
  const [lenis, setLenis] = useState(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      lerp: 0.09,
    })

    lenisRef.current = instance
    setLenis(instance)
    if (import.meta.env?.DEV) window.lenis = instance

    instance.on('scroll', ScrollTrigger.update)

    const raf = (time) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(raf)
      instance.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [])

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  )
}

export const useLenis = () => useContext(LenisContext)

/** Anchor navigation that goes through Lenis (falls back to native). */
export function useScrollTo() {
  const lenis = useLenis()
  return (target, offset = 0) => {
    const el =
      typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return
    if (lenis) {
      lenis.scrollTo(el, { offset, duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
