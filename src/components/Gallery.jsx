import SectionHeading from './SectionHeading'

const PHOTOS = [
  { src: 'gallery-window-marina', alt: 'Two Casa Fresca Cleaning team members washing windows overlooking Dubai Marina', wide: true },
  { src: 'gallery-bathroom-deep-clean', alt: 'Casa Fresca Cleaning team cleaning a marble bathroom vanity' },
  { src: 'gallery-office-lobby', alt: 'Casa Fresca Cleaning team mopping an office lobby and cleaning a reception desk' },
  { src: 'gallery-sofa-extraction', alt: 'Casa Fresca Cleaning team using upholstery equipment on a cream sofa' },
  { src: 'gallery-kitchen-counter', alt: 'Casa Fresca Cleaner wiping a white marble kitchen island' },
  { src: 'gallery-sofa-close', alt: 'Casa Fresca Cleaner using a steam extractor on upholstery' },
  { src: 'gallery-bathroom-mirror', alt: 'Casa Fresca Cleaner polishing a bathroom mirror next to a glass shower' },
  { src: 'gallery-glass-shower', alt: 'Casa Fresca Cleaner cleaning a glass shower enclosure' },
  { src: 'gallery-living-room', alt: 'Casa Fresca Cleaner dusting a coffee table in a bright living room' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Gallery" title="Our team at work">
          Real photographs of our cleaners in uniform, caring for homes and workplaces across the city.
        </SectionHeading>
        <div className="grid auto-rows-[160px] sm:auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((p) => (
            <figure key={p.src} className={`glow-ring group relative overflow-hidden rounded-3xl bg-white ${p.wide ? 'sm:col-span-2 lg:row-span-2' : ''}`}>
              <img
                src={`/images/${p.src}.webp`}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
