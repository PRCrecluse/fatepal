# SPDX-License-Identifier: MIT
"""Build an offline, multilingual copy of the static lookup. Python 3.11+."""
import argparse
import hashlib
import io
from pathlib import Path
import posixpath
import re
import zipfile

ROOT = Path(__file__).resolve().parents[2]
LANGS = ("en", "zh-CN", "zh-TW", "ja", "ko", "id", "vi", "pt-BR", "es", "fr", "de", "it")
PREFIX = "FatePal-Pillar-Lookup-1.1.0"
PUBLIC = "https://prcrecluse.github.io/fatepal/"
CREDIT = "https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt"
INTRO = """FatePal Pillar Index 1.0.0 and Data Guide | Reader 1.1.0
Open pillar-index/index.html for English. Use the language menu for the other editions.
Unzip the whole folder first. Results, language switching, the 693 cases and exports
work without a network connection. Open datasets/index.html for the 15-table guide,
27 selected examples and a comparison of five rows. Links to full Parquet files, the location-aware
tool, other products, licenses and online references may require an internet connection.
The dedicated lookup uses a fixed offset of UTC+08:00 and 120 degrees east. Every time is
sampled at second zero. It cannot identify the unique birth date of a person.

简体中文请打开 zh-cn/pillar-index/index.html。请先完整解压，再使用语言菜单。
繁體中文請開啟 zh-tw/pillar-index/index.html。請先完整解壓縮，再使用語言選單。
在資料指南中，選取 intervals 即可比對兩種計時方式。
本工具固定使用 UTC+08:00、東經 120°，每分鐘取整秒 00。同一組四柱可對應多個日期。

Software under MIT. See LICENSE.
Pillar Index data and documentation under CC BY 4.0. See attribution.txt.
The guide includes examples from six CC BY 4.0 datasets and Four Pillars Checks
under MIT. See NOTICE.md, data/checks/LICENSE and the credits in each dataset link.
FatePal contributors. The examples select columns and add descriptions and counts.
https://creativecommons.org/licenses/by/4.0/
https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0
"""


def location(lang):
    return ("" if lang == "en" else lang.lower() + "/") + "pillar-index/"


def collect(site):
    files = {
        "START.txt": INTRO.encode(),
        "LICENSE": (ROOT / "LICENSE").read_bytes(),
        "NOTICE.md": (ROOT / "NOTICE.md").read_bytes(),
        "data/checks/LICENSE": (ROOT / "data/checks/LICENSE").read_bytes(),
        "attribution.txt": (ROOT / "huggingface/pillar-index/attribution.txt").read_bytes(),
    }
    extras = ("pillar-index/additional.csv", "pillar-index/summary.json",
              "datasets/catalog.json", "datasets/overlap.json")
    for name in extras:
        files[name] = (site / name).read_bytes()
    pages = [location(lang).replace("pillar-index", product)
             for lang in LANGS for product in ("pillar-index", "datasets")]
    links = {PUBLIC + base: base + "index.html" for base in pages}
    links.update({PUBLIC + k: k for k in (*extras, *(base + "index.md" for base in pages))})
    links[CREDIT] = "attribution.txt"
    for base in pages:
        raw = (site / base / "index.html").read_text(encoding="utf-8")

        # Only visitor links are local. Retain the canonical URL, JSON-LD,
        # checksum pins and the original code blocks when viewed offline.
        def local(match):
            origin, sep, fragment = match[2].partition("#")
            if origin not in links:
                return match[0]
            return match[1] + posixpath.relpath(links[origin], base) + sep + fragment + '"'

        raw = re.sub(r'(<a\b[^>]*?\bhref=")([^"]+)"', local, raw)
        if raw.count('hreflang=') < 2 * len(LANGS):
            raise ValueError(f"Missing languages in {base}")
        files[base + "index.html"] = raw.encode()
        files[base + "index.md"] = (site / base / "index.md").read_bytes()
    files["SHA256SUMS"] = "".join(
        f"{hashlib.sha256(data).hexdigest()}  {name}\n" for name, data in sorted(files.items())
    ).encode()
    return files


def build(site):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as out:
        for name, data in sorted(collect(site).items()):
            entry = zipfile.ZipInfo(PREFIX + "/" + name, (2026, 12, 30, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            out.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    return buf.getvalue()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New ZIP file")
    parser.add_argument("--site", type=Path, default=ROOT / "dist/site", help="Static site build")
    args = parser.parse_args()
    payload = build(args.site)
    with args.output.open("xb") as fh:
        fh.write(payload)
    print(hashlib.sha256(payload).hexdigest(), args.output)
