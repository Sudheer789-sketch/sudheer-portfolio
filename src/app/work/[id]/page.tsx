import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublished } from "@/lib/site-store";
import { themeVars } from "@/components/portfolio/theme";
import { ImageFrame } from "@/components/portfolio/ImageFrame";
import { getYouTubeThumbnail } from "@/lib/youtube";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const doc = await getPublished();
  const project = doc.projects.find((p) => p.id === id && p.visible);
  if (!project) return { title: "Work Not Found" };

  const rawName = doc.hero.name?.trim();
  const name = rawName && rawName !== "[Your Name]" ? rawName : "Sudheer Poluru";
  const imageUrl = project.screenshots[0]?.src || getYouTubeThumbnail(project.liveUrl);

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      type: "article",
      title: `${project.title} — ${name}`,
      description: project.description,
      ...(imageUrl ? { images: [{ url: imageUrl, alt: project.screenshots[0]?.alt || project.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${name}`,
      description: project.description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const doc = await getPublished();
  const projectIndex = doc.projects.findIndex((p) => p.id === id && p.visible);
  const project = doc.projects[projectIndex];
  if (!project) notFound();

  const isYouTube = Boolean(getYouTubeThumbnail(project.liveUrl));

  return (
    <div style={themeVars(doc)} className="min-h-screen">
      {doc.theme.backgroundTexture ? <div className="grain" /> : null}
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="display text-2xl">
          {doc.hero.name}
        </Link>
        <Link href="/#work" className="text-[11px] uppercase tracking-[0.2em]">
          All work
        </Link>
      </header>
      <article className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
          {project.category} · {project.completedAt}
        </p>
        <h1 className="display mt-4 text-6xl md:text-8xl">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--muted)]">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-4 text-[11px] uppercase tracking-[0.18em]">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline">
              {isYouTube ? "Watch on YouTube" : "Watch"}
            </a>
          ) : (
            <span className="text-[var(--muted)]">Watch link not provided</span>
          )}
          {project.caseStudyUrl ? (
            <a href={project.caseStudyUrl} target="_blank" rel="noreferrer" className="underline">
              External cut notes
            </a>
          ) : null}
        </div>
        <div className="mt-12 space-y-8">
          {project.screenshots.map((shot, i) => (
            <ImageFrame key={i} image={shot} path={`projects.${projectIndex}.screenshots.${i}`} className="h-[70vh]" />
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <li key={t} className="border border-[var(--line)] px-3 py-1 text-[10px] uppercase tracking-[0.16em]">
              {t}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
