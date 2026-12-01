"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { treatments, whatsappLink, type TreatmentId } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { EASE, Reveal } from "./Reveal";
import { WhatsAppIcon } from "./icons";

export function Treatments() {
  const { t, bookTreatment } = useSite();
  const [active, setActive] = useState<TreatmentId>(treatments[0].id);
  const [expanded, setExpanded] = useState<TreatmentId | null>(null);
  const activeItem = treatments.find((x) => x.id === active)!;

  return (
    <section id="treatments" aria-labelledby="treatments-heading" className="section-y bg-cream">
      <div className="frame">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <h2 id="treatments-heading" className="h-section">
              {t.treatments.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="text-[1.0625rem]">{t.treatments.intro}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
          {/* Treatment list */}
          <ul className="md:col-span-6 lg:col-span-6">
            {treatments.map((item, i) => {
              const copy = t.treatments.items[item.id];
              const isActive = active === item.id;
              const isOpen = expanded === item.id;
              return (
                <li key={item.id} className={i > 0 ? "mt-4 md:mt-6" : ""}>
                  <Reveal delay={i * 0.08}>
                    <article
                      onMouseEnter={() => setActive(item.id)}
                      onFocusCapture={() => setActive(item.id)}
                      className={`relative transition-colors duration-500 md:p-8 lg:p-10 ${
                        isActive ? "md:bg-ivory" : "md:bg-transparent"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`absolute start-0 top-0 hidden h-full w-[3px] bg-rose transition-transform duration-500 md:block ${
                          isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                        style={{ transformOrigin: "top" }}
                      />
                      {/* Mobile image */}
                      <div className="media-frame mb-6 aspect-[4/3] md:hidden">
                        <img
                          src={item.portrait}
                          alt={t.treatments.imageAlt[item.id]}
                          width={540}
                          height={720}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="font-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.05] tracking-[-0.015em]">
                        {copy.name}
                      </h3>
                      <p className="mt-4 max-w-[34rem] text-[1.0625rem]">{copy.short}</p>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.div
                            id={`treatment-${item.id}-details`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3 pt-5 text-[1rem] text-cocoa">
                              {copy.details.map((d) => (
                                <p key={d} className="max-w-[34rem]">
                                  {d}
                                </p>
                              ))}
                            </div>
                          </m.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 py-2 text-[0.975rem] font-medium"
                          aria-expanded={isOpen}
                          aria-controls={`treatment-${item.id}-details`}
                          onClick={() => {
                            setExpanded(isOpen ? null : item.id);
                            setActive(item.id);
                          }}
                        >
                          {isOpen ? <Minus size={16} strokeWidth={1.5} aria-hidden /> : <Plus size={16} strokeWidth={1.5} aria-hidden />}
                          <span className="link-draw">{isOpen ? t.treatments.showLess : t.treatments.learnMore}</span>
                          <span className="sr-only">: {copy.name}</span>
                        </button>
                        <button
                          type="button"
                          className="link-arrow inline-flex items-center gap-2 py-2 text-[0.975rem] font-medium text-cocoa"
                          onClick={() => bookTreatment(item.id)}
                        >
                          <span className="link-draw">{t.treatments.book}</span>
                          <span className="sr-only">: {copy.name}</span>
                          <ArrowRight className="arrow" size={16} strokeWidth={1.5} aria-hidden />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          {/* Sticky image panel (desktop) */}
          <div className="hidden md:col-span-6 md:block">
            <div className="sticky top-28">
              <div className="media-frame relative aspect-[4/5] w-full">
                <AnimatePresence initial={false}>
                  <m.img
                    key={activeItem.id}
                    src={activeItem.portrait}
                    alt={t.treatments.imageAlt[activeItem.id]}
                    width={540}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                </AnimatePresence>
              </div>
              <p className="mt-3 text-[0.9rem] text-cocoa" aria-live="polite">
                {t.treatments.items[activeItem.id].name}
              </p>
            </div>
          </div>
        </div>

        <Reveal className="mt-16 flex flex-col gap-5 bg-ivory p-8 md:mt-24 md:flex-row md:items-center md:justify-between md:p-10">
          <p className="max-w-[40rem] font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug">{t.treatments.other}</p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-dark shrink-0">
            <WhatsAppIcon className="h-5 w-5" />
            {t.treatments.otherCta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
