# Pembahasan UAS Asli — Analisis Algoritme (KOM120D)

Dokumen ini berisi pembahasan lengkap dan terverifikasi secara matematis (menggunakan Python) dari arsip soal UAS asli Analisis Algoritme:
- **Bagian A:** UAS Analisis Algoritme Semester Genap 2021/2022 (5 Soal Esai, Buka Buku, 60 Menit — Prof. WAK).
- **Bagian B:** UAS Analisis Algoritme 2021 (`u_soal_uas analgor 2021.pdf`, 20 halaman scan, 35 Soal Pilihan Ganda Moodle) beserta *cross-check* dokumen pembahasan `qewtruewinuvldcvs.pdf`.
- **Bagian C:** Pola Soal Wajib Kuasai & Cheat Sheet Strategi UAS Analisis Algoritme.

> **Catatan Kritis:** Pada scan arsip UAS 2021 terdapat beberapa coretan/pilihan mahasiswa yang **keliru** (misalnya Q2, Q3/Q4, Q5, Q13, Q17, Q21, Q35). Seluruh kunci di bawah ini telah diverifikasi ulang berdasarkan teori standar (CLRS, Levitin, Horowitz–Sahni) dan simulasi kode Python.

---

## Bagian A — Pembahasan Lengkap UAS Analisis Algoritme 2021/2022 (5 Soal Esai)

### Soal 1 — Divide & Conquer: Pencarian Min-Max Simultan

> **Soal:** Sebuah program dirancang untuk melakukan pencarian nilai minimum dan nilai maksimum sekaligus pada suatu array yang tidak terurut dengan menerapkan teknik Divide and Conquer.
> a. Buat ilustrasi dengan contoh untuk solusi divide and conquer-nya.
> b. Tentukan kompleksitas solusi tersebut dengan metode master.

#### Jawaban 1a: Algoritme & Ilustrasi Contoh

**Prinsip Divide and Conquer (`MinMax(A, low, high)`):**
1. **Base Case:**
   - Jika `low == high` (1 elemen): `min = max = A[low]`, butuh **0 perbandingan**.
   - Jika `high == low + 1` (2 elemen): bandingkan `A[low]` dan `A[high]` (**1 perbandingan**), tetapkan yang lebih kecil sebagai `min` dan lebih besar sebagai `max`.
2. **Divide:** Bagi array menjadi dua bagian sama besar di titik tengah `mid = floor((low + high) / 2)`.
3. **Conquer:** Cari `(min1, max1)` secara rekursif pada sub-array kiri `A[low..mid]` dan `(min2, max2)` pada sub-array kanan `A[mid+1..high]`.
4. **Combine:** Gabungkan hasil dengan **2 perbandingan**:
   - `min_global = min(min1, min2)`
   - `max_global = max(max1, max2)`

**Ilustrasi Contoh:** Misalkan array `A = [22, 13, -5, -8, 15, 60, 17, 31]` ($n = 8$).

```text
Level 0 (Divide):              [22, 13, -5, -8, 15, 60, 17, 31]
                               /                              \
Level 1 (Divide):      [22, 13, -5, -8]                [15, 60, 17, 31]
                        /            \                  /            \
Level 2 (Base n=2): [22, 13]      [-5, -8]          [15, 60]      [17, 31]
                    min=13         min=-8            min=15        min=17
                    max=22         max=-5            max=60        max=31
                    (1 cmp)        (1 cmp)           (1 cmp)       (1 cmp)
                        \            /                  \            /
Level 1 (Combine):    min = min(13,-8) = -8           min = min(15,17) = 15
                      max = max(22,-5) = 22           max = max(60,31) = 60
                           (2 cmp)                         (2 cmp)
                               \                              /
Level 0 (Combine):            min = min(-8, 15) = -8
                              max = max(22, 60) = 60
                                      (2 cmp)
```

- **Hasil akhir:** `min = -8`, `max = 60`.
- **Jumlah perbandingan total:** $4 \times 1 + 2 \times 2 + 1 \times 2 = 10$ perbandingan, sesuai rumus eksak $\frac{3n}{2} - 2 = \frac{3(8)}{2} - 2 = 10$ (lebih hemat dibanding metode naif $2n - 2 = 14$).

#### Jawaban 1b: Kompleksitas dengan Metode Master

**Persamaan Rekurensi:**
$$T(n) = 2T\!\left(\frac{n}{2}\right) + 2, \quad \text{dengan } T(2) = 1,\; T(1) = 0$$

Atau dalam bentuk asimptotik:
$$T(n) = 2T\!\left(\frac{n}{2}\right) + \Theta(1)$$

**Analisis Master Theorem** untuk $T(n) = aT(n/b) + f(n)$:
- $a = 2$ (jumlah submasalah), $b = 2$ (faktor pembagi ukuran masalah), $f(n) = 2 = \Theta(1) = \Theta(n^0)$.
- Hitung $n^{\log_b a} = n^{\log_2 2} = n^1 = n$.
- Bandingkan $f(n)$ dengan $n^{\log_b a}$:
  $$f(n) = \Theta(1) = O\!\left(n^{\log_2 2 - \epsilon}\right) = O(n^{1 - \epsilon}) \quad \text{untuk } \epsilon = 1 > 0$$
- Memenuhi **Kasus 1 Master Theorem**, sehingga:
  $$T(n) = \Theta\!\left(n^{\log_b a}\right) = \Theta(n)$$

*(Secara eksak untuk $n = 2^k$, jumlah perbandingannya adalah $T(n) = \frac{3}{2}n - 2 = \Theta(n)$.)*

