#!/usr/bin/env python3
"""Build or verify the executed FatePal Rule Evidence notebook without a Jupyter server.

Python 3.12 and PyArrow 27.0.0. Only the authored cells in this script run.
The ZIP, its scripts, and existing notebook cells are never executed.
See the accompanying lab guide for the commands and attribution.
Code under the MIT license. © 2026 FatePal contributors.
"""
import argparse
from contextlib import redirect_stdout
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import sys

NOTEBOOK = "FatePal-Rule-Evidence-Lab.ipynb"
CELLS = [
    ("markdown", "introduction", r'''
# What changed in 63 of 168 chart pairs?
## 168 对排盘里，为什么只有 63 对发生规则状态变化？

**FatePal Chart Lab 1.5.0** · Python 3.12 · PyArrow 27.0.0 · Offline lab / 离线实验

A change can show up twice, once on each side of a comparison. One pair can also change several rules. We will count each unit, inspect three decisions, and check how a separate set of 33 examples extends coverage.

一对排盘可以改变多条规则，同一次变化也会在两侧各记一行。本实验先区分行、规则和配对，再查待核、明确不符和缺少观察的依据，最后单独分析 33 组增补。

**Run locally.** Put this notebook next to `FatePal-Rule-Evidence.zip` or its extracted `fatepal-rule-evidence/` directory. Run the cells in order from that parent directory. The code reads local files and uses no network, account or model. No code from the data package runs.

**本地运行。** 将本文件放在 ZIP 或解压所得目录旁边，使用已有 PyArrow 的 Python 内核按顺序运行。无需登录或联网。这里只处理合成案例，不要输入个人资料。
'''),
    ("markdown", "integrity", r'''
### 1 · Verify the bytes before reading the tables / 先验文件，再读表

Leave `source` unset for automatic discovery. The extracted directory takes priority. To verify a separately obtained receipt, set `expected_sha256` to the ZIP digest for a ZIP, or the digest of `SHA256SUMS` for a directory. The five files used below have independent pins. The internal manifest covers all 17 payload files.

默认优先使用解压目录。若另有可信收据，可把 ZIP 文件或目录内 `SHA256SUMS` 的摘要填入 `expected_sha256`。本实验固定五个读数文件的哈希，另按包内清单验证全部 17 个载荷文件。
'''),
    ("code", "select-data", r'''
from pathlib import Path
from hashlib import sha256
from collections import Counter, defaultdict
from functools import lru_cache
from datetime import datetime, timedelta
import csv, gzip, io, json, math, zipfile

import pyarrow as pa
import pyarrow.parquet as pq

# In a notebook you can replace either line with a local path or SHA-256 string.
source = globals().get("LAB_INPUT", None)
expected_sha256 = globals().get("LAB_SHA256", None)

folder = Path("fatepal-rule-evidence")
archive = Path("FatePal-Rule-Evidence.zip")
path = Path(source) if source else (folder if folder.is_dir() else archive)

def require(condition, message):
    if not condition:
        raise ValueError(message)

def digest(data):
    return sha256(data).hexdigest()

pins = {
    "evaluations.parquet": "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f",
    "inputs.parquet": "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c",
    "rules.parquet": "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe",
    "raw/pairs.jsonl": "a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5",
    "raw/roots.jsonl.gz": "7586a0aeb0cf243b5e7e9950b8b89516f05779f903fec9d2f535614123518e70",
}
'''),
    ("code", "verify-input", r'''
def read_package(path):
    names = set(pins) | {
        "README.md", "FIELDS.md", "LICENSE-MIT", "attribution.txt", "provenance.json",
        "verify.py", "inputs.jsonl", "rules.jsonl", "evaluations.jsonl.gz",
        "raw/rules.json", "raw/verification.jsonl", "raw/witnesses.csv", "SHA256SUMS",
    }
    require(path.exists() and not path.is_symlink(),
            "Place the ZIP or the extracted data directory beside this notebook.")
    if path.is_dir():
        require(not (path / "raw").is_symlink(), "Unexpected raw directory link")
        parts = {}
        for name in sorted(names):
            p = path / name
            require(p.is_file() and not p.is_symlink(), f"Missing or linked file {name}")
            parts[name] = p.read_bytes()
        receipt = digest(parts["SHA256SUMS"])
    else:
        blob = path.read_bytes()
        receipt = digest(blob)
        if expected_sha256 is not None:
            require(receipt == expected_sha256.lower(), "External receipt mismatch")
        with zipfile.ZipFile(io.BytesIO(blob)) as z:
            prefix = "fatepal-rule-evidence/"
            require(sorted(z.namelist()) == sorted(prefix + n for n in names), "Wrong ZIP inventory")
            require(sum(m.file_size for m in z.infolist()) < 32 * 1024**2, "Unexpected ZIP size")
            parts = {n: z.read(prefix + n) for n in names}
    if path.is_dir() and expected_sha256 is not None:
        require(receipt == expected_sha256.lower(), "External receipt mismatch")
    manifest = parts.pop("SHA256SUMS").decode("utf-8")
    actual = {n: digest(data) for n, data in parts.items()}
    require(manifest == "".join(f"{actual[n]}  {n}\n" for n in sorted(actual)), "Manifest mismatch")
    require(all(actual[n] == h for n, h in pins.items()), "Lesson data changed")
    return {n: parts[n] for n in pins}

files = read_package(path)
print("Verified 17 files and 5 lesson digests · 已核对 17 个文件和 5 个固定摘要")
'''),
    ("markdown", "counting", r'''
### 2 · What counts as one change? / 一次变化怎么算？

Join the two sides on `(id, system, rule)`. Compare their **original statuses** before grouping them. The input table must have exactly one row per `(id, side)`. An instant can recur across synthetic cases.

先用案例、体系和规则对齐两侧，比较**原始状态**。输入表按案例和侧别唯一定位。多个案例可能使用相同 UTC 时刻。
'''),
    ("code", "read-tables", r'''
def table(name, columns=None, filters=None):
    data = pa.BufferReader(files[name + ".parquet"])
    return pq.read_table(data, columns=columns, filters=filters, use_threads=False).to_pylist()

inputs = {(r["id"], r["side"]): r for r in table("inputs")}
rules = {(r["system"], r["rule"]): r for r in table("rules")}
events = table("evaluations", [
    "id", "side", "system", "rule", "topic", "status", "other_status",
    "status_changed", "outcome", "timing_warning",
])

decisions = defaultdict(dict)
for r in events:
    key = r["id"], r["system"], r["rule"]
    require((r["system"], r["rule"]) in rules, "Missing rule")
    require(inputs[r["id"], r["side"]]["topic"] == r["topic"], "Wrong input")
    require(r["side"] not in decisions[key], "Duplicate side")
    decisions[key][r["side"]] = r

require((len(inputs), len(rules), len(events)) == (336, 147, 49392), "Unexpected tables")
print(f"{len(inputs)} sides · {len({r['instant'] for r in inputs.values()})} UTC instants")
print(f"{len(events):,} evaluations · {len(decisions):,} pair–rule comparisons")
print(dict(sorted(Counter(r["outcome"] for r in events).items())))
'''),
    ("code", "pair-denominators", r'''
all_ids, changed_ids, changes = defaultdict(set), defaultdict(set), Counter()
switches = []
for (cid, system, rule), both in decisions.items():
    require(set(both) == {"a", "b"}, "Missing counterpart")
    a, b = both["a"], both["b"]
    different = a["status"] != b["status"]
    require((a["other_status"], b["other_status"]) == (b["status"], a["status"]), "Bad join")
    require(a["status_changed"] == b["status_changed"] == different, "Bad flag")
    topic = a["topic"]
    all_ids[topic].add(cid)
    if different:
        changed_ids[topic].add(cid)
        changes[topic] += 1
        switches.append((a, b))

affected = set().union(*changed_ids.values())
flags = sum(r["status_changed"] for r in events)
require((flags, len(switches), len(affected)) == (910, 455, 63), "Changed counts")
print("topic          pairs   affected   changed rules across pairs")
for topic in sorted(all_ids):
    print(f"{topic:12} {len(all_ids[topic]):7} {len(changed_ids[topic]):10} {changes[topic]:15}")
print(f"{flags} flagged rows → {len(switches)} changes → {len(affected)} affected pairs")
'''),
    ("markdown", "stable-chart", r'''
The 63 affected pairs comprise **24 day-boundary, 24 hour, 14 solar-time and 1 repeated-time pair**. A filter on `status_changed` returns both sides of each change. To count one entry per changed rule in a pair, keep side `a`. To count pairs, also deduplicate `id`.

63 对来自 **24 对换日、24 对时辰、14 对太阳时和 1 对时钟回拨**。先取一侧可避免重复统计同一条规则的变化，再按 `id` 去重才能得到配对数。

**Does zero mean the whole chart stayed the same?** Inspect the 15-minute comparisons in the original archive. / **变化为零就代表整个盘不变吗？** 查看原始档案中的 15 分钟对照组。
'''),
    ("code", "rising-sign", r'''
original = {r["id"]: r for r in map(json.loads, files["raw/pairs.jsonl"].splitlines())}
minutes = [p for p in original.values() if p["topic"] == "minutes"]

def changed_field(p, key):
    return p["left"][key] != p["right"][key]

for key in ("ascendant", "ascendantSign"):
    print(key, sum(changed_field(p, key) for p in minutes), "of", len(minutes))
p = original["FPX-099"]
for side in ("left", "right"):
    print(p["id"], side, p[side]["ascendant"], p[side]["ascendantSign"])
require(changes["minutes"] == 0 and changed_field(p, "ascendantSign"), "Check FPX-099")
'''),
    ("markdown", "why-review", r'''
### 3 · Why keep `review`? / 为什么要单列待核？

A binary "matched?" flag hides changes between a definite negative and a review. In FPX-001 the local time stays 23:55. Only the day boundary switches from midnight on side a to 23:00 on side b. Inspect `dominant-wood` (曲直格).

如果只保留是否命中，就看不到“明确不符”和“待核”之间的变化。FPX-001 的当地时间同为 23:55，只把换日时刻从零点改为 23 点。查看曲直格的条件。
'''),
    ("code", "bazi-review", r'''
def evaluation(cid, side, system, rule):
    filters = [("id", "=", cid), ("side", "=", side), ("system", "=", system), ("rule", "=", rule)]
    rows = table("evaluations", filters=filters)
    require(len(rows) == 1, "Expected exactly one case, side, system and rule")
    return rows[0]

binary_changes = sum((a["outcome"] == "positive") != (b["outcome"] == "positive")
                     for a, b in switches)
hidden = Counter((a["status"], b["status"]) for a, b in switches
                 if "positive" not in (a["outcome"], b["outcome"]))
print("Binary changes", binary_changes, "· hidden", sum(hidden.values()), dict(sorted(hidden.items())))
for side in ("a", "b"):
    row = evaluation("FPX-001", side, "bazi", "dominant-wood")
    checks = json.loads(row["result_json"])["checks"]
    failed = [c["label"] for c in checks if not c["ok"]]
    pillars = json.loads(row["fields"][0]["value_json"])
    require(row["basis"] == "input" and row["fields"][0]["pointer"] == "/fourPillars", "Input basis")
    require(pillars == inputs[row["id"], side]["four_pillars"], "Pillar mismatch")
    change = inputs[row["id"], side]
    boundary = "00:00" if change["midnight"] else "23:00"
    print(side, change["time"], "boundary", boundary, pillars, row["status"])
    print("  failed", len(failed), "·", " / ".join(failed))
'''),
    ("markdown", "evidence-guide", r'''
The day stem changes from 癸 to 甲. The Wood day-stem check now passes. The branch combination still fails. The atlas returns `review`. Its only pointer is the four-pillar input. The condition labels and flags live in `result_json`.

日干从癸变成甲后，“日主屬木”通过，地支组合仍不满足，状态变为待核。八字只引用四柱输入。逐项条件的标签及结果在 `result_json` 中。

### 4 · Can a rule cite both stars and still miss? / 两颗星都有引用，为什么仍不符合？

Resolve each pointer on the **full document** selected by `root_sha256`. Hash the original UTF-8 text, including its final newline. A formatted copy could have different bytes. / 按 `root_sha256` 找到完整原盘，保留原文缩进和末尾换行验哈希，再解析指针。
'''),
    ("code", "resolve-root", r'''
@lru_cache(maxsize=4)
def document(root_hash):
    with gzip.GzipFile(fileobj=io.BytesIO(files["raw/roots.jsonl.gz"])) as records:
        for line in records:
            item = json.loads(line)
            if item["sha256"] == root_hash:
                require(digest(item["raw"].encode("utf-8")) == root_hash, "Document digest mismatch")
                return json.loads(item["raw"])
    raise KeyError(root_hash)

def resolve(doc, pointer):
    require(pointer.startswith("/"), "Expected a document-relative JSON Pointer")
    for part in pointer[1:].split("/"):
        key = part.replace("~1", "/").replace("~0", "~")
        doc = doc[int(key)] if isinstance(doc, list) else doc[key]
    return doc

def cited_values(row):
    doc = document(row["root_sha256"])
    found = {}
    for ref in row["fields"]:
        pointer = ref["pointer"]
        value = resolve(doc, pointer)
        require(value == json.loads(ref["value_json"]), "Quoted value differs")
        found[pointer] = value
    require(len(found) == row["field_count"], "Missing or duplicated citation")
    return found
'''),
    ("code", "ziwei-miss", r'''
lights = evaluation("FPX-001", "a", "ziwei", "lights-together")
doc = document(lights["root_sha256"])
life = doc["lifePalaceIndex"]
print(lights["name"], lights["status"], "· Life / 命宮", life, doc["palaces"][life]["majorStars"])
for pointer, value in cited_values(lights).items():
    print(pointer, value)
for check in json.loads(lights["result_json"])["checks"]["children"]:
    print(check["label"], check["status"])

for rule in ("water-stars", "return-in-glory"):
    row = evaluation("FPX-001", "a", "ziwei", rule)
    print(rule, row["status"], row["basis"], len(cited_values(row)), "fields")
'''),
    ("markdown", "western-question", r'''
The Life palace at index 0 contains no major stars. The Sun and Moon appear in palaces 4 and 6. The rule needs both in Life, so `lights-together` returns `miss`. The two `needs-input` examples each lack observations that a chart cannot supply. One cites zero fields and one cites five.

命宫在序号 0，主星列表为空。太阳、太阴分别位于序号 4 和 6 的宫位，未满足“日月同临命宫”。另两条例子都缺少实际经历，即使一条能查到五个字段，仍然需要补充信息。

### 5 · Why did the repeated 01:30 cross a threshold? / 为什么两次 01:30 的判定不同？

FPX-054 fixes the local time at 01:30 on 6 November 2022 in Los Angeles. Only the UTC offset changes. Use the smaller angular separation of Uranus and the Moon to check one edge of `small-learning`. / 洛杉矶这组输入都为 2022 年 11 月 6 日 01:30，只改变 UTC 偏移。用天王星和月亮之间的较短弧，核对小學習三角的一条边。
'''),
    ("code", "recover-orb", r'''
west = [(a["id"], a["rule"]) for a, _ in switches if a["system"] == "western"]
print("Western changes", sorted(west))
print("side   offset   UTC                         separation  deviation    orb   rule")
for side in ("a", "b"):
    row = evaluation("FPX-054", side, "western", "small-learning")
    rule = json.loads(row["result_json"])
    group = rule["instances"][0] if rule["instances"] else rule["closest"]
    edge = next(c for c in group["checks"] if c["label"] == "Uranus · Moon 30°")
    values = cited_values(row)
    first, second = (values[ref] for ref in edge["refs"])
    arc = abs(first - second)
    separation = min(arc, 360 - arc)
    deviation = abs(separation - edge["angle"])
    require(math.isclose(deviation, edge["deviation"], rel_tol=0, abs_tol=1e-10), "Bad deviation")
    passed = deviation <= edge["orb"] + 1e-10
    require(passed == (edge["status"] == "matched"), "Bad edge status")
    require(all(c["status"] == "matched" for c in group["checks"] if c != edge),
            "Another edge failed in this group")
    print(f"{side:4} {row['offset']:+7.0f} h   {row['instant']} {separation:10.6f}° {deviation:9.6f}°"
          f" {edge['orb']:4}°   {row['status']}")
'''),
    ("markdown", "clock-limits", r'''
With a 30° target and a 2° allowance, the deviation increases from **1.602332° to 2.155759°**. A closest candidate lets us reproduce one measured failure. Proving the absence of any match requires the engine's complete search.

目标夹角为 30°，容许度为 2°，偏差从 **1.602332° 增至 2.155759°**。最近的失败候选可以解释该组合为何未通过。要判断其他组合是否也不成立，需要引擎完整搜索。

### 6 · Does a warning belong to a rule or an input? / 时间警告按哪一层计数？

The input table keeps the original month and a second comparison against the UTC instant. Read the warnings once per input. / 输入表保留了原月柱和按 UTC 时刻复核的月柱，警告按输入去重。
'''),
    ("code", "timing-warning", r'''
warned = {(r["id"], r["side"]) for r in events if r["timing_warning"]}
print(sum(r["timing_warning"] for r in events), "flagged records ·", len(warned), "inputs")
for key in sorted(warned):
    x = inputs[key]
    print(*key, x["instant"], x["four_pillars"].split()[1], x["instant_pillars"].split()[1],
          x["onset_status"])
require(warned == {(cid, side) for cid in ("FPX-049", "FPX-053") for side in "ab"},
        "Check the timing exceptions")
'''),
    ("markdown", "missing-rule-counts", r'''
All four sides retain 戊戌. The UTC comparison yields 己亥. The original report flags cycle onset as unavailable and keeps a fallback. The rule results still use the stored chart. / 四侧原月柱均为戊戌，UTC 复核为己亥。起运计时标明不可用并保留回退信息，规则判定沿用原盘。

### 7 · What does it mean for 41 rules to lack examples? / 41 条规则没有正例意味着什么？

Count distinct `(system, rule)` keys without a positive side. This is a different question from the 41 hidden status changes in section 3. / 这里按体系和规则去重，统计没有肯定例的规则。第 3 节的 41 次则是两侧之间的状态变化。
'''),
    ("code", "unseen-rules", r'''
positive = {"match", "matched"}
base_states = {(r["system"], r["rule"], r["status"]) for r in events}
base_hits = {(s, name) for s, name, status in base_states if status in positive}
missing = set(rules) - base_hits
require(missing == {k for k, v in rules.items() if v["positive_sides"] == 0}, "Rule count")
print(len(base_hits), "rules with a match ·", len(missing), "without a match")
for system in ("bazi", "ziwei", "western"):
    print(system, sum(s == system for s, _ in missing), "without a match")
print(len(base_states), "observed (system, rule, status) combinations")
'''),
    ("markdown", "separate-examples", r'''
### 8 · What do 33 extra examples add? / 补充的 33 组能说明什么？

The next cell embeds an exact copy of the **separate** `experiments/pattern-coverage/minutes.csv`. These are targeted synthetic tests at a fixed UTC+08:00, 120° E, 30° N, female input, civil time and midnight boundary. Those settings are experimental conventions. None of these times has an FPX ID. The CSV reports each target rule only. We can verify coverage and timing here. Recalculating the charts requires the source engines.

下一格原样嵌入独立的分钟实验 CSV。固定设置为 UTC+08:00、东经 120°、北纬 30°、女、民用时间及零点换日。偏移量是实验设置，不代表历史时区。这些时间没有 FPX 编号。CSV 只列目标规则，本文核对覆盖和时刻，完整重算需用项目引擎。
'''),
    ("code", "minute-controls", r'''
minute_csv = """system,rule,date,earlier,later,earlierStatus,laterStatus,third,thirdStatus
bazi,dominant-earth,1980-01-26,06:59,07:00,outside,match,00:30,review
bazi,dominant-fire,1979-05-19,10:59,11:00,outside,match,00:30,review
bazi,dominant-metal,1988-08-23,18:59,19:00,match,outside,04:30,review
bazi,dominant-water,1976-12-17,14:59,15:00,outside,match,00:30,review
bazi,dominant-wood,1988-02-10,06:59,07:00,match,outside,00:30,review
bazi,follow-dominant,1990-01-24,10:59,11:00,match,outside,02:30,review
bazi,follow-mixed,1990-05-20,18:59,19:00,outside,match,02:30,review
bazi,follow-output,1990-05-29,08:59,09:00,outside,match,12:30,review
bazi,follow-power,1967-07-18,10:59,11:00,outside,match,02:30,review
bazi,follow-strength,1983-11-22,00:59,01:00,match,outside,04:30,review
bazi,follow-wealth,1987-06-22,14:59,15:00,match,outside,10:30,review
bazi,transform-fire,1990-05-18,12:59,13:00,match,review,16:30,outside
bazi,transform-metal,1978-08-11,08:59,09:00,outside,match,00:30,review
bazi,transform-water,1987-11-23,18:59,19:00,match,outside,00:30,review
bazi,transform-wood,1989-02-11,14:59,15:00,match,outside,04:30,review
western,boomerang,1983-06-14,15:23,15:24,matched,miss,,
western,grand-sextile,2013-07-29,19:40,19:41,miss,matched,,
western,irritation-rectangle,1962-10-21,20:52,20:53,matched,miss,,
western,pentagram,1909-04-08,18:22,18:23,miss,matched,,
western,striving,1943-12-13,13:44,13:45,matched,miss,,
ziwei,assistants-emperor,1984-03-03,04:59,05:00,matched,miss,,
ziwei,court-assembly,1984-05-06,20:59,21:00,matched,miss,,
ziwei,emperor-noon,1984-05-31,00:59,01:00,matched,miss,,
ziwei,fire-greedy,1984-10-01,08:59,09:00,matched,miss,,
ziwei,four-malefics,1984-06-12,02:59,03:00,matched,miss,,
ziwei,gate-fire-blade,1984-04-04,02:59,03:00,matched,miss,,
ziwei,martial-at-mao,1984-03-10,00:59,01:00,matched,miss,,
ziwei,pearl-at-sea,1984-06-29,00:59,01:00,matched,miss,,
ziwei,power-lu-in-life,1987-12-24,00:59,01:00,matched,miss,,
ziwei,sun-at-noon,1984-06-15,00:59,01:00,matched,miss,,
ziwei,two-lu-void,1984-05-07,06:59,07:00,matched,miss,,
ziwei,visible-ke-hidden-lu,1984-11-04,00:59,01:00,matched,miss,,
ziwei,wealth-lu-horse,1987-05-11,00:59,01:00,matched,miss,,
"""
require(digest(minute_csv.encode()) == "07e09b28e83b646b76931843b18ce871ce55f1d49d6d1e721d63ec5e4e58c2a7",
        "Supplement digest mismatch")
extra = list(csv.DictReader(io.StringIO(minute_csv)))
print(len(extra), "targeted tests ·", sum(bool(x["third"]) for x in extra), "rows with a third clock time")
'''),
    ("code", "extend-coverage", r'''
targeted, trials, adjacent, extra_states = set(), set(), Counter(), set()
for x in extra:
    key = x["system"], x["rule"]
    require(key in missing and key not in targeted, "Unexpected supplement key")
    targeted.add(key)
    times = [x[p] for p in ("earlier", "later", "third") if x[p]]
    stamps = [datetime.fromisoformat(x["date"] + "T" + t) for t in times]
    require(stamps[1] - stamps[0] == timedelta(minutes=1), "Check adjacency")
    trials.update(stamps)
    statuses = [x[p + "Status"] for p in ("earlier", "later", "third") if x[p]]
    require(set(statuses) == ({"match", "review", "outside"} if key[0] == "bazi"
                              else {"matched", "miss"}), "Check the target outcomes")
    extra_states.update((*key, status) for status in statuses)
    contrast, = [s for s in statuses[:2] if s not in positive]
    adjacent[contrast] += 1

left = missing - targeted
require(adjacent == {"miss": 18, "outside": 14, "review": 1}, "Check the adjacent controls")
print(f"{len(trials)} new inputs · {len(base_hits)} + {len(targeted)} = {len(base_hits | targeted)} rules with matches")
print("Adjacent comparison", dict(sorted(adjacent.items())))
print("system       original   extra   remaining")
for system in ("bazi", "ziwei", "western"):
    counts = [sum(s == system for s, _ in group) for group in (base_hits, targeted, left)]
    print(f"{system:12} {counts[0]:8} {counts[1]:7} {counts[2]:11}")

fire = next(x for x in extra if x["rule"] == "transform-fire")
print("transform-fire", fire["date"], [(fire[k], fire[k + "Status"]) for k in ("earlier", "later", "third")])
require((len(trials), len(targeted), len(left)) == (81, 33, 8), "Supplement counts")
'''),
    ("markdown", "two-reviews", r'''
**32 of 33** minute pairs move between a match and a definite negative. For 化火格 on 18 May 1990, the adjacent 13:00 control gives `review`. A third time, 16:30, gives `outside`. The **81 new inputs** supplement rule coverage. They do not change the denominator of the original 168 pairs.

33 组中有 32 组的相邻两分钟呈现命中与明确不符。1990 年 5 月 18 日的化火格在 12:59 命中，13:00 待核，到第三个时刻 16:30 才明确不符。原始 168 对的统计分母保持不变。

**Why does the full index count 314 states?** Target rows alone yield 312. Two additional BaZi reviews occur on charts selected for *other* rules. The following two locations come from the source program's `--index` output. They are separate observations from that run, beyond what the CSV alone can tell us.

**完整索引为何有 314 个状态组合？** 用 CSV 的目标判定和原始表合并只能得到 312 个。完整索引另有两条跨格局的八字待核例。下格的两个定位取自项目 `--index` 的实算结果，无法单凭 CSV 推出。
'''),
    ("code", "other-rule-controls", r'''
# Source: experiments/pattern-coverage/run.mjs --index, index.bazi.<rule>.review
other_reviews = {"lu": ("dominant-metal", "third"), "peer": ("follow-dominant", "earlier")}
indexed = base_states | extra_states
print("From original + CSV targets", len(indexed))
for rule, (example, side) in other_reviews.items():
    x = next(r for r in extra if r["rule"] == example)
    print(rule, "review ·", example, side, x["date"], x[side])
    require(("bazi", rule, "review") not in indexed, "Expected a new state")
    indexed.add(("bazi", rule, "review"))

new_reviews = sorted(rule for _, rule, status in indexed - base_states if status == "review")
print(f"{len(base_states)} + {len(targeted)} first matches + {len(new_reviews)} first reviews = {len(indexed)} combinations")
require(len(indexed) == 314, "Index total")
for key in sorted(left):
    print(key[1], rules[key]["observed_statuses"])
'''),
    ("markdown", "takeaways", r'''
### A question to try / 自己动手查一条

Edit the arguments below after running the lesson. Try `("FPX-001", "a", "bazi", "hurting")` or `("FPX-054", "b", "western", "small-learning")`. Only the 168 public pair IDs belong here. / 跑完后可替换下面的四个参数。单条查询仅支持原始公开配对。
'''),
    ("code", "explore-one", r'''
selection = ("FPX-001", "a", "ziwei", "return-in-glory")
sample = evaluation(*selection)
print(sample["name"], sample["status"], sample["basis"])
for pointer, value in list(cited_values(sample).items())[:5]:
    print(pointer, value)
print(sample["scope"])
'''),
    ("markdown", "source-notes", r'''
### What remains unresolved / 仍缺少的证据

Eight Zi Wei rules still lack a positive example. Six encounter placement constraints under the tested profile. Two require observations absent from these synthetic inputs. Changing rule conventions can change coverage. These data measure implementation behavior. They cannot estimate population frequencies or predictive accuracy.

仍有八条紫微规则没有正例。其中六条受本版星曜或宫位条件限制，两条需要合成输入之外的实际观察。这些测试只描述当前实现，不能据此估计人群发生率或预测准确度。

**Local sources / 本地来源** · FatePal Chart Pairs 1.0.0 and Rule Evidence schema 1.0. See `FIELDS.md`, `provenance.json` and `attribution.txt` in the data directory. The separate study is in `experiments/pattern-coverage/` in the Chart Lab 1.5.0 source. The accompanying guide explains how to reproduce the comparison.

FatePal contributors prepared the fixtures, joins and lesson. OpenFate Engineering and OpenFate supplied the original rules, calculations and readings. Keep the included source credits, cite [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and state changes when sharing the data and explanation. The code uses the MIT license in `LICENSE-MIT`. / 再分发数据与说明时请保留署名、许可和修改信息，代码适用包内 MIT 许可。
'''),
]


