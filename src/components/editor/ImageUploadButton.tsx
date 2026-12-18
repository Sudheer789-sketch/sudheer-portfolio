"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";

export async function uploadImageFile(file: File, alt = ""): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  if (alt) form.append("alt", alt);
  const res = await fetch("/api/admin/media", { method: "POST", body: form });
  let data: { media?: { url?: string }; error?: string } = {};
  try {
    data = (await res.json()) as { media?: { url?: string }; error?: string };
  } catch {
    // ignore json parse error
  }
  if (!res.ok || !data.media?.url) {
    throw new Error(data.error || "Upload failed");
  }
  return data.media.url;
}

export function ImageUploadButton({
  onUploaded,
  label = "Select from computer",
  alt = "",
  className = "",
}: {
  onUploaded: (url: string) => void;
  label?: string;
  alt?: string;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setError(null);
    setUploading(true);
    try {
      const url = await uploadImageFile(file, alt || file.name.replace(/\.[^.]+$/, ""));
      onUploaded(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="w-full">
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
          inputRef.current?.click();
        }}
        className={
          className ||
          "flex w-full items-center justify-center gap-2 border border-neutral-700 bg-neutral-900 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-white transition hover:border-neutral-500 hover:bg-neutral-800 disabled:opacity-50"
        }
      >
        <Upload className="h-3.5 w-3.5" />
        {uploading ? "Uploading..." : label}
      </button>
      {error ? <p className="mt-1 text-[10px] text-red-400">{error}</p> : null}
    </div>
  );
}
