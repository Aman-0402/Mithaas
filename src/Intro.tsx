import { useEffect, useState } from "react";
import { PLACE } from "./site";

const KEY = "mithaas-intro";

/** Once per visit, and not with reduced motion. `?intro` forces it. */
function wanted() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return new URLSearchParams(location.search).has("intro") || !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** A cake stacks itself, gets its icing and candle, then the site opens. */
export default function Intro() {
  const [open, setOpen] = useState(wanted);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("intro");
    const timer = setTimeout(close, 2900);
    return () => {
      clearTimeout(timer);
      document.documentElement.classList.remove("intro");
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="intro-screen" role="status" aria-label={`Loading ${PLACE.name}`}>
      <svg viewBox="0 0 240 220" aria-hidden>
        <ellipse className="i-plate" cx="120" cy="190" rx="96" ry="12" />
        <rect className="i-layer" x="48" y="148" width="144" height="40" rx="8" style={{ animationDelay: "0.1s" }} />
        <rect className="i-cream" x="52" y="137" width="136" height="14" rx="7" style={{ animationDelay: "0.35s" }} />
        <rect className="i-layer" x="48" y="102" width="144" height="38" rx="8" style={{ animationDelay: "0.6s" }} />
        <path className="i-icing" d="M48 102q0-12 12-12h120q12 0 12 12v12c-1 5-10 5-11 0s-9-5-10 2v12c-1 8-13 8-14 0v-8c-1-7-12-7-13 0s-13 7-14 0v-2c-1-7-12-7-13 0v18c-1 8-13 8-14 0v-16c-1-7-12-7-13 0s-13 7-14 0c-2-5-18 0-18-8z" />
        <g className="i-candle">
          <rect x="116" y="58" width="8" height="34" rx="3" />
          <path className="i-flame" d="M120 34q11 13 0 22-11-9 0-22z" />
        </g>
      </svg>
      <p>{PLACE.name}</p>
      <button type="button" onClick={close}>Skip</button>
    </div>
  );
}
