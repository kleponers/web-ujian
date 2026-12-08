# Cheat Sheet UTS Analisis Algoritme

Rangkuman materi komprehensif Mata Kuliah Analisis Algoritme (Materi 1 sampai 7). Setiap bab dilengkapi tabel perbandingan, formula kunci, dan **Daftar Jebakan Soal Tipikal UTS**.

---

## MATERI 1: Pengantar Analisis Algoritme & Landasan Matematika

### 1. Definisi & Kriteria Utama
- **Definisi:** Prosedur langkah-demi-langkah (*step-by-step*) yang terdefinisi secara pasti untuk menyelesaikan persoalan dalam **waktu terhingga (*finite amount of time*)**.
- **Acuan Literatur:** *Introduction to Algorithms* Edisi Ketiga (MIT Press) oleh Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein (**CLRS**).
- **2 Parameter Evaluasi:**
  1. **Kebenaran (*Correctness*):** Output valid untuk setiap input legal, dan selalu berhenti.
  2. **Efisiensi (*Efficiency*):** Waktu (*Time Complexity*) dan Memori (*Space Complexity*).

### 2. Studi Kasus Komputer A vs B ($n = 10^7$)
- **Komputer A (High-Specs):** $10^9$ instruksi/detik, algoritme $2n^2$ (Insertion Sort) $\implies$ butuh waktu **~2,3 hari (198.720 detik)**.
- **Komputer B (Low-Specs):** $10^7$ instruksi/detik (100x lebih lambat), algoritme $50n \log_2 n$ (Merge Sort) $\implies$ butuh waktu **~20 menit (1.200 detik)**.
- **Kesimpulan (*So What?*):** Hardware berspesifikasi tinggi tidak akan mampu menolong algoritme yang berorde lambat pada data masukan besar.

### 3. Lima Dimensi Evaluasi Algoritme
1. **Correctness:** Menghasilkan keluaran benar sesuai spesifikasi.
2. **Time Complexity (Amount of Work Done):** Jumlah operasi mendasar sebagai fungsi $n$.
3. **Space Complexity (Amount of Space Used):** Memori tambahan selama eksekusi.
4. **Simplicity / Clarity:** Kemudahan pemahaman dan pemeliharaan kode.
5. **Optimality:** Membuktikan algoritme telah mencapai batas bawah teoretis (*theoretical lower bound*).

### 4. Rumus-Rumus Matematika Kunci
- **Deret Aritmetika:** $\sum_{k=1}^n k = \frac{n(n+1)}{2}$
- **Deret Kuadrat:** $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$
- **Deret Geometri:** $S_n = a \frac{r^n - 1}{r - 1}$ ($r \neq 1$)
- **Faktorial:** $0! = 1$, $n! = n \times (n-1)!$
- **Permutasi (Urutan penting):** $P(n, r) = \frac{n!}{(n-r)!}$
- **Kombinasi (Urutan diabaikan):** $C(n, r) = \frac{n!}{(n-r)! \, r!}$
- **Nilai Harapan (*Average Case*):** $E[X] = \sum x_i P(X = x_i)$

> ⚠️ **Jebakan Soal Materi 1:**
> - Pemeriksaan kondisi `while (i <= n)` berjalan sebanyak **$(n + 1)$ kali**, bukan $n$ kali (ada $+1$ saat evaluasi terakhir bernilai `false`).
> - Pendekatan naif (*stopwatch*) keliru karena bias terhadap: gaya coding, spek hardware, dan variasi data uji.

---

## MATERI 2: Kebenaran Komputasi hingga Notasi Asimtotik

### 1. Loop Invariant (Framework CLRS) - 3 Fase
1. **Initialization:** Predikat bernilai benar sebelum iterasi pertama perulangan dimulai.
2. **Maintenance:** Jika benar sebelum suatu iterasi ke-$m$, predikat tetap benar sebelum iterasi ke-$(m+1)$.
3. **Termination:** Saat perulangan berhenti, invariant membuktikan kebenaran algoritme.

