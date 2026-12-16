"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { EVENTS, LEVELS } from "@/lib/hosa-config";
import { loadProfile, saveProfile } from "@/lib/profile";
import { BTN, NOT_AFFILIATED } from "./ui";
import { Mark } from "./app/Mark";
import { RoomVignette } from "./app/RoomVignette";
import Link from "next/link";

const STEPS = ["Your name", "Your event", "Partner"] as const;

export function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [event, setEvent] = useState("");
  const [level, setLevel] = useState<string>("state");
  const [partner, setPartner] = useState("");
  const [q, setQ] = useState("");
  const [returning, setReturning] = useState(false);
  const seeded = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    const p = loadProfile();
    if (!p) return;
    /* eslint-disable react-hooks/set-state-in-effect -- prefill once from the saved profile after mount */
    setName(p.name ?? "");
    setEvent(p.event ?? "");
    setLevel(p.level ?? "state");
    setPartner(p.partner ?? "");
    setReturning(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (step > 0) heading.current?.focus();
  }, [step]);

  const can = step === 0 ? name.trim().length > 0 : step === 1 ? !!event : true;
  const finish = () => {
    const old = loadProfile();
    const p = partner.trim();
    saveProfile({
      ...(old ?? {}),
      name: name.trim(),
      partner: p || undefined,
      color: old?.color ?? "#7fb8e6",
      level,
      event,
    });
    router.push("/app");
  };
  const next = () => (step < STEPS.length - 1 ? setStep(step + 1) : finish());

  const shown = EVENTS.filter((e) => !q.trim() || (e.name + " " + e.category).toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <div className="grid min-h-svh bg-linen text-ink lg:grid-cols-[minmax(0,11fr)_minmax(0,10fr)]">
      <aside className="relative flex flex-col overflow-hidden bg-field text-linen lg:sticky lg:top-0 lg:h-svh">
        <div className="relative z-10 flex items-center justify-between px-5 pt-5 md:px-10 md:pt-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Rounds home">
            <Mark size={28} />
            <span className="display text-[25px]">Rounds</span>
          </Link>
          <span className="num text-[13.5px] text-linen/70">
            Step {step + 1} of {STEPS.length}
          </span>
        </div>
        <div className="relative z-10 px-5 pb-2 pt-6 md:px-10 lg:pt-14">
          <h1 className="display text-[44px] sm:text-[60px] lg:text-[84px]" style={{ fontWeight: 800 }}>
            Set up your practice
          </h1>
          <p className="mt-4 max-w-[40ch] text-[17px] text-linen/85">Three short questions, then your skills, tests and flashcards follow your event. Everything stays on this device.</p>
        </div>
        <RoomVignette room="skills" className="h-[190px] sm:h-[260px] lg:h-auto lg:flex-1" />
      </aside>

      <div className="flex min-w-0 flex-col">
      <div className="mx-auto w-full max-w-[560px] flex-1 px-5 py-10 md:px-10 lg:py-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (can) next();
          }}
        >
          <ol className="mb-8 flex items-center gap-2 text-[13px]" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s} className="flex items-center gap-2" aria-current={i === step ? "step" : undefined}>
                <span className={`num flex h-6 w-6 items-center justify-center rounded-full border text-[12px] ${i < step ? "border-teal bg-teal text-paper" : i === step ? "border-ink text-ink" : "border-line text-muted"}`}>{i + 1}</span>
                <span className={i === step ? "whitespace-nowrap font-medium text-ink" : "whitespace-nowrap text-muted max-sm:sr-only"}>{s}</span>
                {i < STEPS.length - 1 && <span className="mx-1 h-px w-5 bg-line" aria-hidden />}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <div>
              <h2 ref={heading} tabIndex={-1} className="display text-[34px] outline-none" style={{ fontWeight: 700 }}>
                What should we call you?
              </h2>
              <label className="mt-5 grid gap-1.5 text-[13.5px] text-muted">
                Your name
                <input
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={24}
                  autoComplete="given-name"
                  className="h-12 rounded-[6px] border border-ink/20 bg-surface px-3.5 text-[17px] text-ink"
                />
              </label>
              {returning && <p className="mt-3 text-[13.5px] text-muted">Your saved profile is filled in. Change anything you like.</p>}
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 ref={heading} tabIndex={-1} className="display text-[34px] outline-none" style={{ fontWeight: 700 }}>
                Which event are you practising?
              </h2>
              <label className="mt-5 grid gap-1.5 text-[13.5px] text-muted">
                Search events
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Phlebotomy, EMT, genetics" className="h-10 rounded-[6px] border border-line bg-surface px-3 text-[15px] text-ink placeholder:text-muted/70" />
              </label>
              <div role="radiogroup" aria-label="Event" className="mt-3 max-h-[320px] overflow-y-auto rounded-[10px] border border-line bg-surface">
                {shown.length === 0 && <p className="px-4 py-3 text-[14.5px] text-ink/75">No event matches. Try a shorter word.</p>}
                {shown.map((e) => {
                  const on = e.slug === event;
                  return (
                    <button
                      key={e.slug}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setEvent(e.slug)}
                      className={`flex w-full items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-left last:border-b-0 ${on ? "bg-mint" : "hover:bg-paper"}`}
                    >
                      <span className="min-w-0">
                        <span className={`block text-[15px] ${on ? "font-medium text-teal-deep" : ""}`}>{e.name}</span>
                        <span className="block text-[13px] text-muted">
                          {e.category}
                          {e.placeholder ? ", course only, no rating sheets yet" : ""}
                        </span>
                      </span>
                      {on && (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0">
                          <path d="m3 8.5 3.2 3.2L13 4.8" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <p id="level-label" className="mb-1.5 text-[13.5px] text-muted">
                  Level you are preparing for
                </p>
                <div role="radiogroup" aria-labelledby="level-label" className="inline-flex gap-px overflow-hidden rounded-[6px] border border-line bg-line">
                  {LEVELS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      role="radio"
                      aria-checked={l.id === level}
                      onClick={() => setLevel(l.id)}
                      className={`h-10 px-5 text-[15px] ${l.id === level ? "bg-mint font-medium text-teal-deep" : "bg-surface hover:bg-paper"}`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 ref={heading} tabIndex={-1} className="display text-[34px] outline-none" style={{ fontWeight: 700 }}>
                Competing with a partner?
              </h2>
              <p className="mt-2 text-[15px] text-ink/75">Add their name. You can skip this and add it later.</p>
              <label className="mt-5 grid gap-1.5 text-[13.5px] text-muted">
                Partner name (optional)
                <input autoFocus value={partner} onChange={(e) => setPartner(e.target.value)} maxLength={24} className="h-12 rounded-[6px] border border-ink/20 bg-surface px-3.5 text-[17px] text-ink" />
              </label>
            </div>
          )}

          <div className="mt-8 flex items-center gap-3">
            {step > 0 && (
              <button type="button" className={BTN.secondary} onClick={() => setStep(step - 1)}>
                Back
              </button>
            )}
            <button type="submit" className={BTN.primary} disabled={!can}>
              {step === STEPS.length - 1 ? (partner.trim() ? "Finish" : "Finish without a partner") : "Continue"}
            </button>
          </div>
        </form>
      </div>
      <footer className="border-t border-ink/10 px-5 py-6 text-[13px] text-muted md:px-10">{NOT_AFFILIATED}</footer>
      </div>
    </div>
  );
}
