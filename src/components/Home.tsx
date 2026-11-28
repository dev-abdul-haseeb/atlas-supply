"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { REVIEWS, VALUES, WAYPOINTS } from "@/lib/content";
import { CATS, getProduct } from "@/lib/products";
import { INK } from "@/lib/site";
import { CatGlyph, INKC, PAPER, Patch, Stripes } from "./Art";

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* =========================================================
   Category patches — pop in with squash (01), wobble on hover (08)
   ========================================================= */
const TONES = ["rust", "forest", "earth", "mustard", "sage", "earth", "rust"] as const;
export function CategoryPatches() {
  return (
    <div className="patches">
      {CATS.filter((c) => c.id !== "all").map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ scale: 0.3, opacity: 0 }}
          whileInView={{ scale: [0.3, 1.12, 0.94, 1], opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: i * 0.06, times: [0, 0.55, 0.8, 1] }}
          whileHover={{ rotate: [0, -8, 6, -3, 0], transition: { duration: 0.6 } }}
        >
          <Link href={`/shop/?cat=${c.id}`} className="patch-link">
            <Patch label={c.label} tone={TONES[i]}><CatGlyph cat={c.id} /></Patch>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

/* =========================================================
   The route — the trail draws as you scroll, the hiker walks it on curves (07 arcs),
   and each waypoint is a key pose the card snaps between (04 pose to pose).
   ========================================================= */
const TRAIL = "M58 452 C 120 436 104 384 156 364 S 238 336 214 300 S 250 248 316 252 S 404 236 392 200 S 426 150 470 140 S 528 112 506 84";

function contour(cx: number, cy: number, r: number, k: number) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 40; i++) {
    const t = (i / 40) * Math.PI * 2;
    const rr = r * (1 + 0.13 * Math.sin(3 * t + k) + 0.07 * Math.sin(5 * t + 2 * k));
    pts.push([cx + Math.cos(t) * rr * 1.25, cy + Math.sin(t) * rr]);
  }
  let d = "";
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[(i + 1) % pts.length];
    const mx = ((x + nx) / 2).toFixed(1);
    const my = ((y + ny) / 2).toFixed(1);
    d += i === 0 ? `M${mx} ${my}` : ` Q${x.toFixed(1)} ${y.toFixed(1)} ${mx} ${my}`;
  }
  return d + " Z";
}
const CONTOURS = [
  ...[30, 62, 94, 126, 158, 190].map((r, i) => contour(500, 96, r, i * 0.7)),
  ...[24, 52, 80, 108].map((r, i) => contour(300, 250, r, 2 + i * 0.5)),
];

