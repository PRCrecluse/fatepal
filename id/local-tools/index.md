# MCP lokal untuk BaZi dan Zi Wei · FatePal

Jalankan 18 alat BaZi, Zi Wei Dou Shu, dan astrologi Barat dengan Node.js. Ulangi contoh, lalu periksa dasar tiap penjelasan pada kolom hasil yang dikembalikan server.

[Panduan alat](https://prcrecluse.github.io/fatepal/id/local-tools/) · [Unduh ZIP luring](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [JSON](https://prcrecluse.github.io/fatepal/local-tools/catalog.json) · [Skema masukan](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

## Apa yang berubah dari menit ke menit?

Contoh ini memakai waktu Matahari sejati pada 4 April 2024 di 120° BT, UTC+08:00. Sepuluh kemungkinan waktu menghasilkan tiga versi refleksi tentang pekerjaan. Pertanyaan terakhir tetap sama, tetapi dasarnya berubah setiap menit.

Saat serah terima terakhir, langkah mana yang diperhatikan?

- A · 15:00–15:02 · Membagi sumber daya yang terbatas / Memeriksa keputusan dengan panduan tepercaya
- B · 15:03–15:05 · Membuat draf yang bisa dipakai orang lain / Memeriksa keputusan dengan panduan tepercaya
- C · 15:06–15:09 · Membuat draf yang bisa dipakai orang lain / Berbagi tugas sama rata dengan rekan

[Lihat contoh](https://prcrecluse.github.io/fatepal/id/local-tools/#local_birth_time_report)

## Privasi dan batasan

Semua contoh memakai data rekaan. Server dapat berjalan luring, tetapi klien dapat menyimpan atau meneruskan permintaan. Gunakan klien tepercaya, minta persetujuan dan jangan masukkan nama. Bagan hanya untuk kajian budaya dan tidak dapat menentukan jam lahir atau memprediksi peristiwa.

## Mengapa pukul 12:50 bisa masuk jam Kambing?

Jakarta · 2024-02-29 · Asia/Jakarta

Di titik A di Jakarta, waktu Matahari menjadi 12:44:55 dan pilar jam tetap 戊午. Di titik pembanding B pada 111° BT, waktu menjadi 13:01:32 sehingga pilarnya berganti ke 己未. Kedua titik memakai UTC+07:00.

| Catatan dan acuan | Jam BaZi | Empat Pilar | Istana Kehidupan |
| --- | --- | --- | --- |
| A · WIB | 12:50:00 | 甲辰 丙寅 癸亥 戊午 | 申 |
| A · Matahari | 12:44:55 | 甲辰 丙寅 癸亥 戊午 | 申 |
| B · WIB | 12:50:00 | 甲辰 丙寅 癸亥 戊午 | 申 |
| B · Matahari | 13:01:32 | 甲辰 丙寅 癸亥 己未 | 未 |

Uji contoh kota

```sh
node check.mjs --city jakarta
```

[Lihat perhitungan](https://prcrecluse.github.io/fatepal/id/guides/) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/cities/jakarta.jsonl) · [Permintaan · JSON](https://prcrecluse.github.io/fatepal/local-tools/cities.json) · [Kode dan data contoh](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/guides/cities.mjs)

## Mulai

Ekstrak ZIP dan buka terminal di folder tersebut. Gunakan Node.js 20 atau lebih baru untuk menjalankan satu contoh atau memeriksa semuanya. Tidak perlu memasang paket atau memakai kunci API.

Jalankan satu contoh

```sh
node check.mjs local_birth_time_report
```

Periksa 18 contoh

```sh
node check.mjs
```

Baca jalur mulai dari result.structuredContent. Jumlah menunjukkan panjang larik. Perintah menampilkan seluruh hasil terstruktur. Kolom asli mengikuti bahasa permintaan atau mesin. Ke-71 pemeriksaan berlaku untuk contoh ini.

## Pilih alat

Opsi pertama mengizinkan masukan lokal dan mengaktifkan tujuh alat dasar. Tambahkan grup sesuai kebutuhan. Untuk klien stdio, tentukan jalur absolut ke Node dan fatepal.mjs. Kirim setiap opsi sebagai argumen terpisah. Halaman ini hanya menyusun perintah.

```sh
node fatepal.mjs --allow-local-inputs
```

- Alat dasar (7) · `--allow-local-inputs`
- Perbandingan pribadi (+1) · `--allow-personal-reports`
- Kajian bagan (+3) · `--allow-chart-studies`
- Siklus dan waktu (+6) · `--allow-timing`
- Jam lahir belum pasti (+1) · `--allow-birth-time-report`

## Alat dasar

### 01 · Pukul 01:30 di New York itu kapan?

Pada 7 November 2021, pukul 01:30 terjadi dua kali, yakni 05:30 dan 06:30 UTC. Pertahankan kedua kemungkinan sampai selisih waktunya diketahui.

[`local_resolve_time`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_resolve_time)

Jalankan satu contoh

```sh
node check.mjs local_resolve_time
```

Kolom yang diharapkan · `result.structuredContent`

- `/status` → `"fold"`
- `/candidates/0/utc` → `"2021-11-07T05:30:00Z"`
- `/candidates/1/utc` → `"2021-11-07T06:30:00Z"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_resolve_time",
    "arguments": {
      "local": "2021-11-07T01:30",
      "timeZone": "America/New_York"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L5) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_resolve_time.jsonl)

### 02 · Bisakah saya melihat bab Zi Wei tanpa data kelahiran?

Bisa. Katalog memuat 13 bab dan 83 ID aturan. ID bab pertama adalah life. Anda bisa memilih bab sebelum memasukkan data kelahiran.

[`local_catalog`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_catalog)

Jalankan satu contoh

```sh
node check.mjs local_catalog
```

Kolom yang diharapkan · `result.structuredContent`

- `/system` → `"ziwei"`
- Jumlah `/chapters` → `13`
- Jumlah `/rules` → `83`
- `/chapters/0/id` → `"life"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_catalog",
    "arguments": {
      "system": "ziwei"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L4) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_catalog.jsonl)

### 03 · Bagaimana jika saya memilih 01:30 yang pertama?

UTC−04:00 memilih waktu yang lebih awal. Empat pilarnya adalah 辛丑 戊戌 己未 乙丑, Istana Kehidupan berada di 戌 dan asendennya Virgo.

[`local_chart`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_chart)

Jalankan satu contoh

```sh
node check.mjs local_chart
```

Kolom yang diharapkan · `result.structuredContent`

- `/zoneChecks/input/occurrence` → `1`
- `/summary/pillars` → `"辛丑 戊戌 己未 乙丑"`
- `/summary/lifeBranch` → `"戌"`
- `/summary/ascendantSign` → `"Virgo"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_chart",
    "arguments": {
      "input": {
        "date": "2021-11-07",
        "time": "01:30",
        "gender": "female",
        "longitude": -74.006,
        "latitude": 40.7128,
        "offset": -4,
        "solar": false,
        "midnight": true,
        "timeZone": "America/New_York"
      },
      "includeClocks": true,
      "includeCycle": true
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L7) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chart.jsonl)

### 04 · Mengapa bab pertama menyebut dua bintang?

Istana Kehidupan di 丑 memuat 太陽 dan 太陰. Periksa cabang, daftar bintang, dan ID aturan untuk melacak dasar penjelasan.

[`local_chapter`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_chapter)

Jalankan satu contoh

```sh
node check.mjs local_chapter
```

Kolom yang diharapkan · `result.structuredContent`

- `/chapter` → `1`
- `/fields/~1palaces~111~1branch` → `"丑"`
- `/fields/~1palaces~111~1stars` → `["太陽","太陰"]`
- `/rule` → `"zw.life.seat.太陽+太陰.change"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "local_chapter",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "ziwei",
      "chapter": 1,
      "language": "both"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 8](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L8) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_chapter.jsonl)

