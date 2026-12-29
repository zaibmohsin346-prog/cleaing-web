import { LABEL } from "./content";
import s from "./GlowButton.module.css";

/** a four-pointed star with curved sides, centred on (cx, cy) */
function star(cx: number, cy: number, rx: number, ry: number) {
  const k = 0.22;
  return (
    `M${cx} ${cy - ry}Q${cx + rx * k} ${cy - ry * k} ${cx + rx} ${cy}Q${cx + rx * k} ${cy + ry * k} ${cx} ${cy + ry}` +
    `Q${cx - rx * k} ${cy + ry * k} ${cx - rx} ${cy}Q${cx - rx * k} ${cy - ry * k} ${cx} ${cy - ry}Z`
  );
}

export function GlowButton({ onClick, label = LABEL }: { onClick?: () => void; label?: string }) {
  return (
    <button type="button" className={s.button} onClick={onClick}>
      <svg className={s.spark} viewBox="363 490 353 99" aria-hidden="true">
        <path d={star(419.3, 540.1, 16, 16.2)} fill="var(--spark-big)" />
        <path d={star(434.6, 524.6, 6.8, 7.2)} fill="var(--spark-small)" />
      </svg>
      <span className={s.label}>{label}</span>
    </button>
  );
}
