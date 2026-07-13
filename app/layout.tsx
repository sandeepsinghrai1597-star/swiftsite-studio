import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SchemaOrg from "@/components/ui/SchemaOrg";
import ElevenLabsAgent from "@/components/ui/ElevenLabsAgent";
import { SITE_CONFIG } from "@/lib/config";
import { absoluteUrl } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });

// The OG/Twitter share image is generated at app/opengraph-image.tsx — Next
// injects the tags automatically, so no images array is needed here.
export const metadata: Metadata = {
  title: "SwiftSite Studio | Websites That Convert — Delivered in 3–5 Days",
  description:
    "Professional websites for US & Canadian small businesses. Fixed pricing from $299. No hidden fees, no long timelines — go live in days, not months.",
  keywords:
    "web design small business, affordable website design USA, landing page designer Canada, small business website $299, fast website delivery",
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  openGraph: {
    title: "SwiftSite Studio | Websites That Convert — Delivered in 3–5 Days",
    description:
      "Fixed-price web design from $299. Mobile-first, SEO-ready, live in days. Serving small businesses across the US and Canada.",
    url: absoluteUrl("/"),
    siteName: SITE_CONFIG.siteName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "SwiftSite Studio | Websites That Convert — Delivered in 3–5 Days",
    description: "Fixed-price web design from $299. Mobile-first, SEO-ready, live in days.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  verification: {
    google: "61eef71b7c03a7c7",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-[#020817] text-white antialiased">
        <SchemaOrg />
        <Navbar />
        {children}
        <Footer />
        <ElevenLabsAgent />
      </body>
    </html>
  );
}
