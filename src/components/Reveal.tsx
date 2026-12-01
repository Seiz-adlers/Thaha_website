"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  variant?: "fade" | "image" | "none";
  style?: CSSProperties;
  /** Replay the animation every time the element comes back into view (and when the page is restored from back/forward cache). */
  replay?: boolean;
};

/** Reveals content as it enters the viewport. Respects reduced motion via CSS. */
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0, variant = "fade", style, replay = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            e.target.classList.remove("out");
            if (!replay) io.unobserve(e.target);
          } else if (replay) {
            e.target.classList.remove("is-in");
            e.target.classList.add("out");
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: replay ? 0 : 0.08 },
    );
    io.observe(el);

    // Coming back with the browser's back button restores a frozen page: replay it.
    const onShow = (ev: PageTransitionEvent) => {
      if (!replay || !ev.persisted) return;
      el.classList.remove("is-in");
      el.classList.add("out");
      void el.offsetWidth;
      el.classList.remove("out");
      el.classList.add("is-in");
    };
    window.addEventListener("pageshow", onShow);
    return () => {
      io.disconnect();
      window.removeEventListener("pageshow", onShow);
    };
  }, [replay]);

  const base = variant === "image" ? "reveal-img" : variant === "fade" ? "reveal" : "";
  return (
    <Tag ref={ref} className={`${base} ${className}`} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
