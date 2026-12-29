# Urutkan Game berdasarkan Platform: Shell Sort vs Quick Sort

## Anggota
- 103022500088 Dharmawan Jati
- 103022300012 Muhammad Bintang
- 103022300020 Nadya Sekar Rahmawati

## User Story dan Studi Kasus

"Sebagai analis bisnis publisher game, saya ingin mengurutkan daftar game berdasarkan nama platform, sehingga saya bisa mengelompokkan data penjualan per platform."

Dashboard internal publisher perlu menampilkan baris dengan platform yang sama secara berdekatan. Data: vgsales.csv dari Kaggle, 16.598 baris, 11 kolom, 31 platform. Kunci pengurutan adalah Platform (alfabetis); kolom pendukung yang ditampilkan adalah Name, Genre, dan Publisher.

| Kebutuhan | Pemenuhan di aplikasi |
|---|---|
| Impor dataset | Pengguna memilih vgsales.csv |
| Dua mode algoritma | Pilihan Shell Sort atau Quick Sort |
| Waktu dan jumlah perbandingan | Tampil setiap klik Urutkan |
| Satu kontrak (Strategy Pattern) | sort(data) pada objek di STRATEGIES |
| Tanpa sort bawaan | Kedua algoritma ditulis sendiri |

## Penjelasan Algoritma

Keduanya mengurutkan array di tempat berdasarkan Platform dan mengembalikan jumlah perbandingan. Pemanggil cukup memakai STRATEGIES[id].sort(data), sehingga algoritma bisa ditukar tanpa mengubah kode pemanggil.

### Shell Sort (iteratif, gap Knuth)

- Tentukan gap terbesar dari deret 1, 4, 13, 40, ... (h = 3h + 1).
- Untuk gap tersebut, lakukan insertion sort pada elemen yang berjarak h.
- Perkecil gap dengan h = (h − 1) / 3 sampai gap 1 selesai.

Relevansi: berjalan tanpa rekursi dan tanpa memori tambahan, sehingga aman untuk data penjualan yang terus bertambah dan sering diurutkan ulang.

### Quick Sort (rekursif, pivot terakhir)

- Ambil elemen terakhir sebagai pivot.
- Pindahkan elemen yang lebih kecil atau sama dengan pivot ke kiri (partisi Lomuto).
- Tempatkan pivot di posisinya, lalu urutkan sisi kiri dan kanan secara rekursif.

Relevansi: pasangan rekursif wajib pada soal dan cepat bila kunci beragam. Kolom Platform hanya punya 31 nilai, jadi studi kasus ini sekaligus menunjukkan batasnya.

## Cara Menjalankan

1. Clone atau unduh repositori ini.
2. Buka `src/index.html` di browser (perlu internet untuk Chart.js).
3. Pilih `src/vgsales.csv`, lalu klik **Urutkan** atau **Jalankan pengujian**.

## Grafik Perbandingan

<img width="1233" height="622" alt="image" src="https://github.com/user-attachments/assets/49691130-f35c-4b63-bd8d-b873e9b84a1e" />

*Gambar 1. Waktu eksekusi terhadap ukuran data*

![Gambar 2. Jumlah perbandingan terhadap ukuran data](screenshots/grafik-perbandingan.png)

*Gambar 2. Jumlah perbandingan terhadap ukuran data*

## Analisis Kompleksitas

| Algoritma | Terbaik | Rata-rata | Terburuk | Ruang tambahan |
|---|---|---|---|---|
| Shell Sort (Knuth) | Θ(n log n) | belum terbukti; dugaan sekitar n^1,25 (kunci unik) | Θ(n^1,5) | O(1) |
| Quick Sort (kunci unik) | Θ(n log n) | Θ(n log n) | Θ(n²) | stack O(log n) rata-rata, O(n) terburuk |
| Quick Sort (31 platform tetap) | Θ(n²) | Θ(n²) | Θ(n²) | stack hingga O(n) |

### Shell Sort (iteratif)

