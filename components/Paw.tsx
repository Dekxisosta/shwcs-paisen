import type { SVGProps } from "react";

export default function Paw(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <use href="#paw" />
    </svg>
  );
}
