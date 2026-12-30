import type { StaticImageData } from "next/image";
import { siteConfig } from "@/lib/site";
import analizGradeImage from "@/public/projects/analiz-satis/02-ilkokul-birinci-sinif.webp";
import analizBookImage from "@/public/projects/analiz-satis/03-yirmi-gunde-hizli-okuma.webp";
import analizBookPreviewImage from "@/public/projects/analiz-satis/04-kitap-onizleme.webp";
import analizImage from "@/public/projects/analiz-satis.webp";
import calculatrCreditImage from "@/public/projects/calculatr/02-kredi.webp";
import calculatrLateFeeImage from "@/public/projects/calculatr/03-kredi-karti-gecikme-faizi.webp";
import calculatrImage from "@/public/projects/calculatr.webp";
import embasCatalogImage from "@/public/projects/embas/02-gaz-algilama-sistemleri.webp";
import embasDetectorImage from "@/public/projects/embas/03-gd2g-gaz-dedektoru.webp";
import embasPartnershipImage from "@/public/projects/embas/04-igd-is-birligi.webp";
import embasImage from "@/public/projects/embas.webp";
import esmeWeatherImage from "@/public/projects/esme/02-hava-durumu.webp";
import esmePharmacyImage from "@/public/projects/esme/03-nobetci-eczaneler.webp";
import esmeTravelImage from "@/public/projects/esme/04-seyahat-ve-otobus-saatleri.webp";
import esmeTenderListImage from "@/public/projects/esme/05-ihaleler.webp";
import esmeFireDepartmentTenderImage from "@/public/projects/esme/06-itfaiye-malzeme-alimi.webp";
import esmeAnnouncementListImage from "@/public/projects/esme/07-duyurular.webp";
import esmeAnniversaryImage from "@/public/projects/esme/08-cumhuriyetin-103-yili.webp";
import esmeContactImage from "@/public/projects/esme/09-iletisim.webp";
import esmeImage from "@/public/projects/esme.webp";
import gtaOfficeImage from "@/public/projects/gtaonline/02-ceo-ve-ofis.webp";
import gtaNewsImage from "@/public/projects/gtaonline/03-haberler.webp";
import gtaWeeklyEventImage from "@/public/projects/gtaonline/04-kortz-center-haberi.webp";
import gtaImage from "@/public/projects/gtaonline.webp";
import melodyImage from "@/public/projects/melody-design.webp";
import minikMucitlerPreviewImage from "@/public/projects/minik-mucitler/02-l-sesi-pdf-onizleme.webp";
import minikMucitlerImage from "@/public/projects/minik-mucitler.webp";
import paperToQuizImage from "@/public/projects/paper-to-quiz.webp";
import rdrRolesImage from "@/public/projects/rdronline/02-uzmanlik-rolleri.webp";
import rdrNewsImage from "@/public/projects/rdronline/03-haberler.webp";
import rdrTraderEventImage from "@/public/projects/rdronline/04-trader-bonuslari-haberi.webp";
import rdrImage from "@/public/projects/rdronline.webp";
import teacherMEnglishImage from "@/public/projects/teacherm/02-ingilizce-ana-sayfa.webp";
import teacherMImage from "@/public/projects/teacherm.webp";
import usakNewsArticleImage from "@/public/projects/usak-news/02-haber-detayi.webp";
import usakNewsAgendaImage from "@/public/projects/usak-news/03-gundem.webp";
import usakNewsMobileImage from "@/public/projects/usak-news/04-mobil-akis.webp";
import usakNewsMobileArticleImage from "@/public/projects/usak-news/05-mobil-haber-detayi.webp";
import usakNewsImage from "@/public/projects/usak-news.webp";

export type ProjectMedia = { src: StaticImageData; alt: string };

export type PortfolioProject = {
  id: string;
  name: string;
  domain: string;
  href: string;
  category: string;
  year?: string;
  detail: readonly [summary: string, ...paragraphs: string[]];
  images: readonly [ProjectMedia, ...ProjectMedia[]];
};

