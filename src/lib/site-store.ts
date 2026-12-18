import { prisma } from "./db";
import { defaultDocument } from "./default-content";
import type { SiteDocument } from "./types";

function parse(raw: string): SiteDocument {
  return JSON.parse(raw) as SiteDocument;
}

export async function ensureSite() {
  const existing = await prisma.site.findUnique({ where: { id: "main" } });
  if (existing) return existing;
  const payload = JSON.stringify(defaultDocument);
  return prisma.site.create({
    data: { id: "main", draft: payload, published: payload },
  });
}

export async function getPublished(): Promise<SiteDocument> {
  try {
    const site = await ensureSite();
    return parse(site.published);
  } catch {
    return defaultDocument;
  }
}

export async function getDraft(): Promise<SiteDocument> {
  try {
    const site = await ensureSite();
    return parse(site.draft);
  } catch {
    return defaultDocument;
  }
}

export async function saveDraft(doc: SiteDocument, note = "Draft saved") {
  await ensureSite();
  const snapshot = JSON.stringify(doc);
  await prisma.site.update({
    where: { id: "main" },
    data: { draft: snapshot },
  });
  await prisma.version.create({
    data: { kind: "draft", note, snapshot },
  });
}

export async function publishDraft(note = "Published") {
  const site = await ensureSite();
  await prisma.site.update({
    where: { id: "main" },
    data: { published: site.draft },
  });
  await prisma.version.create({
    data: { kind: "publish", note, snapshot: site.draft },
  });
}

export async function restoreVersion(id: string) {
  const version = await prisma.version.findUnique({ where: { id } });
  if (!version) throw new Error("Version not found");
  await prisma.site.update({
    where: { id: "main" },
    data: { draft: version.snapshot },
  });
  return parse(version.snapshot);
}

export async function listVersions() {
  return prisma.version.findMany({
    orderBy: { createdAt: "desc" },
    take: 40,
    select: { id: true, kind: true, note: true, createdAt: true },
  });
}
