"use client";

import { useMemo, useState } from "react";
import { AppShell } from "../AppShell";
import { BTN, CARD, Timer } from "@/components/ui";
import { EQUIPMENT_NAMES, EVENTS, eventBySlug, type Skill } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { saveAttempt } from "@/lib/progress";
import { shuffle } from "@/lib/practice";
import { norm, Tabs } from "./shared";
import { FormPanel } from "../parts";
import { Odometer } from "../Odometer";

export function Equipment() {
  const [tab, setTab] = useState<"gather" | "ref">("gather");
  return (
    <AppShell
      room="supply"
      tone="linen"
      title="Equipment"
      intro="Know what a skill needs before you start the clock. Every item comes from the equipment lists on the skills' rating sheets."
      figures={[
        { label: "Items", value: EQUIPMENT_NAMES.length },
        { label: "Skills with lists", value: EVENTS.reduce((a, e) => a + e.skills.filter((s) => s.equipment.length > 0).length, 0) },
        { label: "Clock", value: 60, unit: "s", accent: "sun" },
      ]}
    >
      <Tabs
        label="Equipment practice"
        tabs={[
          { id: "gather", name: "Gather for a skill" },
          { id: "ref", name: "Equipment by skill" },
        ]}
        value={tab}
        onPick={setTab}
      />
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "gather" ? <Gather /> : <Reference />}
      </div>
    </AppShell>
  );
}

interface Pick {
  skill: Skill;
  event: string;
  eventName: string;
}

