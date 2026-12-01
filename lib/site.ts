export const siteConfig = {
  name: "sawet",
  person: "Samet Dönmez",
  role: "Full Stack Developer",
  title: "sawet - full stack developer",
  description:
    "ben samet dönmez. 2018’den bu yana web siteleri, uygulamalar ve e-ticaret sistemleri geliştiriyorum. burada projelerimi ve özgeçmişimi paylaşıyorum.",
  intro:
    "2018’den bu yana web geliştirme, e-ticaret sistemleri ve dijital altyapı yönetimi alanlarında çalışıyorum. Analiz aşamasından yayına kadar uçtan uca proje süreçlerinde yer alıyor; performanslı, ölçeklenebilir ve sürdürülebilir web çözümleri geliştiriyorum.",
  introContinuation: [
    "Modern web projelerinde kullanıcı deneyimi, hız optimizasyonu, SEO uyumu, güvenlik ve yönetilebilir mimari üzerine odaklanıyorum. Son dönemde çalışmalarımı ağırlıklı olarak Next.js tabanlı projeler ve modern frontend geliştirme süreçleri üzerine yoğunlaştırıyorum.",
    "WordPress, e-ticaret altyapıları, özel web projeleri ve teknik operasyon süreçlerinde edindiğim deneyimi; sade, hızlı ve iş hedeflerine doğrudan katkı sağlayan dijital ürünler geliştirmek için kullanıyorum.",
  ],
  contactDescription: "Aklınızdaki projeyi gerçeğe dönüştürelim.",
  url: "https://sawet.co",
  markdownPath: "/index.md",
  resumePath: "/cv",
  resumeMarkdownPath: "/cv.md",
  resumePdfPath: "/ozgecmis.pdf",
  resumeFilename: "Samet-Donmez-Ozgecmis.pdf",
  resumeTitle: "sawet - cv",
  resumeDescription:
    "Samet Dönmez’in full stack developer olarak iş deneyimi, eğitimi ve kullandığı teknolojiler.",
  email: "ben@sawet.co",
  github: "https://github.com/sawetco",
  linkedin: "https://www.linkedin.com/in/sawet",
  project: "https://calculatr.app",
  calUrl: "https://cal.com/sawet",
} as const;

export const sharingImage = {
  url: "/opengraph-image",
  alt: siteConfig.name,
  width: 1200,
  height: 630,
} as const;

export const indexingRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
} as const;
