#!/usr/bin/env python3
"""Explore FatePal's synthetic time windows with Hugging Face Datasets.

    python examples/load_birth_windows.py FPW-003 01:30
    python examples/load_birth_windows.py FPW-005 02:30 --json
    python examples/load_birth_windows.py --topic fold

Use --public to allow missing files to be fetched from two pinned Pages URLs.
Code is MIT. See experiments/window/NOTICE.md for CC BY 4.0 data credits.
"""
import argparse
from copy import deepcopy
from datetime import datetime, timedelta, timezone
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from urllib.request import build_opener, HTTPRedirectHandler, ProxyHandler


PAGES = "https://prcrecluse.github.io/fatepal/"
BASE = PAGES + "birth-time/"
FILES = {
    "windows.parquet": (26784, "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"),
    "observations.parquet": (80597, "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"),
}
INDEX_SHA256 = "0b82db1c1dce14137bfccd2ed92790c44a9d358394df217a7781bebbcf7c0524"
IDS = tuple(f"FPW-{n:03}" for n in range(1, 18))
TOPICS = ("all", "fold", "gap", "solar", "day-boundary", "solar-term",
          "clock-difference", "clock-split", "full-day")

# The published MCP 1.4.0 protocol includes these strings in its JSON receipts.
CODE = "https://github.com/PRCrecluse/fatepal/blob/main/experiments/window/"
DATASET = {
    "title": "FatePal Birth Time Windows", "version": "1.0.0", "synthetic": True,
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "credit": "FatePal contributors. Chart calculations and adapted readings use OpenFate.",
    "attribution": CODE + "NOTICE.md", "method": CODE + "reference/README.md",
    "observations": BASE + "observations.csv", "changes": BASE + "changes.jsonl",
    "sources": BASE + "SHA256SUMS", "index": BASE + "cases/index.json",
    "scope": "These examples deliberately exercise time boundaries. Counts describe only this sample. "
             "Traditional readings do not establish predictive accuracy.",
}
NUMBERING = (
    "Use number (1-based in UTC order) for chapter comparisons. The published CSV row, segment bounds "
    "and firstChange indices are zero-based within each case. A null firstChange means unchanged across "
    "all available rows of a comparable case."
)
GUIDE = (
    "month uses the engine clock, instantMonth compares the actual instant to the solar term. "
    "If termDifferences is nonempty, report both results. UNAVAILABLE leaves the cycle onset blank. "
    "Compare baziClock and ziweiClock separately."
)
NOTES = {
    "gap": "This clock label never occurred here. Do not infer a chart or silently move to another time.",
    "fold": "Keep each offset and UTC instant. A clock label alone cannot distinguish these observations.",
    "unique": "One UTC instant matches this published clock label.",
}


def _require(ok, message):
    if not ok:
        raise ValueError(message)


def _case_id(value):
    _require(isinstance(value, str) and value in IDS, "Choose FPW-001 through FPW-017.")
    return value


def _minute(value):
    _require(isinstance(value, str) and re.fullmatch(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]", value),
             "Use a local HH:MM time from 00:00 through 23:59.")
    return value


class _NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise ValueError("The pinned Pages URL redirected. Check the release.")


def _get(name):
    size, _ = FILES[name]
    url = BASE + "parquet/" + name
    opener = build_opener(ProxyHandler({}), _NoRedirect())
    with opener.open(url, timeout=30) as response:
        _require(response.status == 200 and response.geturl() == url, "Unexpected Pages response.")
        return response.read(size + 1)


def _inputs(directory, public):
    _require(isinstance(public, bool), "public must be a Boolean.")
    if directory is None and not public:
        directory = Path(__file__).resolve().parent.parent / "experiments/window/parquet"
    folder = Path(directory) if directory is not None else None
    if folder is not None:
        _require(not folder.exists() or folder.is_dir(), "Choose a local directory for the Parquet files.")
    data, missing = {}, []
    for name, (size, digest) in FILES.items():
        path = folder / name if folder is not None else None
        if path and (path.exists() or path.is_symlink()):
            _require(path.is_file() and not path.is_symlink(), f"Expected a regular file for {name}.")
            with path.open("rb") as source:
                raw = source.read(size + 1)
        elif public:
            raw = _get(name)
            if path:
                missing.append(path)
        else:
            raise FileNotFoundError(f"Missing {name}. Supply --data-dir or explicitly allow --public.")
        _require(len(raw) == size and sha256(raw).hexdigest() == digest, f"SHA-256 mismatch for {name}.")
        data[name] = raw
    # Validate both inputs before retaining any new downloads. Never replace a local file.
    for path in missing:
        path.parent.mkdir(exist_ok=True, parents=True)
        with path.open("xb") as stream:
            stream.write(data[path.name])
    return data


