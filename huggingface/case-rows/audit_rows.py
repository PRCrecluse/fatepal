"""Recheck the published offsets independently using SQL and nested Parquet lists."""
# SPDX-License-Identifier: MIT
import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import sqlite3
from zipfile import ZipFile

import pyarrow.parquet as pq


def verify(ok, why):
    if not ok:
        raise ValueError(why)


def run(data, location, archives):
    db = sqlite3.connect(":memory:")
    db.executescript("""
        CREATE TABLE mappings (
          name TEXT, endpoint TEXT, position INTEGER, chart TEXT,
          PRIMARY KEY (name, endpoint, position)
        );
        CREATE TABLE charts (
          endpoint TEXT, family TEXT, chart TEXT, PRIMARY KEY (endpoint, family)
        );
        CREATE TABLE projection (endpoint TEXT PRIMARY KEY, reduced TEXT);
        CREATE TABLE positions (
          chart TEXT, position INTEGER, palace TEXT, star TEXT,
          PRIMARY KEY (chart, position, star)
        );
    """)
    aliases = ("ziwei_borrowing", "house_placements")
    fields = {
        "pairs": ["id"], "rules": ["system", "rule"],
        "inputs": ["id", "side"], "evaluations": ["id", "side"],
        "endpoints": ["endpoint_id", "ziwei"],
        "ziwei_borrowing": ["chart_id", "aliases", "native_name", "auxiliary_stars"],
        "house_placements": ["chart_id", "aliases"],
    }
    wanted = {f"FPX-{i:03}-{s}" for i in range(1, 169) for s in "AB"}
    verify(set(data["records"]) == wanted and data["offset_base"] == 0, "Endpoint set")
    for table in data["order"]:
        entry = data["tables"][table]
        ds = data["datasets"][entry["collection"]]
        member = ds["folder"] + "/" + entry["file"]
        names = Path(member)
        verify(not names.is_absolute() and ".." not in names.parts, "Invalid member")
        if archives:
            filename = ds["url"].split("/")[-1]
            verify(Path(filename).name == filename and filename.endswith(".zip"), "Invalid file name")
            archive = (location / filename).read_bytes()
            verify(sha256(archive).hexdigest() == ds["sha256"], filename)
            with ZipFile(BytesIO(archive)) as z:
                buf = z.read(member)
        else:
            buf = (location / names).read_bytes()
        verify(sha256(buf).hexdigest() == entry["sha256"], member)
        rows = pq.ParquetFile(BytesIO(buf)).read(columns=fields.get(table, ["endpoint_id"])).to_pylist()
        verify(len(rows) == entry["rows"], member)
        for pos, row in enumerate(rows):
            if table in aliases:
                chart = row["chart_id"]
                # Expand every input on EVERY row, independent of contiguous chart groups.
                db.execute("""
                    INSERT INTO mappings
                    SELECT ?, value, ?, ? FROM json_each(?)
                """, (table, pos, chart, json.dumps(row["aliases"])))
                if table == "ziwei_borrowing":
                    db.executemany("INSERT INTO positions VALUES (?, ?, ?, ?)",
                                   [(chart, pos, row["native_name"], v["name"]) for v in row["auxiliary_stars"]])
                continue
            if table == "rules":
                keys = wanted
            elif table == "pairs":
                keys = [row["id"] + "-" + s for s in "AB"]
            elif table in ("inputs", "evaluations"):
                keys = [row["id"] + "-" + row["side"].upper()]
            else:
                keys = [row["endpoint_id"]]
            if table == "endpoints":
                db.execute("INSERT INTO projection VALUES (?, ?)",
                           (keys[0], json.dumps(row["ziwei"], sort_keys=True)))
            db.executemany("INSERT INTO mappings VALUES (?, ?, ?, NULL)",
                           [(table, k, pos) for k in keys])
    db.execute("INSERT INTO charts SELECT DISTINCT endpoint, name, chart FROM mappings WHERE chart IS NOT NULL")
    expected = {}
    for key, value in data["records"].items():
        for i, name in enumerate(data["order"]):
            start, size = value["offsets"][i], data["widths"][i]
            representative = value.get(dict(zip(aliases, ["ziwei", "houses"])).get(name))
            expected[(key, name)] = (start, start+size-1, size, representative)
    actual = {(e, n): (a, b, s, ch) for e, n, a, b, s, ch in db.execute("""
        SELECT endpoint, name, min(position), max(position), count(*), min(chart)
        FROM mappings GROUP BY endpoint, name
    """)}
    verify(actual == expected and len(actual) == 3360, "Source ranges")
    counts = db.execute("""
        SELECT count(*), sum(z.endpoint = z.chart AND w.endpoint = w.chart),
               count(distinct z.chart), count(distinct w.chart), sum(z.chart != w.chart)
        FROM charts z JOIN charts w USING(endpoint)
        WHERE z.family = 'ziwei_borrowing' AND w.family = 'house_placements'
    """).fetchone()
    verify(counts == (336, 88, 125, 288, 239), "Representative counts")
    merged = db.execute("""
        SELECT min(c.chart), max(c.chart) FROM projection p JOIN charts c USING(endpoint)
        WHERE family = 'ziwei_borrowing' GROUP BY p.reduced HAVING count(DISTINCT c.chart) > 1
    """).fetchall()
    verify(merged == [("FPX-022-A", "FPX-022-B")], "Projection collision")
    changes = db.execute("""
        SELECT a.star, a.position, a.palace, b.position, b.palace
        FROM positions a JOIN positions b USING(star)
        WHERE a.chart = 'FPX-022-A' AND b.chart = 'FPX-022-B' AND a.palace != b.palace
        ORDER BY a.position
    """).fetchall()
    verify([(n, i, j) for n, i, _, j, _ in changes] == [
        ("恩光", 504, 517), ("三台", 506, 519), ("天貴", 510, 523), ("八座", 512, 523)
    ], "Star movements")
    total = db.execute("SELECT count(*) FROM mappings").fetchone()[0]
    unique = db.execute("SELECT count(*) FROM (SELECT DISTINCT name, position FROM mappings)").fetchone()[0]
    verify((total, unique) == (174384, 121959), "Row coverage")
    db.close()
    return dict(ranges=len(actual), references=total, distinct_rows=unique, resolved=counts[0],
                direct_both=counts[1], ziwei=counts[2], natal=counts[3], different=counts[4],
                collapsed=merged, changed_stars=changes)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    base = cli.add_mutually_exclusive_group(required=True)
    base.add_argument("--archives", type=Path)
    base.add_argument("--data", type=Path)
    cli.add_argument("index", type=Path, help="Case Rows index.json")
    args = cli.parse_args()
    print(json.dumps(run(json.loads(args.index.read_bytes()), args.archives or args.data,
                         args.archives is not None), indent=2, ensure_ascii=False))
