/**
 * Admin login: one account set in environment variables, and a signed, httpOnly session cookie.
 * Changing ADMIN_USERNAME, ADMIN_PASSWORD or SESSION_SECRET signs everyone out.
 * Server-only.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "soul_admin";
export const SESSION_HOURS = 12;

function config() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!username || !password || !secret || secret.length < 32) {
    throw new Error(
      "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD and SESSION_SECRET (32+ characters) in .env.local — see .env.example.",
    );
  }
  return { username, password, secret };
}

const digest = (v: string) => createHash("sha256").update(v).digest();
const sameText = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export function checkCredentials(username: string, password: string): boolean {
  const c = config();
  const userOk = sameText(username, c.username);
  const passOk = sameText(password, c.password);
  return userOk && passOk;
}

function sign(expires: number): string {
  const c = config();
  return createHmac("sha256", `${c.secret}\0${c.username}\0${c.password}`).update(String(expires)).digest("base64url");
}

export function newSession() {
  const maxAge = SESSION_HOURS * 3600;
  const expires = Date.now() + maxAge * 1000;
  return { value: `${expires}.${sign(expires)}`, maxAge };
}

export function verifySession(value: string | undefined): boolean {
  if (!value) return false;
  const [exp, sig] = value.split(".");
  const expires = Number(exp);
  if (!expires || expires < Date.now() || !sig) return false;
  const want = Buffer.from(sign(expires));
  const got = Buffer.from(sig);
  return want.length === got.length && timingSafeEqual(want, got);
}

export async function isAdmin(): Promise<boolean> {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = (maxAge: number) => ({
  httpOnly: true,
  sameSite: "strict" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});
