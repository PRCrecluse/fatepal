# Apa yang berubah jika bujur digeser ke timur dari Jakarta?

[Contoh per lokasi](README.md) · [Kumpulan alat berbahasa Indonesia](https://fatepal.ai/id/tools) · [Kode perhitungan](../../examples/places.mjs)

**Dalam contoh ini, posisi Midheaven bergeser dari 341,1543° ke 345,6234°.** Waktu UTC dan keempat pilar BaZi tetap sama. Hanya bujur yang berubah.

## Membandingkan dua titik pada lintang yang sama

Titik A menggunakan koordinat 6,2088° LS dan 106,8456° BT. Titik B adalah titik uji di sebelah timur dengan lintang yang sama dan bujur 111° BT. Untuk kedua titik, gunakan 29 Februari 2024 pukul 12.09 WIB dengan zona `Asia/Jakarta` dan selisih UTC+07:00. Koreksi waktu Matahari dinonaktifkan.

| Besaran | A · 106,8456° BT | B · 111° BT |
| --- | --- | --- |
| Waktu UTC | 05.09 | 05.09 |
| Bujur ekliptika Midheaven | 341,1543° | 345,6234° |
| Bujur ekliptika asenden | 71,5997° | 75,4140° |
| Empat pilar | 甲辰 丙寅 癸亥 戊午 | 甲辰 丙寅 癸亥 戊午 |

Selisih bujur geografisnya 4,1544°, sedangkan perubahan bujur ekliptika Midheaven sebesar 4,4691°. Keduanya diukur pada bidang acuan yang berbeda. Untuk membaca BaZi, lihat karakter pertama pilar hari, yaitu 癸, di alat [Penguasa Hari](https://fatepal.ai/id/explore/day-master).

## Mengulangi perhitungan

Ikuti [petunjuk pemasangan](README.md#run), lalu jalankan perintah berikut dari direktori utama proyek.

```sh
node examples/places.mjs id
```

Pastikan `changedInputs` hanya berisi `longitude`. Bandingkan nilai `midheaven` di bagian `left` dan `right`. Periksa juga bahwa nilai `instant` pada kedua sisi sama. Jika Anda sekaligus mengaktifkan koreksi waktu Matahari, ada dua pengaturan yang berubah sehingga hasilnya sulit dibandingkan.

FatePal memakai data sintetis untuk menguji perangkat lunak. Contoh ini tidak membuktikan ketepatan ramalan. [Sumber dan lisensi](../../NOTICE.md)
