import type { Metadata, Viewport } from "next";
import { SITE_URL, clinic, type Lang } from "@/content/clinic";
import { dictionaries } from "@/content/dictionary";

export const viewport: Viewport = {
  themeColor: "#faf8f5",
  width: "device-width",
  initialScale: 1,
};

export function buildMetadata(lang: Lang): Metadata {
  const t = dictionaries[lang];
  const path = lang === "en" ? "/" : "/ar/";
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: clinic.name.en,
    keywords:
      lang === "en"
        ? [
            "medical center Lusail",
            "beauty clinic Lusail",
            "laser hair removal Lusail",
            "laser clinic Qatar",
            "HydraFacial Qatar",
            "aesthetic clinic Lusail",
            "dermatology Lusail",
          ]
        : ["مركز طبي لوسيل", "عيادة تجميل لوسيل", "إزالة الشعر بالليزر لوسيل", "هيدرافيشل قطر", "عيادة جلدية لوسيل"],
    alternates: {
      canonical: path,
      languages: { en: "/", ar: "/ar/", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: clinic.name[lang],
      title: t.meta.title,
      description: t.meta.description,
      locale: lang === "en" ? "en_QA" : "ar_QA",
      alternateLocale: lang === "en" ? ["ar_QA"] : ["en_QA"],
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/og-image.jpg"],
    },
    icons: { icon: "/icon.svg" },
    formatDetection: { telephone: true },
  };
}

/** schema.org structured data for local SEO. Only verified facts. */
export function buildJsonLd(lang: Lang) {
  const t = dictionaries[lang];
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "MedicalBusiness"],
    "@id": `${SITE_URL}/#clinic`,
    name: clinic.name.en,
    alternateName: clinic.name.ar,
    description: t.meta.description,
    url: `${SITE_URL}${lang === "en" ? "/" : "/ar/"}`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: clinic.phone.international,
    hasMap: clinic.links.googleMaps,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Manarat Lusail",
      addressLocality: "Lusail",
      addressRegion: "Lusail City",
      addressCountry: clinic.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: clinic.rating.value,
      reviewCount: clinic.rating.count,
      bestRating: 5,
    },
    availableService: [
      { "@type": "MedicalProcedure", name: "Laser Hair Removal" },
      { "@type": "MedicalProcedure", name: "HydraFacial" },
      { "@type": "MedicalTherapy", name: "Dermatology & Skin Care" },
    ],
    areaServed: ["Lusail", "Doha", "Qatar"],
    knowsLanguage: ["en", "ar"],
    sameAs: [clinic.links.googleMaps, ...clinic.social.map((s) => s.href)],
  };
}
