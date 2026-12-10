"use client";

import Link from "next/link";
import { AppShell } from "../AppShell";
import { ScoreBar } from "@/components/ui";
import { bests } from "@/lib/progress";
import { Loading, pct, PlaceholderNote, useEvent } from "./studyShared";

export function Skills() {
  const { event } = useEvent();
  if (!event) return <AppShell title="Skills"><Loading /></AppShell>;

  const best = new Map(bests("skill", event.slug).map((a) => [a.label, a]));

  return (
    <AppShell title="Skills" intro="Each skill is scored on a rating sheet. Pick one to practise against the clock, or study its steps first.">
      {event.skills.length === 0 ? (
        <PlaceholderNote event={event} />
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {event.skills.map((s) => {
            const b = best.get(`${s.code} ${s.name}`);
            return (
              <li key={s.id}>
                <Link
                  href={`/app/skills/${s.id}`}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-1 py-4 hover:bg-surface md:grid-cols-[56px_1fr_auto_160px] md:px-3"
                >
                  <span className="num text-[14px] text-muted max-md:hidden">{s.code}</span>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-medium">
                      <span className="num mr-2 text-muted md:hidden">{s.code}</span>
                      {s.name}
                    </span>
                    <span className="num mt-0.5 block text-[13.5px] text-muted">
                      {s.minutes ?? 5} min, {s.totalPoints} points, {s.steps.length} steps
                    </span>
                  </span>
                  <span className="num text-right text-[15px] font-medium md:order-none">{b ? `${pct(b.got, b.of)}%` : <span className="font-normal text-muted">Not tried</span>}</span>
                  <span className="col-span-2 md:col-span-1">{b ? <ScoreBar share={b.got / b.of} /> : <span className="block h-1.5 rounded-full bg-line" aria-hidden />}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </AppShell>
  );
}
