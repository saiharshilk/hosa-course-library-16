/* Runs the API against the real course library and a throwaway database. */

import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { loadLibrary } from "../src/content.ts";
import { openStore, type Store } from "../src/store.ts";
import { createApp } from "../src/server.ts";
import { exportLibrary } from "../src/export.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const tmp = mkdtempSync(join(tmpdir(), "hosa-api-"));
const courses = loadLibrary(root);
const DONE = readFileSync(join(root, "curriculum_status.csv"), "utf8").split("\n").filter((l) => l.split(",")[1] === "done").length;
let store: Store;
let server: Server;
let base = "";

before(async () => {
  store = openStore(join(tmp, "test.db"));
  server = createServer(createApp(courses, store));
  await new Promise<void>((r) => server.listen(0, r));
  base = `http://localhost:${(server.address() as { port: number }).port}/api`;
});
after(() => {
  server.close();
  store.close();
  rmSync(tmp, { recursive: true, force: true });
});

const get = async (p: string) => {
  const r = await fetch(base + p);
  return { status: r.status, body: await r.json() };
};
const send = async (method: string, p: string, body: unknown) => {
  const r = await fetch(base + p, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return { status: r.status, body: await r.json() };
};
const U = "test-user-0001";

test("loads every done course with consistent references", () => {
  assert.equal(courses.size, DONE);
  for (const c of courses.values()) {
    assert.ok(c.questions.size > 0 && c.cards.size > 0 && c.units.length > 0, c.slug);
    for (const q of c.questions.values()) {
      assert.equal(q.options.length, 4, q.id);
      assert.ok(q.answer >= 0 && q.answer < 4, q.id);
    }
    for (const d of c.plan) {
      d.cardIds.forEach((id) => assert.ok(c.cards.has(id), `${c.slug} plan card ${id}`));
      d.questionIds.forEach((id) => assert.ok(c.questions.has(id), `${c.slug} plan question ${id}`));
      if (d.kind === "lesson") assert.ok(c.units.some((u) => u.id === d.unit), `${c.slug} plan unit ${d.unit}`);
      if (d.kind === "mock-test") assert.ok(c.mocks.some((m) => m.id === d.mock), `${c.slug} plan mock ${d.mock}`);
    }
  }
});

test("content routes", async () => {
  const events = await get("/events");
  assert.equal(events.body.length, DONE);

  const ev = await get("/events/genetics");
  assert.equal(ev.body.name, "Genetics");
  assert.equal(ev.body.topics.reduce((a: number, t: { weight: number }) => a + t.weight, 0), 100);

  const unit = await get("/events/genetics/units/u1");
  assert.match(unit.body.lesson, /^# Unit 1/);

  const qs = await get("/events/genetics/questions?topic=o-repro&limit=5&shuffle=1");
  assert.equal(qs.body.length, 5);
  assert.ok(qs.body.every((q: { topic: string; event: string }) => q.topic === "o-repro" && q.event === "genetics"));

  const mock = await get("/events/genetics/mocks/gen-mock-1");
  assert.equal(mock.body.minutes, 60);
  assert.ok(mock.body.questions.length > 0);

  assert.equal((await get("/events/nope")).status, 404);
  assert.equal((await get("/events/genetics/units/nope")).status, 404);
  assert.equal((await get("/nope")).status, 404);
});

test("profile and attempts take the frontend's shapes", async () => {
  assert.equal((await get(`/users/${U}/profile`)).status, 404);
  const profile = { name: "Sam", color: "#7fb8e6", level: "state", event: "genetics", look: { glasses: "round" } };
  assert.equal((await send("PUT", `/users/${U}/profile`, profile)).status, 200);
  assert.deepEqual((await get(`/users/${U}/profile`)).body, profile);
  assert.equal((await send("PUT", `/users/${U}/profile`, { name: "Sam" })).status, 400);

  const a = await send("POST", `/users/${U}/attempts`, { kind: "test", event: "genetics", label: "Full exam", got: 40, of: 50 });
  assert.equal(a.status, 201);
  assert.equal(typeof a.body.at, "number");
  assert.equal((await send("POST", `/users/${U}/attempts`, { kind: "test", event: "genetics", label: "x", got: 6, of: 5 })).status, 400);
  assert.equal((await get(`/users/${U}/attempts?event=genetics`)).body.length, 1);
  assert.equal((await get(`/users/${U}/attempts?event=phlebotomy`)).body.length, 0);

  assert.equal((await get("/users/bad id/profile")).status, 400);
});

test("missed questions follow the latest answer", async () => {
  const p = `/users/${U}/events/genetics`;
  await send("POST", `${p}/answers`, [{ id: "gen-u1-q001", correct: false }, { id: "gen-u1-q002", correct: false }]);
  assert.deepEqual((await get(`${p}/missed`)).body.map((q: { id: string }) => q.id), ["gen-u1-q001", "gen-u1-q002"]);
  await send("POST", `${p}/answers`, [{ id: "gen-u1-q001", correct: true }]);
  assert.deepEqual((await get(`${p}/missed`)).body.map((q: { id: string }) => q.id), ["gen-u1-q002"]);
  assert.equal((await send("POST", `${p}/answers`, [{ id: "not-a-question", correct: true }])).status, 400);
});

test("working through the course plan", async () => {
  const uid = "course-user-01";
  const p = `/users/${uid}/events/genetics`;
  const start = (await get(`${p}/course`)).body;
  assert.equal(start.finished, 0);
  assert.equal(start.next.kind, "lesson");
  assert.equal(start.next.week, 1);
  assert.equal(start.next.day, 1);
  assert.ok(start.next.lesson.length > 0 && start.next.cards.length > 0 && start.next.quiz.length > 0);

  assert.equal((await send("POST", `${p}/days/1/1/done`, {})).status, 201);
  await send("POST", `${p}/days/1/1/done`, {}); // repeat is a no-op
  const after1 = (await get(`${p}/course`)).body;
  assert.equal(after1.finished, 1);
  assert.deepEqual([after1.next.week, after1.next.day], [1, 2]);

  // The day's cards are due tomorrow, not today.
  assert.equal((await get(`${p}/review`)).body.length, 0);
  // A review day with nothing due yet reviews the learned cards early instead of showing nothing.
  const reviewDay = (await get(`${p}/days/1/5`)).body;
  assert.equal(reviewDay.early, true);
  assert.equal(reviewDay.cards.length, start.next.cards.length);
  const due = store.dueCards(uid, "genetics", Date.now() + 86_400_000 + 1000);
  assert.deepEqual(due.sort(), start.next.cards.map((c: { id: string }) => c.id).sort());

  // Grading moves a card up a box; "again" sends it back to box 0.
  const card = start.next.cards[0].id;
  assert.equal((await send("POST", `${p}/review`, { card, grade: "good" })).body.box, 1);
  assert.equal((await send("POST", `${p}/review`, { card, grade: "easy" })).body.box, 3);
  assert.equal((await send("POST", `${p}/review`, { card, grade: "again" })).body.box, 0);
  assert.equal((await send("POST", `${p}/review`, { card, grade: "meh" })).status, 400);

  const mockDay = (await get(`${p}/days/11/2`)).body;
  assert.equal(mockDay.kind, "mock-test");
  assert.equal(mockDay.mock.id, "gen-mock-1");

  await send("POST", `${p}/answers`, [{ id: "gen-u5-q001", correct: false }]);
  const weak = (await get(`${p}/days/11/1`)).body;
  assert.equal(weak.kind, "weak-area-review");
  assert.equal(weak.questions[0].id, "gen-u5-q001");
  const u1 = [...courses.get("genetics")!.questions.values()].filter((q) => q.unit === "u1").length;
  assert.equal(weak.questions.length, Math.min(20, 1 + u1));
  // Top-up comes from units already studied (only u1 so far).
  assert.ok(weak.questions.slice(1).every((q: { unit: string }) => q.unit === "u1"));

  assert.equal((await get(`${p}/days/13/1`)).status, 404);
});

test("static export matches the API's content routes", async () => {
  const out = join(tmp, "static");
  assert.equal(exportLibrary(root, out), DONE);
  const file = (p: string) => JSON.parse(readFileSync(join(out, p), "utf8"));
  assert.deepEqual(file("events.json"), (await get("/events")).body);
  assert.deepEqual(file("events/genetics.json"), (await get("/events/genetics")).body);
  assert.deepEqual(file("events/genetics/questions.json"), (await get("/events/genetics/questions")).body);
  assert.deepEqual(file("events/genetics/units/u1.json"), (await get("/events/genetics/units/u1")).body);
  assert.deepEqual(file("events/genetics/mocks/gen-mock-1.json"), (await get("/events/genetics/mocks/gen-mock-1")).body);
  assert.equal(file("events/genetics/plan.json").length, 60);
});
