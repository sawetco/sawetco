"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import profilePhoto from "@/public/images/samet.webp";

export function SiteWordmark() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCompact(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <a
      aria-label={`${siteConfig.name}, sayfa başı`}
      className="site-wordmark rounded-sm"
      data-compact={compact || undefined}
      data-enter="opening"
      data-scroll-target="baslangic"
      data-wordmark=""
      href="#baslangic"
    >
      <Image
        alt=""
        className="site-wordmark-photo"
        fetchPriority="low"
        height={36}
        loading="eager"
        sizes="36px"
        src={profilePhoto}
        width={36}
      />
      <span aria-hidden="true" className="site-wordmark-window">
        <span className="site-wordmark-text">{siteConfig.name}</span>
      </span>
    </a>
  );
}
