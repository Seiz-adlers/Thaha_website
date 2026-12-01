import type { CSSProperties, ReactElement } from "react";

/** Laying patterns drawn as line art. Every shape uses pathLength=1 so `.draw` can animate it. */
export type PatternKind = "fan" | "circle" | "squares" | "bands" | "hex" | "grass" | "crazy" | "mosaic" | "rubble";

const P = { pathLength: 1 };
/** Round so server (Node) and browser produce identical SVG attributes — avoids hydration mismatches. */
const f = (n: number) => Math.round(n * 100) / 100;

function shapes(kind: PatternKind): ReactElement[] {
  const out: ReactElement[] = [];
  let i = 0;
  const s = (): CSSProperties => ({ ["--i" as string]: i++ });

  switch (kind) {
    case "fan": {
      for (let row = 0; row < 6; row++) {
        const y = row * 36 + 36;
        const shift = row % 2 ? 36 : 0;
        for (let x = -36 + shift; x <= 236; x += 72) {
          for (const r of [36, 26, 16, 6]) {
            out.push(<path key={`${row}-${x}-${r}`} {...P} style={s()} d={`M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}`} />);
          }
        }
      }
      break;
    }
    case "circle": {
      for (let r = 12; r <= 96; r += 14) out.push(<circle key={r} {...P} style={s()} cx="100" cy="100" r={r} />);
      for (let a = 0; a < 360; a += 15) {
        const rad = (a * Math.PI) / 180;
        const r0 = a % 30 ? 54 : 26;
        out.push(
          <line key={`l${a}`} {...P} style={s()} x1={f(100 + r0 * Math.cos(rad))} y1={f(100 + r0 * Math.sin(rad))} x2={f(100 + 96 * Math.cos(rad))} y2={f(100 + 96 * Math.sin(rad))} />,
        );
      }
      break;
    }
    case "squares": {
      for (let k = 0; k < 7; k++) {
        const o = 6 + k * 14;
        out.push(<rect key={k} {...P} style={s()} x={o} y={o} width={200 - 2 * o} height={200 - 2 * o} />);
      }
      break;
    }
    case "bands": {
      for (let y = 4; y < 200; y += 48) {
        out.push(<rect key={`b${y}`} {...P} style={s()} x="4" y={y} width="192" height="28" />);
        for (let x = 4; x < 196; x += 16) out.push(<rect key={`c${y}-${x}`} {...P} style={s()} x={x} y={y + 32} width="12" height="12" />);
      }
      break;
    }
    case "hex": {
      const r = 22;
      const w = Math.sqrt(3) * r;
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 6; col++) {
          const cx = col * (w + 6) + (row % 2 ? (w + 6) / 2 : 0);
          const cy = row * (r * 1.5 + 5);
          const pts = Array.from({ length: 6 }, (_, k) => {
            const a = ((60 * k - 30) * Math.PI) / 180;
            return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
          }).join(" ");
          out.push(<polygon key={`${row}-${col}`} {...P} style={s()} points={pts} />);
        }
      }
      break;
    }
    case "grass": {
      for (let row = 0; row < 5; row++) {
        const off = row % 2 ? -30 : 0;
        for (let x = off; x < 200; x += 62) out.push(<rect key={`${row}-${x}`} {...P} style={s()} x={x + 4} y={row * 40 + 4} width="54" height="32" rx="1" />);
      }
      break;
    }
    case "crazy": {
      const polys = [
        "6,8 62,4 70,48 30,64 4,44", "70,6 128,10 120,54 76,50", "134,6 196,4 194,58 128,58", "6,52 30,70 40,118 4,124",
        "36,70 76,56 108,92 74,124 44,116", "82,58 124,62 156,62 148,102 112,96", "158,66 196,64 196,128 152,106",
        "4,130 42,122 68,160 38,196 4,196", "74,130 112,102 146,110 136,162 90,166", "152,112 196,134 196,196 142,170",
        "46,198 74,166 132,172 128,196",
      ];
      polys.forEach((p, k) => out.push(<polygon key={k} {...P} style={s()} points={p} />));
      break;
    }
    case "mosaic": {
      const rects = [
        [4, 4, 60, 28], [68, 4, 40, 60], [112, 4, 84, 28], [4, 36, 28, 60], [36, 36, 28, 28], [112, 36, 40, 40], [156, 36, 40, 76],
        [36, 68, 72, 28], [4, 100, 60, 44], [68, 100, 40, 28], [112, 80, 40, 48], [68, 132, 84, 28], [156, 116, 40, 44],
        [4, 148, 28, 48], [36, 148, 28, 48], [68, 164, 60, 32], [132, 164, 64, 32],
      ];
      rects.forEach(([x, y, w, h], k) => out.push(<rect key={k} {...P} style={s()} x={x} y={y} width={w} height={h} />));
      break;
    }
    case "rubble": {
      let y = 4;
      const hs = [26, 34, 22, 30, 28, 36];
      hs.forEach((h, row) => {
        let x = 4 - (row % 2) * 18;
        const ws = [46, 30, 58, 38, 52, 34, 44];
        let k = row;
        while (x < 196) {
          const w = ws[k++ % ws.length];
          const x0 = Math.max(4, x);
          const x1 = Math.min(196, x + w);
          out.push(<rect key={`${row}-${x}`} {...P} style={s()} x={x0} y={y} width={x1 - x0} height={h} rx="3" />);
          x += w + 4;
        }
        y += h + 4;
      });
      break;
    }
  }
  return out;
}