---

### Soal 2 — Dynamic Programming: 0/1 Knapsack (Kapasitas 9 kg)

> **Soal:** Diketahui:
>
> | Item | 1 | 2 | 3 |
> | :--- | :---: | :---: | :---: |
> | **Bobot (kg)** | 3 | 2 | 5 |
> | **Profit** | 10 | 12 | 8 |
>
> Bobot maksimum kantong adalah $W = 9\text{ kg}$.
> a. Selesaikan dengan menggunakan teknik dynamic programming.
> b. Tentukan item yang dipilih dan profit maksimumnya!

#### Jawaban 2a: Relasi Rekurensi & Tabel DP Lengkap

Misalkan $V[i, w]$ menyatakan profit maksimum yang dapat diperoleh dengan mempertimbangkan item $1 \dots i$ pada kapasitas sisa $w$ ($0 \le w \le 9$):

$$V[i, w] = \begin{cases} 0, & \text{jika } i = 0 \text{ atau } w = 0 \\ V[i-1, w], & \text{jika } w_i > w \\ \max\!\Big(V[i-1, w],\; p_i + V[i-1, w - w_i]\Big), & \text{jika } w_i \le w \end{cases}$$

**Tabel DP $V[i, w]$:**

| $i$ (Item, $w_i$, $p_i$) | $w=0$ | $w=1$ | $w=2$ | $w=3$ | $w=4$ | $w=5$ | $w=6$ | $w=7$ | $w=8$ | $w=9$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$i=0$** (tanpa item) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **$i=1$** ($w_1=3, p_1=10$) | 0 | 0 | 0 | 10 | 10 | 10 | 10 | 10 | 10 | 10 |
| **$i=2$** ($w_2=2, p_2=12$) | 0 | 0 | 12 | 12 | 12 | **22** | 22 | 22 | 22 | 22 |
| **$i=3$** ($w_3=5, p_3=8$) | 0 | 0 | 12 | 12 | 12 | 22 | 22 | 22 | 22 | **22** |

**Contoh perhitungan sel penting:**
- $V[1, 3] = \max(V[0,3],\; 10 + V[0,0]) = \max(0, 10) = 10$.
- $V[2, 2] = \max(V[1,2],\; 12 + V[1,0]) = \max(0, 12) = 12$.
- $V[2, 3] = \max(V[1,3],\; 12 + V[1,1]) = \max(10, 12) = 12$.
- $V[2, 5] = \max(V[1,5],\; 12 + V[1,3]) = \max(10, 12 + 10) = 22$.
- $V[3, 7] = \max(V[2,7],\; 8 + V[2,2]) = \max(22, 8 + 12) = \max(22, 20) = 22$.
- $V[3, 9] = \max(V[2,9],\; 8 + V[2,4]) = \max(22, 8 + 12) = \max(22, 20) = 22$.

*(Perhatikan bahwa total bobot ketiga item adalah $3 + 2 + 5 = 10\text{ kg} > 9\text{ kg}$, sehingga ketiganya tidak dapat diambil sekaligus.)*

#### Jawaban 2b: Penelusuran Balik (Traceback), Item Terpilih, & Profit Maksimum

Mulai dari sel akhir $V[3, 9] = 22$:
1. Cek $i = 3$: $V[3, 9] = 22 = V[2, 9]$ → **Item 3 TIDAK dipilih**, lanjut ke $(i=2, w=9)$.
2. Cek $i = 2$: $V[2, 9] = 22 \ne V[1, 9] = 10$ → **Item 2 DIPILIH** ($w_2 = 2, p_2 = 12$), sisa kapasitas $w = 9 - 2 = 7$, lanjut ke $(i=1, w=7)$.
3. Cek $i = 1$: $V[1, 7] = 10 \ne V[0, 7] = 0$ → **Item 1 DIPILIH** ($w_1 = 3, p_1 = 10$), sisa kapasitas $w = 7 - 3 = 4$, lanjut ke $(i=0, w=4)$. Selesai.

- **Item yang dipilih:** **Item 1 dan Item 2** (total bobot $= 3 + 2 = 5\text{ kg} \le 9\text{ kg}$).
- **Profit maksimum:** **$10 + 12 = 22$**.

---

### Soal 3 — Greedy: Coin Change 2017 Knut

> **Soal:** Diketahui mata uang yang terdiri atas 3 jenis koin, yaitu Galleon, Sickle, dan Knut. Nilai 1 Galleon sama dengan 17 Sickle. Nilai 1 Sickle sama dengan 29 Knut. Tentukan bagaimana cara menukar uang sebanyak 2017 Knut sehingga jumlah koinnya paling sedikit.

#### Pembahasan & Perhitungan

1. **Konversi semua denominasi ke satuan terkecil (Knut):**
   - $1\text{ Knut} = 1\text{ Knut}$
   - $1\text{ Sickle} = 29\text{ Knut}$
   - $1\text{ Galleon} = 17 \times 29\text{ Knut} = 493\text{ Knut}$

   Himpunan denominasi koin terurut menurun: $C = \{493,\; 29,\; 1\}$.
   *(Karena setiap denominasi yang lebih besar merupakan kelipatan bulat dari denominasi tepat di bawahnya — $29 \mid 493$ dan $1 \mid 29$ — maka sistem koin ini bersifat **kanonik**, sehingga algoritme **Greedy dijamin menghasilkan solusi optimal global**, juga terverifikasi identik dengan DP.)*

