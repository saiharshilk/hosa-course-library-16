"use client";

import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN } from "@/components/ui";
import { eventBySlug, PASS_SHARE } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import type { Attempt } from "@/lib/progress";
import { TOPICS } from "@/lib/mock/types";
import { useCourse } from "@/lib/api";
import { useAttempts } from "./shared";
import { FormPanel, Meter, ScoreLine, SectionLabel } from "../parts";

const KIND: Record<Attempt["kind"], string> = { skill: "Skill", test: "Written test", drill: "Topic drill", buzz: "Quick round", supply: "Equipment", steps: "Step order" };
const share = (a: Attempt) => (a.of ? a.got / a.of : 0);
const pct = (n: number) => `${Math.round(n * 100)}%`;
const when = (t: number) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" });

function bestBy(list: Attempt[]) {
  const m = new Map<string, Attempt>();
  for (const a of list) {
    const p = m.get(a.label);
    if (!p || share(a) > share(p)) m.set(a.label, a);
  }
  return m;
}

export function Progress() {
  const { profile } = useProfile();
  const all = useAttempts();
  const ev = eventBySlug(profile?.event ?? "");
  const course = useCourse(profile?.event ?? "");

  if (all === null) return <AppShell title="Progress" room="trophy">{null}</AppShell>;

  const mine = all.filter((a) => a.event === ev.slug);
  const skillBest = bestBy(mine.filter((a) => a.kind === "skill"));
  // skill attempts are saved as "<code> <name>" (older ones may be just the name)
  const bestFor = (sk: { code: string; name: string }) => skillBest.get(`${sk.code} ${sk.name}`) ?? skillBest.get(sk.name);
  const cleared = ev.skills.filter((s) => (bestFor(s) ? share(bestFor(s)!) >= PASS_SHARE : false)).length;
  const tests = mine.filter((a) => a.kind === "test");
  const bestTest = tests.length ? Math.max(...tests.map(share)) : null;
  const drills = all.filter((a) => a.kind === "drill");
  const drillBest = bestBy(drills);
  const recent = [...mine].sort((a, b) => b.at - a.at).slice(0, 10);

  const weakSkills = [...ev.skills]
    .map((s) => ({ s, v: bestFor(s) ? share(bestFor(s)!) : -1 }))
    .filter((x) => x.v < PASS_SHARE)
    .sort((a, b) => a.v - b.v)
    .slice(0, 3);
  const topicScore = (t: { id: string; name: string }) => {
    const hit = [...drillBest.entries()].find(([l]) => l.toLowerCase() === t.name.toLowerCase() || l.toLowerCase() === t.id);
    return hit ? share(hit[1]) : -1;
  };
  const weakTopics = (course.info?.topics ?? TOPICS).map((t) => ({ t, v: topicScore(t) }))
    .filter((x) => x.v < PASS_SHARE)
    .sort((a, b) => a.v - b.v)
    .slice(0, 3);

  const has = (k: Attempt["kind"]) => all.some((a) => a.kind === k);
  const milestones: { name: string; done: boolean }[] = [
    { name: "Score your first rating sheet", done: all.some((a) => a.kind === "skill") },
    { name: "Clear a skill at 70% or better", done: all.some((a) => a.kind === "skill" && share(a) >= PASS_SHARE) },
    { name: "Score 90% or better on a skill", done: all.some((a) => a.kind === "skill" && share(a) >= 0.9) },
    { name: `Clear every ${ev.name} skill`, done: ev.skills.length > 0 && cleared === ev.skills.length },
    { name: "Finish a written test", done: has("test") },
    { name: "Score 70% or better on a written test", done: all.some((a) => a.kind === "test" && share(a) >= PASS_SHARE) },
    { name: "Finish five topic drills", done: drills.length >= 5 },
    { name: "Order a skill's steps without a slip", done: all.some((a) => a.kind === "steps" && a.got === a.of) },
    { name: "Gather a full kit with nothing extra", done: all.some((a) => a.kind === "supply" && a.got === a.of) },
    { name: "Practise on 7 different days", done: new Set(all.map((a) => new Date(a.at).toDateString())).size >= 7 },
  ];
  const doneCount = milestones.filter((m) => m.done).length;

  return (
    <AppShell
      room="trophy"
      title="Progress"
      intro={`Scores saved on this device for ${ev.name}. Drills count across all events.`}
      figures={[
        { label: "Attempts", value: mine.length },
        { label: "Skills cleared", value: cleared, unit: ev.skills.length ? `of ${ev.skills.length}` : undefined, accent: "sun" },
        { label: "Best test", value: bestTest === null ? "None" : pct(bestTest) },
        { label: "Days practised", value: new Set(all.map((a) => new Date(a.at).toDateString())).size },
      ]}
      actions={
        weakSkills[0] ? (
          <Link href={`/app/skills/${weakSkills[0].s.id}`} className={BTN.sun}>
            Practise {weakSkills[0].s.code}
          </Link>
        ) : undefined
      }
    >
      {mine.length > 1 && (
        <FormPanel tab="Every score, in order" code={`Last ${Math.min(14, mine.length)} attempts`} className="mb-12" bodyClass="px-4 pb-3 pt-5 md:px-6">
          <ScoreLine attempts={[...mine].sort((x, y) => x.at - y.at)} height={150} width={1000} />
        </FormPanel>
      )}
      <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="p-skills">
            <SectionLabel id="p-skills">Best score by skill</SectionLabel>
            {ev.skills.length === 0 ? (
              <p className="mt-3 text-[15px] text-ink/75">{ev.name} has no converted skill checklists yet. Switch event in the event guide to see skills.</p>
            ) : (
              <table className="mt-1 w-full text-left text-[14.5px]">
                <thead className="sr-only">
                  <tr>
                    <th>Skill</th>
                    <th>Best score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {ev.skills.map((s) => {
                    const b = bestFor(s);
                    return (
                      <tr key={s.id} className="align-middle">
                        <td className="py-3 pr-4">
                          <span className="num mr-2 text-muted">{s.code}</span>
                          {s.name}
                        </td>
                        <td className="w-[44%] py-3">
                          {b ? (
                            <div className="flex items-center gap-3">
                              <Meter share={share(b)} className="flex-1" />
                              <span className={`num w-11 text-right ${share(b) >= PASS_SHARE ? "font-semibold text-field" : "font-semibold text-coral-r2"}`}>{pct(share(b))}</span>
                            </div>
                          ) : (
                            <span className="text-[13.5px] text-muted">Not tried</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </section>

          <section aria-labelledby="p-recent">
            <SectionLabel id="p-recent" tone="ink">Recent attempts</SectionLabel>
            {recent.length === 0 ? (
              <div className="mt-3 text-[15px] text-ink/75">
                <p>Nothing saved yet. Score a rating sheet and it will appear here.</p>
                <Link href="/app/skills" className={`${BTN.primary} mt-4`}>
                  Open skills
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {recent.map((a, i) => (
                  <li key={a.at + "-" + i} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-2.5 text-[14.5px]">
                    <span>
                      {a.label}
                      <span className="block text-[13px] text-muted">
                        {KIND[a.kind]}, {when(a.at)}
                      </span>
                    </span>
                    <span className="num text-right">
                      {a.got}/{a.of} <span className="ml-1 text-muted">{pct(share(a))}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="min-w-0 space-y-12">
          <section aria-labelledby="p-next">
            <SectionLabel id="p-next" tone="coral">Practise next</SectionLabel>
            <div className="mt-3 space-y-5 text-[14.5px]">
              {weakSkills.length > 0 ? (
                <div>
                  <h3 className="text-[13.5px] text-muted">Skills</h3>
                  <ul className="mt-1 divide-y divide-line">
                    {weakSkills.map((x) => (
                      <li key={x.s.id} className="flex items-baseline justify-between gap-3 py-2">
                        <Link href="/app/skills" className="text-teal underline-offset-2 hover:underline">
                          {x.s.name}
                        </Link>
                        <span className="num text-[13px] text-muted">{x.v < 0 ? "Not tried" : pct(x.v)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : ev.skills.length > 0 ? (
                <p className="text-ink/75">Every skill is at {Math.round(PASS_SHARE * 100)}% or better. Aim for 90% on the critical steps.</p>
              ) : null}
              <div>
                <h3 className="text-[13.5px] text-muted">Topics</h3>
                <ul className="mt-1 divide-y divide-line">
                  {weakTopics.map((x) => (
                    <li key={x.t.id} className="flex items-baseline justify-between gap-3 py-2">
                      <Link href="/app/drills" className="text-teal underline-offset-2 hover:underline">
                        {x.t.name}
                      </Link>
                      <span className="num text-[13px] text-muted">{x.v < 0 ? "Not tried" : pct(x.v)}</span>
                    </li>
                  ))}
                  {weakTopics.length === 0 && <li className="py-2 text-ink/75">Every topic is at {Math.round(PASS_SHARE * 100)}% or better.</li>}
                </ul>
              </div>
              <Link href="/app/test" className={BTN.secondary}>
                Take a written test
              </Link>
            </div>
          </section>

          <section aria-labelledby="p-miles">
            <SectionLabel id="p-miles" tone="sun">Milestones</SectionLabel>
            <p className="num mt-2 text-[13px] text-muted">
              {doneCount} of {milestones.length} reached
            </p>
            <ul className="mt-1 divide-y divide-line">
              {milestones.map((m) => (
                <li key={m.name} className="flex items-start gap-3 py-2.5 text-[14.5px]">
                  <span className={`mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${m.done ? "border-teal bg-teal" : "border-ink/30"}`} aria-hidden>
                    {m.done && (
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="m2.5 6.2 2.2 2.3 4.8-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className={m.done ? "text-ink" : "text-ink/70"}>
                    {m.name}
                    <span className="sr-only">{m.done ? ", reached" : ", not yet"}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
