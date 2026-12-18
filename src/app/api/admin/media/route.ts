import { NextResponse } from "next/server";
import { adminOr401 } from "@/lib/api-guard";
import { prisma } from "@/lib/db";
import { storeImage } from "@/lib/storage";

export async function GET() {
  const denied = await adminOr401();
  if (denied) return denied;
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ media });
}

export async function POST(request: Request) {
  const denied = await adminOr401();
  if (denied) return denied;
  const form = await request.formData();
  const file = form.get("file");
  const alt = String(form.get("alt") || "");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File required" }, { status: 400 });
  }
  const stored = await storeImage(file);
  const media = await prisma.media.create({
    data: {
      filename: stored.filename,
      url: stored.url,
      alt,
      mimeType: file.type || "image/jpeg",
    },
  });
  return NextResponse.json({ media });
}
