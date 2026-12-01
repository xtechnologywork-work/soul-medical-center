"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Phone, Plus, Search, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { dictionaries } from "@/content/dictionary";
import {
  type Booking,
  bookingDay,
  SLOT_LABEL,
  STATUS_LABEL,
  STATUSES,
  type Status,
  TREATMENT_IDS,
  treatmentLabel,
  whatsappDigits,
} from "@/lib/bookings";

/* ---------- dates ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const isoOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayIso = () => isoOf(new Date());
const parseIso = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (iso: string, n: number) => {
  const d = parseIso(iso);
  d.setDate(d.getDate() + n);
  return isoOf(d);
};
const fmtDay = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" }).format(parseIso(iso));
const fmtLongDay = (iso: string, lang: "en" | "ar" = "en") =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-QA-u-nu-latn" : "en-GB", { weekday: "long", day: "numeric", month: "long" }).format(
    parseIso(iso),
  );
const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};
const fmtReceived = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(iso));

/** Sort key within a day: the set time, else the middle of the requested part of the day. */
const SLOT_TIME = { morning: "10:00", afternoon: "14:00", evening: "18:00" } as const;
const timeKey = (b: Booking) => b.appointmentTime ?? (b.preferredTime ? SLOT_TIME[b.preferredTime] : "23:59");

function whenText(b: Booking): string {
  if (b.appointmentDate) return `${fmtDay(b.appointmentDate)}${b.appointmentTime ? `, ${fmtTime(b.appointmentTime)}` : ""}`;
  if (b.preferredDate) return `Asked for ${fmtDay(b.preferredDate)}${b.preferredTime ? `, ${SLOT_LABEL[b.preferredTime].toLowerCase()}` : ""}`;
  return "No date yet";
}

/* ---------- WhatsApp message from the team to the patient ---------- */

function patientMessage(b: Booking): string {
  const lang = b.lang;
  const tr = b.treatment === "not-sure" ? "" : (dictionaries[lang].treatments.items as Record<string, { name: string }>)[b.treatment]?.name ?? "";
  if (b.status === "confirmed" && b.appointmentDate) {
    const day = fmtLongDay(b.appointmentDate, lang);
    const time = b.appointmentTime ? fmtTime(b.appointmentTime) : "";
    if (lang === "ar") {
      return `مرحبًا ${b.name}، معك مركز سول الطبي. تم تأكيد موعدك${tr ? ` لـ${tr}` : ""} يوم ${day}${time ? ` الساعة ${time}` : ""}. راسلنا هنا إذا احتجت إلى تغييره.`;
    }
    return `Hello ${b.name}, this is Soul Medical Center. Your appointment${tr ? ` for ${tr}` : ""} is confirmed for ${day}${time ? ` at ${time}` : ""}. Reply here if you need to change it.`;
  }
  return lang === "ar"
    ? `مرحبًا ${b.name}، معك مركز سول الطبي بخصوص طلب موعدك.`
    : `Hello ${b.name}, this is Soul Medical Center about your appointment request.`;
}

/* ---------- api ---------- */

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  const body = await res.json().catch(() => ({}));
  if (res.status === 401) {
    window.location.reload();
    throw new Error("Signed out");
  }
  if (!res.ok) throw new Error(body.error ?? "Something went wrong. Try again.");
  return body as T;
}

function StatusLabel({ status }: { status: Status }) {
  return (
    <span className="a-status" data-s={status}>
      {STATUS_LABEL[status]}
    </span>
  );
}

type Filter = "all" | Status;

/* ---------- dashboard ---------- */

