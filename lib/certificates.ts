type Certificate = {
  title: string;
  issuer: { name: string; logo: string };
  href: string;
};

export const certificates: readonly Certificate[] = [
  {
    title: "Yapay Zeka ve Teknoloji Akademisi",
    issuer: {
      name: "Türkiye Girişimcilik Vakfı",
      logo: "/certificates/girisimcilik-vakfi.webp",
    },
    href: "https://drdogrulama.sanayi.gov.tr/tr/verify/70652028692456/",
  },
  {
    title: "Google Veri Bilimi",
    issuer: { name: "Coursera", logo: "/certificates/coursera.webp" },
    href: "https://www.coursera.org/account/accomplishments/badge/p264fZpCRjiuuH2aQrY4dA",
  },
];
