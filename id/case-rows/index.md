# Telusuri data di balik sebuah bagan · FatePal

Pilih A atau B dari sepasang contoh sintetis. Ikuti satu masukan dalam perhitungan BaZi, Zi Wei Dou Shu dan astrologi Barat, lalu kutip baris yang tepat di berkas Parquet.

[Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/) · [Panduan dataset](https://prcrecluse.github.io/fatepal/id/datasets/) · [JSON](https://prcrecluse.github.io/fatepal/case-rows/index.json) · [CSV](https://prcrecluse.github.io/fatepal/case-rows/rows.csv)

## Sepuluh tabel sumber · FPX-025-B

Gunakan ID pasangan dan sisi untuk masukan, lalu ID lengkap dengan sisi untuk waktu. Periksa aliases di setiap tabel istana dan rumah secara terpisah. Hubungkan penilaian ke definisi dengan system dan rule.

Kedua ujung rentang disertakan. Posisi Python mulai dari 0 dan nomor baris panduan dimulai dari 1.

[FPX-025-B](https://prcrecluse.github.io/fatepal/id/case-rows/#FPX-025-B) · [Buka bagan (en)](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en&side=B) · [Lihat rincian waktu (en)](https://prcrecluse.github.io/fatepal/timing-data/#FPX-025-B/cycle)

Waktu setempat · 2024-02-29 01:04 UTC+08:00 · 2024-02-28T17:04:00Z

Jam BaZi · 2024-02-29T00:31:26 · 甲辰 丙寅 癸亥 壬子

| Parquet | Kolom pencarian | Posisi mulai dari 0 | Nomor baris mulai dari 1 |
|---|---|---|---|
| [pairs](https://prcrecluse.github.io/fatepal/id/datasets/#pairs) | FPX-025 | 24 | 25 |
| [inputs](https://prcrecluse.github.io/fatepal/id/datasets/#inputs) | FPX-025 · b | 49 | 50 |
| [rules](https://prcrecluse.github.io/fatepal/id/datasets/#rules) | system + rule | 0–146 | 1–147 |
| [evaluations](https://prcrecluse.github.io/fatepal/id/datasets/#evaluations) | FPX-025 · b | 7203–7349 | 7204–7350 |
| [endpoints](https://prcrecluse.github.io/fatepal/id/datasets/#endpoints) | FPX-025-B | 49 | 50 |
| [birth_seconds](https://prcrecluse.github.io/fatepal/id/datasets/#birth_seconds) | FPX-025-B | 2940–2999 | 2941–3000 |
| [ziwei_layers](https://prcrecluse.github.io/fatepal/id/datasets/#ziwei_layers) | FPX-025-B | 980–999 | 981–1000 |
| [transit_aspects](https://prcrecluse.github.io/fatepal/id/datasets/#transit_aspects) | FPX-025-B | 5880–5999 | 5881–6000 |
| [ziwei_borrowing](https://prcrecluse.github.io/fatepal/id/datasets/#ziwei_borrowing) | FPX-001-A | 0–11 | 1–12 |
| [house_placements](https://prcrecluse.github.io/fatepal/id/datasets/#house_placements) | FPX-025-A | 240–249 | 241–250 |

## Empat contoh yang perlu dicermati

### Mengapa satu masukan punya dua ID bagan?

Cari FPX-025-B di daftar aliases masing-masing tabel. Tabel istana Zi Wei memakai FPX-001-A pada posisi 0–11. Tabel rumah memakai FPX-025-A pada 240–249. Pencocokan langsung dengan chart_id di kedua tabel hanya menemukan 88 dari 336 masukan. Uraikan setiap daftar alias secara terpisah untuk menemukan seluruh 336 masukan.

[FPX-025-B](https://prcrecluse.github.io/fatepal/id/case-rows/#FPX-025-B)

### Bisakah ringkasan yang sama menyembunyikan perpindahan bintang?

Pada FPX-022, menggeser pergantian hari dari tengah malam ke pukul 23.00 mengubah tanggal Zi Wei dari 4 menjadi 5 Oktober 2020. Ringkasan waktu menampilkan bintang utama yang sama. Namun empat bintang tambahan berpindah dan memengaruhi tujuh istana. Misalnya, 恩光 berpindah dari 僕役 di posisi 504 ke 遷移 di 517. Ringkasan membedakan 124 bagan, sedangkan tabel istana membedakan 125.

[FPX-022-B](https://prcrecluse.github.io/fatepal/id/case-rows/#FPX-022-B)

### Jam mana yang lebih cepat satu detik?

Waktu tercatat FPX-026-B adalah 03:04. Pada posisi 51 di inputs, jam BaZi menunjukkan 02:57:15 dan Zi Wei 02:57:16. Angka 1 pada clock_delta_seconds mengukur selisih kedua jam ini. Selisih ini muncul pada 11 masukan.

[FPX-026-B](https://prcrecluse.github.io/fatepal/id/case-rows/#FPX-026-B)

### Apakah awal siklus yang kosong boleh dianggap nol?

Pada 7 November 2021, pukul 01:30 muncul dua kali di New York. Di FPX-049, pukul 05:30 dan 06:30 UTC sama-sama memunculkan perbedaan pilar bulan antara 戊戌 dan 己亥. Biarkan waktu awal siklus kosong. Empat masukan FPX-049 dan FPX-053 mencakup 240 sampel per detik yang tidak dapat dihitung.

[FPX-049-B](https://prcrecluse.github.io/fatepal/id/case-rows/#FPX-049-B)

## Ulangi di komputer Anda

Ekstrak paket dan instal PyArrow. Letakkan empat ZIP asli di archives, lalu jalankan perintah berikut dari direktori utama paket. Anda juga dapat memakai --data dengan direktori induk folder data hasil ekstraksi.

[Paket luring](https://github.com/PRCrecluse/fatepal/releases/download/case-rows-v1.0.0/FatePal-Case-Rows-1.0.0.zip) · [Python](https://github.com/PRCrecluse/fatepal/tree/case-rows-v1.0.0/huggingface/case-rows)

```sh
python case_rows.py --archives archives --endpoint FPX-025-B
python case_rows.py --archives archives --endpoint FPX-025-B --table ziwei_borrowing --row 0
python audit_rows.py --archives archives index.json
```

- [FatePal Chart Pairs](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-HuggingFace.zip) · v1.5.0 · SHA-256 79ec0521a9775684b96808d72e43637c6577b60f5a3678ec0c2d944d86a28669
- [FatePal Rule Evidence](https://github.com/PRCrecluse/fatepal/releases/download/v1.5.0/FatePal-Rule-Evidence.zip) · v1.5.0 · SHA-256 9290cdb2321cc654b27e20a1e485e9806e69af76bcc9870156e4c4000d141640
- [FatePal Timing](https://github.com/PRCrecluse/fatepal/releases/download/timing-data-v1.0.0/FatePal-Timing.zip) · timing-data-v1.0.0 · SHA-256 f0680174e0b38f2bfcfe59cdc4c435edc369b92a8ff0c5adf6be48c758d28684
- [FatePal Chart Studies](https://github.com/PRCrecluse/fatepal/releases/download/reports-v1.0.0/FatePal-Chart-Studies.zip) · reports-v1.0.0 · SHA-256 fcc9b5263932eaec1fc22901eb5a36511ca3973ecda41978a76bc0291aab315b

Periksa arsip dengan SHA256SUMS sebelum menjalankan skrip. Baca juga pemberitahuan tentang materi pihak ketiga.

## Sumber dan penggunaan kembali

Sebanyak 168 pasangan menggunakan kembali definisi aturan dan baris bagan. Sepuluh tabel memuat 121.959 baris sumber dengan 174.384 rujukan termasuk pemakaian ulang. Data sintetis ini menguji cara menghitung dan tidak membuktikan akurasi prediksi.

Kontributor FatePal menyusun perbandingan dari sumber yang tercantum. Lisensi MIT berlaku untuk perangkat lunak dan CC BY 4.0 untuk tabel turunan.

FatePal · OpenFate Engineering · OpenFate · SylarLong & iztro contributors · 6tail · Donald Cross

[NOTICE](https://github.com/PRCrecluse/fatepal/blob/case-rows-v1.0.0/huggingface/case-rows/NOTICE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [GitHub](https://github.com/PRCrecluse/fatepal)

- [English · Source rows](https://prcrecluse.github.io/fatepal/case-rows/index.md)
- [简体中文 · 原始行号](https://prcrecluse.github.io/fatepal/zh-cn/case-rows/index.md)
- [繁體中文 · 原始列號](https://prcrecluse.github.io/fatepal/zh-tw/case-rows/index.md)
- [日本語 · 元データの行](https://prcrecluse.github.io/fatepal/ja/case-rows/index.md)
- [한국어 · 원본 행 찾기](https://prcrecluse.github.io/fatepal/ko/case-rows/index.md)
- [Tiếng Việt · Dòng dữ liệu gốc](https://prcrecluse.github.io/fatepal/vi/case-rows/index.md)
- [Bahasa Indonesia · Baris sumber](https://prcrecluse.github.io/fatepal/id/case-rows/index.md)
- [Deutsch · Quellzeilen](https://prcrecluse.github.io/fatepal/de/case-rows/index.md)
- [Português (Brasil) · Linhas de origem](https://prcrecluse.github.io/fatepal/pt-br/case-rows/index.md)
- [Español · Filas de origen](https://prcrecluse.github.io/fatepal/es/case-rows/index.md)
- [Français · Lignes sources](https://prcrecluse.github.io/fatepal/fr/case-rows/index.md)
- [Italiano · Righe di origine](https://prcrecluse.github.io/fatepal/it/case-rows/index.md)
