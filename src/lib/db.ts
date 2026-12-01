/**
 * Bookings storage: one SQLite file on the server (Node's built-in node:sqlite, no extra dependency).
 * The file lives at DATABASE_PATH, or ./data/soul.db by default. Back it up like any other file.
 * Server-only: never import this from a client component.
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type { Booking, BookingPatch, NewBooking } from "./bookings";

type Row = {
  id: number;
  created_at: string;
  updated_at: string;
  source: string;
  lang: string;
  name: string;
  phone: string;
  treatment: string;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string;
  status: string;
  appointment_date: string | null;
  appointment_time: string | null;
  notes: string;
};

const globalForDb = globalThis as unknown as { soulDb?: DatabaseSync };

function db(): DatabaseSync {
  if (globalForDb.soulDb) return globalForDb.soulDb;
  const file = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "soul.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const conn = new DatabaseSync(file);
  conn.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      source TEXT NOT NULL,
      lang TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      treatment TEXT NOT NULL,
      preferred_date TEXT,
      preferred_time TEXT,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      appointment_date TEXT,
      appointment_time TEXT,
      notes TEXT NOT NULL DEFAULT ''
    );
  `);
  globalForDb.soulDb = conn;
  return conn;
}

const toBooking = (r: Row): Booking => ({
  id: r.id,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  source: r.source as Booking["source"],
  lang: r.lang as Booking["lang"],
  name: r.name,
  phone: r.phone,
  treatment: r.treatment,
  preferredDate: r.preferred_date,
  preferredTime: r.preferred_time as Booking["preferredTime"],
  message: r.message,
  status: r.status as Booking["status"],
  appointmentDate: r.appointment_date,
  appointmentTime: r.appointment_time,
  notes: r.notes,
});

export function listBookings(): Booking[] {
  const rows = db().prepare("SELECT * FROM bookings ORDER BY created_at DESC, id DESC").all() as unknown as Row[];
  return rows.map(toBooking);
}

export function getBooking(id: number): Booking | null {
  const row = db().prepare("SELECT * FROM bookings WHERE id = ?").get(id) as unknown as Row | undefined;
  return row ? toBooking(row) : null;
}

export function createBooking(b: NewBooking): Booking {
  const now = new Date().toISOString();
  const res = db()
    .prepare(
      `INSERT INTO bookings (created_at, updated_at, source, lang, name, phone, treatment, preferred_date,
        preferred_time, message, status, appointment_date, appointment_time, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      now,
      now,
      b.source,
      b.lang,
      b.name,
      b.phone,
      b.treatment,
      b.preferredDate,
      b.preferredTime,
      b.message,
      b.status,
      b.appointmentDate,
      b.appointmentTime,
      b.notes,
    );
  return getBooking(Number(res.lastInsertRowid))!;
}

const COLUMNS: Record<keyof BookingPatch, string> = {
  status: "status",
  appointmentDate: "appointment_date",
  appointmentTime: "appointment_time",
  notes: "notes",
};

export function updateBooking(id: number, patch: BookingPatch): Booking | null {
  const keys = (Object.keys(patch) as (keyof BookingPatch)[]).filter((k) => k in COLUMNS);
  if (keys.length) {
    const sets = keys.map((k) => `${COLUMNS[k]} = ?`).join(", ");
    db()
      .prepare(`UPDATE bookings SET ${sets}, updated_at = ? WHERE id = ?`)
      .run(...keys.map((k) => patch[k] ?? null), new Date().toISOString(), id);
  }
  return getBooking(id);
}

export function deleteBooking(id: number): boolean {
  return Number(db().prepare("DELETE FROM bookings WHERE id = ?").run(id).changes) > 0;
}
