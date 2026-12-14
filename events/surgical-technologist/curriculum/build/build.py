#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/surgical-technologist/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "surgical-technologist"
MD = "events/surgical-technologist/sources/markdown/"
CODES = {
    "GL": MD + "ch01-01-surgical-technologist-hosa-competitive-event-guidelines-2026-2027.md",
    "P01": MD + "ch01-surgical-technology-orientation-to-surgical-technology.md",
    "P02": MD + "ch02-surgical-technology-legal-concepts-risk-management-and-ethical-is.md",
    "P03": MD + "ch03-surgical-technology-the-surgical-patient.md",
    "P05": MD + "ch05-surgical-technology-physical-environment-and-safety-standards.md",
    "P06": MD + "ch06-surgical-technology-biomedical-science.md",
    "P07": MD + "ch07-surgical-technology-preventing-perioperative-disease-transmission.md",
    "P08": MD + "ch08-surgical-technology-hemostasis-emergency-situations-and-all-hazar.md",
    "P09": MD + "ch09-surgical-technology-surgical-pharmacology-and-anesthesia.md",
    "P10": MD + "ch10-surgical-technology-instrumentation-equipment-and-supplies.md",
    "P11": MD + "ch11-surgical-technology-wound-healing-sutures-needles-and-stapling-de.md",
    "P12": MD + "ch12-surgical-technology-surgical-case-management.md",
    "P14": MD + "ch14-surgical-technology-general-surgery.md",
    "P15": MD + "ch15-surgical-technology-obstetric-and-gynecologic-surgery.md",
    "P16": MD + "ch16-surgical-technology-ophthalmic-surgery.md",
    "P17": MD + "ch17-surgical-technology-otorhinolaryngologic-surgery.md",
    "P18": MD + "ch18-surgical-technology-oral-and-maxillofacial-surgery.md",
    "P19": MD + "ch19-surgical-technology-plastic-and-reconstructive-surgery.md",
    "P20": MD + "ch20-surgical-technology-genitourinary-surgery.md",
    "P21": MD + "ch21-surgical-technology-orthopedic-surgery.md",
    "P22": MD + "ch22-surgical-technology-cardiothoracic-surgery.md",
    "P23": MD + "ch23-surgical-technology-peripheral-vascular-surgery.md",
    "P24": MD + "ch24-surgical-technology-neurosurgery.md",
    "I01": MD + "ch01-surgical-instrumentation-introduction-to-surgical-instruments.md",
    "I02": MD + "ch02-surgical-instrumentation-basic-instruments.md",
    "I03": MD + "ch03-surgical-instrumentation-general-instruments.md",
    "I04": MD + "ch04-surgical-instrumentation-laparoscopic-instruments.md",
    "I05": MD + "ch05-surgical-instrumentation-robotic-instruments.md",
    "I15": MD + "ch15-surgical-instrumentation-surgical-setups.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-prof", "Profession of CST", 10),
    ("o-env", "Physical Environment and Safety Standards", 10),
    ("o-asep", "Surgical Asepsis and Sterility", 20),
    ("o-inst", "Instrumentation, Equipment, and Supplies", 30),
    ("o-hemo", "Hemostasis, Wound Healing, and Wound Closure", 10),
    ("o-anat", "Surgical Anatomy and Physiology", 20),
]
UNITS = [
    ("u1", "The surgical team, roles and professionalism", 1),
    ("u2", "Legal concepts, consent, ethics and the surgical patient", 1),
    ("u3", "The OR environment, safety, electrosurgery and lasers", 2),
    ("u4", "Microbiology, infection control and decontamination", 1),
    ("u5", "Sterilization, packaging and monitoring", 2),
    ("u6", "Sterile technique, scrub, gown, glove, prep and drape", 2),
    ("u7", "Surgical instruments: families, names and care", 2),
    ("u8", "Equipment, supplies, counts and case setup", 2),
    ("u9", "Hemostasis, blood products and emergencies", 2),
    ("u10", "Wound healing, sutures, needles, staplers and closure", 2),
    ("u11", "Surgical anatomy A: circulatory, respiratory, abdominal, urogenital", 2),
    ("u12", "Surgical anatomy B: musculoskeletal, nervous, sensory, reproductive", 2),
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
                    "id": f"st-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"st-{uid}-q{qi:03d}"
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
         "authority": "HOSA Surgical Technologist Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"st-mock-{m+1}", "event_id": EVENT, "title": f"Surgical Technologist mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u7", "u8", "u10", "u11"):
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "st-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "st-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "st-mock-3", "minutes": 60},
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
