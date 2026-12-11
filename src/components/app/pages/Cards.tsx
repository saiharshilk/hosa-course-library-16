"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "../AppShell";
import { BTN, CARD, Flashcard, ScoreBar } from "@/components/ui";
import { EVENTS, eventBySlug, type Skill } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { TERMS } from "@/lib/mock/terms";
import { shuffle } from "@/lib/mock/questions";
import type { Term } from "@/lib/mock/types";
import { Segmented, Tabs } from "./shared";
import { FormPanel } from "../parts";

type Kind = Term["kind"] | "all";
const KINDS: { id: Kind; name: string }[] = [
  { id: "all", name: "All" },
  { id: "prefix", name: "Prefixes" },
  { id: "suffix", name: "Suffixes" },
  { id: "root", name: "Roots" },
  { id: "word", name: "Words" },
  { id: "abbreviation", name: "Abbreviations" },
];
const KIND_LABEL: Record<Term["kind"], string> = { prefix: "Prefix", suffix: "Suffix", root: "Root", word: "Word", abbreviation: "Abbreviation" };

export function Cards() {
  const [tab, setTab] = useState<"terms" | "steps">("terms");
  const sheets = EVENTS.reduce((a, e) => a + e.skills.filter((s) => s.steps.length >= 5).length, 0);
  const count = (k: Term["kind"]) => TERMS.filter((t) => t.kind === k).length;
  return (
    <AppShell
      room="nook"
      tone="linen"
      title="Flashcards"
      intro="Terms to flip through, and skill steps to put back in order. Practice content only, not official test items."
      figures={[
        { label: "Terms", value: TERMS.length },
        { label: "Word parts", value: count("prefix") + count("suffix") + count("root") },
        { label: "Abbreviations", value: count("abbreviation") },
        { label: "Sheets to order", value: sheets, accent: "sun" },
      ]}
    >
      <Tabs
        label="Flashcard type"
        tabs={[
          { id: "terms", name: "Terms" },
          { id: "steps", name: "Skill steps" },
        ]}
        value={tab}
        onPick={setTab}
      />
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "terms" ? <TermDeck /> : <StepOrder />}
      </div>
    </AppShell>
  );
}

function TermDeck() {
  const [kind, setKind] = useState<Kind>("all");
  const [queue, setQueue] = useState<Term[]>(() => TERMS);
  const [total, setTotal] = useState(TERMS.length);
  const [known, setKnown] = useState(0);
  const [round, setRound] = useState(0);
  const deck = useRef<HTMLDivElement>(null);

  // Start shuffled after mount so server and client markup agree.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time shuffle after mount
    setQueue(shuffle(TERMS));
  }, []);

  const build = (k: Kind) => {
    const list = shuffle(TERMS.filter((t) => k === "all" || t.kind === k));
    setKind(k);
    setQueue(list);
    setTotal(list.length);
    setKnown(0);
    setRound((r) => r + 1);
  };
  const answer = (got: boolean) => {
    const [cur, ...rest] = queue;
    if (!cur) return;
    if (got) {
      setKnown((k) => k + 1);
      setQueue(rest);
    } else {
      setQueue([...rest, cur]);
    }
    setRound((r) => r + 1);
    deck.current?.focus();
  };

  const card = queue[0];
  const answerRef = useRef(answer);
  useEffect(() => {
    answerRef.current = answer;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.closest("input,select,textarea,button,a,[role=tab]") || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " ") {
        e.preventDefault();
        deck.current?.querySelector<HTMLButtonElement>("button[aria-label]")?.click();
      } else if (e.key === "1") answerRef.current(true);
      else if (e.key === "2") answerRef.current(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_280px]">
    <div className="min-w-0 max-w-[680px]">
      <Segmented label="Filter by kind" options={KINDS} value={kind} onPick={build} />
      <p className="num mt-5 text-[14px] text-muted" aria-live="polite">
        {card ? `${known} of ${total}` : `${known} of ${total}`}
        <span className="ml-2">{card ? `${queue.length} left in the deck` : ""}</span>
      </p>
      <div className="mt-2 h-1 rounded-full bg-line" aria-hidden>
        <div className="h-full rounded-full bg-teal transition-[width]" style={{ width: `${total ? (known / total) * 100 : 0}%` }} />
      </div>
      <div ref={deck} tabIndex={-1} className="mt-5 outline-none">
        {card ? (
          <>
            <Flashcard
              key={`${card.term}-${round}`}
              front={card.term}
              back={
                <span>
                  {card.meaning}
                  <span className="mt-3 block text-[13px] text-muted">{KIND_LABEL[card.kind]}</span>
                </span>
              }
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" className={BTN.primary} onClick={() => answer(true)}>
                Knew it
              </button>
              <button type="button" className={BTN.secondary} onClick={() => answer(false)}>
                Review again
              </button>
              <span className="text-[13px] text-muted">Keys: Space flips, 1 knew it, 2 review again.</span>
            </div>
          </>
        ) : (
          <div className={`${CARD} p-6`}>
            <h2 className="display text-[26px]">{total ? "Deck cleared" : "No cards for this filter"}</h2>
            <p className="mt-2 text-[15px] text-ink/75">{total ? `You knew all ${total} cards. Run it again, or switch the filter.` : "Pick another kind above."}</p>
            <button type="button" className={`${BTN.primary} mt-4`} onClick={() => build(kind)}>
              Run the deck again
            </button>
          </div>
        )}
      </div>
    </div>
      <FormPanel tab="This round" tone="ink" className="self-start">
        <dl className="grid grid-cols-2 divide-x divide-line border-b border-line">
          <div className="px-4 py-3">
            <dt className="text-[12.5px] text-muted">Knew</dt>
            <dd className="display num text-[30px] text-field" style={{ fontWeight: 700 }}>{known}</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="text-[12.5px] text-muted">Left</dt>
            <dd className="display num text-[30px]" style={{ fontWeight: 700 }}>{queue.length}</dd>
          </div>
        </dl>
        <ul className="divide-y divide-line text-[14.5px]">
          {KINDS.filter((k) => k.id !== "all").map((k) => {
            const n = TERMS.filter((t) => t.kind === k.id).length;
            const on = kind === k.id;
            return (
              <li key={k.id}>
                <button type="button" onClick={() => build(k.id)} aria-pressed={on} className={`flex w-full items-baseline justify-between px-4 py-2.5 text-left transition-colors hover:bg-paper ${on ? "font-medium text-field" : ""}`}>
                  {k.name}
                  <span className="num text-[13px] text-muted">{n}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </FormPanel>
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
