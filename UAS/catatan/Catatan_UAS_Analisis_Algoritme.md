# Catatan UAS Analisis Algoritme (KOM1303)

> **Mata Kuliah:** Analisis Algoritme (`KOM1303`) — Semester Ganjil 2025/2026  
> **Program Studi:** Ilmu Komputer, Fakultas Matematika dan Ilmu Pengetahuan Alam, IPB University  
> **Cakupan:** Materi Pasca-UTS (Pertemuan 8 – Pertemuan 13) + RPS & Kontrak Penilaian

---

## 1. RPS & Kontrak Penilaian KOM1303

### 1.1 Identitas & Tim Pengajar
- **Capaian Pembelajaran (CPMK):** Mahasiswa dapat merancang suatu algoritme yang efisien serta mampu membuat hasil analisisnya.
- **Pustaka Utama:** Cormen TH, Leiserson CE, Rivest RL, Stein C. 2009. *Introduction to Algorithms* (CLRS), Ed. ke-3. Cambridge (US): MIT Press.
- **Tim Dosen:**
  1. Prof. Dr. Wisnu Ananta Kusuma, MT. (`WAK`) — Koordinator Mata Kuliah
  2. Dr. Annisa, S.Kom., M.Kom (`ANN`)
  3. Endang Purnama Giri, S.Kom., M.Kom (`EPG`)
  4. Dr. Mushthofa, M.Sc. (`MUS`)
- **Jadwal:**
  - K1: Senin, 08.00–09.40 (`ANN`, `WAK`) | P1: Senin, 10.00–11.40 (Asisten)
  - K2: Rabu, 08.00–09.40 (`EPG`, `MUS`) | P2: Rabu, 10.00–11.40 (Asisten)

### 1.2 Peta Topik Pasca-UTS (Materi UAS)
| Pekan RPS | Topik / Bahan Kajian | Slide Terkait | Bobot Sub-CPMK |
| :--- | :--- | :--- | :---: |
| **Pekan 9** | Teknik **Divide and Conquer** (definisi, contoh, langkah, rekurensi) | Pertemuan 8 & Responsi P8 | 5% |
| **Pekan 10** | Teknik **Greedy** (Problem-Based Learning, PIC: EPG) | Pertemuan 10 & PBL 2 | 7,5% |
| **Pekan 11** | Teknik **Pemrograman Dinamis (Dynamic Programming)** | Pertemuan 9 | 7,5% |
| **Pekan 12** | Teknik **Complete Search & Backtracking** (+ Branch & Bound) | Pertemuan 11 | 10% |
| **Pekan 13** | **Algoritme Graf** (MST: Prim & Kruskal, Dijkstra, Floyd–Warshall) | Pertemuan 12 | 5% |
| **Pekan 14** | **Kompleksitas Polinomial, Nonpolinomial, Reducibility, P vs NP, NP-Complete** (+ *Problem Solving Competition*) | Pertemuan 13 | 5% |
| **Pekan 15** | Aplikasi Analisis Algoritme di Industri (Praktisi Mengajar & Presentasi Projek) | — | 10% |

### 1.3 Komponen Penilaian & Huruf Mutu
| Komponen Penilaian | Bobot (%) |
| :--- | :---: |
| Aktivitas Partisipatif | 10% |
| Portofolio / PBL | 40% |
| Tugas Responsi | 10% |
| UTS | 20% |
| UAS | 20% |

| Huruf Mutu | Poin | Rentang Skor |
| :---: | :---: | :---: |
| **A** | 4,0 | 80 – 100 |
| **AB** | 3,5 | 75 – 79 |
| **B** | 3,0 | 70 – 74 |
| **BC** | 2,5 | 65 – 69 |
| **C** | 2,0 | 55 – 64 |
| **D** | 1,5 | 45 – 54 |
| **E** | 1,0 | < 45 |

---

## 2. Pertemuan 8: Divide and Conquer

### 2.1 Paradigma Divide – Conquer – Combine
Berasal dari strategi militer *divide ut imperes* (pecah belah dan kuasai). Obyek yang dibagi adalah masukan (*instance*) berukuran $n$ (larik, matriks, eksponen, papan, himpunan titik). Karena tiap upa-masalah memiliki karakteristik yang sama dengan masalah asal, pendekatannya paling natural ditulis secara **rekursif**.

1. **Divide:** Membagi persoalan berukuran $n$ menjadi beberapa upa-masalah yang serupa namun berukuran lebih kecil (idealnya sama besar, misal $n/2$).
2. **Conquer (Solve):** Menyelesaikan masing-masing upa-masalah secara rekursif. Jika ukuran sudah cukup kecil (*base case*), selesaikan secara langsung/trivial.
3. **Combine:** Menggabungkan solusi dari setiap upa-masalah menjadi solusi persoalan asal.

### 2.2 Analisis Rekurensi & Master Theorem
Bentuk umum relasi rekurensi Divide and Conquer:
$$T(n) = a \, T\!\left(\frac{n}{b}\right) + f(n)$$
dengan $a \ge 1$ (jumlah submasalah), $b > 1$ (faktor pengecilan ukuran), dan $f(n) = \Theta(n^d)$ (biaya *divide* + *combine*).

**Master Theorem (versi umum & bentuk $f(n) = \Theta(n^d)$):**
- **Kasus 1:** Jika $a > b^d$ (atau $f(n) = O(n^{\log_b a - \epsilon})$), maka $T(n) = \Theta\!\left(n^{\log_b a}\right)$.
- **Kasus 2:** Jika $a = b^d$ (atau $f(n) = \Theta(n^{\log_b a})$), maka $T(n) = \Theta\!\left(n^d \log n\right)$.
- **Kasus 3:** Jika $a < b^d$ (atau $f(n) = \Omega(n^{\log_b a + \epsilon})$ dengan syarat regularitas $a f(n/b) \le c f(n)$), maka $T(n) = \Theta\!\left(f(n)\right)$.

### 2.3 Contoh Klasik dari Slide & Responsi

#### A. Mencari Minimum & Maksimum Sekaligus (MinMaks)
- **Brute Force:** Membandingkan satu per satu → $T(n) = (n-1) + (n-1) = 2n - 2 = O(n)$.
- **Divide and Conquer:**
  - *Base case:* $n = 1 \implies \text{min} = \text{maks} = A[1]$ (0 perbandingan); $n = 2 \implies$ 1 perbandingan.
  - *Divide:* Bagi larik menjadi dua bagian berukuran $n/2$.
  - *Conquer:* Panggil `MinMaks` pada kedua bagian.
  - *Combine:* Bandingkan `min1` vs `min2` dan `maks1` vs `maks2` (2 perbandingan).
  - *Rekurensi:* $T(n) = 2T(n/2) + 2$, $T(2) = 1 \implies T(n) = \frac{3}{2}n - 2$.
  - **Kesimpulan:** Sama-sama $O(n)$, tetapi $\frac{3}{2}n - 2 < 2n - 2$ untuk $n \ge 2$ (lebih mangkus 25% perbandingan).

