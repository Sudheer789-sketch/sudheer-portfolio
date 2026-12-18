import { NextResponse } from "next/server";
import { adminOr401 } from "@/lib/api-guard";
import { getDraft, saveDraft } from "@/lib/site-store";
import type { SiteDocument } from "@/lib/types";

export async function GET() {
  const denied = await adminOr401();
  if (denied) return denied;
  const document = await getDraft();
  return NextResponse.json({ document });
}

export async function PUT(request: Request) {
  const denied = await adminOr401();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  const document = body?.document as SiteDocument | undefined;
  if (!document) {
    return NextResponse.json({ error: "Missing document" }, { status: 400 });
  }
  await saveDraft(document, body?.note || "Draft saved");
  return NextResponse.json({ ok: true });
}
