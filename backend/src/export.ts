/* Writes every done course as static JSON for hosts without a server (GitHub Pages).
   Files mirror the API's content routes, with .json added:
     events.json, events/<slug>.json, events/<slug>/{questions,cards,plan}.json,
     events/<slug>/units/<id>.json, events/<slug>/mocks/<id>.json
   plan.json is the raw plan; the browser keeps progress itself in static mode.
   Usage: node src/export.ts <library root> <out dir> */

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { eventInfo, eventSummary, lessonMarkdown, loadLibrary } from "./content.ts";

export function exportLibrary(root: string, out: string) {
  const courses = loadLibrary(root);
  rmSync(out, { recursive: true, force: true });
  const write = (path: string, data: unknown) => {
    const file = join(out, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(data));
  };

  write("events.json", [...courses.values()].map(eventSummary));
  for (const c of courses.values()) {
    const base = `events/${c.slug}`;
    write(`${base}.json`, eventInfo(c));
    write(`${base}/questions.json`, [...c.questions.values()]);
    write(`${base}/cards.json`, [...c.cards.values()]);
    write(`${base}/plan.json`, c.plan);
    for (const u of c.units) write(`${base}/units/${u.id}.json`, { id: u.id, title: u.title, level: u.level, topics: u.topics, lesson: lessonMarkdown(c, u) });
    for (const m of c.mocks) write(`${base}/mocks/${m.id}.json`, { id: m.id, title: m.title, minutes: m.minutes, questions: m.questionIds.map((id) => c.questions.get(id)).filter(Boolean) });
  }
  return courses.size;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [root, out] = process.argv.slice(2);
  if (!root || !out) {
    console.error("Usage: node src/export.ts <library root> <out dir>");
    process.exit(1);
  }
  const n = exportLibrary(resolve(root), resolve(out));
  console.log(`Exported ${n} courses to ${resolve(out)}`);
}
