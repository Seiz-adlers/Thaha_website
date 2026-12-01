"use client";

import { useEffect, useRef, useState } from "react";

/** Counts up to `to` each time it scrolls into view. */
export default function CountUp({ to, suffix = "", duration = 1400, className = "" }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) run();
      else {
        cancelAnimationFrame(raf);
        setN(0);
      }
    });
    io.observe(el);
    const onShow = (ev: PageTransitionEvent) => ev.persisted && run();
    window.addEventListener("pageshow", onShow);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pageshow", onShow);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${to}${suffix}`}>
      <span aria-hidden>
        {n}
        {suffix}
      </span>
    </span>
  );
}
