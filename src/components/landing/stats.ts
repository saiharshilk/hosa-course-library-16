import { EVENTS } from "@/lib/hosa-config";

/** Real counts, computed from the event data. */
export function eventStats() {
  const ready = EVENTS.filter((e) => !e.placeholder);
  const skills = ready.reduce((a, e) => a + e.skills.length, 0);
  const steps = ready.reduce((a, e) => a + e.skills.reduce((b, s) => b + s.steps.length, 0), 0);
  return { total: EVENTS.length, ready: ready.length, skills, steps };
}
