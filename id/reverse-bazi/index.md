# Cari waktu dari Empat Pilar BaZi

Kapan keempat pilar cocok? Cari per menit dalam rentang yang Anda ketahui, lalu periksa kembali BaZi pada awal dan akhir tiap rentang.

[Buka alat pencarian](https://prcrecluse.github.io/fatepal/id/reverse-bazi/) · [English](https://prcrecluse.github.io/fatepal/reverse-bazi/index.md) · [简体中文](https://prcrecluse.github.io/fatepal/zh-cn/reverse-bazi/index.md) · [繁體中文](https://prcrecluse.github.io/fatepal/zh-tw/reverse-bazi/index.md) · [日本語](https://prcrecluse.github.io/fatepal/ja/reverse-bazi/index.md) · [한국어](https://prcrecluse.github.io/fatepal/ko/reverse-bazi/index.md) · [Bahasa Indonesia](https://prcrecluse.github.io/fatepal/id/reverse-bazi/index.md) · [Tiếng Việt](https://prcrecluse.github.io/fatepal/vi/reverse-bazi/index.md) · [Português (Brasil)](https://prcrecluse.github.io/fatepal/pt-br/reverse-bazi/index.md) · [Español](https://prcrecluse.github.io/fatepal/es/reverse-bazi/index.md) · [Français](https://prcrecluse.github.io/fatepal/fr/reverse-bazi/index.md) · [Deutsch](https://prcrecluse.github.io/fatepal/de/reverse-bazi/index.md) · [Italiano](https://prcrecluse.github.io/fatepal/it/reverse-bazi/index.md)

FatePal Pillar Index · [Cari tanggal dan waktu dari Empat Pilar BaZi, 1900–2099 · 120° BT · UTC+08:00 · Tanpa waktu musim panas](https://prcrecluse.github.io/fatepal/id/pillar-index/)

## Pengaturan

Masukkan pasangan aksara untuk tahun, bulan, hari, lalu jam. Bujur berkisar dari −180° hingga 180°. Pakai tanda minus untuk bujur barat. Pilih selisih tetap, misalnya +07:00 untuk WIB, atau nama zona seperti Asia/Jakarta. Jika berlaku, selisih tetap perlu mencakup penyesuaian waktu musim panas.

Menit awal dan akhir ikut dihitung. Pilih paling lama 366 hari antara 1901 dan 2098. Jika ingin memeriksa satu menit, pilih waktu di dalam rentang pencarian.

Gunakan jam setempat untuk memasukkan rentang pencarian dan menit pilihan. Keempat pilar dihitung menurut acuan waktu yang Anda pilih. Hari berganti pada pukul 00.00 atau 23.00 menurut acuan tersebut. Pilar tahun atau bulan juga bisa berubah di tengah satu jam ketika kalender memasuki periode Matahari baru.

Rentang diurutkan menurut UTC. Rentang baru dimulai jika selisih waktu, urutan kemunculan, atau jumlah kemungkinan berubah. Pada setiap ujung rentang dan setiap menit pilihan yang bisa dihitung, alat menjalankan chart() kembali untuk memeriksa waktu UTC, waktu BaZi, dan empat pilar. Fungsi ini memerlukan jenis kelamin dan lintang. Keduanya diisi dengan nilai uji tetap dan tidak memengaruhi perhitungan empat pilar di sini.

Saat jam dimundurkan, menit yang sama bisa muncul dua kali. Menit itu dihitung sekali pada jam setempat, meski bisa merujuk pada dua waktu UTC. Menit yang terlewat tidak memiliki padanan dalam UTC.

## Di Jakarta, jam Kuda berakhir pukul berapa?

Pada 29 Februari 2024, cari 甲辰 丙寅 癸亥 戊午 dari pukul 10.30 hingga 13.30 WIB. Bandingkan satu titik di Jakarta pada 106,8456° BT dengan titik rekaan di sebelah timurnya pada 111° BT. Keduanya memakai WIB (UTC+07:00), waktu Matahari sejati, dan pergantian hari pada tengah malam.

| Bujur | Awal (WIB) | Akhir (WIB) |
| --- | --- | --- |
| 106,8456° BT | 11:06 | 13:05 |
| 111° BT | 10:49 | 12:48 |

Pada pukul 12.50 WIB, waktu Matahari di titik pertama masih 12.44.55. Pilar jamnya 戊午, jam Kuda. Di titik kedua, waktunya sudah 13.01.32 dan pilar jamnya 己未, jam Kambing. Kedua rentang sama panjang, yaitu 120 menit. Di titik kedua, menit terakhir yang cocok jatuh 17 menit lebih awal.

### Hitung kedua titik dengan Bash

Di direktori utama proyek FatePal yang dependensinya sudah terpasang sesuai berkas pengunci versi, jalankan perintah berikut dengan Node.js 20 atau yang lebih baru.

```bash
node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 癸亥 戊午",
  "from": "2024-02-29T10:30",
  "to": "2024-02-29T13:30",
  "timeZone": "Asia/Jakarta",
  "longitude": 106.8456,
  "solar": true,
  "midnight": true,
  "probe": "2024-02-29T12:50"
}
JSON

node experiments/pillar-reverse/run.mjs <<'JSON'
{
  "pillars": "甲辰 丙寅 癸亥 戊午",
  "from": "2024-02-29T10:30",
  "to": "2024-02-29T13:30",
  "timeZone": "Asia/Jakarta",
  "longitude": 111,
  "solar": true,
  "midnight": true,
  "probe": "2024-02-29T12:50"
}
JSON
```

## Contoh hasil

Pada 15 Juni 1995 di bujur 120° BT dengan selisih UTC+08:00, pukul 09.37 setempat sama dengan pukul 09.36.44 menurut waktu Matahari sejati. Cari 乙亥 壬午 丁丑 乙巳 dengan pergantian hari pukul 23.00.

```json
{
  "pillars": "乙亥 壬午 丁丑 乙巳",
  "from": "1995-06-15T08:30",
  "to": "1995-06-15T11:30",
  "longitude": 120,
  "solar": false,
  "midnight": false,
  "offset": 8,
  "probe": "1995-06-15T09:37"
}
```

### Hitung ulang menit pertama dan terakhir

| Jam setempat | UTC | Waktu untuk BaZi | Empat Pilar |
| --- | --- | --- | --- |
| 1995-06-15 09:00 | 1995-06-15 01:00:00Z | 1995-06-15 09:00:00 | 乙亥 壬午 丁丑 乙巳 |
| 1995-06-15 10:59 | 1995-06-15 02:59:00Z | 1995-06-15 10:59:00 | 乙亥 壬午 丁丑 乙巳 |

## Apa yang mengubah hasil?

### Selisih 16 detik menggeser awal rentang satu menit

| Acuan waktu BaZi | Jam lokal yang cocok | Acuan pukul 09.37 |
| --- | --- | --- |
| Jam setempat | 09:00–10:59 | 09:37:00 |
| Waktu Matahari sejati | 09:01–11:00 | 09:36:44 |

Hanya detik ke-0 setiap menit yang diperiksa. Jika pencarian sepanjang 1995 dibatasi pada awal setiap jam menurut jam setempat, hanya pukul 09.00 dan 10.00 yang cocok. Jika setiap menit diperiksa, ada 120 menit yang cocok. Empat pilar saja tidak memberi alasan untuk mengutamakan pukul 09.37 dalam contoh ini.

### Mengapa pukul 01.30 muncul dua kali?

Di New York pada 3 November 2024, jam menunjukkan pukul 01.30 dua kali. Menurut jam setempat, keduanya menghasilkan 甲辰 甲戌 辛未 己丑. Dengan waktu Matahari sejati di 74,006° BB, pilar jam berubah pada kemunculan pertama.

| Selisih dari UTC | UTC | Waktu Matahari sejati | Pilar jam |
| --- | --- | --- | --- |
| UTC−04:00 | 05:30 | 00:50:27 | 戊子 |
| UTC−05:00 | 06:30 | 01:50:27 | 己丑 |

Dari pukul 00.30 hingga 03.15, ada 120 menit lokal yang cocok dengan 180 waktu UTC jika memakai jam setempat. Dengan waktu Matahari sejati, hasilnya 100 menit lokal dan 120 waktu UTC. Pada 10 Maret tahun itu, jam melewati pukul 02.30. Selisih tetap tidak mendeteksi kedua perubahan ini.

## Data zona waktu dan ketelitian

Riwayat zona waktu berasal dari peramban. Halaman ini tidak dapat membaca versi basis datanya. Hasil dapat berbeda antarperangkat. Jika ingin mensyaratkan versi yang sama saat menghitung ulang, gunakan requiredTzdb lewat baris perintah. Alat memeriksa selisih waktu setiap 30 menit dalam rentang 36 jam sebelum dan sesudah waktu yang dicari. Selisih yang berlaku sangat singkat bisa terlewat.

Selisih dari UTC harus berupa menit utuh dalam rentang UTC−12 hingga UTC+14. Selisih historis yang mencakup detik tetap dicatat tanpa pembulatan dan tidak dipakai untuk menghitung BaZi. Alat memakai bujur dan zona yang Anda masukkan tanpa mencari atau memeriksa lokasi. Kecocokan pada detik ke-0 belum tentu berlaku hingga akhir menit.

## Pemakaian luring dan privasi

Simpan berkas HTML asli sebelum mengisi formulir agar dapat menggunakannya tanpa internet. Perhitungan berjalan di latar belakang peramban. Jika berbagi layar, kosongkan formulir setelah selesai. Tautan bahasa, Markdown, dan kode sumber membuka halaman lain tanpa membawa isian Anda.

Semua contoh memakai data rekaan. Kecocokan kalender tidak dapat memastikan menit kelahiran atau identitas seseorang. Gunakan perbandingan ini untuk mempelajari kalender dan budaya.

## Ulangi pencarian satu tahun penuh

Di direktori utama proyek FatePal yang dependensinya sudah terpasang sesuai berkas pengunci versi, jalankan perintah berikut dengan Node.js 20 atau yang lebih baru.

```sh
node experiments/pillar-reverse/run.mjs < experiments/pillar-reverse/example.json
node experiments/pillar-reverse/verify.mjs
```

## Sumber dan atribusi perangkat lunak

Kontributor FatePal mengembangkan contoh pencarian per jam dari OpenFate menjadi pencarian per menit. Alat menghitung ulang BaZi di kedua ujung rentang. Kode berlisensi MIT. Contoh, penjelasan, dan bagian hasil perhitungan yang diadaptasi tersedia dengan lisensi CC BY 4.0.

FatePal Chart Lab 1.5.0 · OpenFate Engineering / OpenFate · BaZi Engine 2.2.0 · True Solar Time 4.0.2 · 6tail / lunar-javascript 1.7.7

- [Kode sumber · reversePillars](https://github.com/PRCrecluse/fatepal/tree/main/experiments/pillar-reverse)
- [Catatan perhitungan contoh](https://github.com/PRCrecluse/fatepal/blob/main/experiments/pillar-reverse/observations.json)
- [Contoh asli perbandingan bujur di Jakarta (bahasa Indonesia)](https://github.com/PRCrecluse/fatepal/blob/main/README.id.md)
- [OpenFate MCP 0.8.0](https://github.com/openfate-ai/openfate-mcp/blob/610e1ede20f245992b64cdfe11660e7d6a124d74/src/mcp.ts#L138-L184)
- [FatePal · NOTICE](https://github.com/PRCrecluse/fatepal/blob/main/NOTICE.md)
- [MIT](https://github.com/PRCrecluse/fatepal/blob/main/LICENSE)
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- [Bandingkan rentang waktu lahir (bahasa Inggris)](https://prcrecluse.github.io/fatepal/birth-time/)
