# SPDX-License-Identifier: MIT
"""Offline verification with Datasets, independent interval searches and cross-table joins."""
import argparse
from bisect import bisect_right
from collections import Counter
from datetime import datetime, timedelta, timezone
from hashlib import sha256
import io
import json
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

os.environ.update(HF_HUB_OFFLINE="1", HF_DATASETS_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1")
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build import ROOT, PRIOR, COUNTS, KEYS, require, read, collect  # noqa: E402
from datasets import load_dataset, get_dataset_config_names, disable_progress_bars  # noqa: E402
from huggingface_hub import DatasetCard  # noqa: E402
import pyarrow.parquet as pq  # noqa: E402

ZONE8 = timezone(timedelta(hours=8))
CYCLE = ["甲乙丙丁戊己庚辛壬癸"[i % 10] + "子丑寅卯辰巳午未申酉戌亥"[i % 12] for i in range(60)]


def readback(folder, node):
    require(all(p.is_file() and not p.is_symlink() for p in folder.iterdir()), "files only")
    expected = collect(node)
    require({p.name: p.read_bytes() for p in folder.iterdir()} == expected, "bundle contents")
    for line in expected["SHA256SUMS"].decode().splitlines():
        digest, name = line.split("  ")
        require(sha256((folder / name).read_bytes()).hexdigest() == digest, name)
    card = DatasetCard.load(folder / "README.md").data.to_dict()
    require(card["license"] == "cc-by-4.0", "license")
    configs = {v["config_name"]: v for v in card["configs"]}
    require(list(configs) == list(COUNTS), "card configurations")
    require([k for k in configs if configs[k].get("default")] == ["boundaries"], "default")
    items = {}
    disable_progress_bars()
    with TemporaryDirectory() as temp:
        require(set(get_dataset_config_names(str(folder))) == set(COUNTS), "discovery")
        for key, count in COUNTS.items():
            table = load_dataset(str(folder), key, split="test", cache_dir=temp)
            exact = pq.read_table(io.BytesIO(expected[key + ".parquet"]), use_threads=False)
            require(exact.schema.equals(table.features.arrow_schema, check_metadata=False), "types")
            records = table.to_list()
            require(records == exact.to_pylist() and len(records) == count, key)
            items[key] = {tuple(row[k] for k in KEYS[key]): row for row in records}
            require(len(items[key]) == count, "keys")
        default = load_dataset(str(folder), split="test", cache_dir=temp)
        require(default.to_list() == list(items["boundaries"].values()), "unnamed load")
    return items


def intervals(rows):
    table = {}
    reference = {}
    minutes = {}
    for k, (key, r) in enumerate(rows.items()):
        y, n = key
        require((y, n) == (1901 + k // 12, 1 + k % 12), "edge order")
        require(r["longitude_deg"] == (315 + 30 * k) % 360, "longitude")
        require(r["term"] == "立春惊蛰清明立夏芒种小暑立秋白露寒露立冬大雪小寒"[n * 2 - 2:n * 2], "name")
        require(r["year_pillar"] == CYCLE[(y - 1984) % 60], "year")
        require(r["month_pillar"] == CYCLE[(k + 26) % 60], "month")
        require(r["terminal"] == (k == len(rows) - 1), "last")
        t = datetime.fromisoformat(r["start_utc"])
        require(t.utcoffset() == timedelta(0) and t == datetime.fromisoformat(r["table_time"]), "UTC")
        table[t] = r["month_pillar"]
        if r["skyfield_utc"] is None:
            require(all(r[x] is None for x in ("label_changes", "rounded_changes", "sky_minus_table_cs")),
                    "Model missing")
            continue
        sky = datetime.fromisoformat(r["skyfield_utc"])
        reference[sky] = r["month_pillar"]
        require(sky - t == timedelta(milliseconds=r["sky_minus_table_cs"] * 10), "delta")
        for m in {x.replace(second=0, microsecond=0) for x in (t, sky)}:
            require(m not in minutes, "overlapping probes")
            minutes[m] = key, t, sky
        for test, flag in ((0, "label_changes"), (30, "rounded_changes")):
            start = min(t, sky).replace(second=test, microsecond=0)
            lo, hi = sorted((t, sky))
            occurs = (lambda z: lo <= z < hi) if test == 0 else (lambda z: lo < z <= hi)
            require(r[flag] == any(occurs(start + timedelta(minutes=h)) for h in (0, 1)), flag)
    require(len(table) == 2377 and len(reference) == 961 and len(minutes) == 982, "intervals")

    def lookup(grid):
        times = sorted(grid)
        require(list(grid) == times, "time order")
        def at(moment):
            k = bisect_right(times, moment) - 1
            return grid[times[k]] if 0 <= k < len(times) - 1 else None
        return at
    return lookup(table), lookup(reference), minutes


def seconds(rows, left, right, minutes):
    counts, floor = Counter(), Counter()
    changes = set()
    for m, (key, t, sky) in minutes.items():
        for i in range(60):
            moment = m + timedelta(seconds=i)
            r = rows[moment.strftime("%Y-%m-%dT%H:%M:%SZ"),]
            a, b = left(moment), right(moment)
            require(a and r["table_month"] == a and r["skyfield_month"] == b, "labels")
            require(key == (r["solar_year"], r["month_number"]), "join")
            require(r["second"] == i and t + timedelta(seconds=r["table_delta_s"]) == moment, "sec")
            require(sky + timedelta(milliseconds=r["sky_delta_cs"] * 10) == moment, "centisec")
            code = "table_only" if b is None else "same" if b == a else "different"
            require(code == r["status"], "outcome")
            counts[code] += 1
            if code == "different":
                changes.add(key)
            if not i:
                floor[code] += 1
    require(counts == {"same": 57863, "different": 1004, "table_only": 53}, "second counts")
    require(floor == {"same": 963, "different": 18, "table_only": 1}, "zero seconds")
    require(len(changes) == 623, "changed edges")
    return counts


def pairs(rows):
    src = ROOT / "experiments" / "pillars"
    old = {v["id"]: v for v in map(json.loads, (src / "lookups.jsonl").read_text("utf-8").splitlines())}
    old_roles = {(v["day_stem"], v["target_stem"]): v for v in read(src / "ten-gods.csv")}
    rules = {
        "CLASH": "子午 丑未 寅申 卯酉 辰戌 巳亥",
        "COMBINATION_2": "子丑 寅亥 卯戌 辰酉 巳申 午未",
        "COMBINATION_HALF": "申子 子辰 亥卯 卯未 寅午 午戌 巳酉 酉丑",
        "PUNISHMENT": "子卯 辰辰 午午 酉酉 亥亥",
        "DESTRUCTION": "子酉 丑辰 寅亥 卯午 巳申 未戌",
        "HARM": "子未 丑午 寅巳 卯辰 申亥 酉戌",
    }
    counts = Counter()
    for day in CYCLE:
        for month in CYCLE:
            row = rows[day, month]
            stored = old[row["lookup"]]
            p = old_roles[day[0], month[0]]
            require(stored["day"] == day[0] and stored["pillar"] == month, "pillar index")
            require(row["relation"] == p["relationship_from_day"], "direction")
            require(row["same_polarity"] == (p["same_polarity"] == "true"), "polarity")
            require(row["day_phase"] == p["day_element"] and row["month_phase"] == p["target_element"], "phase")
            require(stored["visible"] == p["ten_god"] == row["visible_role"], "visible")
            stems = [x["stem"] for x in stored["hidden"]]
            labels = [x["label"] for x in stored["hidden"]]
            require(stems[0] == row["principal"] and labels[0] == row["principal_role"], "principal")
            require(stems == row["hidden_stems"] and labels == row["hidden_roles"], "hidden")
            key = day[1] + month[1]
            tests = [k for k, v in rules.items() if key in v.split() or key[::-1] in v.split()]
            require(row["branch_tests"] == tests, key)
            counts[len(tests)] += 1
    require(counts == {0: 1950, 1: 1550, 2: 100}, "pairs")
    return counts


def replay(rows, comparisons, left, right):
    readings, ref = (read(PRIOR / x) for x in ("readings.csv", "reference.csv"))
    counts = Counter()
    for k, r in rows.items():
        raw = readings[r["reading_row"] - 1]
        check = ref[r["reference_row"] - 1]
        require(k == (raw["id"], raw["time"], raw["side"], raw["profile"]), "archived keys")
        require(k[:3] == (check["id"], check["time"], check["side"]), "reference keys")
        require(r["time_zone"] == raw["zone"] == check["zone"], "location")
        require(r["utc"] == raw["utc"] == check["utc"], "matched instant")
        ts = datetime.fromisoformat(r["utc"])
        local = ts.astimezone(timezone(timedelta(seconds=r["offset_s"])))
        require(local.strftime("%Y-%m-%dT%H:%M") == r["local_date"] + "T" + r["local_minute"], "clock")
        require(r["selected_clock"] == raw["bazi_clock"], "original fields")
        wall = datetime.fromisoformat(r["selected_clock"]).replace(tzinfo=ZONE8)
        a, b = left(wall), left(ts)
        col = "civil_pillars" if k[-1] == "civil_00" else "solar_pillars"
        require(a == raw["pillars"].split()[1] == r["archived_month"] == r["wall_table_month"], "wall")
        require(b == check[col].split()[1] == right(ts) == r["instant_table_month"] == r["skyfield_month"],
                "reference")
        require(r["day_pillar"] == raw["pillars"].split()[2], "fixed pillar")
        early, late = (comparisons[r["day_pillar"], x] for x in (a, b))
        changed = r["month_changed"]
        require(changed == (a != b), "month shift")
        for field in ("visible_role", "principal_role", "branch_tests"):
            require((early[field] != late[field]) == changed, "evidence")
        require(early["visible_role"] == r["archived_role"] and late["visible_role"] == r["instant_role"], "role")
        if changed:
            counts[k[0]] += 1
    require(counts == {"FPX-049": 240, "FPX-053": 240}, "changed profiles")
    return counts


def verify(folder, node):
    t = readback(folder.resolve(), node)
    a, b, minutes = intervals(t["boundaries"])
    results = dict(configs=COUNTS, total=sum(COUNTS.values()),
                   probes=seconds(t["seconds"], a, b, minutes),
                   relations=pairs(t["pillar_pairs"]),
                   month_changes=replay(t["clock_replay"], t["pillar_pairs"], a, b))
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    print(json.dumps(verify(args.directory, args.node), indent=2))
