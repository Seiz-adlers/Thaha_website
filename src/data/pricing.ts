// Cobblestone rates transcribed from "THAHA ENT RATES.xlsx".
// All rates are ex-factory in INR. GST 5% extra. Transport, loading & unloading extra.
// NOTE (to confirm with client): Kallalli Sira machine-cut / flamed / bush-hammer rows are
// identical to Multi Red in the source sheet.

export type FinishSlug = "hand-cut" | "machine-cut" | "flamed" | "bush-hammer";
export type StoneSlug = "grey" | "black" | "multi-red" | "yellow" | "kallalli-sira" | "magadi-red";

/** One priced option: a thickness band with its rate per piece and per sq ft. */
export type PriceOption = { thickness: string; perPiece: number; perSqft: number };
export type SizeRow = { size: string; options: PriceOption[] };
export type StonePricing = Record<FinishSlug, SizeRow[]>;

export const GST_RATE = 0.05;
export const FIXING = { normal: 60, round: 75 } as const;
export const SQM_TO_SQFT = 10.7639;

export const finishOrder: FinishSlug[] = ["hand-cut", "machine-cut", "flamed", "bush-hammer"];
export const finishLabel: Record<FinishSlug, string> = {
  "hand-cut": "Natural Hand Cut",
  "machine-cut": "Machine Cut",
  flamed: "Flamed",
  "bush-hammer": "Bush Hammer",
};

const T = ["40–60 mm", "60–80 mm", "80–100 mm"];
const HAND = ["80–100 mm", "140–160 mm", "180–200 mm", "180–200 × 80–100 mm"];
const BOX = ["100 × 100 mm", "150 × 150 mm", "200 × 200 mm", "200 × 100 mm"];

type Triple = [number, number][]; // [perPiece, perSqft] for each thickness band

function rows(sizes: string[], data: Triple[]): SizeRow[] {
  return sizes.map((size, i) => ({
    size,
    options: data[i].map(([perPiece, perSqft], j) => ({ thickness: T[j], perPiece, perSqft })),
  }));
}

const multiRedBox = {
  "machine-cut": rows(BOX, [
    [[17, 155], [20, 175], [22, 200]],
    [[39, 155], [44, 175], [50, 200]],
    [[66, 165], [74, 185], [88, 220]],
    [[36, 160], [39, 175], [45, 200]],
  ]),
  flamed: rows(BOX, [
    [[22, 198], [24, 216], [28, 250]],
    [[50, 200], [54, 216], [62, 250]],
    [[90, 225], [96, 240], [104, 260]],
    [[50, 225], [53, 240], [55, 250]],
  ]),
  "bush-hammer": rows(BOX, [
    [[28, 252], [30, 270], [32, 290]],
    [[62, 250], [67, 270], [72, 290]],
    [[100, 250], [108, 270], [116, 290]],
    [[55, 250], [60, 270], [65, 290]],
  ]),
};

const magadi = (data: [number, number][]): SizeRow[] => [
  {
    size: "100 × 100 mm",
    options: [
      { thickness: "40–60 mm", perPiece: data[0][0], perSqft: data[0][1] },
      { thickness: "60–80 mm", perPiece: data[1][0], perSqft: data[1][1] },
      { thickness: "80–100 mm", perPiece: data[2][0], perSqft: data[2][1] },
    ],
  },
  { size: "150 × 150 mm", options: [{ thickness: "50–70 mm", perPiece: data[3][0], perSqft: data[3][1] }] },
];

