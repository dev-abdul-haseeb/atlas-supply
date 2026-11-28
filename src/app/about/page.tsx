import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs, Reveal, SectionHead } from "@/components/Layout";
import { CountUp, PageHero, Photo } from "@/components/Bits";
import { Values } from "@/components/Home";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { TIMELINE } from "@/lib/content";
import { OG, PHOTOS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story — Outdoor Gear Made to Be Repaired, Since 1974",
  description: "Atlas Supply Co. started with a hand-sewn pack in 1974. Today we design lightweight outdoor gear, repair it for life in our own workshop and use 92% recycled fabrics.",
  alternates: { canonical: "/about/" },
  openGraph: { title: "About | Atlas Supply Co.", url: "/about/", images: [OG] },
};

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="Our story" title="Fifty years on the trail" lede="A garage, a sewing machine and a stubborn idea: gear should be light enough to carry far and tough enough to last a lifetime." art={<Photo id={PHOTOS.campfire} alt="Friends gathered around a campfire under tall pines at dusk" ratio="4 / 5" arch priority />} />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
        <div className="stats">
          <div><b><CountUp to={1974} grouping={false} /></b><span>Year we sewed our first pack</span></div>
          <div><b><CountUp to={31000} /></b><span>Repairs in our workshop</span></div>
          <div><b><CountUp to={92} suffix="%" /></b><span>Recycled fabrics</span></div>
          <div><b><CountUp to={30} /></b><span>Night trial on everything</span></div>
        </div>
      </section>

      <section className="section split">
        <div className="split-copy">
          <p className="eyebrow mono"><span className="dot" />How it started</p>
          <h2 className="h2">A pack that <em>didn&apos;t hurt.</em></h2>
          <p>In 1974 Ruth Atlas got tired of hip bruises from her external-frame pack. She and Walt redesigned it on the kitchen table, sewed it in the garage and sold the second one to a friend at the trailhead. Within a year the garage was a workshop.</p>
          <p>We&apos;re still family-run, still sewing prototypes in the same valley, and still answering every email ourselves.</p>
        </div>
        <Photo id={PHOTOS.compass} alt="A hand holding a compass on a grassy mountain ridge" ratio="4 / 5" arch />
      </section>

      <section className="section" id="repairs">
        <SectionHead kicker="What we promise" title={<>Built to last, <em>fixed for life</em></>} hint="Send us anything we've made — any age, any state. If it's a fault, the repair is free. If it's adventure, we charge cost." />
        <Values />
      </section>

      <section className="section dark">
        <SectionHead kicker="Timeline" title={<>Half a century, <em>one valley</em></>} />
        <ol className="timeline">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05}>
              <li><b>{t.year}</b><p>{t.text}</p></li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section about-end">
        <h2 className="h2">See you <em>out there.</em></h2>
        <div className="row-btns">
          <Link className="btn" href="/shop/">Shop gear</Link>
          <Link className="btn ghost" href="/journal/">Read the journal</Link>
        </div>
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "About", url: `${SITE_URL}/about/` }])} />
    </>
  );
}
