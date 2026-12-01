/**
 * Booking types, labels and validation shared by the website form, the API and the admin dashboard.
 * No server-only imports here: the admin dashboard uses these in the browser too.
 */
import { treatments } from "@/content/clinic";
import { dictionaries } from "@/content/dictionary";

export const STATUSES = ["new", "confirmed", "done", "cancelled"] as const;
export type Status = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  confirmed: "Confirmed",
  done: "Done",
  cancelled: "Cancelled",
};

export const SLOTS = ["morning", "afternoon", "evening"] as const;
export type Slot = (typeof SLOTS)[number];
export const SLOT_LABEL: Record<Slot, string> = { morning: "Morning", afternoon: "Afternoon", evening: "Evening" };

const en = dictionaries.en.treatments.items as Record<string, { name: string }>;
export const TREATMENT_IDS = [...treatments.map((t) => t.id as string), "not-sure"];
export const treatmentLabel = (id: string) => (id === "not-sure" ? "Not sure yet" : en[id]?.name ?? id);

export type Booking = {
  id: number;
  createdAt: string;
  updatedAt: string;
  source: "website" | "admin";
  lang: "en" | "ar";
  name: string;
  phone: string;
  treatment: string;
  preferredDate: string | null;
  preferredTime: Slot | null;
  message: string;
  status: Status;
  appointmentDate: string | null;
  appointmentTime: string | null;
  notes: string;
};

export type NewBooking = Omit<Booking, "id" | "createdAt" | "updatedAt">;
export type BookingPatch = Partial<Pick<Booking, "status" | "appointmentDate" | "appointmentTime" | "notes">>;

export const normalisePhone = (v: string) => v.replace(/[\s\-().]/g, "");
const PHONE_RE = /^(\+|00)?\d{8,15}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Digits for a wa.me link. Qatar numbers written locally (8 digits) get the 974 country code. */
export const whatsappDigits = (phone: string) => {
  let d = normalisePhone(phone).replace(/^\+/, "").replace(/^00/, "");
  if (d.length === 8) d = `974${d}`;
  return d;
};

/** The day a booking sits on in the calendar: the confirmed appointment, else the day the patient asked for. */
export const bookingDay = (b: Booking) => b.appointmentDate ?? b.preferredDate;

const isDate = (v: unknown): v is string => typeof v === "string" && DATE_RE.test(v) && !Number.isNaN(Date.parse(v));
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

/** A request sent from the public booking form. */
export function parseWebsiteBooking(input: Record<string, unknown>): Result<NewBooking> {
  const name = str(input.name, 100);
  const phone = str(input.phone, 30);
  const treatment = str(input.treatment, 40);
  const date = input.date;
  const time = input.time;
  if (name.length < 2) return { ok: false, error: "name" };
  if (!PHONE_RE.test(normalisePhone(phone))) return { ok: false, error: "phone" };
  if (!TREATMENT_IDS.includes(treatment)) return { ok: false, error: "treatment" };
  if (!isDate(date)) return { ok: false, error: "date" };
  // A day of slack either side of "today" covers visitors in other time zones.
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  if (date < yesterday) return { ok: false, error: "date" };
  if (!SLOTS.includes(time as Slot)) return { ok: false, error: "time" };
  return {
    ok: true,
    value: {
      source: "website",
      lang: input.lang === "ar" ? "ar" : "en",
      name,
      phone,
      treatment,
      preferredDate: date,
      preferredTime: time as Slot,
      message: str(input.message, 1000),
      status: "new",
      appointmentDate: null,
      appointmentTime: null,
      notes: "",
    },
  };
}

/** A booking the team adds by hand, e.g. after a phone call. */
export function parseAdminBooking(input: Record<string, unknown>): Result<NewBooking> {
  const name = str(input.name, 100);
  const phone = str(input.phone, 30);
  const treatment = str(input.treatment, 40) || "not-sure";
  if (name.length < 2) return { ok: false, error: "Enter the patient's name." };
  if (!PHONE_RE.test(normalisePhone(phone))) return { ok: false, error: "Enter a valid phone number." };
  if (!TREATMENT_IDS.includes(treatment)) return { ok: false, error: "Choose a treatment." };
  const patch = parsePatch(input);
  if (!patch.ok) return patch;
  const appointmentDate = patch.value.appointmentDate ?? null;
  return {
    ok: true,
    value: {
      source: "admin",
      lang: "en",
      name,
      phone,
      treatment,
      preferredDate: null,
      preferredTime: null,
      message: "",
      status: patch.value.status ?? (appointmentDate ? "confirmed" : "new"),
      appointmentDate,
      appointmentTime: patch.value.appointmentTime ?? null,
      notes: patch.value.notes ?? "",
    },
  };
}

/** Changes the team makes to a booking. Only the keys present are changed. */
export function parsePatch(input: Record<string, unknown>): Result<BookingPatch> {
  const out: BookingPatch = {};
  if ("status" in input) {
    if (!STATUSES.includes(input.status as Status)) return { ok: false, error: "Unknown status." };
    out.status = input.status as Status;
  }
  if ("appointmentDate" in input) {
    const v = input.appointmentDate;
    if (v === null || v === "") out.appointmentDate = null;
    else if (isDate(v)) out.appointmentDate = v;
    else return { ok: false, error: "Enter a valid appointment date." };
  }
  if ("appointmentTime" in input) {
    const v = input.appointmentTime;
    if (v === null || v === "") out.appointmentTime = null;
    else if (typeof v === "string" && TIME_RE.test(v)) out.appointmentTime = v;
    else return { ok: false, error: "Enter a valid appointment time." };
  }
  if ("notes" in input) out.notes = str(input.notes, 4000);
  return { ok: true, value: out };
}