| Algoritme | Kondisi Loop Invariant (Iterasi ke-$k$) | Kondisi Terminasi | Hasil Akhir |
| :--- | :--- | :--- | :--- |
| **Penjumlahan Berulang** (`s += n; i++;`) | $s = k \cdot n$ dan $i = k$ | $i = n$ ($k = n$) | $s = n \cdot n = n^2$ |
| **Faktorial Iteratif** (`p *= i; i++;`) | $p = k!$ dan $i = k + 1$ | $i = n + 1$ ($k = n$) | $p = n!$ |

### 2. Operasi Dasar Masalah Komputasi
- **Pencarian Key List:** Perbandingan elemen.
- **Perkalian Matriks ($n \times n$):** Perkalian dua bilangan ($n^3$ kali).
- **Cek Bilangan Prima $N$:** Pembagian / operasi modulo.
- **Penelusuran Graf:** Kunjungan simpul (*vertex*) / penelusuran sisi (*edge*).

### 3. Rata-1 (For-Next) vs Rata-2 (While-Do)
- **Unweighted (Cost 1):** Rata-1 ($2n + 2$) vs Rata-2 ($3n + 4$) $\implies$ Rata-1 lebih hemat $(n + 2)$ operasi.
- **Weighted (Assign/Boolean 0.5, Aritmatika 1, Loop For 2):** Rata-1 ($3.5n + 2$) vs Rata-2 ($3.5n + 3.5$) $\implies$ Rata-1 lebih hemat 1.5 satuan waktu.
- **Alasan:** Loop For mengelola counter secara implisit, sedangkan While memerlukan instruksi inkremen manual ($i \leftarrow i + 1$) dan pengujian boolean terpisah tiap iterasi.

> ⚠️ **Jebakan Soal Materi 2:**
> - Penggandaan skala input ($n = 8 \to 16$): Jika $T(8) = 1$ detik, maka $O(n^2)$ menjadi $4$ detik, dan $O(2^n)$ menjadi $2^{16-8} = 2^8 = 256$ detik!

---

## MATERI 3: Efisiensi Asimtotik, Laju Pertumbuhan, & Bukti Formal Big-O, Ω, Θ

### 1. Titik Ambang Batas Efisiensi ($n_0$)
- Misal $f_a(n) = 30n + 408$ (linier) dan $f_b(n) = n^2 + 8$ (kuadratik):
  $$n^2 + 8 = 30n + 408 \implies n^2 - 30n - 400 = 0 \implies (n + 10)(n - 40) = 0 \implies n_0 = 40$$
- **$n < 40$:** Algoritme kuadratik lebih cepat karena konstanta 408 pada linier mendominasi.
- **$n > 40$:** Algoritme linier jauh lebih efisien karena pertumbuhan $n^2$ membengkak masif.

### 2. Hirarki Pertumbuhan Fungsi
$$\log n \prec n \prec n \log n \prec n^2 \prec n^3 \prec 2^n$$

### 3. Definisi Formal Notasi Asimtotik
- **Big-O (Batas Atas):** $0 \le f(n) \le c \cdot g(n)$ untuk semua $n \ge n_0$.
- **Big-Omega (Batas Bawah):** $0 \le c \cdot g(n) \le f(n)$ untuk semua $n \ge n_0$.
- **Big-Theta (Batas Ketat):** $0 \le c_1 g(n) \le f(n) \le c_2 g(n)$ untuk semua $n \ge n_0$.
  - Teorema: $f(n) = \Theta(g(n)) \iff f(n) = O(g(n))$ dan $f(n) = \Omega(g(n))$.

### 4. Pasangan Konstanta Pembuktian Formal
- $30n + 8 = O(n)$ dengan **$c = 31, n_0 = 8$**.
- $n^2 + 1 = O(n^2)$ dengan **$c = 2, n_0 = 1$**.
- $2n^2 + 6n + 1 = O(n^2)$ dengan **$c = 9, n_0 = 1$**.
- $n^3 + 20n = \Omega(n^2)$ dengan **$c = 1, n_0 = 1$**.

