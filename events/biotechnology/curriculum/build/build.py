#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/biotechnology/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "biotechnology"
MD = "events/biotechnology/sources/markdown/"
CODES = {
    "GL": MD + "ch01-01-biotechnology-hosa-competitive-event-guidelines-2026-2027.md",
    "SC": MD + "ch01-09-videos-skills-6.md",
    "c03": MD + "ch03-chapter-3-biological-macromolecules.md",
    "c10": MD + "ch10-chapter-10-cell-reproduction.md",
    "c14": MD + "ch14-chapter-14-dna-structure-and-function.md",
    "c15": MD + "ch15-chapter-15-genes-and-proteins.md",
    "c17": MD + "ch17-chapter-17-biotechnology-and-genomics.md",
    "c21": MD + "ch21-chapter-21-viruses.md",
    "c22": MD + "ch22-chapter-22-prokaryotes-bacteria-and-archaea.md",
    "c42": MD + "ch42-chapter-42-the-immune-system.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-careers", "Biotechnology industry practices and careers", 4),
    ("o-health", "Biotechnology in health", 4),
    ("o-regulation", "Governmental regulation of biotechnology", 4),
    ("o-lab", "Basic laboratory skills (PPE, solutions, pipetting)", 14),
    ("o-micro", "Microbiology and cell culture", 12),
    ("o-dna", "DNA structure and analysis", 14),
    ("o-transform", "Bacterial transformation", 10),
    ("o-pcr", "Polymerase chain reaction (PCR)", 14),
    ("o-protein", "Protein structure, function, and analysis", 14),
    ("o-immuno", "Immunological applications", 10),
]
UNITS = [
    ("u1", "Lab safety, PPE, solutions, balance and pipetting", 1),
    ("u2", "Macromolecules: nucleic acids and proteins", 1),
    ("u3", "DNA structure and analysis", 2),
    ("u4", "Microbiology and cell culture", 2),
    ("u5", "Plasmids and bacterial transformation", 2),
    ("u6", "Polymerase chain reaction (PCR)", 2),
    ("u7", "Protein structure, function and analysis", 3),
    ("u8", "Immunological applications", 3),
    ("u9", "Biotechnology in health, industry, careers and regulation", 2),
]
# week plan: unit -> list of week numbers (day 1-4 lessons/cards/quizzes, day 5 review)
WEEKS = 12


FIXES = json.load(open(os.path.join(HERE, "fixes.json"), encoding="utf-8"))


def src(code, heading):
    return {"file": CODES[code], "heading": heading}


