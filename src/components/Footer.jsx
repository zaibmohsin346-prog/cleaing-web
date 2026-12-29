import { BUSINESS, NAV_LINKS } from '../config'

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-sky-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-2xl bg-white px-4 py-3">
            <img src="/images/logo-wide.webp" alt={`${BUSINESS.name}, Elegant Way`} width="1200" height="296" className="h-auto w-64 max-w-none" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">Professional cleaning for homes and workplaces across {BUSINESS.city}.</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Phone: <a className="underline hover:text-white" href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a></li>
            <li>WhatsApp: <a className="underline hover:text-white" href={`https://wa.me/${BUSINESS.whatsappNumber}`} target="_blank" rel="noopener noreferrer">{BUSINESS.phoneDisplay}</a></li>
            <li>Email: <span className="text-sky-200">{BUSINESS.email}</span></li>
            <li>Opening hours: <span className="text-sky-200">{BUSINESS.openingHours}</span></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white">Navigate</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><a className="hover:text-white" href={l.href}>{l.label}</a></li>
            ))}
            <li><a className="hover:text-white" href="#quote">Get a quote</a></li>
            <li><a className="hover:text-white" href="#faq">FAQ</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-sky-200 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>
            We use your details only to respond to your enquiry.
            <span className="ml-1 text-sky-300">[PRIVACY POLICY: to be confirmed by the business owner before launch.]</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
