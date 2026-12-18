import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";
import { getPublished } from "@/lib/site-store";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

const body = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const site = await getPublished();
    return {
      title: `${site.hero.name} — ${site.hero.title}`,
      description: site.hero.introduction,
    };
  } catch {
    return { title: "Portfolio" };
  }
}

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} antialiased`}
        style={
          {
            "--font-display": display.style.fontFamily,
            "--font-body": body.style.fontFamily,
          } as CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