export const pricing: Record<StoneSlug, StonePricing> = {
  grey: {
    "hand-cut": rows(HAND, [
      [[8, 72], [10, 90], [12, 108]],
      [[25, 100], [30, 120], [35, 140]],
      [[40, 100], [48, 120], [56, 140]],
      [[20, 90], [26, 120], [31, 140]],
    ]),
    "machine-cut": rows(BOX, [
      [[12, 108], [14, 125], [16, 144]],
      [[30, 120], [35, 140], [40, 160]],
      [[50, 125], [60, 150], [64, 160]],
      [[24, 108], [30, 135], [35, 160]],
    ]),
    flamed: rows(BOX, [
      [[15, 135], [17, 150], [19, 170]],
      [[37, 150], [40, 160], [45, 180]],
      [[64, 160], [68, 170], [72, 180]],
      [[33, 160], [36, 160], [38, 170]],
    ]),
    "bush-hammer": rows(BOX, [
      [[22, 200], [25, 225], [28, 252]],
      [[50, 200], [56, 225], [65, 260]],
      [[75, 200], [90, 225], [104, 260]],
      [[45, 200], [50, 225], [55, 250]],
    ]),
  },
  black: {
    "hand-cut": rows(HAND, [
      [[10, 90], [12, 108], [15, 135]],
      [[23, 92], [26, 104], [32, 128]],
      [[40, 100], [50, 125], [60, 150]],
      [[23, 100], [26, 117], [30, 135]],
    ]),
    "machine-cut": rows(BOX, [
      [[12, 110], [14, 126], [17, 153]],
      [[30, 120], [35, 140], [40, 160]],
      [[50, 125], [60, 150], [72, 180]],
      [[25, 110], [30, 135], [35, 157]],
    ]),
    flamed: rows(BOX, [
      [[17, 153], [19, 171], [21, 189]],
      [[38, 153], [42, 171], [50, 200]],
      [[61, 153], [68, 171], [80, 200]],
      [[34, 153], [38, 171], [45, 200]],
    ]),
    "bush-hammer": rows(BOX, [
      [[25, 225], [27, 240], [32, 290]],
      [[56, 225], [60, 240], [72, 290]],
      [[90, 225], [96, 240], [104, 260]],
      [[50, 225], [53, 240], [56, 255]],
    ]),
  },
  "multi-red": {
    "hand-cut": rows(HAND, [
      [[15, 135], [18, 162], [22, 198]],
      [[38, 150], [42, 170], [47, 190]],
      [[60, 150], [68, 170], [76, 190]],
      [[34, 150], [38, 170], [42, 190]],
    ]),
    ...multiRedBox,
  },
  yellow: {
    "hand-cut": rows(HAND, [
      [[15, 135], [17, 150], [19, 170]],
      [[37, 150], [43, 170], [45, 180]],
      [[68, 170], [72, 180], [76, 190]],
      [[31, 140], [33, 150], [38, 170]],
    ]),
    "machine-cut": rows(BOX, [
      [[19, 170], [21, 189], [23, 207]],
      [[45, 180], [50, 200], [55, 220]],
      [[74, 185], [80, 200], [88, 220]],
      [[40, 180], [44, 200], [49, 220]],
    ]),
    flamed: rows(BOX, [
      [[22, 200], [25, 225], [27, 240]],
      [[50, 200], [56, 225], [60, 240]],
      [[90, 225], [96, 240], [104, 260]],
      [[45, 200], [50, 225], [53, 240]],
    ]),
    "bush-hammer": rows(BOX, [
      [[35, 315], [37, 330], [39, 350]],
      [[78, 315], [82, 330], [87, 350]],
      [[132, 330], [140, 350], [148, 370]],
      [[70, 315], [73, 330], [78, 350]],
    ]),
  },
  "kallalli-sira": {
    "hand-cut": rows(HAND, [
      [[20, 180], [24, 216], [28, 252]],
      [[50, 200], [54, 216], [63, 252]],
      [[90, 225], [96, 240], [104, 260]],
      [[40, 180], [48, 216], [56, 252]],
    ]),
    ...multiRedBox,
  },
  "magadi-red": {
    "hand-cut": magadi([[15, 135], [17, 153], [20, 180], [39, 155]]),
    "machine-cut": magadi([[18, 160], [21, 190], [25, 225], [47, 190]]),
    flamed: magadi([[23, 207], [25, 225], [28, 250], [56, 225]]),
    "bush-hammer": magadi([[35, 315], [40, 360], [45, 400], [90, 360]]),
  },
};

export const stoneOrder: StoneSlug[] = ["grey", "black", "multi-red", "yellow", "kallalli-sira", "magadi-red"];

/** Lowest per-sq-ft rate for a stone (or across all stones). */
export function fromPrice(stone?: StoneSlug): number {
  const list = stone ? [stone] : stoneOrder;
  let min = Infinity;
  for (const s of list)
    for (const f of finishOrder)
      for (const r of pricing[s][f]) for (const o of r.options) min = Math.min(min, o.perSqft);
  return min;
}

export const inr = (n: number) =>
  "₹" + Math.round(n).toLocaleString("en-IN");
