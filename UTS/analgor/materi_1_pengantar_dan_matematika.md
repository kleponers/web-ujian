# Kuliah 1: Pengantar Analisis Algoritme dan Landasan Matematika

- **Dosen Pengampu:** Dr. Eng. Annisa, S.Kom., M.Kom.
- **Acuan Literatur Utama:** *Introduction to Algorithms* (3rd Edition) - Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein (CLRS) - MIT Press.

---

## 1. Definisi & Kriteria Algoritme

- **Definisi Formal:** Prosedur langkah-demi-langkah (*step-by-step procedure*) yang terdefinisi secara pasti untuk menyelesaikan suatu masalah komputasi dalam jumlah waktu yang terhingga (*finite amount of time*).
- **2 Parameter Utama Pemilihan Algoritme:**
  1. **Kebenaran (*Correctness*):** Menghasilkan output yang valid dan sesuai spesifikasi untuk semua input legal, serta selalu berhenti (*halts*).
  2. **Efisiensi (*Efficiency*):** Penggunaan sumber daya komputasi secara optimal, mencakup:
     - *Time complexity* (waktu eksekusi).
     - *Space complexity* (penggunaan memori).

---

## 2. Batasan Sumber Daya Komputasi & Urgensi Efisiensi

- **Prinsip Utama:** *"Komputer mungkin bergerak sangat cepat, tetapi tidak infinitely fast; memori mungkin berharga murah, tetapi memori tidak pernah gratis."*
- **Studi Kasus Kuantitatif: Komputer A vs Komputer B**
  - **Komputer A (High-End Specs):** $10^9$ instruksi/detik, algoritme $2n^2$ (Insertion Sort).
  - **Komputer B (Low-End Specs):** $10^7$ instruksi/detik (100x lebih lambat secara hardware), algoritme $50n \log_2 n$ (Merge Sort).

| Ukuran Masukan ($n$) | Waktu Komputer A ($2n^2$) | Waktu Komputer B ($50n \log_2 n$) | Rasio Kecepatan Komputer B |
| :--- | :--- | :--- | :--- |
| **$n = 1.000.000$ (1 Juta)** | 2.000 detik (~33,3 menit) | 100 detik (~1,67 menit) | **20x lebih cepat** |
| **$n = 10.000.000$ (10 Juta)** | 198.720 detik (~2,3 hari) | 1.200 detik (~20 menit) | **>165,6x lebih cepat** |

- **Kesimpulan Strategis (*So What?*):** Perangkat keras spesifikasi tinggi (*high specs*) tidak akan pernah mampu menolong algoritme yang lambat dan tidak efisien saat memproses volume data besar.

---

## 3. Penilaian Objektif Efisiensi & Prinsip Independensi

- **Kelemahan Pendekatan Naif (*Stopwatch / Timer Coding*):**
  - Bias gaya pemrograman (*particular programming style / implementations*).
  - Bias spesifikasi hardware (*particular computer specs*).
  - Bias variasi data uji (*specific data*).
