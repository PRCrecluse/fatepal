# Apakah pukul 12.50 WIB masih termasuk jam Kuda?

FatePal Chart Lab 1.5.0 · Jakarta · Asia/Jakarta

Pada pukul 12.50 WIB, pilar jam tetap 戊午 di titik A. Di titik B, koreksi waktu Matahari mengubahnya menjadi 己未.

[Hasil · JSON](https://prcrecluse.github.io/fatepal/id/guides/example.json) · [Sumber artikel](https://github.com/PRCrecluse/fatepal/blob/main/README.id.md)

Untuk contoh di Jakarta ini, **ya**. Di titik kedua yang lebih ke timur, jawabannya bergantung pada pilihan waktu. Jika memakai jam dinding, keduanya masih masuk jam Kuda (午). Setelah koreksi waktu Matahari sejati, jam di titik kedua sudah melewati pukul 13.00 dan masuk jam Kambing (未).

FatePal Chart Lab membantu Anda membandingkan **BaZi (Empat Pilar), Zi Wei Dou Shu, dan astrologi Barat**. Kita memakai dua koordinat dari [contoh pergeseran bujur di Jakarta](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/id.md) dan menguji waktu yang lebih dekat ke batas pergantian pilar jam.

[**Alat MCP lokal untuk BaZi, Zi Wei Dou Shu, dan astrologi Barat**](https://prcrecluse.github.io/fatepal/id/local-tools/) · [Unduh ZIP luring](https://github.com/PRCrecluse/fatepal/releases/download/local-guide-v1.0.0/FatePal-Local-Tools-1.0.0.zip) · [Skema masukan](https://prcrecluse.github.io/fatepal/local-tools/tools.json)

[Uji contoh kota](https://prcrecluse.github.io/fatepal/id/local-tools/#region) · `node check.mjs --city jakarta` · [Periksa 18 contoh](https://prcrecluse.github.io/fatepal/id/local-tools/#start)

### Tetapkan dulu waktunya

Contoh ini memakai tanggal **29 Februari 2024**. Titik A berada di Jakarta, 6,2088° LS dan 106,8456° BT. Titik B merupakan titik rekaan di lintang yang sama, pada 111° BT. Kita sengaja memakai WIB (UTC+07:00) di kedua titik untuk menguji pengaruh bujur. Program tidak mencari zona waktu dari koordinat.

| Titik | Waktu pada jam dinding | Waktu Matahari untuk BaZi | Pilar jam sebelum → sesudah | Cabang Istana Kehidupan sebelum → sesudah |
| --- | --- | --- | --- | --- |
| A · 106,8456° BT | 12.50.00 | 12.44.55 | 戊午 → 戊午 | 申 → 申 |
| B · 111° BT | 12.50.00 | 13.01.32 | 戊午 → 己未 | 申 → 未 |

Di A, waktu hasil koreksi mundur **5 menit 5 detik**. Di B, waktunya maju **11 menit 32 detik**. Jadi, periksalah jam hasil koreksi sebelum menyimpulkan bahwa pilar jam akan berganti. Tiga pilar pertama, yaitu tahun, bulan, dan hari, tetap **甲辰 丙寅 癸亥**.

**[Pukul 01.30 yang mana?](https://prcrecluse.github.io/fatepal/id/datasets/#observations)** Di New York, jam yang sama muncul dua kali saat waktu musim panas berakhir. Bandingkan dua baris FPW-003 dan periksa selisih waktu terhadap UTC dengan Python. [Lihat 31 tabel dalam 10 set data](https://prcrecluse.github.io/fatepal/id/datasets/).

[**Bagaimana menelusuri satu bagan ke sepuluh tabel sumber?**](https://prcrecluse.github.io/fatepal/id/case-rows/#FPX-025-B) FPX-025-B merujuk ke `FPX-001-A` untuk istana Zi Wei dan `FPX-025-A` untuk rumah astrologi Barat. Telusuri alias tiap tabel untuk menemukan barisnya.

[**Kapan pilar jam BaZi dapat mempersempit pilihan dalam Zi Wei?**](https://prcrecluse.github.io/fatepal/id/datasets/#mcp_checks) Untuk Istana Kehidupan di 丑, Tubuh di 卯, dan pilar jam 壬子, kedua kandidat tetap ada bila batas jam belum diketahui ([FPH-646](https://prcrecluse.github.io/fatepal/id/datasets/#FPH-646)) atau berbeda ([FPH-074](https://prcrecluse.github.io/fatepal/id/datasets/#FPH-074)). Jika batasnya dianggap sama ([FPH-360](https://prcrecluse.github.io/fatepal/id/datasets/#FPH-360)), keduanya gugur. [Telusuri permintaan alat hingga ke bagan asal](https://prcrecluse.github.io/fatepal/id/datasets/#trace=FPX-025-A-2-swap-shared) · [Nilai 858 permintaan](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-Clock-Scoring-1.0.0.zip) · [Unduh seluruh 10 set data](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/FatePal-HuggingFace-10-Datasets-and-Space.zip) · [SHA256SUMS](https://github.com/PRCrecluse/fatepal/releases/download/dataset-guide-v1.0.0/SHA256SUMS)

[**Apakah jam lahir yang berulang mengubah bagan?**](https://prcrecluse.github.io/fatepal/id/repeated-time/#repeat=FPX-050-0130-solar_00) Ada 1.320 menit berulang dalam 24 peristiwa saat jam dimundurkan. Pilar jam selalu sama menurut jam setempat. Jika memakai waktu Matahari sejati, pilar jam berbeda pada 624 menit. Pilih satu menit untuk membuka bab yang sesuai. [Metode dan data](https://github.com/PRCrecluse/fatepal/blob/main/experiments/repeated-time/README.md) · [Paket luring](https://github.com/PRCrecluse/fatepal/releases/download/repeated-time-v1.0.0/FatePal-Repeated-Time-1.0.0.zip)

**[Kedua cara menghasilkan 123 menit. Berapa menit yang sama?](https://prcrecluse.github.io/fatepal/id/datasets/#intervals)** Untuk 甲辰 丁卯 戊戌 庚申, waktu sipil dan waktu matahari sejati masing-masing menghasilkan 123 menit yang cocok. Sebanyak 112 menit cocok dengan keduanya. Setelah digabung, ada 134 menit yang berbeda. 1900–2099 · 120° BT · UTC+08:00 · Hari berganti pukul 23:00 · Tanpa waktu musim panas.

## Uji satu pengaturan pada setiap titik

Gunakan Node.js 20 atau lebih baru dengan data zona waktu ICU dan npm. Ikuti [petunjuk pemasangan](https://github.com/PRCrecluse/fatepal/blob/main/docs/places/README.md#run), lalu jalankan seluruh blok ini di Bash dari direktori utama proyek. Lintang selatan ditulis dengan tanda minus. Gunakan titik desimal di dalam kode.

```bash
node --input-type=module <<'JS'
import { resolveZone, compare } from './src/index.mjs'

const waktu = { date: '2024-02-29', time: '12:50' }
const zona = resolveZone(waktu, 'Asia/Jakarta')
if (zona.status !== 'unique') throw new Error(zona.status)
const offset = zona.candidates[0].chartOffset

const hasil = [106.8456, 111].map(longitude => {
  const awal = { ...waktu, offset, longitude, latitude: -6.2088,
    gender: 'female', midnight: true, solar: false }
  const { changedInputs, left, right } = compare(awal, { ...awal, solar: true })
  return { longitude, changedInputs, left, right }
})
console.log(JSON.stringify({ zona, hasil }, null, 2))
JS
```

1. Baca `zona.candidates[0]`. Nilai `utc` adalah `2024-02-29T05:50:00Z` dan `chartOffset` bernilai 7. Di kedua titik, hari berganti pada tengah malam (`midnight: true`). Nilai `female` dipertahankan untuk aturan perhitungan siklus keberuntungan.
2. Buka `hasil[0]` untuk A atau `hasil[1]` untuk B. Di masing-masing titik, `changedInputs` hanya berisi `solar`. Bandingkan `left.baziClock` dengan `right.baziClock`, lalu lihat `hour`. Masukkan waktu asli sekali saja agar koreksinya tidak diterapkan dua kali.
3. Untuk Zi Wei Dou Shu, periksa `ziweiClock` dan `lifeBranch`. Di B, cabang Istana Kehidupan berubah dari 申 ke 未. Cabang Istana Tubuh (`bodyBranch`) berpindah dari 申 ke 酉.

## Mengapa posisi Midheaven tetap sama saat koreksi diaktifkan?

[Perhitungan astrologi Barat](https://github.com/PRCrecluse/fatepal/blob/main/src/engines.mjs) memakai waktu asli beserta selisihnya terhadap UTC dan koordinat. Di setiap titik, `instant` tetap sama saat `solar` diaktifkan. Nilai `midheaven` juga tetap, yaitu **352,2578° di A** dan **356,7789° di B**. Untuk melihat pengaruh bujur saja, bandingkan `hasil[0].left` dengan `hasil[1].left`. Dengan cara ini, koreksi waktu Matahari sama-sama dinonaktifkan.

[Coba koreksi waktu pada contoh FPX-025](https://prcrecluse.github.io/fatepal/#case=FPX-025&lang=en) · [Perincian koreksi](https://github.com/PRCrecluse/fatepal/blob/main/docs/guide.md#fpx-025) · [Format masukan](https://github.com/PRCrecluse/fatepal/blob/main/docs/api.md#reproduce-a-chart)

## Apakah 午 pada aturan Zi Wei juga berarti jam Kuda?

Dalam [contoh `blade-at-noon` (bahasa Inggris)](https://prcrecluse.github.io/fatepal/ziwei-rules/#blade-at-noon), 午 menunjukkan cabang Istana Kehidupan. Pada 15 Juni 2026 pukul 00.59, Istana Kehidupan dan bintang 擎羊 sama-sama berada di 午. Hasilnya `matched`. Pukul 01.00, Istana Kehidupan berpindah ke 巳 dan hasilnya menjadi `miss`.

Untuk memeriksa **pilar jam** di titik B, gunakan [`local_chart` di server MCP lokal (panduan bahasa Inggris)](https://prcrecluse.github.io/fatepal/local-mcp/). Masukkan pukul 12.50 seperti semula. Aktifkan `solar` di dalam `input` dan tambahkan `includeClocks: true` di luar `input`. Periksa `clocks.baziClock` (13.01.32) dan `summary.hour` (己未).

Unduh `FatePal-Local-MCP-1.5.0.zip` dari [halaman rilis](https://github.com/PRCrecluse/fatepal/releases/tag/local-mcp-v1.5.0) dan ekstrak isinya. Buka Bash di folder hasil ekstraksi. Jalankan contoh bawaan dengan `shasum` dan Node.js 20 atau lebih baru. Permintaan nomor 6 mencontohkan penggunaan `includeClocks`.

```bash
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

Teks asli tiap bab berbahasa Mandarin. Catatan bahasa Inggris ditulis secara terpisah. Periksa apakah aplikasi klien MCP Anda menyimpan atau meneruskan masukan dan hasil perhitungan.

## Versi, privasi, dan lisensi

Perhitungan ini memakai FatePal Chart Lab **1.5.0**. Antarmuka tersedia dalam bahasa Inggris serta bahasa Mandarin dengan aksara sederhana atau tradisional. Setelah paket terpasang, kode di atas dapat dijalankan tanpa koneksi internet. Gunakan data rekaan saat meminta bantuan. Tanggal lahir dan koordinat pribadi bisa tersimpan di riwayat terminal atau ikut tersalin ke laporan. Contoh ini menguji cara kerja perangkat lunak dan tidak membuktikan ketepatan ramalan.

Kontributor FatePal menyusun perbandingan ini dengan mesin hitung dan aturan penafsiran dari OpenFate. Kode menggunakan [lisensi MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE). [Data Chart Pairs](https://github.com/PRCrecluse/fatepal/blob/main/data/attribution.txt), katalog aturan, dan teks penafsiran yang diadaptasi menggunakan [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Saat membagikannya kembali, cantumkan [kredit dan sumber](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md), lisensi, serta perubahan yang Anda buat.

## Bagaimana cara memeriksa perubahan dari jam Kuda ke jam Kambing?

Masukkan empat pilar titik A ke [pemeriksa input BaZi FatePal](https://fatepal.ai/id/developers/examples). Untuk titik B, ganti hanya pilar terakhir dengan `己未`. Keduanya sesuai dengan batang hari 癸.

```text
甲辰 丙寅 癸亥 戊午
```

Pada pukul 12.50 WIB, kedua titik masih berada dalam jam Kuda. Setelah koreksi Matahari, jam di titik A menunjukkan 12.44.55, sedangkan di titik B sudah 13.01.32. Hasil pemeriksaan teks saja belum menentukan bujur mana yang dipakai. Gunakan [latihan batas jam menurut bujur](https://fatepal.ai/id/learn/calendar/hour-longitude-threshold) untuk menelusuri mengapa kedua waktu itu mengapit pukul 13.00.

## Tiga cara memeriksa perbedaan hasil

- [Cari tanggal dan waktu dari Empat Pilar BaZi, 1900–2099](https://prcrecluse.github.io/fatepal/id/pillar-index/#qingming) Pada 120° BT, waktu Matahari sejati memberi kecocokan 甲辰 丁卯 戊戌 庚申 selama tiga menit pada 4 April 2024 dan dua jam pada 20 Maret 2084.
- [Cari waktu dari empat pilar BaZi](https://prcrecluse.github.io/fatepal/id/reverse-bazi/) Pada 15 Juni 1995, pukul 09.00 hingga 10.59 menghasilkan empat pilar yang sama pada 120° BT dan UTC+08.00. Pukul 09.37 hanya salah satu kemungkinan.
- [Periksa satu istana Zi Wei Dou Shu](https://prcrecluse.github.io/fatepal/id/palaces/) Pada bagan B FPX-018, istana Karier tidak memiliki bintang utama. Wen Chang dengan Hua Ke tetap berada di sana. Tian Ji dan Tian Liang berada di istana seberangnya.
- [Bandingkan dua sistem rumah](https://prcrecluse.github.io/fatepal/id/houses/) Dalam contoh Taipei, bujur Venus tetap. Venus berada di rumah ke-3 menurut sistem tanda utuh dan rumah ke-2 menurut sistem rumah sama besar yang dimulai dari asenden.

Di Jakarta, kapan jam Kuda berakhir? Ubah menit kelahiran pada contoh BaZi, lalu periksa istana pada bagan Zi Wei Dou Shu. Pada contoh astrologi Barat, cari tahu mengapa Venus tetap di rumah 3 meskipun sistem rumah berubah. Semua data contoh bersifat fiktif.

[FatePal.ai · Developer examples](https://fatepal.ai/en/developers/examples)

## Contoh wilayah lain

- [日本語 · 札幌](https://prcrecluse.github.io/fatepal/ja/guides/index.md)
- [한국어 · 부산](https://prcrecluse.github.io/fatepal/ko/guides/index.md)
- [Tiếng Việt · TP.HCM](https://prcrecluse.github.io/fatepal/vi/guides/index.md)
- [Deutsch · Berlin](https://prcrecluse.github.io/fatepal/de/guides/index.md)
- [Português (Brasil) · Cuiabá](https://prcrecluse.github.io/fatepal/pt-br/guides/index.md)
- [Español · Las Palmas](https://prcrecluse.github.io/fatepal/es/guides/index.md)
- [Français · Brest](https://prcrecluse.github.io/fatepal/fr/guides/index.md)
- [Italiano · Napoli](https://prcrecluse.github.io/fatepal/it/guides/index.md)
