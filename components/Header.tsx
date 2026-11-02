"use client";

import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(-1);
  const headerRef = useRef<HTMLElement>(null);

  // Close the mobile menu on outside click / Escape
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Scroll-spy: highlight the nav link of the section currently under the header
  useEffect(() => {
    const targets = NAV.map((n) => document.querySelector(n.href));
    const spy = () => {
      let c = -1;
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < 180) c = i;
      });
      setCurrent(c);
    };
    spy();
    addEventListener("scroll", spy, { passive: true });
    return () => removeEventListener("scroll", spy);
  }, []);

  return (
    <header ref={headerRef} className={open ? "open" : undefined}>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Paisen Mutt home">
          <svg className="lg" viewBox="0 0 413 406">
            <use href="#logo" />
          </svg>
          <span>
            Paisen <b>Mutt</b>
          </span>
        </a>
        <nav>
          <span className="seg" id="menu">
            {NAV.map((n, i) => (
              <a
                key={n.href}
                className={["h", "mobileOnly" in n ? "mb" : "", current === i ? "on" : ""].filter(Boolean).join(" ")}
                href={n.href}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            ))}
          </span>
          <a className="btn" href="#book">
            Book Appointment
          </a>
          <button
            className="burger"
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
          >
            <i></i>
          </button>
        </nav>
      </div>
    </header>
  );
}
