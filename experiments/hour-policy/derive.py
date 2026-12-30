"""Derive, check or replay the published comparison inputs using only data/pairs.jsonl.

No chart engine, downloaded answer key or access to a Hub account is required to
derive the records. Run with Python 3.9 or later. See README.md for limitations.
"""
# SPDX-License-Identifier: MIT
from argparse import ArgumentParser
from collections import defaultdict
from datetime import datetime
from hashlib import sha256
import json
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
PAIRS = HERE.parents[1] / "data" / "pairs.jsonl"
TABLE = HERE / "mcp_checks.jsonl"
INPUT = "a53318b5febfc01f37f97406bf299eb55457762cf7c7b1a2d6975d7fececacb5"
OUTPUT = "4202c232298c0045299237b63ec43e73adcca762a0e82bd1dbc33e91fc31ca68"
SIGNS = "子丑寅卯辰巳午未申酉戌亥"
BASES = ("unknown", "separate", "shared")


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def lines(records):
    return b"".join((encode(row) + "\n").encode("utf-8") for row in records)


def check(condition, message):
    if not condition:
        raise ValueError(message)


def double_hour(clock):
    return ((datetime.fromisoformat(clock).hour + 1) // 2) % 12


def placements():
    """Enumerate the full month/hour grid in file order. No lunar conversion."""
    for month in range(1, 13):
        for hour in range(12):
            yield {
                "id": f"ZW-{month:02}-{hour:02}",
                "life": SIGNS[(month + 1 - hour) % 12],
                "body": SIGNS[(month + 1 + hour) % 12],
                "wenchang": SIGNS[(10 - hour) % 12],
                "hour": SIGNS[hour],
            }


def sources(pairs):
    """Make the comparison inputs and record the links between source pairs."""
    calls = defaultdict(list)
    roots = {pair["id"]: pair["id"] for pair in pairs}
    seen = {}

    def root(key):
        while roots[key] != key:
            roots[key] = roots[roots[key]]
            key = roots[key]
        return key

    for pair in pairs:
        key = pair["id"]
        for side, a, b in (("A", "left", "right"), ("B", "right", "left")):
            own, other = pair[a], pair[b]
            life, body = own["lifeBranch"], own["bodyBranch"]
            h = double_hour(own["ziweiClock"])
            check(h == double_hour(own["baziClock"]) == SIGNS.index(own["hour"][1]), key)
            # Join pairs connected by the same Life and Body clue. Give the
            # transitive component its smallest case ID, regardless of order.
            prev = seen.setdefault((life, body), key)
            low, high = sorted((root(prev), root(key)))
            roots[high] = low
            short = {"life": life, "body": body}
            for clues in (short, dict(short, wenchang=SIGNS[(10 - h) % 12])):
                for origin, source in (("own", own), ("swap", other)):
                    for basis in BASES:
                        args = dict(basis=basis, clues=clues, language="en", hourPillar=source["hour"])
                        name = f"{key}-{side}-{len(clues)}-{origin}-{basis}"
                        calls[encode(args)].append(name)
    check(len(seen) == 43, "unexpected number of observed Life/Body pairs")
    return calls, {key: root(key) for key in roots}


def derive(blob):
    check(sha256(blob).hexdigest() == INPUT, "unexpected version of Chart Pairs")
    pairs = [json.loads(line) for line in blob.splitlines()]
    grid = list(placements())
    calls, groups = sources(pairs)
    check(len(pairs) == 168 and len(set(groups.values())) == 29, "invalid groups")
    check(len(calls) == 858 and sum(map(len, calls.values())) == 4032, "invalid call counts")
    for n, (text, sources_for_id) in enumerate(sorted(calls.items()), 1):
        args = json.loads(text)
        clues = args["clues"]
        pool = [p for p in grid if all(p[k] == v for k, v in clues.items())]
        same = [p["id"] for p in pool if p["hour"] == args["hourPillar"][1]]
        check(len(pool) == 4 - len(clues) and len(same) <= 1, "unexpected ambiguity")
        apply = args["basis"] == "shared"
        kept = same if apply else [p["id"] for p in pool]
        verdict = "compatible-hour" if same else "incompatible-hour"
        pair_ids = sorted({s.split("-", 2)[1] for s in sources_for_id})
        pair_ids = ["FPX-" + i for i in pair_ids]
        roots = {groups[pair_id] for pair_id in pair_ids}
        check(len(roots) == 1, "one input spans multiple groups")
        yield dict(
            id=f"FPH-{n:03}", arguments_json=text, basis=args["basis"],
            life=clues["life"], body=clues["body"], wenchang=clues.get("wenchang"),
            hour_pillar=args["hourPillar"], applied=apply, status=verdict if apply else "keep-separate",
            prior_count=len(pool), same_branch=same, matches=kept, count=len(kept),
            pair_ids=pair_ids, group=roots.pop(), source_calls=sorted(sources_for_id),
            frequency=len(sources_for_id),
        )


def rpc(rows, language):
    yield {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
        "protocolVersion": "2025-11-25", "capabilities": {},
        "clientInfo": {"name": "fatepal-hour-study", "version": "1.2.0"},
    }}
    yield {"jsonrpc": "2.0", "method": "notifications/initialized"}
    for row in rows:
        args = json.loads(row["arguments_json"])
        args["language"] = language
        yield {"jsonrpc": "2.0", "id": row["id"], "method": "tools/call",
               "params": {"name": "compare_bazi_ziwei_hour", "arguments": args}}


def main():
    parser = ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--jsonl", action="store_true", help="write the whole derived reference to stdout")
    group.add_argument("--requests", action="store_true", help="write MCP requests without the labels")
    parser.add_argument("--language", choices=["en", "zh-CN", "zh-TW"], help="response language for --requests")
    args = parser.parse_args()
    if args.language and not args.requests:
        parser.error("--language requires --requests")
    rows = list(derive(PAIRS.read_bytes()))
    raw = lines(rows)
    check(sha256(raw).hexdigest() == OUTPUT, "derived bytes differ from the frozen release")
    if args.jsonl:
        sys.stdout.buffer.write(raw)
    elif args.requests:
        sys.stdout.buffer.write(lines(rpc(rows, args.language or "en")))
    else:
        check(TABLE.read_bytes() == raw, "reference differs from derived records")
        print("168 pairs, 336 sides, 4,032 calls, 858 distinct inputs, 29 groups")
        print(OUTPUT + "  " + TABLE.name)


if __name__ == "__main__":
    main()
