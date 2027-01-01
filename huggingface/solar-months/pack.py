# SPDX-License-Identifier: MIT
"""Pack the two offline Solar Months folders after verifying their manifests."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

DIST = Path(__file__).resolve().parents[2] / "dist"
SET = {
    "FatePal-Solar-Months-1.0.0": (68, ["index.html", "en.html", "zh-TW.html", "src/solar-cli.mjs",
                                       "data/recheck.csv", "web/solar-months/i18n/fr.json"]),
    "FatePal-Solar-Months-Data-1.0.0": (16, ["seconds.parquet", "boundaries.parquet",
                                             "pillar_pairs.parquet", "clock_replay.parquet"]),
}


def collect(name):
    folder = DIST / name
    if not folder.is_dir() or folder.is_symlink():
        raise ValueError("Build the folder first: " + name)
    paths = list(folder.rglob("*"))
    if any(p.is_symlink() for p in paths):
        raise ValueError("Unexpected symbolic link")
    items = {p.relative_to(folder).as_posix(): p.read_bytes() for p in paths if p.is_file()}
    count, required = SET[name]
    if len(items) != count or set(required + ["NOTICE.md", "README.md", "CITATION.cff"]) - items.keys():
        raise ValueError("Unexpected file list")
    hashes = "".join(sha256(v).hexdigest() + "  " + k + "\n"
                     for k, v in sorted(items.items()) if k != "SHA256SUMS")
    if hashes.encode() != items.get("SHA256SUMS"):
        raise ValueError("Contents do not match SHA256SUMS")
    return items


def pack(name, items):
    dest = DIST / (name + ".zip")
    with ZipFile(dest, "x") as result:
        for key, raw in sorted(items.items()):
            info = ZipInfo(name + "/" + key, date_time=(2026, 12, 31, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            result.writestr(info, raw, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(dest) as saved:
        if saved.testzip() or {k[len(name) + 1:]: saved.read(k) for k in saved.namelist()} != items:
            raise ValueError("ZIP readback")
    print(sha256(dest.read_bytes()).hexdigest() + "  " + dest.name)


if __name__ == "__main__":
    inputs = {n: collect(n) for n in SET}
    for n, files in inputs.items():
        pack(n, files)
