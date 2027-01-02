import SectionHeading from './SectionHeading'

const SLOTS = [1, 2, 3]

export default function Reviews() {
  return (
    <section id="reviews" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Customer reviews" title="What our customers say">
          [PLACEHOLDER: real customer reviews will appear here once the owner has permission to publish them.]
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {SLOTS.map((n) => (
            <figure
              key={n}
              className="flex min-h-[220px] flex-col justify-between rounded-3xl border-2 border-dashed border-navy/25 bg-white/80 p-6"
            >
              <blockquote className="text-base leading-relaxed text-navy-soft">
                [REVIEW {n}: paste the customer's exact words here, with permission. Do not edit the meaning.]
              </blockquote>
              <figcaption className="mt-6 text-sm font-medium text-navy">
                [NAME, AREA, SERVICE BOOKED: with permission]
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
