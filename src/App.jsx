import { useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { SmoothScrollProvider, useLenis } from './hooks/useSmoothScroll'
import { education, experience } from './data/content'

import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import DiagonalBand from './components/DiagonalBand'
import TableOfContents from './components/TableOfContents'
import Introduction from './components/Introduction'
import Skills from './components/Skills'
import About from './components/About'
import Timeline from './components/Timeline'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import ThankYou from './components/ThankYou'

function Site() {
  const [ready, setReady] = useState(false)
  const lenis = useLenis()

  /* hold the page still while the curtain is up */
  useEffect(() => {
    if (!lenis) return
    if (ready) lenis.start()
    else lenis.stop()
  }, [ready, lenis])

  /* images change layout height — recalculate every trigger once loaded */
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    const t = setTimeout(refresh, 1200)
    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t)
    }
  }, [])

  return (
    <>
      <Preloader onComplete={() => setReady(true)} />
      <Cursor />
      <Nav />

      <main className="app">
        <Hero ready={ready} />
        <DiagonalBand direction={-1} />
        <TableOfContents />
        <DiagonalBand direction={1} speed={32} />
        <Introduction />
        <DiagonalBand direction={-1} speed={30} />
        <Skills />
        <About />
        <DiagonalBand direction={1} speed={28} />
        <Timeline
          id="education"
          index="05"
          label="Where it started"
          title="EDUCATION"
          items={education}
        />
        <Timeline
          id="experience"
          index="06"
          label="Where I've worked"
          title="EXPERIENCE"
          items={experience}
        />
        <DiagonalBand direction={-1} speed={24} />
        <Portfolio />
        <Contact />
        <ThankYou />
      </main>
    </>
  )
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Site />
    </SmoothScrollProvider>
  )
}
