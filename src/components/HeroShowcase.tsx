"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { img, type ImgKey } from "@/data/images";
import { ArrowRight } from "./icons";

const SLIDES: { k: ImgKey; title: string; tag: string }[] = [
  { k: "cobbles/fan-pattern-courtyard", title: "European fan courtyard", tag: "Cobble paving" },
  { k: "cobbles/two-tone-squares", title: "Two-tone nested squares", tag: "Cobble paving" },
  { k: "cladding/mosaic-pattern-wall", title: "Geometric feature wall", tag: "Wall cladding" },
  { k: "landscape/hexagon-slab-path", title: "Hexagon slab pathway", tag: "Landscape" },
  { k: "structures/stone-gazebo", title: "Hand-finished granite gazebo", tag: "Stone structures" },
];
const INTERVAL = 5500;

/** Arch-framed project slideshow with caption, progress and a rotating "Since 2000" seal. */
export default function HeroShowcase({ fromPrice }: { fromPrice: string }) {
  const [i, setI] = useState(0);
  // Load slides progressively: the current one plus the next, so the first paint only fetches one photo.
  const [seen, setSeen] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setSeen((v) => Math.max(v, Math.min(SLIDES.length, i + 2)));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (paused) return;
    const id = setTimeout(() => setI((v) => (v + 1) % SLIDES.length), INTERVAL);
    return () => clearTimeout(id);
  }, [i, paused]);

  const s = SLIDES[i];

  return (
    <div className="relative mx-auto w-full max-w-[500px] lg:mr-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* offset outline arch */}
      <div className="pointer-events-none absolute inset-0 translate-x-4 -translate-y-4 rounded-[50%_50%_12px_12px/40%_40%_12px_12px] border border-gold-500/35 sm:translate-x-6 sm:-translate-y-6" aria-hidden />

      {/* arch window */}
      <div className="rise relative aspect-[4/5] overflow-hidden rounded-[50%_50%_12px_12px/40%_40%_12px_12px] bg-navy-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,.7)]" style={{ ["--d" as string]: "250ms" }}>
        <div className="xfade absolute inset-0">
          {SLIDES.map((x, n) =>
            n < seen ? (
              <Image
                key={x.k}
                src={img[x.k].src}
                alt={n === i ? img[x.k].alt : ""}
                fill
                priority={n === 0}
                sizes="(min-width:1024px) 500px, 90vw"
                className={`object-cover ${n === i ? "on" : ""}`}
              />
            ) : null,
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-ink/30 to-transparent" />

        {/* caption */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7" aria-live="polite">
          <div key={i} className="rise">
            <p className="eyebrow text-[0.62rem] text-gold-300">{s.tag}</p>
            <p className="display mt-2 text-[1.7rem] text-chalk sm:text-[2rem]">{s.title}</p>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <span className="font-display text-sm tabular-nums text-chalk/80">
              0{i + 1}
              <span className="text-chalk/40"> / 0{SLIDES.length}</span>
            </span>
            <div className="flex flex-1 gap-1.5">
              {SLIDES.map((x, n) => (
                <button
                  key={x.k}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={`Show ${x.title}`}
                  aria-current={n === i}
                  className="group relative h-6 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/20 transition-colors group-hover:bg-white/35">
                    {n < i && <span className="absolute inset-0 bg-gold-400" />}
                    {n === i && (
                      <span
                        key={`${i}-${paused}`}
                        className={`absolute inset-0 bg-gold-400 ${paused ? "" : "progress-fill"}`}
                        style={{ ["--dur" as string]: `${INTERVAL}ms` }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* rotating seal */}
      <div className="rise absolute -left-4 top-[18%] size-[104px] sm:-left-12 sm:size-[132px]" style={{ ["--d" as string]: "650ms" }} aria-hidden>
        <div className="absolute inset-0 rounded-full border border-white/10 bg-ink/85 shadow-2xl backdrop-blur-md" />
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
        className="rise group absolute -right-2 top-[44%] rounded-xl border border-white/10 bg-ink/75 px-5 py-4 shadow-2xl backdrop-blur-md transition-colors hover:border-gold-500/50 sm:-right-10"
        style={{ ["--d" as string]: "800ms" }}
      >
        <p className="eyebrow text-[0.58rem] text-gold-400">Cobbles from</p>
        <p className="mt-1 font-display text-[2rem] leading-none text-chalk">
          {fromPrice}
          <span className="ml-1 font-sans text-xs text-mist">/ sq ft</span>
        </p>
        <span className="mt-2 flex items-center gap-1 text-xs font-semibold text-gold-300">
          See all rates <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}