def _tables(data):
    from datasets import DownloadConfig, load_dataset

    # Give Datasets only the checked bytes, in a new local cache. In-memory tables
    # remain usable after the temporary Parquet and Arrow files have been removed.
    with TemporaryDirectory(prefix="fatepal-windows-") as tmp:
        tables = []
        for name in FILES:
            path = Path(tmp) / name
            path.write_bytes(data[name])
            tables.append(load_dataset(
                "parquet", data_files={"test": str(path)}, split="test", token=False,
                cache_dir=tmp, keep_in_memory=True,
                download_config=DownloadConfig(local_files_only=True, token=False, disable_tqdm=True),
            ))
        return tables


def _wire(value):
    # JS writes 120.0 as 120. These fixtures use at most four decimal places.
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, list):
        return [_wire(item) for item in value]
    if isinstance(value, dict):
        return {k: _wire(v) for k, v in value.items()}
    return value


def _serialize(value, *, pretty=False):
    options = {"indent": 2} if pretty else {"separators": (",", ":")}
    return json.dumps(value, ensure_ascii=False, allow_nan=False, **options) + "\n"


def _topics(w):
    src, clock, stats, values = w["input"], w["clock"], w["stats"], w["values"]
    start, end = src["from"], src["to"]
    selected = (
        clock["repeated"], clock["skipped"], src["solar"], end < start or start < "23:00" <= end,
        stats["termWarnings"] or len(values["year"]) > 1 or len(values["month"]) > 1,
        stats["clockWarnings"], stats["boundaryWarnings"], clock["wallMinutes"] == 1440,
    )
    return [topic for topic, yes in zip(TOPICS[1:], selected, strict=True) if yes]


def _bounds(src):
    start = datetime.fromisoformat(src["date"] + "T" + src["from"])
    end = datetime.fromisoformat(src["date"] + "T" + src["to"])
    if end < start:
        end += timedelta(days=1)
    return start, end


def _slots(case):
    start, end = _bounds(case["input"])
    clock = case["clock"]
    count = (end - start) // timedelta(minutes=1) + 1
    _require(count == clock["wallMinutes"] <= 1440, "Unexpected window length.")
    labels = [(start + timedelta(minutes=i)).isoformat(timespec="minutes") for i in range(count)]
    slots = {label[-5:]: (label, []) for label in labels}
    previous = ""
    for index, row in enumerate(case["rows"]):
        local, utc = row["local"], row["utc"]
        _require(local[-5:] in slots, "Local row is outside the window.")
        label, candidates = slots[local[-5:]]
        instant = datetime.fromisoformat(local + ":00" + row["offset"]).astimezone(timezone.utc)
        _require(row["row"] == index and utc > previous and local == label and
                 instant.isoformat().replace("+00:00", "Z") == utc, "Invalid row order or date.")
        _require(row["occurrence"] == len(candidates) + 1, "Invalid occurrence number.")
        candidates.append(row)
        previous = utc
    groups = [group for _, group in slots.values()]
    _require(all(len(g) == r["candidates"] for g in groups for r in g), "Wrong number of candidates.")
    _require(sum(not g for g in groups) == clock["skipped"] and
             sum(len(g) > 1 for g in groups) == clock["repeated"] and not clock["unsupported"],
             "Incomplete window or unsupported offset.")
    return slots


def _citation(case):
    key = case["id"]
    links = {lang: PAGES + prefix + "birth-time/#" + key
             for lang, prefix in [("en", ""), ("zh-CN", "zh-cn/"), ("zh-TW", "zh-tw/")]}
    return dict(id=key, version=DATASET["version"], calculator=links["en"], translations=links,
                json=BASE + "cases/" + key + ".json", sha256=sha256(_serialize(case).encode()).hexdigest(),
                source=DATASET["observations"], method=DATASET["method"], attribution=DATASET["attribution"],
                license=DATASET["license"], credit=DATASET["credit"])


