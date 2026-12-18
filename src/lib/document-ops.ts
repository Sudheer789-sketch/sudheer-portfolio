import type { Project, Section, SiteDocument } from "./types";
import { uid } from "./ids";
import { defaultDocument } from "./default-content";

export function moveItem<T>(list: T[], from: number, to: number) {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function blankProject(): Project {
  return {
    id: uid("proj"),
    title: "Untitled project",
    category: "Category",
    description: "Describe the brief, the cut, and the result.",
    technologies: ["Premiere Pro"],
    screenshots: [
      {
        src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
        alt: "Placeholder project still",
        objectFit: "cover",
        objectPosition: "center",
        scale: 1,
      },
    ],
    liveUrl: "",
    caseStudyUrl: "",
    completedAt: String(new Date().getFullYear()),
    featured: true,
    visible: true,
  };
}

export function blankSection(type: Section["type"] = "custom"): Section {
  return {
    id: uid("sec"),
    type,
    label: type === "custom" ? "New section" : type,
    visible: true,
    layout: "default",
    paddingY: 96,
    background: "transparent",
    content: { heading: "New section", body: "Write here." },
  };
}

export function duplicateProject(project: Project): Project {
  return { ...structuredClone(project), id: uid("proj"), title: `${project.title} copy` };
}

export function duplicateSection(section: Section): Section {
  return { ...structuredClone(section), id: uid("sec"), label: `${section.label} copy` };
}

export function resetTheme(doc: SiteDocument): SiteDocument {
  return { ...doc, theme: structuredClone(defaultDocument.theme) };
}
