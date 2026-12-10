"use client";

import Link from "next/link";
import { BTN } from "@/components/ui";
import { useProfile } from "@/lib/profile";

export function Closing() {
  const { profile } = useProfile();
  return (
    <section className="border-b border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center md:px-8 md:py-20">
        <p className="display max-w-[22ch] text-[32px] md:text-[44px]">Your next score starts with step one.</p>
        <Link href={profile ? "/app" : "/start"} className={BTN.primary}>
          Start practising
        </Link>
      </div>
    </section>
  );
}
