import { useLayoutEffect, useRef } from "react";
import "./styles/fonts.css";
import "./styles/tokens.css";
import { createEngine, type Engine } from "./engine";
import { fontsReady } from "./fonts";
import { loadLightMap } from "./light";
import { GlowButton } from "./GlowButton";
import { Panel } from "./Panel";
import { Stage } from "./Stage";
import s from "./AiGlowButton.module.css";

const LIGHT_MAP = `${import.meta.env.BASE_URL}assets/light-map.png`;

// The glow button. compact: just the button with its light, on a black window (for the site header). Full: the
// original piece with the dashboard panel behind it.
export function AiGlowButton({ compact = false, onClick, label }: { compact?: boolean; onClick?: () => void; label?: string }) {
  const root = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let engine: Engine | null = null;
    let gone = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    void Promise.all([fontsReady(), loadLightMap(LIGHT_MAP)]).then(([, map]) => {
      if (gone) return;
      engine = createEngine(el, map);
      if (still) engine.still();
      else engine.start();
    });
    return () => {
      gone = true;
      engine?.dispose();
    };
  }, []);

  return (
    <div className={`glow ${compact ? s.compactBox : s.fullBox}`}>
      <Stage ref={root} compact={compact}>
        <canvas className={compact ? `${s.smoke} ${s.hidden}` : s.smoke} data-part="smoke" aria-hidden="true" />
        {!compact && <Panel />}
        <canvas className={s.light} data-part="glow-wide" aria-hidden="true" />
        <canvas className={s.light} data-part="glow-mid" aria-hidden="true" />
        <div className={s.fill} aria-hidden="true" />
        <canvas className={s.light} data-part="glow-near" aria-hidden="true" />
        <canvas className={s.light} data-part="glow-core" aria-hidden="true" />
        <GlowButton onClick={onClick} label={label} />
      </Stage>
    </div>
  );
}