export function PatternArt({
  kind,
  className = "",
  animate = true,
  strokeWidth = 1,
}: {
  kind: PatternKind;
  className?: string;
  /** true: draw once on mount · "view": draw each time a replaying Reveal wrapper enters view · false: static */
  animate?: boolean | "view";
  strokeWidth?: number;
}) {
  return (
    <svg
      key={kind}
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`${animate === "view" ? "draw-view" : animate ? "draw" : ""} ${className}`}
    >
      {shapes(kind)}
    </svg>
  );
}

/** Layered rock-strata edge between a dark section and the light one below it. */
export function Strata({ fill = "var(--color-limestone)", className = "" }: { fill?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden className={`strata pointer-events-none absolute inset-x-0 bottom-0 h-[46px] sm:h-[70px] ${className}`}>
      <path d="M0 40 C 180 18 320 52 520 34 S 900 8 1100 30 S 1340 46 1440 26 V90 H0Z" fill="var(--color-slate-500)" opacity=".35" />
      <path d="M0 54 C 220 34 380 66 600 50 S 980 26 1180 48 S 1380 58 1440 44 V90 H0Z" fill="var(--color-terracotta-500)" opacity=".45" />
      <path d="M0 66 C 240 52 420 78 660 64 S 1020 46 1220 62 S 1400 70 1440 60 V90 H0Z" fill="var(--color-sand-500)" opacity=".55" />
      <path d="M0 76 C 260 66 460 88 720 76 S 1060 64 1260 74 S 1410 80 1440 74 V90 H0Z" fill={fill} />
    </svg>
  );
}

/** A small field of granite setts that "lay themselves" when revealed. */
export function SettField({ cols = 12, rows = 8, className = "" }: { cols?: number; rows?: number; className?: string }) {
  // Nested two-tone rings, like a cobble inlay: charcoal / grey with a terracotta heart and a gold ring
  const ringColors = ["#b9572f", "#2f3540", "#9aa0a8", "#c99a43", "#9aa0a8", "#2f3540", "#a7aeb8", "#7d848f"];
  const cells = Array.from({ length: cols * rows }, (_, k) => {
    const r = Math.floor(k / cols);
    const c = k % cols;
    const ring = Math.floor(
      Math.max(Math.abs(c - (cols - 1) / 2) - Math.max(0, (cols - rows) / 2), Math.abs(r - (rows - 1) / 2)),
    );
    const color = ringColors[Math.min(ring, ringColors.length - 1)];
    return { k, d: r + c, color, o: 0.82 + ((k * 37) % 18) / 100 };
  });
  return (
    <div className={`grid gap-[3px] ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }} aria-hidden>
      {cells.map(({ k, d, color, o }) => (
        <span key={k} className="sett aspect-square rounded-[2px]" style={{ background: color, filter: `brightness(${o + 0.1})`, ["--i" as string]: d }} />
      ))}
    </div>
  );
}