def parse():
    cards, qs = [], []
    for uid, title, lvl in UNITS:
        path = os.path.join(HERE, uid + ".txt")
        ci = qi = 0
        for ln, line in enumerate(open(path, encoding="utf-8"), 1):
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"):
                continue
            p = line.split("|")
            if p[0] == "C":
                assert len(p) == 8, (uid, ln, len(p))
                _, level, typ, obj, front, back, code, head = p
                ci += 1
                cards.append({
                    "id": f"bt-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"bt-{uid}-q{qi:03d}"
                choices = [ok.strip(), w1.strip(), w2.strip(), w3.strip()]
                fx = FIXES.get(qid)
                if fx:
                    choices = fx["choices"]
                    stem = fx.get("stem", stem)
                    expl = fx.get("explanation", expl)
                rnd = random.Random(qid)
                pos = len(qs) % 4  # rotate the correct position so all four are used evenly
                others = choices[1:]
                rnd.shuffle(others)
                shuffled = others[:pos] + [choices[0]] + others[pos:]
                order_correct = pos
                qs.append({
                    "id": qid, "event_id": EVENT, "unit_id": uid, "level": int(level),
                    "stem": stem.strip(), "choices": shuffled,
                    "correct_index": order_correct, "explanation": expl.strip(),
                    "source": src(code, head.strip()), "objective_id": obj,
                    "support": SUPPORT.get(code, "source")})
            else:
                raise ValueError(f"{uid}:{ln} bad line type {p[0]}")
    return cards, qs


def dump(name, obj):
    with open(os.path.join(CUR, name), "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=1, ensure_ascii=False)
        f.write("\n")


def main():
    cards, qs = parse()
    dump("flashcards.json", cards)
    dump("questions.json", qs)
    dump("objectives.json", {"event_id": EVENT, "derived": False,
         "authority": "HOSA Biotechnology Guidelines 2026-2027, Written Test Plan",
         "objectives": [{"id": i, "title": t, "weight_percent": w} for i, t, w in OBJECTIVES]})
    unit_files = {u: f"lessons/{u}.md" for u, _, _ in UNITS}
    dump("units.json", [{"id": u, "title": t, "level": l, "lesson": unit_files[u],
         "objective_ids": sorted({c["objective_id"] for c in cards if c["unit_id"] == u})}
         for u, t, l in UNITS])

    # ---- mock tests: 3 x 50, quotas by weight (largest-remainder), no reuse ----
    weights = {i: w for i, _, w in OBJECTIVES}
    raw = {i: w * 50 / 100 for i, w in weights.items()}
    quota = {i: int(v) for i, v in raw.items()}
    rem = 50 - sum(quota.values())
    for i in sorted(raw, key=lambda k: raw[k] - quota[k], reverse=True)[:rem]:
        quota[i] += 1
    pool = {i: [q["id"] for q in qs if q["objective_id"] == i] for i in weights}
    rnd = random.Random(2026)
    for i in pool:
        rnd.shuffle(pool[i])
    mocks = []
    for m in range(3):
        ids = []
        for i in weights:
            take, pool[i] = pool[i][:quota[i]], pool[i][quota[i]:]
            ids += take
        rnd.shuffle(ids)
        mocks.append({"id": f"bt-mock-{m+1}", "event_id": EVENT, "title": f"Biotechnology mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    sched = {  # unit -> weeks (lessons spread over the weeks listed, days 1-4)
        "u1": [1], "u2": [2], "u3": [3, 4], "u4": [5], "u5": [6], "u6": [7, 8],
        "u7": [9], "u8": [10], "u9": [10]}
    # Week 10 holds u8 (days 1-2) and u9 (days 3-4)
    by_unit_c = {u: [c["id"] for c in cards if c["unit_id"] == u] for u, _, _ in UNITS}
    by_unit_q = {u: [q["id"] for q in qs if q["unit_id"] == u] for u, _, _ in UNITS}
    mock_q = {q for m in mocks for q in m["question_ids"]}
    slots = []  # (week, day, unit)
    for u, ws in sched.items():
        pass
    day_slots = {}
    for w in range(1, WEEKS + 1):
        day_slots[w] = []
    # assign 4 content days per week
    for u in ["u1"]:
        day_slots[1] = [u] * 4
    day_slots[2] = ["u2"] * 4
    day_slots[3] = ["u3"] * 4
    day_slots[4] = ["u3"] * 4
    day_slots[5] = ["u4"] * 4
    day_slots[6] = ["u5"] * 4
    day_slots[7] = ["u6"] * 4
    day_slots[8] = ["u6"] * 4
    day_slots[9] = ["u7"] * 4
    day_slots[10] = ["u8", "u8", "u9", "u9"]
    # weeks 11-12: mock tests and weak-area review (no new cards)
    # per unit, split its cards/questions evenly across its content days
    cursor = {}
    count_days = {}
    for w, ds in day_slots.items():
        for u in ds:
            count_days[u] = count_days.get(u, 0) + 1
    seen = {}
    weeks_out = []
    for w in range(1, WEEKS + 1):
        days = []
        if w <= 10:
            for d, u in enumerate(day_slots[w], 1):
                k = seen.get(u, 0)
                seen[u] = k + 1
                n = count_days[u]
                cs, qq = by_unit_c[u], by_unit_q[u]
                dc = cs[k * len(cs) // n:(k + 1) * len(cs) // n]
                dq = qq[k * len(qq) // n:(k + 1) * len(qq) // n]
                # questions used in mock tests are still practiced in daily quizzes; keep all
                days.append({"day": d, "kind": "lesson", "unit_id": u,
                             "lesson": f"lessons/{u}.md" if k == 0 or u in ("u3", "u6") else f"lessons/{u}.md",
                             "new_card_ids": dc, "quiz_question_ids": dq, "minutes": 35})
            days.append({"day": 5, "kind": "review", "unit_id": None, "lesson": None,
                         "new_card_ids": [], "quiz_question_ids": [],
                         "note": "Review day: the app schedules spaced-repetition reviews of this week's cards.",
                         "minutes": 30})
        elif w == 11:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40, "new_card_ids": [], "quiz_question_ids": []},
                    {"day": 2, "kind": "mock-test", "mock_id": "bt-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40, "new_card_ids": [], "quiz_question_ids": []},
                    {"day": 4, "kind": "mock-test", "mock_id": "bt-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40, "new_card_ids": [], "quiz_question_ids": []}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40, "new_card_ids": [], "quiz_question_ids": []},
                    {"day": 2, "kind": "weak-area-review", "minutes": 40, "new_card_ids": [], "quiz_question_ids": []},
                    {"day": 3, "kind": "mock-test", "mock_id": "bt-mock-3", "minutes": 60},
                    {"day": 4, "kind": "weak-area-review", "minutes": 40, "new_card_ids": [], "quiz_question_ids": []},
                    {"day": 5, "kind": "weak-area-review", "minutes": 30, "new_card_ids": [], "quiz_question_ids": []}]
        weeks_out.append({"week": w, "days": days})
    dump("plan.json", {"event_id": EVENT,
         "parameters": {"weeks": WEEKS, "days_per_week": 5, "minutes_per_day": "30-45",
                        "review_day": 5, "final_weeks_mocks_and_review": 2},
         "weeks": weeks_out,
         "note": "Weeks 11-12 introduce no new cards. Spaced-repetition reviews are calculated by the app."})
    print(f"cards={len(cards)} questions={len(qs)} mocks={len(mocks)} quota={quota}")


if __name__ == "__main__":
    main()
