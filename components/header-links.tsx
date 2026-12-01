"use client";

import { Mail } from "lucide-react";
import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    id: "email",
    label: "E-posta",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    href: siteConfig.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
] as const;

type SocialId = (typeof socialLinks)[number]["id"];

export function HeaderLinks({ children }: { children: ReactNode }) {
  const touchPress = useRef<SocialId | null>(null);
  const [tooltip, setTooltip] = useState<{ id: SocialId; touch: boolean }>();

  function handleTap(event: MouseEvent<HTMLAnchorElement>, id: SocialId) {
    const isTouch = event.detail !== 0 && touchPress.current === id;
    touchPress.current = null;
    if (!isTouch) return;

    if (tooltip?.id === id && tooltip.touch) {
      setTooltip(undefined);
      return;
    }

    event.preventDefault();
    setTooltip({ id, touch: true });
  }

  return (
    <nav aria-label="Özgeçmiş ve sosyal bağlantılar" className="header-links">
      {children}
      {socialLinks.map(({ id, label, href, icon: Icon, external }) => (
        <Tooltip
          disableHoverablePopup
          key={id}
          onOpenChange={(open, { reason }) => {
            setTooltip((current) => {
              if (open)
                return current?.id === id ? current : { id, touch: false };
              if (current?.id !== id) return current;
              if (
                current.touch &&
                (reason === "trigger-hover" || reason === "trigger-focus")
              )
                return current;
              return undefined;
            });
          }}
          open={tooltip?.id === id}
          triggerId={`social-${id}`}
        >
          <TooltipTrigger
            closeOnClick={false}
            delay={0}
            id={`social-${id}`}
            render={
              <a
                aria-label={label}
                className={cn(
                  buttonVariants({ size: "icon-sm", variant: "link" }),
                  "text-muted-foreground hover:text-foreground",
                )}
                href={href}
                onClick={(event) => handleTap(event, id)}
                onPointerDown={(event) => {
                  touchPress.current =
                    event.pointerType === "touch" ? id : null;
                }}
                rel={external ? "noreferrer" : undefined}
                target={external ? "_blank" : undefined}
              />
            }
          >
            <Icon aria-hidden="true" className="size-3.5" />
          </TooltipTrigger>
          <TooltipContent lang={external ? "en" : "tr"}>{label}</TooltipContent>
        </Tooltip>
      ))}
    </nav>
  );
}
