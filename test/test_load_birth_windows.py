"""Offline checks for examples/load_birth_windows.py. No live download is tested."""
import argparse
from collections import Counter
from contextlib import redirect_stdout, redirect_stderr
from datetime import datetime, timedelta
from hashlib import sha256
from io import BytesIO, StringIO
import json
import os
from pathlib import Path
import subprocess
from shutil import which
import sys
from tempfile import TemporaryDirectory
from unittest.mock import patch


HERE = Path(__file__).resolve().parents[1]


def deny_network(event, args):
    if event in {"socket.getaddrinfo", "socket.connect", "socket.sendto", "socket.gethostbyname"}:
        raise AssertionError("No network access is permitted during the offline checks")


def fails(call, error=ValueError):
    try:
        call()
    except error:
        return
    raise AssertionError("Invalid input was accepted")


def transport(reader, source, tmp):
    """Exercise the actual --public branch with fixed responses and a network guard."""
    known = {f"https://prcrecluse.github.io/fatepal/birth-time/parquet/{name}": (source / name).read_bytes()
             for name in ["windows.parquet", "observations.parquet"]}
    calls = []
    mode = "ok"

    def answer(url, timeout):
        assert timeout > 0 and url in known
        calls.append(url)
        raw = known[url]
        active = url.endswith("/observations.parquet")
        if active and mode == "hash":
            raw = raw[:-1] + bytes([raw[-1] ^ 1])
        if active and mode == "extra":
            raw += b"x"
        if active and mode == "short":
            raw = raw[:-3]
        response = BytesIO(raw)
        response.status = 500 if active and mode == "http" else 200
        response.geturl = lambda: "https://example.invalid/" if active and mode == "redirect" else url
        return response

    cache = tmp / "cache"
    with patch.object(reader, "build_opener") as opener:
        opener.return_value.open.side_effect = answer
        with patch.object(reader, "_tables", side_effect=AssertionError("Unverified bytes reached Datasets")):
            for mode in ("hash", "short", "extra", "redirect", "http"):
                fails(lambda: reader.load_birth_windows(cache, public=True))
                assert not cache.exists()
        mode = "ok"
        calls.clear()
        output = StringIO()
        with redirect_stdout(output):
            reader.main(["--public", "--cache-dir", str(cache), "FPW-003", "01:30", "--json"])
        assert list(known) == calls
        assert {f.name for f in cache.iterdir()} == {"windows.parquet", "observations.parquet"}
        calls.clear()
        cached = reader.load_birth_windows(cache)
        assert json.loads(output.getvalue()) == cached.inspect_birth_minute("FPW-003", "01:30")
        assert reader.load_birth_windows(cache, public=True).index_json() == cached.index_json()
        fails(lambda: reader.load_birth_windows(tmp / "missing"), FileNotFoundError)
        fake = cache / "windows.parquet"
        fake.write_bytes(b"keep this existing file")
        fails(lambda: reader.load_birth_windows(cache, public=True))
        assert not calls and fake.read_bytes() == b"keep this existing file"
        bad_index = tmp / "wrong.json"
        bad_index.write_bytes(b"{}")
        fails(lambda: reader.load_birth_windows(source, index=bad_index))
        with redirect_stderr(StringIO()):
            for args in [["FPW-003", "1:30"], ["FPW-999"], ["FPW-005", "--topic", "gap"]]:
                fails(lambda: reader.main(["--public", *args]), SystemExit)
        assert not calls
    return {"mockedUrls": list(known), "liveRequests": 0, "cacheReplayRequests": 0,
            "rejectedResponses": ["hash", "short", "extra", "redirect", "http"]}


