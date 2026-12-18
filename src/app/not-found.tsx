import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f3eee4] px-6">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#6b6156]">404</p>
      <h1 className="display mt-4 text-6xl">This page is not in the reel.</h1>
      <Link href="/" className="mt-8 border border-[#14110d] px-6 py-3 text-[11px] uppercase tracking-[0.2em]">
        Return
      </Link>
    </div>
  );
}
