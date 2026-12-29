// The smoke behind the panel: three layers of value noise, each sliding round its own circle once a loop.
import { SMOKE_CELL, SMOKE_MARGIN, SMOKE_RES, STAGE } from "./geometry";
import { TAU } from "./math";
import { LOOP, SMOKE_CONTRAST, SMOKE_MEAN, SMOKE_OCTAVES, SMOKE_SWELL, SMOKE_SWELL_AT, SMOKE_TILT } from "./motion";

/** a fixed random value in [0, 1) for each lattice point */
function hash(ix: number, iy: number) {
  let h = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** smooth value noise in [0, 1) */
function noise(x: number, y: number) {
  const ix = Math.floor(x),
    iy = Math.floor(y);
  const fx = x - ix,
    fy = y - iy;
  const sx = fx * fx * fx * (fx * (fx * 6 - 15) + 10),
    sy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = hash(ix, iy),
    b = hash(ix + 1, iy),
    c = hash(ix, iy + 1),
    d = hash(ix + 1, iy + 1);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

const WEIGHTS = SMOKE_OCTAVES.reduce((s, o) => s + o.weight, 0);

/** paint the smoke at loop time t (seconds), faded by `fade` (0–1) */
export function paintSmoke(ctx: CanvasRenderingContext2D, img: ImageData, t: number, fade: number) {
  const mean = SMOKE_MEAN + SMOKE_SWELL * Math.cos((TAU * (t - SMOKE_SWELL_AT)) / LOOP);
  const offs = SMOKE_OCTAVES.map((o, k) => {
    const a = (TAU * t) / LOOP + o.turn;
    return { k: 1 / o.size, w: o.weight / WEIGHTS, ox: o.drift * Math.cos(a) + 1000 * k, oy: o.drift * Math.sin(a) };
  });
  const px = img.data;
  for (let j = 0; j < SMOKE_RES; j++) {
    const y = (j + 0.5) * SMOKE_CELL - SMOKE_MARGIN;
    for (let i = 0; i < SMOKE_RES; i++) {
      const x = (i + 0.5) * SMOKE_CELL - SMOKE_MARGIN;
      let n = 0;
      for (const o of offs) n += o.w * noise((x + o.ox) * o.k, (y + o.oy) * o.k);
      const v = fade * (mean + SMOKE_CONTRAST * (n - 0.5) + (SMOKE_TILT * (x - STAGE / 2)) / 100);
      const p = (j * SMOKE_RES + i) * 4;
      px[p] = px[p + 1] = px[p + 2] = v;
      px[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}
