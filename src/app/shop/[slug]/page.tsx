import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { PRODUCTS, catLabel, getProduct, kg } from "@/lib/products";
import { OG, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const description = `${p.blurb} ${kg(p.weight)}. From $${p.sizes[0].price}, with a 30-night trial and lifetime repairs.`;
  return {
    title: `${p.name} — ${catLabel(p.cat)}, ${kg(p.weight)}`,
    description,
    alternates: { canonical: `/shop/${p.slug}/` },
    openGraph: { title: `${p.name} | ${SITE_NAME}`, description, url: `/shop/${p.slug}/`, images: [OG] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const url = `${SITE_URL}/shop/${p.slug}/`;
  return (
    <>
      <ProductView p={p} />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            sku: `AT-${String(p.no).padStart(3, "0")}`,
            description: p.description,
            brand: { "@type": "Brand", name: SITE_NAME },
            category: catLabel(p.cat),
            weight: { "@type": "QuantitativeValue", value: p.weight, unitCode: "GRM" },
            image: `${SITE_URL}${OG.url}`,
            url,
            offers: p.sizes.map((s) => ({ "@type": "Offer", name: s.label, price: s.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url })),
          },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Shop", url: `${SITE_URL}/shop/` }, { name: p.name, url }]),
        ]}
      />
    </>
  );
}
