# Esai Studi Kasus Analisis Algoritme: Contoh Kasus dan Cara Menjawab

Laporan komprehensif analisis studi kasus terapan untuk Mata Kuliah Analisis Algoritme, disusun menggunakan kerangka kerja deduktif terstruktur **FKAR** (Fakta, Konsep, Analisis/Tracing, Rekomendasi).

---

## A. Cara Menjawab Studi Kasus
Studi kasus pada ujian Analisis Algoritme menuntut mahasiswa tidak sekadar menuliskan baris kode, melainkan mendiagnosis masalah komputasi secara matematis dan menentukan kelayakan skalabilitas sistem. Gunakan kerangka 4 langkah **FKAR**:

1. **Langkah 1 — F (Fakta & Batasan Sistem):**
   - Ekstrak ukuran masukan $n$, batasan memori (RAM), throughput mesin (misal: $10^8$ operasi dasar/detik), serta batas toleransi waktu respon (*Service Level Agreement* / SLA, misal 1 detik).
   - Identifikasi sifat data (apakah sudah terurut, distribusi seragam/normal, atau rentan kasus terburuk).

2. **Langkah 2 — K (Konsep Algoritmis & Model Teoretis):**
   - Tentukan paradigma pemecahan masalah yang relevan: *Divide and Conquer*, *Brute Force*, *Two-Pointer*, *Saddleback Matrix Search*, atau *Dynamic Programming*.
   - Sebutkan teorema atau rumus acuan (misal: Teorema Master, pasangan faktor pembagi $d \le \sqrt{n}$, relasi rekurensi, atau rumus probe interpolasi).

3. **Langkah 3 — A (Analisis Penurunan / Tracing Operasi):**
   - Turunkan fungsi kompleksitas waktu $T(n)$ atau ruang $S(n)$ langkah demi langkah (gunakan notasi sigma untuk loop atau pohon rekursi untuk rekursif).
   - Hitung estimasi waktu riil: $\text{Waktu Detik} = \frac{T(n)}{\text{Throughput}}$. Bandingkan kasus naif vs kasus optimal.
   - Lakukan penelusuran (tracing) eksekusi variabel kontrol jika terdapat perulangan atau mutasi indeks.

4. **Langkah 4 — R (Rekomendasi Arsitektur & Justifikasi Solusi):**
   - Nyatakan pilihan algoritme akhir yang paling layak lolos SLA.
   - Jelaskan *trade-off* (kompromi) antara kompleksitas waktu ($O$), kebutuhan memori tambahan, stabilitas, dan kompleksitas implementasi.

---

## B. Peta Kata Kunci di Kasus → Konsep

Gunakan tabel ini untuk mendeteksi konsep algoritme mana yang dituju ketika membaca kata kunci atau petunjuk di lembar kasus ujian:

| Kata Kunci di Soal / Kasus | Konsep Algoritme Terkait | Topik / Materi |
| :--- | :--- | :--- |
| "Throughput $10^8$ ops/detik, SLA 1 detik, $n = 10^7$" | Evaluasi waktu nyata $T(n)/10^8$, dominasi fungsi asimtotik | Materi 1 & 3 |
| "Buktikan kebenaran perulangan", "sebelum, selama, sesudah" | Loop Invariant: Tiga Fase (Inisialisasi, Pemeliharaan, Terminasi) | Materi 2 |
| "Bandingkan Rata-1 vs Rata-2", "array kosong $n=0$" | Perilaku For-Next vs While-Do & boundary condition testing | Materi 2 |
| "Tentukan konstanta $c$ dan $n_0$", "Batas formal" | Definisi formal Big-O, $\Omega$, atau $\Theta$ via pertidaksamaan limit | Materi 3 |
| "Titik impas performa", "Kapan Algoritme B mengalahkan A" | Titik ambang batas asimtotik $n_0$ ($f(n_0) = g(n_0)$) | Materi 3 |
| "Deret harmonis", "Batas inner loop $n/i$" | Analisis nested loop, $\sum_{i=1}^n n/i = n \ln n + \gamma n = \Theta(n \log n)$ | Materi 4 |
| "Faktor pembagi bilangan masif $n=10^{12}$" | Simetri pasangan divisor di $\sqrt{n}$, reduksi dari $O(n)$ ke $O(\sqrt{n})$ | Materi 4 |
| "Outer loop termutasi di dalam inner loop" | Tracing side-effects, degenerasi kompleksitas akibat lonjakan counter | Materi 4 |
| "Subproblem tak simetris", "$T(n/4) + T(n/2) + cn^2$" | Resolusi Recursion Tree, deret geometri konvergen root-dominated $\Theta(n^2)$ | Materi 5 |
| "Relasi rekurensi divide and conquer $aT(n/b) + f(n)$" | Teorema Master CLRS (Kasus 1, Kasus 2, atau Kasus 3) | Materi 5 |
| "Bandingkan $f(n)$ dengan $n^{\log_b a}$ secara polinomial" | Uji kesenjangan polinomial $n^\epsilon$ pada Teorema Master | Materi 5 |
| "Array terurut, data berjarak seragam" | Interpolation Search ($O(\log \log n)$ average time) | Materi 6 |
| "Data terdistribusi eksponensial / menceng ekstrem" | Degenerasi Interpolation Search ke $O(n)$ vs ketahanan Binary Search | Materi 6 |
| "Matriks $m \times n$ terurut baris dan kolom" | Saddleback / Staircase Search dari pojok kanan atas ($O(m + n)$) | Materi 6 |
| "String matching genom kasus terburuk `AAAAAB`" | Naive Pattern Matching degenerasi ke $O((N-M+1)M) \approx O(NM)$ | Materi 6 |
| "Data bernilai identik harus mempertahankan urutan" | Stabilitas algoritme pengurutan (Merge Sort vs Quick/Heap Sort) | Materi 7 |
| "Memori terbatas embedded system / in-place $O(1)$" | Heap Sort vs Quick Sort in-place vs Merge Sort (butuh $O(n)$ array) | Materi 7 |
| "Array sudah hampir terurut (nearly sorted)" | Insertion Sort ($O(n)$ best case) mengalahkan Quick Sort / Merge Sort | Materi 7 |

