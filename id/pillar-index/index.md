# Kapan keempat pilar ini muncul?

Temukan setiap menit yang cocok dengan Empat Pilar pada 120° BT, UTC+08:00. Bandingkan waktu Matahari sejati, jam sipil, dan pergantian hari pukul 23.00 atau 00.00.

120° BT · UTC+08:00 · Tanpa waktu musim panas

[Cari rentang waktu](https://prcrecluse.github.io/fatepal/id/pillar-index/)

[Qingming · 3 menit](https://prcrecluse.github.io/fatepal/id/pillar-index/#qingming) · [Lichun · 1 menit](https://prcrecluse.github.io/fatepal/id/pillar-index/#lichun) · [Jam Zi larut](https://prcrecluse.github.io/fatepal/id/pillar-index/#zi) · [Juni · 2 jam](https://prcrecluse.github.io/fatepal/id/pillar-index/#june) · [Dua rentang 14 menit](https://prcrecluse.github.io/fatepal/id/pillar-index/#apart)

Perbandingan · 2024-04-04

## Mengapa hanya tiga menit yang cocok pada 4 April 2024?

**甲辰 丁卯 戊戌 庚申** · Matahari sejati · 23:00

- 2024-04-04 15:03 – 15:05 · 3 menit
- 2084-03-20 15:08 – 17:07 · 120 menit

Jam sipil, termasuk menit pertama dan terakhir.

Dalam kalender ini, Qingming dimulai pukul 15:02:17. Pukul 15:03 pada jam sipil setara dengan 15:00:07 menurut Matahari sejati. Jam Shen sudah dimulai, tetapi pilar bulan masih 丁卯. Pada 15:05, waktu Matahari menunjukkan 15:02:07, sepuluh detik sebelum batas. Pukul 15:06, pilar bulan sudah 戊辰. Keempat pilar itu muncul lagi pada 20 Maret 2084.

| Jam sipil | Waktu Matahari | Bulan terkoreksi | Jam terkoreksi |
| --- | --- | --- | --- |
| 15:02 | 14:59:07 | 丁卯 | 己未 |
| 15:03 | 15:00:07 | 丁卯 | 庚申 |
| 15:04 | 15:01:07 | 丁卯 | 庚申 |
| 15:05 | 15:02:07 | 丁卯 | 庚申 |
| 15:06 | 15:03:07 | 戊辰 | 庚申 |

## Apa yang luput dari 12 sampel per hari?

Kami memeriksa sampel terbuka OpenFate dari 1 Januari 1900 hingga 22 November 2026 di 120° BT, dengan awal hari pukul 23:00 waktu Matahari sejati. Sebanyak 556.164 waktu sampel menghasilkan 402.736 susunan berbeda. Seluruh 66.739.680 menit menghasilkan 403.429 susunan. Dari 693 susunan tambahan, 692 bersinggungan dengan pergantian bulan surya dan satu berada di akhir periode. Perbandingan ini hanya mengukur cakupan sampel.

[OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0) · [693 rentang tambahan](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)

## Mengapa dua rentang 14 menit sama sekali tidak beririsan?

Pada 8 November 1921, 辛酉 己亥 乙亥 己卯 cocok pada 06:30–06:43 menurut waktu matahari sejati dan 06:46–06:59 menurut waktu sipil. Masing-masing berlangsung 14 menit dengan jeda 2 menit.

Jika hari berganti pukul 23:00, ada 497.270 susunan Empat Pilar dalam indeks 1900–2099 dengan jumlah menit yang sama pada kedua cara. Hanya 6.533 di antaranya yang juga cocok pada menit yang persis sama.

[Dua rentang 14 menit](https://prcrecluse.github.io/fatepal/id/pillar-index/#apart) · [Metode dan data](https://github.com/PRCrecluse/fatepal/blob/main/notebooks/pillar-index/README.md)

## Kedua cara menghasilkan 123 menit. Berapa menit yang sama?

Untuk 甲辰 丁卯 戊戌 庚申, waktu sipil dan waktu matahari sejati masing-masing menghasilkan 123 menit yang cocok. Sebanyak 112 menit cocok dengan keduanya. Setelah digabung, ada 134 menit yang berbeda.

[Periksa 5 baris sumber](https://prcrecluse.github.io/fatepal/id/datasets/#intervals) · [JSON](https://prcrecluse.github.io/fatepal/datasets/overlap.json)

## Bisakah empat pilar memastikan waktu lahir?

Susunan yang sama bisa berulang puluhan tahun kemudian. Indeks memakai selisih waktu tetap dan detik nol setiap menit. Batas bulan mengikuti acuan waktu pilihan Anda. Bujur lain, perubahan zona waktu pada masa lalu, dan peralihan di tengah menit perlu dihitung terpisah. Hasilnya tidak bisa memastikan identitas atau waktu lahir seseorang.

[Bandingkan jam lahir di FatePal](https://fatepal.ai/id/tools/birth-hour)

## FatePal Pillar Index 1.0.0

Keempat pengaturan mencakup 105.190.560 menit dalam 1.866.256 baris. Untuk satu kolom, gabungkan hasil yang berurutan sebelum menghitung rentangnya.

- [Unduh tabel](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/FatePal-Pillar-Index-1.0.0.zip)
- [Parquet](https://github.com/PRCrecluse/fatepal/releases/download/pillar-index-v1.0.0/intervals.parquet)
- [Kode dan pengujian](https://github.com/PRCrecluse/fatepal/tree/pillar-index-v1.0.0/experiments/pillar-index)
- [FatePal Pillar Index 1.0.0](https://github.com/PRCrecluse/fatepal/releases/tag/pillar-index-v1.0.0)
- [693 rentang tambahan](https://prcrecluse.github.io/fatepal/pillar-index/additional.csv)
- [JSON](https://prcrecluse.github.io/fatepal/pillar-index/summary.json)
- [OpenFate BaZi Corpus 2.1.0](https://github.com/openfate-ai/bazi-engine/releases/tag/corpus-v2.1.0)
- [Sumber dan lisensi](https://github.com/PRCrecluse/fatepal/blob/pillar-index-v1.0.0/huggingface/pillar-index/attribution.txt)
- [Lokasi lain](https://prcrecluse.github.io/fatepal/id/reverse-bazi/)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[English](https://prcrecluse.github.io/fatepal/pillar-index/) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/pillar-index/) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/pillar-index/) · [日本語](https://prcrecluse.github.io/fatepal/ja/pillar-index/) · [한국어](https://prcrecluse.github.io/fatepal/ko/pillar-index/) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/pillar-index/) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/pillar-index/) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/pillar-index/) · [Español](https://prcrecluse.github.io/fatepal/es/pillar-index/) · [Français](https://prcrecluse.github.io/fatepal/fr/pillar-index/) · [Deutsch](https://prcrecluse.github.io/fatepal/de/pillar-index/) · [Italiano](https://prcrecluse.github.io/fatepal/it/pillar-index/)
