"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { ButtonLink } from "./ButtonLink";
import { Editable } from "./Editable";
import { ImageFrame } from "./ImageFrame";

export function Hero({ document: doc, section }: { document: SiteDocument; section: Section }) {
  return (
    <section id="top" className="relative overflow-hidden px-6 md:px-10" style={{ paddingTop: 24, paddingBottom: section.paddingY || 48 }}>
      <div className="mx-auto grid max-w-[1440px] items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rise pt-10">
          <p className="mb-8 text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">
            <Editable path="hero.eyebrow">{doc.hero.eyebrow}</Editable>
          </p>
          <h1 className="display text-[18vw] leading-[0.78] md:text-[9.5vw] lg:text-[8.2rem]">
            <Editable path="hero.name">{doc.hero.name}</Editable>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-[var(--muted)] md:text-xl">
            <Editable path="hero.title">{doc.hero.title}</Editable>
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg">
            <Editable path="hero.introduction" multiline>
              {doc.hero.introduction}
            </Editable>
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={doc.hero.primaryCta.href} theme={doc.theme}>
              <Editable path="hero.primaryCta.label">{doc.hero.primaryCta.label}</Editable>
            </ButtonLink>
            <ButtonLink href={doc.hero.secondaryCta.href} variant="secondary" theme={doc.theme}>
              <Editable path="hero.secondaryCta.label">{doc.hero.secondaryCta.label}</Editable>
            </ButtonLink>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-6 top-8 hidden text-[10px] uppercase tracking-[0.28em] text-[var(--muted)] lg:block">
            Selected frame
          </div>
          <ImageFrame image={doc.hero.portrait} path="hero.portrait" className="h-[62vh] min-h-[420px]" />
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[var(--line)] pt-5">
            {doc.hero.stats.map((stat, i) => (
              <div key={stat.label}>
                <div className="display text-3xl">
                  <Editable path={`hero.stats.${i}.value`}>{stat.value}</Editable>
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  <Editable path={`hero.stats.${i}.label`}>{stat.label}</Editable>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
