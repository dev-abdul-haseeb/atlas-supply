import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, SectionHead } from "@/components/Layout";
import { Photo } from "@/components/Bits";
import { ProductGrid } from "@/components/Shop";
import { Stripes } from "@/components/Art";
import JsonLd, { crumbsLd } from "@/components/JsonLd";
import { POSTS, fmtDate } from "@/lib/content";
import { getProduct, type Product } from "@/lib/products";
import { OG, SITE_NAME, SITE_URL, img } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}
const get = (s: string) => POSTS.find((p) => p.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = get(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}/` },
    openGraph: { type: "article", title: `${post.title} | ${SITE_NAME}`, description: post.excerpt, url: `/journal/${post.slug}/`, publishedTime: post.date, images: [{ url: img(post.photo), width: 1800, height: 1200, alt: post.title }] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = get(slug);
  if (!post) notFound();
  const url = `${SITE_URL}/journal/${post.slug}/`;
  const gear = post.gear.map((s) => getProduct(s)).filter(Boolean) as Product[];
  const next = POSTS[(POSTS.indexOf(post) + 1) % POSTS.length];
  return (
    <>
      <article className="article">
        <header className="art-head">
          <Crumbs items={[{ href: "/", label: "Home" }, { href: "/journal/", label: "Journal" }, { label: post.title }]} />
          <p className="eyebrow mono"><span className="dot" />{post.kicker} · {fmtDate(post.date)} · {post.read} read</p>
          <h1 className="ph-h">{post.title}</h1>
          <p className="ph-lede">{post.excerpt}</p>
        </header>
        <Photo id={post.photo} alt={post.title} ratio="16 / 8" className="art-photo" priority />
        <div className="art-body">
          {post.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2 className="h3">{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
          <Stripes />
          <p className="art-next mono">Next story: <Link href={`/journal/${next.slug}/`}>{next.title} →</Link></p>
        </div>
      </article>
      {gear.length > 0 && (
        <section className="section">
          <SectionHead kicker="In this story" title={<>The gear <em>we carried</em></>} />
          <ProductGrid items={gear} />
        </section>
      )}
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt, datePublished: post.date, image: `${SITE_URL}${img(post.photo)}`, author: { "@type": "Organization", name: SITE_NAME }, publisher: { "@type": "Organization", name: SITE_NAME }, mainEntityOfPage: url },
          crumbsLd([{ name: "Home", url: `${SITE_URL}/` }, { name: "Journal", url: `${SITE_URL}/journal/` }, { name: post.title, url }]),
        ]}
      />
    </>
  );
}
