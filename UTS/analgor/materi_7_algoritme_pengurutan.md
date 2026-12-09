# Kuliah 7: Algoritme Pengurutan (Sorting Algorithms)

---

## 1. Konsep Dasar & Taksonomi Sorting

- **Definisi Masalah:** Diberikan array $A[1 \dots n]$, susun ulang elemen sehingga terurut menaik (*ascending*) atau menurun (*descending*).
- **Bubble Sort Singkat:**
  - Menukar elemen bertetangga yang salah urutan.
  - Worst Case: $O(n^2)$, Best Case: $O(n)$ (dengan penanda *early-exit flag*).
  - Bersifat stabil dan *in-place* ($O(1)$ *space*), namun *overhead swap* tinggi.

---

## 2. Insertion Sort (Berbasis Penyisipan)

- **Mekanisme:** Mengambil elemen (*key*) dan menyisipkannya ke posisi yang tepat pada subarray yang sudah terurut di sebelah kiri.
- **Kasus Terbaik (*Best Case*) — $\mathbf{\Theta(n)}$:**
  - Pemicu: Data sudah terurut menaik (misal $[1, 2, 3, 4, 5]$).
  - Pengujian inner loop langsung `false` pada perbandingan pertama ($j = i - 1$).
  - Total perbandingan: $n - 1$, pergeseran: 0 $\implies \Theta(n)$.
- **Stabilitas Data:** **Stabil (*Stable Sort*)**. Urutan relatif elemen bernilai sama tidak berubah.
  - *Contoh:* $[(2, \text{mutia}), (3, \text{faqih}), (2, \text{insan})] \implies [(2, \text{mutia}), (2, \text{insan}), (3, \text{faqih})]$.
- **Kasus Terburuk (*Worst Case*) — $\mathbf{O(n^2)}$:**
  - Pemicu: Data terurut terbalik (menurun).
  - Total perbandingan & pergeseran deret aritmetika:
    $$1 + 2 + \dots + (n - 1) = \frac{n(n - 1)}{2} \implies O(n^2)$$
- **Kasus Rata-Rata (*Average Case*) — $\mathbf{O(n^2)}$:**
  - Rata-rata separuh elemen sebelumnya ($i/2$) digeser $\implies \sum_{i=2}^n \frac{i-1}{2} = \frac{n(n-1)}{4} \implies \Theta(n^2)$.
- **Kompleksitas Ruang:** *In-place*, memori pembantu $\mathbf{O(1)}$.

---

## 3. Merge Sort (Divide and Conquer Berbasis Penggabungan)

- **3 Fase Utama:**
  1. *Divide:* Membagi array di titik tengah $\text{mid} = \lfloor (\text{low} + \text{high}) / 2 \rfloor$ (biaya $O(1)$).
  2. *Conquer:* Mengurutkan subarray kiri dan kanan secara rekursif hingga ukuran 1.
  3. *Merge:* Menyatukan dua subarray terurut dengan membandingkan elemen terdepan (biaya linier $O(n)$).
- **Stabilitas:** **Stabil (*Stable*)** karena kondisi `if L[i] <= R[j]` memprioritaskan elemen subarray kiri saat nilainya sama.
- **Formulasi Relasi Rekursi:**
  $$T(n) = 2T(n/2) + \Theta(n)$$
- **Pembuktian Master Theorem:**
  - $a = 2, b = 2 \implies c_{\text{crit}} = \log_2 2 = 1$.
  - $f(n) = \Theta(n^1) = \Theta(n^{c_{\text{crit}}}) \implies$ **Kasus 2 Master Theorem** $\implies \mathbf{\Theta(n \log n)}$.
- **Mengapa Kompleksitas Invarian ($\Theta(n \log n)$ di Semua Kasus)?**
  1. Pola pembagian selalu membelah dua di tengah (kedalaman pohon selalu $\lfloor \log_2 n \rfloor + 1$).
  2. Fungsi `MERGE` selalu memindai penuh kedua subarray tanpa mekanisme *early-exit*.
- **Kompleksitas Ruang:** Membutuhkan array temporer $L$ dan $R \implies \mathbf{O(n)}$ (*Auxiliary Space*).

---

## 4. Quick Sort (Divide and Conquer Berbasis Partisi Pivot)

- **Mekanisme:** Memilih sebuah elemen *pivot*, lalu mengatur elemen sehingga subarray kiri $\le \text{pivot}$ dan subarray kanan $\ge \text{pivot}$. Rekursi berlanjut pada kedua sisi.
- **Relasi Rekursi Umum:**
  $$T(n) = T(i) + T(n - i - 1) + cn$$
