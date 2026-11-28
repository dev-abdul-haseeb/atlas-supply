"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimate, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/fx";
import { catLabel, kg, related, type Product } from "@/lib/products";
import { FREE_SHIPPING, INK } from "@/lib/site";
import { ProductImage, Stripes } from "./Art";
import { Accordion, QtyStepper, SaveButton, Segmented } from "./Controls";
import { Crumbs, SectionHead } from "./Layout";
import { ProductGrid } from "./Shop";

export default function ProductView({ p }: { p: Product }) {
  const { addProduct, saved, toggleSave } = useCart();
  const [size, setSize] = useState(p.sizes[0].label);
  const [choice, setChoice] = useState(p.option?.values[0]);
  const [qty, setQty] = useState(1);
  const price = p.sizes.find((s) => s.label === size)?.price ?? p.sizes[0].price;
  const artRef = useRef<HTMLDivElement>(null);
  const [btnScope, run] = useAnimate();

  // 05 follow through: the art trails the pointer on soft springs
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [3, -3]), { stiffness: 150, damping: 14 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-4, 4]), { stiffness: 150, damping: 14 });
  const tx = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 16 });

  const add = () => {
    run(btnScope.current, { scaleY: [1, 0.82, 1.06, 1], scaleX: [1, 1.06, 0.98, 1] }, { duration: 0.45, times: [0, 0.3, 0.65, 1] });
    addProduct(p, size, choice, qty, artRef.current);
  };
  // weight bar against a 1.5 kg "heavy" reference
  const weightPct = Math.min(100, (p.weight / 1500) * 100);

  return (
    <>
      <section className="pdp">
        <div
          className="pdp-stage"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            px.set((e.clientX - r.left) / r.width - 0.5);
            py.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => { px.set(0); py.set(0); }}
          style={{ ["--a" as string]: INK[p.inks[0]], ["--b" as string]: INK[p.inks[1]] }}
        >
          <span className="pdp-no mono">No. {String(p.no).padStart(2, "0")}</span>
          <svg className="pdp-arcs" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
            {[{ o: 14, c: "var(--forest)" }, { o: 28, c: "var(--mustard)" }, { o: 42, c: "var(--rust)" }].map((a, i) => (
              <motion.path key={i} d={`M${60 - a.o} 500 V200 A${140 + a.o} ${140 + a.o} 0 0 1 ${340 + a.o} 200 V500`} fill="none" stroke={a.c} strokeWidth="8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.3, delay: 0.2 + i * 0.12, ease: [0.65, 0.05, 0.36, 1] }} />
            ))}
          </svg>
          <motion.div ref={artRef} className="pdp-photo" style={{ rotateX: rx, rotateY: ry, x: tx }} initial={{ y: 60, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
            <ProductImage p={p} eager />
          </motion.div>
        </div>

        <div className="pdp-info">
          <Crumbs items={[{ href: "/", label: "Home" }, { href: "/shop/", label: "Shop" }, { href: `/shop/?cat=${p.cat}`, label: catLabel(p.cat) }, { label: p.name }]} />
          <p className="eyebrow mono"><span className="dot" />{catLabel(p.cat)}{p.tag ? ` · ${p.tag}` : ""}</p>
          <h1 className="pdp-h">{p.name}</h1>
          <p className="pdp-lede">{p.blurb}</p>
          <div className="pdp-price">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b key={price} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }}>{money(price)}</motion.b>
            </AnimatePresence>
            <span className="mono">Free shipping over {money(FREE_SHIPPING)}</span>
          </div>

          <div className="weight-bar" aria-label={`Weight ${kg(p.weight)}`}>
            <div className="wb-head mono"><span>Trail weight</span><b>{kg(p.weight)}</b></div>
            <div className="wb-track"><motion.i initial={{ width: 0 }} whileInView={{ width: `${weightPct}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.65, 0.05, 0.36, 1] }} /></div>
          </div>

          <div className="pdp-buy">
            {p.sizes.length > 1 && <Segmented label="Size" options={p.sizes.map((s) => s.label)} value={size} onChange={setSize} />}
            {p.option && <Segmented label={p.option.label} options={p.option.values} value={choice ?? p.option.values[0]} onChange={setChoice} />}
            <div className="pdp-row">
              <QtyStepper value={qty} onChange={setQty} />
              <motion.button ref={btnScope} className="btn big" onClick={add}>
                Add to bag — {money(price * qty)}
              </motion.button>
              <SaveButton on={saved.includes(p.slug)} onToggle={() => toggleSave(p.slug)} label={p.name} />
            </div>
            <ul className="promises mono">
              <li>30-night trial</li>
              <li>Guaranteed for life</li>
              <li>Ships today before 2 p.m.</li>
            </ul>
          </div>

          <Accordion
            defaultOpen={0}
            items={[
              { q: "About this piece", a: <p>{p.description}</p> },
              { q: "Specifications", a: <dl className="details">{p.specs.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}</dl> },
              { q: "Repairs & returns", a: <p>Use it for up to 30 nights; if it isn&apos;t right, send it back for a full refund. If it ever breaks, we&apos;ll repair it in our own workshop — free for faults, at cost for wear and tear. <Link href="/faq/#repairs">How repairs work</Link>.</p> },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <Stripes className="sec-stripes" />
        <SectionHead kicker="Goes well with" title={<>Complete <em>the kit</em></>} action={<Link className="link-arrow" href="/pack-builder/">Plan a full pack</Link>} />
        <ProductGrid items={related(p, 4)} />
      </section>
    </>
  );
}
