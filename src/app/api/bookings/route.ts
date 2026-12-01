import { parseWebsiteBooking } from "@/lib/bookings";
import { createBooking } from "@/lib/db";
import { allow, clientIp, json, readJson, sameOrigin } from "@/lib/http";

/** Public: the website's booking form saves each request here before opening WhatsApp. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  if (!allow(`book:${clientIp(req)}`, 5, 10 * 60_000)) return json({ error: "Too many requests" }, 429);
  const body = await readJson(req, 8_000);
  if (!body) return json({ error: "Bad request" }, 400);
  // Honeypot: a hidden field people never fill in. Bots get a normal-looking answer and nothing is saved.
  if (typeof body.company === "string" && body.company.trim()) return json({ ok: true }, 201);
  const parsed = parseWebsiteBooking(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  const booking = createBooking(parsed.value);
  return json({ ok: true, id: booking.id }, 201);
}
