/* Per-user state in SQLite: profile, attempts, last answer per question, flashcard boxes, finished plan days.
   A user is an anonymous id the browser generates and keeps; there are no accounts yet. */

import { DatabaseSync } from "node:sqlite";

const DAY = 86_400_000;
/** Leitner boxes: days until the next review once a card sits in box i. */
export const BOX_DAYS = [1, 2, 4, 8, 16, 32];
export type Grade = "again" | "good" | "easy";

export interface Attempt {
  kind: "skill" | "test" | "drill" | "buzz" | "supply" | "steps";
  event: string;
  label: string;
  got: number;
  of: number;
  at: number;
}

export function openStore(path: string) {
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS profiles (uid TEXT PRIMARY KEY, json TEXT NOT NULL, updated INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (uid TEXT NOT NULL, kind TEXT NOT NULL, event TEXT NOT NULL, label TEXT NOT NULL, got INTEGER NOT NULL, "of" INTEGER NOT NULL, at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS attempts_uid ON attempts (uid, event);
    CREATE TABLE IF NOT EXISTS answers (uid TEXT NOT NULL, event TEXT NOT NULL, question TEXT NOT NULL, correct INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (uid, question));
    CREATE TABLE IF NOT EXISTS cards (uid TEXT NOT NULL, event TEXT NOT NULL, card TEXT NOT NULL, box INTEGER NOT NULL, due INTEGER NOT NULL, PRIMARY KEY (uid, card));
    CREATE TABLE IF NOT EXISTS days (uid TEXT NOT NULL, event TEXT NOT NULL, week INTEGER NOT NULL, day INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (uid, event, week, day));
  `);

  const q = {
    getProfile: db.prepare("SELECT json FROM profiles WHERE uid = ?"),
    putProfile: db.prepare("INSERT INTO profiles (uid, json, updated) VALUES (?, ?, ?) ON CONFLICT (uid) DO UPDATE SET json = excluded.json, updated = excluded.updated"),
    addAttempt: db.prepare(`INSERT INTO attempts (uid, kind, event, label, got, "of", at) VALUES (?, ?, ?, ?, ?, ?, ?)`),
    attempts: db.prepare(`SELECT kind, event, label, got, "of", at FROM attempts WHERE uid = ? AND (? IS NULL OR event = ?) ORDER BY at`),
    answer: db.prepare("INSERT INTO answers (uid, event, question, correct, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (uid, question) DO UPDATE SET correct = excluded.correct, at = excluded.at"),
    missed: db.prepare("SELECT question FROM answers WHERE uid = ? AND event = ? AND correct = 0 ORDER BY at"),
    card: db.prepare("SELECT box FROM cards WHERE uid = ? AND card = ?"),
    putCard: db.prepare("INSERT INTO cards (uid, event, card, box, due) VALUES (?, ?, ?, ?, ?) ON CONFLICT (uid, card) DO UPDATE SET box = excluded.box, due = excluded.due"),
    introCard: db.prepare("INSERT OR IGNORE INTO cards (uid, event, card, box, due) VALUES (?, ?, ?, 0, ?)"),
    due: db.prepare("SELECT card FROM cards WHERE uid = ? AND event = ? AND due <= ? ORDER BY due"),
    soonest: db.prepare("SELECT card FROM cards WHERE uid = ? AND event = ? ORDER BY due LIMIT ?"),
    finishDay: db.prepare("INSERT OR IGNORE INTO days (uid, event, week, day, at) VALUES (?, ?, ?, ?, ?)"),
    days: db.prepare("SELECT week, day FROM days WHERE uid = ? AND event = ? ORDER BY week, day"),
  };

  const tx = <T>(f: () => T): T => {
    db.exec("BEGIN");
    try {
      const r = f();
      db.exec("COMMIT");
      return r;
    } catch (e) {
      db.exec("ROLLBACK");
      throw e;
    }
  };

  return {
    close: () => db.close(),

    getProfile(uid: string): unknown {
      const row = q.getProfile.get(uid) as { json: string } | undefined;
      return row ? JSON.parse(row.json) : null;
    },
    putProfile(uid: string, profile: unknown, now = Date.now()) {
      q.putProfile.run(uid, JSON.stringify(profile), now);
    },

    addAttempt(uid: string, a: Omit<Attempt, "at">, now = Date.now()): Attempt {
      q.addAttempt.run(uid, a.kind, a.event, a.label, a.got, a.of, now);
      return { ...a, at: now };
    },
    attempts(uid: string, event: string | null): Attempt[] {
      return q.attempts.all(uid, event, event) as unknown as Attempt[];
    },

    recordAnswers(uid: string, event: string, answers: { id: string; correct: boolean }[], now = Date.now()) {
      tx(() => answers.forEach((a) => q.answer.run(uid, event, a.id, a.correct ? 1 : 0, now)));
    },
    /** Question ids whose latest answer was wrong, oldest first. */
    missed(uid: string, event: string): string[] {
      return (q.missed.all(uid, event) as { question: string }[]).map((r) => r.question);
    },

    /** Moves a card between Leitner boxes and returns when it is next due. */
    review(uid: string, event: string, card: string, grade: Grade, now = Date.now()) {
      const prev = (q.card.get(uid, card) as { box: number } | undefined)?.box ?? 0;
      const box = grade === "again" ? 0 : Math.min(prev + (grade === "easy" ? 2 : 1), BOX_DAYS.length - 1);
      const due = now + BOX_DAYS[box] * DAY;
      q.putCard.run(uid, event, card, box, due);
      return { box, due };
    },
    dueCards(uid: string, event: string, now = Date.now()): string[] {
      return (q.due.all(uid, event, now) as { card: string }[]).map((r) => r.card);
    },
    /** Learned cards, soonest due first: for reviewing early when nothing is due yet. */
    soonestCards(uid: string, event: string, limit: number): string[] {
      return (q.soonest.all(uid, event, limit) as { card: string }[]).map((r) => r.card);
    },

    /** Marks a plan day done and puts its new cards into box 0, due tomorrow. Repeats are no-ops. */
    finishDay(uid: string, event: string, week: number, day: number, cardIds: string[], now = Date.now()) {
      tx(() => {
        q.finishDay.run(uid, event, week, day, now);
        cardIds.forEach((c) => q.introCard.run(uid, event, c, now + BOX_DAYS[0] * DAY));
      });
    },
    finishedDays(uid: string, event: string): { week: number; day: number }[] {
      return q.days.all(uid, event) as { week: number; day: number }[];
    },
  };
}

export type Store = ReturnType<typeof openStore>;