def offline(event, _):
    if event in {"socket.connect", "socket.sendto", "socket.getaddrinfo",
                 "socket.gethostbyname", "subprocess.Popen", "os.system"}:
        raise RuntimeError("This lab runs offline without shell or subprocess calls.")


def render(data_path, expected_digest):
    namespace = {"__name__": "__main__", "LAB_INPUT": data_path, "LAB_SHA256": expected_digest}
    result = []
    ids = set()
    number = 0
    for kind, slug, source in CELLS:
        if not re.fullmatch("[a-z0-9-]{1,64}", slug) or slug in ids:
            raise ValueError("Malformed or duplicated cell ID")
        ids.add(slug)
        source = source.strip("\n")
        cell = dict(cell_type=kind, id=slug, metadata={}, source=source.splitlines(keepends=True))
        if kind == "code":
            number += 1
            out = io.StringIO()
            # Source comes from the literals above. No code is read from input files.
            with redirect_stdout(out):
                exec(compile(source, f"<cell {slug}>", "exec"), namespace)
            text = out.getvalue()
            logs = [dict(output_type="stream", name="stdout", text=text.splitlines(keepends=True))] if text else []
            cell.update(execution_count=number, outputs=logs)
        result.append(cell)
    meta = dict(kernelspec=dict(display_name="Python 3", language="python", name="python3"),
                language_info=dict(name="python", pygments_lexer="ipython3"))
    notebook = dict(cells=result, metadata=meta, nbformat=4, nbformat_minor=5)
    return (json.dumps(notebook, indent=1, ensure_ascii=False, allow_nan=False) + "\n").encode(), number


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, help="Local release ZIP or extracted dataset directory")
    parser.add_argument("--sha256", help="Expected ZIP SHA-256 or the SHA-256 of an extracted SHA256SUMS file")
    parser.add_argument("--output", type=Path, default=Path(NOTEBOOK), help="Lesson notebook path")
    parser.add_argument("--check", action="store_true", help="Re-execute trusted cells, compare bytes, do not write")
    args = parser.parse_args()
    if args.sha256 and not re.fullmatch(r"[0-9a-fA-F]{64}", args.sha256):
        parser.error("Expected 64 hexadecimal digits for --sha256")
    if args.output.is_symlink() or args.output.suffix != ".ipynb":
        parser.error("Choose a regular notebook path")
    if not args.check and args.output.exists():
        parser.error("Choose a new output file or use --check")
    if args.check and not args.output.is_file():
        parser.error("The notebook to check does not exist")
    sys.addaudithook(offline)
    data, number = render(args.input, args.sha256)
    if args.check:
        if args.output.read_bytes() != data:
            raise SystemExit("The notebook differs from a clean execution.")
    else:
        with args.output.open("xb") as stream:
            stream.write(data)
    print(json.dumps(dict(mode="checked" if args.check else "created", cells=len(CELLS),
                          code_cells=number, sha256=sha256(data).hexdigest())))


if __name__ == "__main__":
    main()