#### B. Merge Sort (*Easy Split, Hard Join*)
- **Divide:** Belah larik di tengah menjadi 2 bagian berukuran $n/2$ → $O(1)$.
- **Conquer:** Urutkan masing-masing bagian secara rekursif → $2T(n/2)$.
- **Combine (Merge):** Gabungkan dua larik terurut menjadi satu larik terurut → $O(n)$.
- **Rekurensi:** $T(n) = 2T(n/2) + cn$. Dengan Master Theorem ($a=2, b=2, d=1 \implies a = b^d$), maka **$T(n) = \Theta(n \log n)$** pada *best*, *average*, dan *worst case*. Ruang tambahan $O(n)$, bersifat **stabil**.

#### C. Quick Sort (*Hard Split, Easy Join*)
- **Divide (Partition):** Pilih elemen pivot $x$, pindai dari kiri cari $A[p] \ge x$ dan dari kanan cari $A[q] \le x$, tukar $A[p] \leftrightarrow A[q]$ hingga bertemu, sehingga elemen di $A_1 \le$ elemen di $A_2$ → $O(n)$.
- **Conquer:** Urutkan $A_1$ dan $A_2$ secara rekursif.
- **Combine:** Tidak perlu kerja penggabungan → $O(1)$.
- **Pemilihan Pivot:** Elemen pertama/terakhir/tengah, acak (*randomized*), atau median (*median-of-three*).
- **Kompleksitas:**
  - *Best Case* (pivot selalu median): $T(n) = 2T(n/2) + cn = O(n \log n)$.
  - *Worst Case* (pivot selalu min/maks, misal larik sudah terurut menaik/menurun): $T(n) = T(n-1) + cn = O(n^2)$.
  - *Average Case* (pivot dipilih acak merata): $T_{\text{avg}}(n) = O(n \log n)$.

#### D. Closest Pair of Points (Responsi P8)
- **Brute Force:** Cek semua $\binom{n}{2} = \frac{n(n-1)}{2}$ pasangan titik → $O(n^2)$.
- **Divide and Conquer:**
  1. Urutkan titik berdasarkan koordinat $x$, bagi dua himpunan $S_1$ dan $S_2$ di garis vertikal $x_{n/2}$.
  2. Hitung rekursif jarak terdekat $d_1$ di $S_1$ dan $d_2$ di $S_2$; ambil $d = \min(d_1, d_2)$.
  3. **Combine (Strip $2d$):** Kumpulkan titik dalam strip $[x_{n/2}-d, \; x_{n/2}+d]$ sebagai $S_{\text{strip}}$, urutkan berdasarkan koordinat $y$. Untuk setiap titik $q_i$, cukup periksa titik $q_j$ berikutnya selama $|q_i.y - q_j.y| \le d$ (maksimal konstan 7 titik karena geometri kotak $d \times 2d$).
  4. **Kompleksitas:** $T(n) = 2T(n/2) + O(n) = O(n \log n)$.

#### E. Tromino / Tiling Papan $2^k \times 2^k$ (Responsi P8)
- Papan $2^k \times 2^k$ dengan 1 petak sudah terisi ubin tunggal; sisanya ($2^{2k}-1$ petak) ditutup dengan ubin berbentuk huruf **L** (3 petak).
- **Ide D&C:** Bagi papan menjadi 4 kuadran berukuran $2^{k-1} \times 2^{k-1}$. Satu kuadran sudah memiliki petak terisi; letakkan 1 ubin L di pusat papan untuk mengisi 1 petak pada masing-masing 3 kuadran lainnya. Kini keempat kuadran identik dengan masalah asal berukuran lebih kecil → selesaikan rekursif.

#### F. Contoh Klasik Tambahan (CLRS)
| Algoritme | Rekurensi | Kompleksitas | Catatan |
| :--- | :--- | :--- | :--- |
| **Binary Search** | $T(n) = T(n/2) + O(1)$ | $O(\log n)$ | Data harus terurut; tidak ada langkah *combine* |
| **Karatsuba Multiplication** | $T(n) = 3T(n/2) + O(n)$ | $O(n^{\log_2 3}) \approx O(n^{1{,}585})$ | Mengurangi 4 perkalian sub-bilangan menjadi 3 |
| **Strassen Matrix Mult.** | $T(n) = 7T(n/2) + O(n^2)$ | $O(n^{\log_2 7}) \approx O(n^{2{,}807})$ | Mengurangi 8 perkalian sub-matriks menjadi 7 (standar $O(n^3)$) |

---

## 3. Pertemuan 9: Dynamic Programming (DP)

### 3.1 Dua Syarat Utama DP
1. **Optimal Substructure:** Solusi optimal dari persoalan besar dibangun dari solusi optimal upa-masalahnya.
2. **Overlapping Subproblems:** Rekursi naif mengunjungi dan menghitung ulang upa-masalah yang sama berkali-kali. **Ide DP:** *Hitung sekali → simpan → gunakan kembali.*

> **Konsep Kunci:** Banyaknya pemanggilan rekursif $\ne$ banyaknya subproblem unik. Kompleksitas DP umumnya = **(Jumlah State Unik) × (Biaya Transisi per State)**.

### 3.2 Memoization (Top-Down) vs Tabulation (Bottom-Up)
| Aspek | Memoization (Top-Down) | Tabulation (Bottom-Up) |
| :--- | :--- | :--- |
| **Arah** | Mulai dari masalah besar → rekursif ke kecil | Mulai dari *base case* → isi tabel hingga target |
| **Implementasi** | Rekursi + *cache* (array / dictionary `memo`) | Iteratif (*loop*) mengisi tabel `dp[...]` |
| **Subproblem dihitung** | Hanya yang benar-benar diperlukan | Semua subproblem dalam urutan topologis |
| **Overhead** | Ada *call stack* rekursi | Tidak ada *call stack*; mudah dioptimasi ruang |

### 3.3 Resep 6 Langkah Merancang DP (dari Slide)
1. **STATE:** Definisikan arti `dp[...]` (informasi minimum yang perlu disimpan).
2. **TRANSITION:** Rumuskan relasi rekurensi dari state sebelumnya.
3. **BASE CASE:** Tentukan nilai untuk kasus terkecil.
4. **ORDER:** Tentukan urutan pengisian agar dependensi sudah terhitung.
5. **COMPLEXITY:** Hitung waktu = (jumlah state × biaya per state) dan ruang.
6. **RECONSTRUCTION:** Lacak kembali keputusan/predecessor jika diminta solusi aktualnya (bukan sekadar nilai optimum).

