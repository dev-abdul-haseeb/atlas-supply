import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero, PostCard } from "@/components/Bits";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { POSTS } from "@/lib/content";
import { OG, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal — Trip Reports, Gear Guides & Trail Skills",
  description: "Trip reports, packing lists and practical guides from the Atlas Supply team: cutting base weight, your first overnight, and leaving wild places better than you found them.",
  alternates: { canonical: "/journal/" },
  openGraph: { title: "Journal | Atlas Supply Co.", url: "/journal/", images: [OG] },
};

export default function JournalPage() {
  return (
    <>
      <PageHero kicker="The journal" title="Notes from the trail" lede="Routes we've walked, things we've learned and gear we've broken (and fixed)." />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Journal" }]} />
        <div className="posts two">{POSTS.map((p, i) => <PostCard key={p.slug} post={p} i={i} />)}</div>
      </section>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "Blog", name: `${SITE_NAME} Journal`, url: `${SITE_URL}/journal/`, blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, datePublished: p.date, url: `${SITE_URL}/journal/${p.slug}/` })) },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Journal", url: `${SITE_URL}/journal/` }]),
        ]}
      />
    </>
  );
}