### 05 · Apakah terbentuk Grand Trine?

Tidak ada kombinasi yang memenuhi syarat. Kandidat terdekat pun gagal dalam tiga pemeriksaan. Anda bisa melihat kondisi yang gagal satu per satu.

[`local_rule`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_rule)

Jalankan satu contoh

```sh
node check.mjs local_rule
```

Kolom yang diharapkan · `result.structuredContent`

- `/result/id` → `"grand-trine"`
- `/result/status` → `"miss"`
- Jumlah `/result/instances` → `0`
- Jumlah `/evidence/failedChecks` → `3`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "local_rule",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "western",
      "rule": "grand-trine"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 9](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L9) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_rule.jsonl)

### 06 · Cabang mana yang mendasari pertanyaan tentang hubungan?

Cabang hari 丑 berbenturan dengan cabang jam 未. Penunjuk mengarah ke interaksi dalam satu bagan. Hasil ini tidak mengukur kecocokan dua orang.

[`local_relationship`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_relationship)

Jalankan satu contoh

```sh
node check.mjs local_relationship
```

Kolom yang diharapkan · `result.structuredContent`

- `/rule/ruleId` → `"day-hour-clash"`
- `/selected/0/id` → `"CLASH:day:丑|hour:未"`
- `/selected/0/pointer` → `"/interactions/0/id"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "local_relationship",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 12](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L12) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_relationship.jsonl)

### 07 · Bisakah dasarnya berubah tanpa mengubah teks?

Perubahan dari 09:37 ke 13:37 mengubah jalur dan nilai rujukan dalam bab hubungan BaZi berbahasa Inggris. Teksnya tetap sama.

[`local_compare_chapter`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_compare_chapter)

Jalankan satu contoh

```sh
node check.mjs local_compare_chapter
```

Kolom yang diharapkan · `result.structuredContent`

- `/id` → `"love"`
- `/readings/en/kind` → `"evidence-only"`
- `/readings/en/changed/reading` → `false`
- `/readings/en/changed/evidence` → `true`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 13,
  "method": "tools/call",
  "params": {
    "name": "local_compare_chapter",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "time": "09:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "right": {
        "date": "1995-06-15",
        "time": "13:37",
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "offset": 8,
        "solar": false,
        "midnight": false
      },
      "system": "bazi",
      "chapter": 4,
      "language": "en"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs
```

