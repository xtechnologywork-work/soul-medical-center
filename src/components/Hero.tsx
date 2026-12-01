"use client";

import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { clinic } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { Stars } from "./icons";

export function Hero() {
  const { t, lang } = useSite();
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.06]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, reduce ? 1 : 0]);

  // Autoplay where allowed; respect reduced motion; pause when off-screen.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    let raf = 0;
    let started = false;
    // The poster paints immediately; the footage starts as soon as the page's critical
    // resources (text, fonts, scripts) have loaded, so it never delays first render.
    const start = () => {
      started = true;
      if (userPaused.current) return;
      v.preload = "auto";
      v.play().catch(() => setPaused(true)); // autoplay blocked: poster stays, play button offered
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      userPaused.current = true;
      raf = requestAnimationFrame(() => setPaused(true));
    }
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    const io = new IntersectionObserver(([e]) => {
      if (!v || !started) return;
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => setPaused(true));
      else if (!e.isIntersecting) v.pause();
    });
    io.observe(v);
    const onPlay = () => setPaused(false);
    const onPause = () => {
      if (userPaused.current) setPaused(true);
    };
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", start);
      io.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => setPaused(true));
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  const lineDelay = (i: number) => 0.1 + i * 0.12;

  return (
    <section
      id="home"
      ref={section}
      className="on-dark relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-charcoal text-ivory"
    >
      <m.div className="absolute inset-0 -z-10 will-change-transform" style={{ y: videoY, scale: videoScale }}>
        <video
          ref={video}
          className="h-full w-full object-cover object-[50%_45%]"
          muted
          loop
          playsInline
          preload="none"
          poster="/media/video/poster.webp"
          aria-label={t.hero.videoLabel}
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src="/media/video/soul-walkthrough-portrait.mp4" type="video/mp4" media="(max-width: 767px) and (orientation: portrait)" />
          <source src="/media/video/soul-walkthrough-720.webm" type="video/webm" />
          <source src="/media/video/soul-walkthrough-720.mp4" type="video/mp4" />
        </video>
      </m.div>
      <div className="hero-scrim pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <m.div style={{ y: copyY, opacity: copyOpacity }} className="frame flex h-full flex-col justify-end pb-[clamp(5.5rem,11vh,7.5rem)] md:pb-[clamp(2.5rem,7vh,5rem)]">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-9 lg:col-span-8">
            <h1 className="display text-[clamp(1.85rem,9.4vw,3rem)] md:text-[clamp(3rem,6.7vw,7.5rem)]">
              {t.hero.title.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span className="hero-line block" style={{ animationDelay: `${lineDelay(i)}s` }}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="hero-rise-soft lede mt-7 max-w-[34rem] text-ivory" style={{ animationDelay: "0.45s" }}>
              {t.hero.support}
            </p>
            <div className="hero-fade mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: "0.6s" }}>
              <a href="#book" className="btn btn-light">
                {t.hero.primary}
                <ArrowRight className="arrow" size={18} strokeWidth={1.5} aria-hidden />
              </a>
              <a href="#about" className="link-arrow inline-flex items-center gap-2 py-2 text-[0.975rem] font-medium">
                <span className="link-draw">{t.hero.secondary}</span>
              </a>
            </div>
          </div>

          <div className="hero-fade hidden md:col-span-3 md:flex md:flex-col md:items-end lg:col-span-4" style={{ animationDelay: "0.8s" }}>
            <a
              href={clinic.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-end"
              aria-label={`${t.reviews.starsLabel}, ${t.hero.reviews}`}
            >
              <span className="flex items-center justify-end gap-3">
                <span className="font-display text-[2rem] leading-none">{clinic.rating.value}</span>
                <Stars value={clinic.rating.value} className="text-[1.05rem] text-champagne" />
              </span>
              <span className="mt-1 block text-[0.92rem] text-ivory/90 group-hover:text-ivory">
                {t.hero.reviews} · {t.hero.place}
              </span>
            </a>
          </div>
        </div>
      </m.div>

      {/* Video control + scroll cue */}
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? t.hero.play : t.hero.pause}
        className="absolute bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] end-[var(--gutter)] z-10 inline-flex h-10 w-10 items-center justify-center bg-charcoal/35 text-ivory transition-colors hover:bg-charcoal/60 md:bottom-8"
      >
        {paused ? <Play size={15} strokeWidth={1.75} aria-hidden /> : <Pause size={15} strokeWidth={1.75} aria-hidden />}
      </button>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.8rem] text-ivory/90 md:flex"
        aria-label={t.hero.scroll}
      >
        <span aria-hidden>{lang === "ar" ? "مرّر" : "Scroll"}</span>
        <span className="relative block h-10 w-px overflow-hidden bg-ivory/25" aria-hidden>
          <span className="scroll-cue-line absolute inset-0 bg-ivory" />
        </span>
      </a>
    </section>
  );
}
