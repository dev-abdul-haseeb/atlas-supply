import type { Metadata, Viewport } from "next";
import { DM_Mono, Fraunces, Manrope } from "next/font/google";
import { Footer, Nav, Providers, Toast } from "@/components/Layout";
import CartDrawer from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";
import { CONTACT_EMAIL, OG, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import "./pages.css";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Atlas Supply Co. — Lightweight Outdoor Gear Since 1974", template: "%s | Atlas Supply Co." },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["backpacking gear", "lightweight tent", "hiking backpack", "down sleeping bag", "ultralight gear", "camping gear", "pack weight calculator", "outdoor gear lifetime warranty"],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  category: "sports & outdoors",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/", title: "Atlas Supply Co. — Go further. Carry less.", description: SITE_DESCRIPTION, images: [OG] },
  twitter: { card: "summary_large_image", title: "Atlas Supply Co. — Go further. Carry less.", description: SITE_DESCRIPTION, images: [OG.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#eee6d8", colorScheme: "light dark" };

const orgLd = [
  { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg`, email: CONTACT_EMAIL, description: SITE_DESCRIPTION, foundingDate: "1974" },
  { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* apply the saved theme before first paint so there's no flash */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("atlas-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Providers>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <Toast />
        </Providers>
        <div className="grain" aria-hidden="true" />
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
