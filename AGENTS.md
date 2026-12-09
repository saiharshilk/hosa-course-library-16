# HOSA course source library

- Keep one lowercase-slug folder per event under `events/`.
- Keep original resources in `sources/raw/`, chapter Markdown in `sources/markdown/`, and chapter/page listings in each `INDEX.md`.
- Never delete or overwrite files in `sources/raw/`.
- Track resources and chapter files in root `manifest.csv` with statuses `downloaded`, `converted`, `needs-manual`, or `failed`. Log failures and continue.
- Run `python3 verify.py` after source changes.
- Commit after each major source-processing step.
- Curriculum, flashcards, and questions belong in a separate work phase.
