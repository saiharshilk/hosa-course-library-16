# HOSA course source library

Private working library for 33 HOSA events with at least one converted textbook or substantial manual. The event catalog is in `events.json`; the source and chapter inventory is in `manifest.csv`. Each event's `INDEX.md` lists its converted chapters and resources still needing manual work.

The repository includes 207 downloaded original files (about 3.62 GiB) in `events/<slug>/sources/raw/`. Git LFS stores these files; clone with Git LFS installed to retrieve the originals. Markdown chapters are regular Git files.

Some catalog links remain `needs-manual`. OCR-derived tables, diagrams, algorithms, and clinical details require comparison with the originals before course use. Source rights remain with their respective rights holders.

Run `python3 verify.py` to check the catalog and manifest.
