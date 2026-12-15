"use client";

import { api } from "./api";

/* Scores saved on this device and copied to the course API (anonymous id, no accounts yet). */

export interface Attempt {
  kind: "skill" | "test" | "drill" | "buzz" | "supply" | "steps";
  event: string;
  label: string; // skill name, topic name, "Full exam"...
  got: number;
  of: number;
  at: number;
}

const KEY = "hosa.progress.v1";

export function loadAttempts(): Attempt[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveAttempt(a: Omit<Attempt, "at">) {
  const all = loadAttempts();
  all.push({ ...a, at: Date.now() });
  localStorage.setItem(KEY, JSON.stringify(all.slice(-500)));
  api.saveAttempt(a);
}

/** best share per label within a kind */
export function bests(kind: Attempt["kind"], event?: string) {
  const m = new Map<string, Attempt>();
  for (const a of loadAttempts()) {
    if (a.kind !== kind || (event && a.event !== event)) continue;
    const prev = m.get(a.label);
    if (!prev || a.got / a.of > prev.got / prev.of) m.set(a.label, a);
  }
  return [...m.values()];
}
