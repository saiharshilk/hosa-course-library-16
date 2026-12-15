/* JSON API over the course library and per-user progress. Routes are listed in backend/README.md. */

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { lessonMarkdown, type Card, type Course, type PlanDay, type Question } from "./content.ts";
import type { Attempt, Grade, Store } from "./store.ts";

const ATTEMPT_KINDS = ["skill", "test", "drill", "buzz", "supply", "steps"];
const GRADES = ["again", "good", "easy"];
const UID = /^[A-Za-z0-9_-]{8,64}$/;
/** Weak-area days serve the missed list topped up to this many questions. */
const WEAK_SET = 20;

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
const fail = (status: number, message: string): never => {
  throw new HttpError(status, message);
};

export function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

async function readBody(req: IncomingMessage): Promise<any> {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) fail(413, "Body too large");
  }
  try {
    return JSON.parse(raw || "null");
  } catch {
    return fail(400, "Body is not valid JSON");
  }
}

const isStr = (v: unknown) => typeof v === "string" && v.length > 0 && v.length <= 200;
const isCount = (v: unknown) => Number.isInteger(v) && (v as number) >= 0;

function checkAttempt(b: any): Omit<Attempt, "at"> {
  if (!b || !ATTEMPT_KINDS.includes(b.kind) || !isStr(b.event) || !isStr(b.label) || !isCount(b.got) || !isCount(b.of) || b.got > b.of) {
    fail(400, "Attempt needs kind, event, label, and whole numbers got <= of");
  }
  return { kind: b.kind, event: b.event, label: b.label, got: b.got, of: b.of };
}

/** The frontend's Profile: name, color, level and event are required; partner and look are optional. */
function checkProfile(b: any) {
  if (!b || !isStr(b.name) || !isStr(b.color) || !isStr(b.level) || !isStr(b.event)) fail(400, "Profile needs name, color, level and event");
  if (b.partner !== undefined && typeof b.partner !== "string") fail(400, "partner must be a string");
  if (b.look !== undefined && (typeof b.look !== "object" || b.look === null || Array.isArray(b.look))) fail(400, "look must be an object");
  return { name: b.name, partner: b.partner, color: b.color, level: b.level, event: b.event, look: b.look };
}