> ⚠️ **Jebakan Soal Materi 3:**
> - Hukum penjumlahan: $O(f + g) = \max\{O(f), O(g)\}$.
> - Analisis `method3`: Loop luar $O(n)$ memanggil method $O(n)$ dan $O(n^2)$ sekuensial $\implies O(n) \times \max(O(n), O(n^2)) = O(n^3)$.

---

## MATERI 4: Analisis Kompleksitas Algoritma Iteratif & Kompendium Loop

### 1. Pola Modifikasi Counter Loop
- **Geometris (`i *= c` atau `i /= c`):** $\mathbf{O(\log_c n)}$.
- **Eksponensial (`i = pow(i, c)`):** $\mathbf{O(\log \log n)}$.
- **Batas Kuadrat (`i * i <= n` atau `i <= sqrt(n)`):** $\mathbf{O(\sqrt{n})}$.

### 2. Kompendium Snippet Kode Terpopuler
| Pola Snippet Kode | Kompleksitas | Penjelasan Matematis |
| :--- | :---: | :--- |
| `i:=1; while i<n do i:=i*2;` | $O(\log n)$ | Deret geometri $2^k < n \implies k = \log_2 n$. |
| `while(s <= n) { i++; s += i; }` | $O(\sqrt{n})$ | Akumulasi $s = \frac{i(i+1)}{2} \approx \frac{i^2}{2} \le n \implies i = O(\sqrt{n})$. |
| `for(i=1..n) for(j=1..n step i)` | $O(n \log n)$ | Deret Harmonis $\sum \frac{n}{i} = n \cdot H_n = O(n \log n)$. |
| `for(j=0..n-1) for(i=0..j)` | $O(n^2)$ | Dependent loop $\sum (j+1) = \frac{n(n+1)}{2} = O(n^2)$. |
| `for(i=1..n) for(j=1..i*i) for(m=1..n/2)` | $O(n^4)$ | $\frac{n}{2} \sum i^2 = \frac{n}{2} \cdot \frac{n(n+1)(2n+1)}{6} = O(n^4)$. |
| `for(i=n/2..n) for(j=1..n/2) for(m=1..n; m*=2)`| $O(n^2 \log n)$ | $(n/2) \cdot (n/2) \cdot \log_2 n = O(n^2 \log n)$. |

### 3. Studi Kasus Divisor Counting ($n \le 10^{12}$)
- **Naif $O(n)$:** $\frac{10^{12}}{10^8} = 10.000$ detik (~2,77 jam) $\implies$ **TLE (Gagal)**.
- **Optimal $O(\sqrt{n})$:** $\frac{\sqrt{10^{12}}}{10^8} = \frac{10^6}{10^8} = 0,01$ detik $\implies$ **Lolos**.

> ⚠️ **Jebakan Soal Materi 4:**
> - Waspadai **side-effects**: inner loop memodifikasi variabel outer loop (`i *= 2` atau `i += 2`) akan memotong jumlah iterasi outer loop pada runtime riil!

---

## MATERI 5: Analisis Algoritme Rekursif & Relasi Rekurensi

### 1. Komponen & Keterbatasan Rekursi
- Wajib memiliki **Base Step** (terminasi) dan **Recursive Step** (pemanggilan dengan parameter tereduksi).
- **Fungsi Ackermann ($A(4,2)$):** Bernilai raksasa puluhan ribu digit, membuktikan ada fungsi rekursif yang tidak dapat diubah menjadi perulangan iteratif biasa tanpa stack manual.
- **Pentingnya `return`:** Fungsi rekursif non-void wajib menyertakan `return` agar nilai dari deepest call stack diteruskan kembali ke pemanggil utama.

