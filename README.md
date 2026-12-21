# Rounds: HOSA practice

A professional practice app for HOSA Health Science events: Round One written tests and Round Two skills, practised step by step against the rating sheet. The study app lives at /app; an optional 3D clinic tour (/world) lets you walk to a station to start the same activities. Design: .claude/design/pro-style.md.

An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals.

## Run it

    npm install
    npm run dev        # http://localhost:3100

The real courses come from the course library branch (`backend/`, see its README), in one of two ways:

- **Static (the default, and what GitHub Pages uses):** export the courses into `public/courses/`, and progress stays in the browser.

      cd <library>/backend && npm run export -- .. <this folder>/public/courses

- **Server:** run the course API and point the app at it. Progress is saved by the API.

      cd <library>/backend && npm start
      NEXT_PUBLIC_API_URL=http://localhost:3200/api npm run dev

With neither, pages say the course couldn't be loaded. The app has no invented practice content.

## GitHub Pages

`.github/workflows/pages.yml` builds a static export (`STATIC_EXPORT=1`, served under `/<repo name>/`) on every push to `frontend` and publishes it. It exports the courses from the `LIBRARY_REF` branch first. One-time setup in the repository settings:

1. Settings > Pages > Build and deployment > Source: **GitHub Actions**. (Pages on a private repository needs a paid GitHub plan, and the published site is public.)
2. Settings > Environments > `github-pages` > Deployment branches: allow `frontend` if only the default branch is listed.

After the course library changes, run the workflow by hand (Actions > Deploy to GitHub Pages > Run workflow).
    npm run check      # no-clipping checks: corridor + all eight rooms (headless)

## Study app

/app (overview), /app/course, /app/skills, /app/test, /app/drills, /app/cards, /app/equipment, /app/guide, /app/progress.

## Clinic tour rooms

See `ROOMS.md`. Skills Lab, Exam Hall, Rounds Ward, Terminology Buzzer, Flashcard Nook, Supply Room, Resource Library, Trophy Room.

## Where the data comes from

- `data/events/*.json`: event facts and skill rating sheets (steps, points, time limits) extracted from each event's 2026-2027 guidelines in the course library. Verify against the official PDFs before relying on them.
- `data/course-events.json`: every finished course in the course library, written by `scripts/sync-course-events.mjs` from the exported courses. Each deploy regenerates it, so a course your course agent finishes on `main` appears on the next deploy with no code change. Courses without rating sheets are listed with no skills and an assumed 50-question, 60-minute test format.
- `src/lib/hosa-config.ts`: events, levels, the 70% Round Two mark, score bands.

## What comes from the course library

- `/app/course`: the event's 12-week plan. Each day is a lesson (reading, new flashcards, a short quiz), a flashcard review, a weak-area review or a timed mock test. Finished days, card reviews and missed questions are saved by the API, or in the browser in static mode.
- The written test, topic drills, the Exam Hall and the Ward room's bed use the course question bank and the event's own test topics.
- Flashcards and the Flashcard Nook use the course's cards. The Terminology Buzzer uses the course's term cards when it has at least 20, otherwise its questions.
- The landing page's sample question is a real Genetics course question.
- Equipment (the kit game, the equipment list and the Supply Room) uses only the equipment named on rating sheets.
- Profile and scores are kept in localStorage. In server mode they are also copied to the API under an anonymous id made in the browser (`hosa.uid.v1`). There are no accounts yet.
- Static mode keeps course progress (finished days, card boxes, answers) in localStorage (`hosa.course.v1`), so it lives on one device.
- Client: `src/lib/api.ts` (both modes), `src/lib/localCourse.ts` (static-mode progress).

## Known gaps

- Equipment lists per skill are partial (most guidelines keep them in an appendix that wasn't converted).
- The partner bean is a local stand-in, not synced.
- The missed-question list on the drills page is kept separately from the course's own missed list that weak-area days use.
