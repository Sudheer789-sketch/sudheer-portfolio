"use client";

import { FormEvent, useState } from "react";
import type { Section, SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";

export function Contact({ document: doc, section }: { document: SiteDocument; section: Section }) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setStatus(res.ok ? "sent" : "error");
    if (res.ok) form.reset();
  }

  return (
    <section id="contact" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">
            <Editable path="contact.eyebrow">{doc.contact.eyebrow}</Editable>
          </p>
          <h2 className="display mt-3 text-5xl md:text-6xl">
            <Editable path="contact.heading">{doc.contact.heading}</Editable>
          </h2>
          <p className="mt-6 max-w-md text-[var(--muted)]">
            <Editable path="contact.body" multiline>
              {doc.contact.body}
            </Editable>
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Email</dt>
              <dd>
                <a href={`mailto:${doc.contact.email}`}>
                  <Editable path="contact.email">{doc.contact.email}</Editable>
                </a>
              </dd>
            </div>
            {doc.contact.phone ? (
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Phone</dt>
                <dd>
                  <Editable path="contact.phone">{doc.contact.phone}</Editable>
                </dd>
              </div>
            ) : null}
            <div className="flex gap-5 pt-2">
              <a href={doc.contact.linkedin} className="underline-offset-4 hover:underline">
                LinkedIn
              </a>
              <a href={doc.contact.github} className="underline-offset-4 hover:underline">
                Vimeo
              </a>
            </div>
          </dl>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 border border-[var(--line)] p-6 md:p-8">
          <label className="block text-[11px] uppercase tracking-[0.18em]">
            Name
            <input name="name" required className="mt-2 w-full border-b border-[var(--ink)] bg-transparent py-2 outline-none" />
          </label>
          <label className="block text-[11px] uppercase tracking-[0.18em]">
            Email
            <input name="email" type="email" required className="mt-2 w-full border-b border-[var(--ink)] bg-transparent py-2 outline-none" />
          </label>
          <label className="block text-[11px] uppercase tracking-[0.18em]">
            Message
            <textarea name="message" required rows={5} className="mt-2 w-full border-b border-[var(--ink)] bg-transparent py-2 outline-none" />
          </label>
          <p className="text-xs text-[var(--muted)]">
            <Editable path="contact.formNote">{doc.contact.formNote}</Editable>
          </p>
          <button type="submit" className="mt-4 border border-[var(--ink)] px-6 py-3 text-[11px] uppercase tracking-[0.22em] hover:bg-[var(--ink)] hover:text-[var(--bg)]">
            Send
          </button>
          {status === "sent" ? <p className="text-sm">Received. Thank you.</p> : null}
          {status === "error" ? <p className="text-sm text-[var(--accent)]">Could not send. Try again.</p> : null}
        </form>
      </div>
    </section>
  );
}
