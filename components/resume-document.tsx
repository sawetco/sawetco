import { ArrowUpRight } from "lucide-react";
import {
  education,
  experience,
  resumeLanguages,
  resumeProfile,
  resumeTechnologies,
  type TimelineDetail,
  type TimelineEntry,
} from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

function ResumeRole({
  record,
  className,
}: {
  record: TimelineDetail;
  className?: string;
}) {
  return (
    <div className={className}>
      <strong>{record.role}</strong>
      <p>{record.resumeDescription ?? record.description}</p>
      {record.links?.length ? (
        <ul className="resume-detail-links">
          {record.links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} rel="noreferrer" target="_blank">
                {label}
                <ArrowUpRight aria-hidden="true" size={11} />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function ResumeEntries({ entries }: { entries: readonly TimelineEntry[] }) {
  return (
    <ul className="resume-entries">
      {entries.map((entry) => (
        <li className="resume-entry" key={entry.id}>
          <div>
            <strong>{entry.organization}</strong>
            <p className="resume-period">{entry.period}</p>
          </div>
          <ResumeRole record={entry} />
          {entry.details?.map((detail) => (
            <div className="resume-detail" key={detail.role}>
              {detail.period ? (
                <p className="resume-period">{detail.period}</p>
              ) : null}
              <ResumeRole className="resume-detail-record" record={detail} />
            </div>
          ))}
        </li>
      ))}
    </ul>
  );
}

export function ResumeDocument({ embedded = false }: { embedded?: boolean }) {
  const Name = embedded ? "h3" : "h1";
  const SectionTitle = embedded ? "h4" : "h2";

  return (
    <article aria-labelledby="resume-name" className="resume-paper">
      <header className="resume-identity">
        <div>
          <Name className="resume-name" id="resume-name">
            {siteConfig.person}
          </Name>
          <p className="resume-role">{siteConfig.role}</p>
        </div>
        <ul className="resume-contacts">
          <li>
            <a href={siteConfig.url}>sawet.co</a>
          </li>
          <li>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
          <li>
            <a href={siteConfig.github}>GitHub</a>
          </li>
          <li>
            <a href={siteConfig.linkedin}>LinkedIn</a>
          </li>
        </ul>
      </header>

      <section aria-labelledby="resume-profile" className="resume-section">
        <SectionTitle id="resume-profile">Hakkında</SectionTitle>
        <p className="resume-profile">{resumeProfile}</p>
      </section>

      <section aria-labelledby="resume-experience" className="resume-section">
        <SectionTitle id="resume-experience">Deneyim</SectionTitle>
        <ResumeEntries entries={experience} />
      </section>

      <section aria-labelledby="resume-education" className="resume-section">
        <SectionTitle id="resume-education">Eğitim</SectionTitle>
        <ResumeEntries entries={education} />
      </section>

      <div className="resume-capabilities">
        <section aria-labelledby="resume-languages" className="resume-section">
          <SectionTitle id="resume-languages">Diller</SectionTitle>
          <p>{resumeLanguages}</p>
        </section>
        <section
          aria-labelledby="resume-technologies"
          className="resume-section"
        >
          <SectionTitle id="resume-technologies">Teknolojiler</SectionTitle>
          <p className="resume-technologies">{resumeTechnologies}</p>
        </section>
      </div>
    </article>
  );
}
