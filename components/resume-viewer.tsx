"use client";

import { X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";
import { ResumePanel } from "@/components/resume-panel";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ResumeViewer({ children }: { children: ReactNode }) {
  const title = useRef<HTMLHeadingElement>(null);
  const openedFromPortfolio = useRef(false);
  const router = useRouter();
  const open = usePathname() === siteConfig.resumePath;

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.resumeOpen = "";
    return () => {
      delete root.dataset.resumeOpen;
    };
  }, [open]);

  function changeOpen(nextOpen: boolean) {
    if (nextOpen) {
      openedFromPortfolio.current = true;
      router.push(siteConfig.resumePath, { scroll: false });
    } else if (openedFromPortfolio.current) {
      router.back();
    } else {
      router.replace("/", { scroll: false });
    }
  }

  return (
    <Dialog onOpenChange={changeOpen} open={open}>
      <DialogTrigger
        nativeButton={false}
        onClick={(event) => {
          if (
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
          ) {
            event.preventBaseUIHandler();
            return;
          }
          event.preventDefault();
        }}
        render={
          <a
            className={cn(
              buttonVariants({ size: "sm", variant: "link" }),
              "resume-trigger h-8 px-1.5 text-xs text-muted-foreground hover:text-foreground",
            )}
            href={siteConfig.resumePath}
            onFocus={() => router.prefetch(siteConfig.resumePath)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse")
                router.prefetch(siteConfig.resumePath);
            }}
          />
        }
      >
        Özgeçmiş
      </DialogTrigger>
      <DialogContent
        className="resume-overlay"
        initialFocus={title}
        layout="fullscreen"
        showCloseButton={false}
      >
        <DialogDescription className="sr-only">
          Belgeyi görüntüleyin veya PDF olarak indirin.
        </DialogDescription>
        <ResumePanel
          close={
            <DialogClose
              render={
                <Button
                  aria-label="Özgeçmişi kapat"
                  className="size-10 text-muted-foreground hover:text-foreground"
                  size="icon"
                  variant="link"
                />
              }
            >
              <X aria-hidden="true" />
            </DialogClose>
          }
          title={
            <DialogTitle className="section-title" ref={title} tabIndex={-1}>
              Özgeçmiş
            </DialogTitle>
          }
        >
          {children}
        </ResumePanel>
      </DialogContent>
    </Dialog>
  );
}
