import { NextResponse } from "next/server";
import { adminOr401 } from "@/lib/api-guard";
import { listVersions, restoreVersion } from "@/lib/site-store";

export async function GET() {
  const denied = await adminOr401();
  if (denied) return denied;
  const versions = await listVersions();
  return NextResponse.json({ versions });
}

export async function POST(request: Request) {
  const denied = await adminOr401();
  if (denied) return denied;
  const body = await request.json().catch(() => null);
  const id = String(body?.id || "");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const document = await restoreVersion(id);
  return NextResponse.json({ document });
}
