"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "../AppShell";
import { BTN } from "@/components/ui";
import { PASS_SHARE } from "@/lib/hosa-config";
import type { Attempt } from "@/lib/progress";
import { FormPanel, Meter, ago } from "../parts";
import { Segmented } from "./shared";
import { Loading, PlaceholderNote, useAttempts, useEvent } from "./studyShared";

type Filter = "all" | "new" | "below" | "cleared";
const share = (a: Attempt) => (a.of ? a.got / a.of : 0);

export function Skills() {
  const { event } = useEvent();
  const attempts = useAttempts();
  const [filter, setFilter] = useState<Filter>("all");
  if (!event) return <AppShell title="Skills" room="skills"><Loading /></AppShell>;

  // skill attempts are saved as "<code> <name>"
  const stats = new Map<string, { best: Attempt; last: number; tries: number }>();
  for (const a of attempts) {
    if (a.kind !== "skill" || a.event !== event.slug) continue;
    const p = stats.get(a.label);
    if (!p) stats.set(a.label, { best: a, last: a.at, tries: 1 });
    else stats.set(a.label, { best: share(a) > share(p.best) ? a : p.best, last: Math.max(p.last, a.at), tries: p.tries + 1 });
  }
  const statFor = (s: { code: string; name: string }) => stats.get(`${s.code} ${s.name}`) ?? stats.get(s.name);

  const rows = event.skills.map((s) => ({ s, st: statFor(s) }));
  const cleared = rows.filter((r) => r.st && share(r.st.best) >= PASS_SHARE).length;
  const best = rows.reduce((m, r) => (r.st ? Math.max(m, share(r.st.best)) : m), -1);
  const totalPoints = event.skills.reduce((a, s) => a + s.totalPoints, 0);
  const totalMin = event.skills.reduce((a, s) => a + (s.minutes ?? 5), 0);
  const shown = rows.filter(({ st }) => (filter === "all" ? true : filter === "new" ? !st : filter === "cleared" ? st && share(st.best) >= PASS_SHARE : st && share(st.best) < PASS_SHARE));
  const nextUp = rows.find((r) => !r.st) ?? [...rows].filter((r) => r.st).sort((a, b) => share(a.st!.best) - share(b.st!.best))[0];

  return (
    <AppShell
      room="skills"
      title="Skills"
      intro="Every skill is scored on a rating sheet. Study the steps, then run it against the clock and tick each one as you go."
      figures={[
        { label: "Skills", value: event.skills.length },
        { label: "Points in all", value: totalPoints },
        { label: "Cleared at 70%", value: cleared, unit: `of ${event.skills.length}`, accent: "sun" },
        { label: "Best score", value: best < 0 ? "None" : `${Math.round(best * 100)}%` },
      ]}
      actions={
        nextUp && (
          <Link href={`/app/skills/${nextUp.s.id}`} className={BTN.sun}>
            {nextUp.st ? `Rerun ${nextUp.s.code}` : `Start ${nextUp.s.code}`}
          </Link>
        )
      }
    >
      {event.skills.length === 0 ? (
        <PlaceholderNote event={event} />
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Segmented
              label="Show skills"
              value={filter}
              onPick={setFilter}
              options={[
                { id: "all", name: `All ${rows.length}` },
                { id: "new", name: `Not tried ${rows.filter((r) => !r.st).length}` },
                { id: "below", name: `Below 70% ${rows.filter((r) => r.st && share(r.st.best) < PASS_SHARE).length}` },
                { id: "cleared", name: `Cleared ${cleared}` },
              ]}
            />
            <p className="num text-[14px] text-muted">{totalMin} minutes to run every sheet once</p>
          </div>

          <FormPanel tab="Rating sheets" code={`${event.name}, Round Two`} bodyClass="overflow-hidden">
            <table className="w-full text-left">
              <thead className="hidden border-b border-line bg-paper text-[12.5px] text-muted md:table-header-group">
                <tr>
                  <th scope="col" className="w-[112px] py-2.5 pl-5 pr-3 font-normal">Code</th>
                  <th scope="col" className="py-2.5 pr-3 font-normal">Skill</th>
                  <th scope="col" className="num w-[64px] py-2.5 pr-3 text-right font-normal">Steps</th>
                  <th scope="col" className="w-[56px] py-2.5 pr-3 text-right font-normal">Min</th>
                  <th scope="col" className="w-[64px] py-2.5 pr-5 text-right font-normal">Points</th>
                  <th scope="col" className="w-[200px] py-2.5 pr-3 font-normal">Best</th>
                  <th scope="col" className="w-[120px] py-2.5 pr-5 font-normal">Last tried</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {shown.map(({ s, st }) => {
                  const v = st ? share(st.best) : 0;
                  const crit = s.steps.filter((x) => x.critical).length;
                  const pass = v >= PASS_SHARE;
                  return (
                    <tr key={s.id} className="group relative block transition-colors hover:bg-paper md:table-row">
                      <td className="num block whitespace-nowrap px-4 pt-3.5 text-[13px] text-muted md:table-cell md:py-4 md:pl-5 md:pr-3 md:align-top md:text-[14px]">{s.code}</td>
                      <td className="block px-4 md:table-cell md:px-0 md:py-4 md:pr-3">
                        <Link href={`/app/skills/${s.id}`} className="block text-[16px] font-medium leading-snug after:absolute after:inset-0 group-hover:text-field">
                          {s.name}
                        </Link>
                        <span className="mt-0.5 block text-[13.5px] text-muted">
                          {crit > 0 ? <span className="text-coral-r2">{crit} critical {crit === 1 ? "step" : "steps"}</span> : "No critical steps"}
                          {s.equipment.length > 0 && `, ${s.equipment.length} pieces of equipment`}
                        </span>
                        <span className="num mt-1 block text-[13.5px] text-ink/70 md:hidden">
                          {s.steps.length} steps, {s.minutes ?? 5} min, {s.totalPoints} points
                        </span>
                      </td>
                      <td className="num hidden py-4 pr-3 text-right text-[15px] md:table-cell">{s.steps.length}</td>
                      <td className="num hidden py-4 pr-3 text-right text-[15px] md:table-cell">{s.minutes ?? 5}</td>
                      <td className="num hidden py-4 pr-5 text-right text-[15px] font-medium md:table-cell">{s.totalPoints}</td>
                      <td className="block px-4 pt-3 md:table-cell md:px-0 md:py-4 md:pr-3">
                        <span className="flex items-center gap-3">
                          <Meter share={v} empty={!st} className="flex-1" />
                          <span className={`num w-11 text-right text-[15px] ${st ? (pass ? "font-semibold text-field" : "font-semibold text-coral-r2") : "text-muted"}`}>{st ? `${Math.round(v * 100)}%` : "New"}</span>
                        </span>
                      </td>
                      <td className="block px-4 pb-3.5 pt-1 text-[13.5px] text-muted md:table-cell md:py-4 md:pr-5 md:pt-4">
                        {st ? (
                          <>
                            {ago(st.last)}
                            <span className="num text-[12.5px] max-md:before:content-[',_'] md:block">
                              {st.tries} {st.tries === 1 ? "try" : "tries"}
                            </span>
                          </>
                        ) : (
                          "Not yet"
                        )}
                      </td>
                    </tr>
                  );
                })}
                {shown.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-6 text-[15px] text-ink/75">
                      Nothing in this group yet.
                    </td>
                  </tr>
                )}
              </tbody>
              <tfoot className="hidden border-t border-ink/70 md:table-footer-group">
                <tr className="text-[14px]">
                  <td className="py-3 pl-5" />
                  <td className="py-3 pr-3 font-medium">Total</td>
                  <td className="num py-3 pr-3 text-right">{event.skills.reduce((a, s) => a + s.steps.length, 0)}</td>
                  <td className="num py-3 pr-3 text-right">{totalMin}</td>
                  <td className="num py-3 pr-5 text-right font-semibold">{totalPoints}</td>
                  <td colSpan={2} className="py-3 pr-5 text-muted">
                    The tick on each bar marks 70%
                  </td>
                </tr>
              </tfoot>
            </table>
          </FormPanel>
        </>
      )}
    </AppShell>
  );
}