- **Prinsip Independensi Analisis Algoritme:** Evaluasi harus abstrak dan terbebas dari 3 faktor bias di atas.
- **5 Dimensi Utama Evaluasi Algoritme:**
  1. *Correctness* (Kebenaran output).
  2. *Amount of Work Done* (Jumlah operasi dasar / time complexity sebagai fungsi $n$).
  3. *Amount of Space Used* (Memori tambahan / space complexity).
  4. *Simplicity / Clarity* (Kemudahan dipahami, diverifikasi, dan dipelihara).
  5. *Optimality* (Telah mencapai batas bawah teoretis /*theoretical lower bound*).

---

## 4. Pengukuran Waktu Eksekusi Operasi Dasar

- **Sekuensial:** $\text{Total Cost} = c_1 + c_2$
- **Percabangan (*If-Else*):** $\text{Total Cost} = c_1 + \max(c_2, c_3)$ (*worst-case scenario*).
- **Perulangan Tunggal (`while (i <= n)`):**
  - Kondisi perulangan dievaluasi **$(n + 1)$ kali** (ada $+1$ saat pengujian terakhir bernilai *false*).
  - Badan perulangan dieksekusi **$n$ kali**.
  - Total Cost linier: $An + B \implies O(n)$.
- **Perulangan Bersarang (*Nested Loop*):**
  - Inner condition dievaluasi sebanyak $n(n + 1) = n^2 + n$ kali.
  - Badan perulangan dalam dieksekusi $n^2$ kali.
  - Total Cost kuadratik: $An^2 + Bn + C \implies O(n^2)$.
- **Hukum Utama:** Waktu eksekusi tumbuh seiring bertambahnya ukuran masukan ($n$).

---

## 5. Metodologi Analisis & Pembuktian Kebenaran

- **3 Langkah Analisis Algoritme:**
  1. *Count Significant Operations*.
  2. *Express Efficiency Using Growth of Functions*.
  3. *Prove the Correctness*.
- **3 Teknik Pembuktian Matematis:**
  1. *Counter Example*: Menunjukkan satu contoh kasus yang menggagalkan klaim.
  2. *Contradiction*: Mengasumsikan negasi pernyataan benar hingga menghasilkan kontradiksi.
  3. *Induction*: Basis induksi ($n=1$), hipotesis induksi ($n=k$), langkah induksi ($n=k+1$).
- **Mekanisme Formal Loop Invariant (3 Properti):**
  1. **Inisialisasi (*Initialization*):** Benar sebelum iterasi pertama dimulai.
  2. **Pemeliharaan (*Maintenance*):** Jika benar sebelum suatu iterasi, tetap benar sebelum iterasi berikutnya.
  3. **Terminasi (*Termination*):** Saat loop berhenti, memberikan properti berguna untuk membuktikan kebenaran algoritme.
  - *Contoh Loop Invariant Faktorial:* $F = k!$ dan $i = k + 1$ pada awal iterasi ke-$k$.

---

## 6. Landasan Matematika dan Logika

### A. Interval
- Selang Buka: $(a, b) = \{x \mid a < x < b\}$
- Selang Tutup: $[a, b] = \{x \mid a \le x \le b\}$

### B. Barisan dan Deret
- **Aritmetika:** Suku ke-$k$: $a_k = a_1 + (k-1)d$.
  - Jumlah: $S_n = \frac{n}{2}(a_1 + a_n) = \frac{n}{2}(2a_1 + (n-1)d)$
  - Aplikasi: Analisis nested loop (Selection Sort, Bubble Sort).
- **Geometri:** Suku ke-$k$: $a_k = a_1 \cdot r^{k-1}$.
  - Jumlah ($r \neq 1$): $S_n = a_1 \frac{r^n - 1}{r - 1}$
  - Aplikasi: Divide and conquer, analisis recursion tree.

### C. Notasi Sigma & Closed-Form
- $\sum_{k=1}^n 1 = n$
- $\sum_{k=1}^n k = \frac{n(n+1)}{2}$
- $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$

### D. Logaritma & Fungsi Pembulatan
- Basis umum algoritme: $\log_2 n = \lg n$
- Sifat: $\log_b(xy) = \log_b x + \log_b y$, $\log_b(x/y) = \log_b x - \log_b y$, $\log_b(x^k) = k \log_b x$, $a^{\log_b c} = c^{\log_b a}$, $\log_a x = \frac{\log_b x}{\log_b a}$.
- Floor: $\lfloor x \rfloor$ (bilangan bulat terbesar $\le x$).
- Ceiling: $\lceil x \rceil$ (bilangan bulat terkecil $\ge x$).

### E. Kombinatorika & Faktorial
- $0! = 1$
- Permutasi (urutan diperhatikan): $P(n, r) = \frac{n!}{(n-r)!}$
- Kombinasi (urutan diabaikan): $C(n, r) = \frac{n!}{(n-r)! \, r!}$

### F. Peluang & Expected Value
- $P(E) = \frac{|E|}{|S|}$
- Nilai Harapan (*Average Case*): $E[X] = \sum_{i=1}^k x_i \cdot P(X = x_i)$

### G. Logika Penarikan Kesimpulan
1. **Modus Ponens:** $p \implies q$, $p$, maka $\therefore q$.
2. **Modus Tollens:** $p \implies q$, $\sim q$, maka $\therefore \sim p$.
3. **Silogisme Hipotetis:** $p \implies q$, $q \implies r$, maka $\therefore p \implies r$.
4. **Silogisme Disjungtif:** $p \lor q$, $\sim p$, maka $\therefore q$.
