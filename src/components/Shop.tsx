"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { CATS, PRODUCTS, catLabel, fromPrice, kg, type Cat, type Product } from "@/lib/products";
import { INK } from "@/lib/site";
import { ProductImage } from "./Art";
import { SaveButton } from "./Controls";

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const { addProduct, saved, toggleSave } = useCart();
  const artRef = useRef<HTMLDivElement>(null);
  const href = `/shop/${p.slug}/`;
  return (
    <motion.article
      className="card"
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease: [0.65, 0.05, 0.36, 1] }}
      style={{ ["--a" as string]: INK[p.inks[0]], ["--b" as string]: INK[p.inks[1]] }}
    >
      <Link href={href} className="card-link" aria-label={`${p.name}, ${money(fromPrice(p))}`}>
        <div className="card-art" ref={artRef}>
          <ProductImage p={p} className="card-img" />
          <span className="card-no mono">No. {String(p.no).padStart(2, "0")}</span>
          {p.tag && <span className="tag mono">{p.tag}</span>}
        </div>
      </Link>
      <div className="card-info">
        <div className="card-top">
          <h3><Link href={href}>{p.name}</Link></h3>
          <span className="price">{money(fromPrice(p))}</span>
        </div>
        <p className="card-meta mono">{catLabel(p.cat)} · {kg(p.weight)}</p>
        <p className="card-blurb">{p.blurb}</p>
        <div className="card-btns">
          <SaveButton on={saved.includes(p.slug)} onToggle={() => toggleSave(p.slug)} label={p.name} />
          {/* 02 anticipation: the button squashes before the pine launches into the bag */}
          <motion.button className="add" whileTap={{ scaleY: 0.8, scaleX: 1.1 }} onClick={() => addProduct(p, p.sizes[0].label, p.option?.values[0], 1, artRef.current)} aria-label={`Add ${p.name} to bag`}>
            Add to bag
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid">
      {items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
    </div>
  );
}

const WEIGHTS = [
  { id: "any", label: "Any weight", max: Infinity },
  { id: "500", label: "Under 500 g", max: 500 },
  { id: "1000", label: "Under 1 kg", max: 1000 },
] as const;
const SORTS = { featured: "Featured", light: "Lightest first", low: "Price: low to high", high: "Price: high to low" } as const;

export function ShopBrowser() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [wt, setWt] = useState<(typeof WEIGHTS)[number]["id"]>("any");
  const [sort, setSort] = useState<keyof typeof SORTS>("featured");
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("cat");
    if (q && CATS.some((c) => c.id === q)) setCat(q as Cat);
  }, []);

  const pick = (c: Cat | "all", el?: HTMLElement) => {
    setCat(c);
    window.history.replaceState(null, "", c === "all" ? "/shop/" : `/shop/?cat=${c}`);
    const row = tabsRef.current;
    if (el && row) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  };

  const items = useMemo(() => {
    const max = WEIGHTS.find((w) => w.id === wt)!.max;
    let list = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && p.weight < max);
    if (sort === "light") list = [...list].sort((a, b) => a.weight - b.weight);
    if (sort === "low") list = [...list].sort((a, b) => fromPrice(a) - fromPrice(b));
    if (sort === "high") list = [...list].sort((a, b) => fromPrice(b) - fromPrice(a));
    return list;
  }, [cat, wt, sort]);

  return (
    <div className="shop">
      <div className="toolbar">
        <div className="tabs" ref={tabsRef} role="tablist" aria-label="Category">
          {CATS.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={`tab ${cat === c.id ? "on" : ""}`} onClick={(e) => pick(c.id, e.currentTarget)}>
              {cat === c.id && <motion.span layoutId="tab-ink" className="tab-ink" transition={{ type: "spring", stiffness: 700, damping: 38 }} />}
              <span>{c.label}</span>
            </button>
          ))}
        </div>
        <div className="tool-r">
          <div className="weights" role="group" aria-label="Weight">
            {WEIGHTS.map((w) => (
              <button key={w.id} className={`chip ${wt === w.id ? "on" : ""}`} aria-pressed={wt === w.id} onClick={() => setWt(w.id)}>{w.label}</button>
            ))}
          </div>
          <label className="sort mono">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof SORTS)}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
        </div>
      </div>
      <p className="count mono" aria-live="polite">{items.length} {items.length === 1 ? "item" : "items"} · guaranteed for life</p>
      <motion.div className="grid" layout>
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
        </AnimatePresence>
      </motion.div>
      {items.length === 0 && (
        <div className="empty">
          <p>Nothing that light in this category — yet.</p>
          <button className="btn ghost" onClick={() => { setWt("any"); pick("all"); }}>Show everything</button>
        </div>
      )}
    </div>
  );
}
