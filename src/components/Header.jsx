import { useState } from 'react'
import { BUSINESS, NAV_LINKS } from '../config'
import { AiGlowButton } from '../glow/AiGlowButton'
import SpotlightNav from './SpotlightNav'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-transparent">
      <nav aria-label="Main" className="mx-auto flex min-h-20 max-w-6xl items-center justify-between px-4 py-2 sm:min-h-24 sm:py-3">
        <a href="#home" className="glow-frame flex items-center rounded-2xl px-2 py-0.5" aria-label={`${BUSINESS.name}, home`}>
          <img src="/images/logo-wide-clear.webp" alt={`${BUSINESS.name}, Elegant Way`} width="1200" height="296" className="h-auto w-60 max-w-none sm:w-72 [filter:drop-shadow(0_0_0.7px_#0b5ea8)_drop-shadow(0_0_0.7px_#0b5ea8)_drop-shadow(0_0_0.4px_#0b5ea8)]" />
        </a>

        <SpotlightNav links={NAV_LINKS} />

        <div className="flex items-center gap-3">
          <div className="hidden h-[76px] w-[220px] sm:block">
            <AiGlowButton compact label="Contact us" onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })} />
          </div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="glow-frame grid h-11 w-11 place-items-center rounded-full bg-transparent text-navy lg:hidden"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <div className="px-4 pb-2 lg:hidden">
        <SpotlightNav links={NAV_LINKS} mobile />
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-sky-100 bg-white px-5 pb-6 pt-2 lg:hidden">
          <ul className="grid gap-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-full bg-[#010008] text-white shadow-sm hover:bg-[#1c1a24] px-5 py-3 text-center font-medium">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href="#quote" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-[#010008] px-5 py-3 text-center font-semibold text-white shadow-sm hover:bg-[#1c1a24]">
            Book Cleaning
          </a>
        </div>
      )}
    </header>
  )
}
