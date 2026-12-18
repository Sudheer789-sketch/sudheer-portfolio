"use client";

import { useRouter } from "next/navigation";
import { useEditor } from "./editor-context";
import { Redo2, Undo2, Monitor, Tablet, Smartphone } from "lucide-react";
import Link from "next/link";

export function StudioToolbar({ onVersions }: { onVersions: () => void }) {
  const editor = useEditor();
  const router = useRouter();

  async function handleExit() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="flex h-12 items-center justify-between border-b border-neutral-800 bg-neutral-950 px-3 text-neutral-200">
      <div className="flex items-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span className="text-[10px] uppercase tracking-[0.22em]">Admin Mode</span>
        {editor.dirty ? <span className="text-[10px] text-amber-400">Unsaved</span> : null}
      </div>
      <div className="flex items-center gap-1">
        <button type="button" onClick={editor.undo} disabled={!editor.canUndo} className="p-2 disabled:opacity-30" aria-label="Undo">
          <Undo2 size={15} />
        </button>
        <button type="button" onClick={editor.redo} disabled={!editor.canRedo} className="p-2 disabled:opacity-30" aria-label="Redo">
          <Redo2 size={15} />
        </button>
        <div className="mx-2 h-4 w-px bg-neutral-800" />
        {(["desktop", "tablet", "mobile"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => editor.setViewport(v)}
            className={`p-2 ${editor.viewport === v ? "text-white" : "text-neutral-500"}`}
            aria-label={v}
          >
            {v === "desktop" ? <Monitor size={15} /> : v === "tablet" ? <Tablet size={15} /> : <Smartphone size={15} />}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
        <button type="button" onClick={onVersions} className="px-2 py-1 hover:text-white text-neutral-400">
          History
        </button>
        <Link href="/studio/preview" className="px-2 py-1 hover:text-white text-neutral-400">
          Preview
        </Link>
        <button
          type="button"
          onClick={() => editor.saveDraft()}
          disabled={editor.saving}
          className="border border-neutral-700 px-3 py-1.5 hover:bg-neutral-800"
        >
          Save Draft
        </button>
        <button
          type="button"
          onClick={() => editor.publish()}
          disabled={editor.saving}
          className="bg-white px-3 py-1.5 text-neutral-950"
        >
          Publish
        </button>
        <button type="button" onClick={() => void handleExit()} className="px-2 py-1 text-neutral-400 hover:text-white">
          Exit
        </button>
      </div>
    </header>
  );
}
