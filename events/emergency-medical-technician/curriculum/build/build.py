#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/emergency-medical-technician/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "emergency-medical-technician"
MD = "events/emergency-medical-technician/sources/markdown/"
CODES = {
    "GL": MD + "ch01-01-emergency-medical-technician-hosa-competitive-event-guidelines-2026.md",
    "T01": MD + "ch01-emt-textbook-ems-systems.md",
    "T02": MD + "ch02-emt-textbook-workforce-safety-and-wellness.md",
    "T03": MD + "ch03-emt-textbook-medical-legal-and-ethical-issues.md",
    "T04": MD + "ch04-emt-textbook-communications-and-documentation.md",
    "T05": MD + "ch05-emt-textbook-medical-terminology.md",
    "T06": MD + "ch06-emt-textbook-the-human-body.md",
    "T07": MD + "ch07-emt-textbook-life-span-development.md",
    "T08": MD + "ch08-emt-textbook-lifting-and-moving-patients.md",
    "T09": MD + "ch09-emt-textbook-the-team-approach-to-health-care.md",
    "T10": MD + "ch10-emt-textbook-patient-assessment.md",
    "T11": MD + "ch11-emt-textbook-airway-management.md",
    "T12": MD + "ch12-emt-textbook-principles-of-pharmacology.md",
    "T13": MD + "ch13-emt-textbook-shock.md",
    "T14": MD + "ch14-emt-textbook-bls-resuscitation.md",
    "T15": MD + "ch15-emt-textbook-medical-overview.md",
    "T16": MD + "ch16-emt-textbook-respiratory-emergencies.md",
    "T17": MD + "ch17-emt-textbook-cardiovascular-emergencies.md",
    "T18": MD + "ch18-emt-textbook-neurologic-emergencies.md",
    "T19": MD + "ch19-emt-textbook-gastrointestinal-and-urologic-emergencies.md",
    "T20": MD + "ch20-emt-textbook-endocrine-and-hematologic-emergencies.md",
    "T21": MD + "ch21-emt-textbook-allergy-and-anaphylaxis.md",
    "T22": MD + "ch22-emt-textbook-toxicology.md",
    "T23": MD + "ch23-emt-textbook-behavioral-health-emergencies.md",
    "T24": MD + "ch24-emt-textbook-gynecologic-emergencies.md",
    "T25": MD + "ch25-emt-textbook-trauma-overview.md",
    "T26": MD + "ch26-emt-textbook-bleeding.md",
    "T27": MD + "ch27-emt-textbook-soft-tissue-injuries.md",
    "T28": MD + "ch28-emt-textbook-face-and-neck-injuries.md",
    "T29": MD + "ch29-emt-textbook-head-and-spine-injuries.md",
    "T30": MD + "ch30-emt-textbook-chest-injuries.md",
    "T31": MD + "ch31-emt-textbook-abdominal-and-genitourinary-injuries.md",
    "T32": MD + "ch32-emt-textbook-orthopaedic-injuries.md",
    "T33": MD + "ch33-emt-textbook-environmental-emergencies.md",
    "T34": MD + "ch34-emt-textbook-obstetrics-and-neonatal-care.md",
    "T35": MD + "ch35-emt-textbook-pediatric-emergencies.md",
    "T36": MD + "ch36-emt-textbook-geriatric-emergencies.md",
    "T37": MD + "ch37-emt-textbook-patients-with-special-challenges.md",
    "T38": MD + "ch38-emt-textbook-transport-operations.md",
    "T39": MD + "ch39-emt-textbook-vehicle-extrication-and-special-rescue.md",
    "T40": MD + "ch40-emt-textbook-incident-management.md",
    "T41": MD + "ch41-emt-textbook-terrorism-response-and-disaster-management.md",
    "B47": MD + "ch47-part-3-bls-for-adults.md",
    "B48": MD + "ch48-part-4-automated-external-defibrillator-for-adults-and-children-8-years-of-age-and-ol.md",
    "B50": MD + "ch50-part-6-bls-for-infants-and-children.md",
    "B51": MD + "ch51-part-7-automated-external-defibrillator-for-infants-and-children-younger-than-8-years.md",
    "B52": MD + "ch52-part-8-alternate-ventilation-techniques.md",
    "B53": MD + "ch53-part-9-opioid-associated-life-threatening-emergencies.md",
    "B54": MD + "ch54-part-10-other-life-threatening-emergencies.md",
    "B55": MD + "ch55-part-11-choking-relief-for-adults-children-and-infants.md",
    "B46": MD + "ch46-part-2-the-chain-of-survival.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-assess", "Patient Assessment", 20),
    ("o-bls", "Basic Life Support", 20),
    ("o-trauma", "Trauma", 16),
    ("o-med", "Medical Emergencies", 14),
    ("o-peds", "Pediatrics and Childbirth", 16),
    ("o-env", "Environmental Emergencies", 10),
    ("o-spec", "Special Situations", 4),
]
UNITS = [
    ("u1", "EMS systems, workforce safety, legal and ethical issues", 1),
    ("u2", "Anatomy, communication, lifting and moving patients", 1),
    ("u3", "Scene size-up, primary and secondary assessment", 2),
    ("u4", "Airway management and oxygen therapy", 1),
    ("u5", "BLS resuscitation and AED", 2),
    ("u6", "Bleeding, shock, soft tissue injuries and burns", 1),
    ("u7", "Head, spine, chest, abdominal and orthopedic trauma", 2),
    ("u8", "Respiratory and cardiovascular emergencies", 1),
    ("u9", "Neurologic, endocrine, allergic, toxicologic and behavioral emergencies", 1),
    ("u10", "Pediatric emergencies, childbirth and neonatal care", 2),
    ("u11", "Environmental emergencies", 1),
    ("u12", "Special situations: geriatrics, special challenges, transport and MCI", 1),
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
                    "id": f"em-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"em-{uid}-q{qi:03d}"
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
         "authority": "HOSA Emergency Medical Technician Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"em-mock-{m+1}", "event_id": EVENT, "title": f"Emergency Medical Technician mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u3", "u5", "u7", "u10"):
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "em-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "em-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "em-mock-3", "minutes": 60},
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
