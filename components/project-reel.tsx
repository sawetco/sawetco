"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import { type MouseEvent, useEffect, useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import type { PortfolioProject } from "@/lib/portfolio";

type ReelEntry = { project: PortfolioProject; index: number };
type ReelProps = {
  paused: boolean;
  onSelect: (event: MouseEvent<HTMLButtonElement>, index: number) => void;
};

const minimumLoopItems = 4;
const reelOptions = {
  align: "start",
  breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  loop: true,
} as const;

function ProjectReelRow({
  entries,
  reverse = false,
  paused,
  onSelect,
}: ReelProps & { entries: readonly ReelEntry[]; reverse?: boolean }) {
  const [api, setApi] = useState<CarouselApi>();
  const plugins = useMemo(
    () => [
      AutoScroll({
        direction: reverse ? "backward" : "forward",
        playOnInit: false,
        speed: 0.48,
        startDelay: 400,
        stopOnFocusIn: false,
      }),
    ],
    [reverse],
  );

  useEffect(() => {
    if (!api) return;

    const viewport = api.rootNode();
    const reel = viewport.closest<HTMLElement>(".project-reel") ?? viewport;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let dragging = false;
    let hovering = false;
    let active = true;

    function syncMotion() {
      if (!active) return;
      const scroll = api?.plugins().autoScroll;
      if (!scroll) return;

      const focused = document.activeElement;
      const keyboardFocus =
        reel.contains(focused) && !focused?.hasAttribute("data-restored-focus");
      const blocked =
        paused ||
        !visible ||
        dragging ||
        document.hidden ||
        reducedMotion.matches ||
        keyboardFocus ||
        hovering;

      if (blocked) scroll.stop();
      else if (!scroll.isPlaying()) scroll.play();
    }

    const focusOut = () => queueMicrotask(syncMotion);
    const hover = (event: PointerEvent) => {
      if (hovering || event.pointerType !== "mouse") return;
      hovering = true;
      reel.dataset.pointerActive = "";
      syncMotion();
    };
    const leave = () => {
      if (!hovering) return;
      hovering = false;
      delete reel.dataset.pointerActive;
      syncMotion();
    };
    const startDrag = () => {
      dragging = true;
      syncMotion();
    };
    const endDrag = () => {
      dragging = false;
      syncMotion();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      syncMotion();
    });

    observer.observe(viewport);
    reel.addEventListener("pointermove", hover, { passive: true });
    reel.addEventListener("pointerleave", leave);
    reel.addEventListener("focusin", syncMotion);
    reel.addEventListener("focusout", focusOut);
    document.addEventListener("visibilitychange", syncMotion);
    reducedMotion.addEventListener("change", syncMotion);
    api
      .on("pointerDown", startDrag)
      .on("pointerUp", endDrag)
      .on("reInit", syncMotion);

    return () => {
      active = false;
      delete reel.dataset.pointerActive;
      observer.disconnect();
      reel.removeEventListener("pointermove", hover);
      reel.removeEventListener("pointerleave", leave);
      reel.removeEventListener("focusin", syncMotion);
      reel.removeEventListener("focusout", focusOut);
      document.removeEventListener("visibilitychange", syncMotion);
      reducedMotion.removeEventListener("change", syncMotion);
      api
        .off("pointerDown", startDrag)
        .off("pointerUp", endDrag)
        .off("reInit", syncMotion);
      api.plugins().autoScroll?.stop();
    };
  }, [api, paused]);

  return (
    <Carousel
      aria-label={reverse ? "İkinci proje sırası" : "Birinci proje sırası"}
      className="overflow-hidden rounded-[0.625rem]"
      opts={reelOptions}
      plugins={plugins}
      setApi={setApi}
      tabIndex={0}
    >
      <CarouselContent className="-ml-2 touch-pan-y">
        {entries.map(({ project, index }, entryIndex) => (
          <CarouselItem
            className="basis-[54%] pl-2 sm:basis-[42%]"
            key={project.id}
          >
            <ProjectCard
              eager={!reverse && entryIndex === 0}
              project={project}
              sizes="(min-width: 40rem) 16rem, calc(54vw - 1.5rem)"
              onClick={(event) => onSelect(event, index)}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

export function ProjectReel({
  projects,
  paused,
  onSelect,
}: ReelProps & { projects: readonly PortfolioProject[] }) {
  const entries = projects.map((project, index) => ({ project, index }));
  const canSplit = entries.length >= minimumLoopItems * 2;
  const firstRow = canSplit
    ? entries.filter(({ index }) => index % 2 === 0)
    : entries;
  const secondRow = canSplit
    ? entries.filter(({ index }) => index % 2 === 1)
    : entries;

  return (
    <div className="project-reel">
      <ProjectReelRow entries={firstRow} onSelect={onSelect} paused={paused} />
      {secondRow.length > 1 ? (
        <ProjectReelRow
          entries={secondRow}
          onSelect={onSelect}
          paused={paused}
          reverse
        />
      ) : null}
    </div>
  );
}