def compare_mcp(root, node, queries, documents):
    """Use the checked-out stdio server. Compare text and structured fields separately."""
    messages = [{"jsonrpc": "2.0", "id": 0, "method": "initialize", "params": {
        "protocolVersion": "2025-11-25", "capabilities": {},
        "clientInfo": {"name": "python-windows-check", "version": "1.0.0"}}},
        {"jsonrpc": "2.0", "method": "notifications/initialized"}]
    for i, (tool, args, _) in enumerate(queries, 1):
        messages.append({"jsonrpc": "2.0", "id": i, "method": "tools/call",
                         "params": {"name": tool, "arguments": args}})
    body = "".join(json.dumps(item) + "\n" for item in messages)
    runtime = which(node)
    if not runtime:
        raise FileNotFoundError("Install Node.js 20 or later or specify its path with --node.")
    result = subprocess.run([str(Path(runtime).absolute()), "src/mcp.mjs"], cwd=root, env={"PATH": os.defpath},
                            input=body.encode(), capture_output=True, timeout=150, check=True)
    replies = iter(result.stdout.splitlines())
    version = json.loads(next(replies))["result"]["serverInfo"]["version"]
    assert version == "1.4.0"
    counts = Counter()
    digest = sha256()
    for i, ((tool, args, expected), line) in enumerate(zip(queries, replies, strict=True), 1):
        reply = json.loads(line)
        assert reply["id"] == i and "result" in reply, (i, tool, args)
        item = reply["result"]
        assert not item.get("isError"), (tool, args)
        text = item["content"][0]["text"]
        actual = item["structuredContent"]
        assert json.loads(text) == actual, (tool, args)
        if tool != "compare_window_chapter":
            assert actual == expected, (tool, args)
            assert text == json.dumps(expected, ensure_ascii=False, separators=(",", ":")), (tool, args)
        else:
            # The tables contain chapter positions and row fields, not generated prose.
            study = documents[args["id"]]
            for side in ("first", "second"):
                row = study["rows"][args[side] - 1]
                assert all(actual[side][k] == row[k] for k in actual[side]
                           if k not in {"parts", "title", "evidence"}), (args, side)
            chapter = next(c for c in study["chapters"] if c["system"] == args["system"]
                           and c["chapter"] == args["chapter"])
            assert actual["chapterId"] == chapter["id"]
            assert actual["citation"]["pointers"] == [
                f"/rows/{args['first'] - 1}", f"/rows/{args['second'] - 1}",
                f"/chapters/{study['chapters'].index(chapter)}"]
            reading, evidence = ("english", "englishEvidence") if args["language"] == "en" else ("reading", "evidence")
            # Row 1 is the immediate successor to row 0, so a change here is the first change.
            if args["first"] == 1 and args["second"] == 2:
                assert actual["changed"] == {"reading": chapter["firstChange"][reading] == 1,
                                             "evidence": chapter["firstChange"][evidence] == 1}
        counts[tool] += 1
        digest.update((text + "\n").encode())
    return dict(version=version, calls=dict(counts), responseTextSHA256=digest.hexdigest())


