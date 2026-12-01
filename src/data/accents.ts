import type { StoneSlug } from "./pricing";

/**
 * Modular colour system: every product family carries its own mineral accent,
 * drawn from the stone itself (slate-grey granite, Magadi terracotta, lawn moss…).
 * Class strings are literal so Tailwind can see them.
 */
export type Accent = {
  name: string;
  hex: string;
  text: string; // accent text on light surfaces
  textOnDark: string;
  bg: string; // solid accent
  soft: string; // tinted light surface
  ring: string;
  tint: string; // translucent overlay for photos
};

export const accents = {
  slate: { name: "Slate", hex: "#4a6a86", text: "text-slate-700", textOnDark: "text-slate-300", bg: "bg-slate-500", soft: "bg-slate-50", ring: "border-slate-500/40", tint: "from-slate-700/70" },
  terracotta: { name: "Terracotta", hex: "#b9572f", text: "text-terracotta-700", textOnDark: "text-terracotta-300", bg: "bg-terracotta-500", soft: "bg-terracotta-50", ring: "border-terracotta-500/40", tint: "from-terracotta-700/70" },
  moss: { name: "Moss", hex: "#5d7a4e", text: "text-moss-700", textOnDark: "text-moss-300", bg: "bg-moss-500", soft: "bg-moss-50", ring: "border-moss-500/40", tint: "from-moss-700/70" },
  granite: { name: "Granite", hex: "#6e7480", text: "text-basalt", textOnDark: "text-mist", bg: "bg-granite-500", soft: "bg-travertine", ring: "border-granite-500/40", tint: "from-basalt/70" },
  sand: { name: "Sandstone", hex: "#b98a3e", text: "text-sand-700", textOnDark: "text-sand-300", bg: "bg-sand-500", soft: "bg-sand-50", ring: "border-sand-500/40", tint: "from-sand-700/70" },
  gold: { name: "Gold", hex: "#d4a62e", text: "text-gold-700", textOnDark: "text-gold-300", bg: "bg-gold-500", soft: "bg-limestone", ring: "border-gold-500/40", tint: "from-gold-700/70" },
} satisfies Record<string, Accent>;

export type AccentKey = keyof typeof accents;

/** Cycle order used for lists (why-us, industries, process…) */
export const accentCycle: AccentKey[] = ["slate", "terracotta", "moss", "sand", "granite", "gold"];

export const categoryAccent: Record<string, AccentKey> = {
  "cobbles-pavers": "slate",
  "wall-cladding": "terracotta",
  "landscape-pebbles": "moss",
  "slabs-kerbs-steps": "granite",
  "stone-furniture": "sand",
  "custom-stone": "gold",
};

/** Swatch colour per granite, for chips and underlines */
export const stoneHex: Record<StoneSlug, string> = {
  grey: "#9aa0a8",
  black: "#2a2e35",
  "multi-red": "#9c3f35",
  yellow: "#c99a43",
  "kallalli-sira": "#b8a38c",
  "magadi-red": "#b5562f",
};
