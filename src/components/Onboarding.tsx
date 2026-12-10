"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Bean } from "./Bean";
import { Footer } from "./Footer";
import { EVENTS, LEVELS } from "@/lib/hosa-config";
import { BADGE_COLORS, CAP_COLORS, DEFAULT_LOOK, SCRUB_COLORS, loadProfile, lookOf, saveProfile, type Look } from "@/lib/profile";
import { LAST_ROOM } from "./world/corridor/layout";

const STEPS = ["name", "partner", "look", "event"] as const;

const GLASSES: { id: Look["glasses"]; label: string }[] = [
  { id: "none", label: "None" },
  { id: "round", label: "Round" },
  { id: "square", label: "Square" },
];
const CAPS: { id: Look["cap"]; label: string }[] = [
  { id: "none", label: "None" },
  { id: "surgical", label: "Surgical" },
  { id: "bouffant", label: "Bouffant" },
];

function Swatches({ label, colors, value, onPick, size = "h-9 w-9" }: { label: string; colors: string[]; value: string; onPick: (c: string) => void; size?: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {colors.map((c, i) => (
        <button
          type="button"
          role="radio"
          aria-checked={c === value}
          aria-label={`${label} ${i + 1}`}
          key={c}
          onClick={() => onPick(c)}
          className={`${size} rounded-full border-[3px] border-ink transition-transform ${c === value ? "-translate-y-0.5 scale-110 shadow-[0_3px_0_var(--ink)]" : "hover:-translate-y-0.5"}`}
          style={{ background: c }}
        />
      ))}
    </div>
  );
}

