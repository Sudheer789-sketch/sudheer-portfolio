import { NextResponse } from "next/server";
import { createSession, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const password = String(body?.password || "");
  if (!password) {
    return NextResponse.json({ error: "Password required" }, { status: 400 });
  }
  const ok = await verifyPassword(password);
  if (!ok) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }
  await createSession();
  return NextResponse.json({ ok: true });
}
