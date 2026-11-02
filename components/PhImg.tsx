"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  src: string;
  alt: string;
  caption: string;
  /** extra classes on the wrapper, e.g. "b", "c", "round", "wide", "catph" */
  className?: string;
  style?: CSSProperties;
};

/** Image tile with shimmer skeleton -> loaded / error states (.sk -> .ld / .er). */
export default function PhImg({ src, alt, caption, className = "", style }: Props) {
  const [state, setState] = useState<"sk" | "ld" | "er">("sk");
  const ref = useRef<HTMLImageElement>(null);

  // Handle images that finished loading before hydration
  useEffect(() => {
    const im = ref.current;
    if (im && im.complete) setState(im.naturalWidth ? "ld" : "er");
  }, []);

  return (
    <div className={`ph img ${state} ${className}`.trim()} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setState("ld")}
        onError={() => setState("er")}
      />
      <div>{caption}</div>
    </div>
  );
}
