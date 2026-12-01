"use client";

import { ArrowUp } from "lucide-react";
import { clinic, whatsappLink } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { Reveal } from "./Reveal";

export function Footer() {
  const { t, lang } = useSite();
  const year = 2026;
  const links: Array<[string, string]> = [
    ["#about", t.nav.about],
    ["#treatments", t.nav.treatments],
    ["#clinic", t.nav.clinic],
    ["#reviews", t.nav.reviews],
    ["#book", t.nav.book],
    ["#faq", t.footer.faq],
  ];
  return (
    <footer className="on-dark overflow-hidden bg-charcoal pb-24 text-ivory md:pb-0">
      <div className="frame pt-[clamp(5rem,9vw,8rem)]">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-8">
          <Reveal className="md:col-span-4">
            <p className="max-w-[18rem] font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-snug">{t.footer.line}</p>
            <a href="#book" className="btn btn-rose mt-8">
              {t.nav.book}
            </a>
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-3">
            <h2 className="text-[0.95rem] text-ivory/80">{t.footer.visit}</h2>
            <address className="mt-4 not-italic leading-relaxed">
              {clinic.name[lang]}
              {clinic.address[lang].map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="mt-1 block text-ivory/80">
                <bdi dir="ltr">{clinic.address.plusCode}</bdi>
              </span>
            </address>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-2">
            <h2 className="text-[0.95rem] text-ivory/80">{t.footer.contact}</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={clinic.phone.tel} className="link-draw" dir="ltr">
                  {clinic.phone.display}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-draw">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={clinic.links.googleMaps} target="_blank" rel="noopener noreferrer" className="link-draw">
                  Google Maps
                </a>
              </li>
              {clinic.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-draw">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-3">
            <h2 className="text-[0.95rem] text-ivory/80">{t.footer.explore}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {links.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="link-draw">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={lang === "en" ? "/ar/" : "/"} hrefLang={lang === "en" ? "ar" : "en"} lang={lang === "en" ? "ar" : "en"} className="link-draw">
                  {t.nav.switchTo}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* The name returns at full width */}
        <p
          aria-hidden="true"
          dir="ltr"
          translate="no"
          className="mt-[clamp(4rem,8vw,7rem)] select-none text-center font-[family-name:var(--font-bodoni)] text-[clamp(5rem,27vw,26rem)] leading-[0.78] tracking-[0.14em] [margin-right:-0.14em] text-ivory"
        >
          SOUL
        </p>

        <div className="flex flex-col gap-4 py-8 text-[0.9rem] text-ivory/80 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {t.footer.rights}
          </p>
          <p>{t.footer.imagery}</p>
          <a href="#home" className="inline-flex items-center gap-2 text-ivory hover:text-champagne">
            <ArrowUp size={16} strokeWidth={1.5} aria-hidden /> {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
