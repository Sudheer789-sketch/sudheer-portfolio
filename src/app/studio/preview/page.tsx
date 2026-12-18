import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getDraft } from "@/lib/site-store";
import { Portfolio } from "@/components/portfolio/Portfolio";
import Link from "next/link";

export default async function PreviewPage() {
  const session = await getAdminSession();
  if (!session) redirect("/");
  const document = await getDraft();
  return (
    <div>
      <div className="fixed left-4 top-4 z-50 border border-black/20 bg-white/90 px-3 py-2 text-[10px] uppercase tracking-[0.18em]">
        Draft preview · not public · <Link href="/studio">Back to editor</Link>
      </div>
      <Portfolio document={document} showAdminToggle={false} />
    </div>
  );
}