- **Analisis Kasus:**
  - **Kasus Terbaik (*Best Case*) — $\mathbf{\Theta(n \log n)}$:** Partisi selalu membagi seimbang ($i \approx n/2$) $\implies T(n) = 2T(n/2) + O(n)$.
  - **Kasus Terburuk (*Worst Case*) — $\mathbf{O(n^2)}$:** Partisi sangat tidak seimbang ($i = 0$ atau $n-1$), terjadi bila data sudah terurut dan pivot dipilih elemen paling ujung:
    $$T(n) = T(n - 1) + cn = c \sum_{k=1}^n k = c \frac{n(n+1)}{2} \implies O(n^2)$$
  - **Kasus Rata-Rata (*Average Case*) — $\mathbf{\Theta(n \log n)}$:** Pembagian acak (bahkan rasio 9:1) tetap mempertahankan kedalaman pohon $O(\log n)$.
- **Stabilitas:** **Tidak Stabil (*Unstable Sort*)**.
- **Kompleksitas Ruang:** *In-place* pada array, tetapi *Call Stack* rekursi membutuhkan memori:
  - Best/Avg Case: $O(\log n)$
  - Worst Case: $O(n)$

---

## 5. Counting Sort (Non-Komparatif Berbasis Kunci)

- **Karakteristik:** Algoritme non-komparatif untuk bilangan bulat dalam rentang terbatas $[0 \dots k-1]$ atau $[\min \dots \max]$ ($k = \max - \min + 1$).
- **3 Tahapan Operasi:**
  1. *Frequency Count:* Menghitung frekuensi tiap nilai ke dalam array wadah (*bucket*) $C$ berukuran $k$.
  2. *Prefix Sum:* Menghitung akumulasi jumlah pada $C$ untuk menentukan posisi akhir tiap elemen.
  3. *Output Placement:* Memindai array masukan dari belakang ke depan (menjaga stabilitas) dan menyalin ke array hasil $B$.
- **Kompleksitas Waktu & Ruang:**
  - **Time Complexity:** $\mathbf{O(n + k)}$
  - **Space Complexity:** $\mathbf{O(n + k)}$ ($C$ berukuran $k$, $B$ berukuran $n$).
- **Keterbatasan & Trade-off:**
  - Sangat cepat (linier) bila rentang nilai proporsional terhadap input ($k = O(n)$).
  - Degenerasi performa & memori membengkak bila $k \gg n$ (misal $n = 100$ tapi nilai hingga $10^8 \implies k = O(n^2)$).
  - Hanya untuk bilangan bulat/diskrit, tidak bisa langsung untuk *floating-point* kontinu.

---

## 6. Matriks Komparatif & Pertimbangan Arsitektural Industri

| Algoritme | Best Case | Worst Case | Average Case | Kompleksitas Ruang | Karakteristik Utama |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Swap tetangga, stabil, in-place, overhead tinggi. |
| **Insertion Sort** | $\Theta(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Penyisipan, stabil, in-place, optimal untuk data kecil/hampir terurut. |
| **Merge Sort** | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(n)$ | Divide & conquer, stabil, performa konsisten invarian, butuh memori $O(n)$. |
| **Quick Sort** | $\Theta(n \log n)$ | $O(n^2)$ | $\Theta(n \log n)$ | $O(\log n)$ avg / $O(n)$ worst | Berbasis pivot, tidak stabil, in-place, sangat cepat praktikal. |
| **Counting Sort** | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | Non-komparatif berbasis bucket, stabil, linier bila $k = O(n)$. |

### 5 Pertimbangan Arsitektural Skala Industri
1. **Sistem Real-Time & Kritis (SLA Ketat):** Gunakan **Merge Sort** karena kinerja invarian $\Theta(n \log n)$ tanpa risiko degenerasi ke $O(n^2)$.
2. **Data Streaming Hampir Terurut (*Nearly Sorted*):** Gunakan **Insertion Sort** (mendekati $\Theta(n)$ dan tanpa memori tambahan).
3. **Sistem Terbatas Memori (*Embedded / IoT*):** Gunakan **Quick Sort** atau **Insertion Sort** karena sifatnya yang *in-place*.
4. **Analisis Kunci Terbatas (*High-Throughput Analytics*):** Gunakan **Counting Sort** ($O(n+k)$) untuk menembus batas komparatif $O(n \log n)$.
5. **Pendekatan Hibrida Industri:**
   - **Timsort** (Merge Sort + Insertion Sort) pada Python & Java `Arrays.sort()`.
   - **Introsort** (Quick Sort + Heap Sort + Insertion Sort) pada C++ `std::sort`.
