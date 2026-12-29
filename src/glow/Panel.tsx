import type { CSSProperties } from "react";
import s from "./Panel.module.css";

// The dashboard panel behind the button (full mode only).
export function Panel() {
  return (
    <>
      <div className={s.panel} />
      <div className={s.content}>
        <div className={s.divider} />
        <div className={s.select}>
          <svg className={s.icons} viewBox="384 707 335 76" aria-hidden="true">
            <rect x="411.7" y="732.1" width="24.1" height="22.2" rx="4.6" />
            <path d="M411.7 738.6H435.8M417.6 726.8V734.4M430 726.8V734.4" />
            <path d="M675.4 740.4L683.4 748.4L691.4 740.4" />
          </svg>
          <span className={s.period}>Last 30 days</span>
        </div>
        <div className={s.card} style={{ "--i": -1 } as CSSProperties} />
        <div className={s.card} style={{ "--i": 0 } as CSSProperties} />
      </div>
      <div className={s.texts}>
        <div className={s.cardText} style={{ "--i": -1 } as CSSProperties}>
          <span className={s.cardLabel}>Sessions</span>
          <span className={s.cardValue}>12,420</span>
          <span className={s.cardDelta}>+8.1%</span>
        </div>
        <div className={s.cardText} style={{ "--i": 0 } as CSSProperties}>
          <span className={s.cardLabel}>Conversion</span>
          <span className={s.cardValue}>4.62%</span>
          <span className={s.cardDelta}>+0.6 pp</span>
        </div>
      </div>
    </>
  );
}