---

## C. Kasus Latihan dan Jawaban Model

### Kasus 1: Divisor Counting pada Bilangan Masif (Materi 4 & 1)
> **Skenario Masalah:** Sebuah backend microservice kriptografi menerima permintaan memvalidasi keutuhan faktor dari bilangan bulat $n \le 10^{12}$. Server memiliki kapasitas pemrosesan $10^8$ operasi dasar per detik. Batas ketat toleransi *Service Level Agreement* (SLA) dari gateway API adalah maksimal 1 detik. Insinyur pemula mengusulkan perulangan dari 1 hingga $n$. Analisislah kelayakan sistem ini dan rekomendasikan solusinya!

**Jawaban model:**
- **F (Fakta & Batasan Sistem):**
  - Ukuran masukan: $n = 10^{12}$.
  - Kapasitas mesin: Throughput $= 10^8$ operasi/detik.
  - Batas waktu ketat (SLA): $\le 1,0$ detik.
- **K (Konsep & Model Matematis):**
  - Pasangan faktor komplementer: Jika $d$ membagi $n$, maka pasangan $n/d$ juga membagi $n$.
  - Titik balik simetri berada tepat pada $d = \sqrt{n}$. Oleh karena itu, kita cukup memeriksa pembagi pada rentang $1 \le d \le \lfloor\sqrt{n}\rfloor$.
- **A (Analisis Penurunan & Tracing Waktu):**
  - *Metode Naif $O(n)$:* Perulangan dari $1$ hingga $n$ membutuhkan $10^{12}$ iterasi dasar.
    $$\text{Durasi} = \frac{10^{12}}{10^8} = 10.000 \text{ detik} \approx 2,77 \text{ jam}.$$
    Hasil: Sistem mengalami *Time Out* masif dan melanggar SLA lebih dari 10.000 kali lipat.
  - *Metode Optimal $O(\sqrt{n})$:* Perulangan hanya berjalan dari $1$ hingga $\lfloor\sqrt{10^{12}}\rfloor = 10^6$.
    Jika $n \pmod d == 0$, kita hitung dua faktor ($d$ dan $n/d$), kecuali bila $d = n/d$ (akar kuadrat sempurna) yang hanya dihitung satu kali.
    $$\text{Durasi} = \frac{10^6}{10^8} = \mathbf{0,01 \text{ detik}}.$$
- **R (Rekomendasi Arsitektural & Evaluasi):**
  - Terapkan algoritme $O(\sqrt{n})$. Waktu respon 0,01 detik sangat aman di bawah batas SLA 1 detik (margin keamanan 99%). Solusi ini menyelesaikan tugas 277.000 kali lebih cepat tanpa memerlukan memori tambahan ($O(1)$ space).

---