export function createApp(courses: Map<string, Course>, store: Store, opts: { corsOrigin?: string } = {}) {
  const course = (slug: string) => courses.get(slug) ?? fail(404, `No course for event "${slug}"`);
  const user = (uid: string) => (UID.test(uid) ? uid : fail(400, "User id must be 8-64 letters, digits, - or _"));
  const qs = (c: Course, ids: string[]): Question[] => ids.map((id) => c.questions.get(id)).filter((x): x is Question => !!x);
  const cs = (c: Course, ids: string[]): Card[] => ids.map((id) => c.cards.get(id)).filter((x): x is Card => !!x);
  const planDay = (c: Course, week: number, day: number) =>
    c.plan.find((d) => d.week === week && d.day === day) ?? fail(404, `No day ${day} in week ${week}`);

  /** A plan day with everything needed to do it. */
  function resolveDay(c: Course, uid: string, d: PlanDay) {
    const base = { week: d.week, day: d.day, kind: d.kind, minutes: d.minutes, note: d.note };
    if (d.kind === "lesson") {
      const unit = c.units.find((u) => u.id === d.unit)!;
      return { ...base, unit: { id: unit.id, title: unit.title, level: unit.level }, lesson: lessonMarkdown(c, unit), cards: cs(c, d.cardIds), quiz: qs(c, d.questionIds) };
    }
    if (d.kind === "review") return { ...base, cards: cs(c, store.dueCards(uid, c.slug)) };
    if (d.kind === "mock-test") {
      const m = c.mocks.find((x) => x.id === d.mock)!;
      return { ...base, mock: { id: m.id, title: m.title, minutes: m.minutes }, questions: qs(c, m.questionIds) };
    }
    // weak-area-review: missed questions first, then questions from units already studied.
    const missed = qs(c, store.missed(uid, c.slug));
    const doneDays = new Set(store.finishedDays(uid, c.slug).map((x) => `${x.week}-${x.day}`));
    const studied = new Set(c.plan.filter((p) => p.kind === "lesson" && doneDays.has(`${p.week}-${p.day}`)).map((p) => p.unit));
    const taken = new Set(missed.map((q) => q.id));
    const pool = [...c.questions.values()].filter((q) => !taken.has(q.id) && (studied.size === 0 || studied.has(q.unit)));
    return { ...base, missed: missed.length, questions: [...missed, ...shuffle(pool)].slice(0, Math.max(WEAK_SET, missed.length)) };
  }

  type Handler = (m: string[], url: URL, req: IncomingMessage) => unknown | Promise<unknown>;
  const routes: [string, RegExp, Handler][] = [
    ["GET", /^\/api\/health$/, () => ({ ok: true, courses: courses.size })],

    ["GET", /^\/api\/events$/, () =>
      [...courses.values()].map((c) => ({ slug: c.slug, name: c.name, units: c.units.length, cards: c.cards.size, questions: c.questions.size, mocks: c.mocks.length })),
    ],

    ["GET", /^\/api\/events\/([^/]+)$/, ([slug]) => {
      const c = course(slug);
      return {
        slug: c.slug,
        name: c.name,
        topics: c.topics,
        units: c.units.map(({ id, title, level, topics }) => ({ id, title, level, topics })),
        mocks: c.mocks.map((m) => ({ id: m.id, title: m.title, minutes: m.minutes, questions: m.questionIds.length })),
        counts: { cards: c.cards.size, questions: c.questions.size, days: c.plan.length },
        openFlags: c.openFlags,
      };
    }],

    ["GET", /^\/api\/events\/([^/]+)\/units\/([^/]+)$/, ([slug, id]) => {
      const c = course(slug);
      const u = c.units.find((x) => x.id === id) ?? fail(404, `No unit "${id}"`);
      return { id: u.id, title: u.title, level: u.level, topics: u.topics, lesson: lessonMarkdown(c, u) };
    }],

    ["GET", /^\/api\/events\/([^/]+)\/questions$/, ([slug], url) => {
      const c = course(slug);
      const unit = url.searchParams.get("unit");
      const topic = url.searchParams.get("topic");
      const limit = Number(url.searchParams.get("limit") ?? 0);
      let list = [...c.questions.values()].filter((q) => (!unit || q.unit === unit) && (!topic || q.topic === topic));
      if (url.searchParams.get("shuffle") === "1") list = shuffle(list);
      return limit > 0 ? list.slice(0, limit) : list;
    }],

    ["GET", /^\/api\/events\/([^/]+)\/cards$/, ([slug], url) => {
      const unit = url.searchParams.get("unit");
      return [...course(slug).cards.values()].filter((x) => !unit || x.unit === unit);
    }],

    ["GET", /^\/api\/events\/([^/]+)\/mocks\/([^/]+)$/, ([slug, id]) => {
      const c = course(slug);
      const m = c.mocks.find((x) => x.id === id) ?? fail(404, `No mock test "${id}"`);
      return { id: m.id, title: m.title, minutes: m.minutes, questions: qs(c, m.questionIds) };
    }],

    ["GET", /^\/api\/users\/([^/]+)\/profile$/, ([uid]) => store.getProfile(user(uid)) ?? fail(404, "No profile yet")],
    ["PUT", /^\/api\/users\/([^/]+)\/profile$/, async ([uid], _u, req) => {
      const p = checkProfile(await readBody(req));
      store.putProfile(user(uid), p);
      return p;
    }],

    ["GET", /^\/api\/users\/([^/]+)\/attempts$/, ([uid], url) => store.attempts(user(uid), url.searchParams.get("event"))],
    ["POST", /^\/api\/users\/([^/]+)\/attempts$/, async ([uid], _u, req) => store.addAttempt(user(uid), checkAttempt(await readBody(req)))],

    ["POST", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/answers$/, async ([uid, slug], _u, req) => {
      const c = course(slug);
      const b = await readBody(req);
      if (!Array.isArray(b) || !b.every((a) => a && c.questions.has(a.id) && typeof a.correct === "boolean")) {
        fail(400, "Body must be a list of { id, correct } for questions in this event");
      }
      store.recordAnswers(user(uid), slug, b);
      return { missed: store.missed(uid, slug).length };
    }],
    ["GET", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/missed$/, ([uid, slug]) => qs(course(slug), store.missed(user(uid), slug))],

    ["GET", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/review$/, ([uid, slug]) => cs(course(slug), store.dueCards(user(uid), slug))],
    ["POST", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/review$/, async ([uid, slug], _u, req) => {
      const c = course(slug);
      const b = await readBody(req);
      if (!b || !c.cards.has(b.card) || !GRADES.includes(b.grade)) fail(400, "Body needs a card id from this event and grade again, good or easy");
      return store.review(user(uid), slug, b.card, b.grade as Grade);
    }],

    ["GET", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/course$/, ([uid, slug]) => {
      const c = course(slug);
      const done = new Set(store.finishedDays(user(uid), slug).map((x) => `${x.week}-${x.day}`));
      const days = c.plan.map((d) => ({ week: d.week, day: d.day, kind: d.kind, minutes: d.minutes, unit: d.unit, done: done.has(`${d.week}-${d.day}`) }));
      const next = c.plan.find((d) => !done.has(`${d.week}-${d.day}`));
      return { finished: done.size, total: c.plan.length, days, next: next ? resolveDay(c, uid, next) : null };
    }],
    ["GET", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/days\/(\d+)\/(\d+)$/, ([uid, slug, w, d]) => {
      const c = course(slug);
      return resolveDay(c, user(uid), planDay(c, Number(w), Number(d)));
    }],
    ["POST", /^\/api\/users\/([^/]+)\/events\/([^/]+)\/days\/(\d+)\/(\d+)\/done$/, ([uid, slug, w, d]) => {
      const c = course(slug);
      const p = planDay(c, Number(w), Number(d));
      store.finishDay(user(uid), slug, p.week, p.day, p.cardIds);
      return { week: p.week, day: p.day, done: true };
    }],
  ];

  const cors = opts.corsOrigin ?? "*";
  return async (req: IncomingMessage, res: ServerResponse) => {
    res.setHeader("Access-Control-Allow-Origin", cors);
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return void res.writeHead(204).end();

    const url = new URL(req.url ?? "/", "http://localhost");
    const send = (status: number, body: unknown) => {
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" }).end(JSON.stringify(body));
    };
    try {
      let pathMatched = false;
      for (const [method, re, handler] of routes) {
        const m = re.exec(url.pathname);
        if (!m) continue;
        pathMatched = true;
        if (method !== req.method) continue;
        const status = method === "POST" ? 201 : 200;
        return send(status, await handler(m.slice(1).map(decodeURIComponent), url, req));
      }
      fail(pathMatched ? 405 : 404, pathMatched ? "Method not allowed" : "Not found");
    } catch (e) {
      if (e instanceof HttpError) return send(e.status, { error: e.message });
      console.error(e);
      send(500, { error: "Server error" });
    }
  };
}

export const listen = (handler: ReturnType<typeof createApp>, port: number) => createServer(handler).listen(port);
