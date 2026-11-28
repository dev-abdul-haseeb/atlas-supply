"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { img, PHOTOS } from "@/lib/site";
import { Stripes } from "./Art";

const EASE = [0.65, 0.05, 0.36, 1] as const;

/** Words rise stretched, overshoot squashed, then settle (01 squash & stretch). */
function Words({ words, delay, className }: { words: string[]; delay: number; className: string }) {
  return (
    <span className={className} aria-hidden="true">
      {words.map((w, i) => (
        <span key={i} className="h-wrap">
          <motion.span
            className="h-word"
            initial={{ y: "110%", scaleY: 1.3 }}
            animate={{ y: ["110%", "-6%", "0%"], scaleY: [1.3, 0.92, 1] }}
            transition={{ duration: 0.9, delay: delay + i * 0.1, times: [0, 0.7, 1], ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const fade = (d: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8, ease: EASE } });

  return (
    <section className="hero" ref={ref}>
      <h1 className="hero-h">
        <span className="sr-only">Atlas Supply Co. — lightweight outdoor gear. Go further, carry less.</span>
        <Words words={["Go", "further."]} delay={0.35} className="h-tl" />
        <Words words={["Carry", "less."]} delay={0.6} className="h-br" />
      </h1>

      {/* 03 staging: the photo opens from a narrow slit in the centre and everything else waits for it */}
      <motion.figure className="hero-photo" initial={{ clipPath: "inset(18% 32% 18% 32% round 24px)" }} animate={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }} transition={{ duration: 1.4, ease: EASE }}>
        <motion.div className="hero-photo-in" initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: EASE }}>
          <motion.img className="hero-photo-day" src={img(PHOTOS.tentDoor)} alt="Looking out of an orange tent door at a pine forest" style={{ y: photoY }} fetchPriority="high" />
          <motion.img className="hero-photo-night" src={img(PHOTOS.night)} alt="A tent glowing under the night sky" style={{ y: photoY }} />
        </motion.div>
        <motion.figcaption className="mono" {...fade(1.4)}>
          <span className="dot" /> Pine camp · 07:40
        </motion.figcaption>
      </motion.figure>

      <motion.div className="hero-tr" {...fade(1)}>
        <p className="mono">Est. 1974</p>
        <p className="hero-tag">Field-tested outdoor supply, made to be repaired.</p>
        <Stripes />
      </motion.div>

      <motion.div className="hero-bl" {...fade(1.15)}>
        <p className="hero-lede">Lightweight tents, packs and sleep systems — guaranteed for life.</p>
        <div className="hero-cta">
          <Link className="btn" href="/shop/">Shop gear</Link>
          <Link className="link-arrow" href="/pack-builder/">Build your pack</Link>
        </div>
      </motion.div>
    </section>
  );
}