export function Dashboard({ initial }: { initial: Booking[] }) {
  const router = useRouter();
  const [bookings, setBookings] = useState(initial);
  const [filter, setFilter] = useState<Filter>(() => (initial.some((b) => b.status === "new") ? "new" : "all"));
  const [query, setQuery] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [today, setToday] = useState(todayIso);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [view, setView] = useState<"list" | "calendar">("list");
  const [panel, setPanel] = useState<number | "new" | null>(null);

  const reload = useCallback(async () => {
    try {
      const { bookings } = await api<{ bookings: Booking[] }>("/api/admin/bookings/");
      setBookings(bookings);
      setToday(todayIso());
    } catch {
      /* keep what is on screen; the next refresh tries again */
    }
  }, []);

  // New website bookings show up without reloading the page.
  useEffect(() => {
    const id = window.setInterval(reload, 60_000);
    const onVisible = () => document.visibilityState === "visible" && reload();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [reload]);

  const counts = useMemo(() => {
    const c = { all: bookings.length, new: 0, confirmed: 0, done: 0, cancelled: 0 } as Record<Filter, number>;
    bookings.forEach((b) => (c[b.status] += 1));
    return c;
  }, [bookings]);
  const weekEnd = addDays(today, 6);
  const todayCount = bookings.filter((b) => b.status === "confirmed" && b.appointmentDate === today).length;
  const weekCount = bookings.filter(
    (b) => b.status === "confirmed" && b.appointmentDate && b.appointmentDate >= today && b.appointmentDate <= weekEnd,
  ).length;

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    let list = bookings.filter((b) => filter === "all" || b.status === filter);
    if (day) list = list.filter((b) => bookingDay(b) === day);
    if (q) list = list.filter((b) => b.name.toLowerCase().includes(q) || (digits && b.phone.replace(/\D/g, "").includes(digits)));
    if (day) return [...list].sort((a, b) => timeKey(a).localeCompare(timeKey(b)));
    if (filter === "confirmed") {
      return [...list].sort((a, b) => `${bookingDay(a)}${timeKey(a)}`.localeCompare(`${bookingDay(b)}${timeKey(b)}`));
    }
    return list;
  }, [bookings, filter, day, query]);

  const selected = typeof panel === "number" ? bookings.find((b) => b.id === panel) ?? null : null;

  const onSaved = (b: Booking) =>
    setBookings((list) => (list.some((x) => x.id === b.id) ? list.map((x) => (x.id === b.id ? b : x)) : [b, ...list]));
  const onDeleted = (id: number) => {
    setBookings((list) => list.filter((x) => x.id !== id));
    setPanel(null);
  };

  const logout = async () => {
    await fetch("/api/admin/logout/", { method: "POST" }).catch(() => {});
    router.refresh();
  };

  const pickDay = (iso: string | null) => {
    setDay(iso);
    if (iso) {
      setFilter("all");
      setView("list");
    }
  };
  const showFilter = (f: Filter) => {
    setFilter(f);
    setDay(null);
    setView("list");
  };

  const stats = [
    { label: "New requests", value: counts.new, note: counts.new ? "Waiting for a reply" : "All answered", onClick: () => showFilter("new"), accent: true },
    { label: "Today", value: todayCount, note: todayCount === 1 ? "Confirmed appointment" : "Confirmed appointments", onClick: () => pickDay(today) },
    { label: "Next 7 days", value: weekCount, note: weekCount === 1 ? "Confirmed appointment" : "Confirmed appointments", onClick: () => showFilter("confirmed") },
  ];

  return (
    <div className="min-h-[100svh]">
      <header className="sticky top-0 z-20 border-b border-[var(--a-hair)] bg-[var(--a-canvas)]">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
          <p className="flex items-baseline gap-3">
            <span className="font-display text-[1.45rem] leading-none tracking-[0.18em]">SOUL</span>
            <span className="a-muted hidden text-[15px] sm:inline">Bookings</span>
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setPanel("new")} className="a-btn a-btn-accent a-btn-sm">
              <Plus size={17} strokeWidth={2} aria-hidden />
              Add booking
            </button>
            <button type="button" onClick={logout} className="a-btn a-btn-grey a-btn-sm">
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
        <h1 className="a-display text-[2.25rem] sm:text-[2.75rem]">Bookings</h1>
        <p className="a-muted mt-1 text-[17px]">{fmtLongDay(today)}</p>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {stats.map((s) => (
            <button key={s.label} type="button" onClick={s.onClick} className="a-card p-3.5 text-start transition-transform active:scale-[0.98] sm:p-5">
              <span className="block text-[13px] font-semibold sm:text-[15px]">{s.label}</span>
              <span className={`a-num a-display mt-1 block text-[2rem] sm:text-[2.6rem] ${s.accent ? "text-[var(--a-accent)]" : ""}`}>{s.value}</span>
              <span className="a-muted mt-0.5 hidden text-[14px] sm:block">{s.note}</span>
            </button>
          ))}
        </div>

        {/* Phone: one view at a time */}
        <div className="a-seg mt-6 flex w-full lg:hidden" role="tablist" aria-label="View">
          {(["list", "calendar"] as const).map((v) => (
            <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => setView(v)} className="flex-1 justify-center">
              {v === "list" ? "List" : "Calendar"}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
          {/* ---------- list ---------- */}
          <section aria-labelledby="list-heading" className={`min-w-0 ${view === "list" ? "" : "hidden lg:block"}`}>
            <h2 id="list-heading" className="sr-only">
              Booking list
            </h2>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="no-scrollbar -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
                <div className="a-seg" role="tablist" aria-label="Show">
                  {(["all", ...STATUSES] as Filter[]).map((f) => (
                    <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}>
                      {f === "all" ? "All" : STATUS_LABEL[f]}
                      <span className="a-count a-num">{counts[f]}</span>
                    </button>
                  ))}
                </div>
              </div>
              <label className="relative block md:w-60">
                <span className="sr-only">Search by name or phone</span>
                <Search size={17} strokeWidth={2} className="a-muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="a-input a-input-search" />
              </label>
            </div>

            {day && (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[var(--a-accent-soft)] px-4 py-2.5 text-[15px]">
                <span>
                  Showing <strong className="font-semibold">{fmtLongDay(day)}</strong>
                </span>
                <button type="button" onClick={() => setDay(null)} className="a-link font-medium">
                  All days
                </button>
              </div>
            )}

            <div className="a-card mt-3 overflow-hidden">
              {shown.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <p className="a-title text-[1.35rem]">{bookings.length === 0 ? "No bookings yet" : "No matches"}</p>
                  <p className="a-muted mx-auto mt-2 max-w-[26rem] text-[16px]">
                    {bookings.length === 0
                      ? "Website bookings appear here as they come in. To record a phone booking, use Add booking."
                      : "Try another filter, or clear the search."}
                  </p>
                  {bookings.length === 0 && (
                    <button type="button" onClick={() => setPanel("new")} className="a-btn a-btn-accent mt-6">
                      <Plus size={18} strokeWidth={2} aria-hidden /> Add booking
                    </button>
                  )}
                </div>
              ) : (
                <ul>
                  {shown.map((b) => (
                    <li key={b.id} className="a-row">
                      <button
                        type="button"
                        onClick={() => setPanel(b.id)}
                        className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 px-5 py-3.5 text-start md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.4fr)_6.5rem]"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[17px] font-semibold">{b.name}</span>
                          <span className="a-muted a-num block text-[15px]" dir="ltr">
                            {b.phone}
                          </span>
                        </span>
                        <span className="row-span-2 self-center md:order-last md:row-span-1">
                          <StatusLabel status={b.status} />
                        </span>
                        <span className="a-muted truncate text-[15px] md:text-[16px] md:text-[var(--a-ink)]">
                          {treatmentLabel(b.treatment)}
                          <span className="md:hidden"> · {whenText(b)}</span>
                        </span>
                        <span className="hidden text-[16px] md:block">{whenText(b)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* ---------- calendar ---------- */}
          <aside aria-label="Calendar" className={`min-w-0 ${view === "calendar" ? "" : "hidden lg:block"}`}>
            <div className="grid gap-4 lg:sticky lg:top-20">
              <Calendar month={month} onMonth={setMonth} bookings={bookings} today={today} selected={day} onSelect={pickDay} />
              <Agenda iso={day ?? today} today={today} bookings={bookings} onOpen={setPanel} />
            </div>
          </aside>
        </div>
      </main>

      <Sheet open={panel !== null} onClose={() => setPanel(null)}>
        {panel === "new" ? (
          <NewBooking
            onCreated={(b) => {
              onSaved(b);
              setPanel(b.id);
            }}
            onClose={() => setPanel(null)}
          />
        ) : selected ? (
          <BookingDetails key={selected.id} booking={selected} onSaved={onSaved} onDeleted={onDeleted} onClose={() => setPanel(null)} />
        ) : null}
      </Sheet>
    </div>
  );
}

/* ---------- calendar ---------- */

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function Calendar({
  month,
  onMonth,
  bookings,
  today,
  selected,
  onSelect,
}: {
  month: Date;
  onMonth: (d: Date) => void;
  bookings: Booking[];
  today: string;
  selected: string | null;
  onSelect: (iso: string | null) => void;
}) {
  const byDay = useMemo(() => {
    const map = new Map<string, { confirmed: number; open: number }>();
    bookings.forEach((b) => {
      const d = bookingDay(b);
      if (!d || b.status === "cancelled") return;
      const e = map.get(d) ?? { confirmed: 0, open: 0 };
      if (b.status === "new") e.open += 1;
      else e.confirmed += 1;
      map.set(d, e);
    });
    return map;
  }, [bookings]);

  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const start = new Date(first);
    start.setDate(1 - first.getDay());
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [month]);

  const title = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(month);
  const shift = (n: number) => onMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  const goToday = () => {
    const d = new Date();
    onMonth(new Date(d.getFullYear(), d.getMonth(), 1));
    onSelect(today);
  };

  return (
    <div className="a-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="a-title text-[1.3rem]">{title}</h2>
        <div className="flex items-center gap-0.5">
          <button type="button" onClick={goToday} className="a-link h-9 px-2.5 text-[15px] font-medium">
            Today
          </button>
          <button type="button" onClick={() => shift(-1)} aria-label="Previous month" className="a-icon-btn">
            <ChevronLeft size={19} aria-hidden />
          </button>
          <button type="button" onClick={() => shift(1)} aria-label="Next month" className="a-icon-btn">
            <ChevronRight size={19} aria-hidden />
          </button>
        </div>
      </div>

      <div className="a-muted mt-3 grid grid-cols-7 text-center text-[13px] font-semibold">
        {WEEKDAYS.map((w, i) => (
          <abbr key={i} title={WEEKDAY_NAMES[i]} className="pb-1 no-underline">
            {w}
          </abbr>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d) => {
          const iso = isoOf(d);
          const inMonth = d.getMonth() === month.getMonth();
          const info = byDay.get(iso);
          const total = (info?.confirmed ?? 0) + (info?.open ?? 0);
          const isSel = selected === iso;
          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelect(isSel ? null : iso)}
              aria-pressed={isSel}
              data-today={today === iso}
              data-out={!inMonth}
              aria-label={`${fmtLongDay(iso)}${total ? `, ${total} ${total === 1 ? "booking" : "bookings"}` : ""}`}
              className="a-day"
            >
              <span className="a-day-n">{d.getDate()}</span>
              <span className="a-day-dots" aria-hidden>
                {info?.confirmed ? <span className="bg-[var(--a-green)]" /> : null}
                {info?.open ? <span className="bg-[var(--a-accent)]" /> : null}
              </span>
            </button>
          );
        })}
      </div>
      <p className="a-muted mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--a-green)]" aria-hidden /> Confirmed
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--a-accent)]" aria-hidden /> New request
        </span>
      </p>
    </div>
  );
}