### Kasus 2: Kasus Terburuk Pattern Matching Genom DNA (Materi 6)
> **Skenario Masalah:** Laboratorium bioinformatika membandingkan sekuens teks DNA genomik berukuran $N = 100.000$ karakter dengan pola primer rantai $M = 1.000$ karakter menggunakan Naive String Matching. Pada pengujian sampel sintetis tertentu, waktu pencarian melonjak drastis hingga sistem nyaris membeku. Jelaskan skenario data yang memicu lonjakan ini, turunkan kompleksitasnya, dan berikan rekomendasi pencegahan!

**Jawaban model:**
- **F (Fakta & Batasan Sistem):**
  - Panjang teks induk: $N = 100.000$ karakter.
  - Panjang pola target: $M = 1.000$ karakter.
  - Throughput eksekusi: $10^7$ pembandingan karakter/detik.
- **K (Konsep & Model Matematis):**
  - Algoritme Naive String Matching menggeser pola satu karakter demi satu karakter ($i = 0$ hingga $N - M$).
  - Kasus terbaik ($O(N)$) terjadi saat karakter pertama langsung tidak cocok (1 pembandingan per pergeseran).
  - Kasus terburuk ($O(N \times M)$) terjadi ketika $M-1$ karakter pertama selalu cocok secara berulang, namun ketidakcocokan baru terjadi pada karakter terakhir ke-$M$.
- **A (Analisis Penurunan & Tracing Kasus Terburuk):**
  - Contoh pemicu degenerasi:
    - Teks: `AAAA...AAAAB` ($100.000$ huruf 'A' diakhiri satu 'B').
    - Pola: `AAA...AAAB` ($999$ huruf 'A' diakhiri satu 'B').
  - Pada setiap titik pergeseran $i$ (sebanyak $N - M + 1 \approx 99.001$ pergeseran), inner loop membandingkan $M = 1.000$ karakter sebelum akhirnya gagal pada karakter terakhir.
  - Total perbandingan:
    $$T(N, M) = (N - M + 1) \times M \approx 100.000 \times 1.000 = 10^8 \text{ perbandingan}.$$
  - Waktu eksekusi: $\frac{10^8}{10^7} = 10$ detik (sangat lambat untuk pencarian teks tunggal).
- **R (Rekomendasi Arsitektural & Evaluasi):**
  - Ganti algoritme Naive dengan **KMP (Knuth-Morris-Pratt)** atau **Rabin-Karp / Boyer-Moore**.
  - KMP memanfaatkan fungsi kegagalan (*prefix $\pi$ table*) sehingga saat terjadi ketidakcocokan, pola melompat tanpa mengulang pembandingan karakter teks yang sudah cocok.
  - Kompleksitas KMP terjamin linier deterministik: $\Theta(N + M) = 101.000$ operasi dasar $\implies \mathbf{0,01 \text{ detik}}$.

---

### Kasus 3: Pencarian Cepat Matriks Terurut 2D & Indeks Virtual (Materi 6)
> **Skenario Masalah:** Sebuah mesin analitik menyimpan matriks skor numerik berukuran $m \times n$ ($m = 2.000, n = 2.000$, total $4 \times 10^6$ sel). Setiap baris terurut menaik dari kiri ke kanan, dan setiap kolom terurut menaik dari atas ke bawah. Namun, elemen terakhir dari suatu baris TIDAK dijamin lebih kecil dari elemen pertama baris berikutnya. Bagaimana strategi tercepat mencari elemen target $X$ tanpa menelusuri seluruh sel?

**Jawaban model:**
- **F (Fakta & Batasan Sistem):**
  - Dimensi matriks: $m = 2.000$ baris, $n = 2.000$ kolom. Total sel $= 4.000.000$.
  - Sifat matriks: Terurut parsial (monotonik baris dan kolom terpisah), bukan terurut global linear.
- **K (Konsep & Model Matematis):**
  - Karena tidak terurut linier menyeluruh, pendekatan Binary Search 1D via pemetaan indeks virtual $(row = \lfloor mid / n \rfloor, col = mid \pmod n)$ **TIDAK VALID** (gagal menjaga ketunggalan monotonicity).
  - Konsep yang tepat adalah **Saddleback Search / Staircase Search** dengan memanfaatkan sifat simetri titik pelana (*saddle point*) pada pojok kanan atas $(row = 0, col = n - 1)$ atau pojok kiri bawah $(row = m - 1, col = 0)$.