### 3.4 Contoh Klasik dari Slide

#### A. Fibonacci
$$F(0)=0, \quad F(1)=1, \quad F(n)=F(n-1)+F(n-2) \text{ untuk } n \ge 2$$
| Pendekatan | Waktu | Ruang |
| :--- | :---: | :---: |
| Rekursi naif | Eksponensial $O(2^n)$ | $O(n)$ stack |
| Memoization (Top-Down) | $O(n)$ | $O(n)$ |
| Bottom-Up Tabel | $O(n)$ | $O(n)$ |
| Bottom-Up 2 Variabel (`a, b = b, a + b`) | $O(n)$ | **$O(1)$** |

#### B. Maximum Path Sum pada Grid ($N \times M$)
- Mulai di `(0, 0)`, berakhir di `(N-1, M-1)`, hanya boleh bergerak ke **kanan** atau ke **bawah**. (Jumlah jalur brute force = $\binom{N+M-2}{N-1}$, eksponensial).
- **State:** `dp[i][j]` = jumlah nilai maksimum dari `(0, 0)` ke `(i, j)`.
- **Base case:** `dp[0][0] = A[0][0]`; baris 0 hanya dari kiri; kolom 0 hanya dari atas.
- **Transition:**
  $$dp[i][j] = A[i][j] + \max(dp[i-1][j], \; dp[i][j-1])$$
- **Variasi Kotak Terhalang:** Set `dp[i][j] = -∞` pada kotak yang tidak boleh dilewati.
- **Kompleksitas:** Waktu $O(NM)$, Ruang $O(NM)$ (dapat diperkecil menjadi $O(M)$ dengan menyimpan 1 baris saja).

#### C. Minimum Coin Change
- Diberikan himpunan koin $C = \{c_1, \dots, c_K\}$ (boleh dipakai berulang) dan target $T$.
- **State:** `dp[x]` = jumlah minimum koin untuk membentuk nilai $x$.
- **Base case:** `dp[0] = 0`, nilai tak mungkin = $+\infty$.
- **Transition:**
  $$dp[x] = 1 + \min_{c \in C, \, c \le x} dp[x - c]$$
- **Contoh Slide:** $C = \{1, 3, 4\}, T = 6 \implies dp = [0, 1, 2, 1, 1, 2, 2]$. `dp[6] = 2` (`3 + 3`), sedangkan Greedy menghasilkan `4 + 1 + 1` (3 koin).
- **Kompleksitas:** Waktu $O(T \times K)$, Ruang $O(T)$.

#### D. Matrix Chain Multiplication (MCM)
- Diberikan rantai matriks $A_1, A_2, \dots, A_n$ dengan dimensi $A_i = p_{i-1} \times p_i$. Cari pengurungan penuh agar jumlah perkalian skalar minimum. (Brute force: bilangan Catalan $\Omega(4^n / n^{3/2})$).
- **Contoh Slide:** $A_1 (10\times 100), A_2 (100\times 5), A_3 (5\times 50)$:
  - $((A_1 A_2) A_3) = 10\cdot 100\cdot 5 + 10\cdot 5\cdot 50 = 5.000 + 2.500 = \mathbf{7.500}$.
  - $(A_1 (A_2 A_3)) = 100\cdot 5\cdot 50 + 10\cdot 100\cdot 50 = 25.000 + 50.000 = 75.000$ (beda 10 kali lipat!).
- **State:** `m[i, j]` = biaya minimum mengalikan $A_i \cdots A_j$; `s[i, j]` = indeks pemisah $k$ optimal.
- **Base case:** `m[i, i] = 0`.
- **Transition ($i < j$):**
  $$m[i, j] = \min_{i \le k < j} \left\{ m[i, k] + m[k+1, j] + p_{i-1} p_k p_j \right\}$$
- **Urutan Pengisian:** Berdasarkan panjang rantai $L = 1, 2, \dots, n$ (diagonal demi diagonal).
- **Rekonstruksi:** `PRINT-OPT-PARENS(s, i, j)` secara rekursif membelah di `s[i, j]`.
- **Kompleksitas:** $O(n^2)$ state $\times O(n)$ pilihan $k$ = **Waktu $O(n^3)$**, **Ruang $O(n^2)$** (sama untuk *bottom-up* maupun *memoized* `LOOKUP-CHAIN`).

#### E. Longest Common Subsequence (LCS)
- Diberikan dua barisan $X = \langle x_1, \dots, x_m \rangle$ dan $Y = \langle y_1, \dots, y_n \rangle$. Cari subsekuens terpanjang yang muncul berurutan (tidak harus bersebelahan) di $X$ dan $Y$. (Brute force: $O(n \cdot 2^m)$).
- **State:** `c[i, j]` = panjang LCS dari prefiks $X_i$ dan $Y_j$. Tabel `b[i, j]` menyimpan arah (`↖`, `↑`, `←`).
- **Transition:**
  $$c[i, j] = \begin{cases} 0 & \text{jika } i = 0 \text{ atau } j = 0 \\ c[i-1, j-1] + 1 & \text{jika } x_i = y_j \text{ (arah } \nwarrow\text{)} \\ \max(c[i-1, j], \; c[i, j-1]) & \text{jika } x_i \ne y_j \text{ (arah } \uparrow \text{ atau } \leftarrow\text{)} \end{cases}$$
- **Contoh Slide:** $X = \text{ABCBDAB}$, $Y = \text{BDCABA} \implies$ panjang LCS = 4 (misal `BCBA` atau `BDAB`).
- **Kompleksitas:** `LCS-LENGTH` berjalan dalam **$\Theta(mn)$** waktu & ruang; rekonstruksi `PRINT-LCS` berjalan dalam **$O(m + n)$**.

#### F. Contoh Klasik Lain (Tugas Kelompok & Referensi)
- **0/1 Knapsack (DP):** `dp[i][w] = max(dp[i-1][w], dp[i-1][w - w_i] + v_i)` → Waktu $O(nW)$ (*pseudo-polynomial!*), Ruang $O(nW)$ atau $O(W)$.
- **Edit Distance (Levenshtein):** Operasi *insert*, *delete*, *replace* → $dp[i][j] = 1 + \min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])$ jika $x_i \ne y_j$ → Waktu $O(mn)$.
- **Rod Cutting:** $r[n] = \max_{1 \le i \le n}(p_i + r[n-i])$ → Waktu $O(n^2)$.

---

## 4. Pertemuan 10: Algoritma Greedy

