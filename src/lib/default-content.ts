import type { ImageAsset, SiteDocument } from "./types";
import { uid } from "./ids";

const img = (src: string, alt: string): ImageAsset => ({
  src,
  alt,
  objectFit: "cover",
  objectPosition: "center",
  scale: 1,
});

export const defaultDocument: SiteDocument = {
  theme: {
    colors: {
      background: "#f3eee4",
      surface: "#ece4d6",
      ink: "#14110d",
      muted: "#6b6156",
      accent: "#b24a1e",
      line: "#d8cbb8",
    },
    fonts: {
      display: "Cormorant Garamond",
      body: "Figtree",
    },
    spacing: { sectionY: 112 },
    buttons: { radius: 0, style: "outline" },
    backgroundTexture: true,
  },
  navigation: [
    { id: "nav_work", label: "Work", href: "#work", visible: true },
    { id: "nav_about", label: "About", href: "#about", visible: true },
    { id: "nav_services", label: "Services", href: "#services", visible: true },
    { id: "nav_contact", label: "Contact", href: "#contact", visible: true },
  ],
  footerNote: "Portfolio content is placeholder until the owner publishes their details.",
  hero: {
    eyebrow: "Video editor · Colour & picture",
    name: "Sudheer Poluru",
    title: "Video Editor / Post-Production Artist",
    introduction:
      "I cut picture, grade colour and shape sound for films, commercials and music — pacing that feels inevitable, frames that hold, and edits that disappear into the story.",
    primaryCta: { label: "View My Work", href: "#work" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    portrait: img(
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80",
      "Placeholder cinema still — replace with a professional portrait or a frame from your reel"
    ),
    stats: [
      { value: "—", label: "Years in the bay" },
      { value: "—", label: "Cuts delivered" },
      { value: "—", label: "Directors collaborated" },
    ],
  },
  about: {
    eyebrow: "About",
    heading: "Editing is listening — what to keep, when to cut, when to let a shot breathe.",
    philosophy:
      "A cut should feel like a decision, not a trick. Rhythm first, ornament second, and every frame earning its place on the timeline.",
    body: "Replace this paragraph with a professional introduction: who you are, the kinds of films and clients you work with, and the briefs you take. Do not publish invented biography.",
    approach:
      "Replace this with how you solve picture problems — assembly, pacing, colour, sound, and how you collaborate with directors and producers.",
    portrait: img(
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4dcd4?auto=format&fit=crop&w=1400&q=80",
      "Placeholder edit suite — replace with a portrait or a still from your studio"
    ),
  },
  projects: [
    {
      id: "proj_nightshift",
      title: "Night Shift",
      category: "Commercial",
      description:
        "Placeholder case: a night-time product film built on long holds, practical light and a restrained grade. Replace with a real commercial.",
      technologies: ["Premiere Pro", "DaVinci Resolve", "Colour"],
      screenshots: [
        img(
          "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1800&q=80",
          "Placeholder frame from a commercial night sequence"
        ),
        img(
          "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",
          "Placeholder secondary still for Night Shift"
        ),
      ],
      liveUrl: "",
      caseStudyUrl: "",
      completedAt: "2025",
      featured: true,
      visible: true,
    },
    {
      id: "proj_northbound",
      title: "Northbound",
      category: "Documentary",
      description:
        "Placeholder case: a short documentary cut around interviews, landscape and silence. Replace with a completed documentary.",
      technologies: ["Premiere Pro", "Sound design", "Subtitles"],
      screenshots: [
        img(
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80",
          "Placeholder documentary landscape frame"
        ),
      ],
      liveUrl: "",
      caseStudyUrl: "",
      completedAt: "2025",
      featured: true,
      visible: true,
    },
    {
      id: "proj_afterglow",
      title: "Afterglow",
      category: "Music video",
      description:
        "Placeholder case: a performance video with motion graphics and a saturated night grade. Replace with a finished music video.",
      technologies: ["After Effects", "DaVinci Resolve", "Motion"],
      screenshots: [
        img(
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1800&q=80",
          "Placeholder music video concert frame"
        ),
      ],
      liveUrl: "",
      caseStudyUrl: "",
      completedAt: "2024",
      featured: true,
      visible: true,
    },
  ],
  skills: [
    {
      id: "sg_picture",
      heading: "Picture",
      skills: [
        { id: uid("sk"), name: "Narrative editing", note: "Assembly, pacing, story structure" },
        { id: uid("sk"), name: "Commercial & promo cuts", note: "Product, brand, launch films" },
        { id: uid("sk"), name: "Music video editing", note: "Performance, lyric, montage" },
        { id: uid("sk"), name: "Documentary editing", note: "Interviews, B-roll, silence" },
      ],
    },
    {
      id: "sg_grade",
      heading: "Finish",
      skills: [
        { id: uid("sk"), name: "Colour grading", note: "Look development, matching, LUTs" },
        { id: uid("sk"), name: "Motion graphics", note: "Titles, type, simple VFX" },
        { id: uid("sk"), name: "Sound design & mix", note: "Ambience, dialogue, music beds" },
        { id: uid("sk"), name: "Delivery & versions", note: "Web, broadcast, social cuts" },
      ],
    },
    {
      id: "sg_tools",
      heading: "Tools",
      skills: [
        { id: uid("sk"), name: "Adobe Premiere Pro", note: "Timeline, multicam, finishing" },
        { id: uid("sk"), name: "DaVinci Resolve", note: "Colour and finishing" },
        { id: uid("sk"), name: "After Effects", note: "Motion and compositing" },
        { id: uid("sk"), name: "Audition / Pro Tools", note: "Dialogue and mix" },
      ],
    },
  ],
  services: [
    {
      id: "svc_1",
      index: "01",
      title: "Video editing",
      description: "Narrative, commercial and branded films cut for story and rhythm.",
    },
    {
      id: "svc_2",
      index: "02",
      title: "Colour grading",
      description: "Look development, shot matching and finishing for picture.",
    },
    {
      id: "svc_3",
      index: "03",
      title: "Motion graphics",
      description: "Titles, lower thirds, lyric treatments and simple visual effects.",
    },
    {
      id: "svc_4",
      index: "04",
      title: "Music video post",
      description: "Performance cuts, montage and grade for singles and EPs.",
    },
    {
      id: "svc_5",
      index: "05",
      title: "Documentary post",
      description: "Interview assemblies, B-roll structure and long-form pacing.",
    },
    {
      id: "svc_6",
      index: "06",
      title: "Social & trailer cuts",
      description: "Short versions, teasers and platform-specific deliverables.",
    },
    {
      id: "svc_7",
      index: "07",
      title: "Post-production care",
      description: "Revisions, recuts and ongoing finishing after the first lock.",
    },
  ],
  experience: [
    {
      id: "exp_1",
      role: "[Role title]",
      organisation: "[Studio or production]",
      period: "[Years]",
      summary: "Describe a real editing role, house or freelance chapter. Do not invent employment history.",
    },
    {
      id: "exp_2",
      role: "[Collaborative role]",
      organisation: "[Director, brand or house]",
      period: "[Years]",
      summary: "Note a genuine collaboration once you have permission to name it.",
    },
  ],
  achievements: [
    {
      id: "ach_1",
      title: "[Festival, award or certification]",
      detail: "Add only credits you actually hold. This line is a placeholder.",
    },
  ],
  testimonials: [
    {
      id: "tst_1",
      quote:
        "Placeholder testimonial. Replace with a real director or client quote, or hide this section until you have one.",
      author: "[Client name]",
      role: "[Role, production]",
      placeholder: true,
    },
    {
      id: "tst_2",
      quote: "A second placeholder. Testimonials should be attributed and approved.",
      author: "[Client name]",
      role: "[Role, production]",
      placeholder: true,
    },
  ],
  contact: {
    eyebrow: "Commission",
    heading: "Tell me what you want the film to do.",
    body: "New cuts, recuts, grades and retainers. Replace the contact details below with your own.",
    email: "hello@example.com",
    phone: "",
    linkedin: "https://www.linkedin.com/",
    github: "https://vimeo.com/",
    other: [],
    formNote: "Messages are stored locally for the site owner until a mail provider is connected.",
  },
  sections: [
    { id: "sec_hero", type: "hero", label: "Hero", visible: true, layout: "asymmetric", paddingY: 0, background: "transparent", content: {} },
    { id: "sec_about", type: "about", label: "About", visible: true, layout: "split", paddingY: 112, background: "transparent", content: {} },
    { id: "sec_projects", type: "projects", label: "Selected films", visible: true, layout: "full", paddingY: 112, background: "transparent", content: {} },
    { id: "sec_skills", type: "skills", label: "Skills", visible: true, layout: "default", paddingY: 96, background: "transparent", content: {} },
    { id: "sec_services", type: "services", label: "Services", visible: true, layout: "default", paddingY: 96, background: "transparent", content: {} },
    { id: "sec_experience", type: "experience", label: "Experience", visible: true, layout: "split", paddingY: 96, background: "transparent", content: {} },
    { id: "sec_testimonials", type: "testimonials", label: "Testimonials", visible: true, layout: "default", paddingY: 96, background: "transparent", content: {} },
    { id: "sec_contact", type: "contact", label: "Contact", visible: true, layout: "split", paddingY: 112, background: "transparent", content: {} },
  ],
};
