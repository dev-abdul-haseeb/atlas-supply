import { PHOTOS } from "./site";

/* ---------- The route: a 4-stop trail drawn as you scroll ---------- */
export const WAYPOINTS = [
  { at: 0, day: "Day 1 · 07:30", km: 0, elev: 640, title: "Trailhead", text: "Boots laced, poles set. The first 4 km climb through old pines — slow and steady.", gear: ["atlas-45-pack", "carbon-trekking-poles"] },
  { at: 0.36, day: "Day 1 · 16:10", km: 12, elev: 1180, title: "Pine Lake camp", text: "Pitch on the flat bench above the water. Filter a few litres before the sun drops.", gear: ["ridgeline-2p-tent", "squeeze-filter", "pocket-stove"] },
  { at: 0.7, day: "Day 2 · 11:40", km: 21, elev: 1890, title: "Saddle Pass", text: "Wind picks up on the saddle. Puffer on, snack break in the lee of the cairn.", gear: ["alpine-puffer", "ridge-beanie"] },
  { at: 1, day: "Day 2 · 19:55", km: 28, elev: 2240, title: "Summit camp", text: "Golden hour above the clouds. A warm bag, a hot drink and a sky full of stars.", gear: ["summit-down-bag", "enamel-camp-mug", "beacon-headlamp"] },
];

/* ---------- Pack-builder presets ---------- */
export const PRESETS = [
  { id: "ul", name: "Ultralight weekend", items: ["solo-trekker-tent", "trail-quilt", "cloudrest-air-pad", "ramble-22-daypack", "pocket-stove", "titanium-pot", "squeeze-filter", "beacon-headlamp", "carbon-trekking-poles"] },
  { id: "classic", name: "Classic 3-day", items: ["ridgeline-2p-tent", "summit-down-bag", "cloudrest-air-pad", "atlas-45-pack", "pocket-stove", "titanium-pot", "enamel-camp-mug", "squeeze-filter", "beacon-headlamp", "alpine-puffer", "merino-hiking-socks"] },
  { id: "hang", name: "Hammock overnighter", items: ["canopy-hammock", "trail-quilt", "atlas-45-pack", "pocket-stove", "enamel-camp-mug", "ember-lantern", "trailhead-fleece"] },
];

/* ---------- Journal ---------- */
export interface Post {
  slug: string;
  title: string;
  kicker: string;
  date: string;
  read: string;
  photo: string;
  excerpt: string;
  body: { h?: string; p: string }[];
  gear: string[];
}

export const POSTS: Post[] = [
  {
    slug: "saddle-pass-loop", title: "Three days on the Saddle Pass loop", kicker: "Trip report", date: "2026-10-12", read: "6 min", photo: PHOTOS.clouds,
    excerpt: "28 km, 1,600 m of climbing and one very windy saddle. Here's the route, the camps and everything we carried.",
    body: [
      { p: "We'd been staring at the Saddle Pass loop on the map for two summers. In October the crowds were gone, the larches had turned gold and the forecast gave us a three-day window. We took it." },
      { h: "Day one: pines and a lake", p: "The trail leaves the car park through old pine forest and climbs steadily for four kilometres. It's the kind of climb that rewards a slow pace — we stopped twice to adjust hip belts and once for a very confident marmot. Pine Lake appears suddenly, a flat bench of granite above dark water. We pitched early, filtered water for the evening and watched the light leave the far ridge." },
      { h: "Day two: the saddle", p: "Above the lake the trail turns to scree switchbacks. The saddle itself is a narrow gap between two peaks where the wind funnels hard; we pulled puffers on for the first time and ate lunch behind the stone cairn. From there it's an easy ridge walk to the summit camp — and a sunset above a sea of cloud that made every gram worth carrying." },
      { h: "What we'd change", p: "We carried too much food (we always do) and not enough warm layers for the summit night. Next time: one less dinner, one more beanie. Our full pack list is below." },
    ],
    gear: ["atlas-45-pack", "ridgeline-2p-tent", "summit-down-bag", "alpine-puffer"],
  },
  {
    slug: "cut-2kg-base-weight", title: "How to cut 2 kg from your base weight", kicker: "Field guide", date: "2026-09-02", read: "5 min", photo: PHOTOS.hiker,
    excerpt: "You don't need to buy everything new. Most of the weight hides in the big three, and in the 'just in case' pile.",
    body: [
      { p: "Base weight is everything in your pack except food, water and fuel. Get it down and every climb feels shorter. The good news: you can usually lose two kilos without spending much at all." },
      { h: "Weigh everything first", p: "Put every item on a kitchen scale and write it down. Our pack builder does the maths for you. Seeing '340 g' next to a camp towel you never use is surprisingly motivating." },
      { h: "Start with the big three", p: "Your shelter, sleep system and pack are usually more than half your base weight. Swapping a 2.5 kg tent for a 1.4 kg one saves more than a hundred tiny tweaks." },
      { h: "Ditch the 'just in case' pile", p: "Second torch, extra knife, a full first-aid kit for a day you'll never need it. Keep the essentials, share group gear with your partner, and leave the rest at home." },
    ],
    gear: ["solo-trekker-tent", "trail-quilt", "ramble-22-daypack"],
  },
  {
    slug: "first-overnight", title: "Packing for your first overnight", kicker: "Beginners", date: "2026-07-18", read: "4 min", photo: PHOTOS.tentDoor,
    excerpt: "A short, honest checklist for your first night out — what you really need, and what can wait.",
    body: [
      { p: "Your first overnight should be short, close to the car and in good weather. The goal is to learn your gear, not to suffer." },
      { h: "Sleep warm", p: "The thing that ruins first trips is a cold night. Bring a sleeping pad with a decent R-value (4 or more for spring and autumn) and a bag rated a few degrees below the forecast low." },
      { h: "Keep cooking simple", p: "A small gas stove, one pot and food that only needs boiling water. Practise lighting the stove at home first." },
      { h: "Light, water, layers", p: "A headlamp, a way to treat water and a warm layer for the evening. Everything else is a bonus." },
    ],
    gear: ["cloudrest-air-pad", "pocket-stove", "beacon-headlamp", "squeeze-filter"],
  },
  {
    slug: "leave-it-better", title: "Leave it better than you found it", kicker: "Stewardship", date: "2026-05-30", read: "3 min", photo: PHOTOS.mistyCamp,
    excerpt: "Plan ahead, camp on durable ground, pack out everything. Small habits that keep wild places wild.",
    body: [
      { p: "Every trail we love exists because people before us looked after it. Here are the habits we try to practise on every trip." },
      { h: "Plan and camp lightly", p: "Know the rules for the area, stick to established trails and pitch on durable ground — rock, gravel or existing sites — at least 60 m from lakes and streams." },
      { h: "Pack it out", p: "All of it: food scraps, wrappers and toilet paper. A spare zip bag in the lid pocket makes this easy." },
      { h: "Fire and wildlife", p: "Use a stove instead of a fire where you can, keep fires small where they're allowed, and never feed wildlife — not even that very confident marmot." },
    ],
    gear: ["pocket-stove", "ember-lantern"],
  },
];

