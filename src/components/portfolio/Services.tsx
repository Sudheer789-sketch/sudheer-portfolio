"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";

export function Services({ document: doc, section }: { document: SiteDocument; section: Section }) {
  return (
    <section id="services" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between">
          <h2 className="display text-5xl md:text-6xl">Services</h2>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">Picture lock and retainers</span>
        </div>
        <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {doc.services.map((service, i) => (
            <li key={service.id} className="group grid gap-4 py-8 md:grid-cols-[80px_1fr_1.2fr] md:items-baseline">
              <span className="display text-2xl text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                <Editable path={`services.${i}.index`}>{service.index}</Editable>
              </span>
              <h3 className="text-2xl md:text-3xl">
                <Editable path={`services.${i}.title`}>{service.title}</Editable>
              </h3>
              <p className="text-[var(--muted)]">
                <Editable path={`services.${i}.description`} multiline>
                  {service.description}
                </Editable>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
