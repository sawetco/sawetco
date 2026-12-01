import { certificates } from "@/lib/certificates";
import { education, experience, projects } from "@/lib/portfolio";
import { markdownResponse, timelineMarkdown } from "@/lib/portfolio-markdown";
import { siteConfig } from "@/lib/site";

const markdown = [
  `# ${siteConfig.title}`,
  "",
  siteConfig.intro,
  "",
  ...siteConfig.introContinuation.flatMap((paragraph) => [paragraph, ""]),
  `${siteConfig.person} · ${siteConfig.role}`,
  "",
  `- [Web sitesi](${siteConfig.url}/)`,
  `- [GitHub profili ve katkıları](${siteConfig.github})`,
  `- [Özgeçmiş](${siteConfig.url}${siteConfig.resumePath}) · [Markdown](${siteConfig.url}${siteConfig.resumeMarkdownPath}) · [PDF](${siteConfig.url}${siteConfig.resumePdfPath})`,
  "",
  "## Projeler",
  "",
  ...projects.flatMap(({ name, href, category, year, detail }) => [
    `### [${name}](${href})`,
    "",
    [category, year].filter(Boolean).join(" · "),
    "",
    ...detail.flatMap((paragraph) => [paragraph, ""]),
  ]),
  "## Deneyim",
  "",
  ...timelineMarkdown(experience),
  "## Eğitim",
  "",
  ...timelineMarkdown(education),
  "## Sertifikalar",
  "",
  ...certificates.map(
    ({ title, issuer, href }) => `- [${title}](${href}) · ${issuer.name}`,
  ),
  "",
  "## Birlikte çalışalım",
  "",
  siteConfig.contactDescription,
  "",
  `- [${siteConfig.email}](mailto:${siteConfig.email})`,
  `- [LinkedIn](${siteConfig.linkedin})`,
  `- [Görüşme planla](${siteConfig.calUrl})`,
  "",
].join("\n");

export function GET() {
  return markdownResponse(markdown, "/");
}