export const projects: readonly PortfolioProject[] = [
  {
    id: "esme",
    name: "Eşme Belediye Başkanlığı",
    domain: "esme.bel.tr",
    href: "https://esme.bel.tr",
    category: "Kamu",
    year: "2025",
    detail: [
      "Eşme’nin resmi belediye sitesi ve vatandaş hizmetleri portalı.",
      "Bir başvuruyu nereden yapacağını ve sonucunu nasıl takip edeceğini bulmak kolay olsun istedim. Başvuru rehberini, Çözüm Masası’nı ve talep takibini bir araya getirdim. Nöbetçi eczane, hava durumu ve otobüs saatleri için de ayrı sayfalar hazırladım.",
      "Portalı Next.js ile geliştirdim. Haberleri, duyuruları ve ihaleleri belediye ekibinin kendi panelinden güncelleyebileceği bir içerik yönetim sistemine bağladım.",
    ],
    images: [
      {
        src: esmeImage,
        alt: "Eşme Belediyesinin resmî web sitesinin ana sayfası",
      },
      { src: esmeWeatherImage, alt: "Eşme Belediyesi hava durumu sayfası" },
      { src: esmePharmacyImage, alt: "Eşme nöbetçi eczaneler sayfası" },
      { src: esmeTravelImage, alt: "Eşme seyahat ve otobüs saatleri" },
      { src: esmeTenderListImage, alt: "Eşme Belediyesi ihale ilanları" },
      {
        src: esmeFireDepartmentTenderImage,
        alt: "Eşme Belediyesi itfaiye malzeme alımı ihale ilanı",
      },
      { src: esmeAnnouncementListImage, alt: "Eşme Belediyesi duyuru arşivi" },
      {
        src: esmeAnniversaryImage,
        alt: "Eşme Belediyesi Cumhuriyet Bayramı haberi",
      },
      { src: esmeContactImage, alt: "Eşme Belediyesi iletişim sayfası" },
    ],
  },
  {
    id: "calculatr",
    name: "calculatr.app",
    domain: "calculatr.app",
    href: siteConfig.project,
    category: "Uygulama",
    year: "2026",
    detail: [
      "14 kategoride 237 ücretsiz araç sunan bir hesaplama uygulaması.",
      "Kredi ve verginin yanında sınav, sağlık, seyahat ve günlük hayat için de araçlar geliştirdim. Aranan hesaplamayı hızlıca bulmaya ve sonucu hangi kuralların belirlediğini anlaşılır biçimde göstermeye odaklandım.",
      "Uygulamayı Next.js ile geliştirdim. Döviz, enflasyon ve namaz vakitleri gibi verileri kaynaklarından otomatik yenileyecek bir sistem kurdum. Yenileme başarısız olduğunda son geçerli veri korunuyor. Servislerin erişilebilirliğini ayrı bir durum sayfasından izliyorum.",
    ],
    images: [
      {
        src: calculatrImage,
        alt: "Calculatr hesaplama araçlarının ana sayfası",
      },
      { src: calculatrCreditImage, alt: "Calculatr kredi hesaplama araçları" },
      {
        src: calculatrLateFeeImage,
        alt: "Calculatr kredi kartı gecikme faizi hesaplayıcısı",
      },
    ],
  },
  {
    id: "rdr",
    name: "Red Dead Online Türkiye",
    domain: "rdronline.tr",
    href: "https://rdronline.tr",
    category: "Topluluk",
    year: "2026",
    detail: [
      "Red Dead Online oyuncuları için Türkçe rehber ve haber sitesi.",
      "Yeni oyuncuların nereden başlayacağını, oyuna devam edenlerin de hangi rolde nasıl ilerleyeceğini kolayca bulmasını istedim. Başlangıç içeriklerini, uzmanlık rolü rehberlerini ve dönemsel etkinlik haberlerini ayrı bölümlerde topladım.",
      "Next.js ile geliştirdiğim sitede Rockstar’ın duyurularını her gün kontrol eden bir otomasyon kurdum. Yeni ve değişen haberler yapay zeka desteğiyle Türkçeye çevriliyor ve kontrolleri geçtikten sonra arşive otomatik ekleniyor.",
    ],
    images: [
      {
        src: rdrImage,
        alt: "Red Dead Online Türkiye web sitesinin ana sayfası",
      },
      {
        src: rdrRolesImage,
        alt: "Red Dead Online Türkiye uzmanlık rolleri rehberi",
      },
      { src: rdrNewsImage, alt: "Red Dead Online Türkiye haber arşivi" },
      {
        src: rdrTraderEventImage,
        alt: "Red Dead Online Türkiye’de Trader bonusları haberi",
      },
    ],
  },
  {
    id: "gtaonline",
    name: "GTA Online Türkiye",
    domain: "gtaonline.tr",
    href: "https://gtaonline.tr",
    category: "Topluluk",
    year: "2026",
    detail: [
      "GTA Online oyuncuları için Türkçe rehber ve haber sitesi.",
      "İlk işletmeyi seçmek, bir soyguna hazırlanmak ya da araç almak için gereken bilgileri ayrı rehberlerde topladım. Güncel etkinlikleri ve eski duyuruları da aynı sitede tarihe göre takip edilebilen bir arşive yerleştirdim.",
      "Siteyi Next.js ile geliştirdim. Rockstar’ın duyurularını ve ana sayfasındaki öne çıkanları takip eden bir otomasyon kurdum. Yapay zeka destekli Türkçe metinler, arşive alınmadan önce editoryal incelemeden geçiyor.",
    ],
    images: [
      { src: gtaImage, alt: "GTA Online Türkiye web sitesinin ana sayfası" },
      {
        src: gtaOfficeImage,
        alt: "GTA Online Türkiye’nin CEO ve ofis rehberi",
      },
      { src: gtaNewsImage, alt: "GTA Online Türkiye haber arşivi" },
      {
        src: gtaWeeklyEventImage,
        alt: "GTA Online Türkiye’de Kortz Center konulu haftalık haber",
      },
    ],
  },
  {
    id: "paper-to-quiz",
    name: "Paper To Quiz",
    domain: "wordpress.org",
    href: "https://wordpress.org/plugins/paper-to-quiz/",
    category: "WordPress Eklentisi",
    year: "2026",
    detail: [
      "PDF’deki soruları WordPress’te çevrim içi test ve sınava dönüştüren eklenti.",
      "Öğretmenlerin elindeki sınav PDF’ini doğrudan kullanabilmesi için bir soru seçme aracı geliştirdim. Sorular sayfanın üzerinden seçildiği için tablolar, şekiller ve formüller kaynak belgedeki görünümünü koruyor.",
      "Soru seçimini, doğru cevapları, puanlamayı ve sonuç takibini WordPress’te aynı akışa bağladım. Hazırlanan test veya sınav kısa bir kodla sitenin istenen sayfasına eklenebiliyor.",
    ],
    images: [
      {
        src: paperToQuizImage,
        alt: "Paper to Quiz eklentisinin Türkçe WordPress.org sayfası",
      },
    ],
  },
  {
    id: "analiz-satis",
    name: "Analiz Yayınları",
    domain: "analiz-satis.com",
    href: "https://www.analiz-satis.com",
    category: "E-Ticaret",
    year: "2026",
    detail: [
      "Analiz Yayınlarının ilkokul kitaplarına odaklanan çevrim içi mağazası.",
      "Doğru kitabı sınıfına ya da serisine göre bulmak kolay olsun istedim. IdeaSoft üzerinde ürün sayfalarını ve katalog metinlerini düzenledim. Ürün başlıklarını, açıklamalarını ve arama sonuçlarında görünen bilgileri iyileştirdim.",
      "Kitabın örnek sayfalarını mağazadan ayrılmadan çevirmeyi sağlayan PDF önizlemesini ürün sayfalarına uyarladım. Kitap setleri için her kitabın örnek sayfalarına geçilebilen bir içindekiler bölümü hazırladım.",
    ],
    images: [
      { src: analizImage, alt: "Analiz Yayınları mağazasının ana sayfası" },
      {
        src: analizGradeImage,
        alt: "Analiz Yayınları birinci sınıf kitapları kategorisi",
      },
      {
        src: analizBookImage,
        alt: "20 Günde Hızlı Okuma kitabının ürün sayfası",
      },
      {
        src: analizBookPreviewImage,
        alt: "20 Günde Hızlı Okuma kitabının PDF önizlemesi",
      },
    ],
  },
  {
    id: "teacherm",
    name: "TeacherM",
    domain: "teacherm.com",
    href: "https://teacherm.com",
    category: "Eğitim",
    year: "2026",
    detail: [
      "İlkokul için masal, okuma ve matematik materyalleri sunan çok dilli eğitim sitesi.",
      "Öğretmenlerin ve velilerin kendi dillerinde bir çalışma bulup yazdırabilmesini hedefledim. Dünya masallarını, okuduğunu anlama etkinliklerini ve matematik çalışmalarını konuya göre düzenledim.",
      "WordPress üzerinde 13 dil ve bölge seçeneğini bir araya getiren bir dil seçimi ekranı kurdum. İçerik sayfalarında çalışma PDF’ini önizlemeyi ve indirmeyi aynı akışta birleştirdim.",
    ],
    images: [
      { src: teacherMImage, alt: "TeacherM dil seçimi ekranı" },
      { src: teacherMEnglishImage, alt: "TeacherM İngilizce ana sayfası" },
    ],
  },
  {
    id: "embas",
    name: "EMBAS Mühendislik",
    domain: "embas.com.tr",
    href: "https://www.embas.com.tr",
    category: "Kurumsal",
    year: "2024",
    detail: [
      "Endüstriyel güvenlik ürünleri ve hizmetleri için kurumsal site ve katalog.",
      "Gaz algılama, alev algılama ve solunum koruma gibi farklı ihtiyaçlar için ürün ailelerini ayırdım. Ekipmanı değerlendiren birinin teknik bilgileri, fotoğrafları ve dokümanları aynı ürün sayfasında bulmasına odaklandım.",
      "Siteyi WordPress üzerinde hazırladım. Ürün ve çözüm sayfalarını birbirine bağlayarak bir kategoriden ilgili ekipmana, oradan da bilgi almak için iletişim formuna ulaşılabilecek bir düzen kurdum.",
    ],
    images: [
      { src: embasImage, alt: "EMBAS Mühendislik ana sayfası" },
      {
        src: embasCatalogImage,
        alt: "EMBAS gaz algılama sistemleri ürün kataloğu",
      },
      { src: embasDetectorImage, alt: "GD2G gaz dedektörünün ürün sayfası" },
      { src: embasPartnershipImage, alt: "EMBAS ve IGD iş birliği haberi" },
    ],
  },
  {
    id: "melody-design",
    name: "Melody Design Mimarlık",
    domain: "melodydesign.com.tr",
    href: "https://www.melodydesign.com.tr",
    category: "Kurumsal",
    year: "2024",
    detail: [
      "Melody Design’ın mimari uygulamalarını ve fuar standlarını sergileyen bir web portfolyosu.",
      "Bir mimarlık projesini planlar gibi önce ziyaretçinin sitede izleyeceği yolu kurguladım. Tipografiyi, boşlukları ve büyük proje fotoğraflarını ofisin görsel dilini yansıtacak bir düzende bir araya getirdim.",
      "Animasyonları arayüzle birlikte tasarladım. Açılıştan projelere uzanan akışta hareketin temposunu, ziyaretçinin dikkatini mimari işlere yöneltecek şekilde ayarladım. Tasarımı WordPress üzerinde uyguladım.",
    ],
    images: [
      {
        src: melodyImage,
        alt: "Bir fuar standını gösteren Melody Design ana sayfası",
      },
    ],
  },
  {
    id: "minik-mucitler",
    name: "Minik Mucitler",
    domain: "minikmucitler.com",
    href: "https://minikmucitler.com",
    category: "Eğitim",
    year: "2026",
    detail: [
      "İlkokul öğrencileri için çalışma kağıtları, etkinlikler ve testler sunan Türkçe eğitim sitesi.",
      "Çocukların aradıkları çalışmayı kendi başlarına bulabilmesi için sınıf seçimini bir tren yolculuğu olarak tasarladım. Her sınıfa ayrı bir renk ve vagon verdim. Çocuklar kendi vagonlarını seçip sınıflarının etkinliklerine doğrudan ulaşabiliyor.",
      "Siteyi WordPress üzerinde geliştirdim ve çalışmaları sınıfa ve derse göre düzenledim. Çalışma kağıtlarının aynı sayfada incelenip indirilebilmesi için sitede bir PDF önizleyici hazırladım.",
    ],
    images: [
      {
        src: minikMucitlerImage,
        alt: "Minik Mucitler’in sınıf vagonlarını gösteren ana sayfası",
      },
      {
        src: minikMucitlerPreviewImage,
        alt: "Minik Mucitler’de L sesini tanıma çalışma kağıdının PDF önizlemesi",
      },
    ],
  },
  {
    id: "usak-news",
    name: "usak.news",
    domain: "usak.news",
    href: "https://usak.news",
    category: "Haber ve Medya",
    year: "2026",
    detail: [
      "Uşak’a özel, yapay zekâ destekli ve otomatik çalışan yerel haber platformu.",
      "Şehirdeki gelişmeleri sade, hızlı ve modern bir haber akışında bir araya getirmek için geliştirdim. Kategori filtrelerini, haber okuma deneyimini ve mobil arayüzü buna göre tasarladım.",
      "Next.js, TypeScript ve Sanity ile geliştirdiğim platformda kaynak tarama, haber hazırlama, görsel seçimi, yayınlama ve arşivleme süreçlerini otomatikleştirdim. Her haberde kaynak bilgisi ve güncelleme geçmişi korunuyor.",
    ],
    images: [
      { src: usakNewsImage, alt: "usak.news masaüstü ana haber akışı" },
      {
        src: usakNewsArticleImage,
        alt: "usak.news masaüstü haber detayı",
      },
      {
        src: usakNewsAgendaImage,
        alt: "usak.news masaüstü Gündem kategorisi",
      },
      { src: usakNewsMobileImage, alt: "usak.news mobil haber akışı" },
      {
        src: usakNewsMobileArticleImage,
        alt: "usak.news mobil haber detayı",
      },
    ],
  },
];

