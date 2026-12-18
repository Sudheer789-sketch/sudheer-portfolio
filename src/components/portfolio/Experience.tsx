"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";

export function Experience({ document: doc, section }: { document: SiteDocument; section: Section }) {
  return (
    <section id="experience" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">Practice</p>
          <h2 className="display mt-3 text-5xl">Experience</h2>
          <ol className="mt-10 space-y-10">
            {doc.experience.map((item, i) => (
              <li key={item.id} className="grid grid-cols-[110px_1fr] gap-6 border-t border-[var(--line)] pt-6">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  <Editable path={`experience.${i}.period`}>{item.period}</Editable>
                </span>
                <div>
                  <h3 className="text-xl">
                    <Editable path={`experience.${i}.role`}>{item.role}</Editable>
                  </h3>
                  <p className="text-[var(--muted)]">
                    <Editable path={`experience.${i}.organisation`}>{item.organisation}</Editable>
                  </p>
                  <p className="mt-3 leading-relaxed">
                    <Editable path={`experience.${i}.summary`} multiline>
                      {item.summary}
                    </Editable>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">Notes</p>
          <h2 className="display mt-3 text-5xl">Achievements</h2>
          <ul className="mt-10 space-y-8">
            {doc.achievements.map((item, i) => (
              <li key={item.id} className="border-l-2 border-[var(--accent)] pl-6">
                <h3 className="text-xl">
                  <Editable path={`achievements.${i}.title`}>{item.title}</Editable>
                </h3>
                <p className="mt-2 text-[var(--muted)]">
                  <Editable path={`achievements.${i}.detail`} multiline>
                    {item.detail}
                  </Editable>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
