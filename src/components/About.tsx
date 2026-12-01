"use client";

import { ArrowRight } from "lucide-react";
import { useSite } from "./SiteContext";
import { ImageReveal, Reveal } from "./Reveal";

export function About() {
  const { t } = useSite();
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y">
      <div className="frame grid gap-12 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
        <div className="md:col-span-5">
          <ImageReveal className="aspect-[3/4] w-full">
            <img
              src="/media/img/reception-portrait.webp"
              alt={t.about.imageAlt}
              width={540}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </ImageReveal>
        </div>

        <div className="flex flex-col justify-between gap-14 md:col-span-7 md:ps-4 lg:col-start-7 lg:col-span-6 lg:ps-0">
          <div>
            <Reveal>
              <h2 id="about-heading" className="h-section">
                {t.about.title}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lede mt-8 max-w-[36rem]">{t.about.body}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <a href="#book" className="btn btn-dark mt-10">
                {t.about.cta}
                <ArrowRight className="arrow" size={18} strokeWidth={1.5} aria-hidden />
              </a>
            </Reveal>
          </div>
          <figure>
            <ImageReveal delay={0.1} className="aspect-[16/10] w-full">
              <img
                src="/media/img/lounge.webp"
                srcSet="/media/img/lounge-720.webp 720w, /media/img/lounge.webp 1280w"
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={t.about.image2Alt}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
              />
            </ImageReveal>
            <figcaption className="mt-3 text-[0.9rem] text-cocoa">{t.about.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
