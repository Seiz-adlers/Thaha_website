"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { accents, type AccentKey } from "@/data/accents";
import { img, type ImgKey } from "@/data/images";
import { ArrowRight, ArrowUpRight } from "./icons";

/**
 * Modular hero: five photo modules of different sizes, fitted together like slabs.
 * Modules change one at a time in sequence, each new photo "laid" in with a wipe.
 */
type Module = {
  label: string;
  href: string;
  accent: AccentKey;
  area: string; // grid placement
  shape: string; // corner treatment
  wipe: "up" | "left" | "down" | "right";
  sizes: string;
  photos: { k: ImgKey; title: string }[];
};

const MODULES: Module[] = [
  {
    label: "Cobble paving",
    href: "/products/cobbles-pavers",
    accent: "slate",
    area: "col-start-1 col-span-3 row-start-1 row-span-4",
    shape: "rounded-[10px] rounded-tl-[120px] sm:rounded-tl-[160px]",
    wipe: "up",
    sizes: "(min-width:1024px) 320px, 60vw",
    photos: [
      { k: "cobbles/fan-pattern-courtyard", title: "European fan courtyard" },
      { k: "cobbles/two-tone-squares", title: "Two-tone nested squares" },
      { k: "cobbles/black-cobble-lawn", title: "Black granite forecourt" },
    ],
  },
  {
    label: "Wall cladding",
    href: "/products/wall-cladding",
    accent: "terracotta",
    area: "col-start-4 col-span-2 row-start-1 row-span-3",
    shape: "rounded-[10px] rounded-tr-[48px]",
    wipe: "left",
    sizes: "(min-width:1024px) 220px, 40vw",
    photos: [
      { k: "cladding/mosaic-pattern-wall", title: "Geometric feature wall" },
      { k: "cladding/facade-pattern", title: "Patterned facade" },
      { k: "cladding/boundary-wall-cladding", title: "Boundary wall" },
    ],
  },
  {
    label: "Landscape",
    href: "/products/landscape-pebbles",
    accent: "moss",
    area: "col-start-4 col-span-2 row-start-4 row-span-3",
    shape: "rounded-[10px] rounded-br-[48px]",
    wipe: "down",
    sizes: "(min-width:1024px) 220px, 40vw",
    photos: [
      { k: "landscape/hexagon-slab-path", title: "Hexagon slab path" },
      { k: "landscape/stone-circle", title: "Stone circle" },
      { k: "landscape/slab-grass-joints", title: "Grass-joint slabs" },
    ],
  },
  {
    label: "Structures",
    href: "/products/stone-furniture",
    accent: "sand",
    area: "col-start-1 col-span-2 row-start-5 row-span-2",
    shape: "rounded-[10px] rounded-bl-[48px]",
    wipe: "right",
    sizes: "(min-width:1024px) 220px, 40vw",
    photos: [
      { k: "structures/stone-gazebo", title: "Granite gazebo" },
      { k: "furniture/round-table-benches", title: "Table & benches" },
      { k: "structures/stone-pergola", title: "Stone pergola" },
    ],
  },
  {
    label: "Raw stone",
    href: "/price-estimator",
    accent: "gold",
    area: "col-start-3 col-span-1 row-start-5 row-span-2",
    shape: "rounded-[10px]",
    wipe: "up",
    sizes: "(min-width:1024px) 110px, 22vw",
    photos: [
      { k: "material/grey-cobbles", title: "Grey granite" },
      { k: "material/black-cobbles", title: "Black granite" },
      { k: "material/yellow-cobble-samples", title: "Yellow granite" },
    ],
  },
];

const STEP = 2400; // one module changes every STEP ms
const wipeClass = { up: "lay-up", left: "lay-left", down: "lay-down", right: "lay-right" } as const;

