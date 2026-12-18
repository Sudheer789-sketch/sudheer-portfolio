"use client";

import type { Section } from "@/lib/types";
import { Editable } from "./Editable";

export function CustomSection({ section, index }: { section: Section; index: number }) {
  const heading = String(section.content.heading || "New section");
  const body = String(section.content.body || "Write this section in Admin Mode.");
  return (
    <section className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY, background: section.background }}>
      <div className="mx-auto max-w-[900px]">
        <h2 className="display text-5xl">
          <Editable path={`sections.${index}.content.heading`}>{heading}</Editable>
        </h2>
        <p className="mt-6 leading-relaxed text-[var(--muted)]">
          <Editable path={`sections.${index}.content.body`} multiline>
            {body}
          </Editable>
        </p>
      </div>
    </section>
  );
}
