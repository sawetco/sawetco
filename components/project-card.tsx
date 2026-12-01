import Image from "next/image";
import type { MouseEventHandler } from "react";
import { Button } from "@/components/ui/button";
import type { PortfolioProject } from "@/lib/portfolio";

export function ProjectCard({
  eager = false,
  project,
  sizes,
  onClick,
}: {
  eager?: boolean;
  project: PortfolioProject;
  sizes: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}) {
  const cover = project.images[0].src;

  return (
    <Button
      aria-haspopup="dialog"
      aria-label={`${project.name} önizlemesini aç`}
      className="project-card block h-auto w-full overflow-hidden rounded-xl border-0 p-0 focus-visible:ring-inset"
      onBlur={(event) => delete event.currentTarget.dataset.restoredFocus}
      onClick={onClick}
      type="button"
      variant="link"
    >
      <Image
        alt=""
        className="project-card-image aspect-video w-full object-contain"
        draggable={false}
        fetchPriority={eager ? "high" : undefined}
        loading={eager ? "eager" : undefined}
        placeholder="blur"
        sizes={sizes}
        src={cover}
      />
    </Button>
  );
}
