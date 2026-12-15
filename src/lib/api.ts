"use client";

import { useEffect, useState } from "react";
import type { Question } from "./mock/types";

/* Client for the course API (backend/ on the course-library branch). Set NEXT_PUBLIC_API_URL to point elsewhere.
   When the API is down, or has no course for the event, pages fall back to the mock data. */

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3200/api";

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

const me = () => `/users/${userId()}`;
const quiet = (p: Promise<unknown>) => void p.catch(() => {});

export const api = {
  course: (slug: string) => call<CourseProgress>(`${me()}/events/${slug}/course`),
  day: (slug: string, week: number, day: number) => call<CourseDay>(`${me()}/events/${slug}/days/${week}/${day}`),
  finishDay: (slug: string, week: number, day: number) => call(`${me()}/events/${slug}/days/${week}/${day}/done`, { method: "POST" }),
  review: (slug: string, card: string, grade: "again" | "good" | "easy") => call(`${me()}/events/${slug}/review`, { method: "POST", json: { card, grade } }),
  /** Fire and forget: keeps the missed list and weak-area days current. Send only questions from the event's course. */
  answers: (slug: string, list: { id: string; correct: boolean }[]) => quiet(call(`${me()}/events/${slug}/answers`, { method: "POST", json: list })),
  saveProfile: (p: unknown) => quiet(call(`${me()}/profile`, { method: "PUT", json: p })),
  saveAttempt: (a: unknown) => quiet(call(`${me()}/attempts`, { method: "POST", json: a })),
};

interface Bundle { info: CourseInfo; questions: Question[] }
const bundles = new Map<string, Promise<Bundle | null>>();

function loadBundle(slug: string) {
  if (!bundles.has(slug)) {
    const p = Promise.all([call<CourseInfo>(`/events/${slug}`), call<Question[]>(`/events/${slug}/questions`)])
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
