#!/usr/bin/env python3
"""Validates events/physician-assistant-medical-case-challenge/curriculum against the rules in the task brief.
The repo's schema/ and validate.py were not present, so this checker is local to this event.
Run: python3 events/physician-assistant-medical-case-challenge/curriculum/build/validate_curriculum.py
"""
import json, os, re, sys, collections

HERE = os.path.dirname(os.path.abspath(__file__))
CUR = os.path.dirname(HERE)
ROOT = os.path.abspath(os.path.join(CUR, "..", ".."))
ROOT = os.path.dirname(ROOT) if not os.path.isdir(os.path.join(ROOT, "events")) else ROOT
ROOT = os.path.abspath(os.path.join(CUR, "..", "..", ".."))
errors, warns = [], []


def load(n):
    return json.load(open(os.path.join(CUR, n), encoding="utf-8"))


def norm(s):
    return re.sub(r"\s+", " ", re.sub(r"[*_#<>\[\]]", "", s)).strip().lower()


cards, qs = load("flashcards.json"), load("questions.json")
mocks, plan, units = load("mock_tests.json"), load("plan.json"), load("units.json")
objs = {o["id"]: o["weight_percent"] for o in load("objectives.json")["objectives"]}
uids = {u["id"] for u in units}
cache = {}


def text(path):
    if path not in cache:
        cache[path] = norm(open(os.path.join(ROOT, path), encoding="utf-8").read())
    return cache[path]


def check_source(item, iid):
    s = item.get("source") or {}
    f, h = s.get("file"), s.get("heading")
    if not f or not h:
        errors.append(f"{iid}: missing source"); return
    if f == "general-knowledge":
        if item.get("support") != "general-knowledge":
            errors.append(f"{iid}: support mismatch")
        return
    if not os.path.exists(os.path.join(ROOT, f)):
        errors.append(f"{iid}: source file missing {f}"); return
    if norm(h) not in text(f):
        errors.append(f"{iid}: heading not found in {os.path.basename(f)}: {h}")


seen = set()
for c in cards:
    for k in ("id", "event_id", "unit_id", "level", "front", "back", "tags", "type", "source"):
        if k not in c: errors.append(f"card {c.get('id')}: missing {k}")
    if c["id"] in seen: errors.append(f"dup id {c['id']}")
    seen.add(c["id"])
    if c["unit_id"] not in uids: errors.append(f"{c['id']}: bad unit")
    if c["level"] not in (1, 2, 3): errors.append(f"{c['id']}: bad level")
    if c["objective_id"] not in objs: errors.append(f"{c['id']}: bad objective")
    check_source(c, c["id"])
fronts = collections.Counter(norm(c["front"]) for c in cards)
for f, n in fronts.items():
    if n > 1: errors.append(f"duplicate card front: {f}")

banned = ("all of the above", "none of the above", "both a and b")
for q in qs:
    for k in ("id", "event_id", "unit_id", "level", "stem", "choices", "correct_index", "explanation", "source", "objective_id"):
        if k not in q: errors.append(f"question {q.get('id')}: missing {k}")
    if q["id"] in seen: errors.append(f"dup id {q['id']}")
    seen.add(q["id"])
    if len(q["choices"]) != 4 or len(set(q["choices"])) != 4: errors.append(f"{q['id']}: need 4 distinct choices")
    if not 0 <= q["correct_index"] < 4: errors.append(f"{q['id']}: bad correct_index")
    if any(b in " ".join(q["choices"]).lower() for b in banned): errors.append(f"{q['id']}: banned choice text")
    if q["objective_id"] not in objs: errors.append(f"{q['id']}: bad objective")
    check_source(q, q["id"])
per_unit = collections.Counter(q["unit_id"] for q in qs)
for u in uids:
    if per_unit[u] < 15: errors.append(f"unit {u}: only {per_unit[u]} questions")
pos = collections.Counter(q["correct_index"] for q in qs)
def _skew(q):
    L = [len(c) for i, c in enumerate(q["choices"])]
    a = L[q["correct_index"]]
    m = max(x for i, x in enumerate(L) if i != q["correct_index"])
    return a >= 1.4 * m and a - m >= 12
skewed = [q["id"] for q in qs if _skew(q)]
if len(skewed) > 0.10 * len(qs):
    errors.append(f"{len(skewed)} questions have a correct answer 1.4x longer than every distractor: {skewed[:8]}")
elif skewed:
    warns.append(f"{len(skewed)} questions with a notably longer correct answer: {skewed}")

# lessons
for u in units:
    p = os.path.join(CUR, u["lesson"])
    if not os.path.exists(p): errors.append(f"missing lesson {u['lesson']}")
    else:
        t = open(p, encoding="utf-8").read()
        if "Source:" not in t: errors.append(f"{u['lesson']}: no source references")

# mocks
qd = {q["id"]: q for q in qs}
used = collections.Counter()
for m in mocks:
    ids = m["question_ids"]
    if len(ids) != 50: errors.append(f"{m['id']}: {len(ids)} questions")
    if len(set(ids)) != len(ids): errors.append(f"{m['id']}: duplicates")
    cnt = collections.Counter(qd[i]["objective_id"] for i in ids)
    for o, w in objs.items():
        if abs(cnt[o] - w / 2) > 1: errors.append(f"{m['id']}: {o} has {cnt[o]} vs target {w/2}")
    used.update(ids)
if any(v > 1 for v in used.values()): errors.append("question reused across mocks")

# plan coverage
pc, pq, pl = set(), set(), set()
for w in plan["weeks"]:
    for d in w["days"]:
        pc.update(d.get("new_card_ids", [])); pq.update(d.get("quiz_question_ids", []))
        if d.get("lesson"): pl.add(d["lesson"])
for c in cards:
    if c["id"] not in pc: errors.append(f"card not in plan: {c['id']}")
for q in qs:
    if q["id"] not in pq: errors.append(f"question not in plan: {q['id']}")
for u in units:
    if u["lesson"] not in pl: errors.append(f"lesson not in plan: {u['lesson']}")

# review flags / credits
for n in ("review_flags.json", "CREDITS.md", "SOURCE_AUDIT.md", "blueprint.md"):
    if not os.path.exists(os.path.join(CUR, n)): errors.append(f"missing {n}")

sup = collections.Counter(x["support"] for x in cards + qs)
print(f"cards={len(cards)} questions={len(qs)} units={len(units)} mocks={len(mocks)}")
print("support:", dict(sup), "| answer positions:", dict(sorted(pos.items())), "| per-unit Q:", dict(sorted(per_unit.items())))
for w in warns: print("WARN", w)
for e in errors: print("ERROR", e)
print("PASS" if not errors else f"FAIL ({len(errors)} errors)")
sys.exit(1 if errors else 0)
