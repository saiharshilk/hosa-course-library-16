"use client";

import { useMemo, useState } from "react";
import { AppShell } from "../AppShell";
import { BTN, CARD, ScoreBar } from "@/components/ui";
import { EVENTS, eventBySlug, type Skill } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { shuffle } from "@/lib/practice";
import { Tabs } from "./shared";
import { api, useCourse, useCourseCards, type Card } from "@/lib/api";
import { CardFace } from "./Course";
import { useEvent } from "./studyShared";

export function Cards() {
  const { event } = useEvent();
  const course = useCourse(event?.slug ?? "");
  const hasCourse = course.status === "ready";
  const [tab, setTab] = useState<"course" | "steps">("course");
  const sheets = EVENTS.reduce((a, e) => a + e.skills.filter((s) => s.steps.length >= 5).length, 0);
  return (
    <AppShell
      room="nook"
      tone="linen"
      title="Flashcards"
      intro="Your course's cards to flip through, and skill steps from the rating sheets to put back in order. Practice content, not official test items."
      figures={[
        { label: "Course cards", value: course.info?.counts.cards ?? "..." },
        { label: "Units", value: course.info?.units.length ?? "..." },
        { label: "Sheets to order", value: sheets, accent: "sun" },
      ]}
    >
      <Tabs
        label="Flashcard type"
        tabs={[
          { id: "course", name: event ? `${event.name} course` : "Course cards" },
          { id: "steps", name: "Skill steps" },
        ]}
        value={tab}
        onPick={setTab}
      />
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "steps" ? (
          <StepOrder />
        ) : hasCourse ? (
          <CourseDeck key={event!.slug} slug={event!.slug} units={course.info!.units} />
        ) : (
          <p className="mt-6 text-[15px] text-ink/75">{course.status === "none" ? "Your course couldn't be loaded. Check your connection and reload the page." : "Loading your course's cards."}</p>
        )}
      </div>
    </AppShell>
  );
}

