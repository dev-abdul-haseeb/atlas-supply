"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion, stagger, useAnimate, } from "motion/react";
import { CartProvider, useCart } from "@/lib/cart";
import { NAV } from "@/lib/site";
import { Stripes } from "./Art";

/* ---------- Providers: smooth scroll + motion prefs + bag ---------- */
let lenisRef: Lenis | null = null;

export function Providers({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } });
    lenisRef = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef = null;
    };
  }, []);
  useEffect(() => {
    lenisRef?.scrollTo(0, { immediate: true });
  }, [pathname]);
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>{children}</CartProvider>
    </MotionConfig>
  );
}

/** Mountain-and-sun emblem + wordmark. */
export function Logo() {
  return (
    <span className="logo-mark">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#e0a73a" />
        <path d="M3 30 L15 15 L21 22 L27 14 L37 30 Z" fill="#2f4a3a" />
        <path d="M15 15 L18.5 19.5 L15 21 L12 19 Z M27 14 L30 18 L27 19.5 L24.5 17.5 Z" fill="#f1ede3" />
        <rect x="3" y="30" width="34" height="2.4" fill="#c4552d" />
      </svg>
      <span>Atlas<small>Supply Co.</small></span>
    </span>
  );
}

/* ---------- Theme toggle: the sun sets into a moon (04 pose to pose) ---------- */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("atlas-theme", next ? "dark" : "light"); } catch {}
  };
  return (
    <motion.button className="theme-t" onClick={flip} whileTap={{ scale: 0.85 }} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <mask id="moon-cut">
          <rect width="24" height="24" fill="white" />
          <motion.circle r="7" fill="black" initial={false} animate={{ cx: dark ? 16 : 30, cy: dark ? 8 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} />
        </mask>
        <motion.circle cx="12" cy="12" fill="currentColor" mask="url(#moon-cut)" initial={false} animate={{ r: dark ? 8 : 5 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} />
        <motion.g stroke="currentColor" strokeWidth="2" strokeLinecap="round" initial={false} animate={{ opacity: dark ? 0 : 1, rotate: dark ? -90 : 0, scale: dark ? 0.4 : 1 }} style={{ originX: "12px", originY: "12px" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            return <line key={a} x1={Math.round((12 + Math.cos(r) * 8) * 100) / 100} y1={Math.round((12 + Math.sin(r) * 8) * 100) / 100} x2={Math.round((12 + Math.cos(r) * 10.5) * 100) / 100} y2={Math.round((12 + Math.sin(r) * 10.5) * 100) / 100} />;
          })}
        </motion.g>
      </svg>
    </motion.button>
  );
}

/* ---------- Nav ---------- */
export function Nav() {
  const { count, cartRef, setOpen } = useCart();
  const pathname = usePathname();
  const [hover, setHover] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [scope, run] = useAnimate();
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.classList.add("locked");
    lenisRef?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("locked");
      lenisRef?.start();
    };
  }, [menu]);
  // Tapping a link to the page you're already on doesn't change the pathname, so every link closes the menu itself.
  const closeMenu = () => setMenu(false);
  useEffect(() => {
    if (menu && scope.current) {
      // 02 anticipation + 07 arcs: links dip, then swing up into place on a curve
      run(".m-link", { opacity: [0, 1], y: [70, 10, 0], x: [-30, 0, 0], rotate: [-6, 1.5, 0] }, { duration: 0.6, delay: stagger(0.05, { startDelay: 0.15 }), ease: [0.16, 1, 0.3, 1] });
    }
  }, [menu, run, scope]);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <motion.header className="nav" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: pathname === "/" ? 1.2 : 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <Link className="logo" href="/" aria-label="Atlas Supply Co. home" onClick={closeMenu}>
          <Logo />
        </Link>
        <nav className="links" aria-label="Main" onMouseLeave={() => setHover(null)}>
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link key={n.href} href={n.href} onMouseEnter={() => setHover(n.href)} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
                {/* 09 snappy timing — a stiff spring snaps the ink block between links */}
                {hover === n.href && <motion.span layoutId="navpill" className="nav-pill" transition={{ type: "spring", stiffness: 900, damping: 40 }} />}
                <span>{n.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="nav-r">
          <ThemeToggle />
          <button className="cart" ref={cartRef} onClick={() => { setMenu(false); setOpen(true); }} aria-label={`Open bag, ${count} items`}>
            <span className="cart-t">Bag</span>
            <motion.span key={count} className="badge" initial={{ scale: count ? 0.2 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 12 }}>{count}</motion.span>
          </button>
          <button className={`burger ${menu ? "x" : ""}`} onClick={() => setMenu((m) => !m)} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}>
            <i /><i />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div ref={scope} className="m-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.55, ease: [0.65, 0.05, 0.36, 1] }}>
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <Link key={n.href} href={n.href} className={`m-link ${isActive(n.href) ? "active" : ""}`} onClick={closeMenu}>
                  <small className="mono">0{i + 1}</small>{n.label}
                </Link>
              ))}
              <Link href="/cart/" className="m-link" onClick={closeMenu}><small className="mono">0{NAV.length + 1}</small>Bag ({count})</Link>
            </nav>
            <p className="m-foot mono">Free shipping over $100 · Guaranteed for life</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Section head (06 slow in / slow out) ---------- */
