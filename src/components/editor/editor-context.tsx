"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { SiteDocument, Viewport } from "@/lib/types";
import { setAt } from "@/lib/path";

type EditorContextValue = {
  editing: boolean;
  document: SiteDocument;
  selectedPath: string | null;
  viewport: Viewport;
  dirty: boolean;
  saving: boolean;
  select: (path: string | null) => void;
  setPath: (path: string, value: unknown) => void;
  replaceDocument: (doc: SiteDocument, record?: boolean) => void;
  setViewport: (v: Viewport) => void;
  undo: () => void;
  redo: () => void;
  saveDraft: () => Promise<void>;
  publish: () => Promise<void>;
  canUndo: boolean;
  canRedo: boolean;
};

const EditorContext = createContext<EditorContextValue | null>(null);

export function EditorProvider({
  initial,
  children,
}: {
  initial: SiteDocument;
  children: ReactNode;
}) {
  const [document, setDocument] = useState(initial);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const past = useRef<SiteDocument[]>([]);
  const future = useRef<SiteDocument[]>([]);
  const [, tick] = useState(0);

  const replaceDocument = useCallback((doc: SiteDocument, record = true) => {
    setDocument((current) => {
      if (record) {
        past.current = [...past.current.slice(-40), current];
        future.current = [];
      }
      return doc;
    });
    setDirty(true);
    tick((n) => n + 1);
  }, []);

  const setPath = useCallback((path: string, value: unknown) => {
    setDocument((current) => {
      past.current = [...past.current.slice(-40), current];
      future.current = [];
      return setAt(current, path, value);
    });
    setDirty(true);
    tick((n) => n + 1);
  }, []);

  const undo = useCallback(() => {
    const prev = past.current.pop();
    if (!prev) return;
    setDocument((current) => {
      future.current.push(current);
      return prev;
    });
    setDirty(true);
    tick((n) => n + 1);
  }, []);

  const redo = useCallback(() => {
    const next = future.current.pop();
    if (!next) return;
    setDocument((current) => {
      past.current.push(current);
      return next;
    });
    setDirty(true);
    tick((n) => n + 1);
  }, []);

  const saveDraft = useCallback(async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/draft", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ document, note: "Draft saved" }),
      });
      if (!res.ok) throw new Error("Save failed");
      setDirty(false);
    } finally {
      setSaving(false);
    }
  }, [document]);

  const publish = useCallback(async () => {
    setSaving(true);
    try {
      await fetch("/api/admin/draft", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ document, note: "Pre-publish draft" }),
      });
      const res = await fetch("/api/admin/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: "Published from studio" }),
      });
      if (!res.ok) throw new Error("Publish failed");
      setDirty(false);
    } finally {
      setSaving(false);
    }
  }, [document]);

  const value = useMemo<EditorContextValue>(
    () => ({
      editing: true,
      document,
      selectedPath,
      viewport,
      dirty,
      saving,
      select: setSelectedPath,
      setPath,
      replaceDocument,
      setViewport,
      undo,
      redo,
      saveDraft,
      publish,
      canUndo: past.current.length > 0,
      canRedo: future.current.length > 0,
    }),
    [document, selectedPath, viewport, dirty, saving, setPath, replaceDocument, undo, redo, saveDraft, publish]
  );

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

export function useEditor() {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error("EditorProvider missing");
  return ctx;
}

export function useEditorOptional() {
  return useContext(EditorContext);
}
