#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/dental-science/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "dental-science"
MD = "events/dental-science/sources/markdown/"
CODES = {
    "B01": MD + "ch01-basic-dental-instruments.md",
    "B02": MD + "ch02-enamel-cutting-instruments.md",
    "B03": MD + "ch03-local-anesthesia-and-nitrous-oxide-sedation.md",
    "B04": MD + "ch04-evacuation-devices-air-water-syringe-tip-and-dental-unit.md",
    "B05": MD + "ch05-dental-handpieces.md",
    "B06": MD + "ch06-burs-and-rotary-attachments-for-handpieces.md",
    "B07": MD + "ch07-dental-dam-instruments.md",
    "B08": MD + "ch08-amalgam-restorative-instruments.md",
    "B09": MD + "ch09-composite-restorative-instruments.md",
    "B10": MD + "ch10-fixed-prosthodontics-restorative-instruments.md",
    "B11": MD + "ch11-endodontic-instruments.md",
    "B12": MD + "ch12-hygiene-instruments.md",
    "B13": MD + "ch13-preventive-and-sealant-instruments-and-whitening-trays.md",
    "B14": MD + "ch14-orthodontic-instruments.md",
    "B15": MD + "ch15-universal-surgical-instruments.md",
    "B16": MD + "ch16-periodontal-instruments-and-periodontal-surgical-instruments.md",
    "B17": MD + "ch17-oral-surgery-extraction-instruments-and-dental-implants.md",
    "B18": MD + "ch18-sterilization-and-protective-equipment.md",
    "B19": MD + "ch19-dental-materials-equipment.md",
    "B20": MD + "ch20-dental-imaging-and-diagnostic-equipment.md",
    "B21": MD + "ch21-patient-assessment-and-emergency-equipment.md",
    "GL": MD + "ch01-01-dental-science-hosa-competitive-event-guidelines-2026-2027.md",
    "M01": MD + "ch01-history-of-dentistry.md",
    "M02": MD + "ch02-the-professional-dental-assistant.md",
    "M03": MD + "ch03-the-dental-healthcare-team.md",
    "M04": MD + "ch04-dental-ethics.md",
    "M05": MD + "ch05-dentistry-andthe-law.md",
    "M06": MD + "ch06-general-anatomy.md",
    "M07": MD + "ch07-general-physiology.md",
    "M08": MD + "ch08-oral-embryology-and-histology.md",
    "M09": MD + "ch09-head-and-neck-anatomy.md",
    "M10": MD + "ch10-landmarks-of-the-face-and-oral-cavity.md",
    "M11": MD + "ch11-overview-of-the-dentitions.md",
    "M12": MD + "ch12-tooth-morphology.md",
    "M13": MD + "ch13-dental-caries.md",
    "M14": MD + "ch14-periodontal-diseases.md",
    "M15": MD + "ch15-preventive-dentistry.md",
    "M16": MD + "ch16-nutrition.md",
    "M17": MD + "ch17-oral-pathology.md",
    "M18": MD + "ch18-microbiology.md",
    "M19": MD + "ch19-disease-transmission-and-infection-prevention.md",
    "M20": MD + "ch20-principles-and-techniques-of-disinfection.md",
    "M21": MD + "ch21-principles-and-techniques-of-instrument-processing-and-sterilization.md",
    "M22": MD + "ch22-regul.md",
    "M23": MD + "ch23-chemical-and-waste-management.md",
    "M24": MD + "ch24-dental-unit-waterlines.md",
    "M25": MD + "ch25-ergonomics.md",
    "M26": MD + "ch26-the-patient-record.md",
    "M27": MD + "ch27-vital-signs.md",
    "M28": MD + "ch28-oral-diagnosis-and-treatment-planning.md",
    "M29": MD + "ch29-the-special-needs-and-medically-compromised-patient.md",
    "M30": MD + "ch30-principles-of-pharmacology.md",
    "M31": MD + "ch31-assisting-ina-medical-emergency.md",
    "M32": MD + "ch32-the-dental-office.md",
    "M33": MD + "ch33-delivering-dental-care.md",
    "M34": MD + "ch34-dental-hand-instruments.md",
    "M35": MD + "ch35-dental-handpieces-and-accessories.md",
    "M36": MD + "ch36-moisture-control.md",
    "M37": MD + "ch37-anesthesia-and-pain-control.md",
    "M38": MD + "ch38-foundations-of-radiography-radiographic-equipment-and-radiation-safety.md",
    "M39": MD + "ch39-digital-imaging-dental-film-and-processing-radiographs.md",
    "M40": MD + "ch40-legal-issues-quality-assurance-and-infection-prevention.md",
    "M41": MD + "ch41-intraoral-imaging.md",
    "M42": MD + "ch42-extraoral-imaging.md",
    "M43": MD + "ch43-restorative-and-esthetic-dental-materials.md",
    "M44": MD + "ch44-dental-liners-bases-and-bonding-systems.md",
    "M45": MD + "ch45-dental-cements.md",
    "M46": MD + "ch46-impression-materials.md",
    "M47": MD + "ch47-laboratory-materials-and-procedures.md",
    "M48": MD + "ch48-restorative-and-esthetic-dental-materials.md",
    "M49": MD + "ch49-matrix-systems-for-restorative-dentistry.md",
    "M50": MD + "ch50-fixed-prosthodontics.md",
    "M51": MD + "ch51-provisional-coverage.md",
    "M52": MD + "ch52-removable-prosthodontics.md",
    "M53": MD + "ch53-dentallmplants.md",
    "M54": MD + "ch54-endodontics.md",
    "M55": MD + "ch55-periodontics.md",
    "M56": MD + "ch56-oral-and-maxillofacial-surgery.md",
    "M57": MD + "ch57-pediatric-dentistry.md",
    "M58": MD + "ch58-coronal-polishing.md",
    "M59": MD + "ch59-dental-sealants.md",
    "M60": MD + "ch60-orthodontics.md",
    "M61": MD + "ch61-communication-in-the-dental-office.md",
    "M62": MD + "ch62-business-operating-systems.md",
    "M63": MD + "ch63-financial-management-in-the-dental-office.md",
    "M64": MD + "ch64-marketing-your-skills.md",
}
SUPPORT = {"GL": "guidelines"}

