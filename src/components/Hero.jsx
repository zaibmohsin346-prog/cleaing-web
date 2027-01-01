import { useEffect, useRef, useState } from 'react'
import WhatsAppButton from './WhatsAppButton'

const PARTS = [
  { text: 'A Fresher Home. ', className: '' },
  { text: 'A Cleaner Dubai.', className: 'text-sky' },
]
const TOTAL = PARTS.reduce((n, p) => n + p.text.length, 0)

function TypedText() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(TOTAL)
      return
    }
    if (count >= TOTAL) return
    const t = setTimeout(() => setCount((c) => c + 1), 55)
    return () => clearTimeout(t)
  }, [count])

  let left = count
  const done = count >= TOTAL
  return (
    <>
      {PARTS.map((p, i) => {
        const take = Math.max(0, Math.min(p.text.length, left))
        left -= p.text.length
        return take > 0 ? <span key={i} className={p.className}>{p.text.slice(0, take)}</span> : null
      })}
      <span
        className={`ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-sky align-middle ${done ? 'animate-pulse' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}

export default function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layers = ref.current ? ref.current.querySelectorAll('[data-explode]') : []
    let frame = 0
    const update = () => {
      frame = 0
      const top = ref.current ? ref.current.getBoundingClientRect().top : 0
      const e = Math.max(0, Math.min(1, -top / 500))
      layers.forEach((el) => {
        const k = Number(el.dataset.explode)
        el.style.transform = `translate3d(0, ${k * e * 34}px, 0)`
      })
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
    <section ref={ref} id="home" className="relative flex min-h-[calc(100svh-5rem)] w-full items-center bg-transparent">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 backdrop-blur-[4px] [mask-image:radial-gradient(ellipse_at_30%_50%,transparent_28%,black_75%),linear-gradient(to_bottom,transparent_0%,black_25%,black_70%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-image:radial-gradient(ellipse_at_30%_50%,transparent_28%,black_75%),linear-gradient(to_bottom,transparent_0%,black_25%,black_70%,transparent_100%)] [-webkit-mask-composite:source-in]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(255,244,220,0.18),transparent_60%),radial-gradient(ellipse_at_85%_15%,rgba(255,255,255,0.12),transparent_50%),linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0.06)_25%,rgba(0,0,0,0.28)_70%,rgba(0,0,0,0)_100%)]" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:py-24">
        <div className="glow-frame w-fit max-w-[36rem] rounded-3xl px-6 py-5">
          <p data-explode="-1" className="glow-frame inline-block rounded-full px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-sky">Elegant Way · Dubai</p>
          <h1 className="glow-frame mt-3 inline-block rounded-2xl px-4 py-2 !font-sans text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-navy sm:text-6xl lg:text-7xl">
            <span aria-hidden="true"><TypedText /></span>
            <span className="sr-only">A Fresher Home. A Cleaner Dubai.</span>
          </h1>
          <p data-explode="1" className="mt-6 max-w-xl text-lg leading-relaxed text-navy-soft">
            Casa Fresca Cleaning provides careful, professional cleaning for apartments, villas, offices and move-in or move-out homes across Dubai.
          </p>
          <div data-explode="2" className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="glow-frame inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-navy-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300">
              Get a Quote
            </a>
            <WhatsAppButton label="Chat on WhatsApp" message="Hello Casa Fresca Cleaning, I would like to enquire about a cleaning service." />
          </div>
        </div>

      </div>
    </section>
  )
}
