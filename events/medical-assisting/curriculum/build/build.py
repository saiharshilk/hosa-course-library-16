#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/medical-assisting/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "medical-assisting"
MD = "events/medical-assisting/sources/markdown/"
CODES = {
    "GL": MD + "ch01-01-medical-assisting-hosa-competitive-event-guidelines-2026-2027.md",
    "M01": MD + "ch01-01-medical-assisting-hosa-competitive-event-guidelines-2026-2027.md",
    "M02": MD + "ch02-health-care-systems.md",
    "M03": MD + "ch03-careers-in-health-care.md",
    "M04": MD + "ch04-personal-and-professional-qualities-of-a-health-care-worker.md",
    "M05": MD + "ch05-legal-and-ethical-responsibilities.md",
    "M06": MD + "ch06-medical-terminology.md",
    "M07": MD + "ch07-anatomy-and-physiology.md",
    "M08": MD + "ch08-human-growth-and-development.md",
    "M09": MD + "ch09-cultural-diversity.md",
    "M10": MD + "ch10-geriatric-care.md",
    "M11": MD + "ch11-nutrition-and-diets.md",
    "M12": MD + "ch12-computers-and-technology-in-health-care.md",
    "M13": MD + "ch13-medical-math.md",
    "M14": MD + "ch14-promotion-of-safety.md",
    "M15": MD + "ch15-infection-control.md",
    "M16": MD + "ch16-vital-signs.md",
    "M17": MD + "ch17-first-aid.md",
    "M18": MD + "ch18-preparing-for-the-world-of-work.md",
    "M19": MD + "ch19-dental-assistant-skills.md",
    "M20": MD + "ch20-laboratory-assistant-skills.md",
    "M21": MD + "ch21-medical-assistant-skills.md",
    "M22": MD + "ch22-nurse-assistant-skills.md",
    "M23": MD + "ch23-physical-therapy-skills.md",
    "M24": MD + "ch24-business-and-accounting-skills.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-prof", "Professionalism", 4),
    ("o-comm", "Communication Skills", 6),
    ("o-ap", "Anatomy & Physiology and Medical Terminology", 10),
    ("o-legal", "Legal and Ethical Issues", 10),
    ("o-office", "Office Procedures", 10),
    ("o-ins", "Health Insurance and Coding", 10),
    ("o-inf", "Infection Control", 10),
    ("o-spec", "Collecting and Processing Specimens", 10),
    ("o-diag", "Diagnostic Testing", 10),
    ("o-clin", "Clinical Procedures and Equipment", 10),
    ("o-phys", "Physical Examinations", 10),
]
UNITS = [
    ("u1", "Professionalism, teamwork and the health care system", 1),
    ("u2", "Communication skills", 1),
    ("u3", "Medical terminology and abbreviations", 1),
    ("u4", "Anatomy and physiology of the body systems", 2),
    ("u5", "Legal and ethical issues", 1),
    ("u6", "Office procedures: records, telephone, scheduling, computers", 1),
    ("u7", "Health insurance, billing and coding", 1),
    ("u8", "Infection control and safety", 2),
    ("u9", "Collecting and processing specimens", 2),
    ("u10", "Diagnostic testing: urinalysis, blood tests and ECG", 1),
    ("u11", "Clinical procedures and equipment: vital signs, math and first aid", 2),
    ("u12", "Physical examinations and patient preparation", 1),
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
                    "id": f"ma-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"ma-{uid}-q{qi:03d}"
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
         "authority": "HOSA Medical Assisting Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"ma-mock-{m+1}", "event_id": EVENT, "title": f"Medical Assisting mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u4", "u8", "u9", "u11"):
        days_per_unit[u] = 4
    flat = [u for u, _, _ in UNITS for _ in range(days_per_unit[u])]
    assert len(flat) == 40, len(flat)
    by_unit_c = {u: [c["id"] for c in cards if c["unit_id"] == u] for u, _, _ in UNITS}
    by_unit_q = {u: [q["id"] for q in qs if q["unit_id"] == u] for u, _, _ in UNITS}
    seen = {}
    weeks_out = []
    for w in range(1, WEEKS + 1):
        days = []
        if w <= 10:
            for d, u in enumerate(flat[(w - 1) * 4:w * 4], 1):
                k = seen.get(u, 0); seen[u] = k + 1; n = days_per_unit[u]
                cs, qq = by_unit_c[u], by_unit_q[u]
                days.append({"day": d, "kind": "lesson", "unit_id": u, "lesson": f"lessons/{u}.md",
                             "new_card_ids": cs[k * len(cs) // n:(k + 1) * len(cs) // n],
                             "quiz_question_ids": qq[k * len(qq) // n:(k + 1) * len(qq) // n], "minutes": 35})
            days.append({"day": 5, "kind": "review", "unit_id": None, "lesson": None, "new_card_ids": [],
                         "quiz_question_ids": [], "minutes": 30,
                         "note": "Review day: the app schedules spaced-repetition reviews of this week's cards."})
        elif w == 11:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "ma-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "ma-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "ma-mock-3", "minutes": 60},
                    {"day": 4, "kind": "weak-area-review", "minutes": 40}, {"day": 5, "kind": "weak-area-review", "minutes": 30}]
        weeks_out.append({"week": w, "days": days})
    dump("plan.json", {"event_id": EVENT,
         "parameters": {"weeks": WEEKS, "days_per_week": 5, "minutes_per_day": "30-45",
                        "review_day": 5, "final_weeks_mocks_and_review": 2},
         "weeks": weeks_out,
         "note": "Weeks 11-12 introduce no new cards. Spaced-repetition reviews are calculated by the app."})
    print(f"cards={len(cards)} questions={len(qs)} mocks={len(mocks)} quota={quota}")


if __name__ == "__main__":
    main()
