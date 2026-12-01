import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ResumePanel({
  title,
  close,
  children,
}: {
  title: ReactNode;
  close: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <div className="resume-toolbar">
        {title}
        <div className="resume-toolbar-actions">
          <a
            className={cn(
              buttonVariants({ variant: "link", size: "sm" }),
              "h-10 gap-1.5 text-muted-foreground hover:text-foreground",
            )}
            download={siteConfig.resumeFilename}
            href={siteConfig.resumePdfPath}
          >
            <Download aria-hidden="true" className="size-3.5" />
            PDF indir
          </a>
          {close}
        </div>
      </div>
      <section
        aria-label="Özgeçmiş belgesi"
        className="resume-scroll-area"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Belge alanı klavyeyle kaydırılabilir.
        tabIndex={0}
      >
        {children}
      </section>
    </>
  );
}
