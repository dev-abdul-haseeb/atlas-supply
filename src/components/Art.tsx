import type { ReactNode } from "react";
import { img } from "@/lib/site";
import { INK } from "@/lib/site";
import type { Product } from "@/lib/products";

export const INKC = INK.ink;
export const PAPER = "#f1ede3";
const L = { stroke: INKC, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** The 70s triple stripe: rust, mustard, forest. */
export function Stripes({ className = "", vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <span className={`stripes ${vertical ? "v" : ""} ${className}`} aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

/** Flat, catalogue-style illustration of a product, drawn from simple shapes. */
export function ProductArt({ p }: { p: Product }) {
  const a = INK[p.inks[0]];
  const b = INK[p.inks[1]];
  let g: ReactNode;
  switch (p.kind) {
    case "tent":
      g = (
        <>
          <path d="M18 168 L100 40 L182 168 Z" fill={a} />
          <path d="M100 40 L182 168 H140 Z" fill={INKC} opacity=".18" />
          <path d="M100 40 L76 168 H124 Z" fill={INKC} opacity=".75" />
          <path d="M62 108 L138 108 L150 126 L50 126 Z" fill={b} />
          <path d="M100 40 V28" {...L} />
          <path d="M18 168 L4 176 M182 168 L196 176" {...L} strokeWidth={2} />
          <path d="M8 168 H192" {...L} />
        </>
      );
      break;
    case "tipi":
      g = (
        <>
          <path d="M30 168 L100 26 L170 168 Z" fill={a} />
          <path d="M100 26 L170 168 H130 Z" fill={INKC} opacity=".15" />
          <path d="M100 70 Q92 120 88 168 H112 Q108 120 100 70 Z" fill={INKC} opacity=".8" />
          <path d="M48 132 H152" stroke={b} strokeWidth="8" />
          <path d="M100 26 V12" {...L} />
          <path d="M8 168 H192" {...L} />
        </>
      );
      break;
    case "hammock":
      g = (
        <>
          <rect x="14" y="30" width="16" height="140" rx="4" fill="#8a5a3c" />
          <rect x="170" y="30" width="16" height="140" rx="4" fill="#8a5a3c" />
          <path d="M30 70 L50 90 M170 70 L150 90" {...L} strokeWidth={2} />
          <path d="M50 90 Q100 160 150 90 Q100 128 50 90 Z" fill={a} />
          <path d="M60 100 Q100 140 140 100" fill="none" stroke={b} strokeWidth="5" />
          <path d="M8 172 H192" {...L} />
        </>
      );
      break;
    case "bag":
      g = (
        <>
          <path d="M64 30 Q100 6 136 30 L148 168 Q100 196 52 168 Z" fill={a} />
          <ellipse cx="100" cy="40" rx="26" ry="15" fill={INKC} opacity=".8" />
          <ellipse cx="100" cy="42" rx="14" ry="8" fill={b} />
          {[78, 104, 130, 156].map((y) => <path key={y} d={`M${58 - (y - 70) * 0.03} ${y} Q100 ${y + 10} ${142 + (y - 70) * 0.03} ${y}`} fill="none" stroke={INKC} strokeOpacity=".25" strokeWidth="2.5" />)}
          <path d="M132 56 L142 166" stroke={b} strokeWidth="4" strokeDasharray="2 5" strokeLinecap="round" />
        </>
      );
      break;
    case "pad":
      g = (
        <>
          <rect x="44" y="70" width="128" height="70" rx="35" fill={a} />
          {[72, 92, 112, 132, 152].map((x) => <path key={x} d={`M${x} 72 V138`} stroke={INKC} strokeOpacity=".18" strokeWidth="3" />)}
          <circle cx="62" cy="105" r="35" fill={b} />
          <circle cx="62" cy="105" r="24" fill={a} />
          <circle cx="62" cy="105" r="12" fill={b} />
          <circle cx="62" cy="105" r="4" fill={INKC} />
        </>
      );
      break;
    case "pack":
    case "daypack": {
      const s = p.kind === "pack" ? 1 : 0.82;
      g = (
        <g transform={`translate(${100 - 100 * s} ${104 - 104 * s}) scale(${s})`}>
          <path d="M62 60 Q50 60 52 90 L56 150" fill="none" stroke={INKC} strokeWidth="7" strokeLinecap="round" />
          <rect x="56" y="44" width="88" height="140" rx="26" fill={a} />
          <rect x="62" y="24" width="76" height="44" rx="20" fill={b} />
          <rect x="62" y="40" width="76" height="4" fill={INK.rust} />
          <rect x="62" y="47" width="76" height="4" fill={INK.mustard} />
          <rect x="62" y="54" width="76" height="4" fill={INK.forest} />
          <rect x="70" y="108" width="60" height="58" rx="16" fill={INKC} opacity=".22" />
          <path d="M82 124 H118" stroke={PAPER} strokeWidth="3" strokeLinecap="round" opacity=".8" />
          <rect x="94" y="76" width="12" height="20" rx="4" fill={INKC} opacity=".55" />
        </g>
      );
      break;
    }
    case "stove":
      g = (
        <>
          <rect x="60" y="96" width="80" height="74" rx="18" fill={b} />
          <rect x="60" y="120" width="80" height="10" fill={INKC} opacity=".2" />
          <rect x="84" y="78" width="32" height="22" rx="4" fill="#9a9a90" />
          <path d="M100 78 L62 62 M100 78 L138 62 M100 78 L100 58" {...L} strokeWidth={4} />
          <ellipse cx="100" cy="74" rx="18" ry="5" fill={a} />
          <path d="M92 58 Q100 40 100 30 Q108 44 108 58 Z" fill={a} className="flame" />
          <path d="M98 58 Q100 50 101 44 Q104 52 104 58 Z" fill={INK.mustard} className="flame" />
        </>
      );
      break;
    case "pot":
      g = (
        <>
          <path d="M44 84 H20 M156 84 H180" stroke={INKC} strokeWidth="8" strokeLinecap="round" />
          <rect x="44" y="70" width="112" height="98" rx="16" fill={a} />
          <rect x="44" y="96" width="112" height="6" fill={INKC} opacity=".12" />
          <ellipse cx="100" cy="70" rx="60" ry="10" fill={b} />
          <rect x="92" y="54" width="16" height="10" rx="3" fill={INKC} />
          {[86, 100, 114].map((x, i) => <path key={i} className={`steam s${i}`} d={`M${x} 46 q-6 -10 0 -20 t0 -20`} fill="none" stroke={INKC} strokeWidth="2.5" strokeLinecap="round" opacity=".5" />)}
        </>
      );
      break;
    case "mug":
      g = (
        <>
          <path d="M146 86 Q180 86 180 116 Q180 146 146 146" fill="none" stroke={a} strokeWidth="13" />
          <rect x="44" y="70" width="104" height="104" rx="14" fill={a} />
          {[[64, 96], [120, 88], [80, 140], [130, 150], [100, 118], [60, 160], [140, 118]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill={PAPER} opacity=".9" />)}
          <ellipse cx="96" cy="72" rx="52" ry="8" fill={INKC} />
          <circle cx="96" cy="124" r="20" fill={PAPER} />
          <path d="M84 132 L96 112 L108 132 Z" fill={b} />
          {[80, 96, 112].map((x, i) => <path key={i} className={`steam s${i}`} d={`M${x} 56 q-6 -10 0 -20 t0 -20`} fill="none" stroke={INKC} strokeWidth="2.5" strokeLinecap="round" opacity=".5" />)}
        </>
      );
      break;
    case "filter":
      g = (
        <>
          <path d="M70 72 Q66 60 80 58 H120 Q134 60 130 72 L140 162 Q140 178 124 178 H76 Q60 178 60 162 Z" fill={a} opacity=".85" />
          <path d="M66 118 Q100 128 134 118 L140 162 Q140 178 124 178 H76 Q60 178 60 162 Z" fill={INK.sky} />
          <rect x="84" y="22" width="32" height="40" rx="8" fill={b} />
          <rect x="92" y="12" width="16" height="12" rx="4" fill={INKC} />
          {[30, 38, 46].map((y) => <path key={y} d={`M86 ${y} H114`} stroke={PAPER} strokeWidth="2" opacity=".6" />)}
        </>
      );
      break;
    case "headlamp":
      g = (
        <>
          <path d="M150 100 L196 80 L196 140 Z" fill={INK.mustard} opacity=".45" className="beam" />
          <ellipse cx="96" cy="104" rx="62" ry="40" fill="none" stroke={a} strokeWidth="13" />
          <rect x="128" y="80" width="34" height="48" rx="10" fill={b === INKC ? "#3a3d36" : b} />
          <circle cx="150" cy="104" r="11" fill={INK.mustard} />
          <circle cx="150" cy="104" r="5" fill={PAPER} />
        </>
      );
      break;
    case "lantern":
      g = (
        <>
          <circle cx="100" cy="112" r="64" fill={INK.mustard} opacity=".2" className="glow" />
          <path d="M70 56 Q100 10 130 56" fill="none" stroke={INKC} strokeWidth="5" />
          <rect x="66" y="52" width="68" height="18" rx="6" fill={b} />
          <rect x="72" y="70" width="56" height="78" rx="14" fill={PAPER} stroke={INKC} strokeWidth="3" />
          <path d="M92 132 Q100 96 100 86 Q110 104 108 132 Z" fill={a} className="flame" />
          <rect x="62" y="148" width="76" height="24" rx="8" fill={b} />
        </>
      );
      break;
    case "compass":
      g = (
        <>
          <rect x="44" y="24" width="112" height="158" rx="14" fill={a} opacity=".55" />
          {[44, 58, 72, 86, 100, 114, 128, 142].map((y) => <path key={y} d={`M44 ${y + 100} H56`} stroke={INKC} strokeWidth="2" opacity=".6" />)}
          <path d="M100 30 V58" stroke={b} strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="110" r="46" fill={PAPER} stroke={INKC} strokeWidth="4" />
          <g className="needle">
            <path d="M100 74 L110 110 L100 146 L90 110 Z" fill={PAPER} stroke={INKC} strokeWidth="2" />
            <path d="M100 74 L110 110 H90 Z" fill={b} />
          </g>
          <circle cx="100" cy="110" r="4" fill={INKC} />
          <text x="100" y="72" textAnchor="middle" className="art-t">N</text>
        </>
      );
      break;
    case "jacket":
    case "fleece": {
      const puffer = p.kind === "jacket";
      g = (
        <>
          <path d="M70 34 L40 50 L18 140 L42 146 L58 96 L58 176 H142 L142 96 L158 146 L182 140 L160 50 L130 34 Q100 52 70 34 Z" fill={a} />
          {puffer && [62, 88, 114, 140].map((y) => <path key={y} d={`M58 ${y + 8} Q100 ${y + 14} 142 ${y + 8}`} fill="none" stroke={INKC} strokeOpacity=".22" strokeWidth="3" />)}
          {!puffer && <path d="M70 34 L40 50 L58 70 H142 L160 50 L130 34 Q100 52 70 34 Z" fill={b} />}
          <path d="M70 34 Q100 52 130 34 L124 26 Q100 40 76 26 Z" fill={INKC} opacity=".6" />
          <path d={`M100 44 V${puffer ? 176 : 96}`} stroke={INKC} strokeWidth="3" />
          {!puffer && <rect x="80" y="116" width="40" height="26" rx="6" fill={INKC} opacity=".18" />}
          {puffer && <rect x="114" y="66" width="16" height="4" fill={b} />}
        </>
      );
      break;
    }
    case "beanie":
      g = (
        <>
          <circle cx="100" cy="38" r="18" fill={b} />
          <path d="M40 130 Q40 52 100 52 Q160 52 160 130 Z" fill={a} />
          {[66, 82, 100, 118, 134].map((x) => <path key={x} d={`M${x} 62 Q${x + (x - 100) * 0.2} 100 ${x + (x - 100) * 0.25} 128`} stroke={INKC} strokeOpacity=".16" strokeWidth="3" fill="none" />)}
          <rect x="34" y="122" width="132" height="44" rx="10" fill={a} />
          <rect x="34" y="132" width="132" height="6" fill={INK.rust} />
          <rect x="34" y="141" width="132" height="6" fill={INK.mustard} />
          <rect x="34" y="150" width="132" height="6" fill={INK.forest} />
        </>
      );
      break;
    case "socks":
      g = (
        <>
          {[0, 1].map((k) => (
            <g key={k} transform={`translate(${k * 44 - 22} ${k * 8})`}>
              <path d="M70 24 H114 V120 Q114 132 122 140 L140 156 Q150 168 138 178 Q128 186 116 176 L76 140 Q70 134 70 124 Z" fill={k ? b : a} />
              <rect x="70" y="24" width="44" height="22" fill={INKC} opacity=".2" />
              <rect x="70" y="52" width="44" height="5" fill={INK.rust} />
              <rect x="70" y="60" width="44" height="5" fill={INK.mustard} />
            </g>
          ))}
        </>
      );
      break;
    default:
      g = (
        <>
          {[0, 1].map((k) => (
            <g key={k} transform={`rotate(${k ? 10 : -10} 100 100) translate(${k ? 14 : -14} 0)`}>
              <path d="M100 30 V176" stroke={k ? INKC : "#45483f"} strokeWidth="6" strokeLinecap="round" />
              <rect x="92" y="22" width="16" height="40" rx="7" fill={b} />
              <path d="M88 150 H112" stroke={a} strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
        </>
      );
  }
  return (
    <svg viewBox="0 0 200 200" className={`art k-${p.kind}`} role="img" aria-label={p.name}>
      {g}
    </svg>
  );
}

/** Round embroidered-patch badge. */
export function Patch({ label, children, tone = "rust" }: { label: string; children: ReactNode; tone?: keyof typeof INK }) {
  return (
    <span className="patch" style={{ ["--c" as string]: INK[tone] }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" fill="var(--c)" />
        <circle cx="50" cy="50" r="42" fill="none" stroke={PAPER} strokeWidth="1.6" strokeDasharray="3 3" />
        <g transform="translate(26 22) scale(.24)">{children}</g>
      </svg>
      <span>{label}</span>
    </span>
  );
}

/** Small category glyphs drawn on a 200×200 grid (used inside patches). */
export function CatGlyph({ cat }: { cat: string }) {
  const s = { fill: PAPER };
  switch (cat) {
    case "shelter": return <path d="M10 180 L100 30 L190 180 Z M100 30 L74 180 H126 Z" {...s} fillRule="evenodd" />;
    case "sleep": return <path d="M60 20 Q100 0 140 20 L150 180 Q100 200 50 180 Z" {...s} />;
    case "packs": return <><rect x="45" y="40" width="110" height="150" rx="30" {...s} /><rect x="55" y="10" width="90" height="50" rx="22" {...s} /></>;
    case "kitchen": return <><rect x="30" y="70" width="140" height="110" rx="18" {...s} /><path d="M10 90 H30 M170 90 H190" stroke={PAPER} strokeWidth="14" strokeLinecap="round" /></>;
    case "light": return <><path d="M70 50 Q100 0 130 50" fill="none" stroke={PAPER} strokeWidth="12" /><rect x="60" y="50" width="80" height="130" rx="20" {...s} /></>;
    case "apparel": return <path d="M70 20 L20 50 L0 140 L30 150 L50 100 V190 H150 V100 L170 150 L200 140 L180 50 L130 20 Q100 45 70 20 Z" {...s} />;
    default: return <><path d="M60 10 V190 M140 10 V190" stroke={PAPER} strokeWidth="16" strokeLinecap="round" /></>;
  }
}

/** Product photo when we have one, otherwise the catalogue illustration. */
export function ProductImage({ p, className = "", eager = false }: { p: Product; className?: string; eager?: boolean }) {
  if (!p.photo) return <ProductArt p={p} />;
  return <img className={`p-img ${className}`} src={img(p.photo)} alt={p.name} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
