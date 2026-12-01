import { X } from "lucide-react";
import type { Metadata } from "next";
import { ResumeDocument } from "@/components/resume-document";
import { ResumePanel } from "@/components/resume-panel";
import { SiteStructuredData } from "@/components/site-structured-data";
import { buttonVariants } from "@/components/ui/button";
import { sharingImage, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: siteConfig.resumeTitle },
  description: siteConfig.resumeDescription,
  robots: { index: false, follow: true },
  alternates: {
    canonical: siteConfig.resumePath,
    types: {
      "text/markdown": siteConfig.resumeMarkdownPath,
      "application/pdf": siteConfig.resumePdfPath,
    },
  },
  openGraph: {
    type: "profile",
    locale: "tr_TR",
    url: siteConfig.resumePath,
    siteName: siteConfig.name,
    title: siteConfig.resumeTitle,
    description: siteConfig.resumeDescription,
    username: siteConfig.name,
    images: [sharingImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.resumeTitle,
    description: siteConfig.resumeDescription,
    images: [sharingImage],
  },
};

export default function ResumePage() {
  return (
    <>
      <SiteStructuredData kind="profile" />
      <noscript>
        <div
          aria-labelledby="resume-fallback-title"
          aria-modal="true"
          className="resume-fallback resume-overlay fullscreen-overlay text-sm"
          data-slot="dialog-content"
          role="dialog"
        >
          <ResumePanel
            close={
              <a
                aria-label="Özgeçmişi kapat"
                className={cn(
                  buttonVariants({ size: "icon", variant: "link" }),
                  "size-10 text-muted-foreground hover:text-foreground",
                )}
                href="/"
              >
                <X aria-hidden="true" />
              </a>
            }
            title={
              <p className="section-title" id="resume-fallback-title">
                Özgeçmiş
              </p>
            }
          >
            <ResumeDocument />
          </ResumePanel>
        </div>
      </noscript>
    </>
  );
}
