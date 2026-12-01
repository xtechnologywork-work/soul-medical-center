"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { clinic, whatsappLink } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./icons";

export function Location() {
  const { t, lang } = useSite();
  const [mapLoaded, setMapLoaded] = useState(false);
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-y bg-cream">
      <div className="frame grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-8">
          <h2 id="contact-heading" className="h-section">
            {t.location.title}
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="md:col-span-4">
          <p className="lede">{t.location.intro}</p>
        </Reveal>
      </div>
      <div className="frame mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
        <div className="order-2 md:order-1 md:col-span-7">
          <Reveal className="relative h-full min-h-[380px] w-full bg-[#e4dcd2] md:min-h-[560px]">
            <iframe
              title={t.location.mapTitle}
              src={`${clinic.links.mapEmbed}&hl=${lang}`}
              className={`absolute inset-0 z-[1] h-full w-full transition-opacity duration-700 ${mapLoaded ? "opacity-100" : "pointer-events-none opacity-0"}`}
              style={{ border: 0, filter: "grayscale(0.35) sepia(0.12) contrast(1.02)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onLoad={() => setMapLoaded(true)}
            />
            {!mapLoaded && (
              <a
                href={clinic.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-cocoa"
              >
                <MapPin size={28} strokeWidth={1.25} aria-hidden />
                <span className="font-display text-[1.6rem] text-charcoal">{clinic.name[lang]}</span>
                <span>{clinic.address[lang].join(" · ")}</span>
                <span className="link-draw font-medium">{t.location.openMaps}</span>
              </a>
            )}
          </Reveal>
        </div>

        <div className="order-1 md:order-2 md:col-span-5">
          <Reveal delay={0.12}>
            <dl className="grid gap-8 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              <div>
                <dt className="flex items-center gap-2 text-[0.95rem] text-cocoa">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden /> {t.location.addressLabel}
                </dt>
                <dd className="mt-2 text-[1.0625rem]">
                  <address className="not-italic">
                    <strong className="font-medium">{clinic.name[lang]}</strong>
                    {clinic.address[lang].map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <span className="mt-2 block text-[0.95rem] text-cocoa">
                    {t.location.plusCode}: <span dir="ltr">{clinic.address.plusCode}</span>
                  </span>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[0.95rem] text-cocoa">
                  <Clock size={16} strokeWidth={1.5} aria-hidden /> {t.location.hoursLabel}
                </dt>
                <dd className="mt-2 text-[1.0625rem]">
                  <span className="block font-medium">{t.location.hours}</span>
                  <span className="mt-1 block text-[0.95rem] text-cocoa">{t.location.hoursNote}</span>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[0.95rem] text-cocoa">
                  <Phone size={16} strokeWidth={1.5} aria-hidden /> {t.location.phoneLabel}
                </dt>
                <dd className="mt-2 text-[1.0625rem]">
                  <a href={clinic.phone.tel} className="link-draw" dir="ltr">
                    {clinic.phone.display}
                  </a>
                  <span className="block text-[0.95rem] text-cocoa">
                    <bdi dir="ltr">{clinic.phone.international}</bdi>
                  </span>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[0.95rem] text-cocoa">
                  <WhatsAppIcon className="h-4 w-4" /> {t.location.whatsapp}
                </dt>
                <dd className="mt-2 text-[1.0625rem]">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-draw" dir="ltr">
                    {clinic.whatsapp.display}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={clinic.links.directions} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <Navigation size={17} strokeWidth={1.5} aria-hidden className="rtl:-scale-x-100" />
                {t.location.directions}
              </a>
              <a href={clinic.phone.tel} className="btn btn-light">
                <Phone size={17} strokeWidth={1.5} aria-hidden />
                {t.location.call}
              </a>
            </div>
            <a
              href={clinic.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-6 inline-flex items-center gap-2 py-2 text-[0.975rem] font-medium"
            >
              <span className="link-draw">{t.location.openMaps}</span>
              <ArrowUpRight className="arrow" size={16} strokeWidth={1.5} aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
