# Dataset FatePal mana yang sesuai dengan pertanyaan Anda?

Bandingkan sepuluh dataset terbuka tentang BaZi, Zi Wei Dou Shu, dan astrologi Barat. Periksa baris yang Anda perlukan sebelum mengunduh seluruh tabel.

Pilih perhitungan yang ingin Anda periksa, lihat baris data sumbernya, lalu jalankan contoh dengan Python atau Hugging Face Datasets. Semua contoh menggunakan data rekaan.

[Panduan dataset](https://prcrecluse.github.io/fatepal/id/datasets/) · [Kode sumber](https://github.com/PRCrecluse/fatepal) · [Unduh daftar rujukan semua tabel](https://prcrecluse.github.io/fatepal/datasets/catalog.json) · [Edisi sebelumnya dengan 7 set data](https://github.com/PRCrecluse/fatepal/blob/repeated-time-v1.0.0/web/datasets/catalog.json) · [Versi lama dengan 6 dataset](https://github.com/PRCrecluse/fatepal/raw/timing-data-v1.0.0/web/datasets/catalog.json)

[English](https://prcrecluse.github.io/fatepal/datasets/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/datasets/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/datasets/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/datasets/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/datasets/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/datasets/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/datasets/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/datasets/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/datasets/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/datasets/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/datasets/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/datasets/index.md)

10 dataset · 31 tabel pada bagian test · 2.008.589 baris di seluruh tabel

Beberapa tabel memakai bagan yang sama. Semua kemunculan bagan itu ikut dihitung dalam jumlah baris. Data uji perangkat lunak ini tidak dapat membuktikan ketepatan ramalan.

[Bagaimana menelusuri satu bagan ke sepuluh tabel sumber?](https://prcrecluse.github.io/fatepal/id/case-rows/) · FPX-025-B

FatePal Pillar Index · [Cari tanggal dan waktu dari Empat Pilar BaZi, 1900–2099 · 120° BT · UTC+08:00 · Tanpa waktu musim panas](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Periksa 5 baris sumber](https://prcrecluse.github.io/fatepal/id/datasets/#intervals)

[Mengapa pilar jam yang sama bisa menyisakan dua kemungkinan atau tidak satu pun?](https://prcrecluse.github.io/fatepal/id/datasets/#mcp_checks) · [Unduh seluruh 10 set data · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [dataset-guide-v1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/dataset-guide-v1.0.0)

## Telusuri pertanyaan

- [Apa yang berubah jika hari baru dimulai pukul 23:00?](https://prcrecluse.github.io/fatepal/id/datasets/#pairs) · `pairs`
- [Apakah program menerima masukan yang hanya berisi tiga pilar?](https://prcrecluse.github.io/fatepal/id/datasets/#checks) · `checks`
- [Jika dicatat per menit, ada berapa pengamatan dalam satu rentang waktu?](https://prcrecluse.github.io/fatepal/id/datasets/#windows) · `windows`
- [Di New York, pukul 01:30 terjadi dua kali. Baris ini mencatat yang mana?](https://prcrecluse.github.io/fatepal/id/datasets/#observations) · `observations`
- [Mengapa waktu mulai siklus belum bisa dihitung meski bagan sudah tersedia?](https://prcrecluse.github.io/fatepal/id/datasets/#inputs) · `inputs`
- [Berapa banyak bagan yang belum bisa dinilai untuk pola Zheng Guan?](https://prcrecluse.github.io/fatepal/id/datasets/#rules) · `rules`
- [Apakah hasil penilaian berubah saat batas pergantian hari digeser?](https://prcrecluse.github.io/fatepal/id/datasets/#evaluations) · `evaluations`
- [Mengapa dua pencarian dalam rentang 21 menit menghasilkan 41 kecocokan?](https://prcrecluse.github.io/fatepal/id/datasets/#pillar_reverse) · `pillar_reverse`
- [Bisakah istana tanpa bintang utama tetap memiliki transformasi sendiri?](https://prcrecluse.github.io/fatepal/id/datasets/#ziwei_borrowing) · `ziwei_borrowing`
- [Mengapa Saturnus berpindah dari rumah ke-7 ke rumah ke-6 saat sistemnya diganti?](https://prcrecluse.github.io/fatepal/id/datasets/#house_placements) · `house_placements`
- [Cukupkah tahun untuk menentukan siklus sepuluh tahunan?](https://prcrecluse.github.io/fatepal/id/datasets/#endpoints) · `endpoints`
- [Mengapa selisih satu detik bisa memajukan awal siklus hampir satu jam?](https://prcrecluse.github.io/fatepal/id/datasets/#birth_seconds) · `birth_seconds`
- [Apakah transformasi sebuah bintang selalu sama di setiap periode?](https://prcrecluse.github.io/fatepal/id/datasets/#ziwei_layers) · `ziwei_layers`
- [Apakah aspek Venus masih dalam batas toleransi 6°?](https://prcrecluse.github.io/fatepal/id/datasets/#transit_aspects) · `transit_aspects`
- [Kedua cara menghasilkan 123 menit. Berapa menit yang sama?](https://prcrecluse.github.io/fatepal/id/datasets/#intervals) · `intervals`
- [Bisakah dua jam berbeda menghasilkan posisi Kehidupan dan Tubuh yang sama?](https://prcrecluse.github.io/fatepal/id/datasets/#hours) · `hours`
- [Apa yang terjadi jika pilar jam pada dua bagan ditukar?](https://prcrecluse.github.io/fatepal/id/datasets/#side_checks) · `side_checks`
- [Kapan pilar jam BaZi dapat mempersempit pilihan dalam Zi Wei?](https://prcrecluse.github.io/fatepal/id/datasets/#mcp_checks) · `mcp_checks`
- [Apakah BaZi dan Zi Wei memakai waktu yang sama hingga hitungan detik?](https://prcrecluse.github.io/fatepal/id/datasets/#clock_settings) · `clock_settings`
- [Bagaimana cara menemukan pengaturan untuk satu sisi pasangan?](https://prcrecluse.github.io/fatepal/id/datasets/#clock_references) · `clock_references`
- [Apakah ketiga bagan berubah ketika jam dimundurkan?](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_comparisons) · `repeat_comparisons`
- [Menit mana yang muncul dua kali saat jam dimundurkan?](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_windows) · `repeat_windows`
- [Pukul 01:00 yang mana yang dipakai dalam bagan?](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_readings) · `repeat_readings`
- [Mengapa tanda asenden berubah padahal jam menunjukkan waktu yang sama?](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_reference) · `repeat_reference`
- [Di mana Wen Chang jika bulan dan cabang jam diketahui?](https://prcrecluse.github.io/fatepal/id/datasets/#placements) · `placements`
- [Bisakah posisi Kehidupan dan Tubuh menentukan jam?](https://prcrecluse.github.io/fatepal/id/datasets/#life_body) · `life_body`
- [Pilihan mana yang tersisa bila posisi Wen Chang ditambahkan?](https://prcrecluse.github.io/fatepal/id/datasets/#triplets) · `triplets`
- [Dua kolom mana yang dapat membedakan semua 144 susunan?](https://prcrecluse.github.io/fatepal/id/datasets/#observation_pairs) · `observation_pairs`
- [Kapan ketiga petunjuk harus digunakan bersama?](https://prcrecluse.github.io/fatepal/id/datasets/#minimal_triples) · `minimal_triples`
- [Bisakah bulan penempatan berubah meskipun cabang jam sama?](https://prcrecluse.github.io/fatepal/id/datasets/#palace_reference) · `palace_reference`
- [Perubahan apa yang memindahkan Wen Chang?](https://prcrecluse.github.io/fatepal/id/datasets/#palace_charts) · `palace_charts`

## FatePal Chart Pairs · Pasangan bagan

Versi `1.2.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/HOURS.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Ekstrak arsip lengkap terlebih dahulu. Setiap folder memuat deskripsi data, ketentuan lisensi, dan nilai pemeriksaan untuk tiap berkas.

[Tabel awal pasangan bagan · 1.0.0](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-chart-pairs.md.in) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Apa yang berubah jika hari baru dimulai pukul 23:00?

Pada FPX-001, waktu kelahiran tetap pukul 23:55. Menggeser batas pergantian hari mengubah pilar hari dan tanggal yang dipakai untuk menempatkan bintang dalam Zi Wei Dou Shu.

Sepasang bagan yang hanya berbeda dalam satu pengaturan.

[pairs](https://prcrecluse.github.io/fatepal/id/datasets/#pairs) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/compare/)

- Berkas · `fatepal-chart-pairs/test.parquet`
- Jumlah baris 168 · Bagian data `test` · Konfigurasi `default`
- Kolom pencarian · `id`
- Nama kolom · `id`, `topic`, `a`, `b`, `zone`, `guide`, `version`, `changedInputs`, `left`, `right`, `changed`, `stable`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `id` = `FPX-001`
- `a.time` = `23:55`
- `changedInputs` = `["midnight"]`
- `left.day` = `癸亥`
- `right.day` = `甲子`
- `left.ziweiDate` = `2024-02-29`
- `right.ziweiDate` = `2024-03-01`

**Hal yang perlu diperiksa** · Bandingkan masukan dan hasil kedua bagan sebelum menyimpulkan bahwa perbedaan itu berasal dari cara menghitung waktu.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "3806248de9c9e48d10a5fe0d3d9f7309b5751c7500e4346aa7e6aadcbd0a9679"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "id",
    "a.time",
    "changedInputs",
    "left.day",
    "right.day",
    "left.ziweiDate",
    "right.ziweiDate",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Bisakah dua jam berbeda menghasilkan posisi Kehidupan dan Tubuh yang sama?

Jika Kehidupan di 丑 dan Tubuh di 卯, cabang 丑 memilih ZW-01-01, sedangkan 未 memilih ZW-07-07. Jika Wen Chang di 酉, pilihan kedua gugur.

Satu susunan yang sudah diketahui diuji dengan satu dari 12 cabang jam.

[hours](https://prcrecluse.github.io/fatepal/id/datasets/#hours) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-025-A) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Berkas · `fatepal-chart-pairs/hours.parquet`
- Jumlah baris 1.728 · Bagian data `test` · Konfigurasi `hours`
- Kolom pencarian · `id`
- Nama kolom · `id`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `probePillar`, `probeBranch`, `offset`, `result`, `selected`, `withWenchang`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 14**

- `id` = `ZW-01-01-01`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `乙丑`
- `result` = `original`
- `selected` = `ZW-01-01`
- `withWenchang` = `ZW-01-01`

**Baris 20**

- `id` = `ZW-01-01-07`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `辛未`
- `result` = `alternative`
- `selected` = `ZW-07-07`
- `withWenchang` = `null`

**Baris 15**

- `id` = `ZW-01-01-02`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `probePillar` = `丙寅`
- `result` = `none`
- `selected` = `null`
- `withWenchang` = `null`

**Hal yang perlu diperiksa** · Batang langit pada pilar uji hanya contoh. Pengujian ini memeriksa cabang jam sehingga tidak dapat memastikan batang hari.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("hours.parquet").resolve(strict=True)
digest = "350d7654f1a91ea876c27063a058ec9659002e59ed9ae2a74960ff7dbe967b1a"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "id",
    "life",
    "body",
    "wenchang",
    "probePillar",
    "result",
    "selected",
    "withWenchang",
]
for i in [13, 19, 14]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Apa yang terjadi jika pilar jam pada dua bagan ditukar?

Pada FPX-025, pukul 01:04 menurut jam setempat menjadi 00:31:26 menurut waktu Matahari sejati. Pilar jam berubah dari 癸丑 ke 壬子. Dengan asumsi batas yang sama, keduanya tidak cocok setelah ditukar.

Satu sisi dari sepasang bagan, diuji dengan pilar jam sendiri dan pilar jam sisi lain.

[side_checks](https://prcrecluse.github.io/fatepal/id/datasets/#side_checks) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-025-A) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb) · [FPX-025-B](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-025-B)

- Berkas · `fatepal-chart-pairs/side_checks.parquet`
- Jumlah baris 336 · Bagian data `test` · Konfigurasi `side_checks`
- Kolom pencarian · `id`
- Nama kolom · `id`, `pair`, `side`, `topic`, `solar`, `dayBoundary`, `baziClock`, `ziweiClock`, `deltaSeconds`, `ziweiDate`, `pillars`, `hourPillar`, `printedOK`, `clockOK`, `placement`, `month`, `hour`, `life`, `body`, `wenchang`, `aligned`, `crossPillar`, `crossed`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 49**

- `id` = `FPX-025-A`
- `baziClock` = `2024-02-29T01:04:00`
- `ziweiClock` = `2024-02-29T01:04:00`
- `hourPillar` = `癸丑`
- `crossPillar` = `壬子`
- `aligned` = `ZW-01-01`
- `crossed` = `null`

**Baris 50**

- `id` = `FPX-025-B`
- `baziClock` = `2024-02-29T00:31:26`
- `ziweiClock` = `2024-02-29T00:31:26`
- `hourPillar` = `壬子`
- `crossPillar` = `癸丑`
- `aligned` = `ZW-01-00`
- `crossed` = `null`

**Hal yang perlu diperiksa** · Kolom crossed kosong jika tidak ada susunan yang cocok dengan asumsi tersebut. Kedua bagan sumber tetap tersedia.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("side_checks.parquet").resolve(strict=True)
digest = "671d372eaba5f32389e9b7e7c18b8f650cec655afe7063ac1a13d958c26ca461"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "baziClock",
    "ziweiClock",
    "hourPillar",
    "crossPillar",
    "aligned",
    "crossed",
]
for i in [48, 49]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Kapan pilar jam BaZi dapat mempersempit pilihan dalam Zi Wei?

Untuk Istana Kehidupan di 丑, Tubuh di 卯, dan pilar jam 壬子, kedua kandidat tetap ada bila batas jam belum diketahui (FPH-646) atau berbeda (FPH-074). Jika batasnya dianggap sama (FPH-360), keduanya gugur.

Satu kombinasi argumen yang unik untuk alat pembanding beserta hasil yang diharapkan.

[mcp_checks](https://prcrecluse.github.io/fatepal/id/datasets/#mcp_checks) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-025-A) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/hour_checks.ipynb)

- Berkas · `fatepal-chart-pairs/mcp_checks.parquet`
- Jumlah baris 858 · Bagian data `test` · Konfigurasi `mcp_checks`
- Kolom pencarian · `id`
- Nama kolom · `id`, `group`, `pair_ids`, `source_calls`, `frequency`, `arguments_json`, `basis`, `life`, `body`, `wenchang`, `hour_pillar`, `status`, `applied`, `matches`, `same_branch`, `prior_count`, `count`

#### Mengapa pilar jam yang sama bisa menyisakan dua kemungkinan atau tidak satu pun?

Istana Kehidupan di 丑, Tubuh di 卯, pilar jam yang diuji 壬子 · [丑 + 卯](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#pair)

Batas periode jam pada kedua bagan

- Belum diketahui · [`FPH-646`](https://prcrecluse.github.io/fatepal/id/datasets/#FPH-646) · Kombinasi yang tersisa 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-07-07)
- Berbeda · [`FPH-074`](https://prcrecluse.github.io/fatepal/id/datasets/#FPH-074) · Kombinasi yang tersisa 2 · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-01-01), [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-07-07)
- Sama · [`FPH-360`](https://prcrecluse.github.io/fatepal/id/datasets/#FPH-360) · Kombinasi yang tersisa 0 · Tidak ada yang cocok

Pertahankan kedua kemungkinan. Cabang jam hanya dapat menyingkirkan kandidat jika kedua bagan memakai batas waktu yang sama.

Dua cabang jam yang mungkin adalah 丑 dan 未. Jika batasnya sama, 子 tidak cocok dengan keduanya.

Dari 858 masukan berbeda, penyaringan tanpa syarat menurut cabang jam menghasilkan 382 himpunan yang keliru. Perbandingan ini memakai aturan dan data sintetis.

[Nilai 858 permintaan · ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/experiments/hour-policy)

#### Telusuri permintaan alat hingga ke bagan asal

Pilih satu dari 336 bagan sintetis. Ubah petunjuk, sumber pilar jam, atau asumsi batas jam. Hasil diambil dari catatan pengujian.

- [FPX-025-A](https://prcrecluse.github.io/fatepal/id/datasets/#trace=FPX-025-A-2-swap-shared)
- [FPX-009-B](https://prcrecluse.github.io/fatepal/id/datasets/#trace=FPX-009-B-2-swap-shared)
- [FPX-049-A](https://prcrecluse.github.io/fatepal/id/datasets/#trace=FPX-049-A-2-swap-shared)

Di sini batas jam dianggap sama sehingga cabang jam juga harus cocok.

Jika batas jam belum diketahui atau berbeda, pertahankan semua kandidat yang sesuai dengan petunjuk.

Nomor baris dimulai dari 1. Pilih nama tabel untuk membuka panduan. Berkas JSON mencantumkan baris yang tepat.

[Unduh catatan untuk semua 336 bagan · JSON](https://prcrecluse.github.io/fatepal/datasets/case-traces.json) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/TRACE.md)

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 646**

- `id` = `FPH-646`
- `basis` = `unknown`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Baris 74**

- `id` = `FPH-074`
- `basis` = `separate`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `["ZW-01-01","ZW-07-07"]`
- `status` = `keep-separate`
- `group` = `FPX-001`
- `frequency` = `2`

**Baris 360**

- `id` = `FPH-360`
- `basis` = `shared`
- `life` = `丑`
- `body` = `卯`
- `hour_pillar` = `壬子`
- `prior_count` = `2`
- `matches` = `[]`
- `status` = `incompatible-hour`
- `group` = `FPX-001`
- `frequency` = `2`

**Hal yang perlu diperiksa** · Di antara 4.032 panggilan awal terdapat argumen berulang. Saat menilai per kelompok, satukan baris dengan nilai group yang sama.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("mcp_checks.parquet").resolve(strict=True)
digest = "153f69d732c29f6d6f55c81d0d9096bb0008e078c73a137ec34097d4a308a248"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 858
fields = [
    "id",
    "basis",
    "life",
    "body",
    "hour_pillar",
    "prior_count",
    "matches",
    "status",
    "group",
    "frequency",
]
for i in [645, 73, 359]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Four Pillars Checks · Validasi input Empat Pilar

Versi `1.0.0` · [MIT](https://opensource.org/license/mit) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/cards/fatepal-four-pillars-checks.md.in) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669`

### Apakah program menerima masukan yang hanya berisi tiga pilar?

FP-013 hanya memuat tiga pilar. Pemeriksaan format gagal sehingga program berhenti sebelum memeriksa pilar bulan dan pilar jam.

Satu masukan teks beserta hasil validasinya.

[checks](https://prcrecluse.github.io/fatepal/id/datasets/#checks) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/data/four-pillars/)

- Berkas · `fatepal-four-pillars-checks/test.parquet`
- Jumlah baris 48 · Bagian data `test` · Konfigurasi `default`
- Kolom pencarian · `id`
- Nama kolom · `id`, `synthetic`, `category`, `title`, `input`, `pillars`, `ok`, `exit_code`, `failed`, `skipped`, `expected_month`, `expected_hour`, `note`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 13**

- `id` = `FP-013`
- `input` = `壬午 庚戌 壬申`
- `ok` = `false`
- `failed` = `["format"]`
- `skipped` = `[]`
- `expected_month` = `null`
- `expected_hour` = `null`

**Hal yang perlu diperiksa** · Bedakan pemeriksaan yang dilewati dari pemeriksaan yang sudah dijalankan dan gagal.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("test.parquet").resolve(strict=True)
digest = "2c140bb7427b9d41c79316d2f1c57c6c268cab6649c114fb962595928a1d4c0d"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 48
fields = [
    "id",
    "input",
    "ok",
    "failed",
    "skipped",
    "expected_month",
    "expected_hour",
]
for i in [12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Birth Time Windows · Rentang waktu kelahiran

Versi `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/windows/fields.md.in) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Birth-Time-Windows.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `a21f4aa55ce0dd7abe89c5ea7ec9344f22c7caf67e0c8c26bc57079867aed2ab`

### Jika dicatat per menit, ada berapa pengamatan dalam satu rentang waktu?

Pada FPW-003, jam di New York menunjukkan 21 waktu berbeda jika dibaca per menit. Ketika jam dimundurkan, setiap menit itu terulang sehingga ada 42 baris pengamatan.

Satu rentang waktu setempat beserta pengaturan dan ringkasan hasil perhitungan.

[windows](https://prcrecluse.github.io/fatepal/id/datasets/#windows) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Berkas · `fatepal-birth-time-windows/windows.parquet`
- Jumlah baris 17 · Bagian data `test` · Konfigurasi `windows`
- Kolom pencarian · `id`
- Nama kolom · `id`, `version`, `input`, `clock`, `stats`, `segments`, `chapters`, `values`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 3**

- `id` = `FPW-003`
- `input.date` = `2021-11-07`
- `input.zone` = `America/New_York`
- `input.from` = `01:20`
- `input.to` = `01:40`
- `clock.wallMinutes` = `21`
- `stats.observations` = `42`

**Hal yang perlu diperiksa** · Hitung secara terpisah jumlah menit yang berbeda pada jam setempat dan jumlah titik waktu yang berbeda dalam UTC.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "bc917719be998d408cb057ebd9f171f3938e6562129b5125385b6cf3d4aef51b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 17
fields = [
    "id",
    "input.date",
    "input.zone",
    "input.from",
    "input.to",
    "clock.wallMinutes",
    "stats.observations",
]
for i in [2]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Di New York, pukul 01:30 terjadi dua kali. Baris ini mencatat yang mana?

Dalam FPW-003, pukul 01:30 yang pertama bertepatan dengan 05:30 UTC dan yang kedua dengan 06:30 UTC.

Satu kemunculan waktu setempat pada menit tertentu, beserta selisihnya terhadap UTC.

[observations](https://prcrecluse.github.io/fatepal/id/datasets/#observations) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/birth-time/)

- Berkas · `fatepal-birth-time-windows/observations.parquet`
- Jumlah baris 1.841 · Bagian data `test` · Konfigurasi `observations`
- Kolom pencarian · `case + row`
- Nama kolom · `case`, `row`, `local`, `offset`, `utc`, `occurrence`, `candidates`, `year`, `month`, `day`, `hour`, `ziweiDate`, `lifeBranch`, `lifeStars`, `bodyBranch`, `ascendantSign`, `mcSign`, `sunSign`, `moonSign`, `ascendant`, `midheaven`, `sun`, `moon`, `baziClock`, `ziweiClock`, `clockDeltaSeconds`, `daySplit`, `hourSplit`, `termDifferences`, `instantYear`, `instantMonth`, `onsetStatus`, `onsetReason`, `cycleStart`, `cycleDirection`, `firstCycle`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 73**

- `case` = `FPW-003`
- `row` = `10`
- `local` = `2021-11-07T01:30`
- `offset` = `-04:00`
- `utc` = `2021-11-07T05:30:00Z`
- `occurrence` = `1`
- `candidates` = `2`

**Baris 94**

- `case` = `FPW-003`
- `row` = `31`
- `local` = `2021-11-07T01:30`
- `offset` = `-05:00`
- `utc` = `2021-11-07T06:30:00Z`
- `occurrence` = `2`
- `candidates` = `2`

**Hal yang perlu diperiksa** · Saat mengelompokkan baris menurut waktu setempat, pertahankan selisih terhadap UTC dan nomor urut kemunculannya.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observations.parquet").resolve(strict=True)
digest = "d6f4722a1d761e41fb1d282821ecd6da2e2f38245282bc910bee4e1f323dfad5"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1841
fields = [
    "case",
    "row",
    "local",
    "offset",
    "utc",
    "occurrence",
    "candidates",
]
for i in [72, 93]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Rule Evidence · Aturan pola dan bukti pendukung

Versi `v1.5.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/huggingface/rule-evidence/FIELDS.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/v1.5.0/huggingface)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/SHA256SUMS)

SHA-256 · `9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640`

### Mengapa waktu mulai siklus belum bisa dihitung meski bagan sudah tersedia?

Pada FPX-049, jam untuk menyusun bagan menghasilkan pilar bulan 戊戌. Saat kelahiran, batas pergantian bulan menurut kalender surya BaZi sudah terlewati, jadi hasilnya 己亥. Mesin hitung tidak memberikan waktu mulai siklus.

Masukan untuk salah satu bagan dalam pasangan, beserta dua waktu yang dipakai dalam perhitungan.

[inputs](https://prcrecluse.github.io/fatepal/id/datasets/#inputs) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/compare/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Berkas · `fatepal-rule-evidence/inputs.parquet`
- Jumlah baris 336 · Bagian data `test` · Konfigurasi `inputs`
- Kolom pencarian · `id + side`
- Nama kolom · `id`, `side`, `topic`, `changed_input`, `date`, `time`, `gender`, `longitude`, `latitude`, `offset`, `zone`, `fold`, `solar`, `midnight`, `instant`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `clock_delta_seconds`, `four_pillars`, `instant_pillars`, `term_differences`, `onset_status`, `onset_reason`, `onset_fallback`, `source_resource`, `input_pointer`, `case_url`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 97**

- `id` = `FPX-049`
- `side` = `a`
- `instant` = `2021-11-07T05:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Baris 98**

- `id` = `FPX-049`
- `side` = `b`
- `instant` = `2021-11-07T06:30:00.000Z`
- `four_pillars` = `辛丑 戊戌 己未 乙丑`
- `instant_pillars` = `辛丑 己亥 己未 乙丑`
- `onset_status` = `UNAVAILABLE`
- `onset_reason` = `PILLAR_TERM_BOUNDARY_MISMATCH`

**Hal yang perlu diperiksa** · Jika waktu mulai kosong, periksa dulu alasannya di kolom onset_reason.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("inputs.parquet").resolve(strict=True)
digest = "aa9331a0b837d7773029d90d643a0d1127d09f1064abef068deaad05a5b1618c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "id",
    "side",
    "instant",
    "four_pillars",
    "instant_pillars",
    "onset_status",
    "onset_reason",
]
for i in [96, 97]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Berapa banyak bagan yang belum bisa dinilai untuk pola Zheng Guan?

Untuk pola Zheng Guan (正官格) dalam BaZi, 12 bagan memenuhi syarat, 320 tidak memenuhi syarat, dan 4 belum bisa dipastikan.

Satu aturan pola beserta jumlah hasil penilaiannya untuk seluruh bagan masukan.

[rules](https://prcrecluse.github.io/fatepal/id/datasets/#rules) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Berkas · `fatepal-rule-evidence/rules.parquet`
- Jumlah baris 147 · Bagian data `test` · Konfigurasi `rules`
- Kolom pencarian · `system + rule`
- Nama kolom · `system`, `rule`, `name`, `group`, `aliases`, `english`, `positive_sides`, `negative_sides`, `unresolved_sides`, `changed_pairs`, `observed_statuses`, `description`, `engine_source`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `system` = `bazi`
- `rule` = `officer`
- `name` = `正官格`
- `positive_sides` = `12`
- `negative_sides` = `320`
- `unresolved_sides` = `4`

**Hal yang perlu diperiksa** · Jumlah ini hanya menggambarkan kasus yang dipilih untuk pengujian. Angka tersebut tidak menunjukkan seberapa umum pola itu di masyarakat.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("rules.parquet").resolve(strict=True)
digest = "7689c1d5421e56f4f5d689fec5b084784c34ed73463a9f876b568ee6547628fe"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 147
fields = [
    "system",
    "rule",
    "name",
    "positive_sides",
    "negative_sides",
    "unresolved_sides",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Apakah hasil penilaian berubah saat batas pergantian hari digeser?

Pada FPX-001, bagan A memenuhi syarat pola Shang Guan (傷官格), sedangkan bagan B tidak.

Hasil penerapan satu aturan pada salah satu bagan dalam pasangan.

[evaluations](https://prcrecluse.github.io/fatepal/id/datasets/#evaluations) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/patterns/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/rule-evidence/FatePal-Rule-Evidence-Lab.ipynb)

- Berkas · `fatepal-rule-evidence/evaluations.parquet`
- Jumlah baris 49.392 · Bagian data `test` · Konfigurasi `evaluations`
- Kolom pencarian · `id + side + system + rule`
- Nama kolom · `id`, `side`, `system`, `rule`, `name`, `status`, `outcome`, `basis`, `field_count`, `status_changed`, `other_status`, `is_witness`, `topic`, `date`, `time`, `offset`, `solar`, `midnight`, `instant`, `timing_warning`, `instance_count`, `has_closest`, `fields`, `scope`, `root_document`, `root_sha256`, `replay`, `result_json`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 8**

- `id` = `FPX-001`
- `side` = `a`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `match`
- `other_status` = `outside`
- `status_changed` = `true`

**Baris 155**

- `id` = `FPX-001`
- `side` = `b`
- `system` = `bazi`
- `rule` = `hurting`
- `name` = `傷官格`
- `status` = `outside`
- `other_status` = `match`
- `status_changed` = `true`

**Hal yang perlu diperiksa** · Perubahan yang sama tercatat di kedua sisi. Hitung sekali saja untuk setiap kombinasi pasangan bagan dan aturan.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("evaluations.parquet").resolve(strict=True)
digest = "cabf42d37f626b44c61e96b2289784667e69baded66d8939e88adb13b8c4727f"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 49392
fields = [
    "id",
    "side",
    "system",
    "rule",
    "name",
    "status",
    "other_status",
    "status_changed",
]
for i in [7, 154]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Chart Studies · Pencarian waktu, istana, dan rumah

Versi `reports-v1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/reports-v1.0.0/huggingface/studies/FIELDS.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/reports-v1.0.0/huggingface)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/SHA256SUMS)

SHA-256 · `fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b`

### Mengapa dua pencarian dalam rentang 21 menit menghasilkan 41 kecocokan?

FPW-004.1 cocok dengan 20 waktu pada jam setempat dan FPW-004.2 dengan 21 waktu. Kedua pencarian itu mencakup 42 titik waktu dalam UTC.

Satu pencarian waktu berdasarkan empat pilar target dan rentang waktu yang ditentukan.

[pillar_reverse](https://prcrecluse.github.io/fatepal/id/datasets/#pillar_reverse) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/reverse-bazi/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Berkas · `fatepal-chart-studies/pillar_reverse.parquet`
- Jumlah baris 73 · Bagian data `test` · Konfigurasi `pillar_reverse`
- Kolom pencarian · `id`
- Nama kolom · `id`, `source`, `window_id`, `query_json`, `status`, `error_code`, `cli_exit`, `target`, `solar`, `midnight`, `wall_minutes`, `gap_minutes`, `fold_minutes`, `instants`, `checked`, `unsupported`, `matching_minutes`, `matching_instants`, `probe_status`, `probe_candidates`, `segments`, `anomalies`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 16**

- `id` = `FPW-004.1`
- `target` = `辛丑 戊戌 己未 甲子`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `20`
- `matching_instants` = `20`

**Baris 17**

- `id` = `FPW-004.2`
- `target` = `辛丑 戊戌 己未 乙丑`
- `wall_minutes` = `21`
- `instants` = `42`
- `matching_minutes` = `21`
- `matching_instants` = `22`

**Hal yang perlu diperiksa** · Menit yang sama pada jam setempat dapat cocok dengan kedua target. Jika hasilnya langsung dijumlahkan, ada menit yang terhitung dua kali.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("pillar_reverse.parquet").resolve(strict=True)
digest = "bc1046e44fb243e7b9679b88b6fba19206b9e3d5e23b0e2f37c45c83afca8ddd"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 73
fields = [
    "id",
    "target",
    "wall_minutes",
    "instants",
    "matching_minutes",
    "matching_instants",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Bisakah istana tanpa bintang utama tetap memiliki transformasi sendiri?

Istana Pasangan pada FPX-002-B dan FPX-020-B sama-sama meminjam bintang utama dari istana di seberangnya. Hanya bagan kedua yang memiliki transformasi di Istana Pasangan itu sendiri.

Satu istana dan asal bintang yang menjadi dasar penafsirannya.

[ziwei_borrowing](https://prcrecluse.github.io/fatepal/id/datasets/#ziwei_borrowing) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/palaces/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Berkas · `fatepal-chart-studies/ziwei_borrowing.parquet`
- Jumlah baris 1.500 · Bagian data `test` · Konfigurasi `ziwei_borrowing`
- Kolom pencarian · `chart_id + palace_index`
- Nama kolom · `chart_id`, `aliases`, `chart_sha256`, `palace_index`, `palace`, `native_name`, `stem`, `branch`, `is_life`, `is_body`, `empty`, `trines`, `opposite`, `major_stars`, `minor_stars`, `auxiliary_stars`, `local_change_refs`, `chapter`, `chapter_id`, `rule`, `mode`, `source_index`, `source_pointer`, `source_names`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 47**

- `chart_id` = `FPX-002-B`
- `palace_index` = `10`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `4`
- `source_names` = `["天同","太陰"]`
- `local_change_refs` = `[]`

**Baris 472**

- `chart_id` = `FPX-020-B`
- `palace_index` = `3`
- `palace` = `Partnership`
- `native_name` = `夫妻`
- `empty` = `true`
- `source_index` = `9`
- `source_names` = `["廉貞","貪狼"]`
- `local_change_refs` = `["/palaces/3/minorStars/0/transformation"]`

**Hal yang perlu diperiksa** · Bedakan istana yang sedang dibaca dari istana asal bintang yang dipinjam.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_borrowing.parquet").resolve(strict=True)
digest = "4cd41e85b9869e7ef93d3b12046757aa7d7d6fc27ffb0cd1f7762018903bd02c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1500
fields = [
    "chart_id",
    "palace_index",
    "palace",
    "native_name",
    "empty",
    "source_index",
    "source_names",
    "local_change_refs",
]
for i in [46, 471]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Mengapa Saturnus berpindah dari rumah ke-7 ke rumah ke-6 saat sistemnya diganti?

Pada FPX-051-A, sistem tanda utuh menempatkan Saturnus di rumah ke-7. Menurut sistem rumah sama besar, Saturnus masih di rumah ke-6, tepat sebelum batas rumah berikutnya.

Posisi satu benda langit pada bagan yang sama menurut dua sistem rumah.

[house_placements](https://prcrecluse.github.io/fatepal/id/datasets/#house_placements) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/houses/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/chart-studies/FatePal-Chart-Studies.ipynb)

- Berkas · `fatepal-chart-studies/house_placements.parquet`
- Jumlah baris 2.880 · Bagian data `test` · Konfigurasi `house_placements`
- Kolom pencarian · `chart_id + body`
- Nama kolom · `chart_id`, `aliases`, `utc`, `latitude`, `longitude`, `body`, `body_index`, `changed`, `asc_deg`, `body_deg`, `whole_house`, `equal_house`, `whole_margin_deg`, `equal_margin_deg`, `reference_asc_deg`, `reference_body_deg`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 527**

- `chart_id` = `FPX-051-A`
- `body` = `Saturn`
- `asc_deg` = `150.51489059931964`
- `body_deg` = `330.51340970589524`
- `whole_house` = `7`
- `equal_house` = `6`

**Hal yang perlu diperiksa** · Gunakan bujur ekliptika yang belum dibulatkan untuk memeriksa apakah benda langit sudah melewati batas rumah.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("house_placements.parquet").resolve(strict=True)
digest = "a4b5769ffb96b3f0afcf6a8ad3ab46f85729998de67feca11e35c3f906ad5d91"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2880
fields = [
    "chart_id",
    "body",
    "asc_deg",
    "body_deg",
    "whole_house",
    "equal_house",
]
for i in [526]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Timing · Siklus keberuntungan, periode Zi Wei, dan transit

Versi `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/huggingface/timing/FIELDS.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/timing-data-v1.0.0/huggingface)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/SHA256SUMS)

SHA-256 · `f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684`

Semua tabel Timing menggunakan waktu acuan 9 Agustus 2025 pukul 12:00 UTC+08:00. Hanya tabel perbandingan per detik yang mengubah nilai detik pada waktu kelahiran.

### Cukupkah tahun untuk menentukan siklus sepuluh tahunan?

Tabel tahunan FPX-103-A menunjuk siklus ke-2. Jika dilihat dari waktu pergantian siklus, bagan ini masih berada dalam siklus ke-1 pada waktu acuan.

Satu catatan kelahiran yang diperiksa pada waktu acuan yang sama untuk semua bagan.

[endpoints](https://prcrecluse.github.io/fatepal/id/datasets/#endpoints) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/luck-cycle/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Berkas · `fatepal-timing/endpoints.parquet`
- Jumlah baris 336 · Bagian data `test` · Konfigurasi `endpoints`
- Kolom pencarian · `endpoint_id`
- Nama kolom · `endpoint_id`, `pair_id`, `side`, `topic`, `birth_date`, `birth_time`, `offset_min`, `zone`, `gender`, `longitude`, `latitude`, `solar`, `midnight`, `birth_utc`, `fold_occurrence`, `candidate_offsets_min`, `pillar_clock`, `pillars`, `seconds_calculated`, `distinct_onsets`, `runs`, `cycle_status`, `cycle_reason`, `first_onset`, `cycle_table`, `annual_pair`, `cycle_phase`, `cycle_index`, `active_cycle`, `year_cycle_index`, `year_label_matches`, `cycle_basis`, `branch_ids`, `ziwei_clock`, `placement_date`, `lunar_year`, `lunar_month`, `lunar_day`, `leap`, `hour_index`, `nominal_age`, `ziwei`, `natal`, `in_orb_count`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**[Baris 205](https://prcrecluse.github.io/fatepal/timing-data/#FPX-103-A/cycle)**

- `endpoint_id` = `FPX-103-A`
- `first_onset` = `2015-09-05 16:22:00`
- `cycle_phase` = `ACTIVE`
- `year_cycle_index` = `2`
- `cycle_index` = `1`
- `active_cycle` = `甲申`

**Hal yang perlu diperiksa** · Tahun mulai saja belum memberi tahu bulan, tanggal, dan jam pergantian siklus.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("endpoints.parquet").resolve(strict=True)
digest = "efda68c553ce91f5dd04630c42b915bb10d03c76a84acabbc3f3f44a06192624"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 336
fields = [
    "endpoint_id",
    "first_onset",
    "cycle_phase",
    "year_cycle_index",
    "cycle_index",
    "active_cycle",
]
for i in [204]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Mengapa selisih satu detik bisa memajukan awal siklus hampir satu jam?

Pada FPX-002-A, mengubah detik kelahiran dari 10 menjadi 11 menggeser awal siklus dari pukul 20:08:10 ke 19:08:11 pada tanggal yang sama.

Satu kemungkinan nilai detik dalam menit kelahiran yang tercatat.

[birth_seconds](https://prcrecluse.github.io/fatepal/id/datasets/#birth_seconds) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/birth-seconds/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Berkas · `fatepal-timing/birth_seconds.parquet`
- Jumlah baris 20.160 · Bagian data `test` · Konfigurasi `birth_seconds`
- Kolom pencarian · `endpoint_id + second`
- Nama kolom · `endpoint_id`, `pair_id`, `side`, `second`, `run_index`, `local`, `utc`, `pillar_clock`, `pillars`, `status`, `reason`, `jie`, `jie_utc`, `interval_seconds`, `remainder_seconds`, `forward`, `years`, `months`, `days`, `hours`, `onset`, `first_cycle`, `engine_start_age`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**[Baris 131](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/10)**

- `endpoint_id` = `FPX-002-A`
- `second` = `10`
- `interval_seconds` = `401670`
- `remainder_seconds` = `0`
- `onset` = `2001-09-15 20:08:10`

**[Baris 132](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/seconds/11)**

- `endpoint_id` = `FPX-002-A`
- `second` = `11`
- `interval_seconds` = `401669`
- `remainder_seconds` = `29`
- `onset` = `2001-09-15 19:08:11`

**Hal yang perlu diperiksa** · Konversi mengabaikan sisa yang kurang dari 30 detik. Waktu kelahiran yang menjadi titik awal hitungan juga maju satu detik.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("birth_seconds.parquet").resolve(strict=True)
digest = "949dc0d0489c5b0fbe1616c156cc2db89cba6170491e291ab225a4702e6ce3b1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 20160
fields = [
    "endpoint_id",
    "second",
    "interval_seconds",
    "remainder_seconds",
    "onset",
]
for i in [130, 131]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Apakah transformasi sebuah bintang selalu sama di setiap periode?

Pada FPX-002-A, Wu Qu (武曲) membawa Hua Quan (權) di bagan kelahiran dan Hua Ke (科) di bagan bulanan.

Satu transformasi pada periode tertentu dalam Zi Wei Dou Shu.

[ziwei_layers](https://prcrecluse.github.io/fatepal/id/datasets/#ziwei_layers) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/ziwei-timing/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Berkas · `fatepal-timing/ziwei_layers.parquet`
- Jumlah baris 6.720 · Bagian data `test` · Konfigurasi `ziwei_layers`
- Kolom pencarian · `endpoint_id + layer + mark`
- Nama kolom · `endpoint_id`, `pair_id`, `side`, `target_date`, `nominal_age`, `layer`, `state`, `layer_pair`, `seat_index`, `seat_name`, `seat_branch`, `seat_ref`, `proof_json`, `mark`, `star`, `star_key`, `star_index`, `natal_palace`, `layer_palace`, `natal_mark`, `star_ref`, `natal_mark_ref`, `rule_ref`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**[Baris 42](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/natal/quan)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `natal`
- `mark` = `權`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `命宮`

**[Baris 59](https://prcrecluse.github.io/fatepal/timing-data/#FPX-002-A/ziwei/monthly/ke)**

- `endpoint_id` = `FPX-002-A`
- `layer` = `monthly`
- `mark` = `科`
- `target_date` = `2025-08-09`
- `star` = `武曲`
- `natal_palace` = `命宮`
- `layer_palace` = `田宅`

**Hal yang perlu diperiksa** · Saat membandingkan nama istana, catat nama bintang dan periode bagan yang sedang dibaca.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("ziwei_layers.parquet").resolve(strict=True)
digest = "a85795aebdea695a8a7227d31d74f4d059a582fc2cc20266e1a5a0ce09e56180"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 6720
fields = [
    "endpoint_id",
    "layer",
    "mark",
    "target_date",
    "star",
    "natal_palace",
    "layer_palace",
]
for i in [41, 58]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Apakah aspek Venus masih dalam batas toleransi 6°?

Pada aspek Venus terhadap Saturnus di bagan kelahiran, simpangan FPX-082-B sedikit di bawah batas, sedangkan FPX-034-A sedikit di atasnya. Keduanya dibulatkan menjadi 6,000°.

Satu benda langit yang sedang transit dipasangkan dengan satu titik tetap pada bagan kelahiran.

[transit_aspects](https://prcrecluse.github.io/fatepal/id/datasets/#transit_aspects) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal/transit-aspects/) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/notebooks/timing/FatePal-Timing.ipynb)

- Berkas · `fatepal-timing/transit_aspects.parquet`
- Jumlah baris 40.320 · Bagian data `test` · Konfigurasi `transit_aspects`
- Kolom pencarian · `endpoint_id + transit + natal`
- Nama kolom · `endpoint_id`, `pair_id`, `side`, `row_index`, `target_utc`, `transit`, `natal`, `aspect`, `angle_deg`, `transit_deg`, `natal_deg`, `separation_deg`, `signed_error_deg`, `deviation_deg`, `margin_deg`, `in_orb`, `nearest_tie`, `motion`, `speed_deg_day`, `orb_rate_deg_day`, `trend`, `phase`, `refs`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**[Baris 19.590](https://prcrecluse.github.io/fatepal/timing-data/#FPX-082-B/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-082-B`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `5.999993658385904`
- `in_orb` = `true`
- `phase` = `applying`

**[Baris 7.944](https://prcrecluse.github.io/fatepal/timing-data/#FPX-034-A/transit/Venus/Saturn)**

- `endpoint_id` = `FPX-034-A`
- `transit` = `Venus`
- `natal` = `Saturn`
- `aspect` = `sextile`
- `deviation_deg` = `6.000308333624105`
- `in_orb` = `false`
- `phase` = `null`

**Hal yang perlu diperiksa** · Bandingkan simpangan asli dengan batas sebelum membulatkannya untuk tampilan. Nilai yang tepat sama dengan batas masih termasuk.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("transit_aspects.parquet").resolve(strict=True)
digest = "439fd5df15c9fc5b3d3b2734be22b47616302f8634f5e7ac4a25e4ff74b8a748"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 40320
fields = [
    "endpoint_id",
    "transit",
    "natal",
    "aspect",
    "deviation_deg",
    "in_orb",
    "phase",
]
for i in [19589, 7943]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Pillar Index · Indeks Empat Pilar per menit

Versi `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/FIELDS.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/huggingface)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/SHA256SUMS)

SHA-256 · `2491052e252f5969feaa967e8392eb84410fab93c05b075841f6093d49490467`

### Kedua cara menghasilkan 123 menit. Berapa menit yang sama?

Untuk 甲辰 丁卯 戊戌 庚申, waktu sipil dan waktu matahari sejati masing-masing menghasilkan 123 menit yang cocok. Sebanyak 112 menit cocok dengan keduanya. Setelah digabung, ada 134 menit yang berbeda.

Satu rentang waktu berurutan saat hasil Empat Pilar pada masing-masing dari empat pengaturan tetap sama.

[intervals](https://prcrecluse.github.io/fatepal/id/datasets/#intervals) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/pillar-index/#qingming) · [Notebook Jupyter](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/FatePal-Clock-Overlap.ipynb)

- Berkas · `fatepal-pillar-index/intervals.parquet`
- Jumlah baris 1.866.256 · Bagian data `test` · Konfigurasi `intervals`
- Kolom pencarian · `start`
- Nama kolom · `start`, `stop`, `minutes`, `solar_23`, `solar_00`, `civil_23`, `civil_00`

#### Bandingkan kedua acuan waktu

1900–2099 · 120° BT · UTC+08:00 · Hari berganti pukul 23:00 · Tanpa waktu musim panas

Semua jam pada diagram mengikuti waktu sipil. Menit pertama dan terakhir yang ditampilkan ikut dihitung.

| Bandingkan kedua acuan waktu | 2024-04-04 | 2084-03-20 | menit |
| --- | --- | --- | ---: |
| Waktu sipil | 15:00–15:02 | 15:00–16:59 | 123 |
| Waktu matahari sejati | 15:03–15:05 | 15:08–17:07 | 123 |
| Keduanya cocok | — | 15:08–16:59 | 112 |
| Minimal satu cocok | 15:00–15:05 | 15:00–17:07 | 134 |
| Hanya satu cocok | 15:00–15:05 | 15:00–15:07 · 17:00–17:07 | 22 |

Pada 4 April 2024, dua rentang yang masing-masing berdurasi 3 menit berurutan tanpa tumpang tindih. Pada 20 Maret 2084, keduanya cocok dari 15:08 hingga 16:59, selama 112 menit.

[Bandingkan kedua acuan waktu · JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1.159.606**

- `start` = `2024-04-04T15:00`
- `stop` = `2024-04-04T15:03`
- `minutes` = `3`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Baris 1.159.607**

- `start` = `2024-04-04T15:03`
- `stop` = `2024-04-04T15:06`
- `minutes` = `3`
- `civil_23` = `甲辰 戊辰 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 戊辰 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Baris 1.719.053**

- `start` = `2084-03-20T15:00`
- `stop` = `2084-03-20T15:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 己未`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 己未`

**Baris 1.719.054**

- `start` = `2084-03-20T15:08`
- `stop` = `2084-03-20T17:00`
- `minutes` = `112`
- `civil_23` = `甲辰 丁卯 戊戌 庚申`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 庚申`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Baris 1.719.055**

- `start` = `2084-03-20T17:00`
- `stop` = `2084-03-20T17:08`
- `minutes` = `8`
- `civil_23` = `甲辰 丁卯 戊戌 辛酉`
- `solar_23` = `甲辰 丁卯 戊戌 庚申`
- `civil_00` = `甲辰 丁卯 戊戌 辛酉`
- `solar_00` = `甲辰 丁卯 戊戌 庚申`

**Hal yang perlu diperiksa** · Tabel asli menyertakan menit awal start dan mengecualikan menit akhir stop. Pada 20 Maret 2084, pilar jam menurut waktu sipil berubah pukul 17:00. Menurut waktu matahari sejati, hasilnya masih cocok hingga 17:07.

[Mengapa dua rentang 14 menit sama sekali tidak beririsan?](https://prcrecluse.github.io/fatepal/id/pillar-index/#apart) · [Metode dan data](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("intervals.parquet").resolve(strict=True)
digest = "2355fde83d117c7036f718edc829cb9b79eb5b4fd15719c90bb5595c017f48e2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1866256
fields = [
    "start",
    "stop",
    "minutes",
    "civil_23",
    "solar_23",
    "civil_00",
    "solar_00",
]
for i in [1159605, 1159606, 1719052, 1719053, 1719054]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)

import pyarrow.compute as pc

table = ds.with_format("arrow")[:]
target = "甲辰 丁卯 戊戌 庚申"
civil = pc.equal(table["civil_23"], target)
solar = pc.equal(table["solar_23"], target)
either = pc.or_(civil, solar)
both = pc.and_(civil, solar)
assert pc.indices_nonzero(either).to_pylist() == [
    1159605, 1159606, 1719052, 1719053, 1719054
]
def minutes(mask):
    return pc.sum(pc.filter(table["minutes"], mask)).as_py()

counts = [
    minutes(civil), minutes(solar), minutes(both),
    minutes(either), minutes(pc.xor(civil, solar))
]
assert counts == [123, 123, 112, 134, 22]
print(counts)
```

## FatePal MCP Clock Settings for BaZi and Zi Wei · Pengaturan waktu

Versi `1.1.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/CLOCKS.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Ekstrak arsip lengkap terlebih dahulu. Setiap folder memuat deskripsi data, ketentuan lisensi, dan nilai pemeriksaan untuk tiap berkas.

### Apakah BaZi dan Zi Wei memakai waktu yang sama hingga hitungan detik?

Untuk FPX-001-A dengan solar_23, BaZi memakai 23:42:36 dan Zi Wei 23:42:37. Keduanya masih berada pada jam 子. Jika pergantian hari dipindahkan ke tengah malam, pilar hari berubah.

Satu masukan tetap yang dihitung dengan salah satu dari empat pengaturan waktu.

[clock_settings](https://prcrecluse.github.io/fatepal/id/datasets/#clock_settings) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Berkas · `fatepal-mcp-clock-settings/settings.parquet`
- Jumlah baris 1.236 · Bagian data `test` · Konfigurasi `settings`
- Kolom pencarian · `input_id + profile`
- Nama kolom · `input_id`, `example`, `profile`, `date`, `time`, `offset`, `longitude`, `latitude`, `gender`, `utc`, `bazi_clock`, `ziwei_clock`, `ziwei_date`, `pillars`, `life`, `body`, `onset_status`, `ziwei_sha256`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Baris 2**

- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:55:00`
- `ziwei_clock` = `2024-02-29T23:55:00`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Baris 3**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_00`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 癸亥 甲子`
- `life` = `寅`
- `body` = `寅`

**Baris 4**

- `input_id` = `da9caf5ac504`
- `profile` = `solar_23`
- `example` = `FPX-001-A`
- `bazi_clock` = `2024-02-29T23:42:36`
- `ziwei_clock` = `2024-02-29T23:42:37`
- `pillars` = `甲辰 丙寅 甲子 甲子`
- `life` = `寅`
- `body` = `寅`

**Hal yang perlu diperiksa** · Bandingkan waktu hingga detik sebelum mengelompokkan menurut jam. Cabang yang sama bisa menyembunyikan selisih satu detik.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("settings.parquet").resolve(strict=True)
digest = "d23f8fe9595b74c810854cf134e432a93c27b8a5e1c268bf8c11794d958eb0b8"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1236
fields = [
    "input_id",
    "profile",
    "example",
    "bazi_clock",
    "ziwei_clock",
    "pillars",
    "life",
    "body",
]
for i in [0, 1, 2, 3]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Bagaimana cara menemukan pengaturan untuk satu sisi pasangan?

FPX-001-A dan FPX-001-B memiliki kode masukan yang sama. A memakai civil_00 dan B memakai civil_23. Gunakan input_id dan profile sekaligus saat menggabungkan tabel.

Pemetaan kode kasus ke kode masukan dan pengaturan waktu.

[clock_references](https://prcrecluse.github.io/fatepal/id/datasets/#clock_references) · [Buka program yang sesuai (EN)](https://prcrecluse.github.io/fatepal-devkit/#FPX-001-A)

- Berkas · `fatepal-mcp-clock-settings/references.parquet`
- Jumlah baris 371 · Bagian data `test` · Konfigurasi `references`
- Kolom pencarian · `case`
- Nama kolom · `case`, `input_id`, `profile`, `zone`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `case` = `FPX-001-A`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_00`
- `zone` = `null`

**Baris 2**

- `case` = `FPX-001-B`
- `input_id` = `da9caf5ac504`
- `profile` = `civil_23`
- `zone` = `null`

**Hal yang perlu diperiksa** · Kolom zone yang kosong tidak berarti UTC. Lihat selisih waktu terhadap UTC di tabel pengaturan.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("references.parquet").resolve(strict=True)
digest = "fcd15f1b7a9b0ffbbe56650b8da0f867be9eba52bcae0ec0bb7fa45b19e2d8a2"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 371
fields = [
    "case",
    "input_id",
    "profile",
    "zone",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Repeated Birth Times for BaZi, Zi Wei and Western Astrology · Waktu lokal yang berulang

Versi `1.0.0` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/REPEATED.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Ekstrak arsip lengkap terlebih dahulu. Setiap folder memuat deskripsi data, ketentuan lisensi, dan nilai pemeriksaan untuk tiap berkas.

### Apakah ketiga bagan berubah ketika jam dimundurkan?

Pada FPX-049, kedua pukul 01:00 menurut jam setempat menghasilkan Empat Pilar serta posisi Kehidupan dan Tubuh yang sama. Tanda asenden berubah. Sebanyak 13 bab berubah dalam masing-masing versi bahasa Inggris dan Mandarin.

Perbandingan dua kemunculan menit lokal yang sama dengan satu pengaturan.

[repeat_comparisons](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_comparisons) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/repeated-time/#repeat=FPX-049-0100-civil_00)

- Berkas · `fatepal-repeated-birth-times/comparisons.parquet`
- Jumlah baris 2.640 · Bagian data `test` · Konfigurasi `comparisons`
- Kolom pencarian · `id + time + profile`
- Nama kolom · `id`, `time`, `profile`, `sample`, `pillars`, `life`, `body`, `rising`, `placement`, `angle`, `meridian`, `en_text`, `en_cited`, `en_evidence_only`, `en_chapters`, `zh_text`, `zh_cited`, `zh_evidence_only`, `zh_chapters`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `pillars` = `false`
- `life` = `false`
- `body` = `false`
- `rising` = `true`
- `zh_text` = `13`
- `en_text` = `13`

**Baris 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `solar_00`
- `pillars` = `true`
- `life` = `true`
- `body` = `true`
- `rising` = `true`
- `zh_text` = `39`
- `en_text` = `37`

**Hal yang perlu diperiksa** · Nilai false pada kolom perbedaan berarti kedua nilai sama. Bandingkan jumlah bab untuk setiap bahasa secara terpisah.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("comparisons.parquet").resolve(strict=True)
digest = "54bb6683d7a0605f989ef3baec4283191157718627a8a9ffa54cefe4b42a7f05"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "profile",
    "pillars",
    "life",
    "body",
    "rising",
    "zh_text",
    "en_text",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Menit mana yang muncul dua kali saat jam dimundurkan?

Di New York pada 7 November 2021, rentang 01:00 hingga 01:59 berulang. Di Auckland pada 7 April 2024, rentangnya 02:00 hingga 02:59. Masing-masing mencakup 60 menit.

Satu rentang waktu yang berulang pada tanggal dan zona waktu tertentu.

[repeat_windows](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_windows) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/repeated-time/#repeat=FPX-049-0100-civil_00) · [FPX-072 · 02:53](https://prcrecluse.github.io/fatepal/id/repeated-time/#repeat=FPX-072-0253-solar_00)

- Berkas · `fatepal-repeated-birth-times/windows.parquet`
- Jumlah baris 24 · Bagian data `test` · Konfigurasi `windows`
- Kolom pencarian · `id`
- Nama kolom · `id`, `zone`, `date`, `latitude`, `longitude`, `gender`, `sample`, `first`, `last`, `minutes`, `earlier_offset`, `later_offset`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `id` = `FPX-049`
- `zone` = `America/New_York`
- `date` = `2021-11-07`
- `first` = `01:00`
- `last` = `01:59`
- `minutes` = `60`
- `earlier_offset` = `-4`
- `later_offset` = `-5`

**Baris 24**

- `id` = `FPX-072`
- `zone` = `Pacific/Auckland`
- `date` = `2024-04-07`
- `first` = `02:00`
- `last` = `02:59`
- `minutes` = `60`
- `earlier_offset` = `13`
- `later_offset` = `12`

**Hal yang perlu diperiksa** · Menit pertama dan terakhir ikut dihitung. Gunakan selisih UTC yang berlaku di lokasi tersebut pada tanggal itu.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("windows.parquet").resolve(strict=True)
digest = "6ce67fb5ad6cd2d3975ca445c06c328defc5ad8d2df44a6e19898bd08f8ad8f9"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 24
fields = [
    "id",
    "zone",
    "date",
    "first",
    "last",
    "minutes",
    "earlier_offset",
    "later_offset",
]
for i in [0, 23]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Pukul 01:00 yang mana yang dipakai dalam bagan?

Pada FPX-049, pukul 01:00 pertama adalah 05:00 UTC dengan asenden Leo. Yang kedua adalah 06:00 UTC dengan asenden Virgo. Pilar jam keduanya 乙丑.

Satu kemunculan waktu lokal beserta pengaturan dan hasil perhitungan bagan.

[repeat_readings](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_readings) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/repeated-time/#repeat=FPX-049-0100-civil_00)

- Berkas · `fatepal-repeated-birth-times/readings.parquet`
- Jumlah baris 5.280 · Bagian data `test` · Konfigurasi `readings`
- Kolom pencarian · `id + time + profile + side`
- Nama kolom · `id`, `time`, `profile`, `side`, `zone`, `date`, `offset`, `utc`, `bazi_clock`, `ziwei_clock`, `placement_date`, `pillars`, `life`, `body`, `ascendant`, `rising`, `midheaven`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `A`
- `offset` = `-4`
- `utc` = `2021-11-07T05:00:00Z`
- `rising` = `Leo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Baris 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `profile` = `civil_00`
- `side` = `B`
- `offset` = `-5`
- `utc` = `2021-11-07T06:00:00Z`
- `rising` = `Virgo`
- `pillars` = `辛丑 戊戌 己未 乙丑`

**Hal yang perlu diperiksa** · Bedakan kemunculan A dan B serta simpan selisih terhadap UTC. Waktu lokal saja cocok dengan dua baris.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("readings.parquet").resolve(strict=True)
digest = "0e1cd3dfe5f72475f271b6a03d5c45e2cf1d6ef643e2b34a5d51d1f652100467"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5280
fields = [
    "id",
    "time",
    "profile",
    "side",
    "offset",
    "utc",
    "rising",
    "pillars",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Mengapa tanda asenden berubah padahal jam menunjukkan waktu yang sama?

Dua pukul 01:00 pada FPX-049 menghasilkan bujur ekliptika asenden sekitar 146,54° dan 158,35°. Keduanya mengapit batas tanda zodiak pada 150°.

Hasil acuan yang dihitung secara terpisah untuk satu kemunculan.

[repeat_reference](https://prcrecluse.github.io/fatepal/id/datasets/#repeat_reference) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal/id/repeated-time/#repeat=FPX-049-0100-civil_00)

- Berkas · `fatepal-repeated-birth-times/reference.parquet`
- Jumlah baris 2.640 · Bagian data `test` · Konfigurasi `reference`
- Kolom pencarian · `id + time + side`
- Nama kolom · `id`, `time`, `side`, `date`, `zone`, `offset`, `utc`, `solar_clock`, `sun_deg`, `asc_deg`, `mc_deg`, `rising`, `civil_pillars`, `solar_pillars`, `civil_date`, `solar_date`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `A`
- `utc` = `2021-11-07T05:00:00Z`
- `solar_clock` = `2021-11-07T00:20:18.497`
- `asc_deg` = `146.5379791`
- `rising` = `Leo`

**Baris 2**

- `id` = `FPX-049`
- `time` = `01:00`
- `side` = `B`
- `utc` = `2021-11-07T06:00:00Z`
- `solar_clock` = `2021-11-07T01:20:18.352`
- `asc_deg` = `158.3503945`
- `rising` = `Virgo`

**Hal yang perlu diperiksa** · Periksa kedua waktu UTC sebelum membandingkan sudut yang dibulatkan. Nilai acuan dan bagan dihitung secara terpisah.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "ba78bea97854b3b94cadf69f8599db39f4478542060f5877f02d440727bec825"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 2640
fields = [
    "id",
    "time",
    "side",
    "utc",
    "solar_clock",
    "asc_deg",
    "rising",
]
for i in [0, 1]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## FatePal Zi Wei Dou Shu Palaces and Star Placements · Letak istana dan bintang Zi Wei

Versi `1.1.0` · [MIT](https://opensource.org/license/mit) · [Baca panduan kolom](https://github.com/PRCrecluse/fatepal/blob/dataset-guide-v1.0.0/huggingface/catalog/PALACES.md) · [Kode sumber](https://github.com/PRCrecluse/fatepal/tree/dataset-guide-v1.0.0/huggingface/catalog)

[Unduh ZIP](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

SHA-256 · `d81a90a91d3d6c9ea8cbf759fcd03302d62f367d55b44af319a4dd8cd53a8827`

Ekstrak arsip lengkap terlebih dahulu. Setiap folder memuat deskripsi data, ketentuan lisensi, dan nilai pemeriksaan untuk tiap berkas.

### Di mana Wen Chang jika bulan dan cabang jam diketahui?

Pada bulan pertama dan jam 丑, Wen Chang berada di 酉. Pada bulan ketujuh dan jam 未, letaknya di 卯. Istana Kekayaan berada di 酉 pada keduanya.

Satu pasangan bulan dan cabang jam dari 144 susunan.

[placements](https://prcrecluse.github.io/fatepal/id/datasets/#placements) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-07-07)

- Berkas · `fatepal-ziwei-palaces/placements.parquet`
- Jumlah baris 144 · Bagian data `test` · Konfigurasi `placements`
- Kolom pencarian · `id`
- Nama kolom · `id`, `month`, `hour`, `life`, `siblings`, `spouse`, `children`, `wealth`, `health`, `travel`, `friends`, `career`, `home`, `fortune`, `parents`, `body`, `zuofu`, `youbi`, `wenchang`, `wenqu`, `dikong`, `dijie`, `bodyIn`, `zuofuIn`, `youbiIn`, `wenchangIn`, `wenquIn`, `dikongIn`, `dijieIn`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 2**

- `id` = `ZW-01-01`
- `month` = `1`
- `hour` = `丑`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `wealth` = `酉`

**Baris 80**

- `id` = `ZW-07-07`
- `month` = `7`
- `hour` = `未`
- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `wealth` = `酉`

**Hal yang perlu diperiksa** · Tentukan bulan penempatan menurut aturan kalender lunar pada bagan. Nomor bulan kalender Masehi saja tidak cukup.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("placements.parquet").resolve(strict=True)
digest = "7625496e74de7d28b00a204f757407dd494a7718ced28af629c0b3e9dba65ca1"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "id",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
    "wealth",
]
for i in [1, 79]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Bisakah posisi Kehidupan dan Tubuh menentukan jam?

Kehidupan di 丑 dan Tubuh di 卯 menyisakan dua kemungkinan. Jika Tubuh dipindahkan ke 辰, tidak ada susunan yang cocok dengan model ini.

Sepasang cabang yang dicatat menurut urutan Kehidupan lalu Tubuh.

[life_body](https://prcrecluse.github.io/fatepal/id/datasets/#life_body) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#pair) · [ZW-01-01](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-01-01) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-07-07)

- Berkas · `fatepal-ziwei-palaces/life_body.parquet`
- Jumlah baris 144 · Bagian data `test` · Konfigurasi `life_body`
- Kolom pencarian · `life + body`
- Nama kolom · `life`, `body`, `count`, `first`, `second`, `firstWenchang`, `secondWenchang`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 16**

- `life` = `丑`
- `body` = `卯`
- `count` = `2`
- `first` = `ZW-01-01`
- `second` = `ZW-07-07`
- `firstWenchang` = `酉`
- `secondWenchang` = `卯`

**Baris 17**

- `life` = `丑`
- `body` = `辰`
- `count` = `0`
- `first` = `null`
- `second` = `null`
- `firstWenchang` = `null`
- `secondWenchang` = `null`

**Hal yang perlu diperiksa** · Jumlah nol menandakan petunjuk yang bertentangan. Kolom kandidat yang kosong tetap merupakan hasil pemeriksaan.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("life_body.parquet").resolve(strict=True)
digest = "fdb2e49fb1bbd6cf98b3b0741df87fa87dcb5ea51a44324ee9d472ce72e44311"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 144
fields = [
    "life",
    "body",
    "count",
    "first",
    "second",
    "firstWenchang",
    "secondWenchang",
]
for i in [15, 16]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Pilihan mana yang tersisa bila posisi Wen Chang ditambahkan?

Jika Kehidupan di 丑 dan Tubuh di 卯, Wen Chang di 酉 memilih ZW-01-01 dan di 卯 memilih ZW-07-07. Di 未 keduanya gugur.

Satu kombinasi cabang Kehidupan, Tubuh, dan Wen Chang.

[triplets](https://prcrecluse.github.io/fatepal/id/datasets/#triplets) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#resolved) · [ZW-07-07](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#ZW-07-07)

- Berkas · `fatepal-ziwei-palaces/triplets.parquet`
- Jumlah baris 1.728 · Bagian data `test` · Konfigurasi `triplets`
- Kolom pencarian · `life + body + wenchang`
- Nama kolom · `life`, `body`, `wenchang`, `status`, `id`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 190**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `酉`
- `status` = `unique`
- `id` = `ZW-01-01`

**Baris 184**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `卯`
- `status` = `unique`
- `id` = `ZW-07-07`

**Baris 188**

- `life` = `丑`
- `body` = `卯`
- `wenchang` = `未`
- `status` = `wenchang-conflict`
- `id` = `null`

**Hal yang perlu diperiksa** · Wen Chang adalah bintang. Bedakan cabang tempat bintang itu berada dari nama istananya.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("triplets.parquet").resolve(strict=True)
digest = "dad19707b92e4fc224fd93081d24211add9b16448d0509feb2f63f10700743f3"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 1728
fields = [
    "life",
    "body",
    "wenchang",
    "status",
    "id",
]
for i in [189, 183, 187]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Dua kolom mana yang dapat membedakan semua 144 susunan?

Kehidupan dan Saudara menghasilkan 12 pola dengan 12 kandidat per pola. Kehidupan dan Zuo Fu menghasilkan 144 pola dengan satu kandidat per pola.

Sepasang ciri yang tampak dan jumlah kandidat per hasil pengamatan.

[observation_pairs](https://prcrecluse.github.io/fatepal/id/datasets/#observation_pairs) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#pair)

- Berkas · `fatepal-ziwei-palaces/observation_pairs.parquet`
- Jumlah baris 325 · Bagian data `test` · Konfigurasi `observation_pairs`
- Kolom pencarian · `a + b`
- Nama kolom · `a`, `b`, `patterns`, `remaining`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `a` = `life`
- `b` = `siblings`
- `patterns` = `12`
- `remaining` = `12`

**Baris 13**

- `a` = `life`
- `b` = `zuofu`
- `patterns` = `144`
- `remaining` = `1`

**Hal yang perlu diperiksa** · Jumlah pola menunjukkan daya pembeda dalam model ini. Angka itu tidak mengukur frekuensi di dunia nyata.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("observation_pairs.parquet").resolve(strict=True)
digest = "7dce08e0846f2bbd7632047fe37ab8be7c753af372f804245a2de7818381fb7b"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 325
fields = [
    "a",
    "b",
    "patterns",
    "remaining",
]
for i in [0, 12]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Kapan ketiga petunjuk harus digunakan bersama?

Jika dua dari body, bodyIn, dan youbiIn dipakai, tersisa 2, 3, atau 4 kandidat sesuai pasangannya. Ketiganya bersama menyisakan satu kandidat.

Tiga kolom yang dapat membedakan semua susunan hanya jika digunakan bersama.

[minimal_triples](https://prcrecluse.github.io/fatepal/id/datasets/#minimal_triples) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-ziwei-palaces/id/#triple)

- Berkas · `fatepal-ziwei-palaces/minimal_triples.parquet`
- Jumlah baris 5 · Bagian data `test` · Konfigurasi `minimal_triples`
- Kolom pencarian · `a + b + c`
- Nama kolom · `a`, `b`, `c`, `ab`, `ac`, `bc`, `abc`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 1**

- `a` = `body`
- `b` = `bodyIn`
- `c` = `youbiIn`
- `ab` = `2`
- `ac` = `3`
- `bc` = `4`
- `abc` = `1`

**Hal yang perlu diperiksa** · body mencatat cabang Tubuh. bodyIn dan youbiIn mencatat nama istana tempat Tubuh dan You Bi berada.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("minimal_triples.parquet").resolve(strict=True)
digest = "b6d0aa3f4ef471e9820c4c29aa663b343f46d041c6f14db230d44d8079ca5786"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 5
fields = [
    "a",
    "b",
    "c",
    "ab",
    "ac",
    "bc",
    "abc",
]
for i in [0]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Bisakah bulan penempatan berubah meskipun cabang jam sama?

Kedua sisi FPX-009 memakai jam 子. Tanggal untuk Zi Wei berubah dari 10 ke 11 September 2007 dan bulan penempatan maju dari bulan ke-7 ke bulan ke-8.

Satu contoh bertanggal yang terhubung ke baris penempatannya.

[palace_reference](https://prcrecluse.github.io/fatepal/id/datasets/#palace_reference) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-009-A)

- Berkas · `fatepal-ziwei-palaces/reference.parquet`
- Jumlah baris 768 · Bagian data `test` · Konfigurasi `reference`
- Kolom pencarian · `sample`
- Nama kolom · `sample`, `id`, `placementDate`, `hourIndex`, `rolledDate`, `lunarMonth`, `lunarDay`, `isLeap`, `leapRule`, `month`, `hour`, `life`, `body`, `wenchang`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 449**

- `sample` = `FPX-009-A`
- `id` = `ZW-07-00`
- `placementDate` = `2007-09-10`
- `month` = `7`
- `hour` = `子`
- `life` = `申`
- `body` = `申`
- `wenchang` = `戌`

**Baris 450**

- `sample` = `FPX-009-B`
- `id` = `ZW-08-00`
- `placementDate` = `2007-09-11`
- `month` = `8`
- `hour` = `子`
- `life` = `酉`
- `body` = `酉`
- `wenchang` = `戌`

**Hal yang perlu diperiksa** · Periksa batas pergantian hari sebelum mengonversi ke kalender lunar. Jam setempat pada contoh ini tetap sama.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("reference.parquet").resolve(strict=True)
digest = "bda7163e93a067f6c8dd9b7e73ede7d3ded6e2fcf3edb0d89e081d19d7a1207c"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 768
fields = [
    "sample",
    "id",
    "placementDate",
    "month",
    "hour",
    "life",
    "body",
    "wenchang",
]
for i in [448, 449]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

### Perubahan apa yang memindahkan Wen Chang?

Pada FPX-009, bulan berubah sehingga Kehidupan dan Tubuh berpindah, sedangkan Wen Chang tetap. Pada FPX-025, perubahan jam memindahkan ketiganya.

Sepasang contoh sumber beserta dua kode susunan dan posisi yang berubah.

[palace_charts](https://prcrecluse.github.io/fatepal/id/datasets/#palace_charts) · [Buka program yang sesuai](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-009-A) · [FPX-025-A](https://prcrecluse.github.io/fatepal-mcp/id/#FPX-025-A)

- Berkas · `fatepal-ziwei-palaces/chart_pairs.parquet`
- Jumlah baris 168 · Bagian data `test` · Konfigurasi `chart_pairs`
- Kolom pencarian · `case`
- Nama kolom · `case`, `a_ref`, `b_ref`, `a_id`, `b_id`, `change`, `life_changed`, `body_changed`, `wenchang_changed`

Hanya kolom terpilih yang ditampilkan. Nomor baris dimulai dari 1 sesuai urutan dalam berkas Parquet di arsip.

**Baris 9**

- `case` = `FPX-009`
- `a_ref` = `449`
- `b_ref` = `450`
- `a_id` = `ZW-07-00`
- `b_id` = `ZW-08-00`
- `change` = `month`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `false`

**Baris 25**

- `case` = `FPX-025`
- `a_ref` = `481`
- `b_ref` = `482`
- `a_id` = `ZW-01-01`
- `b_id` = `ZW-01-00`
- `change` = `hour`
- `life_changed` = `true`
- `body_changed` = `true`
- `wenchang_changed` = `true`

**Hal yang perlu diperiksa** · a_ref dan b_ref adalah nomor baris dalam tabel acuan bertanggal yang dimulai dari 1. Kurangi 1 untuk indeks Python.

#### Ulangi perhitungan

Ekstrak ZIP lalu buka folder berisi berkas Parquet yang dipilih. Jalankan kode berikut dengan Python yang sudah dilengkapi paket datasets. Kode ini membaca berkas lokal dengan indeks baris mulai dari 0.

```python
from hashlib import sha256
from pathlib import Path
from datasets import load_dataset

path = Path("chart_pairs.parquet").resolve(strict=True)
digest = "c8687f728f10500dc71b8dbed4d7f4ffa3945d912174e3983ca98be3a20376c7"
assert sha256(path.read_bytes()).hexdigest() == digest
ds = load_dataset(
    "parquet", data_files={"test": str(path)}, split="test"
)
assert len(ds) == 168
fields = [
    "case",
    "a_ref",
    "b_ref",
    "a_id",
    "b_id",
    "change",
    "life_changed",
    "body_changed",
    "wenchang_changed",
]
for i in [8, 24]:
    record = ds[i]
    result = {}
    for field in fields:
        value = record
        for part in field.split("."):
            value = value[part]
        result[field] = value
    print(i + 1, result)
```

## Cara menggabungkan tabel

Nilai side dalam Rule Evidence berupa huruf kecil. Ubah ke huruf kapital untuk menggabungkannya dengan Timing. Untuk Chart Studies, uraikan dulu daftar aliases menjadi satu baris per elemen. Birth Time Windows menggunakan sistem ID tersendiri.

## Sumber dan penggunaan kembali

Periksa arsip dengan SHA256SUMS sebelum menjalankan skrip. Baca juga pemberitahuan tentang materi pihak ketiga.

Saat mengutip, cantumkan nama dataset, versi, konfigurasi, pengenal baris, dan sumber asli. Untuk hasil yang berkaitan dengan waktu, sertakan pula zona waktu dan pengaturan perhitungan.

[NOTICE.md](https://github.com/PRCrecluse/fatepal/blob/timing-data-v1.0.0/NOTICE.md) · [Chart Lab](https://prcrecluse.github.io/fatepal/) · [Kode sumber](https://github.com/PRCrecluse/fatepal)
