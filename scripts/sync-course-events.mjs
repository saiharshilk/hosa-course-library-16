// Writes data/course-events.json (slug and name of every finished course) from an exported course
// folder, so the app lists every course without a hand-kept list. The Pages workflow runs this after
// exporting the courses; run it yourself after exporting locally:
//   node scripts/sync-course-events.mjs public/courses
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("Usage: node scripts/sync-course-events.mjs <exported courses folder>");
  process.exit(1);
}
const events = JSON.parse(readFileSync(join(dir, "events.json"), "utf8"))
  .map((e) => ({ slug: e.slug, name: e.name }))
  .sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(new URL("../data/course-events.json", import.meta.url), JSON.stringify(events, null, 2) + "\n");
console.log(`Listed ${events.length} courses in data/course-events.json`);
