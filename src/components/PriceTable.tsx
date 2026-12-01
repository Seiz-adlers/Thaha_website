"use client";

import { useState } from "react";
import { stones as stoneCopy } from "@/data/copy";
import { finishLabel, finishOrder, inr, pricing, stoneOrder, type FinishSlug, type StoneSlug } from "@/data/pricing";

/** Full, browsable cobble rate card. */
export default function PriceTable() {
  const [stone, setStone] = useState<StoneSlug>("grey");
  const [finish, setFinish] = useState<FinishSlug>("hand-cut");
  const rows = pricing[stone][finish];

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Stone">
        {stoneOrder.map((s) => (
          <button
            key={s}
            role="tab"
            aria-selected={s === stone}
            onClick={() => setStone(s)}
            className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ${
              s === stone ? "border-ink bg-ink text-chalk" : "border-ink/15 text-ink hover:border-ink/40"
            }`}
          >
            {stoneCopy.find((c) => c.slug === s)?.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-b border-ink/10" role="tablist" aria-label="Finish">
        {finishOrder.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={f === finish}
            onClick={() => setFinish(f)}
            className={`-mb-px border-b-2 py-3 text-sm font-semibold transition-colors ${
              f === finish ? "border-gold-500 text-ink" : "border-transparent text-stone hover:text-ink"
            }`}
          >
            {finishLabel[f]}
          </button>
        ))}
      </div>

      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-[0.93rem]">
          <thead>
            <tr className="text-xs uppercase tracking-wider text-stone">
              <th className="py-4 pr-4 font-semibold">Size</th>
              <th className="py-4 pr-4 font-semibold">Thickness</th>
              <th className="py-4 pr-4 text-right font-semibold">Per piece</th>
              <th className="py-4 text-right font-semibold">Per sq ft</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) =>
              r.options.map((o, j) => (
                <tr key={r.size + o.thickness} className={`border-t ${j === 0 ? "border-ink/15" : "border-ink/5"} transition-colors hover:bg-travertine/50`}>
                  {j === 0 && (
                    <th scope="row" rowSpan={r.options.length} className="py-3.5 pr-4 align-top font-semibold text-ink">
                      {r.size}
                    </th>
                  )}
                  <td className="py-3.5 pr-4 text-stone">{o.thickness}</td>
                  <td className="py-3.5 pr-4 text-right tabular-nums text-ink">{inr(o.perPiece)}</td>
                  <td className="py-3.5 text-right font-display text-xl tabular-nums text-ink">{inr(o.perSqft)}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-stone">
        All rates ex-factory in INR. GST 5% extra. Transport, loading and unloading extra. Fixing ₹60/sq ft (normal design) or ₹75/sq ft (round design).
      </p>
    </div>
  );
}
