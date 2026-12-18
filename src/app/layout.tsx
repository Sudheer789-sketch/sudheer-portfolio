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

const SITE_NAME = "Sudheer Poluru";
const DEFAULT_ROLE = "Video Editor / Post-Production Artist";
const DEFAULT_DESCRIPTION =
  "Portfolio of Sudheer Poluru — video editing, colour grading, sound design, and post-production for films, commercials, and music.";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const site = await getPublished();
    const rawName = site.hero.name?.trim();
    const name = rawName && rawName !== "[Your Name]" ? rawName : SITE_NAME;
    const role = site.hero.title?.trim() || DEFAULT_ROLE;
    const title = `${name} — ${role}`;
    const description = site.hero.introduction?.trim() || DEFAULT_DESCRIPTION;
    const imageUrl = site.hero.portrait?.src;

    return {
      title: {
        default: title,
        template: `%s — ${name}`,
      },
      description,
      applicationName: name,
      authors: [{ name }],
      creator: name,
      keywords: [
        name,
        "Video Editor",
        "Post-Production Artist",
        "Colour Grading",
        "Portfolio",
      ],
      openGraph: {
        type: "website",
        siteName: name,
        title,
        description,
        ...(imageUrl ? { images: [{ url: imageUrl, alt: site.hero.portrait.alt || name }] } : {}),
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        ...(imageUrl ? { images: [imageUrl] } : {}),
      },
    };
  } catch {
    const title = `${SITE_NAME} — ${DEFAULT_ROLE}`;
    return {
      title: {
        default: title,
        template: `%s — ${SITE_NAME}`,
      },
      description: DEFAULT_DESCRIPTION,
      applicationName: SITE_NAME,
      authors: [{ name: SITE_NAME }],
      creator: SITE_NAME,
    };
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
