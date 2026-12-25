import type { Metadata, Viewport } from "next";
import ArchitecturalPreloader from "@/components/interactive/ArchitecturalPreloader";
import { SiteDocument } from "@/components/SiteDocument";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteContentProvider } from "@/context/SiteContentContext";
import { getAllSiteContent } from "@/lib/content";
import { LOCALES, type LangProps, type Locale } from "@/lib/locale";
import { PLACE } from "@/lib/place";
import { ICONS, OG_IMAGE, openGraph, pageAlternates, pageUrl, SITE, SITE_TITLE } from "@/lib/seo";

/** Every page is prerendered once per language; anything else in the place of [lang] is a 404. */
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));
export const dynamicParams = false;

export const revalidate = 300;

export const viewport: Viewport = {
  themeColor: "#030303",
  width: "device-width",
  initialScale: 1,
};

const COPY = {
  id: {
    description:
      "Building Spaces That Last. Kontraktor rancang bangun di Surabaya, Sidoarjo, dan Gresik untuk rumah tinggal dan bangunan komersial. Desain arsitektur, interior, dan konstruksi dengan RAB terbuka dan laporan progres harian.",
    business:
      "Wonderful Works Construction adalah kontraktor rancang bangun di Surabaya untuk rumah tinggal dan bangunan komersial, dengan struktur beton ReadyMix K-350 sesuai SNI dan RAB terbuka.",
    catalog: "Layanan Arsitektur & Kontraktor Utama",
  },
  en: {
    description:
      "Building Spaces That Last. Design and build contractor in Surabaya, Sidoarjo, and Gresik, Indonesia, for homes and commercial buildings. Architecture, interiors, and construction with an open bill of quantities and daily progress reports.",
    business:
      "Wonderful Works Construction is a design and build contractor in Surabaya, Indonesia, for homes and commercial buildings, with SNI-compliant ReadyMix K-350 concrete structures and an open bill of quantities.",
    catalog: "Architecture & General Contracting Services",
  },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return {
    metadataBase: new URL(SITE),
    title: {
      default: SITE_TITLE,
      template: "%s | Wonderful Works Construction",
    },
    description: COPY[lang].description,
    keywords: [
      "Wonderful Works Construction",
      "Wonderful Works",
      "wonderfulworks",
      "wonderful works surabaya",
      "ww construction",
      "arsitektur surabaya",
      "kontraktor surabaya",
      "general contractor surabaya",
      "jasa bangun rumah surabaya",
      "luxury residence surabaya",
      "kontraktor semolowaru surabaya",
    ],
    authors: [{ name: "Wonderful Works Construction" }],
    creator: "Wonderful Works Construction",
    publisher: "Wonderful Works Construction",
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
    },
    openGraph: openGraph(
      lang,
      "/",
      SITE_TITLE,
      "Building Spaces That Last. Architecture, interiors, and general contracting in Surabaya, Sidoarjo, and Gresik.",
    ),
    twitter: {
      card: "summary_large_image",
      title: "Wonderful Works Construction (@ww.cons)",
      description:
        "Building Spaces That Last. Architecture, interiors, and general contracting in Surabaya by Wonderful Works Construction.",
      images: [OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: ICONS,
    alternates: pageAlternates(lang, "/"),
  };
}

function buildStructuredSchema(lang: Locale, siteData: Awaited<ReturnType<typeof getAllSiteContent>>) {
  const { contact, faqs, services } = siteData;
  const en = lang === "en";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["GeneralContractor", "ProfessionalService", "LocalBusiness"],
        "@id": "https://wwconstruction.id/#contractor",
        "name": "Wonderful Works Construction",
        "legalName": "Wonderful Works Construction",
        "alternateName": [
          "Wonderful Works",
          "Wonderful Works Studio",
          "Wonderful Works Construction Surabaya",
        ],
        "url": "https://wwconstruction.id",
        "logo": "https://wwconstruction.id/images/ww/logo-512.png",
        "image": "https://wwconstruction.id/images/projects/hero_poster.jpg",
        "description": COPY[lang].business,
        "telephone": `+${contact.whatsapp}`,
        "email": "hello@wwconstruction.id",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": contact.studio.lines[0],
          "addressLocality": "Surabaya",
          "addressRegion": "Jawa Timur",
          "postalCode": "60119",
          "addressCountry": "ID",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -7.2917,
          "longitude": 112.7936,
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            "opens": "08:30",
            "closes": "17:30",
          },
        ],
        "areaServed": [
          { "@type": "City", "name": "Surabaya" },
          { "@type": "City", "name": "Sidoarjo" },
          { "@type": "City", "name": "Gresik" },
        ],
        "knowsAbout": [
          "Residential Architecture",
          "Civil Engineering & General Contracting",
          "ReadyMix SNI K-350 Structural Quality",
          "Laser 90° Corner Alignment Tolerances",
          "Pre-Cast Embedded MEP Systems",
          "Commercial Showrooms & Fit-Out",
          "PBG & SLF Permitting Compliance",
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": COPY[lang].catalog,
          "itemListElement": services.map((srv) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": (en && srv.categoryEn) || srv.category,
              "description": (en && srv.descEn) || srv.desc,
            },
          })),
        },
        "sameAs": [contact.instagram],
        "slogan": "Building Spaces That Last",
        "priceRange": "$$$$",
      },
      {
        "@type": "FAQPage",
        "inLanguage": en ? "en-US" : "id-ID",
        "@id": `${pageUrl(lang, "/")}/#faq`,
        "name": "Wonderful Works Construction Frequently Asked Questions",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": (en && faq.questionEn) || faq.questionId,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": (en && faq.answerEn) || faq.answerId,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": "https://wwconstruction.id/#website",
        "url": "https://wwconstruction.id",
        "name": "Wonderful Works Construction | Architecture & General Contractor Surabaya",
        "publisher": {
          "@id": "https://wwconstruction.id/#contractor",
        },
        "inLanguage": ["id-ID", "en-US"],
      },
    ],
  };
}

export default async function RootLayout({ children, params }: LangProps & { children: React.ReactNode }) {
  const lang = (await params).lang as Locale;
  const siteData = await getAllSiteContent();

  return (
    <SiteDocument
      lang={lang}
      head={
        <>
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){
              try {
                var isPreloaded = sessionStorage.getItem('ww_preloaded') === '1';
                var isHome = /^\\/(en\\/?)?$/.test(window.location.pathname);
                var isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (isPreloaded || !isHome || isReducedMotion) {
                  document.documentElement.classList.add('ww-preloaded');
                } else {
                  document.documentElement.setAttribute('data-curtain', '');
                }
              } catch(e) {}
            })();`,
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredSchema(lang, siteData)) }}
          />
        </>
      }
    >
      <SiteContentProvider data={siteData}>
        <LanguageProvider lang={lang}>
          <ArchitecturalPreloader />
          {children}
          <FloatingWhatsApp />
        </LanguageProvider>
      </SiteContentProvider>
      <script dangerouslySetInnerHTML={{ __html: PLACE }} />
    </SiteDocument>
  );
}