### 4.1 Prinsip & Struktur Umum Greedy
Algoritma Greedy membangun solusi secara bertahap dengan selalu memilih **pilihan lokal terbaik (*selection rule*)** pada setiap langkah tanpa mengubah keputusan yang sudah diambil.

**Dua Sifat Wajib agar Greedy Optimal:**
1. **Greedy-Choice Property:** Terdapat solusi optimal global yang diawali (memuat) pilihan Greedy saat ini.
2. **Optimal Substructure:** Setelah pilihan Greedy diambil, sisa masalah memiliki struktur yang sama dan dapat diselesaikan secara optimal.

> **Peringatan Penting:** *Optimal substructure* saja **tidak cukup** untuk menjamin Greedy benar! Satu **counterexample** sudah cukup menggugurkan klaim optimalitas. Untuk membuktikan Greedy benar, gunakan **Exchange Argument** atau *invariant*.

**Skema Umum:**
```text
solution = []
while candidates remain:
    choice = select_best(candidates)
    if feasible(choice, solution):
        add choice to solution
    remove choice from candidates
return solution
```

### 4.2 Perbandingan Greedy vs Dynamic Programming
| Aspek | Greedy | Dynamic Programming |
| :--- | :--- | :--- |
| **Pengambilan Keputusan** | 1 pilihan lokal terbaik, tidak melihat semua alternatif | Mengevaluasi semua alternatif relevan dari subproblem |
| **Revisi Keputusan** | Tidak pernah dibatalkan | Memilih kombinasi terbaik secara global |
| **Syarat Optimalitas** | *Greedy-choice property* + *Optimal substructure* | *Optimal substructure* + *Overlapping subproblems* |
| **Pembuktian** | Wajib *exchange argument* / *invariant* | Induksi pada relasi rekurensi |
| **Efisiensi Umum** | Lebih cepat ($O(n \log n)$ atau $O(n)$) | Lebih lambat ($O(n^2), O(n^3), O(nW)$) |

### 4.3 Contoh Klasik & Pembuktian dari Slide

#### A. Coin Change (Jebakan Greedy)
- **Aturan Greedy:** Ambil koin terbesar $\le$ sisa nilai.
- **Counterexample:** Koin $\{1, 3, 4\}$, target $6$:
  - Greedy: $4 + 1 + 1 = 6$ (**3 koin**).
  - Optimal (DP): $3 + 3 = 6$ (**2 koin**).
- **Pelajaran:** Sistem koin standar (misal koin kanonik) mendukung Greedy, tetapi sistem koin sembarang belum tentu.

#### B. Activity Selection
- **Masalah:** Pilih sebanyak mungkin kegiatan yang tidak saling tumpang tindih (*non-overlapping*; kegiatan yang selesai di $t$ boleh diikuti kegiatan yang mulai di $t$).
- **Selection Rule yang Benar:** **Earliest Finish Time** (urutkan berdasarkan waktu selesai menaik, lalu pilih secara berurutan yang `start >= last_finish`).
  - *Rule yang SALAH:* Earliest Start Time (gagal jika kegiatan pertama sangat panjang) dan Shortest Duration (gagal jika kegiatan terpendek memotong dua kegiatan lain yang tidak tumpang tindih).
- **Bukti Exchange Argument:** Misal $g$ kegiatan dengan waktu selesai paling awal, dan $O$ solusi optimal dengan kegiatan pertama $o$. Karena $\text{finish}(g) \le \text{finish}(o)$, mengganti $o$ dengan $g$ tetap kompatibel dengan semua kegiatan setelah $o$ dan tidak mengurangi jumlah kegiatan. Ulangi pada masalah sisa.
- **Kompleksitas:** Sorting $O(n \log n)$ + scanning $O(n)$ = **$O(n \log n)$** (atau $O(n)$ jika sudah terurut).

#### C. Fractional Knapsack vs 0/1 Knapsack
- **Contoh Slide (Kapasitas $W = 50\text{ kg}$):**
  - Barang A: berat 10, nilai 60 (rasio **6/kg**)
  - Barang B: berat 20, nilai 100 (rasio **5/kg**)
  - Barang C: berat 30, nilai 120 (rasio **4/kg**)
- **Fractional Knapsack (boleh dipecah):** Ambil berdasarkan **rasio nilai/berat terbesar** → A (10 kg) + B (20 kg) + $\frac{2}{3}$ C (20 kg) = $60 + 100 + 80 = \mathbf{240}$. Optimal berdasarkan *exchange argument* (menukar berat dari rasio rendah ke rasio tinggi selalu menaikkan nilai). Kompleksitas: **$O(n \log n)$**.
- **0/1 Knapsack (harus utuh):** Greedy rasio memilih A + B = **160** (sisa kapasitas 20 kg terbuang), padahal solusi optimal adalah B + C = **220**. → **Greedy gagal pada 0/1 Knapsack**, butuh DP atau Branch & Bound.

#### D. Minimum Refueling Stops (Latihan 1)
- **Masalah:** Mobil bertangki penuh jangkauan $K = 10\text{ km}$, tujuan $D = 25\text{ km}$, SPBU di km $\{6, 9, 14, 19, 22\}$.
- **Selection Rule:** Pilih **SPBU terjauh yang masih dapat dicapai** dari posisi saat ini → berhenti di km 9 dan km 19 (**2 pemberhentian**).
- **Kompleksitas:** $O(n)$ waktu & $O(1)$ ruang jika SPBU sudah terurut; $O(n \log n)$ jika perlu sorting.

#### E. Minimum Cost to Connect Ropes / Huffman Coding (Latihan 2)
- **Masalah:** Biaya menggabungkan dua tali = jumlah panjang keduanya. Diberikan panjang `[4, 3, 2, 6]`.
- **Selection Rule:** Selalu gabungkan **dua tali dengan panjang paling kecil** menggunakan **Min-Heap** (`heapq`).
  - Langkah: `2+3=5` (sisa `4,5,6`) → `4+5=9` (sisa `6,9`) → `6+9=15` → Total = $5 + 9 + 15 = \mathbf{29}$.
- **Kaitan dengan Huffman Coding:** Mekanismenya identik! Huffman menggabungkan dua karakter/pohon dengan **frekuensi terkecil** secara berulang menggunakan Min-Heap untuk menghasilkan *prefix-free binary code* dengan panjang rata-rata minimum.
- **Kompleksitas:** `heapify` $O(n)$ + $(n-1)$ kali pop/push $O(\log n)$ = **$O(n \log n)$**.

