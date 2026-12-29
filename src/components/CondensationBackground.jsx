import { useEffect, useRef } from 'react'
import { fbm3, simplex3 } from '../lib/noise'

// Soft, slowly moving condensation field used as the site-wide background.
// Drawn at a low resolution and scaled up, so it stays light on the device.
const SCALE = 10 // one canvas pixel per 10 screen pixels
const FPS = 12

export default function CondensationBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const noise = simplex3('casa-fresca')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, img = null, raf = 0, last = 0, visible = true

    const resize = () => {
      w = Math.max(1, Math.ceil(window.innerWidth / SCALE))
      h = Math.max(1, Math.ceil(window.innerHeight / SCALE))
      canvas.width = w
      canvas.height = h
      img = ctx.createImageData(w, h)
    }

    const draw = (time) => {
      const d = img.data
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const v = fbm3(noise, x * 0.05, y * 0.05, time, 3)
          const m = Math.min(1, Math.max(0, 0.5 + v * 0.9)) * 0.85
          const i = (y * w + x) * 4
          // blend from ice #F1F7FB toward sky-soft #BAE6FD
          d[i] = 241 - 55 * m
          d[i + 1] = 247 - 17 * m
          d[i + 2] = 251 + 2 * m
          d[i + 3] = 255
        }
      }
      ctx.putImageData(img, 0, 0)
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - last < 1000 / FPS) return
      last = now
      draw(now / 1000 * 0.06)
    }

    resize()
    draw(0)
    if (!reduceMotion) raf = requestAnimationFrame(loop)

    const onResize = () => { resize(); draw(performance.now() / 1000 * 0.06) }
    const onVisibility = () => { visible = !document.hidden }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full blur-[2px]"
    />
  )
}
