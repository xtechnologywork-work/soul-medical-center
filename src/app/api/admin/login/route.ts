import { cookies } from "next/headers";
import { checkCredentials, newSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { allow, clientIp, json, readJson, sameOrigin } from "@/lib/http";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  if (!allow(`login:${clientIp(req)}`, 10, 15 * 60_000)) {
    return json({ error: "Too many attempts. Wait 15 minutes and try again." }, 429);
  }
  const body = await readJson(req, 2_000);
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!checkCredentials(username, password)) return json({ error: "Wrong username or password." }, 401);
  const session = newSession();
  (await cookies()).set(SESSION_COOKIE, session.value, sessionCookieOptions(session.maxAge));
  return json({ ok: true });
}
