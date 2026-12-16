import Link from "next/link";
import { BTN } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[560px] flex-col justify-center px-6">
      <p className="num text-[14px] text-muted">404</p>
      <h1 className="display mt-1 text-[40px] leading-tight">This page isn&apos;t here</h1>
      <p className="mt-3 text-[16px] text-ink/80">The link may be old, or the address mistyped.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/app" className={BTN.primary}>
          Go to your practice
        </Link>
        <Link href="/" className={BTN.secondary}>
          Home
        </Link>
      </div>
    </main>
  );
}
