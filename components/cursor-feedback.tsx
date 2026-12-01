"use client";

import { useEffect, useRef } from "react";

export function CursorFeedback() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = layer.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function scatter(event: PointerEvent) {
      if (
        !surface ||
        event.pointerType !== "mouse" ||
        event.button !== 0 ||
        reducedMotion.matches ||
        (event.target instanceof Element &&
          event.target.closest("[data-wordmark]"))
      )
        return;

      const burst = document.createElement("span");
      burst.className = "cursor-burst";
      burst.style.left = `${event.clientX}px`;
      burst.style.top = `${event.clientY}px`;

      const rotation = Math.random() * Math.PI * 2;
      for (let index = 0; index < 7; index += 1) {
        const spark = document.createElement("i");
        const angle = rotation + (index * Math.PI * 2) / 7;
        const distance = 8 + Math.random() * 10;
        spark.style.setProperty("--spark-x", `${Math.cos(angle) * distance}px`);
        spark.style.setProperty("--spark-y", `${Math.sin(angle) * distance}px`);
        burst.append(spark);
      }

      const remove = (animation: AnimationEvent) => {
        if (animation.target === burst) burst.remove();
      };
      burst.addEventListener("animationend", remove);
      burst.addEventListener("animationcancel", remove);
      surface.append(burst);
    }

    window.addEventListener("pointerdown", scatter, { passive: true });
    return () => window.removeEventListener("pointerdown", scatter);
  }, []);

  return <div aria-hidden="true" className="cursor-feedback" ref={layer} />;
}
