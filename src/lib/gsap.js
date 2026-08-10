import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { useLayoutEffect, useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger, Flip)

/** Signature easing of the whole site — matches the CSS --ease token. */
export const EASE = 'expo.out'
export const EASE_SOFT = 'power3.out'

/** SSR-safe layout effect (no warning if this is ever pre-rendered). */
export const useIsoLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* dev-only handles, handy for tweaking timings from the console */
if (import.meta.env?.DEV && typeof window !== 'undefined') {
  window.gsap = gsap
  window.ScrollTrigger = ScrollTrigger
}

export { gsap, ScrollTrigger, Flip }