### 2. Formulasi Relasi Rekurensi Standar
- **Binary Search:** $T(n) = T(n/2) + 1 \implies \mathbf{O(\log n)}$ ($a=1, b=2, f(n)=1$).
- **Merge Sort:** $T(n) = 2T(n/2) + n \implies \mathbf{\Theta(n \log n)}$ ($a=2, b=2, f(n)=n$).

### 3. Pohon Rekursif Tak Simetris: $T(n) = T(n/4) + T(n/2) + cn^2$
- Level 0: $cn^2$
- Level 1: $c(n/4)^2 + c(n/2)^2 = \frac{5}{16} cn^2$
- Rasio deret $r = 5/16$. Jumlah deret tak hingga:
  $$S_\infty = \frac{cn^2}{1 - 5/16} = \frac{16}{11} cn^2 \implies \mathbf{O(n^2)}$$
  *(Ditulis $O(n^2)$, bukan $\Theta$, karena cabang $n/4$ berhenti lebih cepat dari cabang $n/2$).*

### 4. Teorema Master: $T(n) = a T(n/b) + f(n)$
Bandingkan $f(n)$ dengan $n^{\log_b a}$:
- **Kasus 1:** $f(n) = O(n^{\log_b a - \epsilon}) \implies \mathbf{\Theta(n^{\log_b a})}$. (Contoh: $16T(n/4) + n \implies \Theta(n^2)$).
- **Kasus 2:** $f(n) = \Theta(n^{\log_b a}) \implies \mathbf{\Theta(n^{\log_b a} \log n)}$. (Contoh: $4T(n/2) + n^2 \implies \Theta(n^2 \log n)$).
- **Kasus 3:** $f(n) = \Omega(n^{\log_b a + \epsilon}) \implies \mathbf{\Theta(f(n))}$. (Contoh: $3T(n/2) + n^2 \implies \Theta(n^2)$ dan $T(n/2) + 2^n \implies \Theta(2^n)$).

> ⚠️ **Jebakan Soal Materi 5:**
> - $T(n) = 2^n T(n/2) + n^n$ **TIDAK BISA** menggunakan Master Theorem karena koefisien $a=2^n$ **bukan konstanta tetap**.

---

## MATERI 6: Algoritme Pencarian (Searching) 1D & Matriks 2D

### 1. Komparasi Linear vs Binary vs Interpolation vs Exponential
| Algoritme | Prasyarat Data | Best | Average | Worst | Skenario Terbaik |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Linear Search** | Tidak ada (acak/kecil) | $O(1)$ | $O(n)$ | $O(n)$ | Pencarian tunggal tanpa pre-sorting |
| **Binary Search** | Array 1D terurut | $O(1)$ | $O(\log n)$ | $O(\log n)$ | Data besar terurut umum |
| **Interpolation Search** | Array terurut & distribusi seragam | $O(1)$ | $\mathbf{O(\log \log n)}$ | $\mathbf{O(n)}$ | Data numerik sebar merata |
| **Exponential Search** | Terurut (unbounded array) | $O(1)$ | $O(\log n)$ | $O(\log n)$ | Unbounded, target dekat di awal |

- **Rumus Posisi Interpolation Search:**
  $$\text{pos} = L + \left\lfloor \frac{(x - A[L]) \times (R - L)}{A[R] - A[L]} \right\rfloor$$

### 2. Pencarian Matriks 2D ($m \times n$)
- **Kondisi 1 (Acak):** Scan seluruh matriks $\implies \mathbf{O(m \times n)}$.
- **Kondisi 2 (Terurut per baris saja):** Binary search di setiap baris $\implies \mathbf{O(m \log n)}$.
- **Kondisi 3 (Terurut monoton kontinu $A[i][n] \le A[i+1][1]$):** Binary search virtual 1D $\implies \mathbf{O(\log(m \cdot n))}$.
  - Konversi indeks virtual $k \in [0, mn - 1]$ (0-based):
    $$\text{row } (i) = \lfloor k / n \rfloor \qquad \text{col } (j) = k \pmod n$$

