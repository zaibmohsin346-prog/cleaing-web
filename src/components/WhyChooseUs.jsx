import SectionHeading from './SectionHeading'

const POINTS = [
  { title: 'Attention to detail', desc: 'We work through each room methodically, with the finish you would expect at home or at work.' },
  { title: 'Clear communication', desc: 'You know who is coming, when, and what will be done before the day begins.' },
  { title: 'Convenient scheduling', desc: 'Book one-off visits or recurring cleaning around your routine.' },
  { title: 'Care for your space', desc: 'Our team treats your property with respect, and we ask about any special instructions first.' },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Why choose us" title="Clean work, clearly delivered">
          We keep things simple: honest quotes, a reliable team, and a clean space you can enjoy.
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <div key={p.title} className="flex gap-5 rounded-3xl bg-white p-7 shadow-sm">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-soft">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
