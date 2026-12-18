"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";

export function Testimonials({ document: doc, section }: { document: SiteDocument; section: Section }) {
  return (
    <section id="testimonials" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto max-w-[1440px]">
        <h2 className="display text-5xl">Client notes</h2>
        <p className="mt-3 text-sm text-[var(--muted)]">Attributed quotes only. Placeholders stay marked until replaced.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {doc.testimonials.map((item, i) => (
            <blockquote key={item.id} className="bg-[var(--surface)] p-8 md:p-10">
              {item.placeholder ? (
                <span className="mb-4 inline-block text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">Placeholder</span>
              ) : null}
              <p className="display text-3xl leading-snug">
                “
                <Editable path={`testimonials.${i}.quote`} multiline>
                  {item.quote}
                </Editable>
                ”
              </p>
              <footer className="mt-8 text-sm">
                <Editable path={`testimonials.${i}.author`}>{item.author}</Editable>
                <span className="mx-2 text-[var(--muted)]">·</span>
                <span className="text-[var(--muted)]">
                  <Editable path={`testimonials.${i}.role`}>{item.role}</Editable>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
