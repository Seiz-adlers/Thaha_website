"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { img, type ImgKey } from "@/data/images";
import { ArrowUpRight, ChevronLeft, ChevronRight, Close } from "./icons";

export type GalleryItem = { img: ImgKey; title?: string; tag?: string };

export default function Gallery({
  items,
  filters,
  columns = "columns-2 md:columns-3",
}: {
  items: GalleryItem[];
  filters?: string[];
  columns?: string;
}) {
  const [active, setActive] = useState<string>("All");
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const list = useMemo(() => (active === "All" ? items : items.filter((i) => i.tag === active)), [items, active]);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index !== null ? list[index] : null;

  return (
    <div>
      {filters && (
        <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter projects">
          {["All", ...filters].map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={active === f}
              onClick={() => setActive(f)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                active === f ? "border-ink bg-ink text-chalk" : "border-ink/15 text-ink hover:border-ink/40"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <ul className={`${columns} gap-3 sm:gap-4 [&>li]:mb-3 sm:[&>li]:mb-4`}>
        {list.map((it, i) => {
          const im = img[it.img];
          return (
            <li key={it.img + i} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden rounded-[4px] bg-travertine text-left"
                aria-label={`Open image: ${it.title ?? im.alt}`}
              >
                <Image
                  src={im.src}
                  alt={im.alt}
                  width={im.w}
                  height={im.h}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
                {(it.title || it.tag) && (
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-4 pt-16 opacity-100 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100">
                    <span>
                      {it.tag && <span className="eyebrow block text-[0.6rem] text-gold-400">{it.tag}</span>}
                      {it.title && <span className="mt-1 block text-sm font-semibold text-chalk sm:text-base">{it.title}</span>}
                    </span>
                    <ArrowUpRight className="hidden size-5 shrink-0 text-gold-400 sm:block" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {current && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title ?? img[current.img].alt}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-sm"
          style={{ animation: "rise .3s var(--ease-out-soft) both" }}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-chalk sm:px-8">
            <p className="text-sm text-mist">
              <span className="font-semibold text-chalk">{index + 1}</span> / {list.length}
              {current.title && <span className="ml-3 hidden sm:inline">· {current.title}</span>}
            </p>
            <button ref={closeRef} onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-gold-400">
              <Close />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image
              key={current.img}
              src={img[current.img].src}
              alt={img[current.img].alt}
              fill
              sizes="100vw"
              className="object-contain p-2 sm:p-8"
              style={{ animation: "rise .35s var(--ease-out-soft) both" }}
            />
            <button
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-chalk hover:bg-white/20 sm:grid"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-chalk hover:bg-white/20 sm:grid"
            >
              <ChevronRight />
            </button>
          </div>
          <p className="px-5 pb-6 pt-3 text-center text-sm text-mist sm:hidden">Swipe to browse</p>
        </div>
      )}
    </div>
  );
}