/** The event's own course cards, by unit. Grading feeds the course's review schedule. */
function CourseDeck({ slug, units }: { slug: string; units: { id: string; title: string }[] }) {
  const all = useCourseCards(slug);
  const [unit, setUnit] = useState("all");
  const [run, setRun] = useState<{ queue: Card[]; i: number; missed: Card[]; shown: boolean } | null>(null);
  if (!all) return <p className="mt-6 text-[15px] text-ink/75">Loading the cards.</p>;
  const pool = all.filter((c) => unit === "all" || c.unit === unit);
  const start = (cards: Card[]) => setRun({ queue: shuffle(cards), i: 0, missed: [], shown: false });

  if (run && run.i >= run.queue.length) {
    return (
      <div className="mt-6">
        <p className="num text-[17px]">
          You knew {run.queue.length - run.missed.length} of {run.queue.length}.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {run.missed.length > 0 && (
            <button type="button" className={BTN.primary} onClick={() => start(run.missed)}>
              Go again with the {run.missed.length} you missed
            </button>
          )}
          <button type="button" className={run.missed.length ? BTN.secondary : BTN.primary} onClick={() => setRun(null)}>
            Pick another deck
          </button>
        </div>
      </div>
    );
  }
  if (run) {
    const c = run.queue[run.i];
    const grade = (ok: boolean) => {
      api.review(slug, c.id, ok ? "good" : "again").catch(() => {});
      setRun({ ...run, i: run.i + 1, shown: false, missed: ok ? run.missed : [...run.missed, c] });
    };
    return (
      <div className="mt-6 max-w-[720px]">
        <CardFace card={c} shown={run.shown} onShow={() => setRun({ ...run, shown: true })} n={run.i + 1} of={run.queue.length} />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {run.shown && (
            <>
              <button type="button" className={BTN.secondary} onClick={() => grade(false)}>Missed it</button>
              <button type="button" className={BTN.primary} onClick={() => grade(true)} autoFocus>Got it</button>
            </>
          )}
          <button type="button" className={BTN.quiet} onClick={() => setRun(null)}>Stop</button>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-6 max-w-[720px]">
      <label className="block text-[14px] text-muted" htmlFor="deck-unit">Unit</label>
      <select id="deck-unit" value={unit} onChange={(e) => setUnit(e.target.value)} className="mt-1 h-10 w-full rounded-[6px] border border-line bg-surface px-3 text-[15px]">
        <option value="all">All units ({all.length} cards)</option>
        {units.map((u) => (
          <option key={u.id} value={u.id}>
            {u.title} ({all.filter((c) => c.unit === u.id).length})
          </option>
        ))}
      </select>
      <p className="mt-3 text-[14.5px] text-ink/75">Cards you grade here also join your course&apos;s review schedule.</p>
      <button type="button" className={`${BTN.primary} mt-4`} disabled={pool.length === 0} onClick={() => start(pool)}>
        Study {pool.length} cards
      </button>
    </div>
  );
}

const randInt = (n: number) => Math.floor(Math.random() * n);

interface Piece {
  idx: number;
  text: string;
}


function StepOrder() {
  const { profile } = useProfile();
  const withSkills = useMemo(() => EVENTS.filter((e) => e.skills.some((s) => s.steps.length >= 5)), []);
  const [evSlug, setEvSlug] = useState<string | null>(null);
  const slug = evSlug ?? (withSkills.some((e) => e.slug === profile?.event) ? profile!.event : withSkills[0]?.slug);
  const ev = slug ? eventBySlug(slug) : null;
  const skills = ev ? ev.skills.filter((s) => s.steps.length >= 5) : [];
  const ownMissing = !!profile && !withSkills.some((e) => e.slug === profile.event);

  const [skill, setSkill] = useState<Skill | null>(null);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [slots, setSlots] = useState<(number | null)[]>([]);
  const [checked, setChecked] = useState(false);

  const start = (s: Skill) => {
    const n = Math.min(s.steps.length, 5 + randInt(4));
    const from = randInt(s.steps.length - n + 1);
    const list = s.steps.slice(from, from + n).map((st, i) => ({ idx: from + i, text: st.text }));
    setSkill(s);
    setPieces(shuffle(list));
    setSlots(Array(n).fill(null));
    setChecked(false);
  };
  const place = (idx: number) => {
    if (checked) return;
    setSlots((s) => {
      const at = s.indexOf(null);
      if (at < 0 || s.includes(idx)) return s;
      const n = [...s];
      n[at] = idx;
      return n;
    });
  };
  const lift = (at: number) => {
    if (checked) return;
    setSlots((s) => {
      const n = [...s];
      n[at] = null;
      return n;
    });
  };
  const order = pieces.map((p) => p.idx).sort((a, b) => a - b);
  const full = slots.length > 0 && !slots.includes(null);
  const correct = slots.filter((v, i) => v === order[i]).length;
  const text = (idx: number) => pieces.find((p) => p.idx === idx)?.text ?? "";

  const check = () => {
    if (!skill || !ev) return;
    setChecked(true);
    saveAttempt({ kind: "steps", event: ev.slug, label: skill.name, got: correct, of: pieces.length });
  };

  if (!ev || !skills.length) {
    return (
      <div className={`${CARD} max-w-[640px] p-6`}>
        <h2 className="display text-[24px]">No skill steps to order yet</h2>
        <p className="mt-2 text-[15px] text-ink/75">No event has a converted skill checklist with enough steps. Terms still work in the other tab.</p>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="max-w-[720px]">
        <p className="mb-4 max-w-[60ch] text-[15px] text-ink/75">Pick a skill. You will get five to eight consecutive steps from its rating sheet, shuffled, and place them in order.</p>
        {ownMissing && <p className="mb-4 text-[14px] text-muted">Your event has no converted skill checklists yet, so these are from another event.</p>}
        <label className="mb-4 grid max-w-xs gap-1 text-[13px] text-muted">
          Event
          <select value={ev.slug} onChange={(e) => setEvSlug(e.target.value)} className="h-9 rounded-[6px] border border-line bg-surface px-2 text-[14.5px] text-ink">
            {withSkills.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>
        </label>
        <ul className={`${CARD} divide-y divide-line overflow-hidden`}>
          {skills.map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => start(s)} className="grid w-full grid-cols-[1fr_auto] items-baseline gap-4 px-4 py-3 text-left hover:bg-paper">
                <span className="text-[15px]">
                  <span className="num mr-2 text-muted">{s.code}</span>
                  {s.name}
                </span>
                <span className="num text-[13px] text-muted">{s.steps.length} steps</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const left = pieces.filter((p) => !slots.includes(p.idx));
  return (
    <div className="max-w-[720px]">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="display text-[24px]">{skill.name}</h2>
        <button type="button" className={BTN.quiet} onClick={() => setSkill(null)}>
          Choose another skill
        </button>
      </div>

      <h3 className="mb-2 text-[14px] font-medium">Your order</h3>
      <ol className={`${CARD} divide-y divide-line overflow-hidden`}>
        {slots.map((v, i) => {
          const ok = checked && v === order[i];
          const bad = checked && v !== order[i];
          return (
            <li key={i} className={`grid grid-cols-[28px_1fr_auto] items-start gap-x-3 px-4 py-2.5 text-[14.5px] ${ok ? "bg-mint" : bad ? "bg-[#fbeceb]" : ""}`}>
              <span className={`num pt-px text-[13px] ${ok ? "text-teal" : bad ? "text-signal" : "text-muted"}`}>{i + 1}</span>
              {v === null ? (
                <span className="text-muted">Empty. Pick the next step below.</span>
              ) : (
                <span>
                  {text(v)}
                  {bad && <span className="mt-1 block text-[13px] text-ink/70">Should be: {text(order[i])}</span>}
                </span>
              )}
              {v !== null && !checked ? (
                <button type="button" onClick={() => lift(i)} className="text-[13px] text-teal underline-offset-2 hover:underline" aria-label={`Remove step ${i + 1}`}>
                  Remove
                </button>
              ) : (
                <span />
              )}
            </li>
          );
        })}
      </ol>

      {!checked && (
        <>
          <h3 className="mb-2 mt-6 text-[14px] font-medium">Steps to place ({left.length})</h3>
          {left.length === 0 ? (
            <p className="text-[14px] text-muted">All placed. Check your order when you are ready.</p>
          ) : (
            <ul className="grid gap-2">
              {left.map((p) => (
                <li key={p.idx}>
                  <button type="button" onClick={() => place(p.idx)} className="w-full rounded-[6px] border border-line bg-surface px-3.5 py-2.5 text-left text-[14.5px] hover:border-ink/40">
                    {p.text}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5">
            <button type="button" className={BTN.primary} disabled={!full} onClick={check}>
              Check order
            </button>
          </div>
        </>
      )}

      {checked && (
        <div className="mt-6 border-t border-line pt-5">
          <p className="display num text-[40px]">
            {correct} <span className="text-muted">of {pieces.length}</span>
          </p>
          <ScoreBar share={pieces.length ? correct / pieces.length : 0} className="mt-3 max-w-sm" />
          <p className="mt-3 text-[15px] text-ink/80">{correct === pieces.length ? "Every step in the right place." : "Steps in the wrong place are marked above, with the right one underneath."}</p>
          <div className="mt-4 flex gap-2">
            <button type="button" className={BTN.primary} onClick={() => start(skill)}>
              Another run
            </button>
            <button type="button" className={BTN.secondary} onClick={() => setSkill(null)}>
              Choose another skill
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
