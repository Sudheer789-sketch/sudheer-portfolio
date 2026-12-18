"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Trash2 } from "lucide-react";
import { EditorProvider, useEditor } from "./editor-context";
import { ImageUploadButton } from "./ImageUploadButton";
import { Editable } from "@/components/portfolio/Editable";
import { ImageFrame } from "@/components/portfolio/ImageFrame";
import { themeVars } from "@/components/portfolio/theme";
import { getYouTubeThumbnail } from "@/lib/youtube";
import type { SiteDocument } from "@/lib/types";

export function WorkPageEditor({
  document,
  projectId,
}: {
  document: SiteDocument;
  projectId: string;
}) {
  return (
    <EditorProvider initial={document}>
      <WorkPageEditorInner projectId={projectId} />
    </EditorProvider>
  );
}

function WorkPageEditorInner({ projectId }: { projectId: string }) {
  const editor = useEditor();
  const doc = editor.document;
  const projectIndex = doc.projects.findIndex((p) => p.id === projectId);
  const project = doc.projects[projectIndex];

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-950 p-6 text-neutral-200">
        <p className="text-sm">Project not found in draft.</p>
        <Link href="/studio" className="border border-neutral-700 px-4 py-2 text-[10px] uppercase tracking-[0.18em]">
          Back to Studio
        </Link>
      </div>
    );
  }

  const youtubeThumb = getYouTubeThumbnail(project.liveUrl);

  function addScreenshot(src = "") {
    editor.setPath(`projects.${projectIndex}.screenshots`, [
      ...project.screenshots,
      {
        src,
        alt: project.title,
        objectFit: "cover",
        objectPosition: "center",
        scale: 1,
      },
    ]);
  }

  function removeScreenshot(shotIndex: number) {
    editor.setPath(
      `projects.${projectIndex}.screenshots`,
      project.screenshots.filter((_, i) => i !== shotIndex)
    );
  }

  return (
    <div className="min-h-screen bg-neutral-900">
      <header className="sticky top-0 z-50 flex h-12 items-center justify-between border-b border-neutral-800 bg-neutral-950 px-4 text-neutral-200">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.18em]">
          <Link href="/studio" className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Studio
          </Link>
          <span className="h-4 w-px bg-neutral-800" />
          <span className="text-white">Editing: {project.title}</span>
          {editor.dirty ? <span className="text-amber-400">Unsaved</span> : null}
        </div>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
          <a
            href={`/work/${project.id}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 text-neutral-400 hover:text-white"
          >
            Live page <ExternalLink className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={() => void editor.saveDraft()}
            disabled={editor.saving}
            className="border border-neutral-700 px-3 py-1.5 hover:bg-neutral-800 disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => void editor.publish()}
            disabled={editor.saving}
            className="bg-white px-3 py-1.5 text-neutral-950 disabled:opacity-50"
          >
            Publish
          </button>
        </div>
      </header>

      <div style={themeVars(doc)} className="min-h-[calc(100vh-3rem)]">
        {doc.theme.backgroundTexture ? <div className="grain" /> : null}
        <article className="mx-auto max-w-[1440px] px-6 py-12 pb-24 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
            <Editable path={`projects.${projectIndex}.category`}>{project.category}</Editable>
            <span className="mx-2 text-[var(--line)]">·</span>
            <Editable path={`projects.${projectIndex}.completedAt`}>{project.completedAt}</Editable>
          </p>
          <h1 className="display mt-4 text-6xl md:text-8xl">
            <Editable path={`projects.${projectIndex}.title`}>{project.title}</Editable>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[var(--muted)]">
            <Editable path={`projects.${projectIndex}.description`} multiline>
              {project.description}
            </Editable>
          </p>

          <div className="mt-8 grid gap-4 border border-[var(--line)] bg-[var(--surface)]/70 p-4 md:grid-cols-3">
            <label className="block text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Watch URL (YouTube supported)
              <input
                className="mt-1.5 w-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-sm text-[var(--ink)] outline-none"
                placeholder="https://youtube.com/watch?v=..."
                value={project.liveUrl}
                onChange={(e) => editor.setPath(`projects.${projectIndex}.liveUrl`, e.target.value)}
              />
              {youtubeThumb ? (
                <button
                  type="button"
                  className="mt-2 w-full border border-[var(--ink)] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                  onClick={() => {
                    if (project.screenshots.length > 0) {
                      editor.setPath(`projects.${projectIndex}.screenshots.0.src`, youtubeThumb);
                    } else {
                      addScreenshot(youtubeThumb);
                    }
                  }}
                >
                  Use YouTube thumbnail as cover
                </button>
              ) : null}
            </label>

            <label className="block text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              External cut notes URL
              <input
                className="mt-1.5 w-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-sm text-[var(--ink)] outline-none"
                placeholder="https://..."
                value={project.caseStudyUrl}
                onChange={(e) => editor.setPath(`projects.${projectIndex}.caseStudyUrl`, e.target.value)}
              />
            </label>

            <label className="block text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Technologies (comma separated)
              <input
                className="mt-1.5 w-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-sm text-[var(--ink)] outline-none"
                value={project.technologies.join(", ")}
                onChange={(e) =>
                  editor.setPath(
                    `projects.${projectIndex}.technologies`,
                    e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
            </label>
          </div>

          <div className="mt-12 space-y-10">
            {project.screenshots.map((shot, i) => (
              <div key={i} className="space-y-3 border border-[var(--line)] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  <span>{i === 0 ? "Cover image" : `Gallery image ${i + 1}`}</span>
                  <button
                    type="button"
                    onClick={() => removeScreenshot(i)}
                    className="inline-flex items-center gap-1 text-red-700 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove image
                  </button>
                </div>
                <ImageFrame
                  image={shot}
                  path={`projects.${projectIndex}.screenshots.${i}`}
                  className="h-[60vh] min-h-[280px]"
                />
                <div className="grid gap-3 md:grid-cols-2">
                  <input
                    className="w-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-sm text-[var(--ink)] outline-none"
                    placeholder="Image URL"
                    value={shot.src}
                    onChange={(e) =>
                      editor.setPath(`projects.${projectIndex}.screenshots.${i}.src`, e.target.value)
                    }
                  />
                  <input
                    className="w-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-sm text-[var(--ink)] outline-none"
                    placeholder="Alt text"
                    value={shot.alt}
                    onChange={(e) =>
                      editor.setPath(`projects.${projectIndex}.screenshots.${i}.alt`, e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 max-w-sm">
            <ImageUploadButton
              label="Add gallery image from computer"
              alt={project.title}
              onUploaded={(url) => addScreenshot(url)}
            />
          </div>

          <ul className="mt-10 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="border border-[var(--line)] px-3 py-1 text-[10px] uppercase tracking-[0.16em]">
                {t}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