export function SectionHead({ no, kicker, title, hint, as = "h2", action }: { no?: string; kicker: string; title: ReactNode; hint?: string; as?: "h1" | "h2"; action?: ReactNode }) {
  const H = as;
  return (
    <motion.div className="head" initial={{ opacity: 0, y: 46 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.95, ease: [0.65, 0.05, 0.36, 1] }}>
      <div className="head-l">
        <p className="eyebrow mono"><span className="dot" />{no && <b>{no}</b>}{kicker}</p>
        <H className="h2">{title}</H>
        {hint && <p className="hint">{hint}</p>}
      </div>
      {action}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = "", y = 46 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.65, 0.05, 0.36, 1], delay }}>
      {children}
    </motion.div>
  );
}

/* ---------- Ticker ---------- */
export function Marquee({ items, variant = "", reverse = false }: { items: string[]; variant?: string; reverse?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${variant}`} aria-hidden="true">
      <div className={`track-m ${reverse ? "rev" : ""}`}>
        {row.map((t, i) => (
          <span key={i}>{t}<svg viewBox="0 0 24 24" className="pine" aria-hidden="true"><path d="M12 2 L19 12 H15 L20 20 H4 L9 12 H5 Z" /></svg></span>
        ))}
      </div>
    </div>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs mono" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => (
          <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function Toast() {
  const { toast, setOpen } = useCart();
  return (
    <AnimatePresence>
      {toast && (
        <motion.button className="toast" role="status" onClick={() => setOpen(true)} initial={{ y: 90, x: "-50%", rotate: -4, opacity: 0 }} animate={{ y: 0, x: "-50%", rotate: 0, opacity: 1 }} exit={{ y: 90, x: "-50%", opacity: 0 }} transition={{ type: "spring", stiffness: 520, damping: 22 }}>
          <span className="mono">Added</span>
          <b>{toast}</b>
          <u>View bag</u>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Stripes className="f-stripes" />
      <div className="f-top">
        <div className="f-claim">
          <p>Go further.<br /><em>Carry less.</em></p>
          <span className="mono">Outfitting the trail since 1974</span>
        </div>
        <div className="f-cols">
          <div><b className="mono">Shop</b><Link href="/shop/">All gear</Link><Link href="/shop/?cat=shelter">Tents &amp; shelter</Link><Link href="/shop/?cat=packs">Packs</Link><Link href="/shop/?cat=sleep">Sleep</Link><Link href="/shop/?cat=kitchen">Camp kitchen</Link></div>
          <div><b className="mono">Plan</b><Link href="/pack-builder/">Pack builder</Link><Link href="/journal/">Journal</Link><Link href="/journal/cut-2kg-base-weight/">Cut base weight</Link><Link href="/journal/first-overnight/">First overnight</Link></div>
          <div><b className="mono">Company</b><Link href="/about/">Our story</Link><Link href="/about/#repairs">Lifetime repairs</Link><Link href="/faq/">FAQ</Link><Link href="/faq/#trial">30-night trial</Link></div>
          <div><b className="mono">Bag</b><Link href="/cart/">Your bag</Link><Link href="/checkout/">Checkout</Link><Link href="/faq/#orders">Shipping</Link></div>
        </div>
      </div>
      <p className="f-word" aria-hidden="true">Atlas<em>Supply</em></p>
      <div className="f-fine mono">
        <span>© 2026 Atlas Supply Co.</span>
        <span>Est. 1974 · Guaranteed for life</span>
        <span>Made for the long way round</span>
      </div>
    </footer>
  );
}
