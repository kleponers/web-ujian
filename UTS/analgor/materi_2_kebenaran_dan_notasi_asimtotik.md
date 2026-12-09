# Kuliah 2: Dari Kebenaran Komputasi hingga Notasi Asimtotik

---

## 1. Framework Kriteria Kebaikan Algoritme (5 Pilar)

1. **Correctness (Kebenaran):** Menghasilkan output valid sesuai spesifikasi untuk setiap input legal, dan selalu berhenti.
2. **Amount of Work Done / Time Complexity:** Jumlah operasi komputasi mendasar sebagai fungsi ukuran masukan ($n$).
3. **Amount of Space Used / Space Complexity:** Kapasitas memori tambahan yang dialokasikan selama eksekusi.
4. **Simplicity / Clarity:** Kemudahan pemahaman struktur logika, keterbacaan, dan pemeliharaan kode.
5. **Optimality:** Membuktikan bahwa algoritme telah mencapai batas bawah teoretis (*theoretical lower bound*).

### Komponen Spesifikasi Masalah
- **Masalah:** Persoalan spesifik yang diselesaikan.
- **Masukan (Input):** Data awal berukuran $n$.
- **Keluaran (Output):** Bentuk akhir data (contoh sorting: $a_1 \le a_2 \le \dots \le a_n$).

---

## 2. Pembuktian Kebenaran Algoritme (Correctness & Formal Proofs)

### A. Induksi Matematika
- **Langkah Basis (*Base Case*):** Uji untuk nilai awal yang sah (misal $n=1$).
- **Langkah Induksi (*Inductive Step*):** Asumsikan hipotesis $P(k)$ benar, buktikan $P(k+1)$ benar.
- *Contoh:* Buktikan $1 + 2 + \dots + n = \frac{n(n+1)}{2}$.
  - Basis $n=1$: $\frac{1(2)}{2} = 1$ (Benar).
  - Induksi: $\frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$ (Terbukti).

### B. Framework Loop Invariant (CLRS) - 3 Fase
1. **Initialization:** Invariant bernilai benar sebelum iterasi pertama perulangan.
2. **Maintenance:** Jika benar sebelum suatu iterasi, invariant tetap benar sebelum iterasi berikutnya.
3. **Termination:** Saat perulangan berakhir, invariant membuktikan kebenaran hasil akhir algoritme.

#### Contoh 1: Penjumlahan Berulang ($s = s + n$, $i = i + 1$, kondisi $i < n$)
- **Invariant:** $s = k \cdot n$ dan $i = k$.
- **Initialization ($k=0$):** $s = 0 = 0 \cdot n$ dan $i = 0$ (Benar).
- **Maintenance ($k = m \to m+1$):** $s_{baru} = m \cdot n + n = (m+1)n$, $i_{baru} = m+1$ (Terpelihara).
- **Termination:** Berhenti saat $i = n$ ($k=n$) $\implies s = n \cdot n = n^2$ (Terbukti benar).

#### Contoh 2: Faktorial ($p = p \cdot i$, $i = i + 1$, kondisi $i \le n$)
- **Invariant:** $p = k!$ dan $i = k + 1$.
- **Initialization ($k=0$):** $p = 1 = 0!$ dan $i = 0 + 1 = 1$ (Benar).
- **Maintenance ($k = m \to m+1$):** $p_{baru} = m! \cdot (m+1) = (m+1)!$, $i_{baru} = (m+1)+1$ (Terpelihara).
- **Termination:** Berhenti saat $i = n+1$ ($k=n$) $\implies p = n!$ (Terbukti benar).

---

## 3. Evaluasi Efisiensi: Empiris vs Analisis Konseptual

| Parameter | Perbandingan Empiris (*Runtime*) | Analisis Kompleksitas Konseptual |
| :--- | :--- | :--- |
| **Prinsip** | Mengukur waktu fisik (ms/detik) dengan *stopwatch*. | Menghitung operasi dominan $f(n)$ secara matematis. |
| **Ketergantungan** | Sangat tergantung CPU, OS, compiler, bahasa pemrograman. | **Independen mutlak** dari hardware dan bahasa. |
| **Skalabilitas** | Sulit menguji input bernilai ekstrem / tak hingga. | Sangat akurat memprediksi tren pertumbuhan saat $n \to \infty$. |
| **Objek Evaluasi**| Waktu fisik aktual. | Fungsi laju pertumbuhan $f(n)$ terhadap $n$. |

### Pemetaan Ukuran Input & Operasi Dasar
- **Pencarian Key dalam List:** Ukuran = panjang list $\implies$ Operasi dasar = **Perbandingan elemen**.
- **Perkalian Dua Matriks ($n \times n$):** Ukuran = dimensi $n$ $\implies$ Operasi dasar = **Perkalian dua bilangan**.
- **Cek Keprimaan Bilangan $N$:** Ukuran = jumlah digit biner dari $N$ $\implies$ Operasi dasar = **Pembagian / Modulo**.
- **Masalah Graf:** Ukuran = $|V|$ dan $|E|$ $\implies$ Operasi dasar = **Kunjungan vertex / penelusuran edge**.

---

## 4. Analisis Biaya Operasi & Studi Komparatif