2. **Langkah Greedy (pilih denominasi terbesar terlebih dahulu):**
   - **Galleon (493 Knut):**
     $$\left\lfloor \frac{2017}{493} \right\rfloor = 4 \text{ koin Galleon}, \quad \text{nilai} = 4 \times 493 = 1972\text{ Knut}$$
     $$\text{Sisa} = 2017 - 1972 = 45\text{ Knut}$$
   - **Sickle (29 Knut):**
     $$\left\lfloor \frac{45}{29} \right\rfloor = 1 \text{ koin Sickle}, \quad \text{nilai} = 1 \times 29 = 29\text{ Knut}$$
     $$\text{Sisa} = 45 - 29 = 16\text{ Knut}$$
   - **Knut (1 Knut):**
     $$\left\lfloor \frac{16}{1} \right\rfloor = 16 \text{ koin Knut}, \quad \text{sisa} = 0$$

3. **Kesimpulan:**
   - Penukaran optimal: **4 Galleon, 1 Sickle, dan 16 Knut**.
   - **Jumlah koin minimum:** $4 + 1 + 16 = \mathbf{21\text{ koin}}$.

---

### Soal 4 — Dynamic Programming: Matrix Chain Multiplication

> **Soal:** Diketahui: $A_1(10 \times 5),\; A_2(5 \times 8),\; A_3(8 \times 2),\; A_4(2 \times 4)$.
> Untuk menyelesaikan problem urutan perkalian matriks di atas, hitung $m[1,3]$ dan $m[2,4]$!

#### Pembahasan & Perhitungan

**Vektor dimensi:** $p = [p_0, p_1, p_2, p_3, p_4] = [10, 5, 8, 2, 4]$.

**Rumus rekurensi MCM:**
$$m[i, j] = \begin{cases} 0, & \text{jika } i = j \\ \displaystyle\min_{i \le k < j} \Big(m[i, k] + m[k+1, j] + p_{i-1} \cdot p_k \cdot p_j\Big), & \text{jika } i < j \end{cases}$$

**Tahap 1 — Panjang rantai $l = 1$ (Base case):**
$$m[1,1] = m[2,2] = m[3,3] = m[4,4] = 0$$

**Tahap 2 — Panjang rantai $l = 2$:**
- $m[1,2] = p_0 p_1 p_2 = 10 \times 5 \times 8 = 400$ ($k = 1$)
- $m[2,3] = p_1 p_2 p_3 = 5 \times 8 \times 2 = 80$ ($k = 2$)
- $m[3,4] = p_2 p_3 p_4 = 8 \times 2 \times 4 = 64$ ($k = 3$)

**Tahap 3 — Panjang rantai $l = 3$ (Yang Ditanyakan):**

1. **Menghitung $m[1,3]$:**
   - Untuk $k = 1$ (asosiasi $A_1(A_2 A_3)$):
     $$m[1,1] + m[2,3] + p_0 p_1 p_3 = 0 + 80 + (10 \times 5 \times 2) = 80 + 100 = \mathbf{180}$$
   - Untuk $k = 2$ (asosiasi $(A_1 A_2)A_3$):
     $$m[1,2] + m[3,3] + p_0 p_2 p_3 = 400 + 0 + (10 \times 8 \times 2) = 400 + 160 = 560$$
   - Jadi: **$\mathbf{m[1,3] = 180}$** (titik potong optimal $s[1,3] = 1$).

2. **Menghitung $m[2,4]$:**
   - Untuk $k = 2$ (asosiasi $A_2(A_3 A_4)$):
     $$m[2,2] + m[3,4] + p_1 p_2 p_4 = 0 + 64 + (5 \times 8 \times 4) = 64 + 160 = 224$$
   - Untuk $k = 3$ (asosiasi $(A_2 A_3)A_4$):
     $$m[2,3] + m[4,4] + p_1 p_3 p_4 = 80 + 0 + (5 \times 2 \times 4) = 80 + 40 = \mathbf{120}$$
   - Jadi: **$\mathbf{m[2,4] = 120}$** (titik potong optimal $s[2,4] = 3$).

*(Sebagai kelengkapan tabel: $m[1,4] = \min(0+120+200,\; 400+64+320,\; 180+0+80) = \min(320, 784, 260) = 260$ pada $k=3$, dengan asosiasi optimal $((A_1(A_2 A_3))A_4)$.)*

---

### Soal 5 — Backtracking: Penjelasan Baris per Baris Pseudocode

> **Soal:** Diketahui algoritme umum Backtracking berikut. Jelaskan tiap baris dari pseudocode di atas.
> ```text
> (1) boolean solve(Node n)   {
> (2)   if n is a leaf node {
> (3)       if the leaf is a goal node, return true
> (4)       else return false
> (5)   }
> (6)   else {
> (6)       for each child c of n {
> (7)           if solve(c) succeeds, return true
> (8)       }
> (9)       return false
> (10)  }
> }
> ```
> *(Catatan: Pada naskah soal asli nomor `(6)` tercetak dua kali.)*

#### Penjelasan Tiap Baris

