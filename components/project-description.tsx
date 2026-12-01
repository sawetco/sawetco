"use client";

import { ChevronDown } from "lucide-react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { DialogDescription } from "@/components/ui/dialog";
import type { PortfolioProject } from "@/lib/portfolio";

export function ProjectDescription({
  detail,
}: {
  detail: PortfolioProject["detail"];
}) {
  const [summary, ...paragraphs] = detail;
  const hasDetails = paragraphs.length > 0;
  const [hasOverflow, setHasOverflow] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const description = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const summaryElement = useRef<HTMLParagraphElement>(null);
  const descriptionId = useId();
  const open = hasOverflow && expanded;

  useLayoutEffect(() => {
    const descriptionBox = description.current;
    const panel = descriptionBox?.parentElement;
    const title = panel?.firstElementChild;
    const link = panel?.lastElementChild;
    const scrollArea = viewport.current;
    const copy = content.current;
    const lead = summaryElement.current;
    if (
      !hasDetails ||
      !descriptionBox ||
      !panel ||
      !title ||
      !link ||
      !scrollArea ||
      !copy ||
      !lead
    )
      return;

    const measure = () => {
      const summaryHeight = lead.getBoundingClientRect().height;
      const contentHeight = copy.getBoundingClientRect().height;
      // Subtract the title and metadata so the toggle cannot affect the fit check.
      const reservedHeight =
        link.getBoundingClientRect().bottom -
        title.getBoundingClientRect().top -
        descriptionBox.getBoundingClientRect().height;
      const overflows = contentHeight > panel.clientHeight - reservedHeight + 1;

      scrollArea.style.setProperty(
        "--project-description-summary-height",
        `${summaryHeight}px`,
      );
      scrollArea.style.setProperty(
        "--project-description-height",
        `${contentHeight}px`,
      );
      if (!overflows && descriptionBox.contains(document.activeElement)) {
        lead.focus({ preventScroll: true });
      }
      setHasOverflow(overflows);
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    observer.observe(lead);
    observer.observe(copy);
    for (const child of panel.children) {
      if (child !== descriptionBox) observer.observe(child);
    }
    return () => observer.disconnect();
  }, [hasDetails]);

  return (
    <div
      className="project-description mt-3 max-w-[44ch] text-sm leading-relaxed text-muted-foreground"
      data-expandable={hasOverflow || undefined}
      data-expanded={open || undefined}
      ref={description}
    >
      <div className="project-description-frame">
        <section
          aria-label={open ? "Proje açıklaması" : undefined}
          className="project-description-scroll"
          ref={viewport}
          tabIndex={open ? 0 : undefined}
        >
          <div className="project-description-clip">
            <div ref={content}>
              <DialogDescription
                className="leading-relaxed"
                ref={summaryElement}
                tabIndex={-1}
              >
                {summary}
              </DialogDescription>
              {hasDetails ? (
                <div
                  aria-hidden={(hasOverflow && !open) || undefined}
                  className="project-description-paragraphs"
                  id={descriptionId}
                >
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
      {hasOverflow ? (
        <Button
          aria-controls={descriptionId}
          aria-expanded={open}
          className="mt-1 h-7 gap-1.5 px-0 text-xs text-muted-foreground hover:text-foreground focus-visible:text-foreground"
          onClick={() => {
            if (open)
              viewport.current?.scrollTo({ top: 0, behavior: "instant" });
            setExpanded(!open);
          }}
          size="sm"
          type="button"
          variant="link"
        >
          {open ? "Devamını gizle" : "Devamını göster"}
          <ChevronDown
            aria-hidden="true"
            className="description-toggle-icon size-3.5"
          />
        </Button>
      ) : null}
    </div>
  );
}
