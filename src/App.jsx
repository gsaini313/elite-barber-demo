import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { BookingProvider, BookingSection } from './components/Booking'
import { Cursor, Intro, MobileBar, Nav, ScrollProgress } from './components/Chrome'
import { About, Footer, Gallery, Hero, Marquee, Reviews, Services, Team, Visit } from './components/Sections'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  // Buttery smooth scrolling, skipped for reduced-motion users.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -70 }, autoRaf: true })
    window.__lenis = lenis
    const sync = () => {
      const locked = document.documentElement.classList.contains('modal-open') ||
        document.documentElement.classList.contains('menu-open')
      if (locked) lenis.stop()
      else lenis.start()
    }
    const mo = new MutationObserver(sync)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      mo.disconnect()
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready)
  }, [ready])

  return (
    <MotionConfig reducedMotion="user">
      <BookingProvider>
        <a href="#main" className="skip-link">Skip to content</a>
        <AnimatePresence>{!ready && <Intro onDone={done} />}</AnimatePresence>
        <ScrollProgress />
        <Cursor />
        <Nav ready={ready} />
        <main id="main">
          <Hero ready={ready} />
          <Marquee />
          <Services />
          <About />
          <Gallery />
          <Team />
          <Reviews />
          <BookingSection />
          <Visit />
        </main>
        <Footer />
        <MobileBar />
        <div className="grain" aria-hidden="true" />
      </BookingProvider>
    </MotionConfig>
  )
}
