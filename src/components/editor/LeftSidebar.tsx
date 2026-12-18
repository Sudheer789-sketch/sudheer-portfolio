"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useEditor } from "./editor-context";
import type { EditorTool, Section } from "@/lib/types";
import { blankProject, blankSection, duplicateProject, duplicateSection } from "@/lib/document-ops";

function SortableRow({ id, children }: { id: string; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} {...attributes} {...listeners}>
      {children}
    </div>
  );
}

export function LeftSidebar() {
  const editor = useEditor();
  const [tool, setTool] = useState<EditorTool>("sections");
  const [media, setMedia] = useState<{ id: string; url: string; alt: string }[]>([]);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  useEffect(() => {
    if (tool !== "media") return;
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then((d) => setMedia(d.media || []))
      .catch(() => setMedia([]));
  }, [tool]);

  function onSectionDrag(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = editor.document.sections.map((s) => s.id);
    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));
    editor.replaceDocument({ ...editor.document, sections: arrayMove(editor.document.sections, oldIndex, newIndex) });
  }

  function onProjectDrag(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const ids = editor.document.projects.map((s) => s.id);
    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));
    editor.replaceDocument({ ...editor.document, projects: arrayMove(editor.document.projects, oldIndex, newIndex) });
  }

  async function upload(file: File) {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = await res.json();
    if (data.media) setMedia((m) => [data.media, ...m]);
  }

  const tabs: { id: EditorTool; label: string }[] = [
    { id: "pages", label: "Pages" },
    { id: "sections", label: "Sections" },
    { id: "layers", label: "Layers" },
    { id: "projects", label: "Projects" },
    { id: "media", label: "Media" },
    { id: "components", label: "Components" },
  ];

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-neutral-800 bg-neutral-950 text-neutral-200">
      <div className="grid grid-cols-3 border-b border-neutral-800 text-[9px] uppercase tracking-[0.14em]">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTool(t.id)}
            className={`px-2 py-3 ${tool === t.id ? "bg-neutral-900 text-white" : "text-neutral-500"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-auto p-3 text-sm">
        {tool === "pages" ? (
          <ul className="space-y-2">
            <li className="border border-neutral-800 p-3">Home / Reel</li>
            <li className="border border-neutral-800 p-3 text-neutral-500">Film notes</li>
          </ul>
        ) : null}

        {tool === "sections" ? (
          <div>
            <button
              type="button"
              className="mb-3 w-full border border-neutral-700 py-2 text-[10px] uppercase tracking-[0.16em]"
              onClick={() => editor.replaceDocument({ ...editor.document, sections: [...editor.document.sections, blankSection()] })}
            >
              Add section
            </button>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onSectionDrag}>
              <SortableContext items={editor.document.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                {editor.document.sections.map((section, index) => (
                  <SortableRow key={section.id} id={section.id}>
                    <SectionRow section={section} index={index} />
                  </SortableRow>
                ))}
              </SortableContext>
            </DndContext>
          </div>
        ) : null}

        {tool === "layers" ? (
          <ul className="space-y-1 text-xs">
            {editor.document.sections.map((s, i) => (
              <li key={s.id}>
                <button type="button" className="w-full px-2 py-1 text-left hover:bg-neutral-900" onClick={() => editor.select(`sections.${i}`)}>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {tool === "projects" ? (
          <div>
            <button
              type="button"
              className="mb-3 w-full border border-neutral-700 py-2 text-[10px] uppercase tracking-[0.16em]"
              onClick={() => editor.replaceDocument({ ...editor.document, projects: [blankProject(), ...editor.document.projects] })}
            >
              Add project
            </button>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onProjectDrag}>
              <SortableContext items={editor.document.projects.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                {editor.document.projects.map((project, index) => (
                  <SortableRow key={project.id} id={project.id}>
                    <div className="mb-2 border border-neutral-800 p-2">
                      <button type="button" className="block w-full text-left" onClick={() => editor.select(`projects.${index}`)}>
                        {project.title}
                      </button>
                      <div className="mt-2 flex gap-2 text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                        <button
                          type="button"
                          onClick={() =>
                            editor.replaceDocument({
                              ...editor.document,
                              projects: editor.document.projects.map((p, i) => (i === index ? { ...p, visible: !p.visible } : p)),
                            })
                          }
                        >
                          {project.visible ? "Hide" : "Show"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            editor.replaceDocument({
                              ...editor.document,
                              projects: [...editor.document.projects, duplicateProject(project)],
                            })
                          }
                        >
                          Duplicate
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            editor.replaceDocument({
                              ...editor.document,
                              projects: editor.document.projects.filter((p) => p.id !== project.id),
                            })
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </SortableRow>
                ))}
              </SortableContext>
            </DndContext>
          </div>
        ) : null}

        {tool === "media" ? (
          <div>
            <label className="mb-3 block w-full cursor-pointer border border-dashed border-neutral-700 py-6 text-center text-[10px] uppercase tracking-[0.16em]">
              Upload image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void upload(file);
                }}
              />
            </label>
            <div className="grid grid-cols-2 gap-2">
              {media.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="border border-neutral-800"
                  onClick={() => {
                    if (editor.selectedPath?.includes("portrait") || editor.selectedPath?.includes("screenshots")) {
                      editor.setPath(`${editor.selectedPath}.src`, item.url);
                    }
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.url} alt={item.alt} className="h-20 w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {tool === "components" ? (
          <ul className="space-y-2 text-xs">
            {(["hero", "about", "projects", "skills", "services", "experience", "testimonials", "contact", "custom"] as const).map(
              (type) => (
                <li key={type}>
                  <button
                    type="button"
                    className="w-full border border-neutral-800 px-3 py-2 text-left capitalize"
                    onClick={() =>
                      editor.replaceDocument({
                        ...editor.document,
                        sections: [...editor.document.sections, blankSection(type)],
                      })
                    }
                  >
                    {type}
                  </button>
                </li>
              )
            )}
          </ul>
        ) : null}
      </div>
    </aside>
  );
}

function SectionRow({ section, index }: { section: Section; index: number }) {
  const editor = useEditor();
  return (
    <div className="mb-2 border border-neutral-800 p-2">
      <button type="button" className="block w-full text-left" onClick={() => editor.select(`sections.${index}`)}>
        {section.label}
      </button>
      <div className="mt-2 flex gap-2 text-[10px] uppercase tracking-[0.12em] text-neutral-500">
        <button
          type="button"
          onClick={() => editor.setPath(`sections.${index}.visible`, !section.visible)}
        >
          {section.visible ? "Hide" : "Show"}
        </button>
        <button
          type="button"
          onClick={() =>
            editor.replaceDocument({
              ...editor.document,
              sections: [...editor.document.sections, duplicateSection(section)],
            })
          }
        >
          Duplicate
        </button>
        <button
          type="button"
          onClick={() =>
            editor.replaceDocument({
              ...editor.document,
              sections: editor.document.sections.filter((s) => s.id !== section.id),
            })
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}
