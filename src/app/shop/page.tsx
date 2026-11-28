import type { Metadata } from "next";
import { Crumbs } from "@/components/Layout";
import { PageHero, Photo } from "@/components/Bits";
import { ShopBrowser } from "@/components/Shop";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { OG, PHOTOS, SITE_URL } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop Lightweight Backpacking & Camping Gear",
  description: "Tents, backpacks, down sleeping bags, camp kitchen, headlamps and apparel. Lightweight, repairable and guaranteed for life, with a 30-night trial and free shipping over $100.",
  alternates: { canonical: "/shop/" },
  openGraph: { title: "Shop gear | Atlas Supply Co.", url: "/shop/", images: [OG] },
};

export default function ShopPage() {
  return (
    <>
      <PageHero kicker="The catalogue" title="Shop gear" lede="Twenty pieces, each one carried for a full season before it made the catalogue." art={<Photo id={PHOTOS.forestTent} alt="A grey backpacking tent pitched in a pine forest" ratio="1 / 1" arch priority />} />
      <section className="section tight">
        <Crumbs items={[{ href: "/", label: "Home" }, { label: "Shop" }]} />
        <ShopBrowser />
      </section>
      <JsonLd
        data={[
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Shop", url: `${SITE_URL}/shop/` }]),
          { "@context": "https://schema.org", "@type": "ItemList", name: "All gear", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/shop/${p.slug}/`, name: p.name })) },
        ]}
      />
    </>
  );
}
