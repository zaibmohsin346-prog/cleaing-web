import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="bg-transparent py-6 sm:py-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="About us" title="Welcome to Casa Fresca" />
          <div className="-mt-6 space-y-4 text-lg leading-relaxed text-navy-soft">
            <p>
              Casa Fresca Cleaning was created for people who value a clean, comfortable home or workplace, and who want
              a cleaning team they can rely on.
            </p>
            <p>
              We serve homes and offices across Dubai with a focus on clear communication, careful work and respect for
              every space we enter. Our tagline, <span className="font-semibold text-navy">Elegant Way</span>, describes how we work.
            </p>
          </div>
        </div>
        <div className="glow-ring relative rounded-3xl">
        <img
          src="/images/gallery-living-room.webp"
          alt="A bright Dubai living room with a view of the skyline, freshly cleaned"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-sm"
        />
        </div>
      </div>
    </section>
  )
}
