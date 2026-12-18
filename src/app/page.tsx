import { getPublished } from "@/lib/site-store";
import { Portfolio } from "@/components/portfolio/Portfolio";

export default async function HomePage() {
  const document = await getPublished();
  return <Portfolio document={document} />;
}
