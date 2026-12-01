import { parseAdminBooking } from "@/lib/bookings";
import { createBooking, listBookings } from "@/lib/db";
import { adminGuard, json, readJson } from "@/lib/http";

export async function GET(req: Request) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  return json({ bookings: listBookings() });
}

/** A booking added by the team, e.g. after a phone call. */
export async function POST(req: Request) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  const body = await readJson(req);
  if (!body) return json({ error: "Bad request" }, 400);
  const parsed = parseAdminBooking(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  return json({ booking: createBooking(parsed.value) }, 201);
}
