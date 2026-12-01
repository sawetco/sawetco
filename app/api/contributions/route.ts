import { connection } from "next/server";
import { getContributionData } from "@/lib/contribution-source";

export async function GET() {
  await connection();
  const { snapshot, headers } = await getContributionData();
  return Response.json(snapshot, { headers });
}
