"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { type MouseEvent, useCallback, useRef, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { ProjectDescription } from "@/components/project-description";
import { ProjectMediaStage } from "@/components/project-media-stage";
import { ProjectReel } from "@/components/project-reel";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PortfolioProject } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

type ViewDirection = "open" | "forward" | "back";

export function ProjectGallery({
  projects,
}: {
  projects: readonly PortfolioProject[];
}) {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const [dialogPresent, setDialogPresent] = useState(false);
  const [projectIndex, setProjectIndex] = useState<number | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [viewMotion, setViewMotion] = useState<{
    direction: ViewDirection;
    stepping?: boolean;
  }>({ direction: "open" });
  const trigger = useRef<HTMLButtonElement>(null);
  const triggerInput = useRef<"keyboard" | "pointer">("pointer");
  const overlay = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNewView = useRef(false);
  const list = useRef<HTMLDivElement>(null);
  const listScroll = useRef(0);
  const transition = useRef<Animation>(null);
  const intendedProject = useRef<number | null>(null);
  const selected = projectIndex === null ? undefined : projects[projectIndex];
  const media = selected?.images[mediaIndex] ?? selected?.images[0];

  const registerHeading = useCallback((element: HTMLHeadingElement | null) => {
    heading.current = element;
    if (!element || !focusNewView.current) return;
    focusNewView.current = false;
    element.focus({ preventScroll: true });
  }, []);

  const registerFrame = useCallback((element: HTMLDivElement | null) => {
    frame.current = element;
    if (element) overlay.current?.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const registerList = useCallback((element: HTMLDivElement | null) => {
    list.current = element;
    element?.scrollTo({ top: listScroll.current, behavior: "instant" });
  }, []);

  function openFrom(
    event: MouseEvent<HTMLButtonElement>,
    index: number | null,
  ) {
    trigger.current = event.currentTarget;
    triggerInput.current = event.detail === 0 ? "keyboard" : "pointer";
    intendedProject.current = index;
    listScroll.current = 0;
    setViewMotion({ direction: "open" });
    setProjectIndex(index);
    setMediaIndex(0);
    setDialogPresent(true);
    setOpen(true);
  }

  function cancelTransition() {
    transition.current?.cancel();
    transition.current = null;
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      cancelTransition();
      focusNewView.current = false;
    }
    setOpen(nextOpen);
  }

  function restoreOpener() {
    const opener = trigger.current;
    if (opener) opener.dataset.restoredFocus = triggerInput.current;
    return opener;
  }

  async function changeView(index: number | null, motion: "forward" | "back") {
    intendedProject.current = index;
    if (index === projectIndex) {
      cancelTransition();
      return;
    }
    const layoutChange = projectIndex === null || index === null;
    const panel = frame.current;

    if (projectIndex === null) {
      listScroll.current = list.current?.scrollTop ?? 0;
    }

    if (
      layoutChange &&
      panel &&
      typeof panel.animate === "function" &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const { opacity, transform } = getComputedStyle(panel);
      cancelTransition();
      const animation = panel.animate(
        [
          { opacity, transform },
          {
            opacity: 0.12,
            transform: `translateX(${motion === "forward" ? -5 : 5}px)`,
          },
        ],
        {
          duration: 155,
          easing: "cubic-bezier(0.4, 0, 0.65, 1)",
          fill: "forwards",
        },
      );
      transition.current = animation;

      try {
        await animation.finished;
      } catch {
        return;
      }
      if (transition.current !== animation) return;
      transition.current = null;
    } else {
      cancelTransition();
    }

    if (layoutChange) focusNewView.current = true;
    setViewMotion({ direction: motion, stepping: !layoutChange });
    setProjectIndex(index);
    setMediaIndex(0);
  }

  function moveProject(offset: -1 | 1) {
    const index = intendedProject.current;
    if (index === null || projects.length < 2) return;
    void changeView(
      (index + offset + projects.length) % projects.length,
      offset === 1 ? "forward" : "back",
    );
  }

  return (
    <section
      aria-labelledby="projeler-basligi"
      data-enter="projects"
      data-enter-on-view=""
      id="projeler"
      tabIndex={-1}
    >
      <div className="section-header">
        <h2 className="section-title" id="projeler-basligi">
          Projeler
        </h2>
        <div className="relative">
          <Button
            className="sr-only z-10 focus-visible:not-sr-only focus-visible:absolute focus-visible:right-full focus-visible:mr-2 motion-reduce:hidden"
            onClick={() => setPaused((current) => !current)}
            size="sm"
            type="button"
            variant="link"
          >
            {paused ? "Projeleri oynat" : "Projeleri durdur"}
          </Button>
          <Button
            aria-haspopup="dialog"
            className="project-all-link px-0 text-xs font-normal text-muted-foreground hover:text-foreground"
            onBlur={(event) => delete event.currentTarget.dataset.restoredFocus}
            onClick={(event) => openFrom(event, null)}
            size="xs"
            type="button"
            variant="link"
          >
            Tümünü gör
          </Button>
        </div>
      </div>

      <ProjectReel
        onSelect={openFrom}
        paused={dialogPresent || paused}
        projects={projects}
      />

      <Dialog
        onOpenChange={handleOpenChange}
        onOpenChangeComplete={(nextOpen) => {
          if (!nextOpen) setDialogPresent(false);
        }}
        open={open}
      >
        <DialogContent
          className={cn("project-overlay", !selected && "project-overlay-list")}
          finalFocus={restoreOpener}
          initialFocus={heading}
          layout="fullscreen"
          onKeyDown={(event) => {
            if (
              !selected ||
              (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
            )
              return;
            event.preventDefault();
            moveProject(event.key === "ArrowLeft" ? -1 : 1);
          }}
          ref={overlay}
          showCloseButton={false}
        >
          <div
            className={cn(
              "project-overlay-frame",
              selected && "project-overlay-frame-detail",
            )}
            data-direction={viewMotion.direction}
            data-stepping={viewMotion.stepping || undefined}
            key={selected ? "detail" : "all"}
            ref={registerFrame}
          >
            <div className="project-overlay-toolbar">
              {selected ? (
                <Button
                  className="gap-2 px-0 text-muted-foreground hover:text-foreground"
                  onClick={() => void changeView(null, "back")}
                  size="sm"
                  type="button"
                  variant="link"
                >
                  <ArrowLeft aria-hidden="true" className="size-3.5" />
                  Tüm projeler
                </Button>
              ) : (
                <DialogTitle
                  className="section-title"
                  ref={registerHeading}
                  tabIndex={-1}
                >
                  Tüm projeler
                </DialogTitle>
              )}
              <DialogClose
                render={
                  <Button
                    aria-label="Projeleri kapat"
                    className="-mr-2.5 size-9 text-muted-foreground hover:text-foreground"
                    size="icon"
                    variant="link"
                  />
                }
              >
                <X aria-hidden="true" />
              </DialogClose>
            </div>

            {selected && media ? (
              <article className="project-detail">
                <div className="project-detail-media">
                  <ProjectMediaStage media={media} />
                  <div
                    className="project-detail-thumbnails project-detail-pane"
                    key={`thumbnails-${selected.id}`}
                  >
                    {selected.images.length > 1 ? (
                      <ul
                        aria-label="Proje görselleri"
                        className="flex h-full gap-2 overflow-x-auto overflow-y-hidden py-1 [scrollbar-width:thin]"
                      >
                        {selected.images.map((image, index) => (
                          <li className="shrink-0" key={image.src.src}>
                            <Button
                              aria-label={`Görsel ${index + 1}: ${image.alt}`}
                              aria-pressed={index === mediaIndex}
                              className="relative aspect-video h-auto w-20 overflow-hidden rounded-[4px] border-border p-0 opacity-55 hover:opacity-100 aria-pressed:border-foreground aria-pressed:opacity-100"
                              onClick={() => setMediaIndex(index)}
                              onPointerEnter={(event) => {
                                if (event.pointerType === "mouse") {
                                  setMediaIndex(index);
                                }
                              }}
                              type="button"
                              variant="link"
                            >
                              <Image
                                alt=""
                                className="object-contain"
                                fill
                                sizes="80px"
                                src={image.src}
                              />
                            </Button>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>

                <div className="project-detail-navigation">
                  <span className="sr-only" role="status">
                    {selected.name}
                  </span>
                  {projects.length > 1 ? (
                    <>
                      <Button
                        className="gap-2 px-0 text-muted-foreground hover:text-foreground"
                        onClick={() => moveProject(-1)}
                        size="sm"
                        type="button"
                        variant="link"
                      >
                        <ArrowLeft aria-hidden="true" className="size-3.5" />{" "}
                        Önceki proje
                      </Button>
                      <Button
                        className="gap-2 px-0 text-muted-foreground hover:text-foreground"
                        onClick={() => moveProject(1)}
                        size="sm"
                        type="button"
                        variant="link"
                      >
                        Sonraki proje{" "}
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Button>
                    </>
                  ) : null}
                </div>

                <div
                  className="project-detail-info project-detail-pane"
                  key={`info-${selected.id}`}
                >
                  <DialogTitle
                    className="text-base leading-snug font-semibold"
                    ref={registerHeading}
                    tabIndex={-1}
                  >
                    {selected.name}
                  </DialogTitle>
                  <ProjectDescription detail={selected.detail} />
                  <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                    {selected.category}
                    {selected.year ? ` · ${selected.year}` : ""}
                  </p>
                  <a
                    className={cn(
                      buttonVariants({ variant: "link", size: "sm" }),
                      "mt-2 gap-1.5 px-0",
                    )}
                    href={selected.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {selected.domain}
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </a>
                </div>
              </article>
            ) : (
              <>
                <DialogDescription className="sr-only">
                  Ayrıntıları görmek için bir proje seçin.
                </DialogDescription>
                <div className="project-list-scroll" ref={registerList}>
                  <div className="project-grid">
                    {projects.map((project, index) => (
                      <article
                        className="project-tile min-w-0"
                        key={project.id}
                      >
                        <ProjectCard
                          project={project}
                          sizes="(min-width: 960px) 358px, (min-width: 640px) 31vw, 47vw"
                          onClick={() => void changeView(index, "forward")}
                        />
                        <h3 className="mt-2.5 text-[13px] leading-snug font-medium">
                          {project.name}
                        </h3>
                      </article>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
