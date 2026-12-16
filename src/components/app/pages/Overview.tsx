"use client";

import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN } from "@/components/ui";
import { PASS_SHARE, type HosaEvent } from "@/lib/hosa-config";
import type { Attempt } from "@/lib/progress";
import { TOPICS } from "@/lib/mock/types";
import { useCourse, useCourseProgress } from "@/lib/api";
import { FormPanel, Meter, SectionLabel, TopicWeights, ago } from "../parts";
import { Odometer } from "../Odometer";
import { KIND_LABEL, Loading, pct, PlaceholderNote, useAttempts, useEvent } from "./studyShared";

const share = (a: Attempt) => (a.of ? a.got / a.of : 0);

function bestMap(list: Attempt[]) {
  const m = new Map<string, Attempt>();
  for (const a of list) {
    const p = m.get(a.label);
    if (!p || share(a) > share(p)) m.set(a.label, a);
  }
  return m;
}

const DAY_KIND = { lesson: "a lesson", review: "card review", "weak-area-review": "weak-area review", "mock-test": "a mock test" } as const;

/** Where an attempt can be picked up again. */
function hrefFor(a: Attempt, ev: HosaEvent) {
  if (a.kind === "skill") {
    const s = ev.skills.find((k) => `${k.code} ${k.name}` === a.label || k.name === a.label);
    return s ? `/app/skills/${s.id}` : "/app/skills";
  }
  return { test: "/app/test", drill: "/app/drills", buzz: "/buzz", supply: "/app/equipment", steps: "/app/cards" }[a.kind] ?? "/app";
}