[Baris sumber 14](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-mcp.jsonl#L14) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_chapter.jsonl)

## Perbandingan pribadi

### 08 · Apa dampak pergantian hari pukul 23:00 alih-alih tengah malam?

Pada saat yang sama, 23:36, laporan pekerjaan memuat lima pengamatan yang tetap dan lima yang berubah. Batang hari beralih dari 壬 ke 癸.

[`local_personal_report`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_personal_report)

Jalankan satu contoh

```sh
node check.mjs local_personal_report
```

Kolom yang diharapkan · `result.structuredContent`

- `/comparison/changedInputs` → `["midnight"]`
- Jumlah `/comparison/stable` → `5`
- Jumlah `/comparison/changed` → `5`
- `/comparison/changed/0` → `"日干 · 壬 → 癸"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_personal_report",
    "arguments": {
      "topic": "work",
      "language": "zh-CN",
      "left": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "right": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": false
      }
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-personal-reports
```

[Baris sumber 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-personal-report.jsonl#L4) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_personal_report.jsonl)

## Kajian bagan

### 09 · Menit mana yang cocok dengan keempat pilar?

Dari 181 menit antara 08:30 dan 11:30, termasuk kedua ujungnya, 120 menit cocok. Jika mulai dari 0, posisi 30 hingga 149 berarti 09:00 hingga 10:59.

[`local_reverse_pillars`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_reverse_pillars)

Jalankan satu contoh

```sh
node check.mjs local_reverse_pillars
```

Kolom yang diharapkan · `result.structuredContent`

- `/coverage/checked` → `181`
- `/coverage/matchingMinutes` → `120`
- `/matches/0/fromMinute` → `30`
- `/matches/0/toMinute` → `149`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_reverse_pillars",
    "arguments": {
      "input": {
        "pillars": "乙亥 壬午 丁丑 乙巳",
        "from": "1995-06-15T08:30",
        "to": "1995-06-15T11:30",
        "longitude": 120,
        "solar": false,
        "midnight": false,
        "offset": 8,
        "probe": "1995-06-15T09:37"
      },
      "language": "en"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Baris sumber 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L4) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_reverse_pillars.jsonl)

### 10 · Apakah Istana Kehidupan dan Istana Tubuh berimpit?

Di sini indeks keduanya 4. Indeks pertama adalah 0, jadi lihat elemen kelima. Cabangnya 午 dan bintang utamanya 七殺.

[`local_ziwei_palaces`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_ziwei_palaces)

Jalankan satu contoh

```sh
node check.mjs local_ziwei_palaces
```

Kolom yang diharapkan · `result.structuredContent`

- `/lifePalaceIndex` → `4`
- `/bodyPalaceIndex` → `4`
- `/palaces/4/branch` → `"午"`
- `/palaces/4/majorStars/0/name` → `"七殺"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_palaces",
    "arguments": {
      "input": {
        "date": "2016-06-19",
        "time": "23:36",
        "gender": "male",
        "longitude": 120,
        "latitude": 30.25,
        "offset": 8,
        "solar": false,
        "midnight": true
      },
      "language": "en"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Baris sumber 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L7) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_palaces.jsonl)

### 11 · Apakah Venus berpindah jika sistem rumah berubah?

Bujur Venus tetap sama. Whole Sign menempatkannya di rumah ketiga, sedangkan sistem rumah sama besar menempatkannya di rumah kedua karena titik awal berbeda.

[`local_compare_houses`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_compare_houses)

Jalankan satu contoh

```sh
node check.mjs local_compare_houses
```

Kolom yang diharapkan · `result.structuredContent`

- `/trace/body` → `"Venus"`
- `/trace/wholeSign/house` → `3`
- `/trace/equal/house` → `2`
- `/trace/changed` → `true`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_compare_houses",
    "arguments": {
      "input": {
        "datetime": "2024-04-09T02:00:00+08:00",
        "latitude": 25.033,
        "longitude": 121.5654
      },
      "language": "en",
      "body": "Venus"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-chart-studies
```

[Baris sumber 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-chart-studies.jsonl#L10) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_compare_houses.jsonl)

## Siklus dan waktu

### 12 · Mengapa tahun 2002 terbagi menjadi tiga periode?

Tahun beralih dari 辛巳 ke 壬午 sebelum siklus peruntungan pertama, 癸未, dimulai. Kedua batas itu membagi tahun menjadi tiga bagian.

[`local_luck_cycle`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_luck_cycle)

Jalankan satu contoh

```sh
node check.mjs local_luck_cycle
```

Kolom yang diharapkan · `result.structuredContent`

- `/study/bazi/status` → `"CALCULATED"`
- `/study/bazi/first/ganZhi` → `"癸未"`
- `/study/bazi/first/version` → `"DAYUN_SECOND_V2"`
- Jumlah `/study/bazi/segments` → `3`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_luck_cycle",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "query": {
        "year": 2002,
        "termOffset": 8
      }
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Baris sumber 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L4) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_luck_cycle.jsonl)