Pada data terurut, setiap gap h hanya butuh n − h perbandingan, sehingga total = Σ(n − h) atas sekitar log₃ n gap, yaitu Θ(n log n). Untuk n = 1.000 (gap 1, 4, 13, 40, 121, 364) totalnya 6.000 − 543 = 5.457, sama dengan hasil uji. Batas terburuk Θ(n^1,5) diambil dari literatur; pengujian ini tidak membangun input terburuk Shell Sort.

### Quick Sort (rekursif)

Terburuk: partisi selalu menyisakan n − 1 elemen, T(n) = T(n − 1) + (n − 1) = n(n − 1)/2. Untuk n = 5.000 hasilnya 12.497.500, sama dengan hasil uji pada data terurut. Bila kunci unik dan partisi seimbang, T(n) = 2T(n/2) + Θ(n) = Θ(n log n).

Pada data ini, dua baris berplatform sama tidak pernah terpisah sampai salah satunya menjadi pivot, jadi setiap pasangan kembar pasti dibandingkan. Perbandingan minimal Σ mᵢ(mᵢ − 1)/2, dengan mᵢ jumlah game pada platform ke-i. Dengan 31 platform tetap, nilai ini tumbuh Θ(n²), bahkan pada input terbaik.

| n (acak) | Batas bawah Σ mᵢ(mᵢ−1)/2 | Hasil uji | Batas / hasil |
|---|---|---|---|
| 1.000 | 35.825 | 41.518 | 86% |
| 5.000 | 923.566 | 962.793 | 96% |
| 10.000 | 3.751.470 | 3.803.010 | 99% |

## Hasil Pengujian dan Grafik

Lingkungan: Node.js v22.24.0, memanggil fungsi di src/sort.js. Waktu adalah rata-rata dari pengulangan sampai total 30 ms atau 200 kali, hanya untuk proses sort. Data diacak dengan seed tetap; di atas 16.598 baris, data diduplikasi.

| Kasus | Shell Sort | Quick Sort |
|---|---|---|
| Best case | data terurut | data acak (sudah mendekati batas bawah) |
| Average case | data acak | data acak |
| Worst case | tidak direproduksi | data terurut |

Data terbalik diuji sebagai skenario tambahan. "Dilewati" berarti Quick Sort tidak diuji di atas 5.000 pada data terurut dan terbalik karena kuadratik. Di tabel aplikasi, stack overflow juga tertulis "dilewati". Waktu bergantung pada perangkat, sedangkan jumlah perbandingan tetap.

### Data acak (ms / perbandingan)

| n | Shell Sort | Quick Sort |
|---|---|---|
| 100 | 0,019 / 598 | 0,024 / 837 |
| 200 | 0,012 / 1.380 | 0,020 / 2.495 |
| 400 | 0,029 / 3.211 | 0,061 / 7.330 |
| 600 | 0,071 / 5.287 | 0,139 / 15.224 |
| 800 | 0,127 / 7.328 | 0,206 / 26.827 |
| 1.000 | 0,152 / 9.026 | 0,340 / 41.518 |
| 5.000 | 1,297 / 56.101 | 7,999 / 962.793 |
| 10.000 | 2,974 / 122.587 | 33,898 / 3.803.010 |
| 50.000 | 16,524 / 693.144 | stack overflow |
| 100.000 | 32,779 / 1.457.884 | stack overflow |

### Data terurut (ms / perbandingan)

| n | Shell Sort | Quick Sort |
|---|---|---|
| 100 | 0,002 / 342 | 0,040 / 4.950 |
| 200 | 0,007 / 821 | 0,154 / 19.900 |
| 400 | 0,018 / 1.857 | 0,709 / 79.800 |
| 600 | 0,031 / 3.057 | 1,775 / 179.700 |
| 800 | 0,044 / 4.257 | 2,926 / 319.600 |
| 1.000 | 0,052 / 5.457 | 4,557 / 499.500 |
| 5.000 | 0,393 / 35.084 | 108,498 / 12.497.500 |
| 10.000 | 1,053 / 75.243 | dilewati |
| 50.000 | 6,043 / 455.719 | dilewati |
| 100.000 | 11,591 / 967.146 | dilewati |

