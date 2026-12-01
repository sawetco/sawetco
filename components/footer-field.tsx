"use client";

import { useEffect, useRef, useState } from "react";

export function FooterField() {
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (!field.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setNearViewport(true);
      },
      { rootMargin: "160px 0px" },
    );

    observer.observe(field.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = field.current;
    const surface = canvas.current;
    if (!nearViewport || !element || !surface) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let loading = false;
    let stop: (() => void) | undefined;

    async function syncMotion() {
      if (reducedMotion.matches) {
        stop?.();
        stop = undefined;
        return;
      }
      if (loading || stop) return;

      loading = true;
      try {
        const { mountFooterField } = await import("./footer-field-scene");
        if (!disposed && !reducedMotion.matches && element && surface) {
          stop = mountFooterField(element, surface);
        }
      } catch {
        delete element?.dataset.rendered;
      } finally {
        loading = false;
      }
    }

    void syncMotion();
    reducedMotion.addEventListener("change", syncMotion);
    return () => {
      disposed = true;
      reducedMotion.removeEventListener("change", syncMotion);
      stop?.();
    };
  }, [nearViewport]);

  return (
    <div aria-hidden="true" className="footer-field" ref={field}>
      <canvas className="footer-field-canvas" ref={canvas} />
    </div>
  );
}
