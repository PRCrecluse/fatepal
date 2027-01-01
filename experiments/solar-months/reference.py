# SPDX-License-Identifier: MIT
"""Bracket 961 solar longitudes without the production term table.

Requires the pinned environment in verification/requirements.txt.
The reference clock is Skyfield's UTC model, including its own leap-second table.
No network, machine zone or JS output is used to obtain the crossing times.
"""
from contextlib import closing
from datetime import datetime, timezone
from hashlib import sha256
from importlib.metadata import distribution
from pathlib import Path
import argparse

import numpy as np
from skyfield.api import load, load_file
from skyfield.framelib import ecliptic_frame

HERE = Path(__file__).resolve().parent
OUTPUT = HERE / "skyfield.csv"
BSP = distribution("skyfield-data").locate_file("skyfield_data/data/de421.bsp")
DIGEST = "a20a7139da04cbc462454634918e9a9ca69127044e2cc9d4f9c16e238d2deedc"
UTC = timezone.utc


def positions():
    assert sha256(BSP.read_bytes()).hexdigest() == DIGEST
    ts = load.timescale(builtin=True)
    with closing(load_file(str(BSP))) as de:
        # January belongs to the solar year opened by the previous February.
        indices = np.arange(80 * 12 + 1)
        year = 1973 + indices // 12
        slot = indices % 12
        longitude = (315 + 30 * slot) % 360
        first = ts.utc(year + (slot == 11), (slot + 1) % 12 + 1, 1)
        earth, sun = de["earth"], de["sun"]

        def error(seconds):
            at = first + seconds / 86400
            apparent = earth.at(at).observe(sun).apparent()
            value = apparent.frame_latlon(ecliptic_frame)[1].degrees
            return (value - longitude + 180) % 360 - 180

        # Solar motion is monotone throughout each of these short brackets.
        lo = np.zeros(len(year))
        hi = lo + 13 * 86400
        assert np.all(error(lo) < 0) and np.all(error(hi) >= 0)
        for _ in range(29):
            mid = (lo + hi) / 2
            earlier = error(mid) < 0
            lo, hi = np.where(earlier, mid, lo), np.where(earlier, hi, mid)
        assert np.all(error(lo) < 0) and np.all(error(hi) >= 0)
        assert max(hi - lo) < 0.003
        instant = first + (lo + hi) / (2 * 86400)
        time_strings = instant.utc_iso(places=2)
        for year_no, n, degree, stamp in zip(year, slot, longitude, time_strings):
            # The 0.01 s field records the numerical fit, not observational accuracy.
            moment = datetime.fromisoformat(stamp.replace("Z", "+00:00"))
            assert moment.tzinfo == UTC
            yield f"{year_no},{n + 1},{degree},{stamp}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Replace the reference CSV")
    args = parser.parse_args()
    values = list(positions())
    assert len(values) == 961
    data = ("solar_year,month_number,longitude_deg,skyfield_utc\n" +
            "\n".join(values) + "\n").encode("ascii")
    if args.write:
        OUTPUT.write_bytes(data)
    assert OUTPUT.read_bytes() == data
    print(len(values), "bracketed crossings", sha256(data).hexdigest())


if __name__ == "__main__":
    main()
