"use client";

import { ArrowUpRight } from "lucide-react";
import { clinic } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";
import { Stars } from "./icons";

export function Reviews() {
  const { t } = useSite();
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="section-y bg-rose-soft">
      <div className="frame">
        <Reveal>
          <h2 id="reviews-heading" className="h-section">
            {t.reviews.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
          <div className="md:col-span-5">
            <Reveal delay={0.05}>
              <p className="flex flex-col">
                <span className="sr-only">{t.reviews.starsLabel}</span>
                <span className="font-display text-[clamp(7rem,17vw,15rem)] leading-[0.85] tracking-[-0.04em]" aria-hidden>
                  {clinic.rating.value}
                </span>
                <span className="mt-6 flex items-center gap-4" aria-hidden>
                  <Stars value={clinic.rating.value} className="text-[1.6rem] text-cocoa" />
                  <span className="text-[1.05rem]">{t.reviews.outOf}</span>
                </span>
              </p>
              <p className="mt-3 text-[1.05rem] font-medium">{t.reviews.count}</p>
              <a href={clinic.links.googleMaps} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-9">
                {t.reviews.cta}
                <ArrowUpRight className="arrow" size={18} strokeWidth={1.5} aria-hidden />
              </a>
            </Reveal>
          </div>

          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.08}>
              <p className="lede max-w-[34rem]">{t.reviews.intro}</p>
            </Reveal>
            <ul className="mt-12 space-y-9">
              {t.reviews.themes.map((theme, i) => (
                <li key={theme.title}>
                  <Reveal delay={0.1 + i * 0.07} y={18} className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
                    <h3 className="flex items-baseline gap-4 font-display text-[clamp(1.5rem,2.1vw,1.95rem)] leading-tight">
                      <span aria-hidden className="inline-block h-2 w-2 shrink-0 translate-y-[-0.2em] rounded-full bg-cocoa" />
                      {theme.title}
                    </h3>
                    <p className="text-[1.0625rem] lg:pt-1">{theme.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-12 bg-ivory/60 px-5 py-4 text-[0.95rem]">{t.reviews.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
