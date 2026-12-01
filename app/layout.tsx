import { GoogleTagManager } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import { geistMono, geistSans, geistSerif } from "@/app/fonts";
import { CursorFeedback } from "@/components/cursor-feedback";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s - ${siteConfig.name}`,
  },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.person, url: siteConfig.url }],
  creator: siteConfig.person,
  publisher: siteConfig.name,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: "default",
  },
  category: "technology",
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#000000",
  viewportFit: "contain",
};

const googleTagManagerId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const isGoogleTagManagerEnabled = /^GTM-[A-Z0-9]+$/.test(
  googleTagManagerId ?? "",
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={cn(
        "dark antialiased",
        geistSans.variable,
        geistMono.variable,
        geistSerif.variable,
      )}
    >
      <body id="baslangic">
        {isGoogleTagManagerEnabled && googleTagManagerId ? (
          <GoogleTagManager gtmId={googleTagManagerId} />
        ) : null}
        {children}
        <CursorFeedback />
      </body>
    </html>
  );
}
