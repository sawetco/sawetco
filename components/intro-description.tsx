"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function IntroDescription() {
  const [expanded, setExpanded] = useState(false);
  const continuation = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const continuationId = useId();

  useEffect(() => {
    const panel = continuation.current;
    const text = copy.current;
    if (!panel || !text) return;

    const measure = () =>
      panel.style.setProperty(
        "--intro-content-height",
        `${text.scrollHeight}px`,
      );
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(text);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="intro-description mt-2 text-sm leading-relaxed text-muted-foreground"
      data-enter="intro"
      data-enter-direction="up"
      data-expanded={expanded || undefined}
    >
      <p>{siteConfig.intro}</p>
      <div
        aria-hidden={!expanded}
        className="intro-continuation"
        id={continuationId}
        ref={continuation}
      >
        <div className="intro-continuation-copy" ref={copy}>
          {siteConfig.introContinuation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <Button
        aria-controls={continuationId}
        aria-expanded={expanded}
        className="h-7 gap-1.5 px-0 text-xs text-muted-foreground hover:text-foreground focus-visible:text-foreground"
        onClick={() => setExpanded((current) => !current)}
        size="sm"
        type="button"
        variant="link"
      >
        {expanded ? "Daha az göster" : "Devamını göster"}
        <ChevronDown
          aria-hidden="true"
          className="description-toggle-icon size-3.5"
        />
      </Button>
    </div>
  );
}
