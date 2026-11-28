import Link from "next/link";
import { Stripes } from "@/components/Art";

export default function NotFound() {
  return (
    <section className="nf">
      <svg viewBox="0 0 200 120" className="nf-art" aria-hidden="true">
        <circle cx="150" cy="40" r="24" fill="#e0a73a" />
        <path d="M0 110 L60 40 L90 75 L120 30 L200 110 Z" fill="#2f4a3a" />
        <path d="M30 110 Q80 80 100 96 T170 104" fill="none" stroke="#c4552d" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" className="nf-trail" />
      </svg>
      <p className="eyebrow mono"><span className="dot" />404 · Off trail</p>
      <h1 className="ph-h">You&apos;ve wandered off the map.</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist, or it moved camp. Let&apos;s get you back on the trail.</p>
      <Stripes />
      <div className="row-btns">
        <Link className="btn" href="/">Back to the trailhead</Link>
        <Link className="btn ghost" href="/shop/">Shop gear</Link>
      </div>
    </section>
  );
}
