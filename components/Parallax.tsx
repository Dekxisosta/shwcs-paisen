"use client";

import { useEffect } from "react";

type Item = { e: HTMLElement; h: number; f: number; bg?: boolean };

/**
 * Scroll parallax for decorative layers (sparkles, hero art, cards, dividers, section backgrounds).
 * Renders nothing; it measures DOM elements by selector and applies translate / background offsets.
 * Disabled when the user prefers reduced motion.
 */
export default function Parallax() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;

    const hosts: Element[] = [];
    const items: Item[] = [];
    const hostIndex = (x: Element) => {
      let i = hosts.indexOf(x);
      if (i < 0) {
        hosts.push(x);
        i = hosts.length - 1;
      }
      return i;
    };
    const add = (sel: string, host: (e: HTMLElement) => Element, factor: (e: HTMLElement, i: number) => number) => {
      document.querySelectorAll<HTMLElement>(sel).forEach((e, i) => {
        items.push({ e, h: hostIndex(host(e)), f: factor(e, i) });
      });
    };
    const section = (e: HTMLElement) => e.closest("section") as Element;

    add(".sp", section, (_, i) => [0.22, -0.14, 0.3, -0.2, 0.12][i % 5]);
    add(".hero-art img", section, () => -0.07);
    add(".hero-art .blob", section, () => -0.16);
    add(".hero>div:first-child", section, () => 0.05);
    add(".hv", section, () => -0.09);
    add(".gallery>*", section, (_, i) => (i % 2 ? -0.06 : 0.07));
    add("#services .card,#packages .card,#groomers .card,#branches .card", section, (_, i) => [0.05, 0, -0.05][i % 3]);
    add(".dv .pw", (e) => e.parentNode as Element, (_, i) => (i % 2 ? 0.12 : -0.1));
    document.querySelectorAll<HTMLElement>("main>section").forEach((s, n) => {
      if (n) items.push({ e: s, h: hostIndex(s), f: -0.25, bg: true });
    });

    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight;
      const offsets = hosts.map((x) => {
        const r = x.getBoundingClientRect();
        return r.bottom < -300 || r.top > vh + 300 ? null : r.top + r.height / 2 - vh / 2;
      });
      items.forEach((p) => {
        const o = offsets[p.h];
        if (o === null) return;
        const v = (o * p.f).toFixed(1) + "px";
        if (p.bg) p.e.style.backgroundPositionY = v;
        else p.e.style.translate = "0 " + v;
      });
    };
    const queue = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };

    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    frame();

    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      items.forEach((p) => {
        if (p.bg) p.e.style.backgroundPositionY = "";
        else p.e.style.translate = "";
      });
    };
  }, []);

  return null;
}
