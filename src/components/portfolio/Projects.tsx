"use client";

import type { Section, SiteDocument } from "@/lib/types";
import { ImageFrame } from "./ImageFrame";
import { Editable } from "./Editable";
import { useEditorOptional } from "@/components/editor/editor-context";

export function Projects({ document: doc, section }: { document: SiteDocument; section: Section }) {
  const editor = useEditorOptional();
  const projects = doc.projects.filter((p) => p.visible);

  return (
    <section id="work" className="px-6 md:px-10" style={{ paddingTop: section.paddingY, paddingBottom: section.paddingY }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">Selected films</p>
            <h2 className="display mt-3 text-5xl md:text-7xl">Featured work</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-[var(--muted)] md:block">
            Large frames, not thumbnails. Click a project to read the cut notes.
          </p>
        </div>
        <div className="space-y-28">
          {projects.map((project, index) => {
            const i = doc.projects.findIndex((p) => p.id === project.id);
            const odd = index % 2 === 1;
            return (
              <article
                key={project.id}
                className={`grid items-end gap-8 lg:grid-cols-12 ${odd ? "lg:[&>*:first-child]:col-start-5" : ""}`}
                onClick={() => editor?.select(`projects.${i}`)}
              >
                <a
                  href={`/work/${project.id}`}
                  onClick={(e) => {
                    if (editor?.editing) e.preventDefault();
                  }}
                  className={`block lg:col-span-8 ${odd ? "lg:col-start-5" : ""}`}
                >
                  <ImageFrame
                    image={project.screenshots[0]}
                    path={`projects.${i}.screenshots.0`}
                    className="h-[58vh] min-h-[320px]"
                  />
                </a>
                <div className={`lg:col-span-4 ${odd ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                    <Editable path={`projects.${i}.category`}>{project.category}</Editable>
                    <span className="mx-2 text-[var(--line)]">/</span>
                    <Editable path={`projects.${i}.completedAt`}>{project.completedAt}</Editable>
                  </p>
                  <h3 className="display mt-3 text-4xl md:text-5xl">
                    <a href={`/work/${project.id}`}>
                      <Editable path={`projects.${i}.title`}>{project.title}</Editable>
                    </a>
                  </h3>
                  <p className="mt-4 text-[var(--muted)] leading-relaxed">
                    <Editable path={`projects.${i}.description`} multiline>
                      {project.description}
                    </Editable>
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="border border-[var(--line)] px-2 py-1 text-[10px] uppercase tracking-[0.16em]">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-6 text-[11px] uppercase tracking-[0.2em]">
                    {project.liveUrl ? (
                      <a href={project.liveUrl} className="underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
                        Watch
                      </a>
                    ) : null}
                    <a href={`/work/${project.id}`} className="underline-offset-4 hover:underline">
                      Cut notes
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
