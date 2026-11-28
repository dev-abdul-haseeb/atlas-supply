"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { PRESETS } from "@/lib/content";
import { CATS, PRODUCTS, getProduct, kg } from "@/lib/products";
import { INK } from "@/lib/site";
import { ProductArt, ProductImage } from "./Art";
import { Gauge } from "./Home";

const CLASS = [
  { max: 4500, label: "Ultralight", tone: INK.forest, note: "Under 4.5 kg — fast, free and very smug." },
  { max: 9000, label: "Lightweight", tone: INK.mustard, note: "Under 9 kg — comfortable and capable." },
  { max: Infinity, label: "Traditional", tone: INK.earth, note: "9 kg and up — bombproof, but feel those hills." },
];

export default function PackBuilder() {
  const { addMany } = useCart();
  const [picked, setPicked] = useState<string[]>(PRESETS[1].items);
  const [preset, setPreset] = useState<string | null>(PRESETS[1].id);
  const [packScope, run] = useAnimate();
  const packRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const items = picked.map((s) => getProduct(s)!).filter(Boolean);
  const grams = items.reduce((n, p) => n + p.weight, 0);
  const price = items.reduce((n, p) => n + p.sizes[0].price, 0);
  const cls = CLASS.find((c) => grams < c.max)!;

  // 01 squash & stretch: every change makes the pack gulp
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (packScope.current) run(packScope.current, { scaleX: [1, 1.12, 0.94, 1.03, 1], scaleY: [1, 0.88, 1.08, 0.98, 1] }, { duration: 0.55 });
  }, [picked, run, packScope]);

  const toggle = (slug: string) => {
    setPreset(null);
    setPicked((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));
  };
  const bulge = 1 + Math.min(items.length, 14) * 0.018;

  return (
    <div className="builder">
      <div className="b-list">
        <div className="b-presets">
          <span className="mono">Start from</span>
          {PRESETS.map((pr) => (
            <button key={pr.id} className={`chip ${preset === pr.id ? "on" : ""}`} aria-pressed={preset === pr.id} onClick={() => { setPicked(pr.items); setPreset(pr.id); }}>{pr.name}</button>
          ))}
          <button className="chip" onClick={() => { setPicked([]); setPreset(null); }}>Empty pack</button>
        </div>
        {CATS.filter((c) => c.id !== "all").map((c) => (
          <fieldset key={c.id} className="b-group">
            <legend className="mono">{c.label}</legend>
            {PRODUCTS.filter((p) => p.cat === c.id).map((p) => {
              const on = picked.includes(p.slug);
              return (
                <button key={p.slug} type="button" className={`b-row ${on ? "on" : ""}`} aria-pressed={on} onClick={() => toggle(p.slug)}>
                  <span className="b-check" aria-hidden="true">
                    <AnimatePresence>{on && <motion.svg viewBox="0 0 24 24" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 600, damping: 18 }}><path d="M5 12.5 10 17 19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></motion.svg>}</AnimatePresence>
                  </span>
                  <span className="b-thumb"><ProductImage p={p} /></span>
                  <span className="b-name"><b>{p.name}</b><small>{p.blurb}</small></span>
                  <span className="b-w mono">{kg(p.weight)}</span>
                  <span className="b-p">{money(p.sizes[0].price)}</span>
                </button>
              );
            })}
          </fieldset>
        ))}
      </div>

      <aside className="b-sum">
        <div className="b-pack" ref={packRef}>
          <motion.div ref={packScope} className="b-pack-art" animate={{ scale: bulge }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
            <ProductArt p={getProduct("atlas-45-pack")!} />
          </motion.div>
          <span className="b-count mono">{items.length} items</span>
        </div>
        <Gauge kg={grams / 1000} />
        <div className="b-weight">
          <span className="mono">Base weight</span>
          <b>{(grams / 1000).toFixed(2)} kg</b>
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={cls.label} className="b-class" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <span style={{ background: cls.tone }} />
            <b>{cls.label}</b> — {cls.note}
          </motion.p>
        </AnimatePresence>
        <div className="sum"><span>Total</span><b>{money(price)}</b></div>
        <motion.button className="btn big full" disabled={!items.length} whileTap={{ scaleY: 0.86, scaleX: 1.04 }} onClick={() => addMany(items.map((p) => ({ p, qty: 1 })), packRef.current)}>
          Add {items.length} {items.length === 1 ? "item" : "items"} to bag
        </motion.button>
        <p className="mono b-note">Base weight excludes food, water and fuel. <Link href="/journal/cut-2kg-base-weight/">How to cut 2 kg →</Link></p>
      </aside>
    </div>
  );
}
