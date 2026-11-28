import { INK, type InkName } from "./site";

export type Cat = "shelter" | "sleep" | "packs" | "kitchen" | "light" | "apparel" | "trail";
export type ArtKind = "tent" | "tipi" | "hammock" | "bag" | "pad" | "pack" | "daypack" | "stove" | "pot" | "mug" | "filter" | "headlamp" | "lantern" | "compass" | "jacket" | "fleece" | "beanie" | "socks" | "poles";

export interface Size {
  label: string;
  price: number;
}
export interface Product {
  slug: string;
  no: number;
  name: string;
  cat: Cat;
  kind: ArtKind;
  sizes: Size[];
  option?: { label: string; values: string[] };
  /** grams */
  weight: number;
  specs: [string, string][];
  blurb: string;
  description: string;
  inks: [InkName, InkName];
  tag?: string;
  /** self-hosted product photo id (public/images) */
  photo?: string;
  /** essential for the pack builder's checklist */
  essential?: boolean;
}

export const CATS: { id: Cat | "all"; label: string }[] = [
  { id: "all", label: "All gear" },
  { id: "shelter", label: "Shelter" },
  { id: "sleep", label: "Sleep" },
  { id: "packs", label: "Packs" },
  { id: "kitchen", label: "Camp kitchen" },
  { id: "light", label: "Light & nav" },
  { id: "apparel", label: "Apparel" },
  { id: "trail", label: "Trail tools" },
];

const one = (p: number): Size[] => [{ label: "One size", price: p }];
const sized = (p: number, labels: string[]): Size[] => labels.map((label) => ({ label, price: p }));

