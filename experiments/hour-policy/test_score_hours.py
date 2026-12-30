"""Run with an unmodified mcp_checks.jsonl path. Uses the Python standard library."""
# SPDX-License-Identifier: MIT
from io import BytesIO
from pathlib import Path
import json
import subprocess
import sys
import unittest

SCORE = Path(__file__).resolve().with_name("score_hours.py")
TABLE = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else SCORE.with_name("mcp_checks.jsonl")
sys.path.insert(0, str(SCORE.parent))
import score_hours as score


def stream(values):
    return BytesIO(b"".join((score.encode(x)+"\n").encode() for x in values))


class Contract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = score.load(TABLE)
        cls.answers = [{"id": k, "matches": list(reversed(v["matches"]))} for k, v in cls.rows.items()]

    def cli(self, *args, data=b"", rejected=False):
        cp = subprocess.run([sys.executable, "-IB", str(SCORE), str(TABLE), *args],
                            input=data, capture_output=True, timeout=20)
        self.assertEqual(cp.returncode, 2 if rejected else 0)
        if rejected:
            self.assertFalse(cp.stdout)
            self.assertNotIn(b"Traceback", cp.stderr)
        return cp.stdout

    def test_arithmetic(self):
        report = json.loads(self.cli("--baselines", "--details"))
        self.assertEqual(set(report), {"always_filter", "never_filter"})
        for method, n, m, g in [("always_filter", 382, 1496, .36588102), ("never_filter", 191, 748, .18294051)]:
            result = report[method]
            self.assertEqual(result["distinct_requests"], score.ratio(n, 858))
            self.assertEqual(result["expanded_calls"], score.ratio(m, 4032))
            self.assertEqual(result["mean_group_error_rate"], g)
            self.assertEqual(len(result["mistakes"]), n)
            self.assertEqual(len(result["groups"]), 29)
            self.assertEqual(sum(v["total"] for v in result["by_clock_policy"].values()), 858)
            self.assertEqual(set(result["by_expected_count"]), {"0", "1", "2"})

    def test_projection(self):
        for language in ("en", "zh-CN", "zh-TW"):
            projected = [json.loads(s) for s in self.cli("--inputs", "--language", language).splitlines()]
            self.assertEqual(len(projected), 858)
            self.assertEqual(set(self.rows), {r["id"] for r in projected})
            for item in projected:
                self.assertEqual(set(item), {"id", "arguments"})
                self.assertEqual(item["arguments"], dict(json.loads(self.rows[item["id"]]["arguments_json"]),
                                                         language=language))

    def test_permutations(self):
        raw = stream(reversed(self.answers)).getvalue()
        report = json.loads(self.cli("--predictions", "-", "--details", data=raw))
        self.assertEqual(report["distinct_requests"]["errors"], 0)
        self.assertEqual(report["expanded_calls"]["errors"], 0)
        self.assertEqual(report["mean_group_error_rate"], 0)
        self.assertEqual(report["mistakes"], [])

    def test_known_missing_and_extra(self):
        bad = [dict(r, matches=["ZW-01-01"]) if r["id"] == "FPH-360" else
               dict(r, matches=["ZW-07-07"]) if r["id"] == "FPH-646" else r for r in self.answers]
        result = json.loads(self.cli("--predictions", "-", "--details", data=stream(bad).getvalue()))
        self.assertEqual(result["mistakes"], [
            {"id": "FPH-360", "missing": [], "extra": ["ZW-01-01"]},
            {"id": "FPH-646", "missing": ["ZW-01-01"], "extra": []}])
        self.assertEqual(result["expanded_calls"]["errors"], 4)
        self.assertEqual(result["by_clock_policy"]["separate"]["errors"], 0)
        self.assertEqual(result["groups"]["FPX-001"]["errors"], 2)

    def test_reject_incomplete(self):
        for raw in (b"", stream(self.answers[1:]).getvalue(), stream(self.answers + self.answers[:1]).getvalue()):
            with self.assertRaises(ValueError):
                score.read_predictions(BytesIO(raw), self.rows)
        self.cli("--predictions", "-", data=b"", rejected=True)

    def test_reject_ambiguous_input(self):
        for raw in (b'[]', b'raw', b'\xff', b'{"id":"FPH-001","id":"FPH-001","matches":[]}',
                    b'{"id":2,"matches":[]}', b'{"id":"FPH-001","matches":NaN}',
                    b'{"id":"FPH-001","matches":[],"labels":true}'):
            with self.assertRaises(ValueError):
                score.read_predictions(BytesIO(raw), self.rows)
        for candidates in (["ZW-01-01", "ZW-01-01"], ["ZW-13-01"], ["ZW-01-12"], [None], False, ["子"], "ZW-01-01", [{}]):
            with self.assertRaises(ValueError):
                score.read_predictions(stream([{"id": "FPH-001", "matches": candidates}]+self.answers[1:]), self.rows)
        self.cli("--inputs", "--details", rejected=True)
        self.cli("--baselines", "--language", "en", rejected=True)

    def test_rpc(self):
        init = {"id": 1, "jsonrpc": "2.0", "result": {"serverInfo": {}}}
        valid = [{"id": row["id"], "jsonrpc": "2.0", "result": {
            "structuredContent": {"matches": [{"id": k} for k in row["matches"]]}}}
            for row in self.answers]
        for batch in (valid, [init]+valid):
            result = score.read_predictions(stream(batch), self.rows, True)
            self.assertEqual(score.evaluate(self.rows, result)["distinct_requests"]["errors"], 0)
        for extra in ([init,init], [dict(valid[0], result={"isError": True})],
                      [dict(valid[0], error={"code": -32603})], [dict(valid[0], result={})]):
            with self.assertRaises(ValueError):
                score.read_predictions(stream(extra + valid[1:]), self.rows, True)


if __name__ == "__main__":
    unittest.main(argv=[sys.argv[0]], verbosity=2)
