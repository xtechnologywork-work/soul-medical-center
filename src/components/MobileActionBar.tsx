"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CalendarCheck, Phone } from "lucide-react";
import { clinic, whatsappLink } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { WhatsAppIcon } from "./icons";
import { EASE } from "./Reveal";

/** Sticky Call | WhatsApp | Book bar on small screens, shown once the hero has scrolled away. */
export function MobileActionBar() {
  const { t } = useSite();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const book = document.getElementById("book");
    let pastHero = false;
    let inBook = false;
    const apply = () => setShow(pastHero && !inBook);
    const io1 = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting;
      apply();
    }, { rootMargin: "-40% 0px 0px 0px" });
    const io2 = new IntersectionObserver(([e]) => {
      inBook = e.isIntersecting;
      apply();
    }, { rootMargin: "-30% 0px -30% 0px" });
    if (hero) io1.observe(hero);
    if (book) io2.observe(book);
    return () => {
      io1.disconnect();
      io2.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <m.nav
          aria-label={t.mobileBar.label}
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 bg-ivory pb-[env(safe-area-inset-bottom)] text-charcoal shadow-[0_-10px_30px_rgba(41,39,38,0.10)] md:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <a href={clinic.phone.tel} className="flex h-16 flex-col items-center justify-center gap-1 text-[0.8rem] active:bg-cream">
            <Phone size={19} strokeWidth={1.5} aria-hidden />
            {t.mobileBar.call}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-16 flex-col items-center justify-center gap-1 bg-cream text-[0.8rem] active:bg-champagne"
          >
            <WhatsAppIcon className="h-[19px] w-[19px]" />
            {t.mobileBar.whatsapp}
          </a>
          <a href="#book" className="flex h-16 flex-col items-center justify-center gap-1 bg-cocoa text-[0.8rem] text-ivory active:bg-charcoal">
            <CalendarCheck size={19} strokeWidth={1.5} aria-hidden />
            {t.mobileBar.book}
          </a>
        </m.nav>
      )}
    </AnimatePresence>
  );
}