### 4.4 Pemetaan Kasus PBL 2 (KKNT IPB)
| Problem PBL 2 | Deskripsi Kasus Desa | Model Algoritma Greedy |
| :--- | :--- | :--- |
| **Problem 01** | Vending machine UMKM — kembalian uang receh minimal | **Coin Change** (dengan catatan batas validitas denominasi) |
| **Problem 02** | Optimalisasi dana pengaspalan jalan penghubung antar desa | **Minimum Spanning Tree** (Prim / Kruskal) |
| **Problem 03** | Ekspedisi komoditi — rute terpendek dari desa produsen ke mitra | **Single-Source Shortest Path** (Dijkstra) |
| **Problem 04** | Penjadwalan Gedung Balai Desa tanpa *overlap*, utilitas maksimal | **Activity Selection** (Earliest Finish Time) |

---

## 5. Pertemuan 11: Complete Search & Backtracking

### 5.1 Empat Jenis Tujuan Pencarian
Ruang kandidat (*state space*) sama, tetapi aksi pada solusi berbeda:
1. **Decision:** Apakah ada solusi? (`True`/`False`, berhenti di solusi pertama).
2. **Counting:** Berapa banyak solusi valid? (`count += 1`, telusuri semua cabang relevan).
3. **Enumeration:** Tampilkan semua solusi valid.
4. **Optimization:** Cari solusi dengan nilai maksimum/minimum (simpan `best`).

### 5.2 Complete Search (Bitmask) & State Space Tree
- **Complete Search:** *Generate → Evaluate → Select*. Contoh pada 0/1 Knapsack ($N$ barang, $W=7$, A(2,6), B(3,10), C(4,12), D(5,13)): representasi subset dengan bitmask `0` sampai $2^N - 1$. Mask `0110` (ambil B dan C) memberi berat 7, nilai 22 (optimal). Kompleksitas: **$O(N \cdot 2^N)$**.
- **State Space Tree:** Pohon keputusan yang merepresentasikan pilihan bertahap (ditelusuri secara **DFS rekursif**, tidak perlu menyimpan seluruh pohon di memori).

### 5.3 Pola Backtracking & Pruning
Pola rekursif inti: **`Choose → Explore → Undo`**:
```python
def search(state):
    if complete(state):
        process_solution(state)
        return
    for choice in available_choices(state):
        if not valid(choice, state):  # PRUNING
            continue
        apply(choice, state)          # CHOOSE
        search(state)                 # EXPLORE
        undo(choice, state)           # UNDO
```
- **Pruning (Pemangkasan):** Menghentikan eksplorasi cabang di *internal node* (solusi parsial) yang dipastikan tidak bisa mengarah ke solusi valid.
- **Syarat Kebenaran (*Soundness of Pruning*):** Pruning **tidak boleh** membuang cabang yang masih mungkin menghasilkan solusi valid/optimal.

### 5.4 Contoh Klasik dari Slide

#### A. Subset Sum
- **Contoh:** $A = [2, 3, 5, 7]$, target $= 10$ (semua bilangan **positif**) → solusi: `{2, 3, 5}` dan `{3, 7}`.
- **Pruning Aman:**
  1. Jika `total > target` → hentikan cabang (*stop*).
  2. (Opsional) Jika `total + jumlah_elemen_sisa < target` → hentikan cabang.
- **Jebakan Ujian:** Jika array mengandung **bilangan negatif**, aturan pruning `total > target` menjadi **TIDAK AMAN (SALAH)** karena elemen negatif berikutnya dapat menurunkan `total` kembali ke `target`.
- **Kompleksitas Worst-Case:** $O(2^N)$.

#### B. N-Queens (Contoh: 4-Queens)
- Tempatkan $N$ ratu pada papan $N \times N$ (1 ratu per baris) tanpa saling menyerang di kolom maupun diagonal.
- **State:** `pos[r] = c` (kolom ratu pada baris $r$).
- **Konflik Diagonal:** Dua ratu $(r_1, c_1)$ dan $(r_2, c_2)$ saling serang jika $|r_1 - r_2| = |c_1 - c_2|$.
- **Optimasi Pengecekan $O(1)$:** Gunakan 3 array boolean:
  - `col[c]` (ukuran $N$)
  - `d1[r - c + n - 1]` untuk diagonal utama `↘` (ukuran $2N - 1$)
  - `d2[r + c]` untuk diagonal samping `↙` (ukuran $2N - 1$)
- **Solusi 4-Queens (2 solusi):** `[2, 4, 1, 3]` dan `[3, 1, 4, 2]` (indeks 1-based). Cabang `[1, 3]` buntu di baris 3 sehingga melakukan *backtrack*.
- **Ruang Pencarian:** Bebas $N^N \to$ unik kolom $N! \to$ jauh lebih kecil dengan pruning diagonal (tetap batas atas $O(N!)$).

#### C. Graph Coloring ($K$-Coloring)
- Warnai $V$ simpul dengan $K$ warna sehingga dua simpul bertetangga memiliki warna berbeda.
- **Pruning:** Tolak warna $c$ untuk simpul $v$ jika ada tetangga $u \in \text{adj}[v]$ dengan `color[u] == c`.
- **Worst-case:** $O(K^V)$. (Catatan: 3-Coloring versi keputusan adalah **NP-Complete**).

#### D. Maze (Labirin) & Sudoku
- **Maze:** Cek apakah sudah keluar (TRUE) atau sudah ditandai `marked` (FALSE); tandai petak saat ini; coba 4 arah `[N, E, S, W]` secara rekursif; jika semua buntu, `unmark` (backtrack) dan return FALSE.
- **Sudoku $9 \times 9$:** Cari sel kosong, coba angka 1–9 yang tidak melanggar constraint baris, kolom, dan blok $3 \times 3$ (*nonet*). Jika buntu, mundur ke sel sebelumnya dan ganti angka berikutnya.

#### E. Branch and Bound pada 0/1 Knapsack (Slide P11 Versi 2)
- Selain pruning fisibilitas (berat melebihi kapasitas $M$), gunakan **Bounding Function $B(X)$** yang memberikan **batas atas (*upper bound*)** profit terbaik yang mungkin dicapai dari turunan node parsial $X = (x_1, \dots, x_l, -, \dots, -)$:
  $$B(X) = \sum_{i=1}^{l} p_i x_i + \text{GreedyRK}(l+1, \; M - \text{Curr\_W})$$
  di mana objek sudah diurutkan berdasarkan rasio $p_i / w_i$ menurun, dan $\text{GreedyRK}$ adalah profit *Fractional/Rational Knapsack* untuk sisa barang dan sisa kapasitas.
- **Aturan Pemangkasan Bound:** Jika $B(X) \le \text{OPT\_P}$ (profit optimal sementara), maka seluruh subtree $X$ dipangkas karena pasti $C(X) \le B(X) \le \text{OPT\_P}$.

---

## 6. Pertemuan 12: Algoritma Graf

