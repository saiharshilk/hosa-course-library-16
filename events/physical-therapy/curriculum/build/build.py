#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/physical-therapy/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "physical-therapy"
MD = "events/physical-therapy/sources/markdown/"
CODES = {
    "GL": MD + "ch01-01-physical-therapy-hosa-competitive-event-guidelines-2026-2027.md",
    "P01": MD + "ch01-profession-of-physical-therapy-definition-and-development.md",
    "P02": MD + "ch02-roles-and-characteristics-of-physical-therapists.md",
    "P03": MD + "ch03-physical-therapist-assistant.md",
    "P05": MD + "ch05-laws-regulations-and-policies.md",
    "P06": MD + "ch06-financing-and-reimbursing-health-care-in-physical-therapy.md",
    "P08": MD + "ch08-american-physical-therapy-association.md",
    "P09": MD + "ch09-physical-therapy-for-musculoskeletal-conditions.md",
    "P10": MD + "ch10-physical-therapy-for-neuromuscular-conditions.md",
    "P11": MD + "ch11-physical-therapy-in-cardiovascular-and-pulmonary-conditions.md",
    "P12": MD + "ch12-physical-therapy-for-integumentary-conditions.md",
    "P13": MD + "ch13-physical-therapy-for-pediatric-conditions.md",
    "P14": MD + "ch14-physical-therapy-for-the-older-adult.md",
    "F02": MD + "ch02-patient-care-approaches-to-infection-control.md",
    "F03": MD + "ch03-patient-care-assessment-of-vital-signs.md",
    "F04": MD + "ch04-patient-care-body-mechanics.md",
    "F06": MD + "ch06-patient-care-basic-exercise-passive-and-active-range-of-motion.md",
    "F08": MD + "ch08-patient-care-transfer-activities.md",
    "F09": MD + "ch09-patient-care-assistive-devices-patterns-and-activities.md",
    "F11": MD + "ch11-patient-care-basic-wound-care-and-specialized-interventions.md",
    "F12": MD + "ch12-patient-care-incidents-and-emergencies.md",
    "F13": MD + "ch13-patient-care-americans-with-disabilities-act-and-environmental-asses.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-prof", "Profession of PT", 14),
    ("o-legal", "Legal and Ethical Considerations", 10),
    ("o-msk", "PT for Musculoskeletal Conditions", 16),
    ("o-neuro", "PT for Neuromuscular Conditions", 16),
    ("o-cardio", "PT for Cardiopulmonary Conditions", 14),
    ("o-integ", "PT for Integumentary Conditions", 14),
    ("o-peds", "PT for Pediatrics and Older Adults", 16),
]
UNITS = [
    ("u1", "History, definition and scope of physical therapy", 1),
    ("u2", "Roles: PT, PTA, aide and the APTA", 1),
    ("u3", "Laws, ethics, documentation and reimbursement", 2),
    ("u4", "Infection control and body mechanics", 1),
    ("u5", "Musculoskeletal conditions and examination", 2),
    ("u6", "Exercise, range of motion, agents and manual therapy", 2),
    ("u7", "Neuromuscular conditions", 2),
    ("u8", "Transfers, gait and assistive devices", 2),
    ("u9", "Cardiopulmonary conditions and vital signs", 2),
    ("u10", "Integumentary conditions and wound healing", 2),
    ("u11", "Wound care, edema and specialized interventions", 3),
    ("u12", "Pediatric physical therapy", 2),
    ("u13", "Physical therapy for the older adult", 2),
    ("u14", "Safety and emergencies", 2),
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
                    "id": f"pt-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"pt-{uid}-q{qi:03d}"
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
        mocks.append({"id": f"pt-mock-{m+1}", "event_id": EVENT, "title": f"Physical therapy mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u4", "u14"):
        days_per_unit[u] = 2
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "pt-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "pt-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "pt-mock-3", "minutes": 60},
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
