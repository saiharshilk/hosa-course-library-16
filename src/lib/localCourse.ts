"use client";

import type { Question } from "./mock/types";
import type { Card, CourseDay, CourseProgress, DayKind } from "./api";

/* Static mode (GitHub Pages): course files come from /courses/*.json and progress stays in this browser.
   Mirrors backend/src/store.ts and the day logic in backend/src/server.ts, so pages see the same shapes. */

export interface PlanDay { week: number; day: number; kind: DayKind; minutes: number; unit: string | null; cardIds: string[]; questionIds: string[]; mock: string | null; note: string | null }
interface Progress { days: string[]; cards: Record<string, { box: number; due: number }>; answers: Record<string, { correct: boolean; at: number }> }

const KEY = "hosa.course.v1";
const DAY = 86_400_000;
const BOX_DAYS = [1, 2, 4, 8, 16, 32];
const WEAK_SET = 20;
const EARLY_SET = 30;

function load(slug: string): Progress {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return { days: [], cards: {}, answers: {}, ...all[slug] };
  } catch {
    return { days: [], cards: {}, answers: {} };
  }
}
function save(slug: string, p: Progress) {
  let all: Record<string, Progress> = {};
  try {
    all = JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {}
  all[slug] = p;
  localStorage.setItem(KEY, JSON.stringify(all));
}

const dayKey = (w: number, d: number) => `${w}-${d}`;

export const local = {
  finishDay(slug: string, p: PlanDay, now = Date.now()) {
    const s = load(slug);
    if (!s.days.includes(dayKey(p.week, p.day))) s.days.push(dayKey(p.week, p.day));
    for (const c of p.cardIds) s.cards[c] ??= { box: 0, due: now + BOX_DAYS[0] * DAY };
    save(slug, s);
  },
  review(slug: string, card: string, grade: "again" | "good" | "easy", now = Date.now()) {
    const s = load(slug);
    const prev = s.cards[card]?.box ?? 0;
    const box = grade === "again" ? 0 : Math.min(prev + (grade === "easy" ? 2 : 1), BOX_DAYS.length - 1);
    s.cards[card] = { box, due: now + BOX_DAYS[box] * DAY };
    save(slug, s);
    return s.cards[card];
  },
  answers(slug: string, list: { id: string; correct: boolean }[], now = Date.now()) {
    const s = load(slug);
    for (const a of list) {
      delete s.answers[a.id]; // re-insert so key order stays oldest first
      s.answers[a.id] = { correct: a.correct, at: now };
    }
    save(slug, s);
  },
};

export interface Content {
  plan: PlanDay[];
  questions: Map<string, Question & { unit?: string }>;
  cards: Map<string, Card>;
  unit: (id: string) => Promise<{ id: string; title: string; level: number; lesson: string }>;
  mock: (id: string) => Promise<{ id: string; title: string; minutes: number; questions: Question[] }>;
}

function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const pick = <T,>(m: Map<string, T>, ids: string[]) => ids.map((id) => m.get(id)).filter((x): x is T => !!x);

export async function resolveDay(slug: string, c: Content, p: PlanDay, now = Date.now()): Promise<CourseDay> {
  const s = load(slug);
  const base = { week: p.week, day: p.day, kind: p.kind, minutes: p.minutes, note: p.note };
  if (p.kind === "lesson") {
    const u = await c.unit(p.unit!);
    return { ...base, unit: { id: u.id, title: u.title, level: u.level }, lesson: u.lesson, cards: pick(c.cards, p.cardIds), quiz: pick(c.questions, p.questionIds) };
  }
  if (p.kind === "review") {
    const learned = Object.entries(s.cards).sort((a, b) => a[1].due - b[1].due);
    const due = learned.filter(([, v]) => v.due <= now).map(([id]) => id);
    if (due.length) return { ...base, early: false, cards: pick(c.cards, due) };
    // Ahead of the calendar: nothing is due yet, so review the learned cards early.
    return { ...base, early: true, cards: pick(c.cards, learned.slice(0, EARLY_SET).map(([id]) => id)) };
  }
  if (p.kind === "mock-test") {
    const m = await c.mock(p.mock!);
    return { ...base, mock: { id: m.id, title: m.title, minutes: m.minutes }, questions: m.questions };
  }
  const missed = pick(c.questions, Object.entries(s.answers).filter(([, v]) => !v.correct).map(([id]) => id));
  const studied = new Set(c.plan.filter((d) => d.kind === "lesson" && s.days.includes(dayKey(d.week, d.day))).map((d) => d.unit));
  const taken = new Set(missed.map((q) => q.id));
  const pool = [...c.questions.values()].filter((q) => !taken.has(q.id) && (studied.size === 0 || studied.has(q.unit ?? null)));
  return { ...base, missed: missed.length, questions: [...missed, ...shuffle(pool)].slice(0, Math.max(WEAK_SET, missed.length)) };
}

export async function courseProgress(slug: string, c: Content): Promise<CourseProgress> {
  const done = new Set(load(slug).days);
  const days = c.plan.map((d) => ({ week: d.week, day: d.day, kind: d.kind, minutes: d.minutes, unit: d.unit, done: done.has(dayKey(d.week, d.day)) }));
  const next = c.plan.find((d) => !done.has(dayKey(d.week, d.day)));
  return { finished: done.size, total: c.plan.length, days, next: next ? await resolveDay(slug, c, next) : null };
}
