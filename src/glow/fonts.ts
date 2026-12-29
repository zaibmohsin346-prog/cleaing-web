// Wait for Instrument Sans (500 and 600) and Geist Mono 400, at most 3 s.
const FACES = ['500 1em "Instrument Sans"', '600 1em "Instrument Sans"', '400 1em "Geist Mono"'];

export function fontsReady(): Promise<void> {
  const loads = Promise.all(FACES.map((face) => document.fonts.load(face).catch(() => [])));
  const cap = new Promise((resolve) => window.setTimeout(resolve, 3000));
  return Promise.race([loads, cap]).then(() => undefined);
}
