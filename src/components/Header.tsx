"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { clinic, whatsappLink } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { Wordmark } from "./Wordmark";
import { WhatsAppIcon } from "./icons";
import { EASE } from "./Reveal";

const SECTIONS = ["home", "about", "treatments", "clinic", "reviews", "contact"] as const;

export function Header() {
  const { t, lang } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  const labels: Record<(typeof SECTIONS)[number], string> = {
    home: t.nav.home,
    about: t.nav.about,
    treatments: t.nav.treatments,
    clinic: t.nav.clinic,
    reviews: t.nav.reviews,
    contact: t.nav.contact,
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The language switch keeps the visitor on the section they are reading.
  const langBase = lang === "en" ? "/ar/" : "/";
  const langHref = active && active !== "home" ? `${langBase}#${active}` : langBase;

  // Mobile menu: lock scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    firstLink.current?.focus();
    const toggle = menuBtn.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <a href="#main" className="sr-only-focusable fixed start-4 top-4 z-[80] bg-ivory px-4 py-3 text-charcoal">
        {t.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,padding] duration-500 ${
          solid ? "bg-ivory/[0.97] text-charcoal" : "text-ivory on-dark"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
      >
        <div className={`frame flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[4.25rem]" : "h-[5.5rem]"}`}>
          <a href="#home" className="shrink-0" onClick={() => setOpen(false)}>
            <Wordmark />
          </a>

          <nav aria-label={t.nav.primary} className="hidden xl:block">
            <ul className="flex items-center gap-8 text-[0.95rem]">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="link-draw py-1" aria-current={active === id ? "true" : undefined}>
                    {labels[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={langHref}
              hrefLang={lang === "en" ? "ar" : "en"}
              lang={lang === "en" ? "ar" : "en"}
              aria-label={t.nav.switchLabel}
              className="link-draw py-1 text-[0.95rem]"
            >
              {t.nav.switchTo}
            </a>
            <a href="#book" className={`btn hidden sm:inline-flex !min-h-[2.9rem] !px-5 ${solid ? "btn-dark" : "btn-light"}`}>
              {t.nav.book}
            </a>
            <button
              ref={menuBtn}
              type="button"
              className="-me-2 inline-flex h-11 w-11 items-center justify-center xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.primary}
            className="fixed inset-0 z-40 flex flex-col bg-ivory pt-[5.5rem] text-charcoal xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <nav className="frame flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-6" aria-label={t.nav.primary}>
              <ul className="space-y-1">
                {SECTIONS.map((id, i) => (
                  <m.li
                    key={id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EASE, delay: 0.06 + i * 0.05 }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 font-display text-[2.6rem] leading-tight"
                      aria-current={active === id ? "true" : undefined}
                    >
                      {labels[id]}
                    </a>
                  </m.li>
                ))}
              </ul>
              <m.div
                className="mt-10 space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <a href="#book" onClick={() => setOpen(false)} className="btn btn-dark w-full">
                  {t.nav.book}
                </a>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-[1rem]">
                  <a href={clinic.phone.tel} className="inline-flex items-center gap-2">
                    <Phone size={18} strokeWidth={1.5} aria-hidden /> <span dir="ltr">{clinic.phone.display}</span>
                  </a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
                  </a>
                  <a href={langHref} hrefLang={lang === "en" ? "ar" : "en"} lang={lang === "en" ? "ar" : "en"}>
                    {t.nav.switchTo}
                  </a>
                </div>
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
