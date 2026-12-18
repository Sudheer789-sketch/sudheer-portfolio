"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";

export function Skills({ document: doc, section }: { document: SiteDocument; section: Section }) {
  return (
    <section id="skills" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">Expertise</p>
        <h2 className="display mt-3 text-5xl md:text-6xl">Craft, not meters</h2>
        <div className="mt-14 grid gap-px bg-[var(--line)] md:grid-cols-3">
          {doc.skills.map((group, gi) => (
            <div key={group.id} className="bg-[var(--bg)] p-8">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                <Editable path={`skills.${gi}.heading`}>{group.heading}</Editable>
              </h3>
              <ul className="mt-8 space-y-6">
                {group.skills.map((skill, si) => (
                  <li key={skill.id} className="border-b border-[var(--line)] pb-4">
                    <div className="text-lg">
                      <Editable path={`skills.${gi}.skills.${si}.name`}>{skill.name}</Editable>
                    </div>
                    <div className="mt-1 text-sm text-[var(--muted)]">
                      <Editable path={`skills.${gi}.skills.${si}.note`}>{skill.note}</Editable>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