export default function HeroShowcase({ fromPrice }: { fromPrice: string }) {
  const [cur, setCur] = useState<number[]>(() => MODULES.map(() => 0));
  const [prev, setPrev] = useState<number[]>(() => MODULES.map(() => -1));
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(
      () => {
        const m = tick % MODULES.length;
        setPrev((p) => p.map((v, n) => (n === m ? cur[m] : v)));
        setCur((c) => c.map((v, n) => (n === m ? (v + 1) % MODULES[m].photos.length : v)));
        setTick((t) => t + 1);
      },
      tick === 0 ? 3200 : STEP,
    );
    return () => clearTimeout(id);
  }, [tick, paused, cur]);

  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:mr-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid h-[440px] grid-cols-5 grid-rows-6 gap-2.5 sm:h-[560px] sm:gap-3 lg:h-[600px]">
        {MODULES.map((mod, m) => {
          const a = accents[mod.accent];
          const c = mod.photos[cur[m]];
          const p = prev[m] >= 0 ? mod.photos[prev[m]] : null;
          const next = mod.photos[(cur[m] + 1) % mod.photos.length];
          const big = m === 0;
          return (
            <Link
              key={mod.label}
              href={mod.href}
              aria-label={`${mod.label}: ${c.title}`}
              className={`rise group relative overflow-hidden bg-navy-800 ring-1 ring-white/10 transition-shadow duration-500 hover:ring-gold-400/60 ${mod.area} ${mod.shape}`}
              style={{ ["--d" as string]: `${150 + m * 120}ms` }}
            >
              {/* previous photo stays underneath while the new one is laid over it */}
              {p && <Image key={`p-${p.k}`} src={img[p.k].src} alt="" fill sizes={mod.sizes} className="object-cover" />}
              {/* preload the next photo invisibly */}
              {ready && <Image key={`n-${next.k}`} src={img[next.k].src} alt="" fill sizes={mod.sizes} className="object-cover opacity-0" />}
              <div key={`c-${c.k}`} className={`absolute inset-0 ${p ? wipeClass[mod.wipe] : ""}`}>
                <Image
                  src={img[c.k].src}
                  alt={img[c.k].alt}
                  fill
                  priority={m < 3 && cur[m] === 0}
                  sizes={mod.sizes}
                  className="kb object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>

              <div className={`absolute inset-0 bg-gradient-to-t ${big ? "from-ink/85 via-ink/10" : "from-ink/75 via-transparent"} to-transparent`} />

              {/* module label */}
              <div className={`absolute inset-x-0 bottom-0 ${m === 4 ? "p-2 sm:p-2.5" : "p-3 sm:p-4"}`}>
                <div className="min-w-0">
                  <span className={`flex items-center gap-1.5 text-[0.58rem] font-bold uppercase text-chalk/90 sm:text-[0.62rem] ${m === 4 ? "tracking-[0.08em]" : "tracking-[0.14em]"}`}>
                    <span className={`size-1.5 shrink-0 rounded-full ${a.bg}`} />
                    <span className="truncate">{m === 4 ? c.title.split(" ")[0] : mod.label}</span>
                  </span>
                  {big && (
                    <p key={c.k} className="display rise mt-1.5 text-[1.35rem] text-chalk sm:text-[1.7rem]">
                      {c.title}
                    </p>
                  )}
                </div>
              </div>
              {m !== 4 && (
                <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-white/30 bg-ink/40 text-chalk opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="size-3.5" />
                </span>
              )}

              {/* accent edge that grows on hover */}
              <span className={`absolute left-0 top-0 h-full w-[3px] origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100 ${a.bg}`} aria-hidden />
            </Link>
          );
        })}
      </div>

      {/* rotating seal */}
      <div className="rise pointer-events-none absolute -left-3 -top-4 size-[96px] sm:-left-10 sm:-top-6 sm:size-[124px]" style={{ ["--d" as string]: "800ms" }} aria-hidden>
        <div className="absolute inset-0 rounded-full border border-white/10 bg-ink/90 shadow-2xl backdrop-blur-md" />
        <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full">
          <defs>
            <path id="seal-path" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
          </defs>
          <text className="fill-gold-300" style={{ fontSize: 14, fontWeight: 700 }}>
            <textPath href="#seal-path" textLength="448" lengthAdjust="spacing">
              SINCE 2000 · NATURAL STONE · BENGALURU ·
            </textPath>
          </text>
        </svg>
        <Image src="/images/brand/logo-mark.png" alt="" width={523} height={463} className="absolute left-1/2 top-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* price card */}
      <Link
        href="/price-estimator"
        className="rise group mt-3 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink/80 px-4 py-3.5 shadow-2xl backdrop-blur-md transition-colors hover:border-gold-500/50 sm:absolute sm:-right-8 sm:top-[46%] sm:mt-0 sm:block sm:px-5 sm:py-4"
        style={{ ["--d" as string]: "950ms" }}
      >
        <span className="block">
          <span className="eyebrow block text-[0.56rem] text-gold-400">Cobbles from</span>
          <span className="mt-1 block font-display text-[1.8rem] leading-none text-chalk sm:text-[2rem]">
            {fromPrice}
            <span className="ml-1 font-sans text-xs text-mist">/ sq ft</span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1 sm:mt-2 text-xs font-semibold text-gold-300">
          See all rates <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}