| Baris | Kode | Penjelasan |
| :---: | :--- | :--- |
| **(1)** | `boolean solve(Node n) {` | Mendefinisikan fungsi rekursif `solve` dengan parameter simpul (`Node n`) pada *state-space tree* (pohon ruang status) dan mengembalikan nilai boolean (`true` jika dari simpul `n` terdapat lintasan menuju solusi, `false` jika tidak). |
| **(2)** | `if n is a leaf node {` | **Basis rekursi (Base Case):** Memeriksa apakah simpul `n` yang sedang dikunjungi merupakan simpul daun (*leaf node*), yaitu simpul yang tidak memiliki anak lagi (ujung cabang pencarian). |
| **(3)** | `if the leaf is a goal node, return true` | Jika simpul daun `n` merupakan simpul tujuan (*goal node* / memenuhi seluruh kendala solusi yang dicari), kembalikan `true` sebagai tanda solusi ditemukan. |
| **(4)** | `else return false` | Jika simpul daun `n` **bukan** simpul tujuan (jalan buntu / *dead end*), kembalikan `false` sehingga pencarian melakukan **backtrack** (mundur ke simpul induk untuk mencoba cabang lain). |
| **(5)** | `}` | Menutup blok kondisi `if` untuk kasus simpul daun. |
| **(6a)** | `else {` | **Langkah rekursif:** Dijalankan jika simpul `n` bukan simpul daun (masih berupa simpul internal yang memiliki anak/pilihan lanjutan). |
| **(6b)** | `for each child c of n {` | Melakukan iterasi secara berurutan terhadap setiap simpul anak `c` dari simpul `n` (eksplorasi *Depth-First Search* / DFS pada pohon pencarian). |
| **(7)** | `if solve(c) succeeds, return true` | Memanggil `solve(c)` secara rekursif untuk menelusuri sub-pohon yang berakar di anak `c`. Jika pemanggilan tersebut berhasil (`true`), langsung kembalikan `true` ke pemanggil di atasnya (propagasi keberhasilan hingga ke akar). |
| **(8)** | `}` | Menutup blok perulangan `for`. Jika `solve(c)` mengembalikan `false`, perulangan otomatis lanjut mencoba anak berikutnya dari `n`. |
| **(9)** | `return false` | Jika **semua** anak `c` dari `n` sudah dicoba dan tidak ada satu pun yang menghasilkan solusi (`true`), maka sub-pohon `n` gagal; kembalikan `false` untuk melakukan **backtrack** ke induk `n`. |
| **(10)** | `}` & `}` | Menutup blok `else` dan menutup definisi fungsi `solve`. |

---

## Bagian B — Pembahasan Lengkap UAS Analisis Algoritme 2021 (35 Soal PG) & Cross-Check `qewtruewinuvldcvs.pdf`

Scan `u_soal_uas analgor 2021.pdf` (20 halaman) memuat **35 soal pilihan ganda** (urutan halaman di PDF: Q16–Q35 di hal. 1–11, Q1–Q15 di hal. 12–20). Di bawah ini seluruh soal disusun urut **Nomor 1–35** lengkap dengan jawaban benar dan pembahasannya.

### Kelompok 1: Divide & Conquer — Quick Sort & Merge Sort (Q1–Q5)

1. **Q1 — Quick Sort (Lomuto Partition, pivot suku terkanan):**
   - **Array awal:** `[37, 19, 45, 23, 15, 21, 27]`, pivot = `27` (indeks 6), `i = -1`.
   - **Trace 1 putaran lengkap:**
     - `j=0 (37 > 27)`: skip
     - `j=1 (19 <= 27)`: `i=0`, swap `A[0], A[1]` → `[19, 37, 45, 23, 15, 21, 27]`
     - `j=2 (45 > 27)`: skip
     - `j=3 (23 <= 27)`: `i=1`, swap `A[1], A[3]` → `[19, 23, 45, 37, 15, 21, 27]`
     - `j=4 (15 <= 27)`: `i=2`, swap `A[2], A[4]` → `[19, 23, 15, 37, 45, 21, 27]`
     - `j=5 (21 <= 27)`: `i=3`, swap `A[3], A[5]` → `[19, 23, 15, 21, 45, 37, 27]`
     - Akhir loop: swap `A[i+1]` (`A[4]=45`) dengan pivot (`A[6]=27`) → **`[19, 23, 15, 21, 27, 37, 45]`**.
   - **Jawaban Benar:** `19 23 15 21 27 37 45`.

2. **Q2 — Perbandingan Quick Sort (QS) vs Merge Sort (MS):**
   - Cek tiap opsi:
     - **"QS bersifat inplace sedangkan MS tidak."** → **BENAR!** QS melakukan partisi langsung di dalam array (*in-place*, memori bantu $O(\log n)$ untuk call stack), sedangkan MS membutuhkan array bantu $O(n)$ saat merge.
     - QS selalu seimbang $n/2$ → Salah (itu MS, QS bisa tidak seimbang).
     - QS stable sedangkan MS tidak → Terbalik (MS *stable*, QS standar *unstable*).
     - Best case QS saat data sudah terurut ascending → Salah (justru *worst case* $O(n^2)$ jika pivot ujung!).
     - Pivot = Q3 membuat partisi kiri lebih sedikit → Salah! Q3 berarti 75% data $\le$ pivot, jadi partisi kiri justru **lebih banyak** (75% vs 25%). *(Di scan, mahasiswa keliru memilih opsi ini.)*
   - **Jawaban Benar:** **QS bersifat inplace sedangkan MS tidak.**

3. **Q3 — Tahapan dengan bobot komputasi paling besar pada Quick Sort:**
   - Pada Quick Sort: **Divide** (`partition`) memakan $\Theta(n)$ per level, sedangkan **Combine** tidak melakukan apa-apa ($O(1)$).
   - **Jawaban Benar:** **Divide**.

