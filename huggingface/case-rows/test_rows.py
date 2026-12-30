"""Check all public citations, selected raw values and rejected joins."""
# SPDX-License-Identifier: MIT
from argparse import ArgumentParser
from copy import deepcopy
from pathlib import Path
import json
import sys
import unittest

import case_rows as calc
import audit_rows


class SourceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.src = calc.Sources(root, zipped)
        cls.data = calc.build(cls.src)
        cls.example = calc.citation(cls.data, "FPX-025-B")

    def test_index(self):
        path = calc.HERE / "index.json"
        if not path.exists():
            path = calc.HERE.parent.parent / "web/case-rows/index.json"
        self.assertEqual(path.read_bytes(), (calc.encode(self.data) + "\n").encode())
        example = calc.HERE / "FPX-025-B.json"
        if example.exists():
            self.assertEqual(json.loads(example.read_bytes()), self.example)

    def test_all_ranges(self):
        observed = audit_rows.run(self.data, root, zipped)
        self.assertEqual(observed["ranges"], 3360)
        self.assertEqual(observed["distinct_rows"], 121959)
        self.assertEqual(observed["references"], 174384)
        for key, item in self.data["records"].items():
            cite = calc.citation(self.data, key)
            self.assertEqual(cite["input"], item["input"])
            self.assertEqual(sum(s["length"] for s in cite["sources"]), 519)
            self.assertEqual(len(cite["sources"]), 10)
            for s in cite["sources"]:
                self.assertEqual(s["last"], s["offset"] + s["length"] - 1)
                self.assertLess(s["last"], len(self.src.tables[s["table"]]))

    def test_raw_files(self):
        sample = self.example
        for source in sample["sources"]:
            table, n = source["table"], source["offset"]
            row = calc.select_row(self.src, sample, table, n)["row"]
            self.assertEqual(row, json.loads(json.dumps(row, allow_nan=False)))
            for field, value in self.src.tables[table][n].items():
                self.assertEqual(value, row[field])
        self.assertEqual(self.src.raw("inputs", 49)["side"], "b")
        self.assertEqual(self.src.raw("ziwei_borrowing", 0)["source_names"], ["天機", "太陰"])
        self.assertEqual(self.src.raw("house_placements", 240)["body"], "Sun")
        self.assertEqual(self.data["records"]["FPX-025-B"]["changes"], 6)

    def test_omitted_stars(self):
        a = self.src.raw("endpoints", 42)
        b = self.src.raw("endpoints", 43)
        self.assertEqual(a["ziwei"], b["ziwei"])
        self.assertNotEqual(a["placement_date"], b["placement_date"])
        self.assertIn("恩光", [s["name"] for s in self.src.raw("ziwei_borrowing", 517)["auxiliary_stars"]])
        self.assertEqual(self.data["stats"]["merged_by_projection"], [["FPX-022-A", "FPX-022-B"]])

    def test_clocks_and_missing_values(self):
        inputs = self.src.tables["inputs"]
        self.assertEqual(sum(x["clock_delta_seconds"] == 1 for x in inputs), 11)
        self.assertEqual(inputs[51]["bazi_clock"], "2000-02-29T02:57:15")
        self.assertEqual(inputs[51]["ziwei_clock"], "2000-02-29T02:57:16")
        missing = [r for r in self.src.tables["birth_seconds"] if r["onset"] is None]
        self.assertEqual(len(missing), 240)
        self.assertTrue(all(r["reason"] == "PILLAR_TERM_BOUNDARY_MISMATCH" for r in missing))
        self.assertEqual(sorted({x["endpoint_id"] for x in missing}),
                         ["FPX-049-A", "FPX-049-B", "FPX-053-A", "FPX-053-B"])

    def test_wrong_side_or_row(self):
        for key in ("FPX-025", "FPX-025-C", "FPX-169-A", "FPX-001-A\n"):
            with self.assertRaises(ValueError):
                calc.citation(self.data, key)
        for offset in (-1, 12, 576):
            with self.assertRaises(ValueError):
                calc.select_row(self.src, self.example, "ziwei_borrowing", offset)

    def test_duplicate_or_partial_alias(self):
        rows = self.src.tables["ziwei_borrowing"]
        ids = set(self.data["records"])
        for mutation in ("different", "partial", "duplicate", "interleaved"):
            altered = deepcopy(rows[:12]) + rows[12:]
            if mutation == "different":
                altered[1]["aliases"] = []
            elif mutation == "interleaved":
                altered[0], altered[12] = altered[12], altered[0]
            else:
                for r in altered[:12]:
                    r["aliases"] = r["aliases"][:1] if mutation == "partial" else r["aliases"] * 2
            with self.assertRaises(ValueError):
                calc.aliases(altered, 12, ids)

    def test_changed_source_rejected(self):
        bad = deepcopy(self.data)
        bad["records"]["FPX-025-B"]["offsets"][8] = 576
        with self.assertRaisesRegex(ValueError, "Source ranges"):
            audit_rows.run(bad, root, zipped)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    base = parser.add_mutually_exclusive_group(required=True)
    base.add_argument("--data", type=Path)
    base.add_argument("--archives", type=Path)
    args = parser.parse_args()
    root, zipped = args.archives or args.data, args.archives is not None
    unittest.main(argv=[sys.argv[0]], verbosity=2)
