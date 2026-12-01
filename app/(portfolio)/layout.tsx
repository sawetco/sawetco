import type { ReactNode } from "react";
import { CertificateSection } from "@/components/certificate-section";
import { ContactCopy } from "@/components/contact-copy";
import { ContributionCalendar } from "@/components/contribution-calendar";
import { FooterField } from "@/components/footer-field";
import { IntroDescription } from "@/components/intro-description";
import { PortfolioEntrances } from "@/components/portfolio-entrances";
import { ProjectGallery } from "@/components/project-gallery";
import { SectionNavigation } from "@/components/section-navigation";
import { SiteHeader } from "@/components/site-header";
import { TimelineSection } from "@/components/timeline-section";
import { education, experience, projects } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio-page">
      {children}
      <div aria-hidden="true" className="portfolio-glow" data-enter="opening" />
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-[max(0.75rem,env(safe-area-inset-top))] focus:left-[max(0.75rem,env(safe-area-inset-left))] focus:z-[60] focus:rounded-md focus:bg-background focus:px-4 focus:py-3"
        href="#icerik"
      >
        İçeriğe atla
      </a>

      <SiteHeader />
      <PortfolioEntrances />

      <main
        className="portfolio-width portfolio-main"
        id="icerik"
        tabIndex={-1}
      >
        <section aria-labelledby="giris-basligi">
          <h1
            className="section-title"
            data-enter="opening"
            data-enter-direction="up"
            id="giris-basligi"
          >
            {siteConfig.role}
          </h1>
          <IntroDescription />
          <div className="mt-7" data-enter="github">
            <ContributionCalendar />
          </div>
        </section>

        <ProjectGallery projects={projects} />

        <TimelineSection
          entries={experience}
          id="deneyim"
          stage="experience"
          title="Deneyim"
        />

        <TimelineSection
          entries={education}
          id="egitim"
          stage="education"
          title="Eğitim"
        />

        <CertificateSection />

        <section
          aria-labelledby="iletisim-basligi"
          className="contact-section"
          data-enter="contact"
          data-enter-on-view=""
          id="iletisim"
          tabIndex={-1}
        >
          <h2 className="section-title" id="iletisim-basligi">
            Birlikte çalışalım
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {siteConfig.contactDescription}
          </p>
          <ContactCopy email={siteConfig.email} />
        </section>
      </main>

      <SectionNavigation />
      <footer
        className="portfolio-footer"
        data-enter="footer"
        data-enter-on-view=""
      >
        <FooterField />
      </footer>
      <div aria-hidden="true" className="viewport-edges">
        <div className="viewport-edge viewport-edge-top" />
        <div className="viewport-edge viewport-edge-bottom" />
      </div>
    </div>
  );
}
