"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/cn";
import { useEditorOptional } from "@/components/editor/editor-context";
import { uploadImageFile } from "@/components/editor/ImageUploadButton";

export function ImageFrame({
  image,
  path,
  className,
  aspect,
}: {
  image: ImageAsset;
  path: string;
  className?: string;
  aspect?: string;
}) {
  const editor = useEditorOptional();
  const selected = editor?.selectedPath === path;
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(file: File) {
    if (!editor) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(file, image.alt || file.name.replace(/\.[^.]+$/, ""));
      editor.setPath(`${path}.src`, url);
    } catch {
      // Errors are surfaced when uploading from the inspector
    } finally {
      setUploading(false);
    }
  }

  return (
    <figure
      className={cn(
        "img-frame group relative",
        className,
        editor?.editing && selected && "edit-ring-active"
      )}
      style={{ aspectRatio: aspect }}
      onClick={(e) => {
        if (!editor?.editing) return;
        e.stopPropagation();
        editor.select(path);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        style={{
          objectFit: image.objectFit,
          objectPosition: image.objectPosition,
          transform: `scale(${image.scale || 1})`,
        }}
      />
      {editor?.editing ? (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) void handleFile(file);
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={(e) => {
              e.stopPropagation();
              editor.select(path);
              inputRef.current?.click();
            }}
            className={cn(
              "absolute bottom-3 right-3 z-20 flex items-center gap-1.5 bg-neutral-950/85 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur transition hover:bg-neutral-900 disabled:opacity-60",
              selected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}
          >
            <Upload className="h-3.5 w-3.5" />
            {uploading ? "Uploading..." : "Select from computer"}
          </button>
        </>
      ) : null}
    </figure>
  );
}