### 13 · Bagaimana membaca lapisan bulanan pada 8 Agustus 2025?

Pada usia nominal 31 tahun, indeks bulanan adalah 9 dan pasangannya 癸未. Bedakan pasangan ini dari istana kelahiran pada indeks yang sama.

[`local_ziwei_timing`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_ziwei_timing)

Jalankan satu contoh

```sh
node check.mjs local_ziwei_timing
```

Kolom yang diharapkan · `result.structuredContent`

- `/study/ziwei/nominalAge` → `31`
- `/study/ziwei/layers/monthly/index` → `9`
- `/study/ziwei/layers/monthly/stem` → `"癸"`
- `/study/ziwei/layers/monthly/branch` → `"未"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "local_ziwei_timing",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "date": "2025-08-08",
      "language": "zh-TW"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Baris sumber 5](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L5) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_ziwei_timing.jsonl)

### 14 · Apakah Matahari mendekati posisi Jupiter saat lahir?

Ya. Matahari sudah berada dalam batas toleransi konjungsi. Fase applying menunjukkan jarak sudut masih mengecil.

[`local_transit_aspects`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_transit_aspects)

Jalankan satu contoh

```sh
node check.mjs local_transit_aspects
```

Kolom yang diharapkan · `result.structuredContent`

- `/study/western/rows/0/id` → `"Sun:conjunction:Jupiter"`
- `/study/western/rows/0/inOrb` → `true`
- `/study/western/rows/0/phase` → `"applying"`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "local_transit_aspects",
    "arguments": {
      "input": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "en"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Baris sumber 6](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L6) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_transit_aspects.jsonl)

### 15 · Apa yang tetap sama ketika jam lahir bergeser empat jam?

Pada 09:37 dan 13:37, empat pilar dan indeks bulanan Zi Wei berbeda. Siklus peruntungan pertama dan aspek terpilih tetap sama.

[`local_timing_report`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_timing_report)

Jalankan satu contoh

```sh
node check.mjs local_timing_report
```

Kolom yang diharapkan · `result.structuredContent`

- `/study/equal/pillars` → `false`
- `/study/equal/firstCycle` → `true`
- `/study/equal/monthlyIndex` → `false`
- `/study/equal/aspect` → `true`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "local_timing_report",
    "arguments": {
      "left": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "right": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "13:37"
      },
      "target": {
        "date": "2002-12-01",
        "time": "13:00:00",
        "offset": 8,
        "transit": "Sun",
        "natal": "Jupiter",
        "aspect": "conjunction",
        "orb": 6
      },
      "language": "zh-CN"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Baris sumber 7](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L7) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_timing_report.jsonl)

### 16 · Adakah interaksi yang membutuhkan cabang siklus dan cabang tahunan sekaligus?

Dari sembilan interaksi pada enam posisi, satu memakai keduanya, yaitu indeks 5. Hitung setiap posisi meski karakter cabangnya sama.

[`local_branch_interactions`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_branch_interactions)

Jalankan satu contoh

```sh
node check.mjs local_branch_interactions
```

Kolom yang diharapkan · `result.structuredContent`

- Jumlah `/study/branchStudy/supplied` → `6`
- Jumlah `/study/branchStudy/interactions` → `9`
- Jumlah `/study/branchStudy/indices/joint` → `1`
- `/study/branchStudy/indices/joint/0` → `5`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "local_branch_interactions",
    "arguments": {
      "branches": {
        "yearBranch": "亥",
        "monthBranch": "午",
        "dayBranch": "丑",
        "hourBranch": "未",
        "dayunBranch": "未",
        "annualBranch": "午"
      },
      "language": "zh-CN"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Baris sumber 10](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L10) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_branch_interactions.jsonl)

### 17 · Bisakah perbedaan satu detik mengubah awal siklus?

Selama 60 detik pada 09:37, keempat pilar tetap sama tetapi ada 60 waktu mulai siklus yang berbeda. Mengetahui menit saja belum cukup untuk memilih satu.

[`local_bazi_seconds`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_bazi_seconds)

Jalankan satu contoh

```sh
node check.mjs local_bazi_seconds
```

Kolom yang diharapkan · `result.structuredContent`

- `/study/precision/counts/seconds` → `60`
- `/study/precision/counts/calculated` → `60`
- `/study/precision/counts/distinctPillars` → `1`
- `/study/precision/counts/distinctOnsets` → `60`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 14,
  "method": "tools/call",
  "params": {
    "name": "local_bazi_seconds",
    "arguments": {
      "birth": {
        "date": "1995-06-15",
        "offset": 8,
        "gender": "female",
        "longitude": 120,
        "latitude": 30,
        "solar": false,
        "midnight": false,
        "time": "09:37"
      },
      "language": "zh-CN",
      "includeClocks": true
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-timing
```

