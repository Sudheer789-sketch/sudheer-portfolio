import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getDraft } from "@/lib/site-store";
import { StudioShell } from "@/components/editor/StudioShell";

export default async function StudioPage() {
  const session = await getAdminSession();
  if (!session) redirect("/");
  const document = await getDraft();
  return <StudioShell document={document} />;
}
