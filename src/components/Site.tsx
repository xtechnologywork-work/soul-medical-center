"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { Lang } from "@/content/clinic";
import { dictionaries } from "@/content/dictionary";
import { buildJsonLd } from "@/lib/metadata";
import { SiteProvider } from "./SiteContext";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { TrustBar } from "./TrustBar";
import { About } from "./About";
import { Treatments } from "./Treatments";
import { WhySoul } from "./WhySoul";
import { Gallery } from "./Gallery";
import { Reviews } from "./Reviews";
import { Booking } from "./Booking";
import { Location } from "./Location";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { MobileActionBar } from "./MobileActionBar";

export function Site({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <SiteProvider lang={lang}>
      <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <Header />
        <main id="main">
          <Hero />
          <TrustBar />
          <About />
          <Treatments />
          <WhySoul />
          <Gallery />
          <Reviews />
          <Booking />
          <Location />
          <Faq />
        </main>
        <Footer />
        <MobileActionBar />
      </MotionConfig>
      </LazyMotion>
    </SiteProvider>
  );
}