> ⚠️ **Jebakan Soal Materi 6:**
> - Preprocessing tradeoff: Mengurutkan array acak butuh $O(n \log n)$. Jika pencarian hanya 1 kali ($k = 1$), Linear Search $O(n)$ jauh lebih hemat.
> - Interpolation Search berdegenerasi ke $O(n)$ jika distribusi data eksponensial/tidak merata.

---

## MATERI 7: Algoritme Pengurutan (Sorting) & Rekayasa Industri

### 1. Matriks Komparatif Sorting
| Algoritme | Best Case | Worst Case | Average Case | Space | Stabilitas | Karakteristik Utama |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Stabil** | Swap tetangga, overhead tinggi |
| **Insertion Sort** | $\mathbf{\Theta(n)}$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Stabil** | Penyisipan, optimal untuk data kecil / hampir terurut |
| **Merge Sort** | $\mathbf{\Theta(n \log n)}$ | $\mathbf{\Theta(n \log n)}$ | $\mathbf{\Theta(n \log n)}$ | $\mathbf{O(n)}$ | **Stabil** | Divide & conquer, kinerja invarian, butuh memori $O(n)$ |
| **Quick Sort** | $\Theta(n \log n)$ | $O(n^2)$ | $\Theta(n \log n)$ | $O(\log n)$ | **Tidak Stabil** | Partisi pivot, in-place, cepat praktikal |
| **Counting Sort** | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | **Stabil** | Non-komparatif berbasis bucket, linier jika $k = O(n)$ |

### 2. Pertimbangan Arsitektural Industri
1. **Real-Time SLAs (Sistem Kritis):** **Merge Sort** (invarian $\Theta(n \log n)$, prediktabilitas waktu mutlak).
2. **Nearly Sorted Streaming:** **Insertion Sort** (mendekati $\Theta(n)$ tanpa alokasi memori).
3. **Memory-Constrained IoT:** **Quick Sort** atau **Insertion Sort** (*in-place*).
4. **Kunci Diskrit Terbatas:** **Counting Sort** ($O(n + k)$ menembus batas perbandingan $O(n \log n)$).
5. **Algoritme Hibrida Standar:**
   - **Timsort** (Merge Sort + Insertion Sort) $\implies$ Python & Java `Arrays.sort()`.
   - **Introsort** (Quick Sort + Heap Sort + Insertion Sort) $\implies$ C++ `std::sort`.

> ⚠️ **Jebakan Soal Materi 7:**
> - Operator `<=` pada fungsi `MERGE` (`if L[i] <= R[j]`) adalah kunci yang menjaga Merge Sort tetap **stabil**.
> - Worst case Quick Sort terjadi bila partisi ekstrem tidak seimbang ($0$ vs $n-1$), misal data sudah terurut dan pivot dipilih di ujung.

---

## RINGKASAN KHUSUS: BOCORAN POLA SOAL UTS (DOSEN ANN 1-4 & DOSEN MUS 5-7)

