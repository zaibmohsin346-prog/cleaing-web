import { useEffect } from 'react'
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
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import { initReveal } from './lib/reveal'

export default function App() {
  useEffect(() => initReveal(), [])
  return (
    <>
      <video
        className="fixed inset-0 -z-10 h-full w-full object-cover"
        src="/video/hero.mp4"
        poster="/images/hero-window-cleaning.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="fixed inset-0 -z-10 bg-white/60" aria-hidden="true" />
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