export type TimelineDetail = {
  role: string;
  period?: string;
  description: string;
  resumeDescription?: string;
  kind?: "award";
  links?: readonly { label: string; href: string }[];
};

export type TimelineEntry = TimelineDetail & {
  id: string;
  organization: string;
  initials: string;
  period: string;
  logo?: string;
  logoScale?: number;
  details?: readonly TimelineDetail[];
};

export const resumeProfile =
  "2018’den bu yana web uygulamaları ve e-ticaret projeleri geliştiriyorum. Arayüzü, veri tabanını ve sunucu altyapısını kuruyor, projeleri yayına alıyorum.";

export const resumeLanguages = "Türkçe (ana dil), İngilizce (C1)";

export const resumeTechnologies = new Intl.ListFormat("tr").format([
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Git",
  "GitHub Actions",
  "Docker",
  "Vercel",
  "PHP",
  "WordPress",
]);

export const experience: readonly TimelineEntry[] = [
  {
    id: "esme-belediyesi",
    initials: "EŞ",
    logo: "/experience/esme.webp",
    organization: "Eşme Belediye Başkanlığı",
    role: "Yönetim Bilişim Sistemleri Uzmanı",
    period: "Mart 2026 – Günümüz",
    description:
      "Belediyenin dijital dönüşüm çalışmalarını yürütüyorum. Bilgi sistemleri ve web uygulamaları geliştiriyor, kurum içi süreçleri iyileştiriyorum.",
    details: [
      {
        role: "IT Uzmanı",
        period: "Eylül 2025 – Mart 2026",
        description:
          "Web sistemleri ve bilgi işlem altyapısının bakımında görev aldım. Sunucu yönetimi ve kurum içi teknik destek sağladım.",
      },
    ],
  },
  {
    id: "roipublic",
    initials: "R",
    logo: "/experience/roipublic.webp",
    organization: "ROIPUBLIC",
    role: "Senior Frontend Developer",
    period: "Ağustos 2025 – Eylül 2026",
    description:
      "WordPress ve Elementor projelerinde mobil uyumlu arayüzler geliştirdim. Sayfa performansını ve teknik SEO’yu iyileştirdim.",
  },
  {
    id: "scott-ajans",
    initials: "SA",
    logo: "/experience/scottajans.webp",
    organization: "Scott Ajans",
    role: "Founder & Senior Full Stack Developer",
    period: "Mart 2021 – Temmuz 2025",
    description:
      "Web geliştirme, tasarım, altyapı yönetimi ve dijital pazarlama projeleri yürüttüm. WordPress, WooCommerce ve özel yazılım projelerini tasarımdan yayına taşıdım.",
  },
  {
    id: "bigg-ajans",
    initials: "BA",
    logo: "/experience/bigg.webp",
    organization: "Bigg Ajans",
    role: "Frontend Developer",
    period: "Nisan 2020 – Ekim 2020",
    description:
      "WordPress sitelerinde arayüz düzenlemeleri yaptım ve sayfa performansını iyileştirdim.",
  },
  {
    id: "freelance",
    initials: "SD",
    organization: "Freelance",
    role: "Junior Frontend Developer",
    period: "Eylül 2018 – Mart 2020",
    description:
      "Farklı sektörlerden markalar için WordPress siteleri ve WooCommerce mağazaları geliştirdim.",
  },
  {
    id: "ziraat-bankasi",
    initials: "ZB",
    logo: "/experience/ziraat.webp",
    logoScale: 1.3,
    organization: "Ziraat Bankası",
    role: "Stajyer",
    period: "Eylül 2017 – Haziran 2018",
    description:
      "Bankanın bilgi işlem ekibinde donanım, yazılım ve ağ sorunlarının çözümüne destek verdim.",
  },
];

