"use client";

import { clinic } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";
import { Stars } from "./icons";

export function TrustBar() {
  const { t } = useSite();
  const items = [
    {
      big: (
        <span className="flex items-baseline gap-3">
          {clinic.rating.value}
          <Stars value={clinic.rating.value} className="text-[1.1rem] text-cocoa" />
        </span>
      ),
      label: t.trust.rating,
      href: clinic.links.googleMaps,
    },
    { big: t.trust.reviews, label: t.trust.reviewsLabel, href: clinic.links.googleMaps },
    { big: t.trust.place, label: t.trust.placeLabel, href: "#contact" },
    { big: t.trust.hours, label: t.trust.hoursLabel, href: "#contact" },
  ];
  return (
    <section aria-labelledby="trust-heading" className="bg-cream">
      <h2 id="trust-heading" className="sr-only">
        {t.trust.heading}
      </h2>
      <div className="frame grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:py-16 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 0.08} y={16}>
            <a
              href={it.href}
              {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group block"
            >
              <span className="block font-display text-[clamp(1.65rem,2.7vw,2.6rem)] leading-none">{it.big}</span>
              <span className="mt-3 block text-[0.95rem] text-cocoa">
                <span className="link-draw">{it.label}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
