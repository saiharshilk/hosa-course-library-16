"use client";

import { AppShell } from "../AppShell";
import { BTN, CARD } from "@/components/ui";
import { EVENTS, eventBySlug } from "@/lib/hosa-config";
import { saveProfile, useProfile } from "@/lib/profile";
import resources from "../../../../data/events.json";

const RES = resources as { slug: string; resources: { title: string; url: string }[] }[];

const host = (u: string) => {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};
const safe = (u: string) => /^https?:\/\//i.test(u);

export function Guide() {
  const { profile } = useProfile();
  const ev = eventBySlug(profile?.event ?? "");
  const links = (RES.find((r) => r.slug === ev.slug)?.resources ?? []).filter((r) => safe(r.url));
  const totalPoints = ev.skills.reduce((a, s) => a + s.totalPoints, 0);

  return (
    <AppShell
      title={ev.name}
      intro={ev.summary}
      actions={
        <a href="#all-events" className={BTN.secondary}>
          All events
        </a>
      }
    >
      <p className="mb-8 max-w-[62ch] text-[14px] text-muted">This page summarises the 2026-2027 competitive event guidelines. The official guidelines are the source of truth, so check them before you compete.</p>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-10">
          {ev.placeholder && (
            <div className={`${CARD} p-5`}>
              <h2 className="display text-[22px]">Not converted yet</h2>
              <p className="mt-2 text-[15px] text-ink/75">The guideline file for this event has not been converted, so the details below are placeholders. Open the official guidelines for the real rules.</p>
            </div>
          )}

          <section aria-labelledby="g-format">
            <h2 id="g-format" className="display border-b border-line pb-2 text-[26px]">
              Format
            </h2>
            <dl className="divide-y divide-line">
              <Row k="Category" v={ev.category} />
              <Row k="Team size" v={ev.teamSize} />
              <Row k="Round One" v={<RoundOne ev={ev} />} />
              <Row k="Round Two" v={ev.roundTwo.notes || "Not stated."} />
              <Row k="Awards" v={ev.awardThreshold} />
            </dl>
          </section>

          <section aria-labelledby="g-topics">
            <h2 id="g-topics" className="display border-b border-line pb-2 text-[26px]">
              Test topics
            </h2>
            {ev.testTopics.length ? (
              <ul className="mt-3 columns-1 gap-8 text-[15px] sm:columns-2">
                {ev.testTopics.map((t) => (
                  <li key={t} className="break-inside-avoid border-b border-line py-2 text-ink/90">
                    {t}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[15px] text-ink/75">No topics listed for this event in the converted guidelines.</p>
            )}
          </section>

          <section aria-labelledby="g-skills">
            <h2 id="g-skills" className="display border-b border-line pb-2 text-[26px]">
              Skills
            </h2>
            {ev.skills.length ? (
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-[14.5px]">
                  <thead className="text-[13px] text-muted">
                    <tr className="border-b border-line">
                      <th className="py-2 pr-3 font-normal">Code</th>
                      <th className="py-2 pr-3 font-normal">Skill</th>
                      <th className="py-2 pr-3 text-right font-normal">Minutes</th>
                      <th className="py-2 text-right font-normal">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {ev.skills.map((s) => (
                      <tr key={s.id}>
                        <td className="num py-2.5 pr-3 text-muted">{s.code}</td>
                        <td className="py-2.5 pr-3">{s.name}</td>
                        <td className="num py-2.5 pr-3 text-right">{s.minutes ?? "n/a"}</td>
                        <td className="num py-2.5 text-right">{s.totalPoints}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-line text-muted">
                      <td />
                      <td className="py-2.5 pr-3">Total</td>
                      <td />
                      <td className="num py-2.5 text-right">{totalPoints}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : (
              <p className="mt-3 text-[15px] text-ink/75">No skill checklists for this event yet. Pick another event, or come back once it is converted.</p>
            )}
          </section>
        </div>

        <aside aria-labelledby="g-res" className="min-w-0">
          <h2 id="g-res" className="display border-b border-line pb-2 text-[22px]">
            Study resources
          </h2>
          {links.length ? (
            <ul className="divide-y divide-line">
              {links.map((r, i) => (
                <li key={r.url + i} className="py-2.5">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="break-words text-[14.5px] text-teal underline-offset-2 hover:underline">
                    {r.title}
                  </a>
                  <span className="block text-[12.5px] text-muted">{host(r.url)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[14.5px] text-ink/75">No study links saved for this event yet.</p>
          )}
        </aside>
      </div>

      <section id="all-events" aria-labelledby="g-all" className="mt-14 scroll-mt-6">
        <h2 id="g-all" className="display border-b border-line pb-2 text-[26px]">
          All events
        </h2>
        <p className="mt-3 text-[14.5px] text-ink/75">Choose an event to practise. Your skills, test and progress follow it.</p>
        <ul className="mt-3 divide-y divide-line border-b border-line">
          {EVENTS.map((e) => {
            const on = e.slug === ev.slug;
            return (
              <li key={e.slug} className="grid grid-cols-[1fr_auto] items-center gap-3 py-2.5">
                <div className="min-w-0">
                  <span className="text-[15px] font-medium">{e.name}</span>
                  <span className="block text-[13px] text-muted">
                    {e.category}
                    {e.placeholder ? ", not converted yet" : `, ${e.skills.length} skill${e.skills.length === 1 ? "" : "s"}`}
                  </span>
                </div>
                {on ? (
                  <span className="text-[13.5px] font-medium text-teal">Your event</span>
                ) : (
                  <button type="button" className={BTN.soft} disabled={!profile} onClick={() => profile && saveProfile({ ...profile, event: e.slug })} aria-label={`Practise ${e.name}`}>
                    Practise this
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </AppShell>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[130px_1fr]">
      <dt className="text-[14px] text-muted">{k}</dt>
      <dd className="text-[15px] text-ink/90">{v}</dd>
    </div>
  );
}

function RoundOne({ ev }: { ev: ReturnType<typeof eventBySlug> }) {
  const r = ev.roundOne;
  return (
    <span>
      <span className="num">
        {r.questions ?? "Not stated"} {r.questions ? "questions" : ""}
        {r.minutes ? `, ${r.minutes} minutes` : ""}
      </span>
      {r.notes && <span className="mt-1 block text-ink/75">{r.notes}</span>}
    </span>
  );
}
