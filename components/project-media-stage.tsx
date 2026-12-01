"use client";

import Image from "next/image";
import { type RefObject, useEffect, useRef, useState } from "react";
import type { ProjectMedia } from "@/lib/portfolio";

const magnification = 1.6;
const sizes = [
  "(hover: hover) and (pointer: fine) and (min-width: 60rem) min(95rem, 120vw, 176vh)",
  "(hover: hover) and (pointer: fine) min(calc(160vw - 4rem), 128vh)",
  "(min-width: 80rem) min(59rem, 110vh)",
  "(min-width: 60rem) min(calc(77vw - 2.5rem), 110vh)",
  "min(calc(100vw - 2.5rem), 80vh)",
].join(", ");

type MediaLayer = { key: number; media: ProjectMedia };

function ProjectImageMagnifier({
  image,
  stage,
}: {
  image: RefObject<HTMLImageElement | null>;
  stage: RefObject<HTMLElement | null>;
}) {
  const lens = useRef<HTMLDivElement>(null);
  const lensImage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const figure = stage.current;
    const glass = lens.current;
    const surface = lensImage.current;
    if (!figure || !glass || !surface) return;

    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    const listeners = new AbortController();
    const { signal } = listeners;
    let pointer: PointerEvent | undefined;
    let frame = 0;
    let source = "";
    let imageWidth = 0;
    let imageHeight = 0;

    const hide = () => {
      pointer = undefined;
      cancelAnimationFrame(frame);
      frame = 0;
      glass.removeAttribute("data-visible");
    };

    const update = () => {
      frame = 0;
      if (!pointer) return;

      const picture = image.current;
      const { left, top, width, height } = figure.getBoundingClientRect();
      const x = pointer.clientX - left;
      const y = pointer.clientY - top;
      if (
        !mouse.matches ||
        !picture?.complete ||
        !picture.naturalWidth ||
        x < 0 ||
        x >= width ||
        y < 0 ||
        y >= height
      ) {
        glass.removeAttribute("data-visible");
        return;
      }

      if (source !== picture.currentSrc) {
        source = picture.currentSrc;
        surface.style.backgroundImage = `url(${JSON.stringify(source)})`;
      }
      if (imageWidth !== width || imageHeight !== height) {
        imageWidth = width;
        imageHeight = height;
        surface.style.width = `${width * magnification}px`;
        surface.style.height = `${height * magnification}px`;
      }

      glass.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      surface.style.transform = `translate3d(${-x * magnification}px, ${-y * magnification}px, 0)`;
      if (!glass.hasAttribute("data-visible")) {
        glass.setAttribute("data-visible", "");
      }
    };

    const schedule = () => {
      if (pointer && !frame) frame = requestAnimationFrame(update);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !mouse.matches) return;
      pointer = event;
      schedule();
    };

    figure.addEventListener("pointermove", move, { passive: true, signal });
    figure.addEventListener("pointerleave", hide, { signal });
    figure.addEventListener("pointercancel", hide, { signal });
    figure.addEventListener("load", schedule, { capture: true, signal });
    figure.addEventListener("error", schedule, { capture: true, signal });
    window.addEventListener("resize", schedule, { passive: true, signal });
    document.addEventListener("scroll", schedule, {
      capture: true,
      passive: true,
      signal,
    });

    return () => {
      listeners.abort();
      hide();
    };
  }, [image, stage]);

  return (
    <div aria-hidden="true" className="project-image-magnifier" ref={lens}>
      <div className="project-image-magnifier-image" ref={lensImage} />
    </div>
  );
}

export function ProjectMediaStage({ media }: { media: ProjectMedia }) {
  const [current, setCurrent] = useState<MediaLayer>({ key: 0, media });
  const [visible, setVisible] = useState(current);
  const [previous, setPrevious] = useState<MediaLayer>();
  const stage = useRef<HTMLElement>(null);
  const activeImage = useRef<HTMLImageElement>(null);

  if (current.media.src.src !== media.src.src) {
    setCurrent({ key: current.key + 1, media });
  }

  const ready = visible.key === current.key;
  const background = ready ? previous : visible;
  const layers = background ? [background, current] : [current];

  function reveal() {
    if (ready) return;
    setPrevious(visible);
    setVisible(current);
  }

  return (
    <figure className="project-detail-image" ref={stage}>
      {layers.map(({ key, media: image }) => {
        const active = key === current.key;
        const fadingIn = active && ready && previous !== undefined;
        return (
          <div
            aria-hidden={active ? undefined : true}
            className="project-media-layer"
            data-crossfade={fadingIn || undefined}
            data-current={active || undefined}
            data-loading={(active && !ready) || undefined}
            key={key}
            onAnimationEnd={fadingIn ? () => setPrevious(undefined) : undefined}
          >
            <Image
              alt={active ? media.alt : ""}
              className="object-contain"
              fill
              loading="eager"
              onError={active ? reveal : undefined}
              onLoad={active ? reveal : undefined}
              placeholder="blur"
              quality={92}
              ref={active ? activeImage : undefined}
              sizes={sizes}
              src={image.src}
            />
          </div>
        );
      })}
      <ProjectImageMagnifier image={activeImage} stage={stage} />
    </figure>
  );
}
