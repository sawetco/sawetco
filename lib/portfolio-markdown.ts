import type { TimelineEntry } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export function timelineMarkdown(
  entries: readonly TimelineEntry[],
  descriptionKey: "description" | "resumeDescription" = "description",
) {
  return entries.flatMap((entry) => [
    `### ${entry.organization}`,
    "",
    ...[entry, ...(entry.details ?? [])].flatMap((record) => [
      record.period ? `${record.role} · ${record.period}` : record.role,
      "",
      record[descriptionKey] ?? record.description,
      "",
      ...(record.links
        ? [
            ...record.links.map(({ label, href }) => `- [${label}](${href})`),
            "",
          ]
        : []),
    ]),
  ]);
}

export function markdownResponse(markdown: string, pagePath: string) {
  const canonical = new URL(pagePath, siteConfig.url).href;

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${canonical}>; rel="canonical", </llms.txt>; rel="describedby"`,
    },
  });
}