function Chips<T extends string>({ label, options, value, onPick }: { label: string; options: { id: T; label: string }[]; value: T; onPick: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          type="button"
          role="radio"
          aria-checked={o.id === value}
          key={o.id}
          onClick={() => onPick(o.id)}
          className={`rounded-full border-[3px] border-ink px-3.5 py-1.5 text-[14px] font-[750] text-ink transition-transform ${o.id === value ? "-translate-y-0.5 bg-sky shadow-[0_3px_0_var(--ink)]" : "bg-white"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-[13px] font-[750] text-ink/70">{title}</p>
      {children}
    </div>
  );
}

export function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [partner, setPartner] = useState("");
  const [color, setColor] = useState(SCRUB_COLORS[0]);
  const [event, setEvent] = useState("");
  const [level, setLevel] = useState<string>(LEVELS[0].id);
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const setL = (patch: Partial<Look>) => setLook((l) => ({ ...l, ...patch }));
  const [leaving, setLeaving] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // editing an existing profile: start filled in
  useEffect(() => {
    const p = loadProfile();
    if (p) {
      /* eslint-disable react-hooks/set-state-in-effect -- one-time fill from storage */
      setName(p.name);
      setPartner(p.partner ?? "");
      setColor(p.color);
      setEvent(p.event ?? "");
      setLevel(p.level ?? LEVELS[0].id);
      setLook(lookOf(p.look));
      /* eslint-enable react-hooks/set-state-in-effect */
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => input.current?.focus(), 350);
    return () => clearTimeout(t);
  }, [step]);

  const last = STEPS.length - 1;
  const canNext = step === 0 ? name.trim().length > 0 : step === last ? event !== "" : true;

  const next = () => {
    if (!canNext) return;
    if (step < last) return setStep(step + 1);
    saveProfile({ name: name.trim(), partner: partner.trim() || undefined, color, level, event, look });
    sessionStorage.removeItem(LAST_ROOM);
    setLeaving(true);
    setTimeout(() => router.push("/world"), 850);
  };

  const who = name.trim() || "friend";
  const prompts = [
    { q: "What's your name?", sub: "Your first name is plenty." },
    { q: `Nice to meet you, ${who}. Got a partner?`, sub: "Add their name now, or invite them later. Solo is fine too." },
    { q: "Pick your scrubs.", sub: "You can change your look any time." },
    { q: "What are you practicing for?", sub: "Pick your event and the level you compete at next." },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main className="world-sky relative grid min-h-[100svh] place-items-center overflow-hidden px-5 py-10">
        <div aria-hidden className="paper-grain pointer-events-none absolute inset-0" />

        <div className="relative w-full max-w-lg">
          <div className="mb-2 flex items-end justify-center">
            <motion.div layout transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <Bean color={color} look={look} size={step >= 2 ? 118 : 96} wave={step === 0} />
            </motion.div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
            className="rounded-[30px] border-[3px] border-ink bg-cream p-6 shadow-[0_7px_0_var(--ink)] md:p-8"
          >
            <div className="mb-5 flex gap-1.5" aria-hidden>
              {STEPS.map((s, i) => (
                <span key={s} className={`h-2.5 rounded-full border-2 border-ink transition-all ${i <= step ? "w-8 bg-butter" : "w-2.5 bg-white"}`} />
              ))}
            </div>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={step}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              >
                <h1 className="font-display text-[clamp(1.8rem,6vw,2.5rem)] leading-[1] tracking-[-0.03em] text-ink [font-stretch:112%]">{prompts[step].q}</h1>
                <p className="mt-2.5 text-[15px] text-ink/70">{prompts[step].sub}</p>

                {step === 0 && (
                  <input
                    ref={input}
                    value={name}
                    onChange={(e) => setName(e.target.value.slice(0, 24))}
                    placeholder="Your name"
                    autoComplete="given-name"
                    aria-label="Your first name"
                    className="mt-6 w-full rounded-2xl border-[3px] border-ink bg-white px-4 py-3.5 text-[18px] font-semibold text-ink outline-none placeholder:text-ink/40 focus:bg-butter/30 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ink"
                  />
                )}
                {step === 1 && (
                  <div className="mt-6 space-y-3">
                    <input
                      ref={input}
                      value={partner}
                      onChange={(e) => setPartner(e.target.value.slice(0, 24))}
                      placeholder="Partner's name (optional)"
                      aria-label="Your partner's first name, optional"
                      className="w-full rounded-2xl border-[3px] border-ink bg-white px-4 py-3.5 text-[18px] font-semibold text-ink outline-none placeholder:text-ink/40 focus:bg-butter/30 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ink"
                    />
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={partner === ""}
                      onClick={() => setPartner("")}
                      className={`rounded-full border-[3px] border-ink px-3.5 py-1.5 text-[14px] font-[750] text-ink transition-transform ${partner === "" ? "-translate-y-0.5 bg-mint shadow-[0_3px_0_var(--ink)]" : "bg-white"}`}
                    >
                      Solo for now
                    </button>
                  </div>
                )}
                {step === 2 && (
                  <div className="mt-5 max-h-[44svh] space-y-4 overflow-y-auto p-1 pb-2">
                    <Row title="Scrubs">
                      <Swatches label="Scrubs colour" colors={SCRUB_COLORS} value={color} onPick={setColor} size="h-10 w-10" />
                    </Row>
                    <Row title="Glasses">
                      <Chips label="Glasses" options={GLASSES} value={look.glasses} onPick={(v) => setL({ glasses: v })} />
                    </Row>
                    <Row title="Cap">
                      <Chips label="Cap" options={CAPS} value={look.cap} onPick={(v) => setL({ cap: v })} />
                      {look.cap !== "none" && (
                        <div className="mt-2">
                          <Swatches label="Cap colour" colors={CAP_COLORS} value={look.capColor} onPick={(c) => setL({ capColor: c })} />
                        </div>
                      )}
                    </Row>
                    <Row title="Stethoscope">
                      <Chips
                        label="Stethoscope"
                        options={[
                          { id: "on", label: "Around my neck" },
                          { id: "off", label: "Left in the drawer" },
                        ]}
                        value={look.stethoscope ? "on" : "off"}
                        onPick={(v) => setL({ stethoscope: v === "on" })}
                      />
                    </Row>
                    <Row title="Badge stripe">
                      <Swatches label="Badge colour" colors={BADGE_COLORS} value={look.badge} onPick={(c) => setL({ badge: c })} />
                    </Row>
                  </div>
                )}
                {step === 3 && (
                  <div className="mt-5 space-y-4">
                    <Row title="Event">
                      <div role="radiogroup" aria-label="Event" className="grid max-h-[34svh] grid-cols-1 gap-1.5 overflow-y-auto p-1 sm:grid-cols-2">
                        {EVENTS.map((e) => (
                          <button
                            type="button"
                            role="radio"
                            aria-checked={e.slug === event}
                            key={e.slug}
                            onClick={() => setEvent(e.slug)}
                            className={`rounded-xl border-[2.5px] border-ink px-3 py-2 text-left text-[14px] font-[750] leading-tight text-ink transition-transform ${e.slug === event ? "-translate-y-0.5 bg-mint shadow-[0_3px_0_var(--ink)]" : "bg-white hover:-translate-y-0.5"}`}
                          >
                            {e.name}
                          </button>
                        ))}
                      </div>
                    </Row>
                    <Row title="Level">
                      <div role="radiogroup" aria-label="Level" className="flex gap-2">
                        {LEVELS.map((l) => (
                          <button
                            type="button"
                            role="radio"
                            aria-checked={l.id === level}
                            key={l.id}
                            onClick={() => setLevel(l.id)}
                            className={`flex-1 rounded-2xl border-[3px] border-ink py-2.5 text-[15px] font-[750] text-ink transition-transform ${l.id === level ? "-translate-y-0.5 bg-sky shadow-[0_4px_0_var(--ink)]" : "bg-white"}`}
                          >
                            {l.name}
                          </button>
                        ))}
                      </div>
                    </Row>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex items-center justify-between gap-3">
              {step > 0 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="rounded-full px-3 py-2 text-[15px] font-semibold text-ink/70 hover:text-ink">
                  Back
                </button>
              ) : (
                <span />
              )}
              <button
                type="submit"
                disabled={!canNext}
                className="rounded-full border-[3px] border-ink bg-coral px-6 py-3 text-[16px] font-[750] text-cream shadow-[0_5px_0_var(--ink)] transition-transform enabled:hover:-translate-y-0.5 enabled:active:translate-y-1 enabled:active:shadow-none disabled:opacity-40"
              >
                {step === last ? "Walk in" : "Next"}
              </button>
            </div>
          </form>
          <Footer className="relative" />
        </div>

        <AnimatePresence>
          {leaving && (
            <motion.div
              className="fixed inset-0 z-50 grid place-items-center bg-mint"
              initial={{ clipPath: "circle(0% at 50% 50%)" }}
              animate={{ clipPath: "circle(150% at 50% 50%)" }}
              transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            >
              <motion.p
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="font-display text-[clamp(2rem,7vw,4rem)] tracking-[-0.03em] text-ink"
              >
                Opening the doors...
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