### Data terbalik (ms / perbandingan)

| n | Shell Sort | Quick Sort |
|---|---|---|
| 100 | 0,003 / 429 | 0,023 / 1.976 |
| 200 | 0,015 / 1.117 | 0,062 / 6.920 |
| 400 | 0,021 / 2.351 | 0,219 / 25.822 |
| 600 | 0,037 / 3.871 | 0,607 / 67.178 |
| 800 | 0,048 / 5.094 | 0,893 / 108.064 |
| 1.000 | 0,063 / 6.665 | 1,501 / 182.042 |
| 5.000 | 0,380 / 38.859 | 28,677 / 3.078.607 |
| 10.000 | 1,255 / 91.216 | dilewati |
| 50.000 | 7,047 / 515.123 | dilewati |
| 100.000 | 13,231 / 1.084.021 | dilewati |

## Analisis Perbandingan

Data acak: pada n = 1.000 Quick Sort butuh 41.518 perbandingan dan Shell Sort 9.026. Pada n = 10.000 selisihnya melebar menjadi 3.803.010 berbanding 122.587 (sekitar 31 kali), dengan waktu 33,898 ms berbanding 2,974 ms. Ini sesuai analisis kompleksitas Quick Sort: kunci kembar membuat Quick Sort tumbuh kuadratik.

Data terurut, n = 5.000: Quick Sort butuh 108,498 ms, Shell Sort 0,393 ms. Data terbalik (3.078.607 perbandingan) lebih ringan bagi Quick Sort daripada terurut, tetapi tetap jauh di atas Shell Sort.

Ketahanan: di Node.js, Quick Sort mengalami stack overflow pada data acak n = 50.000 dan 100.000. Shell Sort menyelesaikan semua ukuran.

Shell Sort: dari n = 10.000 ke 100.000 pada data acak, perbandingan naik sekitar 11,9 kali (kira-kira n^1,08), lebih rendah dari dugaan n^1,25 untuk kunci unik. Kunci kembar kemungkinan ikut berpengaruh.

Keterbatasan: waktu di bawah 0,1 ms rentan noise, hanya satu dataset dan satu perangkat, dan data di atas 16.598 baris berulang.

## ADR-001: Algoritma Pengurutan Platform

| Elemen | Isi |
|---|---|
| Status | Diusulkan |
| Konteks | Data game terus diperbarui, kunci Platform sangat sering kembar, urutan input tidak bisa dijamin. |
| Keputusan | Pakai Shell Sort (gap Knuth). |
| Alternatif | Quick Sort dengan pivot terakhir. |
| Alasan | Performa konsisten pada semua skenario, tanpa rekursi, memori O(1). Quick Sort kuadratik pada data ini dan bisa stack overflow. |
| Konsekuensi | Aman untuk data yang terus bertambah, tetapi tidak stabil: urutan antar game dalam satu platform tidak dipertahankan. |
| Tinjau ulang bila | Kunci pengurutan diganti ke kolom yang nilainya beragam. |

## Kesimpulan

- Shell Sort lebih sedikit perbandingannya daripada Quick Sort pada semua ukuran dan skenario yang diuji.
- Quick Sort pivot terakhir tidak cocok untuk kolom dengan sedikit nilai unik maupun data yang sudah terurut.
- Untuk dashboard ini, Shell Sort direkomendasikan.

## Referensi

[1] GregorUT, "Video Game Sales," Kaggle. https://www.kaggle.com/datasets/gregorut/videogamesales

[2] R. Sedgewick dan K. Wayne, Algorithms, edisi 4. Addison-Wesley, 2011.

[3] D. E. Knuth, The Art of Computer Programming, Vol. 3: Sorting and Searching, edisi 2. Addison-Wesley, 1998.

[4] C. A. R. Hoare, "Quicksort," The Computer Journal, 5(1), 1962.
