import type { CSSProperties } from "react";
import type { SiteDocument } from "@/lib/types";

export function themeVars(doc: SiteDocument): CSSProperties {
  return {
    ["--bg" as string]: doc.theme.colors.background,
    ["--surface" as string]: doc.theme.colors.surface,
    ["--ink" as string]: doc.theme.colors.ink,
    ["--muted" as string]: doc.theme.colors.muted,
    ["--accent" as string]: doc.theme.colors.accent,
    ["--line" as string]: doc.theme.colors.line,
    ["--font-display" as string]: `"${doc.theme.fonts.display}", serif`,
    ["--font-body" as string]: `"${doc.theme.fonts.body}", sans-serif`,
    background: doc.theme.colors.background,
    color: doc.theme.colors.ink,
    fontFamily: `"${doc.theme.fonts.body}", sans-serif`,
  };
}
