import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import { CategoryPatches, Letter, PackTeaser, Reviews, TrailRoute, Values } from "@/components/Home";
import { Marquee, SectionHead } from "@/components/Layout";
import { ProductGrid } from "@/components/Shop";
import { Photo, PostCard } from "@/components/Bits";
import Conditions from "@/components/Conditions";
import { Stripes } from "@/components/Art";
import JsonLd from "@/components/JsonLd";
import { POSTS } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const ESSENTIALS = ["ridgeline-2p-tent", "atlas-45-pack", "summit-down-bag", "alpine-puffer"].map((s) => getProduct(s)!);

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={["Free shipping over $100", "30-night trial", "Guaranteed for life", "Repaired in our own workshop", "92% recycled fabrics"]} />

      <section className="section">
        <SectionHead kicker="Shop by category" title={<>Everything for <em>the overnight</em></>} action={<Link className="link-arrow" href="/shop/">All 20 items</Link>} />
        <CategoryPatches />
      </section>

      <section className="section tight-top">
        <SectionHead kicker="The essentials" title={<>Field-tested <em>favourites</em></>} hint="The four pieces our team packs on every single trip." />
        <ProductGrid items={ESSENTIALS} />
      </section>

      <section className="section split">
        <Photo id={PHOTOS.hikers} alt="Two hikers with packs walking a rocky trail towards snowy peaks" ratio="4 / 5" arch />
        <div className="split-copy">
          <p className="eyebrow mono"><span className="dot" />Since 1974</p>
          <h2 className="h2">Made to be used, <em>and fixed.</em></h2>
          <p>Ruth and Walt Atlas sewed their first pack in a garage at the foot of the hills. Fifty years on we still design every piece to be carried hard, repaired easily and handed down.</p>
          <p>Light where it counts, tough where it matters. Then we take it on the trail for a full season before it ever reaches you.</p>
          <Link className="link-arrow" href="/about/">Read our story</Link>
        </div>
      </section>

      <TrailRoute />

      <section className="section">
        <SectionHead kicker="Any season" title={<>Camp in <em>any weather</em></>} hint="Fair skies, sideways rain, fresh snow or a night full of stars. Here's what we pack for each." />
        <Conditions />
      </section>

      <PackTeaser />

      <section className="section">
        <SectionHead kicker="Built to last" title={<>Three promises, <em>since 1974</em></>} />
        <Values />
      </section>

      <section className="section">
        <SectionHead kicker="Journal" title={<>Notes from <em>the trail</em></>} action={<Link className="link-arrow" href="/journal/">All stories</Link>} />
        <div className="posts">{POSTS.slice(0, 3).map((p, i) => <PostCard key={p.slug} post={p} i={i} />)}</div>
      </section>

      <section className="section">
        <Stripes className="sec-stripes" />
        <SectionHead kicker="From the trail" title={<>Kind words, <em>muddy boots</em></>} />
        <Reviews />
      </section>

      <Letter />

      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Field-tested essentials", itemListElement: ESSENTIALS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/shop/${p.slug}/`, name: p.name })) }} />
    </>
  );
}
