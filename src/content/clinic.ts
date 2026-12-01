/**
 * Soul Medical Center — single source of truth for clinic facts.
 *
 * Everything here was verified from the clinic's Google Maps listing (as supplied
 * by the client) or public directory listings. Edit this file to update the site.
 * Do not add facts that have not been confirmed by the clinic.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const clinic = {
  name: { en: "Soul Medical Center", ar: "مركز سول الطبي" },
  category: { en: "Medical Center", ar: "مركز طبي" },

  phone: {
    display: "4444 6388",
    international: "+974 4444 6388",
    tel: "tel:+97444446388",
  },

  // WhatsApp number supplied by the client. Confirm it is a WhatsApp Business line.
  whatsapp: {
    display: "+974 4444 6388",
    number: "97444446388", // digits only, used for wa.me links
  },

  address: {
    en: ["Manarat Lusail", "Lusail City", "Lusail, Qatar"],
    ar: ["منارات لوسيل", "مدينة لوسيل", "لوسيل، قطر"],
    plusCode: "9GPG+JXC",
    plusCodeFull: "7HQH9GPG+JXC",
    locality: "Lusail",
    country: "QA",
  },

  // Derived from the Plus Code 9GPG+JXC (Lusail).
  geo: { lat: 25.38695, lng: 51.52549 },

  rating: { value: 4.4, count: 161, source: "Google" },

  // Only verified information: the Google listing shows "open until 9:00 PM".
  // The full weekly schedule has not been confirmed — add it here once the clinic provides it.
  hours: {
    closesAt: "21:00",
    weekly: null as null | Array<{ days: string; opens: string; closes: string }>,
  },

  links: {
    googleMaps: "https://maps.app.goo.gl/koT6M17itaGQWhdS9",
    // Opens Google Maps directions to the clinic.
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Soul Medical Center, Manarat Lusail, Lusail, Qatar"),
    mapEmbed:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Soul Medical Center, Manarat Lusail, Lusail, Qatar") +
      "&z=16&output=embed",
  },

  // Add verified social profiles here (e.g. { label: "Instagram", href: "https://instagram.com/..." }).
  social: [] as Array<{ label: string; href: string }>,
} as const;

export type Lang = "en" | "ar";

export const whatsappLink = (text?: string) =>
  `https://wa.me/${clinic.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/**
 * Treatments. `source` records why each service is listed.
 * Add or remove entries here once the clinic confirms its full treatment menu.
 */
export const treatments = [
  {
    id: "laser-hair-removal",
    source: "Google reviews + public directory listing (laser hair removal)",
    image: "/media/img/suite-b.webp",
    imageSmall: "/media/img/suite-b-720.webp",
    portrait: "/media/img/suite-b-portrait.webp",
  },
  {
    id: "hydrafacial",
    source: "Google reviews (HydraFacial)",
    image: "/media/img/suite-b2.webp",
    imageSmall: "/media/img/suite-b2-720.webp",
    portrait: "/media/img/suite-b2-portrait.webp",
  },
  {
    id: "dermatology",
    source: "Public directory listing (dermatological services)",
    image: "/media/img/boutique.webp",
    imageSmall: "/media/img/boutique-720.webp",
    portrait: "/media/img/boutique-portrait.webp",
  },
] as const;

export type TreatmentId = (typeof treatments)[number]["id"];

/** Clinic imagery: stills taken from the clinic walkthrough video supplied by the client. */
export const gallery = [
  { id: "lounge", src: "/media/img/lounge.webp", small: "/media/img/lounge-720.webp", w: 1280, h: 720 },
  { id: "reception", src: "/media/img/reception-portrait.webp", small: "/media/img/reception-portrait.webp", w: 540, h: 720 },
  { id: "boutique", src: "/media/img/boutique-b.webp", small: "/media/img/boutique-b-720.webp", w: 1280, h: 720 },
  { id: "suite", src: "/media/img/suite-b-portrait.webp", small: "/media/img/suite-b-portrait.webp", w: 540, h: 720 },
  { id: "view", src: "/media/img/view.webp", small: "/media/img/view-720.webp", w: 1280, h: 720 },
  { id: "suiteA", src: "/media/img/suite-a.webp", small: "/media/img/suite-a-720.webp", w: 1280, h: 720 },
  { id: "lounge2", src: "/media/img/lounge-portrait.webp", small: "/media/img/lounge-portrait.webp", w: 540, h: 720 },
  { id: "reception2", src: "/media/img/reception-b.webp", small: "/media/img/reception-b-720.webp", w: 1280, h: 720 },
  { id: "view2", src: "/media/img/suite-b2.webp", small: "/media/img/suite-b2-720.webp", w: 1280, h: 720 },
] as const;

export type GalleryId = (typeof gallery)[number]["id"];
