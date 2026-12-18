"use client";

import type { SiteDocument } from "@/lib/types";
import { Editable } from "./Editable";

export function Header({ document: doc }: { document: SiteDocument }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)]/60 bg-[var(--bg)]/90 text-[var(--ink)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="display text-xl tracking-tight md:text-2xl">
          <Editable path="hero.name">{doc.hero.name}</Editable>
        </a>
        <nav className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.22em] md:flex">
          {doc.navigation.filter((n) => n.visible).map((item) => (
            <a key={item.id} href={item.href} className="transition-opacity hover:opacity-60">
              {item.label}
            </a>
          ))}
        </nav>
        <span className="w-8" aria-hidden />
      </div>
    </header>
  );
}
