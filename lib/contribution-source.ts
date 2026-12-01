import { cacheLife } from "next/cache";
import { parseContributionDays } from "@/lib/github-contribution-days.mjs";
import {
  addDays,
  CONTRIBUTION_WINDOW_DAYS,
  type ContributionSnapshot,
  contributionSnapshot,
  getDateInTimeZone,
  isContributionSnapshot,
} from "@/lib/portfolio-data";

async function loadGitHubSnapshot(): Promise<ContributionSnapshot> {
  "use cache: remote";
  cacheLife({ stale: 300, revalidate: 21_600, expire: 86_400 });

  const { account } = contributionSnapshot;
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(account)}/contributions`,
    {
      headers: {
        "Accept-Language": "en-US,en;q=0.9",
        "User-Agent": "sawetco-contributions",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!response.ok) throw new Error("GitHub contribution calendar unavailable");

  const now = new Date();
  const today = getDateInTimeZone(now);
  const days = parseContributionDays(await response.text())
    .filter((day) => day.date <= today)
    .slice(-CONTRIBUTION_WINDOW_DAYS);
  const snapshot = {
    account,
    startDate: days[0]?.date ?? "",
    endDate: days.at(-1)?.date ?? "",
    capturedAt: now.toISOString(),
    total: days.reduce((total, day) => total + day.count, 0),
    days,
  };
  if (
    !isContributionSnapshot(snapshot) ||
    snapshot.endDate < addDays(today, -1) ||
    snapshot.endDate < contributionSnapshot.endDate
  ) {
    throw new Error("Incomplete GitHub contribution calendar");
  }
  return snapshot;
}

export async function getContributionData() {
  try {
    return {
      snapshot: await loadGitHubSnapshot(),
      headers: {
        "Cache-Control":
          "public, max-age=300, s-maxage=3600, stale-while-revalidate=3600",
        "X-Contributions-Source": "github",
      },
    };
  } catch {
    return {
      snapshot: contributionSnapshot,
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=60",
        "X-Contributions-Source": "bundled",
      },
    };
  }
}
