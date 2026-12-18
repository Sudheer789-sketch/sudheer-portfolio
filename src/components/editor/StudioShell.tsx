"use client";

import { useState } from "react";
import { EditorProvider, useEditor } from "./editor-context";
import { StudioToolbar } from "./StudioToolbar";
import { LeftSidebar } from "./LeftSidebar";
import { RightSidebar } from "./RightSidebar";
import { Portfolio } from "@/components/portfolio/Portfolio";
import type { SiteDocument } from "@/lib/types";

export function StudioShell({ document }: { document: SiteDocument }) {
  return (
    <EditorProvider initial={document}>
      <StudioInner />
    </EditorProvider>
  );
}

function StudioInner() {
  const editor = useEditor();
  const [historyOpen, setHistoryOpen] = useState(false);
  const [versions, setVersions] = useState<{ id: string; kind: string; note: string; createdAt: string }[]>([]);

  async function openHistory() {
    setHistoryOpen(true);
    const res = await fetch("/api/admin/versions");
    const data = await res.json();
    setVersions(data.versions || []);
  }

  async function restore(id: string) {
    const res = await fetch("/api/admin/versions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    if (data.document) editor.replaceDocument(data.document, false);
  }

  const width = editor.viewport === "desktop" ? "100%" : editor.viewport === "tablet" ? 834 : 390;

  return (
    <div className="flex h-screen flex-col bg-neutral-900">
      <StudioToolbar onVersions={() => void openHistory()} />
      <div className="flex min-h-0 flex-1">
        <LeftSidebar />
        <div className="relative min-w-0 flex-1 overflow-auto bg-neutral-800 p-4" onClick={() => editor.select(null)}>
          <div
            className="mx-auto min-h-full overflow-hidden bg-[var(--bg)] shadow-2xl"
            style={{ width, maxWidth: "100%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Portfolio document={editor.document} showAdminToggle={false} />
          </div>
        </div>
        <RightSidebar />
      </div>
      {historyOpen ? (
        <div className="absolute inset-0 z-50 flex items-start justify-end bg-black/40 p-12">
          <div className="h-[70vh] w-96 overflow-auto border border-neutral-800 bg-neutral-950 p-4 text-neutral-200">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[10px] uppercase tracking-[0.2em]">Version history</h2>
              <button type="button" onClick={() => setHistoryOpen(false)}>
                Close
              </button>
            </div>
            <ul className="space-y-3">
              {versions.map((v) => (
                <li key={v.id} className="border border-neutral-800 p-3">
                  <p className="text-xs">
                    {v.kind} · {new Date(v.createdAt).toLocaleString()}
                  </p>
                  <p className="text-sm text-neutral-400">{v.note}</p>
                  <button type="button" className="mt-2 text-[10px] uppercase tracking-[0.16em]" onClick={() => restore(v.id)}>
                    Restore to draft
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
