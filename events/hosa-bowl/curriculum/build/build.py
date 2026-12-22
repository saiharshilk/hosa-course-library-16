#!/usr/bin/env python3
"""Builds flashcards.json, questions.json, units.json, objectives.json, mock_tests.json, plan.json
from the unit data files in this folder (u1.txt ... u9.txt).  Run from anywhere:
  python3 events/hosa-bowl/curriculum/build/build.py
Line formats (fields separated by '|'):
  C|level|type|objective|front|back|srccode|heading
  Q|level|objective|stem|correct|wrong1|wrong2|wrong3|explanation|srccode|heading
"""
import json, os, random, glob

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
EVENT = "hosa-bowl"
MD = "events/hosa-bowl/sources/markdown/"
CODES = {
    "BY": MD + "hosa-bylaws.md",
    "GL": MD + "ch01-01-hosa-bowl-hosa-competitive-event-guidelines-2026-2027.md",
    "H01": MD + "ch01-history-and-trends-of-health-care.md",
    "H02": MD + "ch02-health-care-systems.md",
    "H03": MD + "ch03-careers-in-health-care.md",
    "H04": MD + "ch04-personal-and-professional-qualities-of-a-health-care-worker.md",
    "H05": MD + "ch05-legal-and-ethical-responsibilities.md",
    "H07": MD + "ch07-anatomy-and-physiology.md",
    "H11": MD + "ch11-nutrition-and-diets.md",
    "H13": MD + "ch13-medical-math.md",
    "N5": MD + "ch01-05-health-cnn.md",
    "N6": MD + "ch01-06-health-news-headlines-and-video-on-healthcare-drug-prices-vaccines-and.md",
    "R00": MD + "rrr-00-introduction.md",
    "R01": MD + "rrr-01-principles-underlying-parliamentary-law.md",
    "R02": MD + "rrr-02-ch-i-the-deliberative-assembly-its-types-and-their-rules.md",
    "R03": MD + "rrr-03-ch-ii-the-conduct-of-business-in-a-deliberative-assembly.md",
    "R04": MD + "rrr-04-ch-iii-description-of-motions-in-all-classifications.md",
    "R05": MD + "rrr-05-ch-iv-meeting-and-session.md",
    "R06": MD + "rrr-06-ch-v-the-main-motion.md",
    "R07": MD + "rrr-07-ch-vi-subsidiary-motions.md",
    "R08": MD + "rrr-08-ch-vii-privileged-motions.md",
    "R09": MD + "rrr-09-ch-viii-incidental-motions.md",
    "R10": MD + "rrr-10-ch-ix-motions-that-bring-a-question-again-before-the-assembly.md",
    "R11": MD + "rrr-11-ch-x-renewal-of-motions-dilatory-and-improper-motions.md",
    "R12": MD + "rrr-12-ch-xi-quorum-order-of-business-and-related-concepts.md",
    "R13": MD + "rrr-13-ch-xii-assignment-of-the-floor-debate.md",
    "R14": MD + "rrr-14-ch-xiii-voting.md",
    "R15": MD + "rrr-15-ch-xiv-nominations-and-elections.md",
    "R16": MD + "rrr-16-ch-xv-officers-minutes-and-officers-reports.md",
    "R17": MD + "rrr-17-ch-xvi-boards-and-committees.md",
    "R18": MD + "rrr-18-ch-xvii-mass-meetings-organization-of-a-permanent-society.md",
    "R19": MD + "rrr-19-ch-xviii-bylaws.md",
    "R20": MD + "rrr-20-ch-xix-conventions.md",
    "R21": MD + "rrr-21-ch-xx-disciplinary-procedures.md",
    "R22": MD + "rrr-22-charts-tables-and-lists.md",
    "R23": MD + "rrr-23-appendix-sample-rules-for-electronic-meetings.md",
    "T06": MD + "ch06-medical-terminology.md",
}
SUPPORT = {"GL": "guidelines"}

OBJECTIVES = [
    ("o-hosa", "HOSA-Related Knowledge", 12),
    ("o-parl", "Parliamentary Procedure", 12),
    ("o-ap", "Anatomy and Physiology", 12),
    ("o-term", "Medical Terminology", 12),
    ("o-curr", "Current Health Topics", 12),
    ("o-rest", "History of Medicine, Health Care Systems, Careers, Legal and Ethical Practices, Nutrition, Safety, Infection Control, Math Conversions", 40),
]
UNITS = [
    ("u1", "HOSA bylaws, membership, officers and meetings", 1),
    ("u2", "Parliamentary procedure", 1),
    ("u3", "Anatomy and physiology: cells, skin, bones and joints", 1),
    ("u4", "Anatomy and physiology: muscles, brain, blood and urinary system", 1),
    ("u5", "Medical terminology and word parts", 1),
    ("u6", "Current health topics", 1),
    ("u7", "Health care history, systems and insurance", 1),
    ("u8", "Health careers and dental and laboratory specialties", 1),
    ("u9", "Legal and ethical practices, nutrition and math", 1),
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
                    "id": f"hb-{uid}-c{ci:03d}", "event_id": EVENT, "unit_id": uid,
                    "level": int(level), "front": front.strip(), "back": back.strip(),
                    "tags": [obj, typ], "type": typ, "objective_id": obj,
                    "source": src(code, head.strip()),
                    "support": SUPPORT.get(code, "source")})
            elif p[0] == "Q":
                assert len(p) == 11, (uid, ln, len(p))
                _, level, obj, stem, ok, w1, w2, w3, expl, code, head = p
                qi += 1
                qid = f"hb-{uid}-q{qi:03d}"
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
         "authority": "HOSA HOSA Bowl Guidelines 2026-2027, Written Test Plan",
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
        mocks.append({"id": f"hb-mock-{m+1}", "event_id": EVENT, "title": f"HOSA Bowl mock test {m+1}",
                      "time_limit_minutes": 60, "question_ids": ids,
                      "topic_counts": quota})
    dump("mock_tests.json", mocks)

    # ---- plan: parameters + weekly schedule ----
    days_per_unit = {u: 3 for u, _, _ in UNITS}
    for u in ("u1","u2","u3","u4"):
        days_per_unit[u] = 5
    for u in ("u5","u6","u7","u8","u9"):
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
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "mock-test", "mock_id": "hb-mock-1", "minutes": 60},
                    {"day": 3, "kind": "weak-area-review", "minutes": 40}, {"day": 4, "kind": "mock-test", "mock_id": "hb-mock-2", "minutes": 60},
                    {"day": 5, "kind": "weak-area-review", "minutes": 40}]
        else:
            days = [{"day": 1, "kind": "weak-area-review", "minutes": 40}, {"day": 2, "kind": "weak-area-review", "minutes": 40},
                    {"day": 3, "kind": "mock-test", "mock_id": "hb-mock-3", "minutes": 60},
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
