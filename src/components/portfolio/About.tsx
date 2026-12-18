"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";
import { ImageFrame } from "./ImageFrame";

export function About({ document: doc, section }: { document: SiteDocument; section: Section }) {
  return (
    <section id="about" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <ImageFrame image={doc.about.portrait} path="about.portrait" className="h-[70vh] min-h-[380px]" />
        <div>
          <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">
            <Editable path="about.eyebrow">{doc.about.eyebrow}</Editable>
          </p>
          <h2 className="display mt-4 max-w-2xl text-4xl leading-[1.05] md:text-6xl">
            <Editable path="about.heading" multiline>
              {doc.about.heading}
            </Editable>
          </h2>
          <p className="mt-8 max-w-xl text-lg italic text-[var(--muted)]">
            <Editable path="about.philosophy" multiline>
              {doc.about.philosophy}
            </Editable>
          </p>
          <div className="mt-8 max-w-xl space-y-6 leading-relaxed">
            <p>
              <Editable path="about.body" multiline>
                {doc.about.body}
              </Editable>
            </p>
            <p>
              <Editable path="about.approach" multiline>
                {doc.about.approach}
              </Editable>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
