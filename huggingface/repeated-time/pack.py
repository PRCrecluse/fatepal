# SPDX-License-Identifier: MIT
"""Package a clean FatePal Repeated Birth Times build using the Python standard library."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

STEM = 'FatePal-Repeated-Time-1.0.0'
ROOT = Path(__file__).resolve().parents[2] / 'dist'
DIRECTORY = ROOT / STEM


def pack():
    output = ROOT / (STEM + '.zip')
    if DIRECTORY.is_symlink() or not DIRECTORY.is_dir():
        raise ValueError('First run node scripts/repeated-time.mjs')
    paths = sorted(DIRECTORY.rglob('*'))
    if any(p.is_symlink() for p in paths):
        raise ValueError('The build must not contain symbolic links')
    files = {p.relative_to(DIRECTORY).as_posix(): p.read_bytes() for p in paths if p.is_file()}
    expected = sorted(sha256(body).hexdigest() + '  ' + name
                      for name, body in files.items() if name != 'SHA256SUMS')
    if sorted(files['SHA256SUMS'].decode('ascii').splitlines()) != expected:
        raise ValueError('Directory differs from the checked build')
    if len(files) != 55 or not all(key in files for key in (
            'index.html', 'data/README.md', 'guide/en.html', 'reports/zh-TW.html',
            'NOTICE.md', 'CITATION.cff', 'show.py', 'data/NOTICE.md')):
        raise ValueError('Incomplete study')
    with ZipFile(output, 'x', compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for name, body in sorted(files.items()):
            info = ZipInfo(STEM + '/' + name, (2026, 12, 30, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, body, ZIP_DEFLATED, compresslevel=9)
    with ZipFile(output) as archive:
        if archive.testzip() is not None or any(
                archive.read(STEM + '/' + name) != data for name, data in files.items()):
            raise ValueError('ZIP contents differ from build')
    print(sha256(output.read_bytes()).hexdigest() + '  ' + output.name)


if __name__ == '__main__':
    pack()