- **A (Analisis Penurunan & Tracing Langkah):**
  - Inisialisasi: $r = 0, c = n - 1$.
  - Setiap iterasi memeriksa $M[r][c]$:
    - Jika $M[r][c] == X$: Target ditemukan (Terminasi).
    - Jika $M[r][c] > X$: Karena kolom $c$ terurut menaik ke bawah, semua elemen di bawah $M[r][c]$ pasti $> X$. Maka kolom $c$ dapat dieliminasi secara utuh: $c = c - 1$.
    - Jika $M[r][c] < X$: Karena baris $r$ terurut menaik ke kiri, semua elemen di kiri $M[r][c]$ pasti $< X$. Maka baris $r$ dapat dieliminasi secara utuh: $r = r + 1$.
  - Pada setiap perbandingan, indeks $r$ bertambah 1 atau $c$ berkurang 1.
  - Jumlah langkah maksimum: $m + n - 1 = 2.000 + 2.000 - 1 = 3.999$ langkah.
  - Bandingkan dengan pencarian menyeluruh (linear scan): $4.000.000$ langkah!
- **R (Rekomendasi Arsitektural & Evaluasi):**
  - Implementasikan Staircase Search dengan kompleksitas waktu $O(m + n)$ dan memori tambahan $O(1)$.
  - Reduksi operasi mencapai $99,9\%$ (dari 4 juta langkah menjadi hanya 4 ribu langkah), menghasilkan pencarian instan $< 0,1$ milidetik.

---

### Kasus 4: Jebakan Ujian Mutasi Variabel Outer Loop (Materi 4)
> **Skenario Masalah:** Dalam sebuah ujian analisis algoritme, disajikan potongan kode berikut dan mahasiswa diminta menghitung total kompleksitas waktunya:
> ```c
> int count = 0;
> for (int i = 1; i <= n; i++) {
>     for (int j = 1; j <= i; j++) {
>         count++;
>         i++; // Perhatikan efek samping di sini!
>     }
> }
> ```
> Banyak mahasiswa menjawab $O(n^2)$. Buktikan secara matematis bahwa jawaban tersebut salah besar dan tentukan kompleksitas sesungguhnya!

**Jawaban model:**
- **F (Fakta Potongan Kode):**
  - Outer loop dikendalikan oleh variabel $i$.
  - Inner loop berjalan berdasarkan batas $j \le i$.
  - Di dalam inner loop terdapat operasi mutasi efek samping (side-effects): `i++`.
- **K (Konsep Analisis Kompleksitas):**
  - Analisis kompleksitas nested loop standar hanya berlaku jika variabel kontrol perulangan luar independen dari operasi badan perulangan dalam.
  - Adanya mutasi `i++` di dalam inner loop membuat variabel $i$ bertambah secara eksponensial di setiap iterasi luar.
- **A (Analisis Tracing Langkah demi Langkah):**
  - **Iterasi Luar 1:**
    - Nilai awal $i = 1$. Batas inner loop: $j \le 1$.
    - $j = 1$: `count++`, lalu `i++` dieksekusi. Sekarang $i = 2$.
    - Selesai inner loop, perulangan luar mengeksekusi langkah reguler `i++`. Nilai $i$ sekarang menjadi $3$.
  - **Iterasi Luar 2:**
    - Nilai awal $i = 3$. Batas inner loop sekarang $j \le 3$.
    - $j = 1$: `count++`, `i++` $\implies i = 4$.
    - $j = 2$: `count++`, `i++` $\implies i = 5$.
    - $j = 3$: `count++`, `i++` $\implies i = 6$.
    - Inner loop berhenti. Langkah reguler outer loop `i++` berjalan. Sekarang $i = 7$.
  - **Iterasi Luar 3:**
    - Nilai $i = 7$. Inner loop berjalan $7$ kali, menambah $i$ sebesar $7$ menjadi $14$, lalu ditambah 1 menjadi $15$.
  - **Pola Pertumbuhan Nilai $i$:**
    - Perhatikan deret nilai $i$ di awal tiap putaran luar: $1, 3, 7, 15, 31, \dots, 2^k - 1$.
    - Nilai $i$ mengganda di setiap iterasi luar!
    - Loop luar berhenti ketika $2^k - 1 > n \iff k \approx \log_2 n$.
    - Total eksekusi `count++` adalah jumlah langkah inner loop:
      $$\sum_{m=1}^{\log_2 n} 2^{m-1} = 2^{\log_2 n} - 1 = n - 1.$$
- **R (Rekomendasi & Kesimpulan Ujian):**
  - Kompleksitas waktu kode tersebut adalah $\mathbf{\Theta(n)}$, **BUKAN** $\Theta(n^2)$.
  - Jebakan mutasi variabel kontrol luar di dalam inner loop melipatgandakan laju loncatan variabel $i$, mendegradasi durasi dari kuadratik menjadi linier.

