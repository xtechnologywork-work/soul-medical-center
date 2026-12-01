"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Check, Copy, Phone } from "lucide-react";
import { clinic, treatments, whatsappLink } from "@/content/clinic";
import { useSite } from "./SiteContext";
import { EASE, Reveal } from "./Reveal";
import { WhatsAppIcon } from "./icons";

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
  const [copied, setCopied] = useState(false);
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

  const message = useMemo(() => {
    const m = t.booking.message;
    const lines = [m.greeting, ""];
    if (fields.name.trim()) lines.push(`${m.name}: ${fields.name.trim()}`);
    if (fields.phone.trim()) lines.push(`${m.phone}: ${fields.phone.trim()}`);
    if (fields.treatment) lines.push(`${m.treatment}: ${treatmentLabel(fields.treatment)}`);
    if (fields.date) lines.push(`${m.date}: ${dateLabel(fields.date)}`);
    if (fields.time) lines.push(`${m.time}: ${timeLabel(fields.time)}`);
    if (fields.message.trim()) lines.push(`${m.note}: ${fields.message.trim()}`);
    lines.push("", m.closing);
    return lines.join("\n");
  }, [fields, t, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const hasContent = Object.values(fields).some((v) => v.trim() !== "");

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

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const errs = validate(fields);
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof Fields)[])[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    setStatus("sending");
    const win = window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    // Some browsers return null with noopener even on success; the success panel always offers a direct link.
    void win;
    window.setTimeout(() => {
      setStatus("done");
      window.setTimeout(() => successRef.current?.focus(), 50);
    }, 400);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable: the message is still visible to select manually */
    }
  };

  const reset = () => {
    setFields({ name: "", phone: "", treatment: "", date: "", time: "", message: "" });
    setTreatment("");
    setErrors({});
    setAttempted(false);
    setStatus("idle");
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
        {/* Left: invitation, direct contact, live message preview */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <Reveal delay={0.08}>
              <p className="lede max-w-[30rem]">{t.booking.support}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <a href={clinic.phone.tel} className="btn btn-tint justify-start sm:justify-center">
                  <Phone size={18} strokeWidth={1.5} aria-hidden />
                  <span>{t.booking.call}</span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-tint justify-start sm:justify-center">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  <span>{t.booking.whatsapp}</span>
                </a>
              </div>
              <p className="mt-6 max-w-[30rem] text-[1rem] text-cocoa">{t.booking.orForm}</p>
            </Reveal>

            {/* Live preview of the WhatsApp message */}
            <Reveal delay={0.2} className="mt-10 hidden md:block">
              <MessagePreview title={t.booking.preview.title} empty={t.booking.preview.empty} text={hasContent ? message : ""} />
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

                    <div className="mt-8 md:hidden">
                      <MessagePreview title={t.booking.preview.title} empty={t.booking.preview.empty} text={hasContent ? message : ""} />
                    </div>

                    <button type="submit" className="btn btn-dark mt-9 w-full sm:w-auto" disabled={status === "sending"} aria-busy={status === "sending"}>
                      <WhatsAppIcon className="h-5 w-5" />
                      {status === "sending" ? f.sending : f.submit}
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
                    <p className="mt-3 max-w-[32rem] text-[0.95rem] font-medium">{f.confirmNote}</p>
                    <pre className="mt-7 whitespace-pre-wrap bg-ivory p-5 font-sans text-[0.95rem] leading-relaxed" dir="auto">
                      {message}
                    </pre>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                        <WhatsAppIcon className="h-5 w-5" />
                        {t.booking.success.reopen}
                      </a>
                      <button type="button" onClick={copy} className="btn btn-light">
                        {copied ? <Check size={18} strokeWidth={1.5} aria-hidden /> : <Copy size={18} strokeWidth={1.5} aria-hidden />}
                        {copied ? t.booking.success.copied : t.booking.success.copy}
                      </button>
                      <button type="button" onClick={reset} className="link-arrow inline-flex items-center gap-2 px-2 py-3 text-[0.975rem] font-medium">
                        <span className="link-draw">{t.booking.success.again}</span>
                        <ArrowRight className="arrow" size={16} strokeWidth={1.5} aria-hidden />
                      </button>
                    </div>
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

function MessagePreview({ title, empty, text }: { title: string; empty: string; text: string }) {
  return (
    <div className="bg-cream p-6">
      <p className="flex items-center gap-2 text-[0.95rem] font-medium">
        <WhatsAppIcon className="h-[18px] w-[18px] text-cocoa" />
        {title}
      </p>
      <div className="mt-4 bg-ivory p-5">
        {text ? (
          <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed" dir="auto">
            {text}
          </p>
        ) : (
          <p className="text-[0.95rem] text-cocoa">{empty}</p>
        )}
      </div>
    </div>
  );
}
