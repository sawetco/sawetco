"use client";

import { startTransition, useEffect, useMemo, useRef, useState } from "react";
import {
  type ContributionDay,
  type ContributionLevel,
  contributionSnapshot,
  getContributionWindow,
  getDateInTimeZone,
  getMillisecondsUntilNextDateInTimeZone,
  isContributionSnapshot,
} from "@/lib/portfolio-data";

const turkishDateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("tr-TR", {
  month: "short",
  timeZone: "UTC",
});

function getMonthLabels(contributions: readonly ContributionDay[]) {
  const rawMonthLabels = contributions.flatMap((day, index) => {
    const previousMonth =
      index > 0 ? contributions[index - 1].date.slice(0, 7) : null;
    const currentMonth = day.date.slice(0, 7);

    if (previousMonth === currentMonth) {
      return [];
    }

    const label = monthFormatter
      .format(new Date(`${day.date}T00:00:00.000Z`))
      .replace(".", "");

    return [{ label, column: Math.floor(index / 7) + 1 }];
  });

  return rawMonthLabels.filter((month, index) => {
    const nextMonth = rawMonthLabels[index + 1];

    return !nextMonth || nextMonth.column - month.column >= 3;
  });
}

function contributionLabel(date: string, count: number) {
  const formattedDate = turkishDateFormatter.format(
    new Date(`${date}T00:00:00.000Z`),
  );

  return count === 0
    ? `${formattedDate}: katkı yok`
    : `${formattedDate}: ${count} katkı`;
}

const contributionLevelClassName =
  "rounded-[2px] border border-black/5 bg-[var(--contribution-0)] data-[level=1]:bg-[var(--contribution-1)] data-[level=2]:bg-[var(--contribution-2)] data-[level=3]:bg-[var(--contribution-3)] data-[level=4]:bg-[var(--contribution-4)]";

function LegendCell({ level }: { level: ContributionLevel }) {
  return (
    <span
      className={`${contributionLevelClassName} size-2.5 shrink-0`}
      data-level={level}
      aria-hidden="true"
    />
  );
}

