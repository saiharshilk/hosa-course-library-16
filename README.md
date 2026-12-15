# Rounds: HOSA practice

A professional practice app for HOSA Health Science events: Round One written tests and Round Two skills, practised step by step against the rating sheet. The study app lives at /app; an optional 3D clinic tour (/world) lets you walk to a station to start the same activities. Design: .claude/design/pro-style.md.

An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals.

## Run it

    npm install
    npm run dev        # http://localhost:3100

For the real courses, also run the course API from the course-library branch (`backend/`, see its README):

    cd backend && npm start    # http://localhost:3200

Set `NEXT_PUBLIC_API_URL` if it runs elsewhere (default `http://localhost:3200/api`). Without it the app still works on the mock data below.
    npm run check      # no-clipping checks: corridor + all eight rooms (headless)

## Study app

/app (overview), /app/course, /app/skills, /app/test, /app/drills, /app/cards, /app/equipment, /app/guide, /app/progress.

## Clinic tour rooms

See `ROOMS.md`. Skills Lab, Exam Hall, Rounds Ward, Terminology Buzzer, Flashcard Nook, Supply Room, Resource Library, Trophy Room.

## Where the data comes from

- `data/events/*.json`: event facts and skill rating sheets (steps, points, time limits) extracted from each event's 2026-2027 guidelines in the course library. Verify against the official PDFs before relying on them.
- Life Support Skills, Nursing Assisting and Veterinary Science have no converted guideline yet, so they show as placeholders.
- `src/lib/hosa-config.ts`: events, levels, the 70% Round Two mark, score bands.

## What comes from the course API

- `/app/course`: the event's 12-week plan. Each day is a lesson (reading, new flashcards, a short quiz), a flashcard review, a weak-area review or a timed mock test. Finished days, card reviews and missed questions are saved by the API.
- The written test, topic drills (and the Ward room's bed) use the course question bank and the event's own test topics.
- Profile and scores are still kept in localStorage, and copied to the API under an anonymous id made in the browser (`hosa.uid.v1`). There are no accounts yet.
- Client: `src/lib/api.ts`.

## What is still mocked

- `src/lib/mock/questions.ts`: 90 placeholder practice questions (not official test items), used only when the API is down or has no course for the event.
- `src/lib/mock/terms.ts`: 120 medical terms for flashcards and the buzzer.
- `src/lib/mock/equipment.ts`: 45 equipment items for the supply room.
- Equipment lists per skill are partial (most guidelines keep them in an appendix that wasn't converted).
- The partner bean is a local stand-in, not synced.
- The missed-question list on the drills page is still per device; the API keeps its own copy for weak-area days.
