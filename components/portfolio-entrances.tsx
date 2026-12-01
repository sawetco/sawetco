"use client";

import { useEffect } from "react";

export function PortfolioEntrances() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".portfolio-page [data-enter-on-view]",
      ),
    ).filter(
      (section) => section.getBoundingClientRect().top >= window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || !(entry.target instanceof HTMLElement))
            continue;
          entry.target.dataset.enterState = "visible";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -20px 0px" },
    );

    for (const section of sections) {
      section.dataset.enterState = "waiting";
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      for (const section of sections) delete section.dataset.enterState;
    };
  }, []);

  return null;
}
