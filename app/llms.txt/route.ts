import { siteConfig } from "@/lib/site";

export function GET() {
  const guide = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Portfolyo",
    "",
    "Projeler, deneyim, eğitim, sertifikalar ve iletişim bilgileri.",
    "",
    `- [Portfolyo (Markdown)](${siteConfig.url}${siteConfig.markdownPath})`,
    "",
    "## Özgeçmiş",
    "",
    "İş deneyimi, eğitim, diller ve kullanılan teknolojiler.",
    "",
    `- [Özgeçmiş (Markdown)](${siteConfig.url}${siteConfig.resumeMarkdownPath})`,
    `- [Özgeçmiş (HTML)](${siteConfig.url}${siteConfig.resumePath})`,
    `- [Özgeçmiş (PDF)](${siteConfig.url}${siteConfig.resumePdfPath})`,
    "",
  ].join("\n");

  return new Response(guide, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
