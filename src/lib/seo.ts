export const SITE_NAME = "Sudheer Poluru";
export const DEFAULT_ROLE = "Video Editor / Post-Production Artist";
export const DEFAULT_DESCRIPTION =
  "Official portfolio of Sudheer Poluru — video editor and post-production artist specializing in picture editing, colour grading, sound design, and motion graphics for films, commercials, documentaries, and music videos.";

export const SEO_KEYWORDS = [
  "Sudheer Poluru",
  "Poluru Sudheer",
  "Sudheer Poluru portfolio",
  "Sudheer Poluru video editor",
  "Sudheer Poluru editor",
  "Video Editor",
  "Post-Production Artist",
  "Film Editor",
  "Commercial Video Editor",
  "Documentary Editor",
  "Music Video Editor",
  "Colour Grading",
  "Colorist",
  "Sound Design",
  "Motion Graphics",
  "Premiere Pro",
  "DaVinci Resolve",
  "After Effects",
  "Video Editing Portfolio",
];

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

  return raw.replace(/\/+$/, "");
}