---

### Kasus 5: Rekursi Subproblem Tak Simetris Kompresi Data (Materi 5)
> **Skenario Masalah:** Algoritme kompresi citra memecah matriks piksel menjadi dua subproblem berukuran tidak seragam: satu bagian berukuran seperempat $T(n/4)$, dan bagian lain berukuran setengah $T(n/2)$. Proses partisi dan penggabungan lokal memerlukan waktu $c \cdot n^2$ operasi. Selesaikan relasi rekurensi $T(n) = T(n/4) + T(n/2) + c n^2$ untuk mengetahui batas kompleksitas asimtotiknya!

**Jawaban model:**
- **F (Fakta Persamaan Rekurensi):**
  - Persamaan: $T(n) = T(n/4) + T(n/2) + c n^2$.
  - Subproblem asimetris: Faktor pembagi pecahan berbeda ($b_1 = 4$ dan $b_2 = 2$).
- **K (Konsep & Model Pemecahan):**
  - **Teorema Master TIDAK BISA DIGUNAKAN** karena bentuk $T(n)$ memiliki subproblem dengan pecahan ukuran yang tidak seragam (Teorema Master mensyaratkan bentuk $a T(n/b)$ dengan $b$ tunggal).
  - Metode yang sahih dan akurat adalah **Recursion Tree Method (Metode Pohon Rekursi)** dan verifikasi substitusi induksi.
- **A (Analisis Penurunan Pohon Rekursi):**
  - **Level 0 (Akar):**
    $$\text{Biaya} = c n^2.$$
  - **Level 1 (Dua Anak: $n/4$ dan $n/2$):**
    $$\text{Biaya} = c \left(\frac{n}{4}\right)^2 + c \left(\frac{n}{2}\right)^2 = c n^2 \left(\frac{1}{16} + \frac{1}{4}\right) = c n^2 \left(\frac{5}{16}\right).$$
  - **Level 2 (Empat Anak: $(n/16), (n/8), (n/8), (n/4)$):**
    $$\text{Biaya} = c n^2 \left(\frac{5}{16}\right)^2.$$
  - **Level $i$ secara Umum:**
    $$\text{Biaya Level } i = c n^2 \left(\frac{5}{16}\right)^i.$$
  - **Penjumlahan Total Biaya Seluruh Level:**
    Karena rasio rasional $r = \frac{5}{16} < 1$, deret biaya per level membentuk deret geometri konvergen turun tak hingga:
    $$T(n) = c n^2 \sum_{i=0}^{\infty} \left(\frac{5}{16}\right)^i = c n^2 \left( \frac{1}{1 - \frac{5}{16}} \right) = c n^2 \left( \frac{16}{11} \right) = \Theta(n^2).$$
- **R (Rekomendasi & Kesimpulan):**
  - Algoritme didominasi sepenuhnya oleh kerja pada simpul akar (*root-dominated*).
  - Kompleksitas asimtotik waktu algoritme kompresi citra ini adalah $\mathbf{\Theta(n^2)}$.

---

### Kasus 6: Pemilihan Algoritme Pengurutan di Industri (Materi 7)
> **Skenario Masalah:** Sebuah sistem pialang saham memproses aliran data jutaan transaksi keuangan harian. Tim pengembang memperdebatkan pilihan antara Quick Sort, Merge Sort, dan Insertion Sort. Kriteria arsitektural:
> 1. Transaksi dengan harga sama harus tetap mempertahankan urutan kedatangan aslinya (timestamp).
> 2. Sistem tidak boleh mengalami lonjakan memori tak terprediksi.
> 3. Aliran data sering kali berupa batch kecil ($n \le 32$) yang sudah hampir terurut.
> Algoritme manakah yang harus dipilih untuk masing-masing kondisi, dan bagaimana desain hybrid modernnya?

**Jawaban model:**
- **F (Fakta Kebutuhan Sistem Keuangan):**
  - Skala data: Jutaan transaksi harian.
  - Kebutuhan absolut: **Stabilitas** (*Stability*) agar antrean timestamp tidak teracak pada harga identik.
  - Batasan lingkungan: Pencegahan lonjakan memori (*OOM prevention*).
  - Karakteristik data: Banyak batch kecil ($n \le 32$) dalam kondisi *nearly sorted*.
