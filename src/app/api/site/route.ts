import { NextResponse } from "next/server";
import { getPublished } from "@/lib/site-store";

export async function GET() {
  const document = await getPublished();
  return NextResponse.json({ document });
}
