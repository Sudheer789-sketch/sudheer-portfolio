"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Trash2, ExternalLink } from "lucide-react";
import { useEditor } from "./editor-context";
import { getAt } from "@/lib/path";
import type { ImageAsset, Project } from "@/lib/types";
import { ImageUploadButton } from "./ImageUploadButton";
import { getYouTubeThumbnail } from "@/lib/youtube";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="mb-3 block text-[10px] uppercase tracking-[0.16em] text-neutral-400">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

const input = "w-full border border-neutral-800 bg-neutral-900 px-2 py-1.5 text-sm text-white outline-none";

export function RightSidebar() {
  const editor = useEditor();
  const path = editor.selectedPath;
  const { document: doc, setPath } = editor;

  return (
    <aside className="w-80 shrink-0 overflow-auto border-l border-neutral-800 bg-neutral-950 p-4 text-neutral-200">
      <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-neutral-500">Inspector</p>

      {path?.includes("portrait") || path?.includes("screenshots") ? (
        <ImageInspector path={path.split(".").slice(0, path.includes("screenshots") ? 4 : 2).join(".")} />
      ) : null}
      {path?.startsWith("projects.") ? <ProjectInspector path={path} /> : null}
      {path?.startsWith("sections.") ? <SectionInspector path={path} /> : null}

      <div className={path ? "mt-6 border-t border-neutral-800 pt-4" : ""}>
        <p className="mb-3 text-[10px] uppercase tracking-[0.16em] text-neutral-500">Theme</p>
        <Field label="Background">
          <input className={input} type="color" value={doc.theme.colors.background} onChange={(e) => setPath("theme.colors.background", e.target.value)} />
        </Field>
        <Field label="Ink">
          <input className={input} type="color" value={doc.theme.colors.ink} onChange={(e) => setPath("theme.colors.ink", e.target.value)} />
        </Field>
        <Field label="Accent">
          <input className={input} type="color" value={doc.theme.colors.accent} onChange={(e) => setPath("theme.colors.accent", e.target.value)} />
        </Field>
        <Field label="Muted">
          <input className={input} type="color" value={doc.theme.colors.muted} onChange={(e) => setPath("theme.colors.muted", e.target.value)} />
        </Field>
        <Field label="Line">
          <input className={input} type="color" value={doc.theme.colors.line} onChange={(e) => setPath("theme.colors.line", e.target.value)} />
        </Field>
        <Field label="Display font">
          <input className={input} value={doc.theme.fonts.display} onChange={(e) => setPath("theme.fonts.display", e.target.value)} />
        </Field>
        <Field label="Body font">
          <input className={input} value={doc.theme.fonts.body} onChange={(e) => setPath("theme.fonts.body", e.target.value)} />
        </Field>
        <Field label="Section spacing">
          <input
            className={input}
            type="number"
            value={doc.theme.spacing.sectionY}
            onChange={(e) => setPath("theme.spacing.sectionY", Number(e.target.value))}
          />
        </Field>
        <Field label="Button style">
          <select className={input} value={doc.theme.buttons.style} onChange={(e) => setPath("theme.buttons.style", e.target.value)}>
            <option value="outline">Outline</option>
            <option value="solid">Solid</option>
            <option value="underline">Underline</option>
          </select>
        </Field>
        <Field label="Button radius">
          <input
            className={input}
            type="number"
            value={doc.theme.buttons.radius}
            onChange={(e) => setPath("theme.buttons.radius", Number(e.target.value))}
          />
        </Field>
        <Field label="Paper grain">
          <input type="checkbox" checked={doc.theme.backgroundTexture} onChange={(e) => setPath("theme.backgroundTexture", e.target.checked)} />
        </Field>
      </div>

      <div className="mt-6 border-t border-neutral-800 pt-4">
        <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-neutral-500">Contact</p>
        <Field label="LinkedIn">
          <input className={input} value={doc.contact.linkedin} onChange={(e) => setPath("contact.linkedin", e.target.value)} />
        </Field>
        <Field label="Vimeo / reel">
          <input className={input} value={doc.contact.github} onChange={(e) => setPath("contact.github", e.target.value)} />
        </Field>
        <Field label="Phone">
          <input className={input} value={doc.contact.phone} onChange={(e) => setPath("contact.phone", e.target.value)} />
        </Field>
      </div>
    </aside>
  );
}

