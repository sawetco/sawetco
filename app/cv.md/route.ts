import {
  education,
  experience,
  resumeLanguages,
  resumeProfile,
  resumeTechnologies,
} from "@/lib/portfolio";
import { markdownResponse, timelineMarkdown } from "@/lib/portfolio-markdown";
import { siteConfig } from "@/lib/site";

const markdown = [
  `# ${siteConfig.resumeTitle}`,
  "",
  siteConfig.role,
  "",
  resumeProfile,
  "",
  `- [Web sitesi](${siteConfig.url}/)`,
  `- [Özgeçmiş PDF’si](${siteConfig.url}${siteConfig.resumePdfPath})`,
  `- [${siteConfig.email}](mailto:${siteConfig.email})`,
  `- [GitHub](${siteConfig.github})`,
  `- [LinkedIn](${siteConfig.linkedin})`,
  "",
  "## Deneyim",
  "",
  ...timelineMarkdown(experience, "resumeDescription"),
  "## Eğitim",
  "",
  ...timelineMarkdown(education, "resumeDescription"),
  "## Diller",
  "",
  resumeLanguages,
  "",
  "## Teknolojiler",
  "",
  resumeTechnologies,
  "",
].join("\n");

export function GET() {
  return markdownResponse(markdown, siteConfig.resumePath);
}
