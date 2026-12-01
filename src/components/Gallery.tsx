"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { EASE, ImageReveal, Reveal } from "./Reveal";

/*
 Asymmetric, hospitality-style layout. Each entry: index into `gallery`, desktop grid placement, aspect.
*/
const LAYOUT: Array<{ i: number; desk: string; mob: string; aspect: string }> = [
  { i: 0, desk: "md:col-span-8", mob: "col-span-2", aspect: "aspect-[16/10] md:aspect-auto md:h-full" },
  { i: 1, desk: "md:col-span-4", mob: "col-span-1", aspect: "aspect-[3/4] md:aspect-auto md:h-full" },
  { i: 3, desk: "md:col-span-4", mob: "col-span-1", aspect: "aspect-[3/4] md:aspect-auto md:h-full" },
  { i: 2, desk: "md:col-span-8", mob: "col-span-2", aspect: "aspect-[16/10] md:aspect-auto md:h-full" },
  { i: 4, desk: "md:col-span-7", mob: "col-span-2", aspect: "aspect-[16/10] md:aspect-auto md:h-full" },
  { i: 5, desk: "md:col-span-5", mob: "col-span-2", aspect: "aspect-[16/10] md:aspect-auto md:h-full" },
  { i: 7, desk: "md:col-span-5", mob: "col-span-1", aspect: "aspect-[3/4] md:aspect-auto md:h-full" },
  { i: 8, desk: "md:col-span-3", mob: "col-span-1", aspect: "aspect-[3/4] md:aspect-auto md:h-full" },
  { i: 6, desk: "md:col-span-4", mob: "col-span-2", aspect: "aspect-[16/10] md:aspect-auto md:h-full" },
];

export function Gallery() {
  const { t, lang } = useSite();
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      setOpen((o) => (o === null ? o : (o + delta + gallery.length) % gallery.length));
    },
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const rtl = lang === "ar";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open === null, go, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (open === null) trigger.current?.focus({ preventScroll: true });
  }, [open]);

  const current = open !== null ? gallery[open] : null;

  return (
    <section id="clinic" aria-labelledby="gallery-heading" className="section-y">
      <div className="frame">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-6">
            <h2 id="gallery-heading" className="h-section">
              {t.gallery.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
            <p className="text-[1.0625rem]">{t.gallery.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-4 md:[grid-auto-rows:clamp(260px,33vw,560px)]">
          {LAYOUT.map(({ i, desk, mob, aspect }, n) => {
            const img = gallery[i];
            const copy = t.gallery.items[img.id];
            return (
              <li key={img.id} className={`${mob} ${desk}`}>
                <figure className="h-full">
                  <button
                    type="button"
                    className="group relative block h-full w-full text-start"
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setOpen(i);
                    }}
                    aria-label={`${t.gallery.open}: ${copy.caption}`}
                  >
                    <ImageReveal delay={(n % 3) * 0.08} className={`${aspect} w-full`}>
                      <img
                        src={img.src}
                        srcSet={img.small !== img.src ? `${img.small} 720w, ${img.src} 1280w` : undefined}
                        sizes="(min-width: 768px) 60vw, 100vw"
                        alt={copy.alt}
                        width={img.w}
                        height={img.h}
                        loading="lazy"
                        decoding="async"
                        className="transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                      />
                    </ImageReveal>
                    <figcaption className="pointer-events-none absolute bottom-0 start-0 bg-ivory px-3 py-1.5 text-[0.85rem] text-charcoal opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                      {copy.caption}
                    </figcaption>
                  </button>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>

      <AnimatePresence>
        {current && open !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={t.gallery.items[current.id].caption}
            className="on-dark fixed inset-0 z-[70] flex flex-col bg-charcoal/[0.97] text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) go((dx < 0 ? 1 : -1) * (lang === "ar" ? -1 : 1));
            }}
          >
            <div className="frame flex h-16 w-full items-center justify-between md:h-20">
              <p className="text-[0.95rem]" aria-live="polite">
                {t.gallery.items[current.id].caption}
                <span className="ms-3 text-ivory/70">
                  {open + 1} {t.gallery.of} {gallery.length}
                </span>
              </p>
              <button
                ref={closeBtn}
                type="button"
                onClick={() => setOpen(null)}
                aria-label={t.gallery.close}
                className="-me-2 inline-flex h-11 w-11 items-center justify-center"
              >
                <X size={24} strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <m.img
                  key={current.id}
                  src={current.src}
                  alt={t.gallery.items[current.id].alt}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * (lang === "ar" ? -40 : 40) }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * (lang === "ar" ? 40 : -40) }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-0 m-auto max-h-full max-w-full object-contain px-[var(--gutter)] md:px-24"
                />
              </AnimatePresence>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.gallery.prev}
                className="absolute start-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-charcoal/50 hover:bg-charcoal md:start-6"
              >
                <ChevronLeft size={26} strokeWidth={1.25} aria-hidden className="rtl:-scale-x-100" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.gallery.next}
                className="absolute end-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-charcoal/50 hover:bg-charcoal md:end-6"
              >
                <ChevronRight size={26} strokeWidth={1.25} aria-hidden className="rtl:-scale-x-100" />
              </button>
            </div>
            <div className="h-10 md:h-16" />
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
