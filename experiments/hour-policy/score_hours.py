"""Measure exact placement sets on the 858 fixed FatePal hour requests. Python 3.9+.

The three reported weights describe the same sample. They are not population estimates.
The script only reads local files or standard input. See SCORING.md for format and credits.
"""
# SPDX-License-Identifier: MIT
import argparse
from collections import defaultdict
from hashlib import sha256
import json
from pathlib import Path
import sys

PIN = "4202c232298c0045299237b63ec43e73adcca762a0e82bd1dbc33e91fc31ca68"
VALID = {f"ZW-{month:02}-{hour:02}" for month in range(1, 13) for hour in range(12)}
POLICIES = ("unknown", "separate", "shared")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def distinct(pairs):
    values = dict(pairs)
    require(len(values) == len(pairs), "duplicate JSON key")
    return values


def invalid(_):
    raise ValueError("non-finite JSON number")


def encode(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)


def load(path):
    raw = path.read_bytes()
    require(sha256(raw).hexdigest() == PIN, "expected the unmodified 858-row mcp_checks.jsonl")
    rows = [json.loads(line) for line in raw.splitlines()]
    require(len(rows) == 858 and sum(r["frequency"] for r in rows) == 4032, "unexpected row count")
    return {r["id"]: r for r in rows}


def public_inputs(rows, language):
    """Emit the tool arguments and an outer join key. Keep labels and frequencies out."""
    for key, row in rows.items():
        args = json.loads(row["arguments_json"])
        args["language"] = language
        yield {"id": key, "arguments": args}


def read_predictions(stream, rows, rpc=False):
    found = {}
    initialized = False
    for i, line in enumerate(stream, 1):
        where = f"line {i}"
        require(len(line) <= 262144, where + " is too long")
        try:
            data = json.loads(line, object_pairs_hook=distinct, parse_constant=invalid)
        except (ValueError, RecursionError) as exc:
            raise ValueError(where + " is not an unambiguous JSON value") from exc
        require(type(data) is dict, where + " must be an object")
        key = data.get("id")
        if rpc:
            result = data.get("result")
            require(data.get("jsonrpc") == "2.0" and type(result) is dict and "error" not in data
                    and not result.get("isError"), where + " is not a successful reply")
            if type(key) is int and key == 1:
                require(i == 1 and "serverInfo" in result and not initialized, "unexpected initialization")
                initialized = True
                continue
            body = result.get("structuredContent")
            require(type(body) is dict and type(body.get("matches")) is list, where + " needs matches")
            matches = body["matches"]
            require(all(type(t) is dict and "id" in t for t in matches), where + " needs placement objects")
            candidates = [t["id"] for t in matches]
        else:
            require(set(data) == {"id", "matches"}, where + " needs only id and matches")
            candidates = data["matches"]
        require(type(key) is str and key in rows, where + " has unknown request ID")
        require(key not in found, where + " repeats a request ID")
        require(type(candidates) is list and all(type(v) is str and v in VALID for v in candidates),
                where + " needs a list of valid placement IDs")
        require(len(set(candidates)) == len(candidates), where + " repeats a placement")
        found[key] = set(candidates)
    require(found.keys() == rows.keys(), f"expected all {len(rows)} unique replies, got {len(found)}")
    return found


def original(row):
    # This is a deliberately simple baseline. No reference placement month is provided.
    branches = "子丑寅卯辰巳午未申酉戌亥"
    life, body = (branches.index(row[k]) for k in ("life", "body"))
    found = set()
    for hour in range(12):
        month = (life + hour - 2) % 12 + 1
        if (month + 1 + hour) % 12 != body:
            continue
        if row["wenchang"] and row["wenchang"] != branches[(10 - hour) % 12]:
            continue
        found.add(f"ZW-{month:02}-{hour:02}")
    require(len(found) == row["prior_count"], "unexpected prior placement count")
    return found


def ratio(wrong, n):
    return {"errors": wrong, "total": n, "error_rate": round(wrong / n, 8)}


def evaluate(rows, predictions, details=False):
    require(rows.keys() == predictions.keys(), "prediction keys changed")
    groups, policies, sizes = defaultdict(list), defaultdict(list), defaultdict(list)
    errors = []
    weighted = total = 0
    for key, row in rows.items():
        expected = set(row["matches"])
        returned = predictions[key]
        wrong = int(expected != returned)
        weighted += wrong * row["frequency"]
        total += row["frequency"]
        groups[row["group"]].append(wrong)
        policies[row["basis"]].append(wrong)
        sizes[str(row["count"])].append(wrong)
        if wrong:
            errors.append({"id": key, "missing": sorted(expected - returned), "extra": sorted(returned - expected)})
    require(len(groups) == 29 and set(policies) == set(POLICIES), "incomplete groups or policies")
    macro = sum(sum(s) / len(s) for s in groups.values()) / len(groups)
    def summarize(d):
        return {k: ratio(sum(v), len(v)) for k, v in sorted(d.items())}
    result = {
        "unit": "exact set of placement IDs",
        "table_sha256": PIN,
        "distinct_requests": ratio(len(errors), len(rows)),
        "expanded_calls": ratio(weighted, total),
        "mean_group_error_rate": round(macro, 8),
        "by_clock_policy": summarize(policies),
        "by_expected_count": summarize(sizes),
        "groups": summarize(groups),
    }
    if details:
        result["mistakes"] = errors
    return result


def baselines(rows, details=False):
    # Compare two reference strategies on precisely the same fixed inputs.
    ignore = {key: original(r) for key, r in rows.items()}
    apply = {key: {p for p in places if "子丑寅卯辰巳午未申酉戌亥"[int(p[-2:])] == rows[key]["hour_pillar"][-1]}
             for key, places in ignore.items()}
    return {label: evaluate(rows, guesses, details)
            for label, guesses in [("always_filter", apply), ("never_filter", ignore)]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("table", type=Path, help="path to the published mcp_checks.jsonl")
    choice = parser.add_mutually_exclusive_group(required=True)
    choice.add_argument("--inputs", action="store_true", help="write request IDs and arguments to stdout as JSONL")
    choice.add_argument("--baselines", action="store_true", help="compare two clock assumptions")
    choice.add_argument("--predictions", metavar="FILE", help="read predictions as JSONL, or - for stdin")
    choice.add_argument("--rpc", metavar="FILE", help="read MCP JSONL replies to the distinct requests, or -")
    parser.add_argument("--language", choices=["en", "zh-CN", "zh-TW"], help="language for --inputs, defaults to en")
    parser.add_argument("--details", action="store_true", help="add missing and extra placement IDs")
    args = parser.parse_args()
    if (args.language and not args.inputs) or (args.details and args.inputs):
        parser.error("--language only affects inputs. --details requires a scoring mode.")
    try:
        rows = load(args.table)
        if args.inputs:
            for line in public_inputs(rows, args.language or "en"):
                sys.stdout.buffer.write((encode(line) + "\n").encode("utf-8"))
            return
        if args.baselines:
            report = baselines(rows, args.details)
        else:
            filename = args.predictions if args.predictions is not None else args.rpc
            rpc = args.rpc is not None
            if filename == "-":
                answers = read_predictions(sys.stdin.buffer, rows, rpc)
            else:
                with open(filename, "rb") as stream:
                    answers = read_predictions(stream, rows, rpc)
            report = evaluate(rows, answers, args.details)
        print(json.dumps(report, indent=2, ensure_ascii=True, allow_nan=False, sort_keys=True))
    except (OSError, ValueError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
