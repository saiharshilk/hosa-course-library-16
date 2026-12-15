#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/physician-assistant-medical-case-challenge/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "physician-assistant-medical-case-challenge"
MD = "events/physician-assistant-medical-case-challenge/sources/markdown/"
CODES = {
    "C01": MD + "ch01-cmdt-disease-prevention-health-promotion.md",
    "C02": MD + "ch02-cmdt-common-symptoms.md",
    "C03": MD + "ch03-cmdt-preoperative-evaluation-perioperative-management.md",
    "C04": MD + "ch04-cmdt-geriatric-disorders.md",
    "C05": MD + "ch05-cmdt-palliative-care-pain-management.md",
    "C06": MD + "ch06-cmdt-dermatologic-disorders.md",
    "C07": MD + "ch07-cmdt-disorders-of-the-eyes-lids.md",
    "C08": MD + "ch08-cmdt-otolaryngology-disorders.md",
    "C09": MD + "ch09-cmdt-pulmonary-disorders.md",
    "C10": MD + "ch10-cmdt-coronary-artery-disease-valvular-disease-other-key-topics-.md",
    "C11": MD + "ch11-cmdt-heart-failure-cardiomyopathy.md",
    "C12": MD + "ch12-cmdt-disorders-of-cardiac-rhythm.md",
    "C13": MD + "ch13-cmdt-systemic-hypertension.md",
    "C14": MD + "ch14-cmdt-blood-vessel-lymphatic-disorders.md",
    "C15": MD + "ch15-cmdt-blood-disorders.md",
    "C16": MD + "ch16-cmdt-disorders-of-hemostasis-thrombosis-antithrombotic-therapy.md",
    "C17": MD + "ch17-cmdt-gastrointestinal-disorders.md",
    "C18": MD + "ch18-cmdt-liver-biliary-tract-pancreas-disorders.md",
    "C19": MD + "ch19-cmdt-breast-disorders.md",
    "C20": MD + "ch20-cmdt-women-s-health-issues.md",
    "C21": MD + "ch21-cmdt-gynecologic-disorders.md",
    "C22": MD + "ch22-cmdt-obstetrics-obstetric-disorders.md",
    "C23": MD + "ch23-cmdt-rheumatologic-immunologic-allergic-disorders.md",
    "C24": MD + "ch24-cmdt-electrolyte-acid-base-disorders.md",
    "C25": MD + "ch25-cmdt-kidney-disease.md",
    "C26": MD + "ch26-cmdt-urologic-disorders.md",
    "C27": MD + "ch27-cmdt-nervous-system-disorders.md",
    "C28": MD + "ch28-cmdt-psychiatric-disorders.md",
    "C29": MD + "ch29-cmdt-disorders-of-the-pituitary-thyroid-adrenal-glands.md",
    "C30": MD + "ch30-cmdt-disorders-of-parathyroid-glands-bone-metabolism.md",
    "C31": MD + "ch31-cmdt-male-hypogonadism-gynecomastia-hirsutism-virilization.md",
    "C32": MD + "ch32-cmdt-diabetes-mellitus-hypoglycemia.md",
    "C33": MD + "ch33-cmdt-lipid-disorders.md",
    "C34": MD + "ch34-cmdt-nutrition-nutritional-disorders-obesity.md",
    "C35": MD + "ch35-cmdt-common-problems-in-infectious-diseases-antimicrobial-thera.md",
    "C36": MD + "ch36-cmdt-hiv-infection-aids.md",
    "C37": MD + "ch37-cmdt-viral-rickettsial-infections.md",
    "C38": MD + "ch38-cmdt-bacterial-chlamydial-infections.md",
    "C39": MD + "ch39-cmdt-spirochetal-infections.md",
    "C40": MD + "ch40-cmdt-protozoal-helminthic-infections.md",
    "C41": MD + "ch41-cmdt-mycotic-infections.md",
    "C42": MD + "ch42-cmdt-disorders-related-to-environmental-emergencies.md",
    "C43": MD + "ch43-cmdt-poisoning.md",
    "C44": MD + "ch44-cmdt-cancer.md",
    "C45": MD + "ch45-cmdt-genetic-genomic-disorders.md",
    "C46": MD + "ch46-cmdt-orthopedic-disorders-sports-medicine.md",
    "C47": MD + "ch47-cmdt-sexual-gender-minority-health.md",
    "C48": MD + "ch48-cmdt-substance-use-disorders.md",
    "C49": MD + "ch49-cmdt-anti-infective-treatment-antibiotic-antifungal-antiviral-a.md",
    "C50": MD + "ch50-cmdt-diagnostic-testing-medical-decision-making.md",
    "C51": MD + "ch51-cmdt-information-technology-in-patient-care.md",
    "C52": MD + "ch52-cmdt-podiatric-disorders.md",
    "C53": MD + "ch53-cmdt-appendix-therapeutic-drug-monitoring-pharmacogenetic-tests.md",
    "C54": MD + "ch54-cmdt-index.md",
    "K": "general-knowledge",
}
SUPPORT = {"GL": "guidelines", "SC": "guidelines", "K": "general-knowledge"}

OBJECTIVES = [
    ("o-dis", "Disease Process and Terminology (including cancer and neoplasms)", 10),
    ("o-integ", "Integumentary System", 4),
    ("o-msk", "Musculoskeletal System", 6),
    ("o-circ", "Circulatory and Lymphatic Systems", 10),
    ("o-resp", "Respiratory System", 6),
    ("o-dig", "Digestive System", 10),
    ("o-endo", "Endocrine System", 6),
    ("o-nerv", "Nervous System and Senses", 8),
    ("o-repro", "Reproductive System", 4),
    ("o-urin", "Urinary System", 4),
    ("o-mental", "Mental Disorders", 6),
    ("o-assess", "Patient Assessment", 12),
    ("o-diag", "Diagnosis", 14),
]
UNITS = [
    ("u1", "Infectious diseases", 1),
    ("u2", "Cancer and genetic disorders", 1),
    ("u3", "Skin, bones and joints", 1),
    ("u4", "Heart and blood vessels", 1),
    ("u5", "Blood disorders and hemostasis", 1),
    ("u6", "Respiratory system and ear, nose and throat", 1),
    ("u7", "Digestive system, liver and pancreas", 1),
    ("u8", "Endocrine and metabolic disorders", 1),
    ("u9", "Nervous system, eyes and mental health", 1),
    ("u10", "Reproductive and urinary systems", 1),
    ("u11", "Patient assessment, testing and diagnosis", 1),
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
                    "id": f"pa-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"pa-{uid}-q{qi:03d}"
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
         "authority": "HOSA Physician Assistant Medical Case Challenge Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"pa-mock-{m+1}", "event_id": EVENT, "title": f"Physician Assistant Medical Case Challenge mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u1", "u4", "u5", "u7", "u9", "u10", "u11"):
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "pa-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "pa-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "pa-mock-3", "minutes": 60},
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