### 6.1 Konsep & Representasi Graf
Graf $G = (V, E)$: berarah (*directed*) vs tak berarah (*undirected*), berbobot (*weighted*) vs tak berbobot.
- **DAG:** *Directed Acyclic Graph* (graf berarah tanpa siklus).
- **Tree:** Graf tak berarah yang terhubung dan asiklik ($|E| = |V| - 1$).
- **Forest:** Graf tak berarah asiklik (kumpulan tree / komponen terhubung).
- **Spanning Tree:** Subgraf dari graf tak berarah terhubung $G$ yang memuat semua $|V|$ simpul dengan tepat $|V|-1$ edge tanpa cycle. Sifat: *minimally connected* & *maximally acyclic*. Graf lengkap $K_n$ memiliki $n^{n-2}$ spanning tree (Rumus Cayley).

| Aspek | Adjacency List | Adjacency Matrix |
| :--- | :---: | :---: |
| **Ruang Memori** | $O(V + E)$ (hemat untuk graf jarang/*sparse*) | $O(V^2)$ (cocok untuk graf padat/*dense*) |
| **Cek keberadaan edge $(u, v)$** | $O(\deg(u))$ | $O(1)$ |
| **Iterasi semua tetangga $u$** | $O(\deg(u))$ | $O(V)$ |

- **Review DFS & BFS:** Sama-sama $O(V + E)$ pada adjacency list. **BFS** hanya menemukan *shortest path* jika **semua bobot edge sama (unweighted)**, karena BFS meminimalkan **jumlah edge**, bukan total bobot.

### 6.2 Minimum Spanning Tree (MST) — Paradigma Greedy
**Tujuan:** Menghubungkan semua simpul pada graf tak berarah berbobot terhubung dengan **total bobot edge minimum**.
- **Dasar Kebenaran (*Cut Property*):** Untuk sembarang partisi (*cut*) simpul menjadi dua himpunan, edge berbobot minimum yang melintasi *cut* tersebut pasti aman untuk masuk ke MST.

#### A. Algoritma Prim (Menumbuhkan 1 Pohon)
- Mulai dari satu simpul sembarang $s$.
- Setiap langkah: pilih edge termurah yang menghubungkan simpul di dalam pohon (`visited`) ke simpul di luar pohon.
- **Kompleksitas:**
  - Adjacency List + Binary Min-Heap: **$O((V + E) \log V)$** (atau $O(E \log V)$ pada graf terhubung).
  - Adjacency Matrix (tanpa heap): **$O(V^2)$**.

#### B. Algoritma Kruskal (Forest → 1 Pohon + Union-Find / DSU)
- Urutkan seluruh edge $E$ berdasarkan bobot menaik.
- Iterasi edge $(u, v, w)$: jika `find(u) != find(v)` (tidak membentuk cycle), tambahkan ke MST dan lakukan `union(u, v)`. Berhenti setelah $|V|-1$ edge terpilih.
- **Struktur Data:** *Disjoint Set Union* (DSU / Union-Find) dengan *path compression* & *union by rank* (operasi hampir $O(1)$ teramortisasi).
- **Kompleksitas:** Didominasi sorting edge → **$O(E \log E)$** (ekuivalen dengan $O(E \log V)$ karena $E \le V^2$).

> **Jebakan Klasik:** **MST $\ne$ Shortest-Path Tree (SPT)!**  
> Contoh dari slide: segitiga $A-B(2), B-C(2), A-C(3)$ → MST memilih $AB + BC$ (total 4), sedangkan jalur terpendek $A \to C$ adalah edge langsung $AC$ (bobot 3).

### 6.3 Single-Source Shortest Path (SSSP)

#### A. Algoritma Dijkstra (Paradigma Greedy)
- **Syarat Ketat:** Semua bobot edge harus **nonnegatif ($w \ge 0$)**.
- **Konsep Kunci (*Relaxation*):**
  $$\text{dist}[v] \leftarrow \min(\text{dist}[v], \; \text{dist}[u] + w(u, v))$$
- **Cara Kerja:** Inisialisasi `dist[s] = 0`, lainnya $\infty$. Gunakan Min-Heap (*priority queue*). Setiap simpul $u$ dengan jarak sementara terkecil yang di-pop dari heap difinalisasi, lalu lakukan *relaxation* ke semua tetangganya.
- **Kompleksitas:**
  - Adjacency List + Binary Min-Heap: **$O((V + E) \log V)$**.
  - Adjacency Matrix: **$O(V^2)$**.
- **Batasan:** **Gagal** jika ada bobot edge negatif, karena asumsi greedy bahwa jarak simpul yang sudah difinalisasi tidak bisa mengecil lagi menjadi tidak berlaku.

#### B. Algoritma Bellman–Ford (Pelengkap untuk Bobot Negatif)
- Melakukan *relaxation* terhadap seluruh $|E|$ edge sebanyak $|V| - 1$ kali.
- **Kelebihan:** Mendukung **bobot edge negatif** dan dapat **mendeteksi negative-weight cycle** (jika pada iterasi ke-$|V|$ masih ada edge yang bisa di-relax).
- **Kompleksitas:** Waktu **$O(VE)$**, Ruang $O(V)$.

### 6.4 All-Pairs Shortest Path (APSP): Floyd–Warshall (Paradigma DP)
- **Tujuan:** Mencari jarak terpendek `dist[i][j]` untuk **semua pasangan simpul** $(i, j) \in V \times V$.
- **State:** $D^k[i, j]$ = jarak terpendek dari $i$ ke $j$ yang hanya boleh menggunakan simpul perantara dari $\{1, 2, \dots, k\}$.
- **Base Case ($D^0$):** $0$ pada diagonal ($i=j$), bobot edge langsung $w(i, j)$ jika ada edge, dan $\infty$ jika tidak ada edge.
- **Transition:**
  $$D^k[i, j] = \min\Big(D^{k-1}[i, j], \; D^{k-1}[i, k] + D^{k-1}[k, j]\Big)$$
- **Implementasi In-Place (Urutan Loop WAJIB `k` di paling luar!):**
  ```python
  for k in range(n):
      for i in range(n):
          for j in range(n):
              dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
  ```
- **Kompleksitas:** Waktu **$O(V^3)$**, Ruang **$O(V^2)$**.
- **Catatan Bobot Negatif:** **Boleh** ada edge berbobot negatif, asalkan **tidak ada negative cycle** (jika setelah selesai ada `dist[i][i] < 0`, berarti terdapat *negative cycle*).

---

## 7. Pertemuan 13: Kompleksitas & P vs NP

### 7.1 Tractable vs Intractable
- **Efficient / Tractable (Easy):** Masalah yang memiliki algoritme berwaktu **polinomial**, yaitu $O(n^c)$ untuk suatu konstanta $c$ (misal $O(1), O(\log n), O(n), O(n \log n), O(n^2), O(n^3)$).
- **Inefficient / Intractable (Hard):** Masalah yang hanya diketahui memiliki algoritme **superpolinomial / eksponensial** (misal $O(n^{\log n}), O(2^n), O(n!), O(n^n)$).
- **Contoh Kontras (Slide):** *Shortest Path* antara A dan B adalah *easy* (kelas **P**), sedangkan *Longest Simple Path* antara A dan B adalah *hard* (**NP-Complete**).

### 7.2 Decision Problem vs Optimization Problem
- Teori kompleksitas P/NP secara formal didefinisikan pada **Decision Problem** (jawaban **Ya / Tidak**).
- Masalah optimasi (misal: "Cari rute TSP terpendek") dapat diubah menjadi *decision problem* dengan menambahkan parameter batas $k$ (misal: "Apakah ada rute TSP dengan total jarak $\le k$?").

### 7.3 Reduksi Polinomial ($A \le_P B$)
- Masalah $A$ dapat **direduksi secara polinomial** ke masalah $B$ (ditulis $A \le_P B$) jika setiap *instance* $A$ dapat diubah menjadi *instance* $B$ dalam waktu polinomial sehingga solusi $B$ langsung menyelesaikan $A$.
- **Makna Intuitif:**
  - "$A$ tidak lebih sulit daripada $B$" / "$B$ **setidaknya sama sulitnya** dengan $A$".
  - Jika $B \in P$ dan $A \le_P B$, maka $A \in P$.
  - Kontraposisi: Jika $A$ sulit (NP-Hard) dan $A \le_P B$, maka $B$ juga sulit (NP-Hard).
- **Contoh Slide:**
  - Mencari nilai minimum array ($A$) $\le_P$ Mengurutkan array ($B$): urutkan array lalu ambil elemen pertama.
  - `COMPOSITE(x)` $\le_P$ `PRIME(x)` (sama-sama kompleksitas setara).

### 7.4 Kelas Kompleksitas: P, NP, NP-Complete, NP-Hard
- **Model Mesin Turing:** Deterministik (satu langkah berikutnya pasti) vs Non-deterministik (banyak cabang kemungkinan secara paralel; waktu diukur dari **tinggi pohon komputasi**, mengembalikan YES jika minimal ada 1 daun YES).
- **Kelas P:** Himpunan *decision problem* yang dapat **diselesaikan** dalam waktu polinomial oleh mesin Turing deterministik.
- **Kelas NP (*Nondeterministic Polynomial*):** Himpunan *decision problem* di mana jika diberikan sebuah kandidat solusi (*certificate*), **verifikasi/pengecekan** kebenarannya dapat dilakukan dalam waktu **polinomial** (ekuivalen: dapat diselesaikan dalam waktu polinomial oleh mesin Turing non-deterministik). Jelas berlaku $P \subseteq NP$.
- **Kelas NP-Hard:** Masalah $H$ di mana **setiap** masalah $Y \in NP$ dapat direduksi secara polinomial ke $H$ ($Y \le_P H$). Masalah NP-Hard **tidak harus** berada di dalam NP (bahkan bisa *undecidable* atau berupa masalah optimasi).
- **Kelas NP-Complete (NPC):** Masalah tersulit di dalam NP. Masalah $C$ adalah NP-Complete jika memenuhi **2 syarat**:
  1. $C \in NP$ (solusi bisa diverifikasi dalam waktu polinomial), **DAN**
  2. $C \in \text{NP-Hard}$ (setiap masalah di NP dapat direduksi polinomial ke $C$).

| Kelas | Verifiable in P Time? | Solvable in P Time? | Contoh Utama |
| :--- | :---: | :---: | :--- |
| **P** | Ya | Ya | Sorting, Binary Search, MST, Dijkstra, Shortest Path |
| **NP** | Ya | Belum diketahui | Semua masalah di P + Faktorisasi Prima, Graph Isomorphism, semua NPC |
| **NP-Complete** | Ya | Belum diketahui | SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, 3-Coloring, Subset Sum, TSP (decision) |
| **NP-Hard** | Tidak harus (bisa Tidak) | Belum diketahui (atau Tidak) | TSP (optimization), 0/1 Knapsack (optimization), Halting Problem |

### 7.5 Masalah P vs NP & Pembuktian NP-Complete
- **Pertanyaan Millenium Prize (\$1.000.000, Clay Mathematics Institute):** Apakah $P = NP$?
  - Jika $P = NP$, maka $P = NP = \text{NP-Complete}$ (semua masalah yang mudah dicek juga mudah diselesaikan).
  - Jika $P \ne NP$, maka $\text{NP-Complete} \subset NP \setminus P$ (himpunan tak kosong yang terpisah dari P).
- **Teorema Cook–Levin (1971):** Masalah pertama yang dibuktikan sebagai NP-Complete adalah **Boolean Satisfiability (SAT)** (apakah ada *assignment* True/False untuk variabel $x_1, \dots, x_n$ agar formula Boolean bernilai True).
- **Cara Membuktikan Masalah $X$ adalah NP-Complete:**
  1. Buktikan $X \in NP$ (tunjukkan *certificate* dan verifikator polinomialnya).
  2. Pilih masalah $Y$ yang **sudah diketahui NP-Complete** (misal SAT / 3-SAT), lalu buktikan reduksi polinomial **$Y \le_P X$** (AWAS: arah reduksi dari masalah lama yang sudah NPC ke masalah baru $X$, **bukan sebaliknya!**).
- **Implikasi Praktis:** Jika masalah terbukti NP-Complete, kecil harapan menemukan algoritme eksak polinomial → gunakan **algoritme aproksimasi**, heuristik, atau *backtracking / branch & bound* untuk ukuran input kecil.

### 7.6 Daftar Masalah Klasik NP-Complete (dari Slide)
- **SAT & 3-SAT:** Pemenuhan formula logika proposisi (3-SAT: tiap klausa tepat 3 literal).
- **Clique:** Apakah graf $G$ memiliki subgraf lengkap (*clique*) berukuran $\ge k$?
- **Vertex Cover:** Apakah ada himpunan $\le k$ simpul yang menyentuh seluruh edge di $G$?
- **Hamiltonian Cycle / Path:** Apakah ada siklus/jalur yang mengunjungi setiap simpul tepat satu kali?
- **Traveling Salesman Problem (TSP):** Versi *decision* ($\le k$) = NP-Complete; versi *optimization* (rute terpendek) = NP-Hard.
- **Subset Sum & Partitioning Problem:** Mencari subset dengan jumlah tepat target / membagi dua himpunan berjumlah sama.
- **3-Coloring:** Mewarnai simpul graf dengan 3 warna tanpa konflik tetangga.

---

## 8. Rangkuman Perbandingan Kompleksitas & Jebakan Ujian

### 8.1 Tabel Komparasi Kompleksitas Algoritme Pasca-UTS
| Algoritme | Paradigma | Waktu (Worst) | Waktu (Best / Avg) | Ruang | Syarat / Catatan Kunci |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **MinMaks D&C** | D&C | $\frac{3}{2}n - 2 = O(n)$ | $O(n)$ | $O(\log n)$ | Lebih hemat dari brute force ($2n-2$) |
| **Merge Sort** | D&C | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | *Easy split, hard join*; stabil |
| **Quick Sort** | D&C | $O(n^2)$ | $O(n \log n)$ | $O(\log n)$ | *Hard split, easy join*; worst jika terurut |
| **Closest Pair** | D&C | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Strip selebar $2d$ |
| **Fibonacci (DP 2 var)** | DP | $O(n)$ | $O(n)$ | $O(1)$ | Rekursi naif $O(2^n)$ |
| **Grid Max Path** | DP | $O(NM)$ | $O(NM)$ | $O(NM) \to O(M)$ | Kotak terhalang = $-\infty$ |
| **Coin Change (DP)** | DP | $O(T \cdot K)$ | $O(T \cdot K)$ | $O(T)$ | Selalu optimal untuk semua denominasi |
| **Matrix Chain Mult.** | DP | $O(n^3)$ | $O(n^3)$ | $O(n^2)$ | Isi berdasarkan panjang interval |
| **LCS** | DP | $O(mn)$ | $O(mn)$ | $O(mn)$ | Rekonstruksi $O(m+n)$ |
| **0/1 Knapsack (DP)** | DP | $O(nW)$ | $O(nW)$ | $O(nW) \to O(W)$ | *Pseudo-polynomial* (eksponensial thd bit $W$) |
| **Activity Selection** | Greedy | $O(n \log n)$ | $O(n)$ (terurut) | $O(1)$ | Sort *earliest finish time* |
| **Fractional Knapsack** | Greedy | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | Sort rasio $v_i / w_i$ menurun |
| **Connect Ropes / Huffman** | Greedy | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Min-Heap (`heapq`) |
| **0/1 Knapsack (Bitmask)** | Complete Search | $O(N \cdot 2^N)$ | $O(N \cdot 2^N)$ | $O(1)$ | Enumerasi semua $2^N$ subset |
| **N-Queens** | Backtracking | $O(N!)$ | Jauh lebih kecil | $O(N)$ | Cek kolom & 2 diagonal dalam $O(1)$ |
| **Graph Coloring** | Backtracking | $O(K^V)$ | Bergantung graf | $O(V)$ | 3-Coloring = NP-Complete |
| **Prim** | Greedy (Graf) | $O((V+E)\log V)$ | $O(V^2)$ (matrix) | $O(V+E)$ | MST, 1 pohon tumbuh, graf tak berarah |
| **Kruskal** | Greedy (Graf) | $O(E \log E)$ | $O(E \log E)$ | $O(V+E)$ | MST, *forest* + DSU (`find`/`union`) |
| **Dijkstra** | Greedy (Graf) | $O((V+E)\log V)$ | $O(V^2)$ (matrix) | $O(V+E)$ | SSSP, **wajib bobot $\ge 0$** |
| **Bellman–Ford** | DP (Graf) | $O(VE)$ | $O(VE)$ | $O(V)$ | SSSP, boleh bobot negatif + cek *neg. cycle* |
| **Floyd–Warshall** | DP (Graf) | $O(V^3)$ | $O(V^3)$ | $O(V^2)$ | APSP, loop `k` terluar, boleh bobot negatif tanpa *neg. cycle* |

### 8.2 Jebakan Ujian yang Sering Keluar
1. **Arah Reduksi NP-Complete:** Untuk membuktikan masalah baru $X$ adalah NP-Complete, reduksikan masalah yang **sudah diketahui NP-Complete** ($Y$) ke $X$ ($Y \le_P X$), **BUKAN** $X \le_P Y$! Mereduksi $X$ ke SAT hanya membuktikan $X$ tidak lebih sulit dari SAT (bahkan masalah di P pun bisa direduksi ke SAT).
2. **NP $\ne$ "Non-Polynomial":** NP adalah singkatan dari **Nondeterministic Polynomial**, bukan *Non-Polynomial*. Ingat bahwa $P \subseteq NP$, sehingga masalah polinomial seperti *sorting* juga termasuk anggota NP.
3. **Greedy pada 0/1 Knapsack & Coin Change:** Jangan terkecoh! Rasio nilai/berat terbesar **hanya optimal untuk Fractional Knapsack**, gagal pada 0/1 Knapsack. Koin terbesar **gagal** pada denominasi sembarang (hafal counterexample `{1, 3, 4}`, target `6`).
4. **Pruning Subset Sum dengan Bilangan Negatif:** Pruning `current_sum > target` **hanya valid jika semua elemen positif**.
5. **BFS vs Dijkstra vs Prim vs Floyd–Warshall:**
   - BFS hanya shortest path untuk graf **unweighted**.
   - Dijkstra **gagal** jika ada bobot negatif.
   - **MST $\ne$ Shortest-Path Tree**.
   - Pada Floyd–Warshall, indeks simpul perantara **`k` wajib menjadi loop terluar** (`for k: for i: for j:`), jika ditukar ke dalam hasilnya salah.
6. **Kompleksitas 0/1 Knapsack DP ($O(nW)$):** Meskipun tampak polinomial dalam $n$ dan $W$, $O(nW)$ adalah **pseudo-polynomial** karena ukuran input $W$ dalam bit adalah $\log_2 W$, sehingga $W = 2^{\log_2 W}$ bersifat eksponensial terhadap panjang input biner. Itulah sebabnya 0/1 Knapsack tetap NP-Hard!
7. **Master Theorem & Kasus Khusus:** Pastikan $a, b$ konstan dan cek syarat regularitas untuk Kasus 3; untuk $T(n) = T(n-1) + O(n)$ (Quick Sort worst case), Master Theorem **tidak berlaku** — gunakan metode substitusi/deret aritmetika $\implies O(n^2)$.
8. **N-Queens Bukan NP-Complete Standar:** Seperti ditekankan di slide Pertemuan 11, N-Queens dipakai untuk visualisasi backtracking, bukan sebagai contoh masalah NP-Complete (solusi eksak N-Queens untuk $N \ge 4$ bahkan bisa dikonstruksi langsung dalam waktu polinomial).
