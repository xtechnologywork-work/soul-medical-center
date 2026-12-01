"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Plus } from "lucide-react";
import { useSite } from "./SiteContext";
import { EASE, ImageReveal, Reveal } from "./Reveal";

export function Faq() {
  const { t } = useSite();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-y">
      <div className="frame grid gap-14 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
        <div className="md:col-span-5 lg:col-span-4">
          <div className="md:sticky md:top-28">
            <Reveal>
              <h2 id="faq-heading" className="h-section">
                {t.faq.title}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[24rem] text-[1.0625rem]">{t.faq.intro}</p>
            </Reveal>
            <ImageReveal delay={0.12} className="mt-10 hidden aspect-[4/3] w-full md:block">
              <img src="/media/img/reception-b-720.webp" alt="" width={720} height={405} loading="lazy" decoding="async" />
            </ImageReveal>
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <ul className="grid gap-2">
            {t.faq.items.map((item, i) => {
              const isOpen = open === i;
              const panel = `${uid}-panel-${i}`;
              const btn = `${uid}-btn-${i}`;
              return (
                <li key={item.q}>
                  <Reveal delay={i * 0.05} y={14}>
                    <div className={`transition-colors duration-500 ${isOpen ? "bg-cream" : "bg-cream/55 hover:bg-cream"}`}>
                      <h3>
                        <button
                          id={btn}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panel}
                          onClick={() => setOpen(isOpen ? null : i)}
                          className="flex w-full items-start justify-between gap-4 px-5 py-5 text-start md:gap-6 md:px-8 md:py-7"
                        >
                          <span className="font-display text-[1.125rem] leading-snug md:text-[clamp(1.3rem,1.8vw,1.65rem)]">{item.q}</span>
                          <Plus
                            size={22}
                            strokeWidth={1.25}
                            aria-hidden
                            className={`mt-1 shrink-0 transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
                          />
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.div
                            id={panel}
                            role="region"
                            aria-labelledby={btn}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-[42rem] px-6 pb-7 text-[1.0625rem] md:px-8">{item.a}</p>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
