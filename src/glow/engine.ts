// The engine. render(t) paints the whole piece from the time since the start: the smoke and the ring of light.
// Nothing carries over from frame to frame. React renders the DOM once; the engine paints the canvases.
// window.__render(t) draws any time t, for recording a frame-exact loop (window.__LOOP is 10).
import { canvasDpr, LIGHT_BOX, SMOKE_RES } from "./geometry";
import { createRing, type LightMap } from "./light";
import { frac, smoothstep } from "./math";
import { GLOW, LAYERS, LIGHT_CYCLE, LOOP, SMOKE_IN, SPEED, STILL_T } from "./motion";
import { paintSmoke } from "./smoke";

declare global {
  interface Window {
    __render?: (t: number) => void;
    __LOOP?: number;
  }
}

export type Engine = {
  /** start from the black start (t = 0) and loop for ever */
  start(): void;
  /** draw the reduced-motion still, no loop */
  still(): void;
  /** stop the loop */
  dispose(): void;
};

export function createEngine(root: HTMLElement, map: LightMap): Engine {
  const part = <T extends HTMLElement>(name: string) => {
    const el = root.querySelector<T>(`[data-part="${name}"]`);
    if (!el) throw new Error(`ai-glow-button: missing part "${name}"`);
    return el;
  };
  const context = (c: HTMLCanvasElement) => {
    const g = c.getContext("2d");
    if (!g) throw new Error("ai-glow-button: no 2D canvas");
    return g;
  };
  const stage = part("stage");
  const DPR = canvasDpr();

  const smokeCanvas = part<HTMLCanvasElement>("smoke");
  smokeCanvas.width = smokeCanvas.height = SMOKE_RES;
  const smoke = context(smokeCanvas);
  const smokeImg = smoke.createImageData(SMOKE_RES, SMOKE_RES);

  const sharpCanvas = document.createElement("canvas");
  const sizeTo = (c: HTMLCanvasElement) => {
    c.width = Math.round(LIGHT_BOX.w * DPR);
    c.height = Math.round(LIGHT_BOX.h * DPR);
  };
  sizeTo(sharpCanvas);
  const sharp = context(sharpCanvas);
  const layers = LAYERS.map((l) => {
    const c = part<HTMLCanvasElement>(l.part);
    sizeTo(c);
    c.style.filter = l.blur ? `blur(${l.blur}px)` : "none";
    c.style.opacity = String(Math.min(1, l.alpha * GLOW));
    if (l.rise) c.style.translate = `0 ${-l.rise}px`;
    return context(c);
  });
  const ring = createRing(map);

  function render(t: number) {
    const loopT = t >= LOOP ? t % LOOP : t;
    paintSmoke(smoke, smokeImg, loopT, t >= LOOP ? 1 : smoothstep(SMOKE_IN[0], SMOKE_IN[1], t));

    sharp.setTransform(DPR, 0, 0, DPR, 0, 0);
    ring(sharp, frac((t * SPEED) / LIGHT_CYCLE));
    for (const g of layers) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, g.canvas.width, g.canvas.height);
      g.drawImage(sharpCanvas, 0, 0);
    }
  }

  let raf = 0,
    t0 = 0,
    disposed = false;
  const tick = () => {
    render((performance.now() - t0) / 1000);
    raf = requestAnimationFrame(tick);
  };
  const show = (t: number) => {
    render(t);
    stage.setAttribute("data-live", "");
  };

  return {
    start() {
      if (disposed) return;
      window.__LOOP = LOOP;
      window.__render = render;
      t0 = performance.now();
      show(0);
      raf = requestAnimationFrame(tick);
    },
    still() {
      if (disposed) return;
      show(LOOP + STILL_T);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      if (window.__render === render) {
        delete window.__render;
        delete window.__LOOP;
      }
    },
  };
}
