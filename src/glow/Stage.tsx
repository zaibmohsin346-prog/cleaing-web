import { useLayoutEffect, useRef, type ReactNode, type Ref } from "react";
import { DESCRIPTION } from "./content";
import { fitScale } from "./geometry";
import s from "./Stage.module.css";

// The 1080 × 1080 stage, centred in its window. Full mode fills and scales to the whole window; compact mode is a
// small window (sized by its parent) that shows the stage at a fixed scale, centred on the button.
export function Stage({ children, ref, compact = false }: { children: ReactNode; ref?: Ref<HTMLDivElement>; compact?: boolean }) {
  const viewport = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    if (compact) {
      el.style.setProperty("--scale", "0.5");
      return;
    }
    const fit = () => el.style.setProperty("--scale", String(fitScale()));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [compact]);

  const setViewport = (el: HTMLDivElement | null) => {
    viewport.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };

  return (
    <div ref={setViewport} className={compact ? s.compact : s.viewport}>
      <div className={s.stage} data-part="stage" role="img" aria-label={DESCRIPTION}>
        {children}
      </div>
    </div>
  );
}