export function ContributionCalendar() {
  // Sunucu ve ilk istemci render'ı aynı snapshot tarihini kullanır.
  // Hydration sonrasında İstanbul tarihine geçer ve yalnızca gün değişiminde yeniden senkronize olur.
  const [endDate, setEndDate] = useState(contributionSnapshot.endDate);
  const [currentSnapshot, setCurrentSnapshot] = useState(contributionSnapshot);
  const gridRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const tooltip = tooltipRef.current;
    if (!grid || !tooltip) return;

    let activeDay: HTMLElement | null = null;
    let touchPress = false;

    const findDay = (event: MouseEvent) =>
      event.target instanceof Element
        ? event.target.closest<HTMLElement>("[data-contribution-day]")
        : null;
    const show = (day: HTMLElement) => {
      if (activeDay === day) return;
      activeDay = day;
      const cell = day.getBoundingClientRect();
      const origin = grid.getBoundingClientRect();
      tooltip.textContent = day.getAttribute("aria-label");
      tooltip.style.setProperty(
        "--day-x",
        `${cell.left - origin.left + cell.width / 2}px`,
      );
      tooltip.style.top = `${cell.top - origin.top}px`;
      tooltip.dataset.open = "";
    };
    const hide = () => {
      activeDay = null;
      delete tooltip.dataset.open;
    };
    const showDayOnHover = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const day = findDay(event);
      if (day) show(day);
    };
    const hideOnLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hide();
    };
    const trackTouch = (event: PointerEvent) => {
      touchPress = event.pointerType === "touch";
    };
    const toggleDayOnTap = (event: MouseEvent) => {
      if (!touchPress) return;
      touchPress = false;
      const day = findDay(event);
      if (day && day !== activeDay) show(day);
      else hide();
    };
    const hideOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !grid.contains(event.target)) hide();
    };
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };

    grid.addEventListener("pointerover", showDayOnHover);
    grid.addEventListener("pointerleave", hideOnLeave);
    grid.addEventListener("pointerdown", trackTouch);
    grid.addEventListener("click", toggleDayOnTap);
    document.addEventListener("pointerdown", hideOutside, { passive: true });
    document.addEventListener("keydown", dismiss);
    return () => {
      grid.removeEventListener("pointerover", showDayOnHover);
      grid.removeEventListener("pointerleave", hideOnLeave);
      grid.removeEventListener("pointerdown", trackTouch);
      grid.removeEventListener("click", toggleDayOnTap);
      document.removeEventListener("pointerdown", hideOutside);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelLoad: (() => void) | undefined;
    const load = () =>
      fetch("/api/contributions", { signal: controller.signal })
        .then((response) => {
          if (!response.ok)
            throw new Error("Contribution snapshot unavailable");
          return response.json() as Promise<unknown>;
        })
        .then((latest) => {
          if (!controller.signal.aborted && isContributionSnapshot(latest)) {
            startTransition(() => {
              setCurrentSnapshot((previous) => {
                if (
                  Date.parse(latest.capturedAt) <
                  Date.parse(previous.capturedAt)
                )
                  return previous;

                const unchanged =
                  latest.capturedAt === previous.capturedAt &&
                  latest.endDate === previous.endDate &&
                  latest.days.length === previous.days.length &&
                  latest.days.every(
                    (day, index) =>
                      day.date === previous.days[index].date &&
                      day.count === previous.days[index].count &&
                      day.level === previous.days[index].level,
                  );
                return unchanged ? previous : latest;
              });
            });
          }
        })
        .catch(() => {
          // The bundled snapshot remains available when the upstream is unavailable.
        });
    function scheduleLoad() {
      if (typeof window.requestIdleCallback === "function") {
        const task = window.requestIdleCallback(load, { timeout: 2400 });
        cancelLoad = () => window.cancelIdleCallback(task);
      } else {
        const timer = window.setTimeout(load, 600);
        cancelLoad = () => window.clearTimeout(timer);
      }
    }

    if (document.readyState === "complete") scheduleLoad();
    else window.addEventListener("load", scheduleLoad, { once: true });

    return () => {
      window.removeEventListener("load", scheduleLoad);
      cancelLoad?.();
      controller.abort();
    };
  }, []);

  useEffect(() => {
    let timeoutId: number | undefined;

    const syncAndSchedule = () => {
      const currentDate = getDateInTimeZone();

      startTransition(() => {
        setEndDate((previousDate) => {
          if (currentDate > previousDate) return currentDate;
          return previousDate;
        });
      });

      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }

      timeoutId = window.setTimeout(
        syncAndSchedule,
        getMillisecondsUntilNextDateInTimeZone(),
      );
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncAndSchedule();
      }
    };

    syncAndSchedule();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const { days: contributions, total } = useMemo(
    () => getContributionWindow(endDate, currentSnapshot),
    [endDate, currentSnapshot],
  );
  const monthLabels = useMemo(
    () => getMonthLabels(contributions),
    [contributions],
  );

  return (
    <figure
      className="w-full min-w-0 select-none"
      aria-label={`${contributionSnapshot.account} GitHub katkıları, son 365 gün`}
    >
      <div
        className="grid h-5 grid-cols-[repeat(53,minmax(0,1fr))] gap-x-0.5 text-xs text-muted-foreground sm:gap-x-[3px]"
        aria-hidden="true"
      >
        {monthLabels.map(({ label, column }, index) => (
          <span
            className={`${index % 2 === 0 ? "" : "hidden min-[360px]:block"} whitespace-nowrap`}
            key={`${label}-${column}`}
            style={{ gridColumn: column }}
          >
            {label}
          </span>
        ))}
      </div>
      <div
        className="relative grid w-full grid-flow-col grid-cols-[repeat(53,minmax(0,1fr))] grid-rows-7 gap-0.5 sm:gap-[3px]"
        ref={gridRef}
      >
        {contributions.map((day) => (
          <span
            aria-label={contributionLabel(day.date, day.count)}
            className={`${contributionLevelClassName} block aspect-square w-full`}
            data-contribution-day=""
            data-level={day.level}
            key={day.date}
            role="img"
          />
        ))}
        <span
          aria-hidden="true"
          className="contribution-tooltip"
          ref={tooltipRef}
        />
      </div>

      <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>
          <strong className="font-medium text-foreground">{total}</strong> katkı
        </div>
        <div
          className="flex items-center gap-1 whitespace-nowrap"
          role="img"
          aria-label="Katkı yoğunluğu, azdan çoğa"
        >
          <span>Az</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <LegendCell key={level} level={level} />
          ))}
          <span>Çok</span>
        </div>
      </figcaption>
    </figure>
  );
}