def audit(reader, options, tmp):
    source = options.root / "experiments/window/parquet"
    from datasets import load_dataset
    with patch("datasets.load_dataset", wraps=load_dataset) as loader:
        data = reader.load_birth_windows(source, index=options.index)
        assert len(loader.call_args_list) == 2
        for invoke in loader.call_args_list:
            kw = invoke.kwargs
            assert invoke.args == ("parquet",) and kw["token"] is False and kw["split"] == "test"
            assert kw["download_config"].local_files_only and kw["download_config"].token is False
            assert Path(kw["data_files"]["test"]).is_absolute()
    assert len(data.windows) == 17 and len(data.observations) == 1841
    index = json.loads(data.index_json())
    assert len(index["files"]) == len(index["windows"]) == 17
    docs, queries, counts, times = {}, [], Counter(), Counter()
    for topic in index["topics"]:
        queries.append(("find_birth_windows", {"topic": topic}, data.find_birth_windows(topic)))
    for summary, link in zip(index["windows"], index["files"], strict=True):
        cid = summary["id"]
        raw = data.case_json(cid).encode()
        assert sha256(raw).hexdigest() == link["sha256"] and cid == link["id"]
        if options.index:
            assert raw == (options.index.parent / f"{cid}.json").read_bytes()
        study = docs[cid] = json.loads(raw)
        overview = data.compare_birth_window(cid)
        queries.append(("compare_birth_window", {"id": cid}, overview))
        start = datetime.fromisoformat(summary["date"] + "T" + summary["from"])
        observed = []
        for i in range(summary["wallMinutes"]):
            stamp = start + timedelta(minutes=i)
            label = stamp.strftime("%H:%M")
            result = data.inspect_birth_minute(cid, label)
            queries.append(("inspect_birth_minute", {"id": cid, "time": label}, result))
            status = result["status"]
            counts[status] += 1
            assert result["local"] == stamp.isoformat(timespec="minutes")
            assert len(result["rows"]) == {"gap": 0, "unique": 1, "fold": 2}[status]
            assert result["citation"]["pointers"] == [f"/rows/{r['row']}" for r in result["rows"]]
            for row in result["rows"]:
                assert row["number"] == row["row"] + 1 and row == study["rows"][row["row"]]
                observed.append(row["row"])
                times[row["utc"]] += 1
                counts["differentUtcDate"] += int(row["utc"][:10] != row["local"][:10])
        assert sorted(observed) == list(range(summary["observations"]))
        if observed:
            for language in ("en", "zh"):
                queries.append(("compare_window_chapter", dict(id=cid, first=1, second=2,
                               system="bazi", chapter=4, language=language), None))
    for cid in ("FPW-003", "FPW-004"):
        queries.append(("compare_window_chapter", dict(id=cid, first=11, second=32, system="ziwei",
                                                        chapter=1, language="zh"), None))
    assert counts == dict(unique=1697, gap=1551, fold=72, differentUtcDate=638)
    assert len(times) == 1716 and sum(times.values()) == 1841 and sum(n > 1 for n in times.values()) == 90
    ny = data.inspect_birth_minute("FPW-003", "01:30")
    assert [(r["row"], r["offset"], r["utc"], r["mcSign"]) for r in ny["rows"]] == [
        (10, "-04:00", "2021-11-07T05:30:00Z", "Taurus"), (31, "-05:00", "2021-11-07T06:30:00Z", "Gemini")]
    assert all(r["month"] == "戊戌" and r["instantMonth"] == "己亥" and r["cycleStart"] == "" for r in ny["rows"])
    ny["rows"].clear()
    assert len(data.inspect_birth_minute("FPW-003", "01:30")["rows"]) == 2
    assert data.inspect_birth_minute("FPW-011", "00:00")["local"] == "2024-03-01T00:00"
    assert data.inspect_birth_minute("FPW-005", "02:30")["status"] == "gap"
    assert data.inspect_birth_minute("FPW-012", "12:00")["rows"] == []
    full = docs["FPW-014"]
    assert full["rows"][0]["lifeBranch"] == full["rows"][-1]["lifeBranch"]
    assert len(full["fields"]["lifeBranch"]) == 12 and len(full["segments"]) == 36
    assert len(data.windows) == 17 and data.windows[5]["stats"]["stableChapters"] is None
    assert not data.windows.cache_files and not data.observations.cache_files
    for key in ("FPW-000", "FPW-018", "FPW-001\n", "../FPW-003", "fpw-003", None, 3):
        fails(lambda: data.compare_birth_window(key))
    for label in ("1:30", "25:00", "23:60", "01:20:00", "01:10", "02:30", "01:30\n", "０１:３０", "", None):
        fails(lambda: data.inspect_birth_minute("FPW-003", label))
    fails(lambda: data.find_birth_windows("unknown"))
    rows = list(data.observations)
    for key, value in [("case", "FPW-018"), ("row", 1), ("local", "2024-03-01T22:45"),
                       ("offset", "+08:15"), ("occurrence", 2), ("candidates", 2), ("day", "甲子")]:
        altered = [{**rows[0], key: value}, *rows[1:]]
        fails(lambda: reader.BirthWindows(data.windows, altered))
    report = dict(cases=len(docs), labels=3320, counts=dict(counts), observations=sum(times.values()),
                  uniqueUTC=len(times), sharedUTC=sum(n > 1 for n in times.values()),
                  comparedLocalJsonFiles=18 if options.index else 0,
                  indexSha256=sha256(data.index_json().encode()).hexdigest(),
                  parquet={k: sha256((source / k).read_bytes()).hexdigest() for k in reader.FILES},
                  transport=transport(reader, source, tmp))
    if options.mcp:
        report["mcp"] = compare_mcp(options.root, options.node, queries, docs)
    return report


def main():
    if not __debug__:
        raise RuntimeError("Enable Python assertions")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=HERE)
    parser.add_argument("--index", type=Path, help="also check the generated index and all 17 sibling case files")
    parser.add_argument("--mcp", action="store_true", help="compare the local Node MCP server via stdio")
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    sys.addaudithook(deny_network)
    with TemporaryDirectory() as temp:
        os.environ.update(HF_HOME=temp, HF_HUB_OFFLINE="1", HF_DATASETS_OFFLINE="1", DO_NOT_TRACK="1",
                          HF_HUB_DISABLE_TELEMETRY="1", HF_HUB_DISABLE_IMPLICIT_TOKEN="1",
                          HF_DATASETS_DISABLE_PROGRESS_BARS="1")
        sys.path.insert(0, str(HERE / "examples"))
        import load_birth_windows as reader
        print(json.dumps(audit(reader, args, Path(temp)), indent=2))


if __name__ == "__main__":
    main()