### A. Pola Biaya Struktur Kontrol (Unweighted cost = 1)
- **If-Else:** $c_1 + \max(c_2, c_3)$
- **Single Loop (`while i <= n`):** $f(n) = 3n + 3$
- **Nested Loop (`while i <= n` di dalam `while j <= n`):** $f(n) = 3n^2 + 4n + 3$

### B. Studi Komparatif: Rata-1 (For) vs Rata-2 (While)
- **Aturan Weighted Cost:**
  - Assign / Boolean Check: $0.5$ satuan waktu
  - Aritmatika (Tambah/Bagi): $1.0$ satuan waktu
  - Looping For-Next / I/O: $2.0$ satuan waktu

| Metode | Rata-1 (For-Next) | Rata-2 (While-Do) | Selisih Efisiensi |
| :--- | :--- | :--- | :--- |
| **Unweighted** | $2n + 2$ | $3n + 4$ | Rata-1 lebih cepat $(n + 2)$ operasi |
| **Weighted** | $3.5n + 2$ | $3.5n + 3.5$ | Rata-1 lebih cepat $1.5$ satuan waktu |

> **Mengapa Rata-1 lebih cepat?** Konstruksi For menangani inisialisasi, inkremen, dan pengujian secara implisit teroptimasi dalam satu pustaka eksekusi; sedangkan While memerlukan instruksi inkremen manual ($i \leftarrow i + 1$) dan evaluasi boolean eksplisit tiap iterasi.

### C. Klasifikasi Kasus Kompleksitas
Studi kasus pencarian nilai $< x$ dalam array:
- **Best Case:** Data tidak ada yang $< x$ (kondisi IF 0% dieksekusi) $\implies f(n) = 2.5n + 3.5$.
- **Average Case:** Peluang kondisi IF benar 50% $\implies f(n) = 3.25n + 3.5$.
- **Worst Case:** Semua data $< x$ (kondisi IF 100% dieksekusi) $\implies f(n) = 4n + 3.5$.

---

## 5. Abstraksi Asimtotik & Notasi Big-O

- **Prinsip:** Isolasi suku dengan orde pertumbuhan tertinggi, abaikan konstanta pengali dan suku berorde rendah.
  - $6n + 4 \implies O(n)$
  - $3n^2 + 6n + 12 \implies O(n^2)$
  - $5n^3 + 1999n \implies O(n^3)$ (karena untuk $n$ besar, $n^3 > 1999n$).
- **Definisi:** Algoritme berordo $f(n)$ dinotasikan $O(f(n))$, di mana $f(n)$ adalah *growth-rate function*.

### Hirarki 6 Fungsi Populer (Dari Paling Efisien ke Terlambat)
$$O(\log_2 n) < O(n) < O(n \log_2 n) < O(n^2) < O(n^3) < O(2^n)$$

1. **Logaritmik:** $O(\log_2 n)$
2. **Linear:** $O(n)$
3. **Log-linear / Linearithmic:** $O(n \log_2 n)$
4. **Polinomial:** $O(n^2), O(n^3)$
5. **Eksponensial:** $O(2^n)$

### 3 Sifat Fungsi Laju Pertumbuhan
1. *Ignore low-order terms*: $O(n^3 + 4n^2 + 3n) = O(n^3)$.
2. *Ignore multiplicative constant*: $O(5n^3) = O(n^3)$.
3. *Combine growth-rate functions*: $O(f(n)) + O(g(n)) = O(f(n) + g(n))$.

---

## 6. Aplikasi Skalabilitas & Derivasi Kasus Terburuk

### A. Kasus Terburuk Insertion Sort (Array Terbalik)
- While loop berjalan sebanyak $t_j = j$ kali untuk setiap $j = 2, \dots, n$.
- Evaluasi suku deret:
  $$\sum_{j=2}^n j = \frac{n(n+1)}{2} - 1$$
  $$\sum_{j=2}^n (j - 1) = \frac{n(n-1)}{2}$$
- Total waktu eksekusi: $T(n) = An^2 + Bn + C \implies O(n^2)$.

### B. Studi Kasus Penggandaan Input ($n = 8 \to n = 16$, jika $T(8) = 1$ detik)
- $O(1)$: $T(16) = 1$ detik
- $O(\log_2 n)$: $T(16) = \frac{\log_2 16}{\log_2 8} = \frac{4}{3} \approx 1.33$ detik
- $O(n)$: $T(16) = \frac{16}{8} = 2$ detik
- $O(n \log_2 n)$: $T(16) = \frac{16 \cdot 4}{8 \cdot 3} = \frac{8}{3} \approx 2.67$ detik
- $O(n^2)$: $T(16) = (16/8)^2 = 4$ detik
- $O(n^3)$: $T(16) = (16/8)^3 = 8$ detik
- $O(2^n)$: $T(16) = 2^{16-8} = 2^8 = 256$ detik!

### C. Panduan Praktis Struktur Loop Non-Rekursif
- **Tanpa Loop:** $O(1)$
- **1 Loop ($1..n$):** $O(n)$
- **$k$ Nested Loops:** $O(n^k)$
- **Loop Sekuensial:** Ditentukan oleh blok loop yang paling dominan.