- **K (Konsep Algoritme Pengurutan):**
  - **Merge Sort:** Stabil, waktu deterministik $\Theta(n \log n)$ di semua kasus. Namun butuh alokasi memori tambahan $O(n)$ array bantu.
  - **Quick Sort:** Cepat secara cache locality dan hemat memori ($O(\log n)$ stack), namun **TIDAK STABIL** dan memiliki kasus terburuk $O(n^2)$.
  - **Insertion Sort:** Stabil, hemat memori ($O(1)$ in-place), berkinerja $\Theta(n)$ pada data *nearly sorted*, dan sangat cepat pada array kecil ($n \le 32$) karena tidak ada overhead rekursi/fungsi.
- **A (Analisis Trade-Off Industri):**
  - Jika tim memaksakan Quick Sort murni, pelanggaran stabilitas akan menyebabkan transaksi nasabah diproses di luar urutan kedatangan sah (anomali bisnis fatal).
  - Jika tim menggunakan Merge Sort murni, pemborosan alokasi memori $O(n)$ dan overhead fungsi rekursif pada array kecil ($n \le 32$) akan menurunkan throughput CPU.
- **R (Rekomendasi Arsitektural & Solusi Hibrida):**
  - Gunakan pendekatan **TimSort** (algoritme standar pada Java dan Python):
    1. Mengidentifikasi run data terurut alami dan menggunakan **Insertion Sort** pada partisi kecil ($n \le 32$) untuk mengeksploitasi kecepatan $\Theta(n)$.
    2. Menggabungkan sub-array menggunakan **Merge Sort** dengan jaminan stabilitas penuh dan batas atas waktu $O(n \log n)$.

---

### Kasus 7: Degenerasi Interpolation Search pada Data Non-Seragam (Materi 6)
> **Skenario Masalah:** Sebuah startup logistik mengganti Binary Search dengan Interpolation Search pada basis data pelacakan resi berukuran $n = 1.000.000$ dengan klaim efisiensi $O(\log \log n)$. Namun pada pengujian beban produksi, waktu pencarian justru melonjak menjadi ribuan kali lebih lambat daripada Binary Search. Mengapa degradasi ini terjadi dan bagaimana mitigasinya?

**Jawaban model:**
- **F (Fakta & Masalah Produksi):**
  - Ukuran data: $n = 1.000.000$ entri terurut.
  - Ekspektasi performa: $O(\log \log n) \approx \log_2(\log_2(10^6)) \approx \log_2(20) \approx 4$ hingga 5 probe.
  - Realitas produksi: Terjadi lonjakan latensi hingga ribuan probe per operasi pencarian.
- **K (Konsep Matematis Interpolation Search):**
  - Rumus perkiraan posisi probe:
    $$pos = low + \left\lfloor \frac{target - A[low]}{A[high] - A[low]} \times (high - low) \right\rfloor.$$
  - Teorema: Efisiensi $O(\log \log n)$ **HANYA BERLAKU** jika data terdistribusi secara seragam (*uniformly distributed*).
  - Kasus terburuk ($O(n)$) terjadi jika distribusi data mengalami kepencengan ekstrem (*skewed*), misalnya distribusi eksponensial $A[i] = 2^i$ atau adanya nilai pencilan (*outliers*) masif.
- **A (Analisis Tracing Kasus Terburuk):**
  - Misalkan array data: $A = [1, 2, 4, 8, 16, 32, \dots, 2^{100}]$.
  - Nilai $A[high]$ bernilai raksasa ($2^{100}$), sedangkan nilai target kecil ($target = 3$).
  - Perhitungan penyebut $(A[high] - A[low]) \approx 2^{100}$.
  - Akibatnya, pecahan $\frac{target - A[low]}{A[high] - A[low]} \approx 0$.
  - Nilai $pos$ yang dihasilkan akan selalu terpaku pada $low + 1$.
  - Setiap probe hanya mengeliminasi 1 elemen per langkah (bukan membagi dua seperti Binary Search).
  - Algoritme terdegenerasi menjadi pencarian linear $O(n)$ yang membutuhkan hingga $1.000.000$ langkah!
- **R (Rekomendasi Arsitektural):**
  - Mitigasi 1: Kembalikan ke **Binary Search** standar yang kebal terhadap bentuk distribusi data dengan jaminan $O(\log n) \approx 20$ probe.
  - Mitigasi 2: Gunakan algoritme hibrida **Interpolation-Binary Search**: jika estimasi probe interpolasi tidak mereduksi ruang pencarian secara signifikan setelah 2 langkah, sistem langsung beralih ke pembagian titik tengah (*binary midpoint*).

---

