#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/respiratory-therapy/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "respiratory-therapy"
MD = "events/respiratory-therapy/sources/markdown/"
CODES = {
    "GL": MD + "ch01-01-respiratory-therapy-hosa-competitive-event-guidelines-2026-2027.md",
    "R01": MD + "ch01-respiratory-care-early-history-of-respiratory-care.md",
    "R02": MD + "ch02-respiratory-care-the-profession-of-respiratory-care.md",
    "R03": MD + "ch03-respiratory-care-quality-patient-safety-and-communication.md",
    "R04": MD + "ch04-respiratory-care-principles-of-infection-prevention-and-control.md",
    "R05": MD + "ch05-respiratory-care-ethical-and-legal-implications-of-practice.md",
    "R06": MD + "ch06-respiratory-care-physical-principles-of-respiratory-care.md",
    "R07": MD + "ch07-respiratory-care-e-medicine-in-respiratory-care.md",
    "R08": MD + "ch08-respiratory-care-fundamentals-of-respiratory-care-research.md",
    "R09": MD + "ch09-respiratory-care-the-respiratory-system.md",
    "R10": MD + "ch10-respiratory-care-the-cardiovascular-system.md",
    "R11": MD + "ch11-respiratory-care-ventilation.md",
    "R12": MD + "ch12-respiratory-care-gas-exchange-and-transport.md",
    "R13": MD + "ch13-respiratory-care-solutions-body-fluids-and-electrolytes.md",
    "R14": MD + "ch14-respiratory-care-acid-base-balance.md",
    "R15": MD + "ch15-respiratory-care-regulation-of-breathing.md",
    "R16": MD + "ch16-respiratory-care-bedside-assessment-of-the-patient.md",
    "R17": MD + "ch17-respiratory-care-interpreting-clinical-and-laboratory-data.md",
    "R18": MD + "ch18-respiratory-care-interpreting-the-electrocardiogram.md",
    "R19": MD + "ch19-respiratory-care-analysis-and-monitoring-of-gas-exchange.md",
    "R20": MD + "ch20-respiratory-care-pulmonary-function-testing.md",
    "R21": MD + "ch21-respiratory-care-review-of-thoracic-imaging.md",
    "R22": MD + "ch22-respiratory-care-flexible-bronchoscopy-and-the-respiratory-therapist.md",
    "R23": MD + "ch23-respiratory-care-nutrition-assessment.md",
    "R24": MD + "ch24-respiratory-care-pneumonia.md",
    "R25": MD + "ch25-respiratory-care-obstructive-lung-disease-chronic-obstructive-pulmonary-.md",
    "R26": MD + "ch26-respiratory-care-interstitial-lung-disease.md",
    "R27": MD + "ch27-respiratory-care-pleural-diseases.md",
    "R28": MD + "ch28-respiratory-care-pulmonary-vascular-disease.md",
    "R29": MD + "ch29-respiratory-care-acute-respiratory-distress-syndrome.md",
    "R30": MD + "ch30-respiratory-care-respiratory-management-of-trauma-obesity-near-drowning-.md",
    "R31": MD + "ch31-respiratory-care-acute-heart-failure.md",
    "R32": MD + "ch32-respiratory-care-lung-cancer.md",
    "R33": MD + "ch33-respiratory-care-neuromuscular-and-other-diseases-of-the-chest-wall.md",
    "R34": MD + "ch34-respiratory-care-disorders-of-sleep.md",
    "R35": MD + "ch35-respiratory-care-neonatal-and-pediatric-respiratory-disorders.md",
    "R36": MD + "ch36-respiratory-care-airway-pharmacology.md",
    "R37": MD + "ch37-respiratory-care-airway-management.md",
    "R38": MD + "ch38-respiratory-care-emergency-cardiovascular-life-support.md",
    "R39": MD + "ch39-respiratory-care-humidity-and-bland-aerosol-therapy.md",
    "R40": MD + "ch40-respiratory-care-aerosol-drug-therapy.md",
    "R41": MD + "ch41-respiratory-care-storage-and-delivery-of-medical-gases.md",
    "R42": MD + "ch42-respiratory-care-medical-gas-therapy.md",
    "R43": MD + "ch43-respiratory-care-lung-expansion-therapy.md",
    "R44": MD + "ch44-respiratory-care-airway-clearance-therapy.md",
    "R45": MD + "ch45-respiratory-care-respiratory-failure-and-the-need-for-ventilatory-suppor.md",
    "R46": MD + "ch46-respiratory-care-mechanical-ventilators.md",
    "R47": MD + "ch47-respiratory-care-physiology-of-ventilatory-support.md",
    "R48": MD + "ch48-respiratory-care-patient-ventilator-interactions.md",
    "R49": MD + "ch49-respiratory-care-initiating-and-adjusting-invasive-ventilatory-support.md",
    "R50": MD + "ch50-respiratory-care-noninvasive-ventilation.md",
    "R51": MD + "ch51-respiratory-care-extracorporeal-life-support.md",
    "R52": MD + "ch52-respiratory-care-monitoring-the-patient-in-the-intensive-care-unit.md",
    "R53": MD + "ch53-respiratory-care-discontinuing-ventilatory-support.md",
    "R54": MD + "ch54-respiratory-care-neonatal-and-pediatric-respiratory-care.md",
    "R55": MD + "ch55-respiratory-care-health-promotion-through-patient-education.md",
    "R56": MD + "ch56-respiratory-care-cardiopulmonary-rehabilitation.md",
    "R57": MD + "ch57-respiratory-care-respiratory-care-in-alternative-settings.md",
    "R58": MD + "ch58-respiratory-care-ethics-and-the-end-of-life.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-found", "Foundations of Respiratory Care", 20),
    ("o-ap", "Applied Anatomy and Physiology", 10),
    ("o-assess", "Assessment of Respiratory Disorders", 20),
    ("o-disease", "Cardiopulmonary Diseases", 20),
    ("o-thera", "Basic Therapeutics", 20),
    ("o-educ", "Patient Education and Long-Term Care", 10),
]
UNITS = [
    ("u1", "The profession, history, quality and communication", 1),
    ("u2", "Infection control, safety, ethics and legal issues", 1),
    ("u3", "Physical principles, gases and solutions", 1),
    ("u4", "Respiratory and cardiovascular anatomy and physiology", 2),
    ("u5", "Bedside assessment, vital signs and laboratory data", 1),
    ("u6", "Acid-base, blood gases, pulmonary function and imaging", 1),
    ("u7", "Obstructive, restrictive, pleural and pulmonary vascular diseases", 2),
    ("u8", "Pneumonia, ARDS, heart failure, neuromuscular, sleep and neonatal disorders", 1),
    ("u9", "Oxygen, medical gases, humidity and aerosol therapy", 2),
    ("u10", "Airway management, airway clearance and mechanical ventilation", 2),
    ("u11", "Patient education and cardiopulmonary rehabilitation", 1),
    ("u12", "Alternative settings and end-of-life care", 1),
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
                    "id": f"rt-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"rt-{uid}-q{qi:03d}"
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
         "authority": "HOSA Respiratory Therapy Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"rt-mock-{m+1}", "event_id": EVENT, "title": f"Respiratory Therapy mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u4", "u7", "u9", "u10"):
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "rt-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "rt-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "rt-mock-3", "minutes": 60},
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
