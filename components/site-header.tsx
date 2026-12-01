import { ArrowUpRight } from "lucide-react";
import { HeaderLinks } from "@/components/header-links";
import { ResumeDocument } from "@/components/resume-document";
import { ResumeViewer } from "@/components/resume-viewer";
import { SiteWordmark } from "@/components/site-wordmark";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="portfolio-width site-topbar">
      <SiteWordmark />

      <div className="header-actions" data-enter="intro">
        <HeaderLinks>
          <ResumeViewer>
            <ResumeDocument embedded />
          </ResumeViewer>
        </HeaderLinks>
        <a
          className={cn(
            buttonVariants({ size: "sm", variant: "link" }),
            "availability h-7.5 rounded-full border-border text-[11px]",
          )}
          href={siteConfig.calUrl}
          rel="noreferrer"
          target="_blank"
        >
          <span className="sr-only">Tanışalım mı? Görüşme planla</span>
          <span aria-hidden="true" className="availability-viewport">
            <span className="availability-track">
              <span className="availability-label">Tanışalım mı?</span>
              <span className="availability-action">
                Görüşme planla
                <ArrowUpRight className="size-3" />
              </span>
            </span>
          </span>
        </a>
      </div>
    </header>
  );
}
