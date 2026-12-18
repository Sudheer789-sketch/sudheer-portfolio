import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getDraft } from "@/lib/site-store";
import { WorkPageEditor } from "@/components/editor/WorkPageEditor";

export default async function StudioWorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/");

  const { id } = await params;
  const document = await getDraft();
  const exists = document.projects.some((p) => p.id === id);
  if (!exists) notFound();

  return <WorkPageEditor document={document} projectId={id} />;
}
