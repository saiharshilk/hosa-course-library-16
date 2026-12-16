# HOSA course API

A small JSON API for the Rounds frontend (`frontend` branch). It serves the finished courses straight from `events/<slug>/curriculum/` and keeps each learner's progress in SQLite.

No npm dependencies. Needs Node 22.18 or newer (TypeScript runs through Node's type stripping; storage is `node:sqlite`).

    cd backend
    npm start          # http://localhost:3200
    npm test

Environment: `PORT` (3200), `LIBRARY_ROOT` (the repo root), `DB_PATH` (`backend/data/hosa.db`, git-ignored), `CORS_ORIGIN` (`*`).

## Which courses are served

Every event marked `done` in `curriculum_status.csv` that has a `curriculum/` folder: 18 today. The files are read once at startup, so restart after the course agent adds or changes a course. `medical-terminology` has a curriculum folder in a different format and isn't marked done, so it's skipped.

## Static export (GitHub Pages)

    npm run export -- .. ../static     # library root, output folder

Writes every served course as JSON files laid out like the content routes (`events.json`, `events/<slug>.json`, `events/<slug>/questions.json`, `cards.json`, `plan.json`, `units/<id>.json`, `mocks/<id>.json`). The frontend's Pages build reads these, and keeps progress in the browser. The test suite checks that the files match the API's responses.

## Users

There are no accounts yet. A user is an id the browser makes once (for example `crypto.randomUUID()`) and keeps in localStorage: 8 to 64 letters, digits, `-` or `_`. Anyone who knows an id can read and write its progress, so add real auth before this goes public.

## Shapes

`Question` matches the frontend's `Question` in `src/lib/mock/types.ts`, plus `unit`, `level` and `source`:

    { id, topic, event, q, options: [4 strings], answer: 0-3, why, unit, level, source: { file, heading } | null }

`topic` is one of the event's objective ids (`o-repro`), not one of the frontend's fixed `Topic` values. Event topics come from `GET /api/events/:slug` as `{ id, name, weight }`, so the Drills and Overview pages should read topics from there instead of `TOPICS`.

`Card`: `{ id, front, back, type, topic, unit, level }`. `type` is `fact`, `term`, `calc`, `abbreviation` or `wordpart`.

`Attempt` and `Profile` are the frontend's types, unchanged (`src/lib/progress.ts`, `src/lib/profile.ts`). The server stamps `at`.

## Routes

All under `/api`. Errors come back as `{ "error": "..." }` with 400, 404 or 405.

Content

| Method | Path | Returns |
|---|---|---|
| GET | `/health` | `{ ok, courses }` |
| GET | `/events` | `[{ slug, name, units, cards, questions, mocks }]` |
| GET | `/events/:slug` | `{ slug, name, topics, units, mocks, counts, openFlags }` |
| GET | `/events/:slug/units/:unit` | `{ id, title, level, topics, lesson }` (lesson is Markdown) |
| GET | `/events/:slug/questions?unit=&topic=&limit=&shuffle=1` | `Question[]` |
| GET | `/events/:slug/cards?unit=` | `Card[]` |
| GET | `/events/:slug/mocks/:mock` | `{ id, title, minutes, questions: Question[] }` |

Progress (`:uid` is the browser's id)

| Method | Path | Body | Returns |
|---|---|---|---|
| GET / PUT | `/users/:uid/profile` | `Profile` | `Profile` (GET is 404 until saved) |
| GET | `/users/:uid/attempts?event=` | | `Attempt[]`, oldest first |
| POST | `/users/:uid/attempts` | `Attempt` without `at` | the saved `Attempt` |
| POST | `/users/:uid/events/:slug/answers` | `[{ id, correct }]` | `{ missed }` |
| GET | `/users/:uid/events/:slug/missed` | | `Question[]` whose latest answer was wrong |
| GET | `/users/:uid/events/:slug/review` | | `Card[]` due now |
| POST | `/users/:uid/events/:slug/review` | `{ card, grade: "again" \| "good" \| "easy" }` | `{ box, due }` |
| GET | `/users/:uid/events/:slug/course` | | `{ finished, total, days, next }` |
| GET | `/users/:uid/events/:slug/days/:week/:day` | | the day, ready to do |
| POST | `/users/:uid/events/:slug/days/:week/:day/done` | | `{ week, day, done }` |

## Working through a course

Each course is a 12-week plan of 60 days. `GET .../course` lists every day with `done` and gives `next`, the first unfinished day, with everything needed to do it:

- `lesson`: `unit`, `lesson` (Markdown), `cards` (the day's new cards), `quiz` (`Question[]`).
- `review`: `cards` due for review. When nothing is due yet (the learner is ahead of the calendar), `early` is true and `cards` holds up to 30 learned cards, soonest due first.
- `weak-area-review`: `questions`, the missed list first, then questions from units already studied, up to 20. `missed` says how many came from the missed list.
- `mock-test`: `mock` (`{ id, title, minutes }`) and `questions`.

Marking a lesson day done puts its cards in Leitner box 0, due tomorrow. Grading a card moves it: `good` up one box, `easy` up two, `again` back to 0. Boxes wait 1, 2, 4, 8, 16 and 32 days. Post quiz and test answers to `.../answers` so the missed list and weak-area days stay current.

## Replacing the frontend's localStorage

| Frontend today | API |
|---|---|
| `saveProfile` / `loadProfile` (`hosa.profile.v1`) | `PUT` / `GET /users/:uid/profile` |
| `saveAttempt` / `loadAttempts` (`hosa.progress.v1`) | `POST` / `GET /users/:uid/attempts` |
| `hosa.missed` in Drills and the Ward room | `POST .../answers`, `GET .../missed` |
| `QUESTIONS` from `lib/mock/questions.ts` | `GET /events/:slug/questions` |
| `TERMS` in Cards and the Buzzer | `GET /events/:slug/cards` (different shape: front and back) |

Not served here: skill rating sheets (still `data/events/*.json` on the frontend branch) and the equipment list.
