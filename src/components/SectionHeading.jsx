export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        {eyebrow && <p className="text-sm font-medium text-sky">{eyebrow}</p>}
        <h2 className="mt-3 text-4xl font-bold leading-[1.02] tracking-tight text-navy sm:text-5xl lg:text-6xl">{title}</h2>
      </div>
      {children && (
        <p className="max-w-md text-base leading-relaxed text-navy-soft lg:col-span-4 lg:col-start-9 lg:pb-2 lg:text-lg">{children}</p>
      )}
    </div>
  )
}
