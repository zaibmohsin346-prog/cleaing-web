// The light on the button's border. The light map holds the original film's light: one column per point along the
// ring (720, clockwise from the top-left corner), one row per 1/30 s of one turn (150 rows = 5 s).
import { LIGHT_BOX, ringPoint } from "./geometry";
import { CORE_WIDTH } from "./motion";

export type LightMap = { cols: number; rows: number; data: Uint8ClampedArray };

/** fetch and decode the light map */
export async function loadLightMap(url: string): Promise<LightMap> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`ai-glow-button: light map ${res.status}`);
  const bmp = await createImageBitmap(await res.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const c = document.createElement("canvas");
  c.width = bmp.width;
  c.height = bmp.height;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) throw new Error("ai-glow-button: no 2D canvas");
  g.drawImage(bmp, 0, 0);
  bmp.close();
  return { cols: c.width, rows: c.height, data: g.getImageData(0, 0, c.width, c.height).data };
}

/** draws the ring for a light phase (0–1) onto ctx, whose transform maps stage px to its pixels */
export function createRing(map: LightMap) {
  const n = map.cols;
  const ends = Array.from({ length: n }, (_, i) => [
    ringPoint((i - 0.75) / n).map((v, k) => v - (k ? LIGHT_BOX.y : LIGHT_BOX.x)),
    ringPoint((i + 0.75) / n).map((v, k) => v - (k ? LIGHT_BOX.y : LIGHT_BOX.x)),
  ]);
  const d = map.data;

  return (ctx: CanvasRenderingContext2D, phase: number) => {
    const f = phase * map.rows,
      r0 = Math.floor(f) % map.rows,
      r1 = (r0 + 1) % map.rows,
      k = f - Math.floor(f);
    ctx.clearRect(0, 0, LIGHT_BOX.w, LIGHT_BOX.h);
    ctx.lineWidth = CORE_WIDTH;
    ctx.lineCap = "butt";
    for (let i = 0; i < n; i++) {
      const a = (r0 * n + i) * 4,
        b = (r1 * n + i) * 4;
      const r = d[a] + (d[b] - d[a]) * k,
        g = d[a + 1] + (d[b + 1] - d[a + 1]) * k,
        bl = d[a + 2] + (d[b + 2] - d[a + 2]) * k;
      const [p, q] = ends[i];
      ctx.strokeStyle = `rgb(${r.toFixed(1)} ${g.toFixed(1)} ${bl.toFixed(1)})`;
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.stroke();
    }
  };
}
