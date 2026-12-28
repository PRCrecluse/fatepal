# Whole Sign dan Equal House

Masukkan waktu UTC dan koordinat untuk membandingkan posisi 10 benda langit dan 12 batas rumah dalam sistem Whole Sign dan Equal House. Tanpa lokasi, Anda tetap bisa menghitung bujur geosentris. Semua perhitungan berlangsung di peramban.

[Kalkulator rumah astrologi Whole Sign dan Equal House · FatePal](https://prcrecluse.github.io/fatepal/id/houses/) · [English](https://prcrecluse.github.io/fatepal/houses/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/houses/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/houses/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/houses/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/houses/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/houses/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/houses/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/houses/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/houses/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/houses/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/houses/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/houses/index.md)

Ubah waktu setempat ke UTC dan periksa kembali tanggalnya. Jika jam setempat berulang, pastikan waktu mana yang dimaksud. Perhitungan dilakukan di sini. Halaman ini tidak menyimpan masukan atau menambahkannya ke URL.

## Taipei · Mengapa Venus bergeser ke rumah sebelumnya?

Di Taipei, 9 April 2024 pukul 02:00 (UTC+08:00) bertepatan dengan 8 April pukul 18:00:00 UTC. Pada 25.033° LU dan 121.5654° BT, bujur asenden adalah 307.73473863°, yaitu 7.73473863° dalam Akuarius. Whole Sign memulai rumah pertama di awal Akuarius, pada 300°. Equal House memulainya tepat di asenden.

Bujur Venus tetap 4.42743609°. Dalam Whole Sign, rumah 3 dimulai di 0°. Dalam Equal House, rumah 2 dimulai di 337.73473863°, melewati 0°, dan berakhir tepat sebelum 7.73473863°. Venus berada dalam rentang itu. Pluto berpindah dari rumah 1 ke 12. Delapan benda langit lainnya tetap di rumah yang sama.

| Benda langit | Bujur | Zodiak | Whole Sign | Equal House |
| --- | --- | --- | --- | --- |
| Matahari | 19.386169234202555° | Aries | 3 | 3 |
| Bulan | 19.183407417781382° | Aries | 3 | 3 |
| Merkurius | 24.804845298367695° | Aries | 3 | 3 |
| Venus | 4.427436087322974° | Aries | 3 | 2 |
| Mars | 343.0402106413709° | Pisces | 2 | 2 |
| Jupiter | 49.04157185247101° | Taurus | 4 | 4 |
| Saturnus | 344.45219616504414° | Pisces | 2 | 2 |
| Uranus | 51.170277139901884° | Taurus | 4 | 4 |
| Neptunus | 358.1927736424227° | Pisces | 2 | 2 |
| Pluto | 301.9671437120037° | Akuarius | 1 | 12 |

Asenden 307.7347386321086° · Tengah langit (MC) 231.47417551575214°

### Batas awal 12 rumah

Bujur diukur dari 0° Aries. Setiap rentang mencakup titik awalnya dan berakhir tepat sebelum batas berikutnya.

| Rumah | Whole Sign | Equal House |
| --- | --- | --- |
| 1 | 300° | 307.7347386321086° |
| 2 | 330° | 337.7347386321086° |
| 3 | 0° | 7.734738632108588° |
| 4 | 30° | 37.73473863210859° |
| 5 | 60° | 67.73473863210859° |
| 6 | 90° | 97.73473863210859° |
| 7 | 120° | 127.73473863210859° |
| 8 | 150° | 157.7347386321086° |
| 9 | 180° | 187.7347386321086° |
| 10 | 210° | 217.7347386321086° |
| 11 | 240° | 247.7347386321086° |
| 12 | 270° | 277.7347386321086° |

### Venus · Kolom sumber

Jalur di dalam trace dimulai dari akar JSON. Rujukan aspek di dalam chart dimulai dari chart.

```
{
  "body": "Venus",
  "longitude": 4.427436087322974,
  "longitudeRef": "/chart/positions/3/longitude",
  "ascendant": 307.7347386321086,
  "ascendantRef": "/chart/angles/ascendant",
  "wholeSign": {
    "house": 3,
    "houseRef": "/comparison/positions/3/wholeSignHouse",
    "firstCusp": 300,
    "firstCuspRef": "/comparison/wholeSignCusps/0/longitude",
    "intervalHouse": 3,
    "formulaHouse": 3,
    "arcDegrees": 64.42743608732297,
    "nearestCuspDegrees": 4.427436087322974,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 0,
      "endExclusive": 30,
      "startRef": "/comparison/wholeSignCusps/2/longitude",
      "endRef": "/comparison/wholeSignCusps/3/longitude"
    }
  },
  "equal": {
    "house": 2,
    "houseRef": "/comparison/positions/3/equalHouse",
    "firstCusp": 307.7347386321086,
    "firstCuspRef": "/comparison/equalCusps/0/longitude",
    "intervalHouse": 2,
    "formulaHouse": 2,
    "arcDegrees": 56.692697455214386,
    "nearestCuspDegrees": 3.307302544785614,
    "onCusp": false,
    "nearCusp": false,
    "disagreement": false,
    "interval": {
      "startInclusive": 337.7347386321086,
      "endExclusive": 7.734738632108588,
      "startRef": "/comparison/equalCusps/1/longitude",
      "endRef": "/comparison/equalCusps/2/longitude"
    }
  },
  "changed": true
}
```

## Mengapa Venus tetap di rumah 3 di Jakarta?

Contoh Jakarta menggunakan 6.1754° LS dan 106.8272° BT. Pada formulir, masukkan −6.1754 untuk lintang dan 106.8272 untuk bujur. Pukul 01:00 WIB pada 9 April 2024 (UTC+07:00) sama dengan pukul 18:00 UTC pada 8 April. Ini juga waktu yang dipakai dalam contoh Taipei.

Di Jakarta, asenden berada di 4.146448° dalam Akuarius. Rumah 3 pada Equal House dimulai di 4.146448° Aries. Venus berada di 4.427436° Aries sehingga sudah melewati batas itu. Di Taipei, batasnya ada di 7.734738° Aries dan Venus masih di rumah 2. Di Jakarta hanya Pluto yang berpindah rumah saat sistem diganti.

### Jakarta 01:00 WIB

2024-04-09T01:00:00+07:00 = 2024-04-08T18:00:00Z

- Asenden · 304.14644804421533°

- Venus · Bujur · 4.427436087322974°

- Whole Sign → Equal House · 3 → 3

- Berubah · 1 / 10

```
printf '%s\n' '{"datetime":"2024-04-08T18:00:00Z","latitude":-6.1754,"longitude":106.8272}' | node experiments/house-comparison/run.mjs --trace Venus
```

## Cara menentukan rumah

Bandingkan jarak sudut benda langit dan asenden dari awal zodiak masing-masing. Jika derajat benda langit lebih kecil, Equal House menempatkannya di rumah sebelumnya. Rumah sebelum rumah 1 adalah rumah 12. Di dekat batas, periksa angka asli sebelum dipotong untuk tampilan.

A adalah bujur asenden, L adalah bujur benda langit, dan h adalah nomor rumah dari 1 sampai 12. Sudut diukur dalam derajat. Asenden adalah titik potong ufuk dan ekliptika di sisi timur. Titik tengah langit (MC) dihitung terpisah dan bisa berbeda dari awal rumah 10.

```
wrap(x) = ((x % 360) + 360) % 360
Whole Sign · B = 30 × floor(A / 30)
Equal House · B = A
cusp(h) = wrap(B + 30 × (h − 1))
house(L) = 1 + floor(wrap(L − cusp(1)) / 30)
```

## Bagaimana jika saya hanya tahu waktu UTC?

Matikan pilihan lokasi. Bujur geosentris, gerak, dan aspek 10 benda langit tetap tersedia. Asenden, MC, dan rumah tidak dapat ditentukan. Mengisi kedua koordinat dengan nol akan memilih perpotongan khatulistiwa dan meridian utama.

Masukkan tanggal UTC menurut kalender Gregorian dari 1900 hingga 2099. Gunakan derajat desimal, dengan lintang utara dan bujur timur bernilai positif. Anda dapat memakai koma atau titik desimal pada koordinat. Hasil memakai titik. Lintang harus di antara −90° dan +90°, tanpa kedua ujungnya. Bujur mencakup −180° dan +180°. Perhitungan dengan lokasi berhenti jika titik potong di timur tidak dapat ditentukan.

### Garis tanggal

Pada lintang 5° LU, 1 Januari 2024 pukul 00:25 (UTC+14:00) dan 31 Desember 2023 pukul 00:25 (UTC−10:00) sama-sama menunjukkan 31 Desember 2023 pukul 10:25 UTC. Coba bujur +180° lalu −180°. Keduanya berada di meridian yang sama dan menghasilkan penempatan yang sama. Empat benda langit berpindah rumah ketika sistemnya diganti.

## Saat empat angka desimal menyamarkan batas

Gunakan waktu UTC contoh Taipei dan tetapkan lintang 0°. Pada 166.5794380492573° BT dan 166.5794400492573° BT, pembaca menampilkan asenden yang sama, yaitu 4.4274°. Dengan Equal House, Venus berada di rumah 1 pada titik pertama dan rumah 12 pada titik kedua. Kedua titik dibuat khusus untuk menguji perhitungan di dekat batas.

Titik tepat di batas masuk ke rumah yang dimulai di sana. Setelah 360° hitungan kembali ke 0°. Tabel memotong bujur hingga empat angka desimal. Perhitungan memakai nilai asli dan memeriksa rentang secara terpisah. Kedua hasil bisa berbeda akibat keterbatasan presisi bilangan pecahan di komputer. Peringatan jarak kurang dari 0.0001° hanya menyangkut ketelitian tampilan.

## Coba salah satu dari 336 contoh publik

Kumpulan 168 pasang contoh buatan mencakup 232 waktu UTC yang berbeda. Beberapa pasangan hanya mengubah pengaturan kalender Tionghoa. Menghitung kedua sisi setiap pasangan menghasilkan 336 baris. Setelah baris dengan kombinasi waktu, lintang, dan bujur yang sama digabungkan, tersisa 288 bagan berbeda. Setiap bagan memuat 10 penempatan.

| Data | Bagan | Posisi | Berubah | Tetap |
| --- | --- | --- | --- | --- |
| Semua | 336 | 3360 | 1659 | 1701 |
| Unik | 288 | 2880 | 1375 | 1505 |

Dari 336 baris, ada 42 yang seluruh penempatannya tetap, termasuk FPX-007-A. Pada 37 baris lain, termasuk FPX-001-A, semua 10 benda langit berpindah rumah. Jumlah ini hanya berlaku untuk contoh yang dipilih.

Dengan nilai acuan asenden, Matahari, dan Bulan yang tersimpan dari Skyfield dan DE421, seluruh 1.344 pemeriksaan rumah Matahari dan Bulan pada kedua sistem memberikan hasil yang sama. Delapan benda langit lainnya hanya diperiksa melalui hasil mesin hitung dan rentang rumah. Pengujian ini memeriksa penempatan dan tidak mengukur keakuratan ramalan.

## Sumber dan penggunaan luring

Perhitungan memakai zodiak tropis dan koordinat geosentris berdasarkan ekliptika sejati pada waktu tersebut. Lima jenis aspek utama menggunakan toleransi sudut 6°. Pembaca asli tetap memakai Whole Sign. Equal House ditambahkan untuk perbandingan. Teks interpretasi dan pola tidak dihitung ulang dengan Equal House.

Sebelum memasukkan data pribadi, simpan halaman ini sebagai HTML saja. Buka berkas tersebut di peramban modern dengan JavaScript aktif. Perhitungan dapat dilakukan tanpa koneksi internet. Jika Anda beralih bahasa, halaman lain akan terbuka dengan contoh Taipei.

Gunakan Node.js 20 atau lebih baru. Dari direktori utama kode sumber, pasang dependensi dengan versi yang ditetapkan dalam berkas pengunci, lalu jalankan perintah berikut.

```
node experiments/house-comparison/run.mjs --trace Venus < experiments/house-comparison/example.json
node experiments/house-comparison/run.mjs < experiments/house-comparison/instant.json
node experiments/house-comparison/verify.mjs
```

FatePal contributors mengolah waktu dan koordinat buatan dari Chart Pairs 1.0.0 menjadi perbandingan rumah ini. Data dan penjelasan menggunakan lisensi CC BY 4.0. Cantumkan FatePal contributors, OpenFate Engineering, OpenFate, dan Donald Cross sebagai sumber. Perangkat lunak menggunakan lisensi MIT.

[Kode sumber](https://github.com/PRCrecluse/fatepal/tree/main/experiments/house-comparison) · [JSON](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/observations.json) · [CSV](https://github.com/PRCrecluse/fatepal/blob/main/experiments/house-comparison/placements.csv) · [Chart Pairs 1.0.0](https://prcrecluse.github.io/fatepal/data/) · [Pemeriksaan posisi (Inggris)](https://prcrecluse.github.io/fatepal/verification/) · [Contoh waktu setempat (Inggris)](https://prcrecluse.github.io/fatepal/birth-time/) · [OpenFate 0.3.0](https://github.com/openfate-ai/astrology-engine/tree/665ff8193a59697414b33fb12a11a54989b194b6) · [Astronomy Engine 2.1.19](https://github.com/cosinekitty/astronomy) · [NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md) · [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

