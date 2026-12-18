"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminToggle() {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [authed, setAuthed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setAuthed(Boolean(d.authenticated)))
      .catch(() => setAuthed(false));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setError("Access declined");
      return;
    }
    router.push("/studio");
  }

  return (
    <div className="fixed right-4 top-4 z-[60] md:right-6">
      <button
        type="button"
        title="Admin mode"
        aria-label="Admin mode"
        onClick={() => {
          if (authed) {
            router.push("/studio");
            return;
          }
          setOpen((v) => !v);
        }}
        className="group flex h-8 w-8 items-center justify-center rounded-full"
      >
        <span className="block h-2 w-2 rounded-full bg-[var(--ink)]/30 transition-opacity group-hover:bg-[var(--ink)]/60" />
      </button>
      {open && !authed ? (
        <form
          onSubmit={submit}
          className="absolute right-0 top-11 w-64 border border-[var(--line)] bg-[var(--bg)] p-4 text-[var(--ink)] shadow-xl"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">Administrator</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoFocus
            className="mt-3 w-full border-b border-[var(--ink)] bg-transparent py-2 text-sm outline-none"
          />
          {error ? <p className="mt-2 text-xs text-[var(--accent)]">{error}</p> : null}
          <button type="submit" className="mt-4 w-full border border-[var(--ink)] py-2 text-[10px] uppercase tracking-[0.2em]">
            Enter studio
          </button>
        </form>
      ) : null}
    </div>
  );
}
