"use client";

import { ArrowUpRight, Medal } from "lucide-react";
import {
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { TimelineEntry } from "@/lib/portfolio";

export function TimelineSection({
  id,
  title,
  stage,
  entries,
}: {
  id: string;
  title: string;
  stage: "experience" | "education";
  entries: readonly TimelineEntry[];
}) {
  const [pointedId, setPointedId] = useState<string>();
  const [selectedId, setSelectedId] = useState<string>();
  const hoverCandidate = useRef<string | undefined>(undefined);
  const hoverTimer = useRef(0);
  const triggerPointerType = useRef("");
  const openId = pointedId ?? selectedId;
  const headingId = `${id}-basligi`;

  const cancelHover = useCallback(() => {
    window.clearTimeout(hoverTimer.current);
    hoverCandidate.current = undefined;
  }, []);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      cancelHover();
      setPointedId(undefined);
      setSelectedId(undefined);
    }

    window.addEventListener("keydown", dismiss);
    return () => {
      cancelHover();
      window.removeEventListener("keydown", dismiss);
    };
  }, [cancelHover]);

  function previewOnHover(event: PointerEvent<HTMLButtonElement>, id: string) {
    if (event.pointerType !== "mouse" || hoverCandidate.current === id) return;
    cancelHover();
    hoverCandidate.current = id;
    if (pointedId === id) return;

    const trigger = event.currentTarget;
    hoverTimer.current = window.setTimeout(() => {
      if (trigger.matches(":hover")) {
        setSelectedId(undefined);
        setPointedId(id);
      }
    }, 85);
  }

  return (
    <section
      aria-labelledby={headingId}
      data-enter={stage}
      data-enter-on-view=""
      id={id}
      tabIndex={-1}
    >
      <h2 className="section-title mb-3" id={headingId}>
        {title}
      </h2>

      <Accordion
        className="timeline-list"
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse") return;
          cancelHover();
          setPointedId(undefined);
        }}
        onValueChange={(values: string[]) => {
          cancelHover();
          setSelectedId(values[0]);
          setPointedId(undefined);
        }}
        value={openId ? [openId] : []}
      >
        {entries.map(
          ({
            id,
            organization,
            role,
            period,
            description,
            logo,
            logoScale,
            initials,
            details,
          }) => (
            <AccordionItem className="timeline-item" key={id} value={id}>
              <AccordionTrigger
                className="timeline-trigger items-start py-3 hover:no-underline [&>[data-slot=accordion-trigger-icon]]:hidden"
                onClick={(event) => {
                  if (
                    event.detail > 0 &&
                    triggerPointerType.current === "mouse"
                  ) {
                    event.preventBaseUIHandler();
                  }
                }}
                onPointerDown={(event) => {
                  triggerPointerType.current = event.pointerType;
                }}
                onPointerLeave={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    hoverCandidate.current === id
                  )
                    cancelHover();
                }}
                onPointerMove={(event) => previewOnHover(event, id)}
              >
                <span className="timeline-row">
                  <Avatar
                    aria-hidden="true"
                    className="timeline-logo size-7 overflow-hidden after:border-transparent"
                  >
                    {logo ? (
                      <AvatarImage
                        alt=""
                        className="object-contain"
                        src={logo}
                        style={{ scale: logoScale }}
                      />
                    ) : null}
                    <AvatarFallback className="bg-transparent text-[10px] font-semibold text-black">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span>
                    <span
                      className="block text-sm leading-snug font-medium text-foreground"
                      lang={id === "roipublic" ? "en" : undefined}
                    >
                      {organization}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug font-normal text-muted-foreground">
                      {role}
                    </span>
                  </span>
                  <span className="timeline-period font-mono text-[11px] font-normal text-muted-foreground">
                    {period}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="timeline-description text-[13px] leading-relaxed text-muted-foreground">
                <div className="timeline-copy">
                  {description.split("\n\n").map((paragraph) => (
                    <p className="timeline-summary" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                  {details?.map((detail) => (
                    <div className="timeline-detail" key={detail.role}>
                      {detail.kind === "award" ? (
                        <span
                          aria-hidden="true"
                          className="timeline-award-medal"
                        >
                          <Medal size={13} />
                        </span>
                      ) : null}
                      <div className="timeline-detail-heading">
                        <strong>
                          {detail.role.startsWith("IT ") ? (
                            <>
                              <span lang="en">IT</span>
                              {detail.role.slice(2)}
                            </>
                          ) : (
                            detail.role
                          )}
                        </strong>
                        {detail.period ? (
                          <span className="timeline-period font-mono text-[11px]">
                            {detail.period}
                          </span>
                        ) : null}
                      </div>
                      <p className="timeline-summary">{detail.description}</p>
                      {detail.links?.length ? (
                        <ul className="timeline-detail-links">
                          {detail.links.map(({ label, href }) => (
                            <li key={href}>
                              <a href={href} rel="noreferrer" target="_blank">
                                {label}
                                <ArrowUpRight aria-hidden="true" size={12} />
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ),
        )}
      </Accordion>
    </section>
  );
}
