# Blueprint: Biotechnology (HOSA Secondary, Round One written test)

## 1. Official test plan (HOSA 2026-27, `ch01-01...guidelines`, "Written Test Plan")
| Topic | Weight |
|---|---|
| Biotechnology industry practices and careers | 4% |
| Biotechnology in health | 4% |
| Governmental regulation of biotechnology | 4% |
| Basic laboratory skills (PPE; solutions, calculations, balance; pipetting) | 14% |
| Microbiology and cell culture | 12% |
| DNA structure and analysis | 14% |
| Bacterial transformation | 10% |
| PCR | 14% |
| Protein structure, function, analysis | 14% |
| Immunological applications | 10% |

## 2. Source coverage (keyword scan of all 49 markdown files)
- Well supported by OpenStax: DNA structure/sequencing (ch14, ch03.5), plasmids/restriction enzymes/RFLP/gel electrophoresis/genomics (ch17), protein structure (ch03.4, ch15.5), prokaryotes (ch22), antibodies (ch42.3), PCR (ch17.1 only; ch22/26 incidental).
- **Not in any source:** micropipets, PPE, aseptic technique, solution prep/dilutions/molarity-in-lab, balance use, Bradford assay (only in the sample scenario), ELISA procedure, ampicillin/GFP selection, FDA/USDA/EPA regulation, biotech careers/industry, cell culture technique (only 1 hit in ch22).
- The skills rating sheets in the guidelines give some lab facts (volumes, buffer, 100 V, p20/p200/p1000, tube labeling, cleanup order). Usable for lab-skills content, but they are skill steps, not explanations.

## 3. Proposed units (ordered; level 1 basic to 3 advanced)
Cards ≈ 4.5/weight point, questions ≈ 3/weight point (each unit ≥15 questions). 3 mocks need 150 distinct questions.
| # | Unit | Objectives | Feeds from | Lvl | Cards | Qs |
|---|---|---|---|---|---|---|
| 1 | Lab safety, PPE, balance and pipetting | Basic lab skills | Guidelines skills I-III sheets only; **thin** | 1 | 50 | 42 |
| 2 | Macromolecules and cell foundations | support: nucleic acids, proteins | ch03, ch04 (selected) | 1 | 30 | 15 |
| 3 | DNA structure and analysis | DNA structure/analysis | ch03.5, ch14.1-14.2, ch17.2-17.3, skill IV | 2 | 63 | 42 |
| 4 | Microbiology and cell culture | Micro/cell culture | ch22.1-22.2, ch10.5, ch22.4 | 2 | 54 | 36 |
| 5 | Plasmids and bacterial transformation | Transformation | ch17.1, ch22, skills VI-VII (efficiency calc) | 2 | 45 | 30 |
| 6 | PCR | PCR | ch17.1, ch14.3-14.4 (replication basis) | 2 | 63 | 42 |
| 7 | Protein structure, function and analysis | Protein | ch03.4, ch15.5, ch17.5, sample scenario (Bradford) | 3 | 63 | 42 |
| 8 | Immunological applications | Immunology | ch42.2-42.3 (antibodies in detection); ELISA from skill VIII only | 3 | 45 | 30 |
| 9 | Biotechnology in health, industry, careers, regulation | 12% combined | ch17.4, ch21.3, ch22.5; regulation **unsupported** | 2 | 37 | 31 |
Totals: ~450 cards, ~310 questions. Mocks: 3 x 50 drawn by weight (e.g. PCR = 7 Q each).

## 4. Schedule (parameters: weeks=12, days_per_week=5, minutes=30-45; day 5 = review)
Wk1 U1 | Wk2 U2 + U1 review | Wk3-4 U3 | Wk5 U4 | Wk6 U5 | Wk7-8 U6 | Wk9 U7 | Wk10 U8 + U9 start... (final: U9 in Wk 9-10), Wk11 mock test 1-2 + weak areas | Wk12 mock 3 + weak-area review.
(Exact day-level plan in plan.json after build.) Order puts basics early, PCR/protein/immunology later.

## 5. Gaps, risks, and decisions needed
1. **Repo is missing `schema/`, `validate.py`, and `curriculum_status.csv`** (I created the status file). Output formats are undefined, so I will not guess them. I need the schema files or you to confirm a format. Working only inside `curriculum/` means I should not add validate.py at the repo root.
2. **Official references are absent.** Roughly 40% of the test weight (lab skills, regulation/careers/industry, part of cell culture, ELISA) has no source text. Without a source for it, I will not write cards for it. Options: (a) add Bio-Rad book / Starr text / government pages to sources/ from another process, (b) accept thin units with only what the guidelines contain, plus review flags.
3. Test questions cite Bio-Rad/Starr page numbers; OpenStax wording and depth may differ (e.g. sample Q about insulin in *E. coli*; supported by ch17.1 only if the text says so).
4. Reading scope: OpenStax is 4.2 MB, 47 chapters, mostly irrelevant (plants, animals, ecology). I propose reading and noting only chapters 3, 4, 10.5, 14, 15, 17, 21.3, 22, 42 and the two HOSA files, not all 47. Step 2 notes (`notes/chNN.md`) have **not** been written yet; they come right after your approval.
5. OpenStax license in manifest says "copyrighted"; OpenStax is normally CC BY. Flag for CREDITS.md.
