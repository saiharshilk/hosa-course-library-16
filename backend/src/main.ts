/* Starts the API. Env: PORT (3200), LIBRARY_ROOT (the repo root), DB_PATH (backend/data/hosa.db), CORS_ORIGIN (*). */

import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadLibrary } from "./content.ts";
import { openStore } from "./store.ts";
import { createApp, listen } from "./server.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(process.env.LIBRARY_ROOT ?? resolve(here, "../.."));
const dbPath = resolve(process.env.DB_PATH ?? resolve(here, "../data/hosa.db"));
const port = Number(process.env.PORT ?? 3200);

mkdirSync(dirname(dbPath), { recursive: true });
const courses = loadLibrary(root);
listen(createApp(courses, openStore(dbPath), { corsOrigin: process.env.CORS_ORIGIN }), port);
console.log(`HOSA API on http://localhost:${port} serving ${courses.size} courses from ${root}`);
