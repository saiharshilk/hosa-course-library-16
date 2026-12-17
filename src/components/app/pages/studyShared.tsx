"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { eventBySlug, type HosaEvent } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { loadAttempts, type Attempt } from "@/lib/progress";

/** Every practice item comes from the event's course, built from its textbooks and guidelines. */
export const PRACTICE_NOTE = "Questions from your event's course, built from its textbooks and guidelines. Not official HOSA test items.";

/** The signed-in event, or null until the profile has loaded. */
export function useEvent(): { event: HosaEvent | null } {
  const { profile } = useProfile();
  return { event: profile ? eventBySlug(profile.event) : null };
}

/** Attempts saved on this device, read after mount. */
export function useAttempts(): Attempt[] {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads localStorage after mount
    setAttempts(loadAttempts());
  }, []);
  return attempts;
}

export const pct = (got: number, of: number) => (of ? Math.round((got / of) * 100) : 0);

export const dateLabel = (at: number) => new Date(at).toLocaleDateString(undefined, { month: "short", day: "numeric" });

export const KIND_LABEL: Record<Attempt["kind"], string> = {
  skill: "Skill",
  test: "Written test",
  drill: "Topic drill",
  buzz: "Buzzer",
  supply: "Supply",
  steps: "Steps",
};

export function PlaceholderNote({ event }: { event: HosaEvent }) {
  return (
    <div className="rounded-[10px] border border-line border-l-[3px] border-l-amber bg-surface px-4 py-3 text-[14.5px] text-ink/80">
      The rating sheets for {event.name} aren&apos;t in the app yet, so there are no skills to practise here. Its course, written test and drills are ready. Read the{" "}
      <Link href="/app/guide" className="text-teal underline underline-offset-2">
        event guide
      </Link>{" "}
      for the official format, or switch to another event in the rail.
    </div>
  );
}

export function Loading() {
  return <p className="text-[14.5px] text-muted">Loading your profile.</p>;
}