class BirthWindows:
    """Two in-memory Datasets and the three corresponding MCP lookups."""

    def __init__(self, windows, observations):
        self.windows, self.observations = windows, observations
        joined = {key: [] for key in IDS}
        for r in observations:
            joined[_case_id(r["case"])].append(dict(r, number=r["row"] + 1))
        self._cases, self._slots, self._links = {}, {}, {}
        self._summaries = []
        for key, w in zip(IDS, windows, strict=True):
            src, clock, stats = w["input"], w["clock"], w["stats"]
            _require(w["id"] == key and w["version"] == DATASET["version"] and
                     stats["observations"] == len(joined[key]), "Window association failed.")
            topics = _topics(w)
            chapters = [dict(c, chapter=i % 13 + 1) for i, c in enumerate(w["chapters"])]
            case = _wire(dict(dataset=DATASET, numbering=NUMBERING, fieldGuide=GUIDE, id=key,
                              input=src, topics=topics, clock=clock, stats=stats, fields=w["values"],
                              segments=w["segments"], chapters=chapters, rows=joined[key]))
            self._cases[key] = case
            self._slots[key] = _slots(case)
            self._links[key] = _citation(case)
            self._summaries.append(dict(
                id=key, **{k: src[k] for k in ("date", "zone", "from", "to", "solar", "midnight")},
                topics=topics, wallMinutes=clock["wallMinutes"], skipped=clock["skipped"],
                repeated=clock["repeated"], observations=stats["observations"], stableFields=stats["stableFields"],
            ))
        # The official index incorporates all 17 serialized case digests. Checking
        # its bytes catches a bad join even if the grand total is unchanged.
        _require(sha256(self.index_json().encode()).hexdigest() == INDEX_SHA256,
                 "Joined tables differ from the published case index.")

    def find_birth_windows(self, topic="all"):
        """Return the matching windows. Coverage always refers to the full study."""
        _require(topic in TOPICS, "Unknown topic. Choose " + ", ".join(TOPICS) + ".")
        selected = [w for w in self._summaries if topic == "all" or topic in w["topics"]]
        cases = list(self._cases.values())
        coverage = dict(
            examples=len(cases), labels=sum(w["wallMinutes"] for w in self._summaries),
            skipped=sum(w["skipped"] for w in self._summaries),
            repeated=sum(w["repeated"] for w in self._summaries), observations=len(self.observations),
            unsupported=sum(len(w["clock"]["unsupported"]) for w in cases),
            segments=sum(len(w["segments"]) for w in cases),
            **{k: sum(w["stats"][k] for w in cases) for k in ("clockWarnings", "boundaryWarnings", "termWarnings")},
        )
        definitions = {
            "clock-difference": "The two displayed clocks differ by one or more seconds.",
            "clock-split": "The two clocks disagree on the day or two-hour branch.",
            "solar-term": "The year or month changes within this range or differs by clock convention.",
            "day-boundary": "The clock interval reaches 23:00 or crosses midnight, even if the local date is skipped.",
        }
        return dict(topic=topic, windows=deepcopy(selected), topics=list(TOPICS), dataset=DATASET.copy(),
                    coverage=coverage, definitions=definitions,
                    scope="Coverage totals describe all 17 windows. Topic filters may overlap. "
                          "Use compare_birth_window with one ID for exact fields and chapter changes.")

    def compare_birth_window(self, case_id):
        """Return all categorical values, segments and chapter-change positions."""
        case = self._cases[_case_id(case_id)]
        keys = ("id", "input", "topics", "clock", "stats", "fields", "segments", "chapters")
        return deepcopy(dict(**{k: case[k] for k in keys}, numbering=NUMBERING, fieldGuide=GUIDE,
                             scope=DATASET["scope"], citation=self._links[case_id]))

    def inspect_birth_minute(self, case_id, time):
        """Keep zero, one or both rows for an in-range HH:MM, with full dates."""
        slots = self._slots[_case_id(case_id)]
        _require(_minute(time) in slots, f"{time} is outside {case_id}. Only in-range labels can be gaps.")
        local, rows = slots[time]
        status = "gap" if not rows else "fold" if len(rows) > 1 else "unique"
        citation = dict(self._links[case_id], pointers=[f"/rows/{r['row']}" for r in rows], clockPointer="/clock")
        return deepcopy(dict(id=case_id, time=time, local=local, zone=self._cases[case_id]["input"]["zone"],
                             status=status, note=NOTES[status], rows=rows, numbering=NUMBERING, fieldGuide=GUIDE,
                             scope=DATASET["scope"], citation=citation))

    def case_json(self, case_id):
        """Rebuild one published case, including its final newline."""
        return _serialize(self._cases[_case_id(case_id)])

    def index_json(self):
        """Rebuild the published cases/index.json from the two tables."""
        return _serialize(dict(self.find_birth_windows(), numbering=NUMBERING, fieldGuide=GUIDE,
                               files=list(self._links.values())), pretty=True)


