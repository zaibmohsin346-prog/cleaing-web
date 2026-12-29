import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// A glass tab bar for the top nav: the active link sits in a raised pill with a light along its top edge. Hovering
// shows a faint pill, and the pill slides to the link you choose with a slight overshoot. The active link follows the
// page as you scroll. Shown from the large-screen breakpoint up; the mobile menu is unchanged.

// mobile: a full-width row under the logo, scrolling sideways when the links don't all fit
export default function SpotlightNav({ links, mobile = false }) {
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(null)
  const [box, setBox] = useState({ left: 0, width: 0 })
  const wrap = useRef(null)
  const refs = useRef([])

  const measure = (i) => {
    const el = refs.current[i]
    const w = wrap.current
    if (!el || !w) return null
    const r = el.getBoundingClientRect()
    const wr = w.getBoundingClientRect()
    return { left: r.left - wr.left, width: r.width }
  }

  useLayoutEffect(() => {
    const b = measure(active)
    if (b) setBox(b)
  }, [active])

  useEffect(() => {
    const onResize = () => {
      const b = measure(active)
      if (b) setBox(b)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [active])

  // the active link follows the section in view
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1))
    const onScroll = () => {
      let idx = 0
      ids.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) idx = i
      })
      setActive(idx)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [links])

  const hoverBox = hover !== null && hover !== active ? measure(hover) : null

  return (
    <div
      ref={wrap}
      role="navigation"
      aria-label="Main"
      className={
        mobile
          ? 'relative flex w-full items-center gap-1 overflow-x-auto rounded-full bg-[#010008] p-1.5 shadow-sm ring-1 ring-white/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          : 'relative hidden items-center gap-1 rounded-full bg-[#010008] p-1.5 shadow-sm ring-1 ring-white/10 lg:flex'
      }
      onMouseLeave={() => setHover(null)}
    >
      {hoverBox && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-full bg-white/5 transition-[left,width] duration-500 ease-out"
          style={{ left: hoverBox.left, width: hoverBox.width }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 bottom-1.5 rounded-full bg-white/15 ring-1 ring-white/20 transition-[left,width] duration-700 ease-[cubic-bezier(.34,1.45,.64,1)]"
        style={{ left: box.left, width: box.width, boxShadow: '0 0 18px -4px rgba(150,255,220,0.45)' }}
      >
        <div className="absolute inset-x-[18%] -top-px h-[2px] rounded-full bg-[radial-gradient(closest-side,rgba(235,255,250,0.95),transparent)] blur-[0.5px]" />
      </div>
      {links.map((l, i) => (
        <a
          key={l.href}
          ref={(el) => (refs.current[i] = el)}
          href={l.href}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => setActive(i)}
          onMouseEnter={() => setHover(i)}
          className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
            i === active ? 'text-[#f6f7f6]' : 'text-[#8a8a94] hover:text-[#c9ccd4]'
          }`}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}
