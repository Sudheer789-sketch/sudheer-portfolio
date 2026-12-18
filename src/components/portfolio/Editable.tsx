"use client";

import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { useEditorOptional } from "@/components/editor/editor-context";

export function Editable({
  path,
  as: Tag = "span",
  className,
  children,
  multiline = false,
}: {
  path: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  className?: string;
  children: ReactNode;
  multiline?: boolean;
}) {
  const editor = useEditorOptional();
  const editing = Boolean(editor?.editing);
  const selected = editor?.selectedPath === path;

  return (
    <Tag
      className={cn(className, editing && "cursor-text", editing && selected && "edit-ring-active")}
      contentEditable={editing}
      suppressContentEditableWarning
      data-edit-path={path}
      onClick={(e) => {
        if (!editor?.editing) return;
        e.stopPropagation();
        editor.select(path);
      }}
      onBlur={(e) => {
        if (!editor?.editing) return;
        const text = multiline
          ? e.currentTarget.innerText
          : e.currentTarget.textContent || "";
        editor.setPath(path, text);
      }}
    >
      {children}
    </Tag>
  );
}
