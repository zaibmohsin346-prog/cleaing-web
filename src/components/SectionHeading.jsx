export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-sky">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-navy-soft">{children}</p>}
    </div>
  )
}
