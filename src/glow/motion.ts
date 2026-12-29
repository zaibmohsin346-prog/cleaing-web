// Every motion number. Change SPEED and GLOW to taste; the rest is matched to the original film.

/** the loop: the smoke's drift comes round every 10 s, the light twice */
export const LOOP = 10;
/** one turn of the border light, in seconds (at SPEED 1) */
export const LIGHT_CYCLE = 5;
/** how fast the light runs: 1 is the original */
export const SPEED = 1;
/** how bright the light's layers are: 1 is the original */
export const GLOW = 1;

/** the ring of light: a sharp core stroke this wide, copied into four layers, each blurred and shown at `alpha`,
 *  raised by `rise` stage px */
export const CORE_WIDTH = 5.5;
export const LAYERS = [
  { part: "glow-wide", blur: 24, alpha: 0.93, rise: 6 },
  { part: "glow-mid", blur: 9, alpha: 0.91, rise: 0 },
  { part: "glow-near", blur: 2, alpha: 0.98, rise: 0 },
  { part: "glow-core", blur: 0, alpha: 0.29, rise: 0 },
] as const;

/** the smoke fades in once, at the very start: 0 → 1 over these seconds */
export const SMOKE_IN = [0.2, 1.0] as const;
export const SMOKE_MEAN = 13.6;
export const SMOKE_SWELL = 2;
export const SMOKE_SWELL_AT = 1;
export const SMOKE_TILT = 0.5;
export const SMOKE_CONTRAST = 28;
export const SMOKE_OCTAVES = [
  { size: 180, weight: 1, drift: 110, turn: 0 },
  { size: 100, weight: 0.55, drift: 80, turn: 2.1 },
  { size: 52, weight: 0.25, drift: 50, turn: 4.2 },
] as const;

/** the reduced-motion still */
export const STILL_T = 1.2;
