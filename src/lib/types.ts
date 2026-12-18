export type Viewport = "desktop" | "tablet" | "mobile";

export type Theme = {
  colors: {
    background: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    line: string;
  };
  fonts: {
    display: string;
    body: string;
  };
  spacing: {
    sectionY: number;
  };
  buttons: {
    radius: number;
    style: "solid" | "outline" | "underline";
  };
  backgroundTexture: boolean;
};

export type ImageAsset = {
  src: string;
  alt: string;
  objectFit: "cover" | "contain";
  objectPosition: string;
  scale: number;
};

export type NavItem = { id: string; label: string; href: string; visible: boolean };

export type HeroContent = {
  eyebrow: string;
  name: string;
  title: string;
  introduction: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  portrait: ImageAsset;
  stats: { value: string; label: string }[];
};

export type AboutContent = {
  eyebrow: string;
  heading: string;
  philosophy: string;
  body: string;
  approach: string;
  portrait: ImageAsset;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  screenshots: ImageAsset[];
  liveUrl: string;
  caseStudyUrl: string;
  completedAt: string;
  featured: boolean;
  visible: boolean;
};

export type Skill = { id: string; name: string; note: string };
export type SkillGroup = { id: string; heading: string; skills: Skill[] };

export type Service = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  organisation: string;
  period: string;
  summary: string;
};

export type Achievement = { id: string; title: string; detail: string };

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  placeholder: boolean;
};

export type ContactContent = {
  eyebrow: string;
  heading: string;
  body: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  other: { label: string; href: string }[];
  formNote: string;
};

export type SectionType =
  | "hero"
  | "about"
  | "projects"
  | "skills"
  | "services"
  | "experience"
  | "testimonials"
  | "contact"
  | "custom";

export type Section = {
  id: string;
  type: SectionType;
  label: string;
  visible: boolean;
  layout: "default" | "split" | "full" | "asymmetric";
  paddingY: number;
  background: string;
  content: Record<string, unknown>;
};

export type SiteDocument = {
  theme: Theme;
  navigation: NavItem[];
  footerNote: string;
  sections: Section[];
  projects: Project[];
  skills: SkillGroup[];
  services: Service[];
  experience: ExperienceItem[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  hero: HeroContent;
  about: AboutContent;
  contact: ContactContent;
};

export type EditorTool =
  | "pages"
  | "sections"
  | "layers"
  | "projects"
  | "media"
  | "components";
