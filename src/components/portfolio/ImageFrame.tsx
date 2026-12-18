"use client";

import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/cn";
import { useEditorOptional } from "@/components/editor/editor-context";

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

  return (
    <figure
      className={cn("img-frame relative", className, editor?.editing && selected && "edit-ring-active")}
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
    </figure>
  );
}