OBJECTIVES = [
    ("o-team", "The Dental Team, Dental Specialties and History", 10),
    ("o-anat", "Dental Anatomy and Physiology", 10),
    ("o-path", "Dental Pathology", 10),
    ("o-morph", "Tooth Morphology", 10),
    ("o-inf", "Infection Control and Occupational Health and Safety", 10),
    ("o-chair", "Chairside Assisting and Instruments (including Restorative and Laboratory Materials)", 30),
    ("o-rad", "Radiology", 10),
    ("o-emerg", "Medical Emergencies in the Dental Office", 10),
]
UNITS = [
    ("u1", "The dental team, specialties, history, ethics and law", 1),
    ("u2", "Anatomy, physiology and landmarks of the face and oral cavity", 1),
    ("u3", "Tooth morphology and the dentitions", 1),
    ("u4", "Dental pathology, prevention, nutrition and patient assessment", 1),
    ("u5", "Infection control and safety", 1),
    ("u6", "Chairside assisting: the dental office, instruments and handpieces", 1),
    ("u7", "Restorative and laboratory materials", 1),
    ("u8", "Prosthodontics, implants, polishing and sealants", 1),
    ("u9", "Radiology", 1),
    ("u10", "Medical emergencies in the dental office", 1),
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
                    "id": f"ds-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"ds-{uid}-q{qi:03d}"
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
         "authority": "HOSA Dental Science Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"ds-mock-{m+1}", "event_id": EVENT, "title": f"Dental Science mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u1","u2","u3","u4","u5","u6","u7","u8","u9","u10"):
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "ds-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "ds-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "ds-mock-3", "minutes": 60},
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