def load_birth_windows(directory=None, *, public=False, index=None):
    """Load the two verified tables.

    With no arguments, read the checkout. public=True fetches from the pinned
    URLs if no directory is given, or fills only missing files in that directory.
    Supply index to compare a local cases/index.json byte for byte.
    """
    data = _inputs(directory, public)
    library = BirthWindows(*_tables(data))
    if index is not None:
        expected = library.index_json().encode()
        with Path(index).open("rb") as source:
            _require(source.read(len(expected) + 1) == expected, "Local index differs from the two tables.")
    return library


def _interval(src):
    start, end = _bounds(src)
    return start.isoformat(timespec="minutes") + " to " + end.isoformat(timespec="minutes")


def _display(result):
    if "windows" in result:
        for w in result["windows"]:
            print(w["id"], _interval(w), w["zone"],
                  f"({w['observations']} rows, {w['skipped']} skipped, {w['repeated']} repeated)")
        return
    if "status" not in result:
        src, clock = result["input"], result["clock"]
        print(result["id"], _interval(src), src["zone"])
        print(f"{clock['wallMinutes']} local minutes, {clock['skipped']} skipped, "
              f"{clock['repeated']} repeated, {result['stats']['observations']} rows, "
              f"{len(result['segments'])} segments")
        for key, values in result["fields"].items():
            if values:
                print(key, " / ".join(values))
    else:
        print(result["id"], result["local"], result["zone"], result["status"])
        print(result["note"])
        for row in result["rows"]:
            print(f"#{row['number']} (row {row['row']})  {row['local']}{row['offset']} = {row['utc']}")
            print("  BaZi", row["year"], row["month"], row["day"], row["hour"],
                  "| Midheaven", row["mcSign"], "| Zi Wei date", row["ziweiDate"])
            print("  BaZi clock", row["baziClock"], "| Zi Wei clock", row["ziweiClock"])
            if row["clockDeltaSeconds"]:
                print(f"  Zi Wei minus BaZi {row['clockDeltaSeconds']:+d} s"
                      f" | day split {bool(row['daySplit'])} | hour split {bool(row['hourSplit'])}")
            if row["termDifferences"]:
                print("  Year and month at the instant", row["instantYear"], row["instantMonth"])
            if row["onsetStatus"] != "CALCULATED":
                print("  Cycle onset", row["onsetStatus"], row["onsetReason"])
    print(result["citation"]["json"])


def main(argv=None):
    cli = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    cli.add_argument("case_id", nargs="?", help="FPW-001 through FPW-017")
    cli.add_argument("time", nargs="?", help="local HH:MM within that window")
    cli.add_argument("--topic", choices=TOPICS, help="filter the window list")
    cli.add_argument("--json", action="store_true", help="emit the MCP structured content")
    cli.add_argument("--data-dir", "--cache-dir", type=Path, help="directory with both Parquet files")
    cli.add_argument("--index", type=Path, help="also check an existing local cases/index.json")
    cli.add_argument("--public", action="store_true", help="allow downloading missing pinned files")
    args = cli.parse_args(argv)
    if args.case_id is not None and args.topic:
        cli.error("--topic filters the list. Omit the case ID and time.")
    try:
        if args.case_id is not None:
            _case_id(args.case_id)
        if args.time is not None:
            _minute(args.time)
        library = load_birth_windows(args.data_dir, public=args.public, index=args.index)
        if args.time:
            result = library.inspect_birth_minute(args.case_id, args.time)
        elif args.case_id:
            result = library.compare_birth_window(args.case_id)
        else:
            result = library.find_birth_windows(args.topic or "all")
    except (ValueError, OSError, ImportError) as exc:
        cli.error(str(exc))
    if args.json:
        print(_serialize(result, pretty=True), end="")
    else:
        _display(result)


if __name__ == "__main__":
    os.environ.update(HF_HUB_OFFLINE="1", HF_DATASETS_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1",
                      HF_HUB_DISABLE_IMPLICIT_TOKEN="1", HF_DATASETS_DISABLE_PROGRESS_BARS="1")
    main()
