"use client";

import type { ReactNode } from "react";
import type { SiteDocument } from "@/lib/types";
import { themeVars } from "./theme";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { About } from "./About";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { Services } from "./Services";
import { Experience } from "./Experience";
import { Testimonials } from "./Testimonials";
import { Contact } from "./Contact";
import { CustomSection } from "./CustomSection";
import { AdminToggle } from "@/components/editor/AdminToggle";
import { useEditorOptional } from "@/components/editor/editor-context";

export function Portfolio({
  document: initial,
  showAdminToggle = true,
}: {
  document: SiteDocument;
  showAdminToggle?: boolean;
}) {
  const editor = useEditorOptional();
  const doc = editor?.document ?? initial;

  return (
    <div style={themeVars(doc)} className="relative min-h-screen">
      {doc.theme.backgroundTexture ? <div className="grain" /> : null}
      {showAdminToggle ? <AdminToggle /> : null}
      <Header document={doc} />
      <main>
        {doc.sections
          .map((section, index) => ({ section, index }))
          .filter(({ section }) => section.visible || Boolean(editor?.editing))
          .map(({ section, index }) => {
            const hidden = !section.visible && editor?.editing;
            const wrap = (node: ReactNode) => (
              <div
                key={section.id}
                data-section-id={section.id}
                className={hidden ? "relative opacity-40" : "relative"}
                onClick={() => editor?.select(`sections.${index}`)}
              >
                {hidden ? (
                  <div className="pointer-events-none absolute right-6 top-4 z-10 text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    Hidden
                  </div>
                ) : null}
                {node}
              </div>
            );
            switch (section.type) {
              case "hero":
                return wrap(<Hero document={doc} section={section} />);
              case "about":
                return wrap(<About document={doc} section={section} />);
              case "projects":
                return wrap(<Projects document={doc} section={section} />);
              case "skills":
                return wrap(<Skills document={doc} section={section} />);
              case "services":
                return wrap(<Services document={doc} section={section} />);
              case "experience":
                return wrap(<Experience document={doc} section={section} />);
              case "testimonials":
                return wrap(<Testimonials document={doc} section={section} />);
              case "contact":
                return wrap(<Contact document={doc} section={section} />);
              default:
                return wrap(<CustomSection section={section} index={index} />);
            }
          })}
      </main>
      <footer className="mx-auto max-w-[1440px] px-6 py-12 text-sm text-[var(--muted)] md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-8">
          <span className="display text-2xl text-[var(--ink)]">{doc.hero.name}</span>
          <p>{doc.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}
