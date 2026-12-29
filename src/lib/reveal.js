// Fades sections and cards in as they scroll into view. Elements start visible if JavaScript is off.
export function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('IntersectionObserver' in window)) return () => {}
  const els = document.querySelectorAll('main section, footer, main article')
  els.forEach((el) => el.classList.add('reveal'))
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in')
          io.unobserve(en.target)
        }
      }),
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
  return () => io.disconnect()
}
