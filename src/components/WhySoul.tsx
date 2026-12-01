"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";

export function WhySoul() {
  const { t } = useSite();
  const band = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: band, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section aria-labelledby="why-heading" className="on-dark bg-cocoa-deep text-ivory">
      {/* Panoramic band: the evening view toward Lusail */}
      <div ref={band} className="media-frame relative h-[clamp(300px,46vw,680px)] w-full !bg-cocoa">
        <m.img
          src="/media/img/view-b.webp"
          srcSet="/media/img/view-b-720.webp 720w, /media/img/view-b.webp 1280w"
          sizes="100vw"
          alt={t.why.imageAlt}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          style={{ y, scale: 1.18 }}
          className="absolute inset-0 !h-full"
        />
      </div>

      <div className="frame grid gap-14 py-[clamp(5rem,10vw,9rem)] md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
        <div className="md:col-span-5">
          <Reveal>
            <h2 id="why-heading" className="h-section">
              {t.why.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lede mt-7 max-w-[26rem] text-ivory/90">{t.why.intro}</p>
          </Reveal>
        </div>
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 md:col-span-7 lg:col-span-6 lg:col-start-7">
          {t.why.items.map((v, i) => (
            <li key={v.title}>
              <Reveal delay={0.06 + i * 0.08}>
                <span aria-hidden className="mb-6 block h-[3px] w-10 bg-rose" />
                <h3 className="font-display text-[clamp(1.6rem,2.3vw,2.15rem)] leading-[1.1]">{v.title}</h3>
                <p className="mt-4 text-[1.0625rem] text-ivory/90">{v.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
