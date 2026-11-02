"use client";

import { useEffect, useRef, useState } from "react";

const SOURCES = ["/media/how-1.mp4", "/media/how-2.mp4"];

/**
 * Background video loop for the "How it works" section (plays the clips in turn)
 * plus the pause/play control. Respects prefers-reduced-motion.
 */
export default function HowVideos() {
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduce) {
      setPaused(true);
    } else {
      vids.current[0]?.play().catch(() => {});
    }
  }, []);

  const onEnded = (i: number) => {
    if (paused) return;
    const n = (i + 1) % SOURCES.length;
    const next = vids.current[n];
    if (next) {
      next.currentTime = 0;
      next.play().catch(() => {});
    }
    setCurrent(n);
  };

  const toggle = () => {
    const v = vids.current[current];
    if (paused) {
      v?.play().catch(() => {});
    } else {
      v?.pause();
    }
    setPaused(!paused);
  };

  return (
    <>
      <div className="how-media" aria-hidden="true">
        {SOURCES.map((src, i) => (
          <video
            key={src}
            ref={(el) => {
              vids.current[i] = el;
            }}
            className={`hv${i === current ? " on" : ""}`}
            muted
            playsInline
            preload="auto"
            src={src}
            onEnded={() => onEnded(i)}
          />
        ))}
      </div>
      <button
        type="button"
        className="vctl"
        id="vctl"
        aria-label={paused ? "Play background video" : "Pause background video"}
        onClick={toggle}
      >
        {paused ? "▶ Play" : "❚❚ Pause"}
      </button>
    </>
  );
}