export function Overview() {
  const { event } = useEvent();
  const attempts = useAttempts();
  const course = useCourse(event?.slug ?? "");
  const { progress } = useCourseProgress(event?.slug ?? "");
  if (!event) return <AppShell title="Overview" room="skills"><Loading /></AppShell>;

  const mine = attempts.filter((a) => a.event === event.slug);
  const last = [...mine].sort((a, b) => b.at - a.at)[0];
  const skillBest = bestMap(mine.filter((a) => a.kind === "skill"));
  const lastSkill = new Map<string, number>();
  for (const a of mine) if (a.kind === "skill") lastSkill.set(a.label, Math.max(lastSkill.get(a.label) ?? 0, a.at));
  const bestFor = (s: { code: string; name: string }) => skillBest.get(`${s.code} ${s.name}`) ?? skillBest.get(s.name);
  const cleared = event.skills.filter((s) => {
    const b = bestFor(s);
    return b ? share(b) >= PASS_SHARE : false;
  }).length;
  const tests = mine.filter((a) => a.kind === "test");
  const bestTest = tests.length ? Math.max(...tests.map(share)) : null;
  const days = new Set(attempts.map((a) => new Date(a.at).toDateString())).size;
  const noTest = !event.placeholder && event.roundOne.questions === null;
  const q = event.roundOne.questions ?? 50;
  const min = event.roundOne.minutes ?? 60;
  const totalPoints = event.skills.reduce((a, s) => a + s.totalPoints, 0);
  const first = event.skills[0];
  const intro = event.summary.split(/(?<=\.)\s/)[0];

  /* suggestions, most useful first */
  const weak = event.skills
    .map((s) => ({ s, b: bestFor(s) }))
    .filter((x) => x.b && share(x.b) < PASS_SHARE)
    .sort((a, b) => share(a.b!) - share(b.b!))[0];
  const untried = event.skills.find((s) => !bestFor(s));
  const drillBest = bestMap(attempts.filter((a) => a.kind === "drill"));
  const topics = course.info?.topics ?? TOPICS;
  const topic = topics.map((t) => ({ t, b: drillBest.get(t.name) })).sort((a, b) => (a.b ? share(a.b) : -1) - (b.b ? share(b.b) : -1))[0];
  const next: { title: string; meta: string; href: string; critical?: boolean }[] = [];
  if (progress?.next) next.push({ title: `Continue your course: week ${progress.next.week}, day ${progress.next.day}`, meta: `${progress.finished} of ${progress.total} days done. Today: ${DAY_KIND[progress.next.kind]}, about ${progress.next.minutes} minutes`, href: "/app/course" });
  if (weak) next.push({ title: `Run ${weak.s.code} ${weak.s.name} again`, meta: `Best ${pct(weak.b!.got, weak.b!.of)}%, ${Math.ceil(weak.s.totalPoints * PASS_SHARE) - weak.b!.got} points short of 70%`, href: `/app/skills/${weak.s.id}`, critical: true });
  if (untried) next.push({ title: `Try ${untried.code} ${untried.name}`, meta: `Not tried yet. ${untried.minutes ?? 5} minutes, ${untried.steps.length} steps, ${untried.totalPoints} points`, href: `/app/skills/${untried.id}` });
  if (!noTest) next.push(bestTest === null ? { title: "Take a quick written test", meta: "Ten questions, no clock, the reason after each answer", href: "/app/test" } : { title: "Sit a full written test", meta: `${q} questions in ${min} minutes. Your best is ${Math.round(bestTest * 100)}%`, href: "/app/test" });
  if (topic) next.push({ title: `Drill ${topic.t.name.toLowerCase()}`, meta: topic.b ? `Best ${pct(topic.b.got, topic.b.of)}% on this topic` : "Ten questions on one topic, not tried yet", href: "/app/drills" });
  next.push({ title: "Put a skill's steps in order", meta: "Flashcards, skill steps tab", href: "/app/cards" });

  const recent = [...mine].sort((a, b) => b.at - a.at).slice(0, 6);

  return (
    <AppShell
      room="skills"
      title={event.name}
      intro={intro}
      figures={[
        ...(noTest ? [] : [{ label: "Test questions", value: q }, { label: "Minutes", value: min }]),
        { label: "Skills", value: event.skills.length },
        { label: "Cleared at 70%", value: cleared, unit: `of ${event.skills.length}`, accent: "sun" as const },
      ]}
      actions={
        <>
          {last ? (
            <Link href={hrefFor(last, event)} className={BTN.sun}>
              Continue {KIND_LABEL[last.kind].toLowerCase()}
            </Link>
          ) : first ? (
            <Link href={`/app/skills/${first.id}`} className={BTN.sun}>
              Start with {first.code}
            </Link>
          ) : progress?.next ? (
            <Link href="/app/course" className={BTN.sun}>
              Start the course
            </Link>
          ) : (
            <Link href="/app/test" className={BTN.sun}>
              Start a practice test
            </Link>
          )}
          <Link href="/app/guide" className={BTN.onField}>
            Read the event guide
          </Link>
        </>
      }
    >
      {event.placeholder && (
        <div className="mb-10">
          <PlaceholderNote event={event} />
        </div>
      )}

      {/* continue */}
      <FormPanel tab={last ? "Pick up where you left off" : "Start here"} tone="sun" code={last ? ago(last.at) : "First attempt"} className="mb-12">
        {last ? (
          <div className="grid items-center gap-x-8 gap-y-4 p-5 md:grid-cols-[1fr_auto_auto] md:p-6">
            <div className="min-w-0">
              <p className="text-[13.5px] text-muted">{KIND_LABEL[last.kind]}</p>
              <p className="display mt-1 text-[24px] leading-tight md:text-[28px]" style={{ fontWeight: 700 }}>
                {last.label}
              </p>
              <Meter share={share(last)} className="mt-4 max-w-[360px]" />
            </div>
            <div className="flex items-baseline gap-2">
              <Odometer value={pct(last.got, last.of)} suffix="%" className="display text-[48px]" />
              <span className="num text-[14px] text-muted">
                {last.got} of {last.of}
              </span>
            </div>
            <Link href={hrefFor(last, event)} className={BTN.primary}>
              Continue
            </Link>
          </div>
        ) : (
          <div className="grid items-center gap-x-8 gap-y-4 p-5 md:grid-cols-[1fr_auto] md:p-6">
            <div>
              <p className="display text-[24px] leading-tight md:text-[28px]" style={{ fontWeight: 700 }}>
                {first ? `${first.code} ${first.name}` : progress?.next ? `Week ${progress.next.week}, day ${progress.next.day} of your course` : "A ten-question quick test"}
              </p>
              <p className="mt-1.5 max-w-[60ch] text-[15.5px] text-ink/75">
                {first
                  ? `The shortest way in: ${first.minutes ?? 5} minutes on the clock, ${first.steps.length} steps on the sheet, ${first.totalPoints} points. Tick each step as you perform it.`
                  : progress?.next
                    ? `A short lesson, new flashcards and a quiz, about ${progress.next.minutes} minutes. ${progress.total} days in all.`
                    : "No clock, and the reason shows after each answer."}
              </p>
            </div>
            <Link href={first ? `/app/skills/${first.id}` : progress?.next ? "/app/course" : "/app/test"} className={BTN.primary}>
              {first ? "Open the rating sheet" : progress?.next ? "Open the course" : "Start a quick test"}
            </Link>
          </div>
        )}
      </FormPanel>

      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        {/* Round Two */}
        <FormPanel tab="Round Two" code={`${event.skills.length} rating sheets, ${totalPoints} points`} id="r2-h">
          {event.skills.length === 0 ? (
            <p className="p-5 text-[15px] text-ink/75">Skills appear here once this event has converted rating sheets.</p>
          ) : (
            <>
              <ul className="divide-y divide-line">
                {event.skills.map((s) => {
                  const b = bestFor(s);
                  const v = b ? share(b) : 0;
                  return (
                    <li key={s.id}>
                      <Link href={`/app/skills/${s.id}`} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 transition-colors hover:bg-paper sm:grid-cols-[minmax(0,1fr)_110px_44px] md:px-5">
                        <span className="min-w-0">
                          <span className="num block text-[12.5px] text-muted">{s.code}</span>
                          <span className="block truncate text-[15.5px] font-medium">{s.name}</span>
                        </span>
                        <Meter share={v} empty={!b} className="max-sm:col-span-2 max-sm:row-start-2" />
                        <span className={`num text-right text-[14.5px] ${b ? (v >= PASS_SHARE ? "font-semibold text-field" : "font-semibold text-coral-r2") : "text-muted"}`}>{b ? `${Math.round(v * 100)}%` : "New"}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center justify-between gap-3 border-t border-line bg-paper px-4 py-3 md:px-5">
                <span className="num text-[14px] text-muted">
                  {cleared} of {event.skills.length} cleared at 70%
                </span>
                <Link href="/app/skills" className={BTN.quiet}>
                  All skills
                </Link>
              </div>
            </>
          )}
        </FormPanel>

        {/* Round One */}
        <FormPanel tab="Round One" tone="ink" code={noTest ? "No written test" : "Written test"} id="r1-h">
          {noTest ? (
            <p className="p-5 text-[15px] text-ink/80">{event.name} has no written test, so Round One is not scored here. The general practice set is there for warming up.</p>
          ) : (
            <>
              <dl className="grid grid-cols-3 divide-x divide-line border-b border-line">
                {[
                  ["Questions", q],
                  ["Minutes", min],
                  ["Best", bestTest === null ? "None" : `${Math.round(bestTest * 100)}%`],
                ].map(([k, v]) => (
                  <div key={k} className="px-4 py-3.5 md:px-5">
                    <dt className="text-[12.5px] text-muted">{k}</dt>
                    <dd className="display num mt-0.5 text-[28px]" style={{ fontWeight: 700 }}>
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="p-4 md:p-5">
                {event.testTopics.length > 0 ? (
                  <>
                    <p className="mb-3 text-[13.5px] text-muted">What the test covers</p>
                    <TopicWeights topics={event.testTopics.slice(0, 8)} compact />
                  </>
                ) : (
                  <p className="text-[14.5px] text-ink/75">{event.roundOne.notes}</p>
                )}
                <Link href="/app/test" className={`${BTN.primary} mt-5`}>
                  Start a practice test
                </Link>
              </div>
            </>
          )}
        </FormPanel>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section aria-labelledby="next-h">
          <SectionLabel id="next-h" aside={`${next.length} steps`}>
            Practise next
          </SectionLabel>
          <ol className="divide-y divide-line">
            {next.slice(0, 5).map((n, i) => (
              <li key={n.title}>
                <Link href={n.href} className="group relative grid grid-cols-[32px_1fr_auto] items-start gap-x-3 py-3.5 pl-2 pr-1 transition-colors hover:bg-surface">
                  {n.critical && <span className="absolute inset-y-2 left-0 w-[3px] bg-coral-r2" aria-hidden />}
                  <span className="num pt-0.5 text-[14px] text-muted">{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-medium">{n.title}</span>
                    <span className="block text-[14px] text-muted">{n.meta}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="recent-h">
          <SectionLabel id="recent-h" tone="ink" aside={days ? `${days} day${days === 1 ? "" : "s"} practised` : undefined}>
            Recent
          </SectionLabel>
          {recent.length === 0 ? (
            <p className="text-[15px] text-ink/75">Nothing saved on this device yet. Scores land here as soon as you finish a sheet, a drill or a test.</p>
          ) : (
            <table className="w-full text-left text-[14.5px]">
              <thead className="sr-only">
                <tr>
                  <th>Activity</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {recent.map((a, i) => (
                  <tr key={`${a.at}-${i}`}>
                    <td className="py-2.5 pr-3">
                      <span className="block truncate font-medium">{a.label}</span>
                      <span className="block text-[13px] text-muted">
                        {KIND_LABEL[a.kind]}, {ago(a.at).toLowerCase()}
                      </span>
                    </td>
                    <td className="num py-2.5 text-right align-top">
                      <span className={`font-semibold ${share(a) >= PASS_SHARE ? "text-field" : "text-ink"}`}>{pct(a.got, a.of)}%</span>
                      <span className="block text-[12.5px] text-muted">
                        {a.got}/{a.of}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Link href="/app/progress" className={`${BTN.quiet} mt-3 -ml-2`}>
            See all progress
          </Link>
        </section>
      </div>
    </AppShell>
  );
}
