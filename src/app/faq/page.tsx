import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/Layout";
import { PageHero } from "@/components/Bits";
import { Accordion } from "@/components/Controls";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { FAQS } from "@/lib/content";
import { CONTACT_EMAIL, OG, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — Shipping, 30-Night Trial, Lifetime Repairs & Sizing",
  description: "Shipping times and costs, how our 30-night trial works, lifetime repairs, returns, and how to choose the right pack and jacket size.",
  alternates: { canonical: "/faq/" },
  openGraph: { title: "FAQ | Atlas Supply Co.", url: "/faq/", images: [OG] },
};

export default function FaqPage() {
  return (
    <>
      <PageHero kicker="Help desk" title="Questions, answered" lede="Can't find what you need? Write to us — a real person from the workshop replies within a day." />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "FAQ" }]} />
        <nav className="faq-nav mono" aria-label="FAQ topics">
          {FAQS.map((g) => <a key={g.id} href={`#${g.id}`}>{g.group}</a>)}
        </nav>
        <div className="faq">
          {FAQS.map((g) => (
            <div key={g.id} id={g.id} className="faq-group">
              <h2 className="h3">{g.group}</h2>
              <Accordion items={g.items.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
            </div>
          ))}
        </div>
        <p className="faq-more">Still stuck? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or try the <Link href="/pack-builder/">pack builder</Link>.</p>
      </section>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "FAQ", url: `${SITE_URL}/faq/` }]),
        ]}
      />
    </>
  );
}
