"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function Login() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: data.get("username"), password: data.get("password") }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      const body = await res.json().catch(() => ({}));
      setError(body.error ?? "Couldn't sign in. Try again.");
    } catch {
      setError("No connection. Check the internet and try again.");
    }
    setBusy(false);
  };

  return (
    <main className="grid min-h-[100svh] place-items-center px-5 py-12">
      <div className="w-full max-w-[22rem]">
        <p className="text-center font-display text-[2.4rem] leading-none tracking-[0.2em] text-[var(--a-ink)]">SOUL</p>
        <h1 className="a-title mt-4 text-center text-[1.6rem]">Sign in to bookings</h1>

        <form onSubmit={submit} className="a-card mt-8 grid gap-4 p-6" noValidate>
          {error && (
            <p role="alert" className="rounded-xl bg-[#fdecea] px-4 py-3 text-[15px] text-[var(--a-red)]">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="username" className="a-label">
              Username
            </label>
            <input
              id="username"
              name="username"
              className="a-input"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              autoFocus
            />
          </div>
          <div>
            <label htmlFor="password" className="a-label">
              Password
            </label>
            <input id="password" name="password" type="password" className="a-input" autoComplete="current-password" required />
          </div>
          <button type="submit" className="a-btn a-btn-accent mt-2 w-full" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="a-muted mt-5 text-center text-[14px]">Soul Medical Center team only.</p>
      </div>
    </main>
  );
}