export function TrailRoute() {
  const sec = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  const [marks, setMarks] = useState<{ x: number; y: number }[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const prog = useSpring(useTransform(scrollYProgress, [0.04, 0.92], [0, 1], { clamp: true }), { stiffness: 140, damping: 30 });
  const hx = useMotionValue(58);
  const hy = useMotionValue(452);
  const elevClip = useTransform(prog, (p) => `inset(0 ${(1 - p) * 100}% 0 0)`);

  useIso(() => {
    const el = pathRef.current;
    if (!el) return;
    const L = el.getTotalLength();
    setLen(L);
    setMarks(WAYPOINTS.map((w) => el.getPointAtLength(w.at * L)).map((pt) => ({ x: pt.x, y: pt.y })));
  }, []);

  useMotionValueEvent(prog, "change", (p) => {
    const el = pathRef.current;
    if (!el || !len) return;
    const pt = el.getPointAtLength(p * len);
    hx.set(pt.x);
    hy.set(pt.y);
    let a = 0;
    WAYPOINTS.forEach((w, i) => { if (p >= w.at - 0.015) a = i; });
    setActive(a);
  });

  const w = WAYPOINTS[active];
  return (
    <section className="route" ref={sec} aria-label="An example two-day route">
      <div className="route-sticky">
        <div className="route-head">
          <p className="eyebrow mono"><span className="dot" />The route</p>
          <h2 className="h2">Two days, 28 km, <em>one pack.</em></h2>
        </div>
        <div className="route-body">
          <div className="route-map">
            <svg viewBox="0 0 600 500" aria-hidden="true">
              <rect width="600" height="500" fill="#e6d8c2" />
              {CONTOURS.map((d, i) => <path key={i} d={d} fill="none" stroke={INK.earth} strokeOpacity={0.22 + (i % 3) * 0.05} strokeWidth="1.4" />)}
              <ellipse cx="200" cy="330" rx="46" ry="22" fill={INK.sky} opacity=".75" />
              <text x="200" y="368" textAnchor="middle" className="map-t">PINE LAKE</text>
              <path d="M470 120 L506 70 L540 120 Z" fill={INK.forest} opacity=".85" />
              <path d="M506 70 L516 84 L506 90 L497 84 Z" fill={PAPER} />
              {[[100, 260], [130, 240], [420, 340], [460, 360], [380, 400], [90, 120], [130, 140], [250, 120]].map(([x, y], i) => (
                <path key={i} d={`M${x} ${y - 16} L${x + 9} ${y} H${x - 9} Z`} fill={INK.sage} opacity=".7" />
              ))}
              <path d={TRAIL} fill="none" stroke={INKC} strokeOpacity=".22" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
              <motion.path ref={pathRef} d={TRAIL} fill="none" stroke={INK.rust} strokeWidth="5" strokeLinecap="round" style={{ pathLength: prog }} />
              {marks.map((m, i) => (
                <motion.g key={i} initial={false} animate={{ scale: i <= active ? 1 : 0.5, opacity: i <= active ? 1 : 0.45 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} style={{ transformBox: "fill-box", originX: 0.5, originY: 0.5 }}>
                  <circle cx={m.x} cy={m.y} r="13" fill={i <= active ? INK.mustard : PAPER} stroke={INKC} strokeWidth="2.5" />
                  <text x={m.x} y={m.y + 4.5} textAnchor="middle" className="map-n">{i + 1}</text>
                </motion.g>
              ))}
              <motion.g style={{ x: hx, y: hy }}>
                <circle r="9" fill={INK.rust} stroke={PAPER} strokeWidth="3" />
                <path d="M0 -9 V-30 L14 -25 L0 -20" fill={INK.forest} stroke={INKC} strokeWidth="1.5" strokeLinejoin="round" />
              </motion.g>
              <g transform="translate(548 446)">
                <circle r="22" fill={PAPER} stroke={INKC} strokeWidth="1.5" />
                <path d="M0 -16 L5 0 H-5 Z" fill={INK.rust} />
                <path d="M0 16 L5 0 H-5 Z" fill={INKC} />
                <text y="-25" textAnchor="middle" className="map-t">N</text>
              </g>
            </svg>
          </div>
          <div className="route-card">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.35, ease: [0.65, 0.05, 0.36, 1] }}>
                <p className="mono rc-day"><b>0{active + 1}</b> {w.day}</p>
                <h3 className="rc-title">{w.title}</h3>
                <p className="rc-text">{w.text}</p>
                <dl className="rc-stats">
                  <div><dt className="mono">Distance</dt><dd>{w.km} km</dd></div>
                  <div><dt className="mono">Elevation</dt><dd>{w.elev.toLocaleString("en-US")} m</dd></div>
                </dl>
                <p className="mono rc-carry">Carried here</p>
                <ul className="rc-gear">
                  {w.gear.map((s) => {
                    const p = getProduct(s)!;
                    return <li key={s}><Link href={`/shop/${s}/`}>{p.name}</Link></li>;
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="elev" aria-hidden="true">
              <svg viewBox="0 0 300 60" preserveAspectRatio="none">
                <path d="M0 56 C 40 52 60 40 105 36 S 170 20 210 14 S 270 4 300 2 V60 H0 Z" fill={INK.forest} opacity=".12" />
              </svg>
              <motion.div className="elev-fill" style={{ clipPath: elevClip }}>
                <svg viewBox="0 0 300 60" preserveAspectRatio="none">
                  <path d="M0 56 C 40 52 60 40 105 36 S 170 20 210 14 S 270 4 300 2 V60 H0 Z" fill={INK.forest} />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Retro weight gauge — the needle overshoots and settles (05 follow through)
   ========================================================= */
export function Gauge({ kg, max = 12 }: { kg: number; max?: number }) {
  // 05 follow through: a springy needle that overshoots — clamped so it never leaves the dial
  const spring = useSpring(-84, { stiffness: 90, damping: 11 });
  const rot = useTransform(spring, (r) => Math.max(-84, Math.min(84, r)));
  useEffect(() => {
    spring.set(-84 + (Math.min(Math.max(kg, 0), max) / max) * 168);
  }, [kg, max, spring]);
  const needle = useRef<SVGGElement>(null);
  useMotionValueEvent(rot, "change", (r) => needle.current?.setAttribute("transform", `rotate(${r} 120 120)`));
  return (
    <svg viewBox="0 0 240 140" className="gauge" aria-hidden="true">
      <path d="M20 120 A100 100 0 0 1 77 30" fill="none" stroke={INK.sage} strokeWidth="18" />
      <path d="M77 30 A100 100 0 0 1 177 36" fill="none" stroke={INK.mustard} strokeWidth="18" />
      <path d="M177 36 A100 100 0 0 1 220 120" fill="none" stroke={INK.rust} strokeWidth="18" />
      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI + (i / 12) * Math.PI;
        // rounded so server and browser render identical attributes
        const r2 = (n: number) => Math.round(n * 100) / 100;
        const k = i % 3 ? 74 : 68;
        return <line key={i} x1={r2(120 + Math.cos(a) * 80)} y1={r2(120 + Math.sin(a) * 80)} x2={r2(120 + Math.cos(a) * k)} y2={r2(120 + Math.sin(a) * k)} stroke="currentColor" strokeWidth="2" />;
      })}
      {/* rotated with an SVG transform so it always pivots on the hub at (120, 120) */}
      <g ref={needle} transform="rotate(-84 120 120)">
        <path d="M117 120 L120 40 L123 120 Z" fill="currentColor" />
      </g>
      <circle cx="120" cy="120" r="10" fill="currentColor" />
      <circle cx="120" cy="120" r="4" fill={INK.mustard} />
    </svg>
  );
}

export function PackTeaser() {
  const [kg, setKg] = useState(0);
  return (
    <motion.section className="pack-teaser" onViewportEnter={() => { setKg(8.6); window.setTimeout(() => setKg(6.1), 1400); }} viewport={{ once: true, amount: 0.5 }}>
      <div className="pt-copy">
        <p className="eyebrow mono"><span className="dot" />Pack builder</p>
        <h2 className="h2">How light <em>can you go?</em></h2>
        <p>Pick your gear, watch the needle drop. Our pack builder totals your base weight, tells you if you&apos;re ultralight, and adds the whole list to your bag in one go.</p>
        <Link className="btn light" href="/pack-builder/">Build your pack</Link>
      </div>
      <div className="pt-gauge">
        <Gauge kg={kg} />
        <p className="mono">Base weight</p>
        <motion.b key={kg} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{kg.toFixed(1)} kg</motion.b>
      </div>
    </motion.section>
  );
}

export function Values() {
  return (
    <div className="values">
      {VALUES.map((v, i) => (
        <motion.div key={v.title} className="value" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: i * 0.1, ease: [0.65, 0.05, 0.36, 1] }}>
          <b className="v-stat">{v.stat}</b>
          <span className="mono">{v.unit}</span>
          <Stripes />
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <div className="reviews">
      {REVIEWS.map((r, i) => (
        <motion.figure key={r.name} className="review" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: i * 0.1 }}>
          <blockquote>“{r.text}”</blockquote>
          <figcaption className="mono"><b>{r.name}</b> · {r.where} · {r.product}</figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

export function Letter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "err" | "ok">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <section className="letter">
      <div>
        <p className="eyebrow mono"><span className="dot" />Field notes</p>
        <h2 className="h2">Routes, repairs &amp; <em>new gear.</em></h2>
        <p>One short letter a month. Trip reports from the team, gear care tips and first dibs on limited runs.</p>
      </div>
      <AnimatePresence mode="wait">
        {state === "ok" ? (
          <motion.div key="ok" className="letter-ok" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 380, damping: 14 }}>
            <Patch label="" tone="forest"><path d="M30 100 L80 150 L170 50" fill="none" stroke={PAPER} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" /></Patch>
            <p>You&apos;re on the list. See you on the trail.</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            className={`letter-f ${state === "err" ? "err" : ""}`}
            noValidate
            exit={{ opacity: 0, y: -20 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\S+@\S+\.\S+$/.test(email)) {
                setState("err");
                if (formRef.current) animate(formRef.current, { x: [0, -14, 12, -8, 5, 0] }, { duration: 0.45 });
                return;
              }
              setState("ok");
            }}
          >
            <label className="sr-only" htmlFor="nl-email">Email address</label>
            <input id="nl-email" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "err"} />
            <motion.button className="btn" type="submit" whileTap={{ scaleY: 0.86, scaleX: 1.05 }}>Subscribe</motion.button>
            {state === "err" && <small className="mono">Please enter a valid email address.</small>}
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
