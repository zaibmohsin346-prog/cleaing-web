import SectionHeading from './SectionHeading'

const STEPS = [
  { title: 'Choose a service', desc: 'Tell us what you need, from a single visit to a recurring plan.' },
  { title: 'Request a quote', desc: 'Share your property details and preferred date using the form or WhatsApp.' },
  { title: 'Confirm your appointment', desc: 'We reply to confirm the quote and time. Nothing is booked until we confirm.' },
]

export default function HowItWorks() {
  return (
    <section className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="How it works" title="Three simple steps" />
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-sky-100 p-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-sky text-lg font-bold text-white">{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold text-navy">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-navy-soft">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
