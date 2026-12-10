import Link from "next/link";
import { Mark } from "@/components/app/Mark";
import { NOT_AFFILIATED } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Rounds, home">
            <Mark size={22} />
            <span className="display text-[22px] leading-none">Rounds</span>
          </Link>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-ink/75 md:col-span-3">
          <a href="#how" className="hover:text-ink">How it works</a>
          <a href="#events" className="hover:text-ink">Events</a>
          <a href="#clinic" className="hover:text-ink">Clinic tour</a>
        </nav>
        <div className="max-w-[56ch] space-y-2 text-[13px] text-muted md:col-span-5">
          <p>{NOT_AFFILIATED}</p>
          <p>Rating sheets summarised from the 2026-2027 HOSA guidelines; check the official guidelines before competing.</p>
        </div>
      </div>
    </footer>
  );
}
