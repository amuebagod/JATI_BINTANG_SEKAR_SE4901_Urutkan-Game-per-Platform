# Mengurutkan Game berdasarkan Platform: Shell Sort vs Quick Sort

## Anggota
- 103022500088 Dharmawan Jati
- 103022300012 Muhammad Bintang
- 103022300020 Nadya Sekar Rahmawati
## Studi kasus
User story: "Sebagai analis bisnis publisher game, saya ingin mengurutkan daftar game berdasarkan nama platform, sehingga saya bisa mengelompokkan data penjualan per platform."
Data: vgsales.csv (16.598 game, 31 platform).

## Algoritma dan relevansi
- **Shell Sort (iteratif, gap Knuth):** in-place, tanpa rekursi, performa stabil pada data yang sering diperbarui.
- **Quick Sort (rekursif, pivot terakhir):** cepat pada data beragam, tetapi rentan pada data terurut dan data kembar.
- **Quick Sort 3-way (pembanding):** mengelompokkan nilai yang sama dalam satu partisi, cocok untuk kolom Platform.

Ketiganya memakai kontrak yang sama, `sort(data)` (Strategy Pattern).

## Menjalankan
Buka `src/index.html` di browser (perlu internet untuk Chart.js), pilih `src/vgsales.csv`, lalu klik **Urutkan** atau **Jalankan pengujian**.

## Screenshot dan grafik
Simpan di `screenshots/`, lalu tautkan di sini: tampilan aplikasi, grafik acak, terurut, terbalik.

## Kompleksitas
| Algoritma | Terbaik | Rata-rata | Terburuk | Ruang tambahan |
|---|---|---|---|---|
| Shell Sort (Knuth) | O(n log n) | sekitar O(n^1,25), empiris | O(n^1,5) | O(1) |
| Quick Sort | O(n log n) | O(n log n) untuk kunci unik | O(n²) | O(log n) rata-rata, O(n) terburuk |
| Quick 3-way (k platform) | O(n) | O(n log k) | O(nk) | O(k) terburuk |

Dengan k = 31 yang tetap, Quick Sort biasa pada data ini tumbuh sekitar n²/k untuk n besar, meskipun acak.

## Hasil (waktu ms / perbandingan, Node.js; ganti dengan hasil browser Anda)
| Data, n | Shell | Quick | Quick 3-way |
|---|---|---|---|
| acak, 1.000 | 0,15 / 9.026 | 0,35 / 41.518 | 0,08 / 5.575 |
| acak, 5.000 | 1,17 / 56.101 | 6,43 / 962.793 | 0,38 / 28.400 |
| acak, 100.000 | 25,00 / 1.457.884 | stack overflow | 9,63 / 619.129 |
| terurut, 5.000 | 0,26 / 35.084 | 80,80 / 12.497.500 | 0,20 / 26.892 |
| terbalik, 5.000 | 0,30 / 38.859 | 20,74 / 3.078.607 | 0,17 / 26.894 |

Pada data terurut dan terbalik, Quick Sort di atas 5.000 sengaja dilewati.

## Analisis
- Pada n = 5.000 acak, Quick Sort melakukan sekitar 17 kali lebih banyak perbandingan daripada Shell Sort karena banyaknya kunci kembar.
- Data terurut adalah worst case Quick Sort: n(n−1)/2 = 12.497.500 perbandingan pada n = 5.000.
- Pada data acak 100.000, rekursinya melampaui batas stack.
- Varian 3-way menghilangkan masalah tersebut dan tercepat pada data di atas.

## ADR
- **Konteks:** data terus bertambah, kunci sangat sering kembar.
- **Keputusan:** dari pasangan wajib, pakai Shell Sort.
- **Alasan:** performa konsisten, tanpa risiko stack overflow, memori O(1).
- **Konsekuensi:** bukan yang tercepat. Jika varian diizinkan, Quick Sort 3-way lebih baik.

## Referensi
- Dataset: https://www.kaggle.com/datasets/gregorut/videogamesales
- Sedgewick & Wayne, *Algorithms*, edisi 4
