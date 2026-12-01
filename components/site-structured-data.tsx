import { siteConfig } from "@/lib/site";

const websiteId = `${siteConfig.url}/#website`;
const person = {
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: siteConfig.person,
  alternateName: siteConfig.name,
  url: new URL("/", siteConfig.url).href,
  image: `${siteConfig.url}/images/samet.webp`,
  jobTitle: siteConfig.role,
  email: siteConfig.email,
  sameAs: [siteConfig.github, siteConfig.linkedin],
};

export function SiteStructuredData({ kind }: { kind: "website" | "profile" }) {
  const data =
    kind === "profile"
      ? {
          "@type": "ProfilePage",
          "@id": `${siteConfig.url}${siteConfig.resumePath}#profile`,
          url: `${siteConfig.url}${siteConfig.resumePath}`,
          name: siteConfig.resumeTitle,
          description: siteConfig.resumeDescription,
          inLanguage: "tr-TR",
          isPartOf: { "@id": websiteId },
          mainEntity: person,
        }
      : {
          "@graph": [
            {
              "@type": "WebSite",
              "@id": websiteId,
              name: siteConfig.name,
              url: new URL("/", siteConfig.url).href,
              description: siteConfig.description,
              inLanguage: "tr-TR",
              publisher: { "@id": person["@id"] },
            },
            person,
          ],
        };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD sabit site verilerinden üretilir ve HTML karakterleri kaçırılır.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