[Baris sumber 15](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-timing.jsonl#L15) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_bazi_seconds.jsonl)

## Jam lahir belum pasti

### 18 · Seberapa stabil laporan dari 15:00 hingga 15:09?

Kalimat refleksi berubah pada 15:03 dan 15:06. Pertanyaan terakhir punya satu redaksi dengan sepuluh dasar berbeda. Durasi dan pengulangan tidak menentukan jam lahir.

[`local_birth_time_report`](https://prcrecluse.github.io/fatepal/id/local-tools/#local_birth_time_report)

Jalankan satu contoh

```sh
node check.mjs local_birth_time_report
```

Kolom yang diharapkan · `result.structuredContent`

- `/coverage/calculated` → `10`
- `/prompts/1/id` → `"finding"`
- `/prompts/1/distinct` → `3`
- `/prompts/4/id` → `"check2"`
- `/prompts/4/distinct` → `1`
- `/prompts/4/bases` → `10`

Permintaan

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "local_birth_time_report",
    "arguments": {
      "input": {
        "date": "2024-04-04",
        "offset": 8,
        "latitude": 30.25,
        "longitude": 120,
        "gender": "female",
        "solar": true,
        "midnight": false,
        "from": "15:00",
        "to": "15:09"
      },
      "topic": "work",
      "language": "zh-CN",
      "line": "finding"
    }
  }
}
```

Perintah minimum

```sh
node fatepal.mjs --allow-local-inputs --allow-birth-time-report
```

[Baris sumber 4](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/examples/local-birth-time-report.jsonl#L4) · [Berkas pemutaran ulang · JSONL](https://prcrecluse.github.io/fatepal/local-tools/examples/local_birth_time_report.jsonl)

## Cara mengutip

Sertakan nama alat, baris masukan pada versi terkait, dan kolom hasil yang dipakai. Catat zona waktu dan batas hari saat membandingkan bagan. Versi paket ZIP adalah 1.0.0 dan versi aplikasi yang dilaporkan server adalah 1.5.0.

[Sumber dan lisensi](https://github.com/PRCrecluse/fatepal/blob/local-guide-v1.0.0/web/local-tools/NOTICE.md) · [Metode](https://github.com/PRCrecluse/fatepal/tree/local-guide-v1.0.0/web/local-tools) · [Panduan alat · JSON](https://prcrecluse.github.io/fatepal/local-tools/answers.json) · [Berkas pemutaran ulang · 18](https://prcrecluse.github.io/fatepal/local-tools/requests.jsonl) · [Panduan pengembang](https://fatepal.ai/id/developers) · [Kumpulan data](https://prcrecluse.github.io/fatepal/id/datasets/) · [MCP 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) · [stdio](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [tools/call](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

## Bahasa

[English](https://prcrecluse.github.io/fatepal/local-tools/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/local-tools/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/local-tools/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/local-tools/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/local-tools/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/local-tools/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/local-tools/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/local-tools/index.md) · [Português do Brasil](https://prcrecluse.github.io/fatepal/pt-br/local-tools/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/local-tools/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/local-tools/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/local-tools/index.md)
