"use client";

import { useEffect, useState } from "react";
import type { Question } from "./practice";
import { courseProgress, local, resolveDay, type Content, type PlanDay } from "./localCourse";

/* Course data for the pages, in one of two modes:
   - server: NEXT_PUBLIC_API_URL is set (e.g. http://localhost:3200/api). Content and progress come from the
     course API in backend/ on the course-library branch.
   - static: no API URL (GitHub Pages). Content comes from JSON files exported into public/courses/ at build time
     (backend: npm run export), and progress stays in this browser (src/lib/localCourse.ts).
   There is no invented fallback content: when the course can't be loaded, pages say so. */

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";
export const MODE: "server" | "static" = API_URL ? "server" : "static";
const STATIC_URL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/courses`;

export interface Card { id: string; front: string; back: string; type: string; topic: string; unit: string; level: number }
export interface CourseTopic { id: string; name: string; weight: number }
export interface CourseInfo {
  slug: string;
  name: string;
  topics: CourseTopic[];
  units: { id: string; title: string; level: number; topics: string[] }[];
  mocks: { id: string; title: string; minutes: number; questions: number }[];
  counts: { cards: number; questions: number; days: number };
}
export type DayKind = "lesson" | "review" | "weak-area-review" | "mock-test";
export interface DaySummary { week: number; day: number; kind: DayKind; minutes: number; unit: string | null; done: boolean }
/** A plan day with what it needs; which fields are set depends on kind. */
export interface CourseDay {
  week: number;
  day: number;
  kind: DayKind;
  minutes: number;
  note: string | null;
  unit?: { id: string; title: string; level: number };
  lesson?: string;
  cards?: Card[];
  quiz?: Question[];
  questions?: Question[];
  missed?: number;
  /** review days: true when nothing was due and these cards are reviewed early */
  early?: boolean;
  mock?: { id: string; title: string; minutes: number };
}
export interface CourseProgress { finished: number; total: number; days: DaySummary[]; next: CourseDay | null }

const UID_KEY = "hosa.uid.v1";

/** This browser's anonymous user id, made on first use. */
export function userId(): string {
  let id = localStorage.getItem(UID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(UID_KEY, id);
  }
  return id;
}

async function call<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const r = await fetch(API_URL + path, {
    ...init,
    headers: init?.json === undefined ? undefined : { "Content-Type": "application/json" },
    body: init?.json === undefined ? undefined : JSON.stringify(init.json),
  });
  if (!r.ok) throw new Error(`${r.status} ${path}`);
  return r.json();
}

/** A content file in static mode, fetched once per page load. */
const files = new Map<string, Promise<unknown>>();
function file<T>(path: string): Promise<T> {
  if (!files.has(path)) {
    const p = fetch(`${STATIC_URL}${path}.json`).then((r) => {
      if (!r.ok) throw new Error(`${r.status} ${path}`);
      return r.json();
    });
    p.catch(() => files.delete(path));
    files.set(path, p);
  }
  return files.get(path) as Promise<T>;
}

/** GET a content route: the API in server mode, the exported file in static mode. */
const content = <T,>(path: string) => (MODE === "server" ? call<T>(path) : file<T>(path));

async function staticContent(slug: string): Promise<Content> {
  const e = `/events/${slug}`;
  const [plan, questions, cards] = await Promise.all([file<PlanDay[]>(`${e}/plan`), file<(Question & { unit?: string })[]>(`${e}/questions`), file<Card[]>(`${e}/cards`)]);
  return {
    plan,
    questions: new Map(questions.map((q) => [q.id, q])),
    cards: new Map(cards.map((c) => [c.id, c])),
    unit: (id) => file(`${e}/units/${id}`),
    mock: (id) => file(`${e}/mocks/${id}`),
  };
}

const me = () => `/users/${userId()}`;
const quiet = (p: Promise<unknown>) => void p.catch(() => {});
const server = MODE === "server";

export const api = {
  course: async (slug: string): Promise<CourseProgress> => (server ? call(`${me()}/events/${slug}/course`) : courseProgress(slug, await staticContent(slug))),
  day: async (slug: string, week: number, day: number): Promise<CourseDay> => {
    if (server) return call(`${me()}/events/${slug}/days/${week}/${day}`);
    const c = await staticContent(slug);
    const p = c.plan.find((d) => d.week === week && d.day === day);
    if (!p) throw new Error(`No day ${day} in week ${week}`);
    return resolveDay(slug, c, p);
  },
  finishDay: async (slug: string, week: number, day: number) => {
    if (server) return call(`${me()}/events/${slug}/days/${week}/${day}/done`, { method: "POST" });
    const p = (await staticContent(slug)).plan.find((d) => d.week === week && d.day === day);
    if (p) local.finishDay(slug, p);
  },
  review: async (slug: string, card: string, grade: "again" | "good" | "easy") =>
    server ? call(`${me()}/events/${slug}/review`, { method: "POST", json: { card, grade } }) : local.review(slug, card, grade),
  /** Fire and forget: keeps the missed list and weak-area days current. Send only questions from the event's course. */
  answers: (slug: string, list: { id: string; correct: boolean }[]) =>
    server ? quiet(call(`${me()}/events/${slug}/answers`, { method: "POST", json: list })) : local.answers(slug, list),
  /** Static mode keeps profile and scores in localStorage only, where they already are. */
  saveProfile: (p: unknown) => server && quiet(call(`${me()}/profile`, { method: "PUT", json: p })),
  saveAttempt: (a: unknown) => server && quiet(call(`${me()}/attempts`, { method: "POST", json: a })),
};

interface Bundle { info: CourseInfo; questions: Question[] }
const bundles = new Map<string, Promise<Bundle | null>>();

function loadBundle(slug: string) {
  if (!bundles.has(slug)) {
    const p = Promise.all([content<CourseInfo>(`/events/${slug}`), content<Question[]>(`/events/${slug}/questions`)])
      .then(([info, questions]) => ({ info, questions }))
      .catch(() => {
        bundles.delete(slug); // try again on the next page
        return null;
      });
    bundles.set(slug, p);
  }
  return bundles.get(slug)!;
}

/** The event's course (topics and question bank), or null while loading or when there is none. */
export function useCourse(slug: string): { status: "loading" | "ready" | "none"; info: CourseInfo | null; questions: Question[] } {
  const [state, setState] = useState<{ slug: string; b: Bundle | null } | null>(null);
  useEffect(() => {
    if (!slug) return;
    let live = true;
    loadBundle(slug).then((b) => live && setState({ slug, b }));
    return () => {
      live = false;
    };
  }, [slug]);
  if (!state || state.slug !== slug) return { status: "loading", info: null, questions: [] };
  return state.b ? { status: "ready", info: state.b.info, questions: state.b.questions } : { status: "none", info: null, questions: [] };
}

/** The user's place in the event's 12-week course plan. `reload` refetches after finishing a day. */
export function useCourseProgress(slug: string) {
  const [state, setState] = useState<{ slug: string; p: CourseProgress | null } | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!slug) return;
    let live = true;
    api.course(slug).then(
      (p) => live && setState({ slug, p }),
      () => live && setState({ slug, p: null }),
    );
    return () => {
      live = false;
    };
  }, [slug, tick]);
  const ready = state && state.slug === slug;
  return { status: !ready ? "loading" : state.p ? "ready" : "none", progress: ready ? state.p : null, reload: () => setTick((t) => t + 1) } as const;
}

/** All of the event's course cards, or null while loading or when there is no course. */
export function useCourseCards(slug: string): Card[] | null {
  const [state, setState] = useState<{ slug: string; cards: Card[] | null } | null>(null);
  useEffect(() => {
    if (!slug) return;
    let live = true;
    content<Card[]>(`/events/${slug}/cards`).then(
      (cards) => live && setState({ slug, cards }),
      () => live && setState({ slug, cards: null }),
    );
    return () => {
      live = false;
    };
  }, [slug]);
  return state && state.slug === slug ? state.cards : null;
}
