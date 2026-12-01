import { connection } from "next/server";
import { getContributionData } from "@/lib/contribution-source";
import { calculateStats, renderStatsSvg } from "@/lib/contribution-stats.mjs";

export async function GET() {
  await connection();
  const { snapshot, headers } = await getContributionData();
  return new Response(renderStatsSvg(calculateStats(snapshot)), {
    headers: { ...headers, "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
