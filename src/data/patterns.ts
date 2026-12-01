import type { AccentKey } from "./accents";
import type { ImgKey } from "./images";
import type { PatternKind } from "@/components/stone-art";

/** Laying-pattern lookbook. Photos are the client's own installations. */
export type Pattern = {
  kind: PatternKind;
  name: string;
  family: "Paving" | "Landscape" | "Walls";
  accent: AccentKey;
  photo: ImgKey;
  body: string;
  bestFor: string[];
  stone: string;
};

export const patterns: Pattern[] = [
  {
    kind: "fan",
    name: "European Fan",
    family: "Paving",
    accent: "slate",
    photo: "cobbles/fan-pattern-lawn",
    body: "Overlapping arcs of small setts, laid by hand one row at a time. The curves spread load well and give large courtyards a sense of movement.",
    bestFor: ["Courtyards", "Driveways", "Heritage looks"],
    stone: "Grey or black hand-cut cobbles, 90–100 mm",
  },
  {
    kind: "circle",
    name: "Concentric Circle",
    family: "Paving",
    accent: "slate",
    photo: "cobbles/driveway-circle-pattern",
    body: "Rings of cobbles radiating from a centre point. It makes a natural focal point at a porch, a fountain or a turning circle.",
    bestFor: ["Porches", "Turning circles", "Plazas"],
    stone: "Grey cobbles with a contrasting black ring",
  },
  {
    kind: "squares",
    name: "Nested Squares",
    family: "Paving",
    accent: "granite",
    photo: "cobbles/nested-squares",
    body: "Bands of contrasting granite stepped inwards to frame a space. Clean and geometric, it suits modern elevations.",
    bestFor: ["Forecourts", "Entrance pads", "Terraces"],
    stone: "Grey and black machine-cut cobbles",
  },
  {
    kind: "bands",
    name: "Slab & Sett Bands",
    family: "Paving",
    accent: "sand",
    photo: "cobbles/slab-cobble-bands",
    body: "Wide granite slabs separated by single rows of dark setts. The bands guide the eye and break up long runs of paving.",
    bestFor: ["Walkways", "Long driveways", "Commercial frontages"],
    stone: "Flamed slabs with black cobble bands",
  },
  {
    kind: "hex",
    name: "Hexagon Slabs",
    family: "Landscape",
    accent: "moss",
    photo: "landscape/hexagon-slab-path",
    body: "Six-sided slabs with wide dark joints. A graphic, contemporary path that still feels natural in a garden.",
    bestFor: ["Garden paths", "Clubhouses", "Resorts"],
    stone: "Grey granite, flamed or bush-hammered",
  },
  {
    kind: "grass",
    name: "Grass-Joint Slabs",
    family: "Landscape",
    accent: "moss",
    photo: "landscape/slab-grass-joints",
    body: "Large slabs set with open joints for grass or turf. Water soaks in and the lawn stays green between the stone.",
    bestFor: ["Lawns", "Parking pads", "Villas"],
    stone: "Large-format granite slabs",
  },
  {
    kind: "crazy",
    name: "Crazy Paving",
    family: "Walls",
    accent: "terracotta",
    photo: "cladding/red-crazy-cladding",
    body: "Irregular pieces fitted like a jigsaw, with no two joints alike. Warm red stone makes it a bold feature wall.",
    bestFor: ["Feature walls", "Compound walls", "Garden edges"],
    stone: "Red granite, natural split face",
  },
  {
    kind: "mosaic",
    name: "Geometric Mosaic",
    family: "Walls",
    accent: "terracotta",
    photo: "cladding/mosaic-pattern-wall",
    body: "Rectangles of mixed size and colour, composed like a painting. Each wall is set out by hand on site.",
    bestFor: ["Elevations", "Reception walls", "Gate pillars"],
    stone: "Mixed granites: grey, black and red",
  },
  {
    kind: "rubble",
    name: "Random Rubble",
    family: "Walls",
    accent: "sand",
    photo: "cladding/rubble-pillar",
    body: "Rough-dressed stones in loose courses. It brings the honest texture of the quarry to pillars and boundary walls.",
    bestFor: ["Pillars", "Boundary walls", "Farmhouses"],
    stone: "Yellow and grey rubble stone",
  },
];
