"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import type { Section, SiteDocument } from "@/lib/types";
import { getYouTubeThumbnail } from "@/lib/youtube";
import { ImageFrame } from "./ImageFrame";
import { Editable } from "./Editable";
import { useEditorOptional } from "@/components/editor/editor-context";

export function Projects({ document: doc, section }: { document: SiteDocument; section: Section }) {
  const editor = useEditorOptional();
  const isEditing = Boolean(editor?.editing);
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
            Large frames, not thumbnails. Click a project to read the cut notes or watch on YouTube.
          </p>
        </div>
        <div className="space-y-28">
          {projects.map((project, index) => {
            const i = doc.projects.findIndex((p) => p.id === project.id);
            const odd = index % 2 === 1;
            const youtubeThumb = getYouTubeThumbnail(project.liveUrl);
            const isYouTube = Boolean(youtubeThumb);
            const primaryImage = project.screenshots[0] ?? {
              src: youtubeThumb || "",
              alt: project.title,
              objectFit: "cover" as const,
              objectPosition: "center",
              scale: 1,
            };
            const displayImage =
              !primaryImage.src && youtubeThumb
                ? { ...primaryImage, src: youtubeThumb }
                : primaryImage;

            const frame = (
              <div className="relative">
                <ImageFrame
                  image={displayImage}
                  path={`projects.${i}.screenshots.0`}
                  className="h-[58vh] min-h-[320px]"
                />
                {isYouTube ? (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-neutral-950/75 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 h-7 w-7 fill-white" />
                    </span>
                  </div>
                ) : null}
              </div>
            );
            const titleText = <Editable path={`projects.${i}.title`}>{project.title}</Editable>;

            return (
              <article
                key={project.id}
                className={`grid items-end gap-8 lg:grid-cols-12 ${odd ? "lg:[&>*:first-child]:col-start-5" : ""}`}
                onClick={() => editor?.select(`projects.${i}`)}
              >
                {isEditing ? (
                  <div className={`block lg:col-span-8 ${odd ? "lg:col-start-5" : ""}`}>{frame}</div>
                ) : isYouTube ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Watch ${project.title} on YouTube`}
                    className={`group block lg:col-span-8 ${odd ? "lg:col-start-5" : ""}`}
                  >
                    {frame}
                  </a>
                ) : (
                  <a href={`/work/${project.id}`} className={`block lg:col-span-8 ${odd ? "lg:col-start-5" : ""}`}>
                    {frame}
                  </a>
                )}
                <div className={`lg:col-span-4 ${odd ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
                    <Editable path={`projects.${i}.category`}>{project.category}</Editable>
                    <span className="mx-2 text-[var(--line)]">/</span>
                    <Editable path={`projects.${i}.completedAt`}>{project.completedAt}</Editable>
                  </p>
                  <h3 className="display mt-3 text-4xl md:text-5xl">
                    {isEditing ? (
                      titleText
                    ) : isYouTube ? (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        {titleText}
                      </a>
                    ) : (
                      <a href={`/work/${project.id}`}>{titleText}</a>
                    )}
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
                  <div className="mt-6 flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.2em]">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        className="underline-offset-4 hover:underline"
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => {
                          if (isEditing) e.preventDefault();
                        }}
                      >
                        {isYouTube ? "Watch on YouTube" : "Watch"}
                      </a>
                    ) : null}
                    <a
                      href={`/work/${project.id}`}
                      className="underline-offset-4 hover:underline"
                      onClick={(e) => {
                        if (isEditing) e.preventDefault();
                      }}
                    >
                      Cut notes
                    </a>
                    {isEditing ? (
                      <Link
                        href={`/studio/work/${project.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="border border-[var(--ink)] px-3 py-1.5 text-[10px] tracking-[0.16em] text-[var(--ink)] transition hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                      >
                        Edit work page →
                      </Link>
                    ) : null}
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
