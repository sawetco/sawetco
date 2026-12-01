import type { Metadata } from "next";
import { SiteStructuredData } from "@/components/site-structured-data";
import { indexingRobots, sharingImage, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  description: siteConfig.description,
  robots: indexingRobots,
  alternates: {
    canonical: "/",
    types: { "text/markdown": siteConfig.markdownPath },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [sharingImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [sharingImage],
  },
};

export default function Home() {
  return <SiteStructuredData kind="website" />;
}
