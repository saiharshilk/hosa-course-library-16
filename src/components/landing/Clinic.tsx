import Link from "next/link";
import { BTN } from "@/components/ui";
import { ClinicPlan } from "./ClinicPlan";

export function Clinic() {
  return (
    <section id="clinic" className="scroll-mt-24 bg-mint">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-20 md:grid-cols-12 md:gap-12 md:px-8 md:py-24">
        <div className="md:col-span-5">
          <h2 className="display text-[36px] md:text-[48px]">Prefer to walk to your skill?</h2>
          <p className="mt-4 max-w-[46ch] text-[16.5px] text-ink/80">
            The clinic tour is an optional 3D walk-through. Move around a small clinic, walk up to the exam table and the skill starts. It runs on the same rating sheets as everything else, so nothing here depends on it.
          </p>
          <div className="mt-7">
            <Link href="/world" className={BTN.secondary}>
              Open the clinic tour
            </Link>
          </div>
        </div>
        <div className="md:col-span-7">
          <ClinicPlan />
        </div>
      </div>
    </section>
  );
}
