"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const sectionLinks = [
  { id: "baslangic", label: "Başlangıç" },
  { id: "projeler", label: "Projeler" },
  { id: "deneyim", label: "Deneyim" },
  { id: "egitim", label: "Eğitim" },
  { id: "sertifikalar", label: "Sertifikalar" },
  { id: "iletisim", label: "İletişim" },
] as const;

type SectionId = (typeof sectionLinks)[number]["id"];

function dotTransform(x: number, y: number, scaleX = 1, scaleY = 1) {
  return `translate3d(${x}px, ${y}px, 0) scale(${scaleX}, ${scaleY})`;
}

function animateDot(
  dot: HTMLElement,
  start: DOMMatrixReadOnly,
  x: number,
  y: number,
) {
  const dx = x - start.m41;
  const dy = y - start.m42;
  const distance = Math.hypot(dx, dy);
  if (distance < 0.5) return undefined;

  const lift = Math.min(54, 6 + Math.abs(dy) * 0.22);
  const flight = Math.min(580, 210 + distance * 2);
  const duration = flight + 105;
  const frames = Array.from({ length: 13 }, (_, index) => {
    const time = index / 12;
    const arc = 4 * time * (1 - time);
    const alignment = time * time * (3 - 2 * time);
    return {
      offset: (time * flight) / duration,
      transform: dotTransform(
        start.m41 + dx * alignment,
        start.m42 + dy * time - lift * arc,
        index === 0 ? start.a : 1,
        index === 0 ? start.d : 1,
      ),
    };
  });

  frames.push(
    {
      offset: (flight + 25) / duration,
      transform: dotTransform(x, y + 0.5, 1.25, 0.78),
    },
    {
      offset: (flight + 62) / duration,
      transform: dotTransform(x, y - 2),
    },
    { offset: 1, transform: dotTransform(x, y) },
  );

  return dot.animate(frames, duration);
}

function scrollActivationLine(contact: HTMLElement | null) {
  const height = window.innerHeight;
  const baseLine = Math.min(height * 0.32, 260);
  const maxScroll = document.documentElement.scrollHeight - height;
  if (!contact || maxScroll <= 0) return baseLine;

  const remaining = Math.max(0, maxScroll - window.scrollY);
  const approach = Math.min(height * 0.85, maxScroll);
  const progress = Math.max(0, 1 - remaining / approach);
  const contactAtEnd = contact.getBoundingClientRect().top - remaining;
  const endLine = Math.min(height - 24, contactAtEnd + 48);

  return baseLine + Math.max(0, endLine - baseLine) * progress;
}

