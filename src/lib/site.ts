export const SITE_NAME = "Atlas Supply Co.";
// Placeholder domain — replace with the real one before deploying (used for canonicals, sitemap, OG).
export const SITE_URL = "https://atlas-supply-iota.vercel.app/";
export const SITE_DESCRIPTION =
  "Lightweight, repairable outdoor gear since 1974. Tents, packs, sleep systems and camp kitchen — field-tested, guaranteed for life, with a 30-night trial.";
export const CONTACT_EMAIL = "basecamp@atlassupply.example";
export const FREE_SHIPPING = 100;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop/", label: "Shop" },
  { href: "/pack-builder/", label: "Pack builder" },
  { href: "/journal/", label: "Journal" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
];

/** Photos are self-hosted in /public/images so they never depend on a third-party CDN. */
export const img = (id: string) => `/images/${id}.jpg`;

export const PHOTOS = {
  valley: "1464822759023-fed622ff2c3b",
  ridge: "1470071459604-3b5ec3a7fe05",
  campfire: "1478131143081-80f7f84ca84d",
  compass: "1484910292437-025e5d13ce87",
  tipi: "1496080174650-637e3f22fa03",
  layers: "1500534314209-a25ddb2bd429",
  hiker: "1501555088652-021faa106b9b",
  forestTent: "1501703979959-797917eb21c8",
  tentDoor: "1504280390367-361c6d9f38f4",
  clouds: "1506905925346-21bda4d32df4",

  milkyWay: "1517824806704-9040b037703b",
  mistyCamp: "1533873984035-25970ab07461",
  hikers: "1551632811-561732d1e306",
  fair: "1571863533956-01c88e79957e",
  rain: "1571687949921-1306bfb24b72",
  snow: "1455496231601-e6195da1f841",
  night: "1537905569824-f89f14cceb68",
} as const;

export const OG = { url: "/og.png", width: 1200, height: 630, alt: "Atlas Supply Co. — lightweight outdoor gear since 1974" };

/** The whole palette: paper, ink and four 70s catalogue tones. */
export const INK = {
  rust: "#c4552d",
  mustard: "#e0a73a",
  forest: "#2f4a3a",
  sage: "#7a9a86",
  sky: "#8fb3c4",
  clay: "#d9a589",
  earth: "#6b4a32",
  ink: "#22241f",
} as const;
export type InkName = keyof typeof INK;
