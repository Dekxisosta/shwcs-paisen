"use client";

import { useEffect, useRef, useState } from "react";

type Props = { label: string; src: string; poster: string; tone?: string };

/** Looping gallery clip: autoplays when ≥50% visible, click to pause/resume. */
export default function GalleryVideo({ label, src, poster, tone = "" }: Props) {
  const tile = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const manual = useRef(false); // user explicitly paused
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const p = video.current?.play();
    setPlaying(true);
    if (p && p.catch) p.catch(() => setPlaying(false));
  };
  const pause = () => {
    video.current?.pause();
    setPlaying(false);
  };

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const el = tile.current;
    if (reduce || !el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((x) => {
          if (x.isIntersecting) {
            if (!manual.current) play();
          } else pause();
        }),
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onClick = () => {
    if (video.current?.paused) {
      manual.current = false;
      play();
    } else {
      manual.current = true;
      pause();
    }
  };

  return (
    <div
      ref={tile}
      className={["ph vid gv", tone, playing ? "playing" : ""].filter(Boolean).join(" ")}
      style={{ "--ar": "1" } as React.CSSProperties}
      onClick={onClick}
    >
      <video ref={video} muted loop playsInline preload="metadata" aria-label={label} poster={poster} src={src} />
      <button type="button" className="play gp" aria-label={`Play video: ${label}`}></button>
      <span className="cap">{label}</span>
      <span className="dur">0:10</span>
    </div>
  );
}
