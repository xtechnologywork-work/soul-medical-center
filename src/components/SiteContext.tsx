"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Lang, TreatmentId } from "@/content/clinic";
import { dictionaries, type Dictionary } from "@/content/dictionary";

type SiteState = {
  lang: Lang;
  t: Dictionary;
  treatment: TreatmentId | "not-sure" | "";
  setTreatment: (id: TreatmentId | "not-sure" | "") => void;
  /** Pre-select a treatment and bring the booking form into view. */
  bookTreatment: (id?: TreatmentId) => void;
};

const Ctx = createContext<SiteState | null>(null);

export function SiteProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [treatment, setTreatment] = useState<SiteState["treatment"]>("");

  const bookTreatment = useCallback((id?: TreatmentId) => {
    if (id) setTreatment(id);
    const el = document.getElementById("book");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("booking-name")?.focus({ preventScroll: true }), reduce ? 0 : 700);
  }, []);

  const value = useMemo(
    () => ({ lang, t: dictionaries[lang], treatment, setTreatment, bookTreatment }),
    [lang, treatment, bookTreatment],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite must be used inside SiteProvider");
  return v;
}