### Kasus 8: Paradoks Hardware Cepat vs Algoritme Efisien (Materi 1 & 3)
> **Skenario Masalah:** Perusahaan Fintech membandingkan dua opsi investasi infrastruktur pemrosesan transaksi $n = 10.000.000$ ($10^7$ data):
> - **Opsi A:** Membeli superkomputer berkecepatan $10^9$ instruksi/detik dengan algoritme Insertion Sort ($2n^2$ instruksi).
> - **Opsi B:** Mempertahankan server hemat energi berkecepatan $10^7$ instruksi/detik (100 kali lebih lambat) namun mengimplementasikan Merge Sort ($50n \log_2 n$ instruksi).
> Lakukan analisis kuantitatif lengkap untuk menentukan opsi investasi yang paling unggul!

**Jawaban model:**
- **F (Fakta Spesifikasi Sistem):**
  - Skala data: $n = 10^7$ transaksi.
  - Komputer A: Throughput $= 10^9$ operasi/detik (high-end hardware). Algoritme: Insertion Sort, $T_A(n) = 2n^2$.
  - Komputer B: Throughput $= 10^7$ operasi/detik (100x lebih lambat). Algoritme: Merge Sort, $T_B(n) = 50n \log_2 n$.
- **K (Konsep Asimtotik & Dominasi Pertumbuhan):**
  - Suku polinomial berderajat tinggi ($n^2$) tumbuh jauh lebih cepat daripada fungsi linier-logaritmik ($n \log n$).
  - Saat $n$ melampaui titik ambang batas $n_0$, keunggulan hardware akan dieliminasi sepenuhnya oleh efisiensi asimtotik algoritme.
- **A (Analisis Kuantitatif & Tracing Waktu Nyata):**
  - **Waktu Eksekusi Komputer A:**
    $$T_A(10^7) = 2 \times (10^7)^2 = 2 \times 10^{14} \text{ instruksi}.$$
    $$\text{Waktu A} = \frac{2 \times 10^{14}}{10^9} = 200.000 \text{ detik} = \frac{200.000}{3.600} \approx \mathbf{55,56 \text{ jam} \approx 2,31 \text{ hari}}.$$
  - **Waktu Eksekusi Komputer B:**
    $$T_B(10^7) = 50 \times 10^7 \times \log_2(10^7) \approx 50 \times 10^7 \times 23,25 = 11,625 \times 10^9 \text{ instruksi}.$$
    $$\text{Waktu B} = \frac{11,625 \times 10^9}{10^7} = 1.162,5 \text{ detik} \approx \mathbf{19,38 \text{ menit}}.$$
  - **Rasio Perbandingan Performa:**
    $$\text{Rasio Kecepatan} = \frac{\text{Waktu A}}{\text{Waktu B}} = \frac{200.000}{1.162,5} \approx \mathbf{172 \text{ kali lipat lebih cepat}}.$$
- **R (Rekomendasi Keputusan Investasi):**
  - Pilih **Opsi B**. Meskipun hardware 100 kali lebih lambat, efisiensi algoritme Merge Sort menghasilkan penyelesaian 172 kali lebih cepat (selesai dalam 19 menit vs 2,3 hari).
  - Investasi terbaik rekayasa perangkat lunak adalah optimasi algoritme dan struktur data, bukan pengadaan hardware mahal tanpa perbaikan logika.

---

## D. Kerangka Jawaban untuk Kasus dari Bukumu

Tabel matriks studi kasus algoritme klasik yang kerap diujikan pada ujian berbasis buku teks CLRS (*Introduction to Algorithms*):

