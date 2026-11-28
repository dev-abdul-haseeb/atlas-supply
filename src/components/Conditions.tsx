"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { getProduct } from "@/lib/products";
import { img, PHOTOS } from "@/lib/site";

const CONDS = [
  {
    id: "fair", label: "Fair weather", photo: PHOTOS.fair, temp: "14 to 26°C", fx: "sun",
    title: "Long days, light loads.", alt: "An orange tent in a sunny mountain meadow",
    text: "Summer is when every gram counts. A quilt instead of a bag, a single-wall shelter, and more time looking at the view.",
    kit: ["solo-trekker-tent", "trail-quilt", "ramble-22-daypack", "squeeze-filter"],
  },
  {
    id: "rain", label: "Rain", photo: PHOTOS.rain, temp: "6 to 15°C", fx: "rain",
    title: "Stay dry, stay cheerful.", alt: "A tent pitched in the rain under dark clouds",
    text: "Pitch the fly first, keep the inner dry and give your boots a porch of their own. Taped seams do the rest.",
    kit: ["ridgeline-2p-tent", "trailhead-fleece", "merino-hiking-socks", "pocket-stove"],
  },
  {
    id: "snow", label: "Snow", photo: PHOTOS.snow, temp: "−8 to 2°C", fx: "snow",
    title: "Warm from the ground up.", alt: "A tent in deep snow surrounded by snowy pines",
    text: "Cold comes from below. Stack a high-R pad under a −5° bag, keep a puffer on at camp, and sleep with your filter so it doesn't freeze.",
    kit: ["summit-down-bag", "cloudrest-air-pad", "alpine-puffer", "ridge-beanie"],
  },
  {
    id: "night", label: "Night", photo: PHOTOS.milkyWay, temp: "Clear skies", fx: "stars",
    title: "Under a million stars.", alt: "A glowing tent under the night sky",
    text: "Red light keeps your night vision, a warm lantern makes camp feel like home, and a compass doesn't need batteries.",
    kit: ["beacon-headlamp", "ember-lantern", "baseplate-compass", "enamel-camp-mug"],
  },
] as const;

/* deterministic positions, so server and client render the same particles */
const P = Array.from({ length: 70 }, (_, i) => ({ x: (i * 37.3) % 100, y: (i * 61.7) % 100, d: (i % 7) / 7, s: 0.6 + ((i * 13) % 10) / 12 }));

/** Weather over the photo — rain, snow, stars or sun. It plays alongside the main content (08 secondary action). */
function Weather({ fx }: { fx: string }) {
  if (fx === "sun") return <div className="fx-sun" aria-hidden="true" />;
  const n = fx === "rain" ? 70 : fx === "snow" ? 55 : 45;
  return (
    <div className={`fx fx-${fx}`} aria-hidden="true">
      {P.slice(0, n).map((p, i) => (
        <i key={i} style={{ left: `${p.x}%`, top: fx === "stars" ? `${p.y * 0.7}%` : undefined, animationDelay: `${-p.d * (fx === "rain" ? 0.9 : fx === "snow" ? 9 : 3)}s`, ["--s" as string]: p.s }} />
      ))}
    </div>
  );
}

export default function Conditions() {
  const [id, setId] = useState<(typeof CONDS)[number]["id"]>("fair");
  const c = CONDS.find((x) => x.id === id)!;
  return (
    <div className="conds">
      <div className="cond-tabs" role="tablist" aria-label="Conditions">
        {CONDS.map((x) => (
          <button key={x.id} role="tab" aria-selected={id === x.id} className={`cond-tab ${id === x.id ? "on" : ""}`} onClick={() => setId(x.id)}>
            {id === x.id && <motion.span layoutId="cond-ink" className="cond-ink" transition={{ type: "spring", stiffness: 600, damping: 36 }} />}
            <span>{x.label}</span>
          </button>
        ))}
      </div>
      <div className="cond-body">
        <div className="cond-photo">
          <AnimatePresence initial={false}>
            {/* 04 pose to pose: each condition settles in from a slightly zoomed key frame */}
            <motion.img key={c.id} src={img(c.photo)} alt={c.alt} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.65, 0.05, 0.36, 1] }} />
          </AnimatePresence>
          <Weather key={c.fx} fx={c.fx} />
          <span className="cond-temp mono">{c.temp}</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={c.id} className="cond-card" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35, ease: [0.65, 0.05, 0.36, 1] }}>
            <p className="eyebrow mono"><span className="dot" />{c.label}</p>
            <h3 className="cond-title">{c.title}</h3>
            <p>{c.text}</p>
            <p className="mono rc-carry">What to pack</p>
            <ul className="rc-gear">
              {c.kit.map((s) => <li key={s}><Link href={`/shop/${s}/`}>{getProduct(s)!.name}</Link></li>)}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
