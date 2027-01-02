import { useEffect, useRef } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import FAQ from './components/FAQ'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import QuoteForm from './components/QuoteForm'
import Reviews from './components/Reviews'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import { initReveal } from './lib/reveal'

export default function App() {
  useEffect(() => initReveal(), [])
  const camRef = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const el = camRef.current
      if (!el) return
      const y = window.scrollY
      const zoom = 1 + Math.min(y / 2400, 0.14)
      const drift = Math.min(y / 30, 60)
      el.style.transform = `translate3d(0, ${-drift}px, 0) scale(${zoom})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <>
      <video
        ref={camRef}
        className="fixed inset-0 -z-10 h-full w-full object-cover will-change-transform"
        src="/video/hero.mp4"
        poster="/images/hero-window-cleaning.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="fixed inset-0 -z-10 bg-white/35" aria-hidden="true" />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <WhyChooseUs />
        <HowItWorks />
        <Gallery />
        <Reviews />
        <About />
        <QuoteForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