export const education: readonly TimelineEntry[] = [
  {
    id: "anadolu-universitesi",
    initials: "AÜ",
    logo: "/education/anadolu.webp",
    organization: "Anadolu Üniversitesi",
    role: "Yönetim Bilişim Sistemleri",
    period: "Ekim 2026 – Günümüz",
    description:
      "Veri tabanları, sistem analizi ve işletme analitiği üzerine eğitim alıyorum. Bilgi sistemlerinin kurumların iş süreçlerini nasıl desteklediğine odaklanıyorum.",
    resumeDescription: "Veri tabanları, sistem analizi ve işletme analitiği.",
  },
  {
    id: "yzta",
    initials: "YZ",
    logo: "/education/yzta.webp",
    logoScale: 1.65,
    organization: "Google Yapay Zeka ve Teknoloji Akademisi",
    role: "Veri Bilimi",
    period: "Ocak 2026 – Ağustos 2026",
    description:
      "Akademinin 5. döneminde Veri Bilimi Bölümünü tamamladım. Python ve SQL ile veri analizi yaptım, istatistik ve regresyon üzerine çalıştım. Makine öğrenmesi modelleri için yeni değişkenler ürettim ve modelleri değerlendirdim.\n\nBootcamp’te Backend Developer olarak projenin sunucu altyapısını ve veri akışlarını geliştirdim. Yapay zeka ajanlarını tasarlayıp sisteme entegre ettim.",
    resumeDescription:
      "Bootcamp’te Backend Developer olarak veri akışlarını geliştirdim ve yapay zeka ajanlarını entegre ettim.",
    details: [
      {
        role: "Datathon birinciliği",
        kind: "award",
        description:
          "2026 Datathon’unda 100’ü aşkın takım arasında birinci oldum. Yarışma çözümünü ve veri işleme akışını geliştirdim.",
        links: [
          {
            label: "Kaggle sıralaması",
            href: "https://www.kaggle.com/competitions/yzta-2026-datathon/leaderboard",
          },
          {
            label: "GitHub",
            href: "https://github.com/sawetco/yzta-datathon-2026",
          },
        ],
      },
    ],
  },
  {
    id: "usak-universitesi",
    initials: "UŞ",
    logo: "/education/usak.webp",
    organization: "Uşak Üniversitesi",
    role: "Yeni Medya ve İletişim",
    period: "Eylül 2020 – Temmuz 2024",
    description:
      "Dijital medya, iletişim stratejileri, sosyal medya yönetimi ve web tasarımı üzerine eğitim aldım. Ders projelerinde içerik ürettim, dijital pazarlama ve kullanıcı deneyimi üzerine çalıştım.",
    resumeDescription:
      "Lisans. Dijital medya, sosyal medya yönetimi ve web tasarımı.",
  },
];
