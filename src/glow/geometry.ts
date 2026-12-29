// Sizes the code needs (the static look is in tokens.css), and how the stage fits its window.

/** the stage: 1080 × 1080 design px */
export const STAGE = 1080;
/** the stage's scale: the whole square fits the window */
export const fitScale = () => Math.min(window.innerWidth, window.innerHeight) / STAGE;
/** the canvases' pixel density: the screen's, at most 2 */
export const canvasDpr = () => Math.min(2, window.devicePixelRatio || 1);

/** the centre line of the button's ring of light: a rounded rectangle, centred on the stage */
export const RING = { x: 362.2, y: 489.1, w: 355.6, h: 101.8, r: 27.3 };
/** the light canvases cover this box round the ring */
export const LIGHT_BOX = { x: 240, y: 380, w: 600, h: 320 };

/** the smoke: drawn at one pixel per SMOKE_CELL design px, overhanging the stage by SMOKE_MARGIN on every side */
export const SMOKE_CELL = 8;
export const SMOKE_MARGIN = 64;
export const SMOKE_RES = (STAGE + 2 * SMOKE_MARGIN) / SMOKE_CELL;

/** the point at u (0–1, wrapping) along the ring's centre line, measured by length. u = 0 is where the top edge
 *  leaves the top-left corner; it runs clockwise. */
export function ringPoint(u: number): [number, number] {
  const { x, y, w, h, r } = RING;
  const a = w - 2 * r,
    b = h - 2 * r,
    q = (Math.PI * r) / 2;
  let d = (((u % 1) + 1) % 1) * (2 * a + 2 * b + 4 * q);
  const parts = [a, q, b, q, a, q, b, q];
  for (let k = 0; k < 8; k++) {
    if (d <= parts[k]) {
      if (k === 0) return [x + r + d, y];
      if (k === 2) return [x + w, y + r + d];
      if (k === 4) return [x + w - r - d, y + h];
      if (k === 6) return [x, y + h - r - d];
      const j = (k - 1) / 2;
      const cx = j < 2 ? x + w - r : x + r,
        cy = j === 0 || j === 3 ? y + r : y + h - r,
        ang = -Math.PI / 2 + (j * Math.PI) / 2 + d / r;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    }
    d -= parts[k];
  }
  return [x + r, y];
}
