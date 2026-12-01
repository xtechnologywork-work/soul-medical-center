import { parsePatch } from "@/lib/bookings";
import { deleteBooking, updateBooking } from "@/lib/db";
import { adminGuard, json, readJson } from "@/lib/http";

type Ctx = { params: Promise<{ id: string }> };

const toId = (v: string) => (/^\d+$/.test(v) ? Number(v) : null);

export async function PATCH(req: Request, { params }: Ctx) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id) return json({ error: "Not found" }, 404);
  const body = await readJson(req);
  if (!body) return json({ error: "Bad request" }, 400);
  const parsed = parsePatch(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  const booking = updateBooking(id, parsed.value);
  return booking ? json({ booking }) : json({ error: "Not found" }, 404);
}

export async function DELETE(req: Request, { params }: Ctx) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  const id = toId((await params).id);
  if (!id || !deleteBooking(id)) return json({ error: "Not found" }, 404);
  return json({ ok: true });
}
