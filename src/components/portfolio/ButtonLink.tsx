import type { ReactNode } from "react";
import type { Theme } from "@/lib/types";
import { cn } from "@/lib/cn";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  theme,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  theme: Theme;
}) {
  const radius = theme.buttons.radius;
  const style = theme.buttons.style;
  const base = "inline-flex items-center gap-3 px-6 py-3 text-[11px] tracking-[0.22em] uppercase transition-colors";
  if (style === "underline") {
    return (
      <a href={href} className={cn(base, "px-0 border-b pb-1", variant === "primary" ? "border-[var(--ink)]" : "border-[var(--muted)] text-[var(--muted)]")}>
        {children}
      </a>
    );
  }
  if (style === "solid" && variant === "primary") {
    return (
      <a href={href} className={cn(base, "bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)]")} style={{ borderRadius: radius }}>
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      className={cn(
        base,
        "border border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]",
        variant === "secondary" && "border-[var(--line)]"
      )}
      style={{ borderRadius: radius }}
    >
      {children}
    </a>
  );
}