const LIST: Omit<Product, "no">[] = [
  {
    slug: "ridgeline-2p-tent", photo: "1571863533956-01c88e79957e", name: "Ridgeline 2P Tent", cat: "shelter", kind: "tent", sizes: one(389), option: { label: "Fly colour", values: ["Rust", "Sage"] }, weight: 1420, inks: ["rust", "mustard"], tag: "Bestseller", essential: true,
    specs: [["Capacity", "2 people"], ["Packed weight", "1.42 kg"], ["Floor", "213 × 127 cm"], ["Peak height", "102 cm"], ["Seasons", "3-season"], ["Fabric", "Recycled 20D ripstop"]],
    blurb: "Two doors, two porches, one pole set. Pitches in three minutes.",
    description: "Our best-selling backpacking tent: a single hubbed pole set, two doors and big vestibules for boots and packs. The fly pitches first in the rain, and every seam is taped. Guaranteed for life — if it ever breaks, we'll fix it.",
  },
  {
    slug: "solo-trekker-tent", photo: "1734445559395-e347be65513a", name: "Solo Trekker", cat: "shelter", kind: "tipi", sizes: one(279), weight: 890, inks: ["mustard", "forest"], tag: "Ultralight",
    specs: [["Capacity", "1 person"], ["Packed weight", "890 g"], ["Pitch", "Single trekking pole"], ["Peak height", "125 cm"], ["Seasons", "3-season"], ["Fabric", "Silnylon 15D"]],
    blurb: "A one-pole pyramid that pitches with your trekking pole.",
    description: "Leave the tent poles at home: the Solo Trekker pitches with one trekking pole and six stakes. Steep walls shed wind and snow, and the mesh inner unclips for a floorless summer shelter under 600 g.",
  },
  {
    slug: "canopy-hammock", photo: "1445307806294-bff7f67ff225", name: "Canopy Hammock", cat: "shelter", kind: "hammock", sizes: one(89), option: { label: "Colour", values: ["Forest", "Mustard"] }, weight: 520, inks: ["forest", "mustard"],
    specs: [["Length", "290 cm"], ["Weight", "520 g incl. straps"], ["Max load", "150 kg"], ["Straps", "Tree-friendly, 3 m"]],
    blurb: "Hang camp anywhere there are two trees.",
    description: "A roomy gathered-end hammock with tree-friendly straps and a built-in stuff sack. Lay diagonally for a flat lie, or just nap by the lake.",
  },
  {
    slug: "summit-down-bag", photo: "1558477280-1bfed08ea5db", name: "Summit −5° Down Bag", cat: "sleep", kind: "bag", sizes: sized(329, ["Regular", "Long"]), weight: 980, inks: ["rust", "forest"], tag: "Bestseller", essential: true,
    specs: [["Comfort", "−1°C"], ["Limit", "−5°C"], ["Fill", "650 g of 800-fill RDS down"], ["Weight", "980 g"], ["Packed", "18 × 30 cm"]],
    blurb: "Warm to −5°C and packs to the size of a loaf of bread.",
    description: "Responsibly sourced 800-fill down in a trapezoid baffle design that keeps loft where you need it. Draft collar, anti-snag zip and a hood that cinches with one hand.",
  },
  {
    slug: "trail-quilt", photo: "1486999619268-6aa409dbecd1", name: "Trail Quilt 5°", cat: "sleep", kind: "bag", sizes: sized(239, ["Regular", "Long"]), weight: 640, inks: ["mustard", "sage"], tag: "Ultralight",
    specs: [["Comfort", "5°C"], ["Fill", "400 g of 800-fill down"], ["Weight", "640 g"], ["Footbox", "Sewn, draft-proof"]],
    blurb: "Everything a sleeping bag does, minus the bit you squash.",
    description: "Down you lie on doesn't keep you warm, so the quilt leaves it out. Pad straps stop drafts; the sewn footbox keeps toes toasty. Our ultralight favourite for summer.",
  },
  {
    slug: "cloudrest-air-pad", photo: "1708105559945-ad5d6612c78c", name: "Cloudrest Air Pad", cat: "sleep", kind: "pad", sizes: sized(149, ["Regular", "Wide"]), weight: 410, inks: ["sky", "rust"], essential: true,
    specs: [["R-value", "4.2"], ["Thickness", "7.5 cm"], ["Weight", "410 g"], ["Inflation", "Pump sack included"]],
    blurb: "7.5 cm of quiet, warm air. R-value 4.2.",
    description: "Reflective baffles hold your body heat for three-season use, and the fabric doesn't crinkle every time you roll over. The included pump sack doubles as a dry bag.",
  },
  {
    slug: "atlas-45-pack", photo: "1680983746885-70695c2c1b05", name: "Atlas 45 Pack", cat: "packs", kind: "pack", sizes: sized(249, ["S/M", "M/L"]), option: { label: "Colour", values: ["Rust", "Forest"] }, weight: 1150, inks: ["rust", "mustard"], tag: "Our flagship", essential: true,
    specs: [["Volume", "45 L"], ["Weight", "1.15 kg"], ["Max load", "16 kg"], ["Frame", "Removable aluminium stay"], ["Fabric", "Recycled 210D nylon"]],
    blurb: "The pack we named the company after. Carries 16 kg like it's 10.",
    description: "A removable aluminium stay and wide hip belt put the weight on your hips, not your shoulders. Roll-top main bag, stretch front pocket and two bottle pockets you can actually reach.",
  },
  {
    slug: "ramble-22-daypack", photo: "1618901041775-7327dd8de820", name: "Ramble 22 Daypack", cat: "packs", kind: "daypack", sizes: one(119), option: { label: "Colour", values: ["Mustard", "Sage"] }, weight: 620, inks: ["mustard", "forest"],
    specs: [["Volume", "22 L"], ["Weight", "620 g"], ["Back panel", "Ventilated mesh"], ["Hydration", "Sleeve + port"]],
    blurb: "For day hikes, summits and the commute that feels like one.",
    description: "A ventilated back panel, a hip belt you can tuck away and a lid pocket for snacks. Fits a 2 L reservoir and a jacket with room to spare.",
  },
  {
    slug: "pocket-stove", photo: "1546890948-82b45c9712c2", name: "Pocket Stove", cat: "kitchen", kind: "stove", sizes: one(59), weight: 85, inks: ["mustard", "rust"], essential: true,
    specs: [["Weight", "85 g"], ["Boil time", "3.5 min / 1 L"], ["Ignition", "Piezo"], ["Fuel", "Screw-on gas canister"]],
    blurb: "Boils a litre in 3.5 minutes and folds to the size of an egg.",
    description: "Three fold-out pot supports, a piezo igniter and a flame you can turn down to a simmer. Fits inside our Titanium Pot with a small gas canister.",
  },
  {
    slug: "titanium-pot", photo: "1768146336075-c081a5702c50", name: "Titanium Pot 750", cat: "kitchen", kind: "pot", sizes: one(49), weight: 110, inks: ["sage", "mustard"], essential: true,
    specs: [["Volume", "750 ml"], ["Weight", "110 g"], ["Handles", "Folding, silicone-coated"], ["Lid", "Strain holes"]],
    blurb: "A pot, a mug and a stove case in one.",
    description: "Pure titanium, so it's light and never tastes of metal. Measuring marks inside, folding handles and a lid with strain holes for pasta.",
  },
  {
    slug: "enamel-camp-mug", photo: "1792242468756-d4025f67f24f", name: "Enamel Camp Mug", cat: "kitchen", kind: "mug", sizes: one(22), option: { label: "Colour", values: ["Mustard", "Rust", "Forest"] }, weight: 160, inks: ["mustard", "forest"],
    specs: [["Volume", "350 ml"], ["Weight", "160 g"], ["Finish", "Speckled enamel on steel"]],
    blurb: "Speckled, chip-proof and very photogenic.",
    description: "A classic speckled enamel mug with our 1974 badge. Goes on the stove, in the fire or in the dishwasher. It'll outlive us all.",
  },
  {
    slug: "squeeze-filter", photo: "1558169550-45825435a09b", name: "Squeeze Filter", cat: "kitchen", kind: "filter", sizes: one(45), weight: 85, inks: ["sky", "forest"], essential: true,
    specs: [["Removes", "99.9999% bacteria"], ["Weight", "85 g"], ["Flow", "1.7 L / min"], ["Lifespan", "Up to 1,000 L before replacement"]],
    blurb: "Drink straight from the stream, safely.",
    description: "A hollow-fibre filter that screws onto the included soft flask or most bottles. Backflush to clean it in the field — no pumping, no chemicals, no waiting.",
  },
  {
    slug: "beacon-headlamp", photo: "1630275383125-2ecfa5f431d5", name: "Beacon Headlamp", cat: "light", kind: "headlamp", sizes: one(49), weight: 72, inks: ["rust", "ink"], essential: true,
    specs: [["Brightness", "450 lumens"], ["Weight", "72 g"], ["Battery", "USB-C rechargeable"], ["Modes", "Flood, spot, red night-vision"]],
    blurb: "450 lumens, red night mode, charges over USB-C.",
    description: "A tilting lamp with a wide flood beam for camp and a spot beam for night hiking. Red mode keeps your night vision — and your tentmate's goodwill.",
  },
  {
    slug: "ember-lantern", photo: "1555488205-d5e67846cf40", name: "Ember Lantern", cat: "light", kind: "lantern", sizes: one(39), weight: 190, inks: ["mustard", "rust"],
    specs: [["Brightness", "300 lumens"], ["Run time", "Up to 60 h"], ["Weight", "190 g"], ["Extras", "Hook, USB power bank"]],
    blurb: "A warm, flickering candle mode for the camp table.",
    description: "Warm-white LEDs with a candle-flicker mode, a hanging hook and a built-in power bank to top up your phone. Folds flat when it's not glowing.",
  },
  {
    slug: "baseplate-compass", photo: "1505778276668-26b3ff7af103", name: "Baseplate Compass", cat: "light", kind: "compass", sizes: one(34), weight: 30, inks: ["sky", "rust"],
    specs: [["Weight", "30 g"], ["Declination", "Adjustable"], ["Scales", "1:25k, 1:50k"], ["Extras", "Magnifier, lanyard"]],
    blurb: "Because phone batteries die and needles don't.",
    description: "A liquid-damped needle, adjustable declination and map scales printed in our retro catalogue type. Comes with a free map & compass guide.",
  },
  {
    slug: "alpine-puffer", photo: "1548624313-0396c75e4b1a", name: "Alpine Puffer Jacket", cat: "apparel", kind: "jacket", sizes: sized(229, ["S", "M", "L", "XL"]), option: { label: "Colour", values: ["Rust", "Forest", "Mustard"] }, weight: 380, inks: ["rust", "mustard"], tag: "New", essential: true,
    specs: [["Fill", "100 g of 800-fill down"], ["Weight", "380 g"], ["Packs into", "Own pocket"], ["Shell", "Recycled 15D nylon, DWR"]],
    blurb: "Down warmth that packs into its own pocket.",
    description: "Our warmest jacket for its weight, built for cold summits and colder camp mornings. Stuffs into its chest pocket, which doubles as a pillow.",
  },
  {
    slug: "trailhead-fleece", photo: "1788088133499-559410a9c3dc", name: "Trailhead Fleece", cat: "apparel", kind: "fleece", sizes: sized(119, ["S", "M", "L", "XL"]), option: { label: "Colour", values: ["Sage", "Mustard"] }, weight: 420, inks: ["sage", "rust"],
    specs: [["Fabric", "Recycled grid fleece"], ["Weight", "420 g"], ["Zip", "Half zip"], ["Pockets", "Kangaroo chest pocket"]],
    blurb: "A 70s-style half-zip that breathes on the climb.",
    description: "A breathable grid fleece in a retro half-zip cut with a contrast yoke. Warm when you stop, cool when you move, and comfortable at the pub afterwards.",
  },
  {
    slug: "ridge-beanie", photo: "1612887726773-e64e20cf08fe", name: "Ridge Beanie", cat: "apparel", kind: "beanie", sizes: one(32), option: { label: "Colour", values: ["Rust", "Mustard", "Forest"] }, weight: 70, inks: ["rust", "mustard"],
    specs: [["Fabric", "Merino wool blend"], ["Weight", "70 g"], ["Fit", "Cuffed, one size"]],
    blurb: "A cuffed merino beanie with a stripe and a pompom.",
    description: "Soft, itch-free merino with our triple-stripe cuff. Warm enough for frosty camp mornings, light enough to forget it's in your pocket.",
  },
  {
    slug: "merino-hiking-socks", photo: "1641399050826-9616c90427bb", name: "Merino Hiking Socks", cat: "apparel", kind: "socks", sizes: sized(24, ["S", "M", "L"]), weight: 80, inks: ["forest", "mustard"], essential: true,
    specs: [["Fabric", "68% merino"], ["Cushion", "Full under-foot"], ["Weight", "80 g / pair"], ["Guarantee", "Lifetime — wear holes, get a new pair"]],
    blurb: "Wear a hole in them and we'll send a new pair. Forever.",
    description: "Cushioned merino that stays warm wet and doesn't smell after day three. Guaranteed for life: send back a worn-through pair and we'll replace it free.",
  },
  {
    slug: "carbon-trekking-poles", photo: "1632411316785-33d395035a3c", name: "Carbon Trekking Poles", cat: "trail", kind: "poles", sizes: one(139), weight: 390, inks: ["ink", "rust"],
    specs: [["Weight", "390 g / pair"], ["Length", "100–130 cm"], ["Lock", "Flick-lock"], ["Grips", "Cork, extended foam"]],
    blurb: "Save your knees on the descents. Pitch your tent with them too.",
    description: "Three-section carbon poles with cork grips and flick-locks you can work in gloves. They double as the pole for our Solo Trekker shelter.",
  },
];

export const PRODUCTS: Product[] = LIST.map((p, i) => ({ ...p, no: 1 + i }));
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const fromPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price));
export const catLabel = (c: Cat) => CATS.find((x) => x.id === c)?.label ?? c;
export const inkOf = (n: InkName) => INK[n];
export const kg = (g: number) => (g >= 1000 ? `${(g / 1000).toFixed(2).replace(/0$/, "")} kg` : `${g} g`);
export const related = (p: Product, n = 4) => {
  const same = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat === p.cat);
  const rest = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat !== p.cat && x.essential);
  return [...same, ...rest].slice(0, n);
};