export function SectionNavigation() {
  const navigation = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const flight = useRef<Animation>(undefined);
  const [activeId, setActiveId] = useState<SectionId>(sectionLinks[0].id);

  const positionDot = useCallback((selector: string, animate: boolean) => {
    const nav = navigation.current;
    const marker = dot.current;
    const label = nav?.querySelector(`${selector} .section-navigation-label`);
    if (!nav || !marker || !label?.getClientRects().length) return;

    const item = label.getBoundingClientRect();
    const origin = nav.getBoundingClientRect();
    const x = item.right - origin.left + 8;
    const y = item.top - origin.top + (item.height - marker.offsetHeight) / 2;
    const shouldAnimate =
      animate &&
      marker.style.transform &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = shouldAnimate
      ? new DOMMatrixReadOnly(getComputedStyle(marker).transform)
      : null;

    flight.current?.cancel();
    marker.style.transform = dotTransform(x, y);
    marker.style.visibility = "visible";
    flight.current = start ? animateDot(marker, start, x, y) : undefined;
  }, []);

  useLayoutEffect(() => {
    positionDot(`[data-scroll-target="${activeId}"]`, true);
  }, [activeId, positionDot]);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let mounted = true;
    const reposition = () => positionDot('[aria-current="location"]', false);
    window.addEventListener("resize", reposition);
    motion.addEventListener("change", reposition);
    void document.fonts.ready.then(() => {
      if (mounted && flight.current?.playState !== "running") reposition();
    });
    return () => {
      mounted = false;
      window.removeEventListener("resize", reposition);
      motion.removeEventListener("change", reposition);
      flight.current?.cancel();
    };
  }, [positionDot]);

  useEffect(() => {
    const targets = sectionLinks.map(({ id }) => document.getElementById(id));
    const contact = targets.at(-1) ?? null;
    let frame = 0;
    let idleTimer = 0;
    let sectionTimer = 0;
    let anchorScrolling = false;
    let currentId: SectionId = sectionLinks[0].id;
    let pendingId: SectionId | undefined;

    function select(id: SectionId) {
      window.clearTimeout(sectionTimer);
      pendingId = undefined;
      currentId = id;
      setActiveId(id);
    }

    function releaseAfterScroll() {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        anchorScrolling = false;
      }, 180);
    }

    function choose(id: SectionId) {
      anchorScrolling = true;
      select(id);
      releaseAfterScroll();
    }

    function queueSection(id: SectionId) {
      if (id === pendingId) return;
      window.clearTimeout(sectionTimer);
      pendingId = undefined;
      if (id === currentId) return;

      pendingId = id;
      sectionTimer = window.setTimeout(() => select(id), 95);
    }

    function update() {
      frame = 0;
      if (anchorScrolling) {
        releaseAfterScroll();
        return;
      }

      const line = scrollActivationLine(contact);
      const index =
        window.scrollY <= 1
          ? 0
          : targets.findLastIndex(
              (target) => target && target.getBoundingClientRect().top <= line,
            );
      queueSection(sectionLinks[Math.max(0, index)].id);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function handleHash() {
      const section = sectionLinks.find(
        ({ id }) => id === window.location.hash.slice(1),
      );
      if (section) choose(section.id);
    }

    function scrollToSection(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;

      const link = event.target.closest<HTMLAnchorElement>(
        "a[data-scroll-target]",
      );
      const index = sectionLinks.findIndex(
        ({ id }) => id === link?.dataset.scrollTarget,
      );
      const target = targets[index];
      if (!target) return;

      event.preventDefault();
      const { id } = sectionLinks[index];
      choose(id);
      if (event.detail === 0) {
        const focusTarget =
          id === "baslangic" ? document.getElementById("icerik") : target;
        focusTarget?.focus({ preventScroll: true });
      }
      target.scrollIntoView({ block: "start" });
      if (window.location.hash) {
        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname + window.location.search,
        );
      }
    }

    function releaseForUserScroll() {
      anchorScrolling = false;
      window.clearTimeout(idleTimer);
      scheduleUpdate();
    }

    function releaseForScrollKey(event: KeyboardEvent) {
      if (
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(
          event.key,
        )
      )
        releaseForUserScroll();
    }

    update();
    handleHash();
    document.addEventListener("click", scrollToSection);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("keydown", releaseForScrollKey);
    window.addEventListener("wheel", releaseForUserScroll, { passive: true });
    window.addEventListener("touchstart", releaseForUserScroll, {
      passive: true,
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      window.clearTimeout(sectionTimer);
      document.removeEventListener("click", scrollToSection);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("keydown", releaseForScrollKey);
      window.removeEventListener("wheel", releaseForUserScroll);
      window.removeEventListener("touchstart", releaseForUserScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Sayfa bölümleri"
      className="section-navigation"
      data-enter="navigation"
      ref={navigation}
    >
      <ul>
        {sectionLinks.map(({ id, label }) => (
          <li key={id}>
            <a
              aria-current={activeId === id ? "location" : undefined}
              data-scroll-target={id}
              href={`#${id}`}
            >
              <span className="section-navigation-label">{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="section-navigation-dot" ref={dot} />
    </nav>
  );
}