function Agenda({ iso, today, bookings, onOpen }: { iso: string; today: string; bookings: Booking[]; onOpen: (id: number) => void }) {
  const items = bookings
    .filter((b) => bookingDay(b) === iso && b.status !== "cancelled")
    .sort((a, b) => timeKey(a).localeCompare(timeKey(b)));
  return (
    <div className="a-card overflow-hidden">
      <h2 className="a-title px-5 pb-2 pt-4 text-[1.1rem]">{iso === today ? "Today" : fmtLongDay(iso)}</h2>
      {items.length === 0 ? (
        <p className="a-muted px-5 pb-5 text-[16px]">Nothing booked.</p>
      ) : (
        <ul className="pb-1">
          {items.map((b) => (
            <li key={b.id} className="a-row">
              <button type="button" onClick={() => onOpen(b.id)} className="grid w-full grid-cols-[4.75rem_minmax(0,1fr)] items-baseline gap-3 px-5 py-3 text-start">
                <span className="a-num text-[15px] font-semibold">
                  {b.appointmentTime ? fmtTime(b.appointmentTime) : b.preferredTime ? SLOT_LABEL[b.preferredTime] : "No time"}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[16px] font-medium">{b.name}</span>
                  <span className="mt-0.5 flex items-center gap-3 text-[14px]">
                    <span className="a-muted truncate">{treatmentLabel(b.treatment)}</span>
                    <StatusLabel status={b.status} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- side sheet ---------- */

function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="Booking" className="a-sheet">
      {open && children}
    </dialog>
  );
}

function SheetHeader({ title, sub, onClose }: { title: string; sub?: React.ReactNode; onClose: () => void }) {
  return (
    <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[var(--a-canvas)] px-5 pb-3 pt-5 sm:px-6">
      <div className="min-w-0">
        <h2 className="a-display truncate text-[1.85rem]">{title}</h2>
        {sub && <div className="a-muted mt-1 text-[15px]">{sub}</div>}
      </div>
      <button type="button" onClick={onClose} aria-label="Close" className="a-icon-btn shrink-0 bg-[var(--a-fill)]">
        <X size={18} strokeWidth={2} aria-hidden />
      </button>
    </div>
  );
}

function BookingDetails({
  booking: b,
  onSaved,
  onDeleted,
  onClose,
}: {
  booking: Booking;
  onSaved: (b: Booking) => void;
  onDeleted: (id: number) => void;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<Status>(b.status);
  const [date, setDate] = useState(b.appointmentDate ?? "");
  const [time, setTime] = useState(b.appointmentTime ?? "");
  const [notes, setNotes] = useState(b.notes);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const dirty = status !== b.status || date !== (b.appointmentDate ?? "") || time !== (b.appointmentTime ?? "") || notes !== b.notes;
  const touch = () => setSaved(false);

  const chooseStatus = (s: Status) => {
    setStatus(s);
    touch();
    // Confirming a request: start from the day the patient asked for.
    if (s === "confirmed" && !date && b.preferredDate) setDate(b.preferredDate);
  };

  const save = async () => {
    if (status === "confirmed" && !date) {
      setError("Add the appointment date to confirm.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { booking } = await api<{ booking: Booking }>(`/api/admin/bookings/${b.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ status, appointmentDate: date || null, appointmentTime: time || null, notes }),
      });
      onSaved(booking);
      setSaved(true);
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  };

  const remove = async () => {
    if (!window.confirm(`Delete ${b.name}'s booking? This can't be undone.`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/bookings/${b.id}/`, { method: "DELETE" });
      onDeleted(b.id);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  // Built from what is saved, so the patient never hears about unsaved changes.
  const wa = `https://wa.me/${whatsappDigits(b.phone)}?text=${encodeURIComponent(patientMessage(b))}`;

  return (
    <div className="flex min-h-full flex-col">
      <SheetHeader
        title={b.name}
        onClose={onClose}
        sub={
          <>
            {b.source === "website" ? "Booked on the website" : "Added by the team"} · {fmtReceived(b.createdAt)}
            {b.lang === "ar" ? " · Arabic" : ""}
          </>
        }
      />

      <div className="grid gap-5 px-5 pb-6 sm:px-6">
        <div className="grid grid-cols-2 gap-2">
          <a href={`tel:${b.phone.replace(/[^\d+]/g, "")}`} className="a-btn a-btn-grey">
            <Phone size={17} strokeWidth={2} aria-hidden /> Call
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="a-btn a-btn-grey">
            <WhatsAppIcon className="h-[17px] w-[17px]" /> WhatsApp
          </a>
        </div>

        <dl className="a-card grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 p-5 text-[16px]">
          <dt className="a-muted">Phone</dt>
          <dd className="a-num" dir="ltr">
            {b.phone}
          </dd>
          <dt className="a-muted">Treatment</dt>
          <dd>{treatmentLabel(b.treatment)}</dd>
          {b.preferredDate && (
            <>
              <dt className="a-muted">Asked for</dt>
              <dd>
                {fmtLongDay(b.preferredDate)}
                {b.preferredTime ? `, ${SLOT_LABEL[b.preferredTime].toLowerCase()}` : ""}
              </dd>
            </>
          )}
          {b.message && (
            <>
              <dt className="a-muted">Message</dt>
              <dd className="whitespace-pre-wrap break-words">{b.message}</dd>
            </>
          )}
        </dl>

        <div className="a-card grid gap-5 p-5">
          <fieldset>
            <legend className="a-label">Status</legend>
            <div className="a-seg flex w-full">
              {STATUSES.map((s) => (
                <button key={s} type="button" aria-pressed={status === s} onClick={() => chooseStatus(s)} className="flex-1 justify-center !px-1">
                  {STATUS_LABEL[s]}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="appt-date" className="a-label">
                Date
              </label>
              <input id="appt-date" type="date" className="a-input" value={date} onChange={(e) => (setDate(e.target.value), touch())} />
            </div>
            <div>
              <label htmlFor="appt-time" className="a-label">
                Time
              </label>
              <input id="appt-time" type="time" step={300} className="a-input" value={time} onChange={(e) => (setTime(e.target.value), touch())} />
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="a-label">
              Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              className="a-input"
              value={notes}
              onChange={(e) => (setNotes(e.target.value), touch())}
              placeholder="Visible to the team only"
            />
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 mt-auto bg-[var(--a-canvas)] px-5 pb-5 pt-3 sm:px-6">
        {error && (
          <p role="alert" className="mb-3 text-[15px] text-[var(--a-red)]">
            {error}
          </p>
        )}
        <div className="flex items-center gap-2">
          <button type="button" onClick={save} disabled={busy || !dirty} className="a-btn a-btn-accent flex-1">
            {busy ? "Saving…" : saved && !dirty ? "Saved" : "Save"}
          </button>
          <button type="button" onClick={remove} disabled={busy} className="a-btn text-[var(--a-red)] hover:bg-[#fdecea]">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function NewBooking({ onCreated, onClose }: { onCreated: (b: Booking) => void; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    setBusy(true);
    setError("");
    try {
      const { booking } = await api<{ booking: Booking }>("/api/admin/bookings/", { method: "POST", body: JSON.stringify(body) });
      onCreated(booking);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex min-h-full flex-col" noValidate>
      <SheetHeader title="Add booking" sub="For bookings made by phone or at reception." onClose={onClose} />
      <div className="px-5 pb-6 sm:px-6">
        <div className="a-card grid gap-5 p-5">
          <div>
            <label htmlFor="new-name" className="a-label">
              Name
            </label>
            <input id="new-name" name="name" className="a-input" autoComplete="off" required autoFocus />
          </div>
          <div>
            <label htmlFor="new-phone" className="a-label">
              Phone
            </label>
            <input id="new-phone" name="phone" type="tel" inputMode="tel" className="a-input" autoComplete="off" required dir="ltr" />
          </div>
          <div>
            <label htmlFor="new-treatment" className="a-label">
              Treatment
            </label>
            <select id="new-treatment" name="treatment" className="a-input" defaultValue="not-sure">
              {TREATMENT_IDS.map((id) => (
                <option key={id} value={id}>
                  {treatmentLabel(id)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-date" className="a-label">
                Date
              </label>
              <input id="new-date" name="appointmentDate" type="date" className="a-input" aria-describedby="new-date-hint" />
            </div>
            <div>
              <label htmlFor="new-time" className="a-label">
                Time
              </label>
              <input id="new-time" name="appointmentTime" type="time" step={300} className="a-input" />
            </div>
          </div>
          <p id="new-date-hint" className="a-muted -mt-2 text-[14px]">
            With a date, the booking is saved as confirmed. Without one, it waits as a new request.
          </p>
          <div>
            <label htmlFor="new-notes" className="a-label">
              Notes
            </label>
            <textarea id="new-notes" name="notes" rows={3} className="a-input" placeholder="Visible to the team only" />
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 mt-auto bg-[var(--a-canvas)] px-5 pb-5 pt-3 sm:px-6">
        {error && (
          <p role="alert" className="mb-3 text-[15px] text-[var(--a-red)]">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="a-btn a-btn-accent w-full">
          {busy ? "Saving…" : "Add booking"}
        </button>
      </div>
    </form>
  );
}