| Masalah / Skenario di Buku CLRS | Masukan & Batasan | Solusi Pendekatan Terbaik | Kompleksitas Waktu & Memori | Topik Perkuliahan |
| :--- | :--- | :--- | :--- | :--- |
| 1. Two-Sum pada Array Terurut | Array $A[1 \dots n]$ terurut, target nilai $S$ | Two-pointer bergerak dari kedua ujung ($left$ dan $right$) | $O(n)$ waktu, $O(1)$ ruang | Materi 6 (Pencarian) |
| 2. Peak Finding 1D | Array $A[1 \dots n]$ acak | Divide and Conquer: bandingkan elemen tengah dengan tetangganya | $O(\log n)$ waktu, $O(1)$ ruang | Materi 6 (Pencarian) |
| 3. Inversion Counting | Array $A[1 \dots n]$ acak | Modifikasi Merge Sort saat fase penggabungan sub-array | $\Theta(n \log n)$ waktu, $O(n)$ ruang | Materi 7 & 5 |
| 4. Selection in Worst-Case Linear Time | Array $A[1 \dots n]$, cari elemen ke-$k$ terkecil | Median-of-Medians (kelompok berukuran 5) | $\Theta(n)$ waktu terburuk, $O(1)$ ruang | Materi 7 (Sorting/Order) |
| 5. Quicksort Degenerasi pada Array Terurut | Array $A$ sudah terurut atau terurut terbalik | Gunakan Randomized Pivot atau Median-of-Three | $O(n \log n)$ ekspektasi vs $O(n^2)$ naive | Materi 7 (Sorting) |
| 6. Pembuktian Batas Bawah Pengurutan Komparatif | Model Pohon Keputusan (*Decision Tree*) $n!$ daun | Buktikan tinggi pohon $h \ge \log_2(n!) = \Omega(n \log n)$ | $\Omega(n \log n)$ lower bound | Materi 7 (Sorting) |
| 7. Pemilihan Koin Minimum (Greedy vs DP) | Nilai target $V$ dan denominasi koin sembarang | Dynamic Programming (Greedy gagal pada koin $1, 3, 4$) | $O(n \cdot V)$ waktu, $O(V)$ ruang | Materi 1 (Kriteria Optimal) |
| 8. Resolusi Rekurensi Fibonacci | $F_n = F_{n-1} + F_{n-2}$ | Matriks eksponensiasi biner atau DP iteratif | $O(\log n)$ waktu matriks vs $O(n)$ DP | Materi 5 (Rekursi) |

---

## E. Kasus Latihan Mandiri (Coba Jawab Sendiri)

**Kasus A (Materi 4 & 6):** Sebuah sistem katalog produk beranggotakan $n = 5.000.000$ barang. Setiap barang memiliki ID unik 32-bit integer. Sistem menerima jutaan kueri pencarian per detik. Tim ingin membandingkan: (1) Binary Search pada array statis, (2) Hash Table dengan chaining, dan (3) Interpolation Search. Rancang analisis komparatif performa pencarian, konsumsi memori, dan potensi kasus terburuknya dengan format FKAR!

**Kasus B (Materi 5):** Selesaikan relasi rekurensi algoritme pemrosesan sinyal: $T(n) = 3T(n/4) + n \log_2 n$. Tentukan apakah kasus ini dapat diselesaikan dengan Teorema Master standar CLRS. Jika ya, tentukan kasus ke berapa dan turunkan batas asimtotik $\Theta$-nya!

**Kasus C (Materi 7):** Anda diminta merancang sistem pengurutan pada perangkat medis implantasi (pacemaker) yang hanya memiliki RAM mikro 2 KB dan CPU berdaya sangat rendah. Array data fisiologis berukuran $n = 500$ elemen dan harus diurutkan secara in-place tanpa alokasi memori dinamis sama sekali. Algoritme pengurutan manakah yang paling aman dipilih? Justifikasi jawaban Anda terhadap risiko *stack overflow* dan *worst-case time*!

**Kasus D (Materi 1 & 3):** Diketahui dua algoritme penyelesaian masalah graf: Algoritme A membutuhkan waktu $T_A(n) = 100 n^2$ mikrodetik, sedangkan Algoritme B membutuhkan $T_B(n) = 2^n$ mikrodetik. Tentukan titik ambang batas $n_0$ di mana Algoritme A mulai lebih unggul daripada Algoritme B, dan jelaskan mengapa Algoritme B tidak mungkin digunakan untuk $n \ge 60$!

---

## F. Checklist Sebelum Mengumpulkan

1. Apakah Anda sudah mengekstrak fakta numerik ($n$, throughput mesin, dan batas SLA waktu/ruang) di awal jawaban?
2. Apakah model matematika atau rumus teoretis acuan (misal: Teorema Master, simetri $\sqrt{n}$, loop invariant) disebutkan secara eksplisit?
3. Apakah penurunan langkah perhitungan dituliskan secara runtut (bukan sekadar menebak jawaban akhir)?
4. Apakah Anda membandingkan durasi waktu nyata kasus naif vs kasus optimal (dalam satuan detik/menit/jam)?
5. Apakah setiap rekomendasi akhir menyertakan justifikasi *trade-off* (waktu vs memori vs stabilitas)?
6. Apakah notasi asimtotik ($O, \Omega, \Theta$) ditulis dengan benar sesuai konteks batas atas, batas bawah, atau batas ketat?
7. Sudahkah Anda memeriksa kondisi batas ekstrem (*edge cases*) seperti $n = 0$, $n = 1$, atau data terurut terbalik?
