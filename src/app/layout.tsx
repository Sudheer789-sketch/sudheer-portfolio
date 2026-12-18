import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";
import { getPublished } from "@/lib/site-store";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_ROLE,
  SEO_KEYWORDS,
  SITE_NAME,
  getSiteUrl,
} from "@/lib/seo";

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

function resolveSiteIdentity(rawName?: string, rawRole?: string, rawIntro?: string) {
  const trimmedName = rawName?.trim();
  const name = trimmedName && trimmedName !== "[Your Name]" ? trimmedName : SITE_NAME;
  const role = rawRole?.trim() || DEFAULT_ROLE;
  const description = rawIntro?.trim() || DEFAULT_DESCRIPTION;
  return { name, role, description };
}

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();

  try {
    const site = await getPublished();
    const { name, role, description } = resolveSiteIdentity(
      site.hero.name,
      site.hero.title,
      site.hero.introduction
    );
    const title = `${name} — ${role}`;
    const imageUrl = site.hero.portrait?.src;

    return {
      metadataBase: new URL(siteUrl),
      title: {
        default: title,
        template: `%s — ${name}`,
      },
      description,
      applicationName: name,
      authors: [{ name, url: siteUrl }],
      creator: name,
      publisher: name,
      keywords: Array.from(new Set([name, ...SEO_KEYWORDS])),
      alternates: {
        canonical: "/",
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
      openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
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
      metadataBase: new URL(siteUrl),
      title: {
        default: title,
        template: `%s — ${SITE_NAME}`,
      },
      description: DEFAULT_DESCRIPTION,
      applicationName: SITE_NAME,
      authors: [{ name: SITE_NAME, url: siteUrl }],
      creator: SITE_NAME,
      publisher: SITE_NAME,
      keywords: SEO_KEYWORDS,
      alternates: {
        canonical: "/",
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  }
}

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const siteUrl = getSiteUrl();
  let name = SITE_NAME;
  let role = DEFAULT_ROLE;
  let description = DEFAULT_DESCRIPTION;
  let imageUrl = "";
  let sameAs: string[] = [];

  try {
    const site = await getPublished();
    const identity = resolveSiteIdentity(site.hero.name, site.hero.title, site.hero.introduction);
    name = identity.name;
    role = identity.role;
    description = identity.description;
    imageUrl = site.hero.portrait?.src || "";
    sameAs = [site.contact.linkedin, site.contact.github]
      .map((url) => url?.trim())
      .filter((url): url is string => Boolean(url && /^https?:\/\//i.test(url)));
  } catch {
    // Fallback to default identity
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name,
        alternateName: ["Poluru Sudheer", "Sudheer Poluru Video Editor"],
        jobTitle: role,
        description,
        url: siteUrl,
        ...(imageUrl ? { image: imageUrl } : {}),
        ...(sameAs.length > 0 ? { sameAs } : {}),
        knowsAbout: [
          "Video Editing",
          "Post-Production",
          "Colour Grading",
          "Sound Design",
          "Motion Graphics",
          "Premiere Pro",
          "DaVinci Resolve",
          "After Effects",
        ],
      },
      {
        "@type": "WebSite",
        name: `${name} — ${role}`,
        url: siteUrl,
        description,
      },
    ],
  };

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
