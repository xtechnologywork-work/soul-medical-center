"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check, Phone } from "lucide-react";
import { clinic, treatments } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { EASE, Reveal } from "./Reveal";

type Fields = { name: string; phone: string; treatment: string; date: string; time: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const todayISO = () => {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
};

const normalisePhone = (v: string) => v.replace(/[\s\-().]/g, "");
const PHONE_RE = /^(\+|00)?\d{8,15}$/;

export function Booking() {
  const { t, lang, treatment, setTreatment } = useSite();
  const f = t.booking.form;
  const uid = useId();
  const id = (k: string) => (k === "name" ? "booking-name" : `${uid}-${k}`);

  const [fields, setFields] = useState<Fields>({ name: "", phone: "", treatment: "", date: "", time: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [sendError, setSendError] = useState(false);
  const [sent, setSent] = useState<Fields | null>(null);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMinDate(todayISO()), []);

  // A treatment chosen elsewhere on the page (e.g. "Book this treatment").
  useEffect(() => {
    if (treatment) setFields((s) => ({ ...s, treatment }));
  }, [treatment]);

  const treatmentLabel = (v: string) =>
    v === "not-sure" ? f.notSure : (t.treatments.items as Record<string, { name: string }>)[v]?.name ?? "";
  const timeLabel = (v: string) => f.times.find((x) => x.value === v)?.label ?? "";
  const dateLabel = (v: string) => {
    if (!v) return "";
    const [y, m, d] = v.split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-QA-u-nu-latn" : "en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(y, m - 1, d));
  };

  const validate = (s: Fields): Errors => {
    const e: Errors = {};
    if (s.name.trim().length < 2) e.name = t.booking.errors.name;
    if (!PHONE_RE.test(normalisePhone(s.phone))) e.phone = t.booking.errors.phone;
    if (!s.treatment) e.treatment = t.booking.errors.treatment;
    if (!s.date) e.date = t.booking.errors.date;
    else if (minDate && s.date < minDate) e.date = t.booking.errors.datePast;
    if (!s.time) e.time = t.booking.errors.time;
    return e;
  };

  const update = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [k]: e.target.value };
    setFields(next);
    if (k === "treatment") setTreatment(e.target.value as never);
    if (attempted) setErrors(validate(next));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    setSendError(false);
    const errs = validate(fields);
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof Fields)[])[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    setStatus("sending");
    const honeypot = (formRef.current?.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/bookings/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, lang, company: honeypot }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent(fields);
      setStatus("done");
      window.setTimeout(() => successRef.current?.focus(), 50);
    } catch {
      setStatus("idle");
      setSendError(true);
    }
  };

  const reset = () => {
    setFields({ name: "", phone: "", treatment: "", date: "", time: "", message: "" });
    setTreatment("");
    setErrors({});
    setAttempted(false);
    setStatus("idle");
    setSent(null);
    setSendError(false);
    window.setTimeout(() => document.getElementById("booking-name")?.focus(), 50);
  };

  const errorCount = Object.keys(errors).length;

  const label = (k: keyof Fields, text: string, optional = false) => (
    <label htmlFor={id(k)} className="mb-2 block text-[0.95rem] font-medium">
      {text}
      {optional && <span className="ms-2 font-normal text-cocoa">({f.optional})</span>}
    </label>
  );
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${id(k)}-err`} className="mt-2 text-[0.9rem] text-[#8e3328]">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Fields, hint?: string) => ({
    id: id(k),
    name: k,
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": [errors[k] ? `${id(k)}-err` : "", hint ? `${id(k)}-hint` : ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <section id="book" aria-labelledby="book-heading" className="section-y">
      <div className="frame">
        <Reveal>
          <h2 id="book-heading" className="h-section max-w-[16ch] md:max-w-none">
            {t.booking.title}
          </h2>
        </Reveal>
      </div>
      <div className="frame mt-12 grid gap-14 md:mt-16 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
        {/* Left: invitation and direct contact */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <Reveal delay={0.08}>
              <p className="lede max-w-[30rem]">{t.booking.support}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-9">
                <a href={clinic.phone.tel} className="btn btn-tint">
                  <Phone size={18} strokeWidth={1.5} aria-hidden />
                  <span>{t.booking.call}</span>
                </a>
              </div>
              <p className="mt-6 max-w-[30rem] text-[1rem] text-cocoa">{t.booking.orForm}</p>
            </Reveal>
          </div>
        </div>

        {/* Right: the form */}
        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <div className="bg-cream p-6 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                {status !== "done" ? (
                  <m.form
                    key="form"
                    ref={formRef}
                    noValidate
                    onSubmit={onSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    aria-describedby={`${uid}-confirm`}
                  >
                    {attempted && errorCount > 0 && (
                      <p role="alert" className="mb-6 bg-[#f4e1dc] px-4 py-3 text-[0.95rem] text-[#7a2c22]">
                        {t.booking.errors.summary}
                      </p>
                    )}
                    {/* Spam trap: hidden from people and screen readers, filled in only by bots. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                      <label>
                        Company
                        <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
                      </label>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        {label("name", f.name)}
                        <input {...a11y("name")} className="field" type="text" autoComplete="name" value={fields.name} onChange={update("name")} />
                        {err("name")}
                      </div>
                      <div className="sm:col-span-2">
                        {label("phone", f.phone)}
                        <input
                          {...a11y("phone", f.phoneHint)}
                          className="field"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          style={{ textAlign: lang === "ar" ? "right" : "left" }}
                          value={fields.phone}
                          onChange={update("phone")}
                        />
                        <p id={`${id("phone")}-hint`} className="mt-2 text-[0.88rem] text-cocoa">
                          {f.phoneHint}
                        </p>
                        {err("phone")}
                      </div>
                      <div className="sm:col-span-2">
                        {label("treatment", f.treatment)}
                        <select {...a11y("treatment")} className="field" value={fields.treatment} onChange={update("treatment")}>
                          <option value="" disabled>
                            {f.treatmentPlaceholder}
                          </option>
                          {treatments.map((x) => (
                            <option key={x.id} value={x.id}>
                              {t.treatments.items[x.id].name}
                            </option>
                          ))}
                          <option value="not-sure">{f.notSure}</option>
                        </select>
                        {err("treatment")}
                      </div>
                      <div>
                        {label("date", f.date)}
                        <input {...a11y("date")} className="field" type="date" min={minDate} value={fields.date} onChange={update("date")} />
                        {err("date")}
                      </div>
                      <div>
                        {label("time", f.time)}
                        <select {...a11y("time")} className="field" value={fields.time} onChange={update("time")}>
                          <option value="" disabled>
                            {f.timePlaceholder}
                          </option>
                          {f.times.map((x) => (
                            <option key={x.value} value={x.value}>
                              {x.label}
                            </option>
                          ))}
                        </select>
                        {err("time")}
                      </div>
                      <div className="sm:col-span-2">
                        {label("message", f.message, true)}
                        <textarea
                          {...a11y("message", f.messageHint)}
                          className="field min-h-[7.5rem] resize-y"
                          rows={4}
                          maxLength={600}
                          value={fields.message}
                          onChange={update("message")}
                        />
                        <p id={`${id("message")}-hint`} className="mt-2 text-[0.88rem] text-cocoa">
                          {f.messageHint}
                        </p>
                      </div>
                    </div>


                    {sendError && (
                      <p role="alert" className="mt-8 bg-[#f4e1dc] px-4 py-3 text-[0.95rem] text-[#7a2c22]">
                        {t.booking.errors.send}
                      </p>
                    )}
                    <button type="submit" className="btn btn-dark mt-8 w-full sm:w-auto" disabled={status === "sending"} aria-busy={status === "sending"}>
                      {status === "sending" ? f.sending : f.submit}
                      {status !== "sending" && <ArrowRight className="arrow" size={18} strokeWidth={1.5} aria-hidden />}
                    </button>
                    <p id={`${uid}-confirm`} className="mt-5 text-[0.95rem] font-medium">
                      {f.confirmNote}
                    </p>
                    <p className="mt-1 text-[0.9rem] text-cocoa">{f.privacy}</p>
                  </m.form>
                ) : (
                  <m.div
                    key="done"
                    ref={successRef}
                    tabIndex={-1}
                    role="status"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="outline-none"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center bg-cocoa text-ivory" aria-hidden>
                      <Check size={22} strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 font-display text-[clamp(2rem,3vw,2.75rem)] leading-tight">{t.booking.success.title}</h3>
                    <p className="mt-4 max-w-[32rem] text-[1.0625rem]">{t.booking.success.body}</p>
                    {sent && (
                      <dl className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 bg-ivory p-5 text-[0.98rem]">
                        <dt className="text-cocoa">{f.treatment}</dt>
                        <dd>{treatmentLabel(sent.treatment)}</dd>
                        <dt className="text-cocoa">{f.date}</dt>
                        <dd>{dateLabel(sent.date)}</dd>
                        <dt className="text-cocoa">{f.time}</dt>
                        <dd>{timeLabel(sent.time)}</dd>
                      </dl>
                    )}
                    <button type="button" onClick={reset} className="link-arrow mt-7 inline-flex items-center gap-2 py-2 text-[0.975rem] font-medium">
                      <span className="link-draw">{t.booking.success.again}</span>
                      <ArrowRight className="arrow" size={16} strokeWidth={1.5} aria-hidden />
                    </button>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
