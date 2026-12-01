"use client";

import Image from "next/image";
import { useState } from "react";
import { accents } from "@/data/accents";
import { img } from "@/data/images";
import { patterns } from "@/data/patterns";
import { waLink } from "@/data/site";
import { WhatsApp } from "./icons";
import { PatternArt } from "./stone-art";

/** Interactive lookbook of laying patterns: line drawing + real installation photo. */
export default function PatternBook({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState(0);
  const p = patterns[active];
  const a = accents[p.accent];
  const photo = img[p.photo];

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      {/* Pattern index */}
      <div role="tablist" aria-label="Laying patterns" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
        {patterns.map((x, n) => {
          const on = n === active;
          const xa = accents[x.accent];
          return (
            <button
              key={x.kind}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="pattern-panel"
              onClick={() => setActive(n)}
              className={`group flex shrink-0 items-center gap-4 rounded-full border px-4 py-2.5 text-left transition-all duration-300 lg:rounded-none lg:border-0 lg:border-b lg:px-2 lg:py-4 ${
                dark ? "border-white/12 lg:border-white/10" : "border-ink/12 lg:border-ink/10"
              } ${on ? (dark ? "bg-white/10 lg:bg-transparent" : "bg-chalk lg:bg-transparent") : ""}`}
            >
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-300 lg:size-12 ${on ? `${xa.bg} text-chalk` : dark ? "bg-white/5 text-mist" : "bg-ink/5 text-stone"}`}
              >
                <PatternArt kind={x.kind} animate={false} strokeWidth={6} className="size-5 lg:size-6" />
              </span>
              <span className="whitespace-nowrap">
                <span className={`block text-[0.95rem] font-semibold transition-colors lg:text-lg ${on ? (dark ? "text-chalk" : "text-ink") : dark ? "text-chalk/70 group-hover:text-chalk" : "text-ink/70 group-hover:text-ink"}`}>
                  {x.name}
                </span>
                <span className={`hidden text-xs uppercase tracking-[0.18em] lg:block ${dark ? "text-mist" : "text-stone"}`}>{x.family}</span>
              </span>
              <span className={`ml-auto hidden h-px transition-all duration-500 lg:block ${on ? `w-10 ${xa.bg}` : "w-0"}`} />
            </button>
          );
        })}
      </div>

      {/* Stage */}
      <div id="pattern-panel" role="tabpanel" aria-live="polite" className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-travertine sm:aspect-auto sm:min-h-[420px]">
          <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 34vw, (min-width:640px) 55vw, 100vw" className="rise object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${a.tint} via-transparent to-transparent`} />
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold text-chalk backdrop-blur">Our installation</span>
        </div>
        <div className={`relative flex flex-col overflow-hidden rounded-[6px] p-6 sm:p-7 ${dark ? "bg-white/[0.05]" : a.soft}`}>
          <div className={`relative mb-6 aspect-square w-full overflow-hidden rounded-[4px] ${dark ? "bg-ink/60" : "bg-chalk/70"}`} style={{ color: a.hex }}>
            <PatternArt kind={p.kind} strokeWidth={1.4} className="absolute inset-0 size-full p-3" />
          </div>
          <p className={`eyebrow ${dark ? a.textOnDark : a.text}`}>{p.family}</p>
          <h3 key={p.name} className={`display rise mt-2 text-[2rem] ${dark ? "text-chalk" : "text-ink"}`}>{p.name}</h3>
          <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? "text-mist" : "text-stone"}`}>{p.body}</p>
          <p className={`mt-4 text-sm ${dark ? "text-chalk/80" : "text-ink/80"}`}>
            <span className="font-semibold">Stone: </span>
            {p.stone}
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.bestFor.map((b) => (
              <li key={b} className={`rounded-full border px-2.5 py-1 text-xs ${dark ? "border-white/15 text-chalk/80" : `${a.ring} text-ink/80`}`}>
                {b}
              </li>
            ))}
          </ul>
          <a
            href={waLink(`Hello Thaha Enterprises, I like the ${p.name} pattern. Can you share a quote?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1fa855] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1b9a4d] sm:mt-auto"
          >
            <WhatsApp className="size-4" /> Ask for this pattern
          </a>
        </div>
      </div>
    </div>
  );
}