4. **Q4 — Tahapan dengan bobot komputasi paling besar pada Merge Sort:**
   - Pada Merge Sort: **Divide** hanya menghitung indeks tengah $O(1)$, sedangkan pekerjaan berat $\Theta(n)$ per level ada pada tahap menggabungkan dua sub-array terurut (**Combine** / **Merge**).
   - **Jawaban Benar:** **Combine** *(atau **Merge** tergantung kunci dosen; dalam terminologi 3 tahap Divide-Conquer-Combine, jawaban resminya **Combine**, sementara di scan mahasiswa sempat memilih Conquer yang kurang tepat)*.

5. **Q5 — Pernyataan benar tentang DP vs Divide and Conquer (DC), KECUALI:**
   - **Memoization** diterapkan pada **Dynamic Programming** (karena submasalahnya saling tumpang tindih / *overlapping subproblems*), bukan pada Divide and Conquer (yang submasalahnya saling bebas).
   - **Jawaban Benar:** **Pendekatan memoization sering diterapkan pada Divide and Conquer** *(di scan mahasiswa benar mencoret DC menjadi DP, tetapi salah mengklik opsi kedua)*.

---

### Kelompok 2: Dynamic Programming — Rod Cutting, MCM, LCS (Q6–Q12)

Tabel harga Rod Cutting untuk **Q6 & Q7**:

| Panjang (m) | 1 | 2 | 3 | 4 | 5 | 6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Harga (Rp. k)** | 20 | 30 | 70 | 75 | 80 | 100 |

Hasil DP $r[n] = \max_{1 \le i \le n}(p_i + r[n-i])$:
- $r[1] = 20$ (potongan: `1`)
- $r[2] = \max(30, 20+20) = 40$ (potongan: `1 + 1`)
- $r[3] = \max(70, 20+40, 30+20) = 70$ (potongan: `3`)
- $r[4] = \max(75, 20+70, 30+40, 70+20) = 90$ (potongan: `1 + 3`)
- $r[5] = \max(80, 20+90, 30+70, 70+40, 75+20) = \mathbf{110}$ (potongan: `1 + 1 + 3`)
- $r[6] = \max(100, 20+110, 30+90, 70+70, 75+40, 80+20) = \mathbf{140}$ (potongan: `3 + 3`)

6. **Q6 — Nilai optimum besi panjang 6 m:** **Rp. 140k** (`3m + 3m = 70 + 70`).
7. **Q7 — Cara memotong optimum besi panjang 5 m:** **Potong besi menjadi 1m, 1m, dan 3m** (`20 + 20 + 70 = 110k`).

Matrix Chain Multiplication untuk **Q8, Q9, Q10**: $A(7 \times 10),\; B(10 \times 5),\; C(5 \times 8),\; D(8 \times 20)$ → $p = [7, 10, 5, 8, 20]$.
- $m[1,2] = 7 \times 10 \times 5 = 350$
- $m[2,3] = 10 \times 5 \times 8 = 400$
- $m[3,4] = 5 \times 8 \times 20 = \mathbf{800}$
- $m[1,3] = \min(0+400+7\cdot10\cdot8,\; 350+0+7\cdot5\cdot8) = \min(960, 630) = 630$ ($k=2$: `(AB)C`)
- $m[2,4] = \min(0+800+10\cdot5\cdot20,\; 400+0+10\cdot8\cdot20) = \min(1800, 2000) = 1800$ ($k=2$: `B(CD)`)
- $m[1,4] = \min(0+1800+7\cdot10\cdot20,\; 350+800+7\cdot5\cdot20,\; 630+0+7\cdot8\cdot20) = \min(3200, 1850, \mathbf{1750}) = \mathbf{1750}$ ($k=3$: `((AB)C)D`).

8. **Q8 — Biaya termurah perkalian keempat matriks:** **1750**.
9. **Q9 — Urutan asosiasi termurah:** **`(((AB)C)D)`**.
10. **Q10 — Biaya perkalian matriks $C \times D$:** $5 \times 8 \times 20 =$ **800**.

Longest Common Subsequence (LCS) untuk **Q11 & Q12**:
- String baris $X = \text{"ATGCTGTC"}$ (indeks 0..7), string kolom $Y = \text{"AAGGTC"}$ (indeks 0..5).
- Tabel LCS terverifikasi:

| | | A (0) | A (1) | G (2) | G (3) | T (4) | C (5) |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **A (0)** | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| **T (1)** | 0 | 1 | 1 | 1 | 1 | 2 | 2 |
| **G (2)** | 0 | 1 | 1 | 2 | 2 | 2 | 2 |
| **C (3)** | 0 | 1 | 1 | 2 | 2 | 2 | 3 |
| **T (4)** | 0 | 1 | 1 | 2 | 2 | 3 | 3 |
| **G (5)** | 0 | 1 | 1 | 2 | 3 | 3 | 3 |
| **T (6)** | 0 | 1 | 1 | 2 | 3 | **a = 4** | **b = 4** |
| **C (7)** | 0 | 1 | 1 | 2 | 3 | **c = 4** | **d = 5** |

11. **Q11 — Nilai $a, b, c, d$ berurutan:** **`4, 4, 4, dan 5`**.
12. **Q12 — String LCS yang diperoleh:** **`AGGTC`** (panjang 5, unik).

---

### Kelompok 3: Greedy — Coin Change, Activity Selection, Fractional Knapsack (Q13–Q15)