| No | Tipe Soal & Dosen | Konsep Kunci / Rumus Sakti | Tips Menjawab & Jebakan Tipikal |
| :---: | :--- | :--- | :--- |
| **1** | **Titik Potong Fungsi ($n_0$)** *(Ann)* | Samakan $T_A(n) = T_B(n)$ (misal: $100n = 2n^2 \implies n_0 = 50$) | Saat $n < n_0$, konstanta mendominasi. Saat $n > n_0$, kurva derajat tinggi kalah. Jangan lupa sebutkan analisis kedua rentang! |
| **2** | **Komparasi $T_A$ vs $T_B$** *(Ann)* | Uji limit L'Hopital $\lim rac{T_1}{T_2}$. Eksponensial $2^n$ pasti kalah dari polinomial $n^k$. | Nilai masukan kecil ($n \le 10$) sering membalik performa karena konstanta! Bedakan evaluasi teoritis ($n 	o \infty$) vs praktis ($n \le 10$). |
| **3** | **Potongan Kode & Isi Kosong** *(Ann)* | Lacak variabel state (`found`, `total`). Inner loop elemen unik berhenti di `i - 1`. | Periksa apakah ada `break`. Tanpa `break`, operasi selalu $\sum (i-1) = n(n-1)/2 = \Theta(n^2)$ pada best case maupun worst case. |
| **4** | **Satuan Waktu Loop** *(Ann)* | Buat tabel baris demi baris: Cost $c_i$ dan Times $t_i$. Total $T(n) = \sum c_i t_i$. | **Jebakan Utama:** Kondisi `while (i < n)` dieksekusi $(n+1)$ kali, BUKAN $n$ kali, karena evaluasi saat FALSE tetap dihitung CPU! |
| **5** | **Isi Tabel Master Theorem** *(MUS)* | Hitung $n^{\log_b a}$, bandingkan dengan $f(n)$ secara polinomial ($n^\epsilon$). | Pada Kasus 3, wajib tuliskan **kondisi regularitas** $a f(n/b) \le c f(n)$ dengan $c < 1$. Jika $f(n) = n \lg n$ dan $n^{\log_b a} = n$, gunakan kasus perluasan $\Theta(n \log^2 n)$. |
| **6** | **Algoritme Searching** *(MUS)* | Binary: $mid = \lfloor(low+high)/2
floor$. Interpolation: $pos = low + \lfloor rac{x-A[low]}{A[high]-A[low]}(high-low) 
floor$. | Interpolation rata-rata $O(\log \log n)$ hanya pada data seragam. Jika data eksponensial $2^i$, performa terdegenerasi menjadi $O(n)$! Binary Search selalu kebal $O(\log n)$. |
| **7** | **Insertion Sort & Worst Case** *(MUS)* | Worst case pada data **terurut terbalik (descending)**. Deret geser: $\sum_{i=2}^n (i-1) = rac{n(n-1)}{2} = \Theta(n^2)$. | Jelaskan KENAPA: Karena elemen `key` lebih kecil dari semua elemen kiri, loop dalam tidak pernah berhenti awal dan harus menggeser seluruh $i-1$ elemen. |

---

## TABEL SUPER MASTER: Ringkasan Kompleksitas Seluruh Algoritme

| Kategori | Algoritme / Permasalahan | Best Case | Average Case | Worst Case | Auxiliary Space | Stabilitas / Sifat |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Pencarian** | Linear Search | $O(1)$ | $O(n)$ | $O(n)$ | $O(1)$ | Data acak |
| **Pencarian** | Binary Search | $O(1)$ | $O(\log n)$ | $O(\log n)$ | $O(1)$ | Data wajib terurut |
| **Pencarian** | Interpolation Search | $O(1)$ | $O(\log \log n)$ | $O(n)$ | $O(1)$ | Data terurut & seragam |
| **Pencarian** | Exponential Search | $O(1)$ | $O(\log n)$ | $O(\log n)$ | $O(1)$ | Unbounded array |
| **Pencarian 2D**| Matriks Kondisi 1 (Acak) | $O(1)$ | $O(mn)$ | $O(mn)$ | $O(1)$ | Scan sekuensial |
| **Pencarian 2D**| Matriks Kondisi 2 (Row sorted) | $O(1)$ | $O(m \log n)$ | $O(m \log n)$ | $O(1)$ | Binary search per baris |
| **Pencarian 2D**| Matriks Kondisi 3 (Monoton 2D) | $O(1)$ | $O(\log(mn))$ | $O(\log(mn))$ | $O(1)$ | Virtual 1D mapping |
| **Pengurutan** | Bubble Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Stabil |
| **Pengurutan** | Insertion Sort | $\Theta(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Stabil |
| **Pengurutan** | Merge Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(n)$ | Stabil (Invarian) |
| **Pengurutan** | Quick Sort | $\Theta(n \log n)$ | $\Theta(n \log n)$ | $O(n^2)$ | $O(\log n)$ avg | Tidak Stabil |
| **Pengurutan** | Counting Sort | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | Stabil (Non-komparatif) |