function Gather() {
  const { profile } = useProfile();
  const [cur, setCur] = useState<Pick | null>(null);
  const [items, setItems] = useState<string[]>([]);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [phase, setPhase] = useState<"pick" | "play" | "result">("pick");
  const [run, setRun] = useState(0);

  const list = useMemo<Pick[]>(() => {
    const own = profile?.event;
    return EVENTS.flatMap((e) => e.skills.filter((s) => s.equipment.length > 0).map((s) => ({ skill: s, event: e.slug, eventName: e.name }))).sort((a, b) => Number(b.event === own) - Number(a.event === own));
  }, [profile?.event]);
  const ownHas = !!profile && list.some((x) => x.event === profile.event);

  const start = (x: Pick) => {
    const need = x.skill.equipment;
    const needSet = new Set(need.map(norm));
    const pool = EQUIPMENT_NAMES.filter((n) => !needSet.has(norm(n)));
    const extra = shuffle(pool).slice(0, Math.min(Math.max(4, need.length), 8));
    setCur(x);
    setItems(shuffle([...need, ...extra]));
    setPicked(new Set());
    setPhase("play");
    setRun((r) => r + 1);
  };

  const need = new Set((cur?.skill.equipment ?? []).map(norm));
  const right = items.filter((n) => picked.has(n) && need.has(norm(n)));
  const wrong = items.filter((n) => picked.has(n) && !need.has(norm(n)));
  const missed = (cur?.skill.equipment ?? []).filter((n) => !picked.has(n));

  const finish = () => {
    if (!cur || phase !== "play") return;
    saveAttempt({ kind: "supply", event: cur.event, label: cur.skill.name, got: Math.max(0, right.length - wrong.length), of: need.size });
    setPhase("result");
  };
  const toggle = (n: string) =>
    setPicked((p) => {
      const q = new Set(p);
      if (q.has(n)) q.delete(n);
      else q.add(n);
      return q;
    });

  if (phase === "pick" || !cur) {
    return (
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0">
        {list.length === 0 ? (
          <div className={`${CARD} p-6`}>
            <h2 className="display text-[24px]">No equipment lists yet</h2>
            <p className="mt-2 text-[15px] text-ink/75">No converted skill has an equipment list. The equipment reference tab still works.</p>
          </div>
        ) : (
          <>
            <p className="mb-4 max-w-[60ch] text-[15px] text-ink/75">Pick a skill. You get 60 seconds to select everything it needs from a grid that also holds items it does not.</p>
            {profile && !ownHas && <p className="mb-4 text-[14px] text-muted">The skills for {eventBySlug(profile.event).name} have no equipment lists yet, so these are from other events.</p>}
            <FormPanel tab="Pick a skill" code={`${list.length} kits`} bodyClass="overflow-hidden">
              <ul className="divide-y divide-line">
                {list.map((x, i) => (
                  <li key={`${x.event}-${x.skill.id}`}>
                    <button type="button" onClick={() => start(x)} className="group grid w-full grid-cols-[28px_1fr_auto] items-baseline gap-x-3 px-4 py-3.5 text-left transition-colors hover:bg-paper md:px-5">
                      <span className="num text-[13px] text-muted">{i + 1}</span>
                      <span className="min-w-0 text-[15.5px] font-medium group-hover:text-field">
                        {x.skill.name}
                        <span className="block text-[13px] font-normal text-muted">
                          {x.eventName}, {x.skill.code}
                        </span>
                      </span>
                      <span className="num text-[14px] text-muted">{x.skill.equipment.length} items</span>
                    </button>
                  </li>
                ))}
              </ul>
            </FormPanel>
          </>
        )}
      </div>
        <FormPanel tab="How it is scored" tone="ink" className="self-start" bodyClass="text-[14.5px]">
          <dl className="divide-y divide-line">
            {[
              ["Right item", "+1", "text-field"],
              ["Item the skill does not need", "-1", "text-coral-r2"],
              ["Missed item", "0", "text-muted"],
            ].map(([k, v, c]) => (
              <div key={k} className="flex items-baseline justify-between gap-3 px-4 py-2.5">
                <dt>{k}</dt>
                <dd className={`num font-semibold ${c}`}>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-line bg-paper px-4 py-3 text-[13.5px] text-muted">The clock runs for 60 seconds. When it stops, your picks are checked as they stand.</p>
        </FormPanel>
      </div>
    );
  }

  return (
    <div className="max-w-[720px]">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h2 className="display text-[24px]">{cur.skill.name}</h2>
          <p className="text-[13.5px] text-muted">{cur.eventName}</p>
        </div>
        <button type="button" className={BTN.quiet} onClick={() => setPhase("pick")}>
          Choose another skill
        </button>
      </div>

      {phase === "play" ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3">
          <Timer key={run} seconds={60} onDone={finish} />
          <span className="num text-[14px] text-muted" aria-live="polite">
            {picked.size} selected
          </span>
          <button type="button" className={BTN.primary} onClick={finish}>
            Check my picks
          </button>
        </div>
      ) : (
        <div className="mb-4 border-y border-line py-4">
          <p className="display text-[56px] leading-none" style={{ fontWeight: 800 }}>
            <Odometer value={right.length} /> <span className="text-[28px] text-muted">of {need.size}</span>
          </p>
          <p className="mt-1 text-[14.5px] text-ink/80">
            {wrong.length === 0 && missed.length === 0 ? "A full kit with nothing extra." : `${wrong.length} item${wrong.length === 1 ? "" : "s"} that this skill does not need, ${missed.length} missed.`}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <ResultList title="Right" items={right} tone="text-teal" />
            <ResultList title="Missed" items={missed} tone="text-ink" />
            <ResultList title="Wrong" items={wrong} tone="text-signal" />
          </div>
        </div>
      )}

      <ul className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:grid-cols-3">
        {items.map((n) => {
          const on = picked.has(n);
          const isNeed = need.has(norm(n));
          const res = phase === "result";
          const state = res ? (isNeed ? (on ? "border-teal bg-mint" : "border-amber bg-[#fdf3dc]") : on ? "border-signal bg-[#fbeceb]" : "opacity-55") : on ? "border-teal bg-mint" : "hover:border-ink/40";
          return (
            <li key={n}>
              <button type="button" disabled={res} aria-pressed={on} onClick={() => toggle(n)} className={`flex min-h-11 w-full items-center gap-2.5 rounded-[6px] border border-line bg-surface px-3 py-2 text-left text-[14.5px] transition-colors disabled:cursor-default ${state}`}>
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${on ? "border-teal bg-teal" : "border-ink/30"}`} aria-hidden>
                  {on && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="m2.5 6.2 2.2 2.3 4.8-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                {n}
              </button>
            </li>
          );
        })}
      </ul>

      {phase === "result" && (
        <div className="mt-5 flex gap-2">
          <button type="button" className={BTN.primary} onClick={() => start(cur)}>
            Go again
          </button>
          <button type="button" className={BTN.secondary} onClick={() => setPhase("pick")}>
            Choose another skill
          </button>
        </div>
      )}
    </div>
  );
}

function ResultList({ title, items, tone }: { title: string; items: string[]; tone: string }) {
  return (
    <div>
      <h3 className={`text-[13.5px] font-medium ${tone}`}>
        {title} <span className="num text-muted">({items.length})</span>
      </h3>
      {items.length ? (
        <ul className="mt-1 text-[14px] text-ink/85">
          {items.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-[14px] text-muted">None</p>
      )}
    </div>
  );
}

/** Each skill's equipment as its rating sheet lists it, the profile's event first. */
function Reference() {
  const { profile } = useProfile();
  const [q, setQ] = useState("");
  const own = profile?.event;
  const events = [...EVENTS].sort((a, b) => Number(b.slug === own) - Number(a.slug === own));
  const rows = events.flatMap((e) =>
    e.skills
      .filter((s) => s.equipment.length > 0)
      .map((s) => ({ e, s, items: s.equipment.filter((n) => !q.trim() || norm(`${n} ${s.name} ${e.name}`).includes(norm(q))) }))
      .filter((r) => r.items.length > 0),
  );
  const ownHas = !!own && events.some((e) => e.slug === own && e.skills.some((s) => s.equipment.length > 0));
  return (
    <div className="max-w-[720px]">
      <label className="grid max-w-sm gap-1 text-[13px] text-muted">
        Search equipment
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Item, skill or event" className="h-10 rounded-[6px] border border-line bg-surface px-3 text-[15px] text-ink placeholder:text-muted/70" />
      </label>
      {own && !ownHas && <p className="mt-4 text-[14px] text-muted">The rating sheets for {eventBySlug(own).name} don&apos;t list equipment, so other events&apos; skills are shown.</p>}
      {rows.length === 0 ? (
        <p className="mt-6 text-[15px] text-ink/75">Nothing matches &ldquo;{q}&rdquo;. Try a shorter word.</p>
      ) : (
        rows.map(({ e, s, items }) => (
          <section key={`${e.slug}-${s.id}`} className="mt-8">
            <h2 className="display border-b border-line pb-2 text-[20px]">
              {s.code} {s.name} <span className="text-[14px] font-normal text-muted">{e.name}</span>
            </h2>
            <ul className="mt-2 grid gap-x-6 gap-y-1 text-[14.5px] text-ink/85 sm:grid-cols-2">
              {items.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
