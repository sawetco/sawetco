import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { certificates } from "@/lib/certificates";

export function CertificateSection() {
  return (
    <section
      aria-labelledby="sertifikalar-basligi"
      data-enter="certificates"
      data-enter-on-view=""
      id="sertifikalar"
      tabIndex={-1}
    >
      <h2 className="section-title mb-3" id="sertifikalar-basligi">
        Sertifikalar
      </h2>
      <ul className="certificate-grid">
        {certificates.map(({ title, issuer, href }) => (
          <li key={title}>
            <a
              className="certificate-item"
              href={href}
              rel="noreferrer"
              target="_blank"
            >
              <Image
                alt=""
                className="certificate-logo"
                height={28}
                src={issuer.logo}
                unoptimized
                width={28}
              />
              <span className="certificate-details">
                <span className="certificate-issuer">{issuer.name}</span>
                <span className="certificate-title">
                  {title}
                  {"\u2060"}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="certificate-arrow size-3"
                  />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
