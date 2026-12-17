"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { EVENTS } from "@/lib/hosa-config";
import { useProfile } from "@/lib/profile";
import { NOT_AFFILIATED } from "@/components/ui";
import { rig } from "./campus/rig";
import { EventList } from "./landing/EventList";
import { Hero } from "./landing/Hero";
import { FOCUS, FOCUS_LIGHT, Panel } from "./landing/parts";
import { Preloader } from "./landing/Preloader";
import { QuestionCard } from "./landing/QuestionCard";
import { RatingSheet } from "./landing/RatingSheet";
import { eventStats } from "./landing/stats";
import { TopBar, Wordmark } from "./landing/TopBar";

/* The landing: a sticky full-screen campus behind, chapters scrolling over it. Each chapter
   section moves the camera to its own shot (see campus/rig.ts); the panels are plain DOM, so
   everything reads without WebGL. */

const Campus = dynamic(() => import("./campus/Campus"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Camera position from scroll: shot i is reached as chapter i finishes entering the screen. */
function useScrollRig(ids: string[]) {
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      let f = 0;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + y;
        const start = Math.min(top - vh, max - 0.85 * vh);
        f += Math.min(1, Math.max(0, (y - start) / (0.85 * vh)));
      });
      rig.f = f;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [ids]);
}

const IDS = ["round-one", "round-two", "events", "clinic", "colophon"];

function Chapter({ id, side, wide, children }: { id: string; side: "left" | "right"; wide?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-0 px-4 pb-[18vh] pt-[64vh] md:min-h-[215vh] md:px-[4vw] md:pb-0 md:pt-[16vh]">
      <div className={`md:sticky md:top-[max(84px,10vh)] ${wide ? "md:max-w-[620px]" : "md:max-w-[460px]"} ${side === "right" ? "md:ml-auto" : ""}`}>{children}</div>
    </section>
  );
}

function PanelHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-5 pb-4 pt-4">
      <h2 className="font-display text-[32px] font-[750] leading-[0.98] tracking-[-0.035em] text-ink [font-stretch:84%] md:text-[38px]">{title}</h2>
      <div className="mt-3 max-w-[46ch] text-[15px] leading-[1.55] text-ink/72">{children}</div>
    </div>
  );
}

function roundOneLine() {
  const ready = EVENTS.filter((e) => !e.placeholder && e.roundOne.questions !== null);
  const counts = new Map<string, number>();
  ready.forEach((e) => counts.set(`${e.roundOne.questions}|${e.roundOne.minutes}`, (counts.get(`${e.roundOne.questions}|${e.roundOne.minutes}`) ?? 0) + 1));
  const [top, n] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
  const [q, m] = top.split("|");
  return { q, m, n, of: ready.length };
}

export function Landing() {
  const { profile } = useProfile();
  const start = profile ? "/app" : "/start";
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [go, setGo] = useState(false);
  const st = eventStats();
  const r1 = roundOneLine();
  const done = useCallback(() => setGo(true), []);
  const onReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- capability check needs the DOM
    setWebgl(hasWebGL());
  }, []);
  useEffect(() => {
    rig.reduced = !!reduce;
  }, [reduce]);
  useScrollRig(IDS);

  return (
    <div className="relative min-h-screen bg-field text-linen">
      <div aria-hidden className="fixed inset-0">
        {webgl && <Campus onReady={onReady} animate={!reduce} />}
      </div>
      <p className="sr-only">
        Behind this page is an illustrated 3D model of a small teaching hospital: an exam hall, a skills lab, a library atrium, an ambulance bay and a drop-off loop, with people walking between them.
        Scrolling moves the camera to the room each section describes.
      </p>

      <Preloader ready={sceneReady || webgl === false} onDone={done} />
      <TopBar start={start} />

      <main className="relative z-10">
        <Hero go={go} start={start} />

        <Chapter id="round-one" side="right">
          <Panel tab="Round One" tone="sun">
            <PanelHead title="The written test, one question at a time.">
              {r1.n > 0 ? (
                <p>
                  Round One is multiple choice, against the clock. {r1.n === r1.of ? `Every event with a written test here sets ${r1.q} questions in ${r1.m} minutes.` : `${r1.n} of the ${r1.of} events with a written test here set ${r1.q} questions in ${r1.m} minutes.`} Practise in the same format and see why each answer is right.
                </p>
              ) : (
                <p>Round One is multiple choice, against the clock. Practise in the same format and see why each answer is right.</p>
              )}
            </PanelHead>
            <QuestionCard />
          </Panel>
        </Chapter>

        <Chapter id="round-two" side="left">
          <Panel tab="Round Two" tone="coral" clip>
            <PanelHead title="The skills test, scored on a rating sheet.">
              <p>Every skill is a list of steps with points. The evaluator ticks what you do and adds it up. Practise against the same sheet and see exactly where the points go.</p>
            </PanelHead>
            <RatingSheet />
          </Panel>
        </Chapter>

        <Chapter id="events" side="right" wide>
          <Panel tab="Every event" tone="mint">
            <PanelHead title={`${st.total} events, one place to practise.`}>
              <p>
                {st.ready} have their rating sheets in: <span className="num">{st.skills}</span> skills and <span className="num">{st.steps.toLocaleString("en-US")}</span> scored steps. The other {st.total - st.ready} are listed and marked until they are converted.
              </p>
            </PanelHead>
            <EventList />
          </Panel>
        </Chapter>

        <Chapter id="clinic" side="left">
          <Panel tab="Walk the clinic" tone="linen">
            <PanelHead title="Or walk in through the front door.">
              <p>If you would rather look around first, the clinic tour is a small 3D building you can walk through, with a room for each part of the competition. Walk up to a station and it starts.</p>
            </PanelHead>
            <div className="flex flex-wrap gap-2.5 px-5 pb-5">
              <Link href="/world" className={`inline-flex h-11 items-center rounded-[6px] bg-ink px-5 text-[15px] font-medium text-linen transition-colors hover:bg-teal-deep ${FOCUS_LIGHT}`}>
                Open the clinic tour
              </Link>
              <Link href={start} className={`inline-flex h-11 items-center rounded-[6px] border border-ink/20 bg-white px-5 text-[15px] font-medium text-ink transition-colors hover:border-ink/45 ${FOCUS_LIGHT}`}>
                {profile ? "Go to your practice" : "Set up your practice"}
              </Link>
            </div>
          </Panel>
        </Chapter>
      </main>

      <footer id="colophon" className="relative z-10 flex min-h-[105vh] flex-col justify-end">
        <div className="grid gap-8 border-t border-linen/15 bg-[#0c4f4b] px-5 pb-8 pt-6 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-12 md:px-[4vw]">
          <Wordmark size={26} />
          <div className="max-w-[62ch] space-y-1.5 text-[14px] leading-[1.55] text-linen/75">
            <p>{NOT_AFFILIATED}</p>
            <p>Rating sheets summarised from the 2026-2027 HOSA guidelines; check the official guidelines before competing.</p>
          </div>
          <nav aria-label="Footer" className="flex gap-5 text-[14px]">
            <Link href={start} className={`rounded-[4px] text-linen/85 hover:text-linen ${FOCUS}`}>
              Practice
            </Link>
            <Link href="/world" className={`rounded-[4px] text-linen/85 hover:text-linen ${FOCUS}`}>
              Clinic tour
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
