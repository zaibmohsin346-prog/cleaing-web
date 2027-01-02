import SectionHeading from './SectionHeading'

const SERVICES = [
  { title: 'Sofa & Upholstery Cleaning', desc: 'Fabric sofa, armchair, and cushion cleaning using suitable methods. Stain removal is subject to fabric type and stain condition.', img: 'gallery-sofa-close', icon: 'sofa' },
  { title: 'Carpet & Rug Cleaning', desc: 'Deep cleaning to lift dirt and treat stains and odours. Stain removal is subject to fabric type and stain condition.', img: 'gallery-sofa-extraction', icon: 'sparkle' },
  { title: 'Mattress Cleaning', desc: 'Vacuuming and fabric-appropriate deep cleaning.', img: 'service-mattress', icon: 'sofa' },
  { title: 'Dining Chair Cleaning', desc: 'Cleaning upholstered seats, backrests, and chair frames.', img: 'service-dining-chair', icon: 'sofa' },
  { title: 'Curtain & Blind Cleaning', desc: 'Dust removal and cleaning suited to the material. Stain removal is subject to fabric type and stain condition.', img: 'service-curtain-blind', icon: 'window' },
  { title: 'Leather Furniture Cleaning', desc: 'Gentle cleaning and conditioning for suitable leather finishes.', img: 'service-leather-sofa', icon: 'sofa' },
  { title: 'Apartment Cleaning', desc: 'Bedrooms, living areas, kitchens, and bathrooms.', img: 'service-apartment', icon: 'home' },
  { title: 'Villa Cleaning', desc: 'Cleaning throughout villas, including stairs and accessible areas.', img: 'service-villa', icon: 'home' },
  { title: 'Home Deep Cleaning', desc: 'Detailed cleaning of corners, skirting, doors, and hard-to-reach areas.', img: 'gallery-living-room', icon: 'sparkle' },
  { title: 'Kitchen Cleaning', desc: 'Countertops, sinks, cabinet exteriors, and grease removal.', img: 'gallery-kitchen-counter', icon: 'drop' },
  { title: 'Bathroom Cleaning', desc: 'Toilets, basins, showers, tiles, and limescale treatment.', img: 'gallery-bathroom-deep-clean', icon: 'drop' },
  { title: 'Appliance Cleaning', desc: 'Oven, fridge, microwave, and extractor-hood cleaning.', img: 'gallery-glass-shower', icon: 'box' },
  { title: 'Window & Glass Cleaning', desc: 'Accessible windows, glass doors, mirrors, and partitions.', img: 'gallery-window-marina', icon: 'window' },
  { title: 'Balcony & Terrace Cleaning', desc: 'Floors, railings, and outdoor furniture.', img: 'service-balcony', icon: 'home' },
  { title: 'Tile & Grout Cleaning', desc: 'Detailed cleaning of tiled surfaces and grout lines.', img: 'gallery-bathroom-mirror', icon: 'sparkle' },
  { title: 'Move-In / Move-Out Cleaning', desc: 'Thorough cleaning before moving into or leaving a property.', img: 'service-move-in-out', icon: 'box' },
  { title: 'Post-Renovation Cleaning', desc: 'Removal of construction dust and suitable surface residues.', img: 'service-post-renovation', icon: 'sparkle' },
  { title: 'Office & Shop Cleaning', desc: 'Workstations, reception areas, floors, kitchens, and washrooms.', img: 'gallery-office-lobby', icon: 'building' },
  { title: 'Holiday Home Cleaning', desc: 'Guest changeover cleaning and linen changes when arranged.', img: 'service-holiday-home', icon: 'home' },
  { title: 'Regular Housekeeping', desc: 'Scheduled daily, weekly, or monthly cleaning.', img: 'service-housekeeping', icon: 'home' },
]

const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z',
  building: 'M4 21V5l8-2v18M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  sofa: 'M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2',
  window: 'M4 4h16v16H4zM12 4v16M4 12h16',
}

export default function Services() {
  return (
    <section id="services" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Services" title="Cleaning for every space">
          Choose the service that fits your home or workplace. Every booking starts with a quote, so you know what to expect.
        </SectionHeading>
        <div className="grid auto-rows-auto gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className={`glow-ring group relative isolate flex flex-col justify-between overflow-hidden rounded-3xl min-h-[260px] sm:min-h-[300px] ${i === 0 ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[620px]' : ''} bg-[#010008] p-5 sm:p-7 text-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-md`}
            >
              {s.img && (
                <img
                  src={`/images/${s.img}.webp`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                />
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#010008] via-[#010008]/70 to-transparent" aria-hidden="true" />
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm text-white/70">{String(i + 1).padStart(2, '0')}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={ICONS[s.icon]} />
                  </svg>
                </span>
              </div>
              <div>
                <h3 className="!font-sans text-3xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-white/80">{s.desc}</p>
                <a href="#quote" className="glow-frame mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-navy transition hover:bg-sky-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300">
                  Request a quote <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