13. **Q13 — Coin Change \$7,23 dengan koin {\$5, \$1, 25 sen, 10 sen, 1 sen}:**
    - Konversi ke sen: 723 sen dengan koin `{500, 100, 25, 10, 1}`.
    - $1 \times 500 + 2 \times 100 + 0 \times 25 + 2 \times 10 + 3 \times 1 = 723$.
    - Total koin minimum = $1 + 2 + 0 + 2 + 3 = \mathbf{8}$.
    - **Jawaban Benar:** **8** *(di scan mahasiswa sudah menghitung 8 di coretan, tetapi radio button masih tercentang 12)*.

14. **Q14 — Activity Selection Problem (10 aktivitas):**
    - Urutkan berdasarkan `finish` menaik:
      `#2(2,3), #1(1,6), #3(4,7), #4(6,7), #5(8,10), #6(9,10), #8(10,12), #7(10,13), #9(12,14), #10(15,16)`.
    - **Standar CLRS (`start >= finish` sebelumnya):**
      Pilih `#2(2,3)` → `#3(4,7)` → `#5(8,10)` → `#8(10,12)` → `#9(12,14)` → `#10(15,16)` = **6 aktivitas**.
    - **Catatan variasi ketat (`start > finish` sebelumnya, jika ujung waktu tidak boleh bersinggungan):**
      Pilih `#2(2,3)` → `#3(4,7)` → `#5(8,10)` → `#9(12,14)` → `#10(15,16)` = **5 aktivitas**.
    - **Jawaban Benar (standar buku teks CLRS):** **6** *(perhatikan konvensi dosen di kelas jika mengharuskan strict inequality `>` maka 5)*.

15. **Q15 — Fractional Knapsack ($W_{\max} = 15\text{ kg}$):**
    - Hitung rasio $p_i / w_i$ per kg:
      - Item 4: $17000 / 5 = \mathbf{3400}$ (peringkat 1)
      - Item 2: $7500 / 6 = \mathbf{1250}$ (peringkat 2)
      - Item 3: $9000 / 8 = \mathbf{1125}$ (peringkat 3)
      - Item 1: $10000 / 10 = 1000$ (peringkat 4)
      - Item 5: $15000 / 20 = 750$ (peringkat 5)
    - Ambil greedy:
      - Item 4 penuh (5 kg, sisa 10 kg): $+\$17.000$
      - Item 2 penuh (6 kg, sisa 4 kg): $+\$7.500$
      - Item 3 pecahan $\frac{4}{8} = 0{,}5$ bagian (4 kg, sisa 0 kg): $+0{,}5 \times \$9.000 = +\$4.500$
    - Total profit maksimum = $17000 + 7500 + 4500 = \mathbf{\$29.000}$.
    - **Jawaban Benar:** **29000**.

---

### Kelompok 4: Backtracking & Graph Coloring (Q16–Q21)

16. **Q16 — Pseudocode Backtracking instruksi (a) `if the leaf is a goal node, return true`:**
    - **Jawaban Benar:** **memeriksa apakah pada leaf node yang dikunjungi merupakan nilai optimal yang dicari**.

17. **Q17 — Pseudocode Backtracking instruksi (b) `if solve(c) succeeds, return true`:**
    - Instruksi ini melakukan pemanggilan rekursif `solve(c)` pada setiap anak `c` untuk terus menelusuri pohon hingga solusi ditemukan.
    - **Jawaban Benar:** **perintah rekursif untuk melakukan penelusuran node sampai solusi ditemukan** *(di scan, mahasiswa keliru memilih opsi kedua tentang leaf node)*.

18. **Q18 — Kondisi kapan Backtracking sesuai diterapkan:**
    - **Jawaban Benar:** **pada saat dihadapkan pada banyak pilihan namun tidak memiliki informasi yang cukup untuk memilih**.

19. **Q19 — Masalah yang sangat tepat diselesaikan dengan Backtracking, KECUALI:**
    - Pewarnaan graf, 0-1 Knapsack, dan Sudoku adalah masalah kombinatorial yang cocok dengan Backtracking. **Fractional Knapsack** diselesaikan secara optimal & jauh lebih efisien dengan **Greedy**.
    - **Jawaban Benar:** **fractional knapsack**.

20. **Q20 — Representasi untuk menyelesaikan problem labirin/maze dengan Backtracking:**
    - **Jawaban Benar:** **search tree dengan depth first search**.

21. **Q21 — Algoritme Graph Coloring untuk Sudoku, apa yang direpresentasikan oleh `color/warna`?**
    - Dalam pemodelan Sudoku sebagai Graph Coloring: *vertex/simpul* = sel/kotak (81 kotak), *edge/sisi* = ketetanggaan (sebaris/sekolom/seblok 3×3), dan **color/warna = angka (1–9)**.
    - **Jawaban Benar:** **angka** *(di scan, mahasiswa dilingkari "angka" tetapi radio button belum dipindah dari "ketetanggaan")*.

---

### Kelompok 5: Algoritme Graf — MST (Kruskal & Prim) & Shortest Path (Q22–Q28)

Graf berbobot untuk **Q23, Q24, Q25** (8 simpul: $A, B, C, D, E, F, G, H$; 11 sisi):
- Sisi terurut bobot menaik: `(B-H: 1), (C-H: 2), (H-D: 2), (C-E: 3), (F-D: 3), (B-F: 4), (D-E: 4), (A-B: 5), (D-G: 5), (A-C: 6), (E-G: 7)`.
- **Proses Kruskal:**
  - **Diterima (7 sisi MST):** `B-H (1)`, `C-H (2)`, `H-D (2)`, `C-E (3)`, `F-D (3)`, `A-B (5)`, `D-G (5)`.
  - **Ditolak (membentuk cycle):** `B-F (4)` [cycle B-H-D-F], `D-E (4)` [cycle D-H-C-E], `A-C (6)` [cycle A-B-H-C], `E-G (7)` [cycle E-C-H-D-G].
  - **Total bobot MST:** $1 + 2 + 2 + 3 + 3 + 5 + 5 = \mathbf{21}$.

