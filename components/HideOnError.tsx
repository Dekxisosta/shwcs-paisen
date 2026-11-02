"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** <img> that hides itself if it fails to load. */
export default function HideOnError(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const im = ref.current;
    if (im && im.complete && im.naturalWidth === 0) setHidden(true);
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img {...props} ref={ref} style={hidden ? { display: "none" } : props.style} onError={() => setHidden(true)} />
  );
}
