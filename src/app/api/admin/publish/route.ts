import { NextResponse } from "next/server";
import { adminOr401 } from "@/lib/api-guard";
import { publishDraft } from "@/lib/site-store";

export async function POST(request: Request) {
  const denied = await adminOr401();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  await publishDraft(body?.note || "Published");
  return NextResponse.json({ ok: true });
}
