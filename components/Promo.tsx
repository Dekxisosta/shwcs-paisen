"use client";

import { useState } from "react";

export default function Promo() {
  const [hidden, setHidden] = useState(false);
  return (
    <aside className="promo" role="note" hidden={hidden}>
      <button className="px" type="button" aria-label="Dismiss promo" onClick={() => setHidden(true)}>
        &times;
      </button>
      <span className="pt">Limited-time offer</span>
      <b>15% off your first groom</b>
      <small>
        Use code <code>PAWFIRST15</code> when you book. Sample promo.
      </small>
      <a href="#book">Claim offer &rarr;</a>
    </aside>
  );
}