22. **Q22 — Pseudocode `Urutkan edge menaik; while T < (n-1) edge; if T ∪ {e} tidak mengandung cycle then T = T ∪ {e}`:**
    - **Jawaban Benar:** **Kruskal**.
23. **Q23 — Jumlah bobot edge MST graf tersebut:** **21**.
24. **Q24 — Edge-edge yang jika ditambahkan menghasilkan cycle:** **`A-C, B-F, dan D-E`**.
25. **Q25 — Jumlah edge MST yang terbentuk:** $|V| - 1 = 8 - 1 =$ **7**.
26. **Q26 — Teknik algoritme yang digunakan Floyd-Warshall agar efisien:** **dynamic programming** *(Catatan: Dijkstra memakai Greedy, sedangkan Floyd-Warshall All-Pairs Shortest Path memakai DP $O(V^3)$)*.
27. **Q27 — Algoritme MST yang solusi parsialnya berupa *forest*:** **Kruskal** *(Prim selalu menumbuhkan satu tree tunggal dari simpul awal, sedangkan Kruskal menggabungkan banyak tree terpisah / forest hingga menyatu)*.
28. **Q28 — Jumlah spanning tree dari complete graph $K_n$ dengan $n = 5$ node:**
    - Berdasarkan **Rumus Cayley**: jumlah spanning tree pada $K_n$ adalah $n^{n-2} = 5^{5-2} = 5^3 = \mathbf{125}$.
    - **Jawaban Benar:** **125**.

---

### Kelompok 6: Teori Kompleksitas — P, NP, NP-Complete, NP-Hard & Non-Deterministik (Q29–Q35)

29. **Q29 — Reduksi polinomial HCP $\le_p$ TSP:**
    - Untuk mentransformasikan instans *Hamiltonian Circuit Problem* (graf tak berbobot $G$ dengan $n$ simpul) menjadi instans *Traveling Salesman Problem* (graf lengkap berbobot): beri setiap sisi yang ada di $G$ bobot **1** (dan sisi tak ada bobot $>1$ atau $\infty$), lalu cari tur TSP dengan total bobot $\le n$.
    - **Jawaban Benar:** **setiap edge diberi bobot 1 (satu), lakukan penelusuran seperti pada TSP dengan total bobot $\le n$ (jumlah node)**.

30. **Q30 — Syarat persoalan $X$ dikatakan NP-Complete:**
    - (1) $X \in \text{NP}$ (**Benar**), dan (3) Setiap persoalan di dalam NP dapat direduksi dalam waktu polinomial menjadi $X$ (yakni $X \in \text{NP-Hard}$, **Benar**).
    - **Jawaban Benar:** **1 dan 3 benar**.

31. **Q31 — Karakteristik persoalan kelas P:**
    - (1) Solusinya dapat ditemukan dalam waktu polinomial (**Benar**), dan (3) Tahap verifikasinya juga dapat dilakukan dalam waktu polinomial karena $\text{P} \subseteq \text{NP}$ (**Benar**).
    - **Jawaban Benar:** **1, 3 benar**.

32. **Q32 — Karakteristik persoalan kelas NP:**
    - **Jawaban Benar:** **tahap verifikasi dari solusinya dapat dilakukan dalam waktu polinomial**.

33. **Q33 — Urutan kelas persoalan dari tingkat kesulitan (mudah → sulit):**
    - **Jawaban Benar:** **`P, NP, NP Complete, NP Hard`**.

34. **Q34 — Definisi algoritme non-deterministik ("mengandung operasi dengan beberapa opsi pilihan dan memiliki kemampuan menerka opsi yang tepat"):**
    - **Jawaban Benar:** **True**.

35. **Q35 — Apakah `Search(A, x)` dengan `k = Pilih(1, n)` lalu `if (A[k] = x) then Sukses() else Gagal()` termasuk algoritme non-deterministik?**
    - Ini adalah contoh buku teks klasik algoritme non-deterministik (Horowitz–Sahni / Rinaldi Munir) yang terdiri dari dua fase: *guessing stage* (`Pilih(1, n)`) dan *verifying stage* (`if A[k] == x`).
    - **Jawaban Benar:** **True** *(di scan, mahasiswa sudah melingkari "True" di coretan, tetapi radio button masih tercentang "False")*.

---

### Cross-Check dengan Dokumen `qewtruewinuvldcvs.pdf`

