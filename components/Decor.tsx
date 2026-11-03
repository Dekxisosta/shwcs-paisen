import type { CSSProperties, ReactNode } from "react";

const SPARKLES: ReactNode[] = [
  <path key="0" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z" />,
  <path key="1" d="M12 21C5 15 2 11 2 7.5A5 5 0 0 1 12 6a5 5 0 0 1 10 1.5C22 11 19 15 12 21z" />,
  <g key="2" transform="rotate(-30 12 12)">
    <rect x="5" y="10" width="14" height="4" rx="2" />
    <circle cx="5" cy="9.5" r="2.6" />
    <circle cx="5" cy="14.5" r="2.6" />
    <circle cx="19" cy="9.5" r="2.6" />
    <circle cx="19" cy="14.5" r="2.6" />
  </g>,
  <use key="3" href="#paw" />,
  <circle key="4" cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />,
];
const SPARKLE_COLORS = ["var(--accent)", "var(--primary)", "#C9A7D6"];

/** Floating decorative icons scattered at the top of each <main> section. */
export function Sparkles({ n }: { n: number }) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((k) => {
        const style: CSSProperties = {
          left: `${(k * 23 + n * 11) % 92}%`,
          top: `${((k * 37 + n * 17) % 80) + 4}%`,
          width: `${18 + (((k * 7 + n) % 3) * 8)}px`,
          color: SPARKLE_COLORS[(n + k) % 3],
          animationDelay: `-${(k * 0.9).toFixed(1)}s`,
        };
        return (
          <svg key={k} className="sp" viewBox="0 0 24 24" aria-hidden="true" style={style}>
            {SPARKLES[(n + k) % 5]}
          </svg>
        );
      })}
    </>
  );
}

const WAVES = [
  "M0 50C180 20 360 20 540 45S900 75 1080 45S1320 25 1440 45V80H0Z",
  "M0 40C240 70 480 70 720 45S1200 15 1440 50V80H0Z",
  "M0 52" + "q60-40 120 0".repeat(12) + "V80H0Z",
];

/**
 * Wavy divider between sections.
 * `n` is the index of the section it sits in front of (hero = 0 ... footer = 9).
 * `up` is true when the next section is an "alt" (tinted) one.
 */
export function Divider({ n, up }: { n: number; up: boolean }) {
  const x = 8 + ((n * 23) % 60);
  return (
    <div className={`dv ${up ? "up" : "dn"}`} aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <clipPath id={`dvc${n}`} clipPathUnits="objectBoundingBox">
          <path transform="scale(0.000694444 0.0125)" d={WAVES[n % 3]} />
        </clipPath>
      </svg>
      {/* The wave is a clipped layer carrying the NEXT section's colour + texture (see .dv .wv in globals.css),
          so the paw/bone pattern continues through the wave instead of being covered by a flat fill. */}
      {n % 3 === 2 ? (
        /* Scalloped wave: tiled at a fixed scallop size (see .wv.sc) so it keeps its shape on narrow screens */
        <div className="wv sc" />
      ) : (
        <div className="wv" style={{ clipPath: `url(#dvc${n})` }} />
      )}
      {[0, 1, 2].map((k) => (
        <svg
          key={k}
          className="pw"
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={{ left: `${x + k * 4}%`, top: k % 2 ? 14 : 4, transform: `rotate(${k % 2 ? 20 : -15}deg)` }}
        >
          <use href="#paw" />
        </svg>
      ))}
    </div>
  );
}
