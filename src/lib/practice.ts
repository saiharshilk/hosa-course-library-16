/* Shared shapes and helpers for practice content. Every question and card comes from the
   event's course (src/lib/api.ts); the app has no invented practice content. */

/** A multiple-choice question from a course. `topic` is one of the event's test-plan objective ids. */
export interface Question {
  id: string;
  topic: string;
  event: string;
  q: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
  unit?: string;
}

export function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
