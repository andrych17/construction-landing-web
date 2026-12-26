import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import ArchitecturalPreloader from "@/components/interactive/ArchitecturalPreloader";
import { SiteDocument } from "@/components/SiteDocument";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteContentProvider } from "@/context/SiteContentContext";
import { getAllSiteContent } from "@/lib/content";
import { LOCALES, type LangProps, type Locale } from "@/lib/locale";
import { PLACE } from "@/lib/place";
import { absoluteUrl, BUSINESS_ID, ICONS, JsonLd, OG_IMAGE, openGraph, pageAlternates, SITE, SITE_TITLE } from "@/lib/seo";

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

/**
 * Anything but a language in the place of [lang] is a 404. Not done with `dynamicParams = false`:
 * that would also apply to /projects/[slug], whose pages come from the CMS after the build.
 */
async function readLang(params: LangProps["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!(LOCALES as readonly string[]).includes(lang)) notFound();
  return lang as Locale;
}

export const revalidate = 300;

export const viewport: Viewport = {
  themeColor: "#030303",
  width: "device-width",
  initialScale: 1,
};

const COPY = {
  id: {
    description:
      "Kontraktor rancang bangun di Surabaya, Sidoarjo, dan Gresik untuk rumah tinggal dan bangunan komersial. Desain arsitektur, interior, dan konstruksi dengan RAB terbuka dan laporan progres mingguan.",
    catalog: "Layanan rancang bangun",
  },
  en: {
    description:
      "Design and build contractor in Surabaya, Sidoarjo, and Gresik, Indonesia, for homes and commercial buildings. Architecture, interiors, and construction with an open bill of quantities and weekly progress reports.",
    catalog: "Design and build services",
  },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await readLang(params);
  return {
    metadataBase: new URL(SITE),
    title: {
      default: SITE_TITLE[lang],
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
    openGraph: openGraph(lang, "/", SITE_TITLE[lang], COPY[lang].description),
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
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

/** The company and the site, on every page. Only facts that a visitor can also read on the pages. */
function businessSchema(lang: Locale, { contact, services, founders, about }: Awaited<ReturnType<typeof getAllSiteContent>>) {
  const en = lang === "en";
  return [
    {
      "@type": "GeneralContractor",
      "@id": BUSINESS_ID,
      name: "Wonderful Works Construction",
      alternateName: ["Wonderful Works", "ww.cons"],
      url: SITE,
      logo: absoluteUrl("/images/ww/logo-512.png"),
      image: OG_IMAGE.url,
      description: en ? about.homeParagraphEn : about.homeParagraphId,
      slogan: "Building Spaces That Last",
      telephone: `+${contact.whatsapp}`,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.studio.lines[0],
        addressLocality: "Surabaya",
        addressRegion: "Jawa Timur",
        postalCode: "60119",
        addressCountry: "ID",
      },
      areaServed: ["Surabaya", "Sidoarjo", "Gresik"].map((name) => ({ "@type": "City", name })),
      founder: founders.map((founder) => ({
        "@type": "Person",
        name: founder.name,
        jobTitle: (en && founder.roleEn) || founder.role,
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: COPY[lang].catalog,
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: (en && service.categoryEn) || service.category,
            description: (en && service.descEn) || service.desc,
            serviceType: (en && service.typesEn) || service.types,
          },
        })),
      },
      sameAs: [contact.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Wonderful Works Construction",
      alternateName: "ww.cons",
      publisher: { "@id": BUSINESS_ID },
      inLanguage: ["id-ID", "en-US"],
    },
  ];
}

export default async function RootLayout({ children, params }: LangProps & { children: React.ReactNode }) {
  const lang = await readLang(params);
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
          <JsonLd data={businessSchema(lang, siteData)} />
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