Berdasarkan isi teks `qewtruewinuvldcvs.pdf` (11 halaman), dokumen tersebut adalah **pembahasan latihan/UTS pra-UAS** (bukan kunci UAS 2021), yang mencakup:
1. Pembuktian jumlah himpunan bagian $2^n$ (Koefisien Binomial Newton & Representasi Biner).
2. Perbandingan fungsi kompleksitas $f_a(n) = 2n^2 + 975n + 90$ vs $f_b(n) = n^2 + 75n + 90$ ($f_b$ selalu lebih kecil untuk semua $n > 0$).
3. Penentuan notasi asimptotik $O, \Omega, \Theta$ menggunakan uji limit $\lim_{n\to\infty} f(n)/g(n)$ (8 pasangan fungsi, termasuk $\log_3 n^3 = \Theta(\log_{27} n)$, $c^n = O(n!)$, $n^n = \Omega(n!)$).
4. Analisis kode $O(1)$ dan deret geometri $\sum_{k=0}^\infty r^k = \frac{1}{1-r}$ ($|r|<1$).
5. **5 Latihan Master Theorem** — relevan langsung untuk **Soal 1b UAS 2022**:
   - $T(n) = 3T(n/3) + n/2 \implies \Theta(n \log n)$ (Kasus 2).
   - $T(n) = 6T(n/3) + n^3 \log n \implies \Theta(n^3 \log n)$ (Kasus 3).
   - $T(n) = 4T(n/2) + n/\log n \implies \Theta(n^2)$ (Kasus 1, karena $\log_2 4 = 2 > 1$).
   - $T(n) = 64T(n/8) - n^2 \log n \implies$ **Tidak bisa pakai Master Theorem** karena $f(n)$ negatif (tidak positif secara asimptotik).
   - $T(n) = 7T(n/3) + n^2 \implies \Theta(n^2)$ (Kasus 3, karena $\log_3 7 \approx 1{,}771 < 2$).
6. Algoritme *Maximum Subarray Product* $O(n^3)$ (Brute Force) vs saran DP.

> **Koreksi Penting terhadap Typo di `qewtruewinuvldcvs.pdf` (Halaman 9):**
> Pada rangkuman Master Theorem di dokumen tersebut terdapat dua kesalahan ketik:
> - Kasus 1 ($\log_b a > k$) seharusnya $f(n) = O(n^{\log_b a - \epsilon})$, dan Kasus 3 ($\log_b a < k$) seharusnya $f(n) = \Omega(n^{\log_b a + \epsilon})$ (di dokumen tertulis terbalik).
> - Subkasus 2b tertulis $p = 1$, padahal seharusnya **$p = -1$** ($T(n) = \Theta(n^k \log \log n)$), dan subkasus 2c adalah **$p < -1$** (bukan $\le -1$).

---

## Bagian C — Pola Soal Wajib Kuasai untuk UAS Analisis Algoritme

Berdasarkan gabungan UAS 2021 (35 PG) dan UAS 2022 (5 Esai), materi UAS Analisis Algoritme **sangat konsisten** berputar di 6 topik inti berikut:

| No | Topik Inti | Jenis Soal yang Sering Keluar | Rumus / Kunci Cepat |
| :-: | :--- | :--- | :--- |
| **1** | **Divide & Conquer + Master Theorem** | Min-Max simultan, Quick Sort (1 pass Lomuto partition), perbandingan QS vs MS (in-place, stability, tahap terberat), analisis rekurensi $T(n) = aT(n/b) + f(n)$. | Bandingkan $f(n)$ vs $n^{\log_b a}$. QS: berat di **Divide**, in-place, unstable. MS: berat di **Combine/Merge**, tidak in-place, stable. |
| **2** | **Dynamic Programming (Tabel & Traceback)** | **0/1 Knapsack** (tabel + item terpilih), **Matrix Chain Multiplication** ($m[i,j]$ & asosiasi kurung optimal), **LCS** (isi sel pojok kanan bawah & string LCS), **Rod Cutting**. | MCM: $m[i,j] = \min_k(m[i,k]+m[k+1,j]+p_{i-1}p_k p_j)$. Knapsack 0/1: cek $V[i,w] \ne V[i-1,w]$ saat traceback. |
| **3** | **Greedy Algorithms** | **Coin Change** (konversi mata uang / koin sen), **Fractional Knapsack** (urutkan $p_i/w_i$ terbesar), **Activity Selection** (urutkan *finish time* terkecil). | Greedy selalu punya sifat *greedy choice* & *optimal substructure*, tetapi tidak selalu optimal untuk 0/1 Knapsack atau koin non-kanonik. |
| **4** | **Backtracking** | Analisis pseudocode `boolean solve(Node n)` (baris per baris / makna instruksi), kapan cocok dipakai, representasi *search tree + DFS*, Graph Coloring (Sudoku: warna = angka). | Basis: *leaf* & *goal* $\to$ `true`, selainnya `false` (backtrack). Rekursif: coba tiap anak `c`, jika `solve(c)` sukses $\to$ `true`. |
| **5** | **Algoritme Graf (MST & Shortest Path)** | **Kruskal** (solusi parsial = *forest*, urut edge menaik, tolak cycle), **Prim** (solusi parsial = *single tree*), hitung bobot MST, identifikasi edge penyebab cycle, jumlah edge MST ($V-1$), jumlah spanning tree $K_n$ ($n^{n-2}$), **Floyd-Warshall (DP)** vs **Dijkstra (Greedy)**. | MST selalu memiliki tepat $|V|-1$ sisi. Rumus Cayley untuk graf lengkap $K_n$: $n^{n-2}$ spanning tree. |
| **6** | **Kompleksitas P, NP, NP-Complete, NP-Hard** | Definisi & hierarki (`P -> NP -> NP-Complete -> NP-Hard`), syarat NP-Complete ($X \in \text{NP}$ dan semua $Y \in \text{NP}$ tereduksi polinomial ke $X$), reduksi HCP $\le_p$ TSP (bobot 1, total $\le n$), ciri algoritme non-deterministik (`Pilih` + verifikasi). | **P**: solve & verify polinomial. **NP**: verify polinomial. **NP-Complete** = $\text{NP} \cap \text{NP-Hard}$. |
