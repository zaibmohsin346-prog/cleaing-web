import { useState } from 'react'
import { BUSINESS } from '../config'
import { AiGlowButton } from '../glow/AiGlowButton'
import SectionHeading from './SectionHeading'
import WhatsAppButton from './WhatsAppButton'

const CARD = 'rounded-3xl border border-sky-100 bg-white p-8 shadow-sm'

export default function Contact() {
  const [open, setOpen] = useState(false)
  const options = [
    { label: 'Call us', detail: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneTel}` },
    { label: 'WhatsApp', detail: 'Message us now', href: `https://wa.me/${BUSINESS.whatsappNumber}`, external: true },
    { label: 'Contact us', detail: 'Send a quote request', href: '#quote' },
  ]
  return (
    <section id="contact" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Contact us" title="We are here to help">
          Call, message or email us, or send a quote request and we will reply.
        </SectionHeading>

        <div className="relative mx-auto mb-12 flex w-[220px] flex-col items-center">
          <div className="h-[76px] w-[220px]">
            <AiGlowButton compact label="Contact us" onClick={() => setOpen((o) => !o)} />
          </div>
          {open && (
            <ul className="mt-4 w-full overflow-hidden rounded-2xl border border-sky-100 bg-white text-left shadow-sm">
              {options.map((o) => (
                <li key={o.label} className="border-b border-sky-100 last:border-b-0">
                  <a
                    href={o.href}
                    {...(o.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-3 hover:bg-ice focus:outline-none focus-visible:bg-ice"
                  >
                    <span className="block font-semibold text-navy">{o.label}</span>
                    <span className="block text-sm text-navy-soft">{o.detail}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className={CARD}>
            <h3 className="text-lg font-semibold text-navy">Call us</h3>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-3 block text-2xl font-bold text-sky underline-offset-4 hover:underline"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-3 text-navy-soft">Opening hours: {BUSINESS.openingHours}</p>
          </div>

          <div className={CARD}>
            <h3 className="text-lg font-semibold text-navy">WhatsApp</h3>
            <p className="mt-3 text-navy-soft">Send us a message and we will reply on WhatsApp.</p>
            <WhatsAppButton
              message="Hello Casa Fresca Cleaning, I would like to ask about your services."
              label="Message on WhatsApp"
              className="mt-5 w-full"
            />
          </div>

          <div className={CARD}>
            <h3 className="text-lg font-semibold text-navy">Email</h3>
            <p className="mt-3 break-words text-navy-soft">{BUSINESS.email}</p>
            <p className="mt-3 text-navy-soft">Service area: {BUSINESS.city}</p>
            <a
              href="#quote"
              className="glow-frame mt-5 inline-flex w-full items-center justify-center rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-navy-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              Request a quote
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
