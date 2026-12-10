"use client";

import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN, ScoreBar } from "@/components/ui";
import { bests } from "@/lib/progress";
import { dateLabel, KIND_LABEL, Loading, pct, PlaceholderNote, useAttempts, useEvent } from "./studyShared";

export function Overview() {
  const { event } = useEvent();
  const attempts = useAttempts();

  if (!event) {
    return <AppShell title="Overview"><Loading /></AppShell>;
  }

  const noTest = !event.placeholder && event.roundOne.questions === null;
  const mine = attempts.filter((a) => a.event === event.slug || a.event === "general");
  const recent = [...mine].reverse().slice(0, 5);
  const weakest = bests("skill", event.slug)
    .sort((a, b) => a.got / a.of - b.got / b.of)
    .slice(0, 4);
  const skillFor = (label: string) => event.skills.find((s) => `${s.code} ${s.name}` === label);

  return (
    <AppShell
      title="Overview"
      intro={
        <>
          {event.name} is a {event.category.toLowerCase()} event for {event.teamSize.toLowerCase()} competitors. {event.summary}
        </>
      }
    >
      {event.placeholder && (
        <div className="mb-8">
          <PlaceholderNote event={event} />
        </div>
      )}

      <div className="grid gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-2">
        <section className="bg-surface p-6">
          <h2 className="display text-[28px]">Round One</h2>
          {noTest ? (
            <p className="mt-3 text-[15px] text-ink/80">This event has no written test. Round One is not scored here, so the general practice set is the closest thing for warming up.</p>
          ) : (
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[13px] text-muted">Questions</dt>
                <dd className="display num mt-1 text-[40px]">{event.roundOne.questions ?? 50}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-muted">Minutes</dt>
                <dd className="display num mt-1 text-[40px]">{event.roundOne.minutes ?? 60}</dd>
              </div>
            </dl>
          )}
          <p className="mt-4 text-[14px] text-muted">{event.roundOne.notes}</p>
          <div className="mt-5">
            <Link href="/app/test" className={BTN.primary}>
              Start a practice test
            </Link>
          </div>
        </section>
        <section className="bg-surface p-6">
          <h2 className="display text-[28px]">Round Two</h2>
          <dl className="mt-4">
            <dt className="text-[13px] text-muted">Skills with a rating sheet here</dt>
            <dd className="display num mt-1 text-[40px]">{event.skills.length}</dd>
          </dl>
          <p className="mt-4 text-[14px] text-muted">{event.awardThreshold}</p>
          <div className="mt-5">
            <Link href="/app/skills" className={BTN.primary}>
              Practise a skill
            </Link>
          </div>
        </section>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="recent-h">
          <h2 id="recent-h" className="display text-[24px]">
            Pick up where you left off
          </h2>
          {recent.length === 0 ? (
            <p className="mt-3 max-w-[52ch] text-[15px] text-ink/75">
              Nothing saved on this device yet. Your first attempt takes a few minutes: try a{" "}
              <Link href="/app/drills" className="text-teal underline underline-offset-2">
                ten-question topic drill
              </Link>{" "}
              or tick through{" "}
              <Link href="/app/skills" className="text-teal underline underline-offset-2">
                a rating sheet
              </Link>
              .
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {recent.map((a, i) => (
                <li key={`${a.at}-${i}`} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-medium">{a.label}</p>
                    <p className="text-[13px] text-muted">
                      {KIND_LABEL[a.kind]} on {dateLabel(a.at)}
                    </p>
                  </div>
                  <p className="num text-[15px] font-medium">
                    {pct(a.got, a.of)}%<span className="ml-2 text-[13px] font-normal text-muted">{a.got}/{a.of}</span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="weak-h">
          <h2 id="weak-h" className="display text-[24px]">
            Weakest skills
          </h2>
          {weakest.length === 0 ? (
            <p className="mt-3 text-[15px] text-ink/75">{event.skills.length ? "Score a skill and the lowest results gather here." : "Skills appear here once this event has rating sheets."}</p>
          ) : (
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {weakest.map((a) => {
                const s = skillFor(a.label);
                const inner = (
                  <>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[15px] font-medium">{a.label}</span>
                      <span className="num text-[14px]">{pct(a.got, a.of)}%</span>
                    </div>
                    <ScoreBar share={a.got / a.of} className="mt-2" />
                  </>
                );
                return (
                  <li key={a.label}>
                    {s ? (
                      <Link href={`/app/skills/${s.id}`} className="block py-3 hover:bg-paper">
                        {inner}
                      </Link>
                    ) : (
                      <div className="py-3">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </AppShell>
  );
}