function SectionInspector({ path }: { path: string }) {
  const editor = useEditor();
  const index = Number(path.split(".")[1]);
  const section = editor.document.sections[index];
  if (!section) return null;
  return (
    <div className="mb-4 border-b border-neutral-800 pb-4">
      <p className="mb-3 text-[10px] uppercase tracking-[0.16em] text-neutral-500">Section</p>
      <Field label="Label">
        <input className={input} value={section.label} onChange={(e) => editor.setPath(`sections.${index}.label`, e.target.value)} />
      </Field>
      <Field label="Layout">
        <select className={input} value={section.layout} onChange={(e) => editor.setPath(`sections.${index}.layout`, e.target.value)}>
          <option value="default">Default</option>
          <option value="split">Split</option>
          <option value="full">Full</option>
          <option value="asymmetric">Asymmetric</option>
        </select>
      </Field>
      <Field label="Vertical padding">
        <input
          className={input}
          type="number"
          value={section.paddingY}
          onChange={(e) => editor.setPath(`sections.${index}.paddingY`, Number(e.target.value))}
        />
      </Field>
      <Field label="Background">
        <input className={input} value={section.background} onChange={(e) => editor.setPath(`sections.${index}.background`, e.target.value)} />
      </Field>
    </div>
  );
}

function ProjectInspector({ path }: { path: string }) {
  const editor = useEditor();
  const index = Number(path.split(".")[1]);
  const project = editor.document.projects[index] as Project | undefined;
  if (!project) return null;
  const youtubeThumb = getYouTubeThumbnail(project.liveUrl);

  function addScreenshot(src = "") {
    if (!project) return;
    editor.setPath(`projects.${index}.screenshots`, [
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
    if (!project) return;
    editor.setPath(
      `projects.${index}.screenshots`,
      project.screenshots.filter((_, i) => i !== shotIndex)
    );
  }

  return (
    <div className="mb-4 border-b border-neutral-800 pb-4">
      <div className="mb-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">Project &amp; Work Page</p>
          <a
            href={`/work/${project.id}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-neutral-400 hover:text-white"
          >
            Live <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <Link
          href={`/studio/work/${project.id}`}
          className="flex w-full items-center justify-center border border-white/30 bg-white px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-neutral-950 transition hover:bg-neutral-200"
        >
          Edit full work page →
        </Link>
      </div>
      <Field label="Title">
        <input className={input} value={project.title} onChange={(e) => editor.setPath(`projects.${index}.title`, e.target.value)} />
      </Field>
      <Field label="Category">
        <input className={input} value={project.category} onChange={(e) => editor.setPath(`projects.${index}.category`, e.target.value)} />
      </Field>
      <Field label="Description">
        <textarea className={input} rows={4} value={project.description} onChange={(e) => editor.setPath(`projects.${index}.description`, e.target.value)} />
      </Field>
      <Field label="Technologies (comma)">
        <input
          className={input}
          value={project.technologies.join(", ")}
          onChange={(e) =>
            editor.setPath(
              `projects.${index}.technologies`,
              e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
            )
          }
        />
      </Field>
      <Field label="Watch URL (YouTube supported)">
        <input
          className={input}
          placeholder="https://youtube.com/watch?v=..."
          value={project.liveUrl}
          onChange={(e) => editor.setPath(`projects.${index}.liveUrl`, e.target.value)}
        />
      </Field>
      {youtubeThumb ? (
        <button
          type="button"
          className="mb-3 w-full border border-neutral-700 bg-neutral-900 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-white transition hover:border-neutral-500 hover:bg-neutral-800"
          onClick={() => {
            if (project.screenshots.length > 0) {
              editor.setPath(`projects.${index}.screenshots.0.src`, youtubeThumb);
            } else {
              addScreenshot(youtubeThumb);
            }
          }}
        >
          Use YouTube thumbnail
        </button>
      ) : null}
      <Field label="Cut notes URL">
        <input className={input} value={project.caseStudyUrl} onChange={(e) => editor.setPath(`projects.${index}.caseStudyUrl`, e.target.value)} />
      </Field>
      <Field label="Completed">
        <input className={input} value={project.completedAt} onChange={(e) => editor.setPath(`projects.${index}.completedAt`, e.target.value)} />
      </Field>

      <div className="mt-4 border-t border-neutral-800 pt-3">
        <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-neutral-400">
          Work page gallery ({project.screenshots.length})
        </p>
        <div className="space-y-4">
          {project.screenshots.map((shot, shotIndex) => (
            <div key={shotIndex} className="border border-neutral-800 p-2">
              <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                <span>{shotIndex === 0 ? "Cover image" : `Image ${shotIndex + 1}`}</span>
                <button
                  type="button"
                  onClick={() => removeScreenshot(shotIndex)}
                  className="inline-flex items-center gap-1 text-red-400 hover:text-red-300"
                  aria-label={`Remove image ${shotIndex + 1}`}
                >
                  <Trash2 className="h-3 w-3" />
                  Remove
                </button>
              </div>
              {shot.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={shot.src}
                  alt={shot.alt || project.title}
                  className="mb-2 h-24 w-full border border-neutral-800 object-cover"
                />
              ) : null}
              <div className="space-y-2">
                <ImageUploadButton
                  label="Select from computer"
                  alt={shot.alt || project.title}
                  onUploaded={(url) => editor.setPath(`projects.${index}.screenshots.${shotIndex}.src`, url)}
                />
                <input
                  className={input}
                  placeholder="Or paste image URL"
                  value={shot.src}
                  onChange={(e) => editor.setPath(`projects.${index}.screenshots.${shotIndex}.src`, e.target.value)}
                />
                <input
                  className={input}
                  placeholder="Alt text"
                  value={shot.alt}
                  onChange={(e) => editor.setPath(`projects.${index}.screenshots.${shotIndex}.alt`, e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <ImageUploadButton
            label="Add gallery image from computer"
            alt={project.title}
            onUploaded={(url) => addScreenshot(url)}
          />
        </div>
      </div>
    </div>
  );
}

function ImageInspector({ path }: { path: string }) {
  const editor = useEditor();
  const image = getAt(editor.document, path) as ImageAsset | undefined;
  if (!image || typeof image !== "object" || !("src" in image)) return null;
  return (
    <div className="mb-4 border-b border-neutral-800 pb-4">
      <p className="mb-3 text-[10px] uppercase tracking-[0.16em] text-neutral-500">Image</p>
      {image.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.src}
          alt={image.alt || "Preview"}
          className="mb-3 h-32 w-full border border-neutral-800 object-cover"
        />
      ) : null}
      <div className="mb-3">
        <ImageUploadButton
          alt={image.alt}
          onUploaded={(url) => editor.setPath(`${path}.src`, url)}
        />
      </div>
      <Field label="Source URL">
        <input className={input} value={image.src} onChange={(e) => editor.setPath(`${path}.src`, e.target.value)} />
      </Field>
      <Field label="Alt text">
        <input className={input} value={image.alt} onChange={(e) => editor.setPath(`${path}.alt`, e.target.value)} />
      </Field>
      <Field label="Fit">
        <select className={input} value={image.objectFit} onChange={(e) => editor.setPath(`${path}.objectFit`, e.target.value)}>
          <option value="cover">Cover</option>
          <option value="contain">Contain</option>
        </select>
      </Field>
      <Field label="Position (crop)">
        <input className={input} value={image.objectPosition} onChange={(e) => editor.setPath(`${path}.objectPosition`, e.target.value)} />
      </Field>
      <Field label="Scale">
        <input
          className={input}
          type="range"
          min={1}
          max={1.6}
          step={0.02}
          value={image.scale}
          onChange={(e) => editor.setPath(`${path}.scale`, Number(e.target.value))}
        />
      </Field>
    </div>
  );
}
