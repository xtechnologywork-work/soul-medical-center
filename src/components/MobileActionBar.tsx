"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { clinic, whatsappLink } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { WhatsAppIcon } from "./icons";
import { EASE } from "./Reveal";

/**
 * Phone-only action bar: Call and WhatsApp as compact secondary buttons, booking as the one wide primary.
 * Appears once the hero has scrolled away; steps aside over the booking form and the footer,
 * which carry the same actions themselves.
 */
export function MobileActionBar() {
  const { t } = useSite();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const covered = [document.getElementById("book"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => !!el,
    );
    let pastHero = false;
    const inView = new Set<Element>();
    const apply = () => setShow(pastHero && inView.size === 0);

    const heroIo = new IntersectionObserver(
      ([e]) => {
        pastHero = !e.isIntersecting;
        apply();
      },
      { rootMargin: "-40% 0px 0px 0px" },
    );
    const coverIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
        apply();
      },
      { rootMargin: "-30% 0px -30% 0px" },
    );
    if (hero) heroIo.observe(hero);
    covered.forEach((el) => coverIo.observe(el));
    return () => {
      heroIo.disconnect();
      coverIo.disconnect();
    };
  }, []);

  const secondary =
    "flex h-14 min-w-[3.75rem] flex-col items-center justify-center gap-1 whitespace-nowrap bg-ivory/[0.08] px-2.5 text-[0.78rem] min-[375px]:min-w-[4.25rem] min-[375px]:px-3 leading-none text-ivory transition-[background-color,transform] duration-200 active:scale-[0.96] active:bg-ivory/[0.16]";

  return (
    <AnimatePresence>
      {show && (
        <m.nav
          aria-label={t.mobileBar.label}
          className="on-dark fixed inset-x-0 bottom-0 z-40 bg-charcoal px-[var(--gutter)] pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] md:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="flex items-stretch gap-2">
            <a href={clinic.phone.tel} className={secondary}>
              <Phone size={20} strokeWidth={1.5} aria-hidden />
              {t.mobileBar.call}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={secondary}>
              <WhatsAppIcon className="h-5 w-5" />
              {t.mobileBar.whatsapp}
            </a>
            <a
              href="#book"
              className="btn btn-light h-14 min-h-0 flex-1 justify-between gap-2 whitespace-nowrap px-4 text-[1rem] active:bg-champagne min-[375px]:px-5"
            >
              {t.mobileBar.book}
              <ArrowRight className="arrow" size={18} strokeWidth={1.5} aria-hidden />
            </a>
          </div>
        </m.nav>
      )}
    </AnimatePresence>
  );
}
