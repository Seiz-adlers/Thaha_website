"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { stones as stoneCopy } from "@/data/copy";
import { img } from "@/data/images";
import {
  FIXING,
  GST_RATE,
  SQM_TO_SQFT,
  finishLabel,
  finishOrder,
  inr,
  pricing,
  stoneOrder,
  type FinishSlug,
  type StoneSlug,
} from "@/data/pricing";
import { stoneMedia, waLink } from "@/data/site";
import { ArrowRight, Check, WhatsApp } from "./icons";

type Fixing = "none" | "normal" | "round";

function Step({ n, title, children, hint }: { n: number; title: string; children: React.ReactNode; hint?: string }) {
  return (
    <fieldset className="border-t border-ink/10 py-7 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <p className="flex items-baseline gap-3">
          <span className="font-display text-xl text-gold-700">0{n}</span>
          <span className="text-[1.02rem] font-semibold text-ink">{title}</span>
        </p>
        {hint && <span className="text-xs text-stone">{hint}</span>}
      </div>
      {children}
    </fieldset>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-full border px-4 py-2 text-[0.88rem] font-semibold transition-all duration-200 ${
        active ? "border-ink bg-ink text-chalk shadow-[0_8px_20px_-10px_rgba(1,15,46,.6)]" : "border-ink/15 bg-white/60 text-ink hover:border-ink/40"
      }`}
    >
      {children}
    </button>
  );
}

export default function Estimator() {
  const [stone, setStone] = useState<StoneSlug>("grey");
  const [finish, setFinish] = useState<FinishSlug>("hand-cut");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [thkIdx, setThkIdx] = useState(1);
  const [area, setArea] = useState<string>("500");
  const [unit, setUnit] = useState<"sqft" | "sqm">("sqft");
  const [fixing, setFixing] = useState<Fixing>("normal");

  const rows = pricing[stone][finish];
  const row = rows[Math.min(sizeIdx, rows.length - 1)];
  const opt = row.options[Math.min(thkIdx, row.options.length - 1)];

  const calc = useMemo(() => {
    const a = Math.max(0, parseFloat(area) || 0);
    const sqft = unit === "sqm" ? a * SQM_TO_SQFT : a;
    const material = sqft * opt.perSqft;
    const gst = material * GST_RATE;
    const fix = fixing === "none" ? 0 : sqft * FIXING[fixing];
    const pieces = opt.perPiece > 0 ? Math.ceil((sqft * opt.perSqft) / opt.perPiece) : 0;
    return { sqft, material, gst, fix, total: material + gst + fix, pieces };
  }, [area, unit, opt, fixing]);

  const stoneName = stoneCopy.find((s) => s.slug === stone)?.name ?? stone;
  const summary = [
    `Stone: ${stoneName}`,
    `Finish: ${finishLabel[finish]}`,
    `Size: ${row.size}`,
    `Thickness: ${opt.thickness}`,
    `Area: ${Math.round(calc.sqft).toLocaleString("en-IN")} sq ft`,
    `Installation: ${fixing === "none" ? "Supply only" : fixing === "round" ? "Round design fixing" : "Normal design fixing"}`,
    `Estimate shown: ${inr(calc.total)}`,
  ];
  const waMsg = `Hello Thaha Enterprises, I used the cobble estimator on your website.\n\n${summary.join("\n")}\n\nPlease share a formal quotation.`;
  const quoteHref = `/contact?product=${encodeURIComponent("Cobbles & Pavers")}&details=${encodeURIComponent(summary.join(" · "))}`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      {/* Controls */}
      <div className="rounded-md border border-ink/8 bg-chalk p-5 sm:p-9">
        <Step n={1} title="Choose your stone">
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {stoneOrder.map((s) => {
              const m = img[stoneMedia[s]];
              const c = stoneCopy.find((x) => x.slug === s);
              const on = s === stone;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStone(s)}
                  className={`group relative overflow-hidden rounded-[4px] text-left ring-offset-2 ring-offset-chalk transition-all duration-300 ${
                    on ? "ring-2 ring-gold-500" : "ring-1 ring-ink/10 hover:ring-ink/30"
                  }`}
                >
                  <span className="relative block aspect-[4/3]">
                    <Image src={m.src} alt="" fill sizes="(min-width:1024px) 15vw, 30vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    {on && (
                      <span className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-gold-500 text-ink">
                        <Check className="size-3.5" strokeWidth={2.5} />
                      </span>
                    )}
                  </span>
                  <span className="block bg-white/70 px-2.5 py-2">
                    <span className="block text-[0.8rem] font-semibold leading-tight text-ink sm:text-sm">{c?.name}</span>
                    <span className="mt-0.5 hidden text-[0.7rem] text-stone sm:block">{c?.tone}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Step>

        <Step n={2} title="Surface finish">
          <div className="flex flex-wrap gap-2">
            {finishOrder.map((f) => (
              <Pill key={f} active={f === finish} onClick={() => setFinish(f)}>
                {finishLabel[f]}
              </Pill>
            ))}
          </div>
        </Step>

        <Step n={3} title="Size (top face)">
          <div className="flex flex-wrap gap-2">
            {rows.map((r, i) => (
              <Pill key={r.size} active={r === row} onClick={() => setSizeIdx(i)}>
                {r.size}
              </Pill>
            ))}
          </div>
        </Step>

        <Step n={4} title="Thickness" hint="60 mm+ for vehicle areas">
          <div className="flex flex-wrap gap-2">
            {row.options.map((o, i) => (
              <Pill key={o.thickness} active={o === opt} onClick={() => setThkIdx(i)}>
                {o.thickness}
              </Pill>
            ))}
          </div>
        </Step>

        <Step n={5} title="Area to cover">
          <div className="flex items-stretch gap-2">
            <label className="relative flex-1">
              <span className="sr-only">Area</span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="h-14 w-full rounded-md border border-ink/15 bg-white px-4 pr-16 font-display text-2xl text-ink outline-none transition-colors focus:border-gold-500"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-stone">{unit === "sqft" ? "sq ft" : "sq m"}</span>
            </label>
            <div className="flex rounded-md border border-ink/15 bg-white p-1" role="group" aria-label="Unit">
              {(["sqft", "sqm"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={unit === u}
                  onClick={() => setUnit(u)}
                  className={`rounded px-3 text-sm font-semibold transition-colors ${unit === u ? "bg-ink text-chalk" : "text-stone"}`}
                >
                  {u === "sqft" ? "sq ft" : "sq m"}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {[200, 500, 1000, 2500].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setUnit("sqft");
                  setArea(String(v));
                }}
                className="rounded-full bg-travertine px-3 py-1.5 text-xs font-semibold text-ink/80 hover:bg-ink hover:text-chalk"
              >
                {v.toLocaleString("en-IN")} sq ft
              </button>
            ))}
          </div>
        </Step>

        <Step n={6} title="Installation">
          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                ["none", "Supply only", "Material only"],
                ["normal", "Normal design", `+ ₹${FIXING.normal}/sq ft fixing`],
                ["round", "Round design", `+ ₹${FIXING.round}/sq ft fixing`],
              ] as const
            ).map(([k, t, s]) => (
              <button
                key={k}
                type="button"
                aria-pressed={fixing === k}
                onClick={() => setFixing(k)}
                className={`rounded-md border px-4 py-3 text-left transition-all ${
                  fixing === k ? "border-ink bg-ink text-chalk" : "border-ink/15 bg-white/60 text-ink hover:border-ink/40"
                }`}
              >
                <span className="block text-sm font-semibold">{t}</span>
                <span className={`mt-0.5 block text-xs ${fixing === k ? "text-gold-300" : "text-stone"}`}>{s}</span>
              </button>
            ))}
          </div>
        </Step>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start" aria-live="polite">
        <div className="grain overflow-hidden rounded-md bg-ink text-chalk shadow-[0_40px_80px_-40px_rgba(1,15,46,.7)]">
          <div className="relative h-28 overflow-hidden">
            <Image src={img[stoneMedia[stone]].src} alt="" fill sizes="420px" className="object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/10" />
            <div className="absolute bottom-4 left-6 right-6">
              <p className="eyebrow text-gold-400">Your estimate</p>
              <p className="mt-1 text-sm text-chalk/90">
                {stoneName} · {finishLabel[finish]}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="text-xs text-mist">Rate per sq ft</p>
                <p className="mt-1 font-display text-3xl text-chalk">{inr(opt.perSqft)}</p>
              </div>
              <div>
                <p className="text-xs text-mist">Rate per piece</p>
                <p className="mt-1 font-display text-3xl text-chalk">{inr(opt.perPiece)}</p>
              </div>
            </div>

            <dl className="space-y-3 py-6 text-[0.93rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Area</dt>
                <dd className="font-semibold">{Math.round(calc.sqft).toLocaleString("en-IN")} sq ft</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Approx. pieces</dt>
                <dd className="font-semibold">{calc.pieces.toLocaleString("en-IN")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Material</dt>
                <dd className="font-semibold">{inr(calc.material)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">GST (5%)</dt>
                <dd className="font-semibold">{inr(calc.gst)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-mist">Fixing</dt>
                <dd className="font-semibold">{fixing === "none" ? "—" : inr(calc.fix)}</dd>
              </div>
            </dl>

            <div className="flex items-end justify-between gap-4 border-t border-gold-500/30 pt-6">
              <p className="text-sm text-mist">Estimated total</p>
              <p className="text-gold-gradient font-display text-[2.6rem] leading-none sm:text-5xl">{inr(calc.total)}</p>
            </div>

            <div className="mt-8 grid gap-3">
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#1fa855] px-6 text-[0.92rem] font-semibold text-white transition-colors hover:bg-[#1b9a4d]"
              >
                <WhatsApp className="size-[18px]" /> Send estimate on WhatsApp
              </a>
              <Link
                href={quoteHref}
                className="group flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[0.92rem] font-semibold text-chalk transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                Request formal quotation <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-mist">
              Indicative ex-factory estimate. Transport, loading and unloading are extra. Final pricing is confirmed after a site assessment and depends on
              quantity and design.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
