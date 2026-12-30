import SectionHeading from './SectionHeading'

// Items marked [CONFIRM] are business policies the owner must confirm before launch.
const FAQS = [
  { q: 'How do I book a cleaning?', a: 'Use the quote form or message us on WhatsApp. We reply to confirm your quote and appointment time. Nothing is booked until we confirm.' },
  { q: 'Do I need to provide cleaning supplies?', a: '[CONFIRM: state whether cleaners bring all equipment and products, and whether any products are eco-friendly.]' },
  { q: 'How long will my cleaning take?', a: '[CONFIRM: typical durations per service and property size, e.g. 1-bedroom apartment and villa.]' },
  { q: 'Do you offer recurring cleaning?', a: '[CONFIRM: available frequencies (weekly, fortnightly, monthly), minimum commitment, and how to change a schedule.]' },
  { q: 'How are quotations calculated?', a: '[CONFIRM: pricing basis (per visit, per hour or per property size), what is included, and any extra charges.]' },
  { q: 'What is your cancellation or rescheduling policy?', a: '[CONFIRM: notice period and any fees.]' },
]

export default function FAQ() {
  return (
    <section id="faq" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="FAQ" title="Questions and answers" />
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="glow-ring group rounded-2xl border border-sky-100 bg-white p-5 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy focus:outline-none focus-visible:underline">
                {f.q}
                <span aria-hidden="true" className="text-2xl font-light text-sky transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-navy-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