/* ---------- About ---------- */
export const TIMELINE = [
  { year: "1974", text: "Ruth and Walt Atlas sew their first external-frame pack in a garage at the foot of the hills." },
  { year: "1981", text: "The mail-order catalogue launches. 40 pages, two colours, hand-drawn illustrations." },
  { year: "1996", text: "Lifetime repair promise: anything we make, we'll fix, forever." },
  { year: "2012", text: "The Atlas 45 is born — still our flagship pack, now in its fourth version." },
  { year: "2021", text: "Every fabric switches to recycled or responsibly sourced materials." },
  { year: "2026", text: "52 years in, 31,000 repairs done, and the catalogue still has illustrations." },
];

export const VALUES = [
  { title: "Guaranteed for life", text: "If it breaks, we'll repair it. If we can't repair it, we'll replace it. No receipt needed.", stat: "31,000", unit: "repairs and counting" },
  { title: "Light, not flimsy", text: "We cut grams by design, not by cutting corners. Every product is field-tested for a full season.", stat: "4.2", unit: "kg lightest base weight" },
  { title: "Recycled first", text: "Recycled nylon and polyester, responsibly sourced down and merino, PFC-free coatings.", stat: "92%", unit: "recycled fabrics" },
];

export const REVIEWS = [
  { name: "Maya L.", where: "Saddle Pass, Oct", text: "The Ridgeline survived a proper storm on the ridge. Pitched it in the dark in four minutes and slept like a baby.", product: "Ridgeline 2P Tent" },
  { name: "Owen R.", where: "Verified buyer", text: "Ripped my Atlas 45 on a rock after six years. Sent it in, got it back repaired for free with a handwritten note.", product: "Atlas 45 Pack" },
  { name: "Ines P.", where: "Thru-hiker", text: "Used the pack builder to cut my base weight from 8.6 to 6.1 kg. My knees send their regards.", product: "Pack builder" },
];

/* ---------- FAQ ---------- */
export const FAQS = [
  {
    id: "orders", group: "Orders & shipping",
    items: [
      { q: "How fast do you ship?", a: "Orders placed before 2 p.m. ship the same day from our warehouse. Standard delivery takes 2–4 working days." },
      { q: "How much is shipping?", a: "Standard shipping is $8 and free on orders over $100. Express (next working day) is $18." },
      { q: "Do you ship internationally?", a: "Yes, to over 30 countries. Duties and taxes are calculated at checkout so there are no surprises." },
    ],
  },
  {
    id: "trial", group: "30-night trial & returns",
    items: [
      { q: "What is the 30-night trial?", a: "Use your tent, sleeping bag or pad on real trips for up to 30 nights. If it isn't right, send it back for a full refund — dirty is fine." },
      { q: "How do I return something?", a: "Start a return from your order email. We'll send a prepaid label, and refunds are issued within 3 days of the item reaching us." },
    ],
  },
  {
    id: "repairs", group: "Lifetime repairs",
    items: [
      { q: "What does 'guaranteed for life' mean?", a: "If any Atlas product fails because of materials or workmanship, we'll repair it free. Wear and tear gets repaired at cost — usually less than a takeaway." },
      { q: "How do I send something for repair?", a: "Fill in the repair form with a photo of the damage. Most repairs are done within two weeks in our own workshop." },
    ],
  },
  {
    id: "sizing", group: "Sizing & fit",
    items: [
      { q: "Which pack size should I choose?", a: "Measure your torso from the bony bump at the base of your neck to the top of your hip bones. Under 46 cm, choose S/M; over 46 cm, M/L." },
      { q: "Do the jackets run small?", a: "They're cut for layering over a fleece. If you're between sizes and like a trim fit, size down." },
    ],
  },
];

export const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
