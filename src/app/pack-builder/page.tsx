import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import PackBuilder from "@/components/PackBuilder";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { OG, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pack Builder — Backpacking Base Weight Calculator",
  description: "Plan your backpacking kit and calculate your base weight. Pick a tent, sleep system, pack and kitchen, see if you're ultralight, then add the whole list to your bag.",
  alternates: { canonical: "/pack-builder/" },
  openGraph: { title: "Pack builder | Atlas Supply Co.", url: "/pack-builder/", images: [OG] },
};

export default function PackBuilderPage() {
  return (
    <>
      <PageHero kicker="Pack builder" title="How light can you go?" lede="Tick what you'll carry. We'll total your base weight, tell you where you land, and add the whole list to your bag in one go." />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Pack builder" }]} />
        <PackBuilder />
      </section>
      <JsonLd data={crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Pack builder", url: `${SITE_URL}/pack-builder/` }])} />
    </>
  );
}
