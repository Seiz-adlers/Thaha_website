import type { ImgKey } from "./images";
import type { StoneSlug } from "./pricing";

export const site = {
  name: "Thaha Enterprises",
  short: "Thaha",
  since: 2000,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thahaenterprises.com",
  phone: "+91 98451 16470",
  phoneHref: "tel:+919845116470",
  whatsapp: "919845116470",
  email: "thahaenterprisesblr@gmail.com",
  instagram: "https://www.instagram.com/thahaenterprises.off/",
  instagramHandle: "@thahaenterprises.off",
  city: "Bengaluru, Karnataka",
  region: "Karnataka",
  country: "IN",
};

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/price-estimator", label: "Price Estimator" },
  { href: "/patterns", label: "Pattern Book" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Visuals per product category (copy lives in copy.ts). */
export const categoryMedia: Record<string, { cover: ImgKey; gallery: ImgKey[] }> = {
  "cobbles-pavers": {
    cover: "cobbles/banded-pathway",
    gallery: [
      "cobbles/fan-pattern-courtyard",
      "cobbles/driveway-porch",
      "cobbles/nested-squares",
      "cobbles/driveway-circle-pattern",
      "cobbles/cobble-bridge-path",
      "cobbles/two-tone-squares",
      "cobbles/black-cobble-lawn",
      "cobbles/red-cobble-paving",
      "cobbles/fan-pattern-lawn",
      "cobbles/cross-circle-pattern",
      "cobbles/pathway-with-kerb",
      "cobbles/black-cobble-paving",
    ],
  },
  "wall-cladding": {
    cover: "cladding/pattern-showcase-wall",
    gallery: [
      "cladding/mosaic-pattern-wall",
      "cladding/entrance-facade",
      "cladding/arched-verandah",
      "cladding/red-crazy-cladding",
      "cladding/ledge-gold-cladding",
      "cladding/boundary-wall-cladding",
      "cladding/facade-pattern",
      "cladding/rubble-pillar",
      "cladding/red-random-rubble",
      "cladding/compound-wall-cladding",
      "cladding/pillar-cladding",
      "cladding/rubble-wall-interior",
    ],
  },
  "landscape-pebbles": {
    cover: "landscape/garden-slab-paving",
    gallery: [
      "landscape/stone-circle",
      "landscape/stepping-slabs-lawn",
      "landscape/slab-grass-joints",
      "landscape/hexagon-slab-path",
      "landscape/diamond-slabs-lawn",
      "landscape/cobble-circle",
      "landscape/stepping-slab-path",
      "landscape/crazy-paving-lawn",
      "landscape/slab-red-joints",
    ],
  },
  "slabs-kerbs-steps": {
    cover: "slabs/slab-yard",
    gallery: [
      "slabs/kerb-stones",
      "slabs/slab-stack-wide",
      "cladding/block-wall-steps",
      "slabs/slab-stack",
      "slabs/slab-stock",
      "cobbles/slab-cobble-bands",
      "delivery/slab-truck-load",
    ],
  },
  "stone-furniture": {
    cover: "furniture/park-benches",
    gallery: [
      "furniture/round-table-benches",
      "structures/stone-gazebo",
      "structures/stone-pergola",
      "structures/granite-posts-field",
      "cladding/pillar-cladding",
    ],
  },
  "custom-stone": {
    cover: "landscape/cobble-circle",
    gallery: [
      "structures/stone-gazebo",
      "cladding/mosaic-pattern-wall",
      "cobbles/cross-circle-pattern",
      "landscape/stone-circle",
      "material/granite-cube-cross",
      "cobbles/two-tone-squares",
      "structures/stone-pergola",
    ],
  },
};

/**
 * Representative swatch photos per stone. Grey, black and yellow are clear matches;
 * multi red, kallalli sira and magadi red mappings should be confirmed with the client.
 */
export const stoneMedia: Record<StoneSlug, ImgKey> = {
  grey: "material/grey-cobbles",
  black: "material/black-cobbles",
  "multi-red": "material/red-cobble-set",
  yellow: "material/yellow-cobble-samples",
  "kallalli-sira": "material/grey-finish-samples",
  "magadi-red": "material/pink-cobble-in-hand",
};

export type ProjectTag = "Cobble Paving" | "Wall Cladding" | "Landscape" | "Furniture & Structures" | "Supply & Logistics";

export const projectTags: ProjectTag[] = [
  "Cobble Paving",
  "Wall Cladding",
  "Landscape",
  "Furniture & Structures",
  "Supply & Logistics",
];

/** Project gallery: real work photographed by the client. */
export const projects: { img: ImgKey; tag: ProjectTag; title: string }[] = [
  { img: "cobbles/fan-pattern-courtyard", tag: "Cobble Paving", title: "Fan-pattern courtyard" },
  { img: "cobbles/driveway-porch", tag: "Cobble Paving", title: "Villa driveway" },
  { img: "cladding/pattern-showcase-wall", tag: "Wall Cladding", title: "Cladding pattern wall" },
  { img: "cobbles/nested-squares", tag: "Cobble Paving", title: "Nested-square forecourt" },
  { img: "structures/stone-gazebo", tag: "Furniture & Structures", title: "Granite gazebo" },
  { img: "landscape/garden-slab-paving", tag: "Landscape", title: "Garden slab paving" },
  { img: "cladding/mosaic-pattern-wall", tag: "Wall Cladding", title: "Geometric feature wall" },
  { img: "cobbles/cobble-bridge-path", tag: "Cobble Paving", title: "Cobbled walkway" },
  { img: "furniture/park-benches", tag: "Furniture & Structures", title: "Garden benches & tables" },
  { img: "landscape/stone-circle", tag: "Landscape", title: "Stone circle" },
  { img: "cladding/entrance-facade", tag: "Wall Cladding", title: "Entrance facade" },
  { img: "cobbles/driveway-circle-pattern", tag: "Cobble Paving", title: "Circular forecourt pattern" },
  { img: "landscape/stepping-slabs-lawn", tag: "Landscape", title: "Stepping slabs in lawn" },
  { img: "structures/stone-pergola", tag: "Furniture & Structures", title: "Stone pergola" },
  { img: "cladding/arched-verandah", tag: "Wall Cladding", title: "Arched verandah cladding" },
  { img: "cobbles/two-tone-squares", tag: "Cobble Paving", title: "Two-tone square pattern" },
  { img: "landscape/hexagon-slab-path", tag: "Landscape", title: "Hexagon slab path" },
  { img: "cladding/red-crazy-cladding", tag: "Wall Cladding", title: "Red random rubble" },
  { img: "cobbles/black-cobble-lawn", tag: "Cobble Paving", title: "Black cobble paving" },
  { img: "furniture/round-table-benches", tag: "Furniture & Structures", title: "Round table set" },
  { img: "cladding/ledge-gold-cladding", tag: "Wall Cladding", title: "Ledge stone cladding" },
  { img: "landscape/diamond-slabs-lawn", tag: "Landscape", title: "Diamond slab layout" },
  { img: "cobbles/red-cobble-paving", tag: "Cobble Paving", title: "Red cobble paving" },
  { img: "cladding/boundary-wall-cladding", tag: "Wall Cladding", title: "Boundary wall" },
  { img: "cobbles/banded-pathway", tag: "Cobble Paving", title: "Banded pathway" },
  { img: "landscape/cobble-circle", tag: "Landscape", title: "Cobble rosette" },
  { img: "cladding/facade-pattern", tag: "Wall Cladding", title: "Patterned facade" },
  { img: "cobbles/fan-pattern-lawn", tag: "Cobble Paving", title: "Fan pattern by the lawn" },
  { img: "landscape/stepping-slab-path", tag: "Landscape", title: "Stepping slab path" },
  { img: "cobbles/cross-circle-pattern", tag: "Cobble Paving", title: "Cross & circle motif" },
  { img: "slabs/slab-yard", tag: "Supply & Logistics", title: "Slab stock yard" },
  { img: "delivery/cobbles-truck-load", tag: "Supply & Logistics", title: "Cobbles dispatched" },
  { img: "slabs/kerb-stones", tag: "Supply & Logistics", title: "Kerb stones ready" },
  { img: "delivery/slab-truck-load", tag: "Supply & Logistics", title: "Slabs packed for site" },
  { img: "material/grey-cobble-stock", tag: "Supply & Logistics", title: "Grey cobble stock" },
];
