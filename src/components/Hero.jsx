import WhatsAppButton from './WhatsAppButton'

export default function Hero() {
  return (
    <section id="home" className="bg-transparent">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:py-24">
        <div className="glow-frame inline-block rounded-3xl px-6 py-5">
          <p className="glow-frame inline-block rounded-full px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-sky">Elegant Way · Dubai</p>
          <h1 className="glow-frame mt-3 inline-block rounded-2xl px-4 py-2 !font-sans text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-navy sm:text-6xl lg:text-7xl">
            A Fresher Home. <span className="text-sky">A Cleaner Dubai.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-soft">
            Casa Fresca Cleaning provides careful, professional cleaning for apartments, villas, offices and move-in or move-out homes across Dubai.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="glow-frame inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 font-semibold text-white transition hover:bg-navy-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300">
              Get a Quote
            </a>
            <WhatsAppButton label="Chat on WhatsApp" message="Hello Casa Fresca Cleaning, I would like to enquire about a cleaning service." />
          </div>
        </div>

      </div>
    </section>
  )
}
