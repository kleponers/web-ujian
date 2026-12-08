# Contoh Soal Esai UTS Analisis Algoritme dan Cara Menjawabnya

Isi: (A) cara membaca kata perintah soal esai, (B) rumus jawaban DJCK & FKAR, (C) 14 contoh soal beserta model jawaban standar dosen, (D) kesalahan umum yang harus dihindari, (E) checklist 5 menit sebelum kumpul, dan Soal Latihan Mandiri.

---

## A. Baca Dulu Kata Perintahnya

Kata perintah menentukan **bentuk dan struktur** jawabanmu. Salah membaca kata perintah berakibat nilai berkurang meskipun isinya benar.

| Kata Perintah | Yang Diminta | Bentuk Jawaban yang Benar |
| :--- | :--- | :--- |
| **Sebutkan** | Daftar poin singkat | Poin bernomor tanpa narasi panjang |
| **Jelaskan** | Arti, konsep, dan cara kerja | Definisi istilah, penjelasan logika, contoh konkret |
| **Bandingkan / Bedakan** | Persamaan dan perbedaan | **Tabel komparasi per aspek**, ditutup 1 kalimat inti perbedaan |
| **Buktikan** | Verifikasi matematis formal | Langkah basis & induksi, atau 3 fase formal loop invariant |
| **Turunkan Relasi Rekurensi** | Penjabaran formal $T(n)$ | Dekomposisi fase Divide, Conquer, Combine $\implies$ persamaan rekursi |
| **Analisis Kasus** | Bedah masalah dengan konsep | Fakta masalah $\to$ konsep relevan $\to$ kalkulasi aljabar $\to$ kesimpulan |
| **Rekomendasikan** | Solusi arsitektural komputasi | Pilihan algoritme, justifikasi kompleksitas waktu/ruang, mitigasi risiko |

Cek juga: batasan variabel yang diminta, apakah ada batas waktu (SLA), dan apakah wajib menyertakan kode/pseudocode.

---

## B. Rumus Jawaban

### Rumus Umum Konsep: DJCK
1. **D**efinisi: Satu kalimat arti istilah (gunakan istilah baku dari buku teks CLRS).
2. **J**elaskan: Poin-poin penting, terstruktur dan bernomor.
3. **C**ontoh: Potongan kode, ilustrasi angka, atau skenario masalah.
4. **K**esimpulan: Satu kalimat penutup yang menjawab pertanyaan kembali.

### Rumus Soal Studi Kasus & Derivasi: FKAR
1. **F**akta: Ringkas parameter masalah ($n$, batasan server, struktur data awal).
2. **K**onsep: Sebutkan konsep/teorema yang relevan (Master Theorem, sifat simetri akar, loop invariant).
3. **A**nalisis: Tuliskan penurunan aljabar, penyelesaian deret sigma, atau evaluasi kasus (Best, Average, Worst).
4. **R**ekomendasi/Hasil: Nyatakan kelas kompleksitas akhir dalam notasi asimtotik ($O, \Omega, \Theta$).

### Rumus Soal Bandingkan
Buat tabel dengan kolom hal yang dibandingkan dan baris aspek perbandingan (prasyarat data, worst case, average case, memori pembantu, kestabilan). Tutup dengan **satu kalimat kesimpulan inti perbedaan**.

### Tips Penilaian Dosen
- **Gunakan istilah teknis CLRS** (*asymptotic tight bound*, *divide and conquer*, *loop invariant maintenance*, *harmonic series*). Dosen mencari kata kunci ini saat mengoreksi.
- **Satu poin = satu konsep + satu penjelasan ringkas.** Format poin bernomor jauh lebih mudah dinilai daripada paragraf panjang tanpa struktur.
- **Jangan kosongkan jawaban.** Jika lupa penurunan aljabar lengkap, tuliskan tebakan Big-O dan logika pemikirannya; nilai parsial selalu diberikan.

---

## C. Contoh Soal dan Contoh Jawaban

Bagian ini memuat 14 soal esai pilihan dengan kunci jawaban model komprehensif. **Soal 1 sampai 4 mengadaptasi tipe Dosen Annisa**, **Soal 5 sampai 7 mengadaptasi tipe Dosen MUS**, dan **Soal 8 sampai 14 adalah soal pendalaman materi kunci lainnya**.

### Soal 1 (Bocoran Ann 1): Menentukan Titik Potong Fungsi ($n_0$) & Analisis Efisiensi

**Soal:** Dua buah algoritme dirancang untuk menyelesaikan persoalan pemrosesan data: Algoritme $A$ membutuhkan waktu $T_A(n) = 100n$ satuan waktu, sedangkan Algoritme $B$ membutuhkan waktu $T_B(n) = 2n^2$ satuan waktu. Tentukan nilai titik potong fungsi ($n_0$), analisis rentang efisiensi kedua algoritme, dan jelaskan mengapa perbandingan asimtotik baru bermakna saat $n > n_0$!

**Cara menjawab:** Samakan kedua persamaan $T_A(n) = T_B(n)$, selesaikan secara aljabar untuk mendapatkan nilai $n_0$. Tentukan rentang $n < n_0$ di mana konstanta mendominasi, dan rentang $n > n_0$ di mana suku berpangkat lebih tinggi kalah efisien. Jelaskan makna asimtotik dan ambang batas $n_0$.

**Contoh jawaban:**
1. **Menentukan Titik Potong ($n_0$):**
   $$T_A(n) = T_B(n) \implies 100n = 2n^2$$
   Untuk $n > 0$, bagi kedua ruas dengan $n$:
   $$100 = 2n \implies n_0 = rac{100}{2} = \mathbf{50}.$$
   Pada $n_0 = 50$, kedua algoritme sama-sama membutuhkan $5.000$ satuan waktu.

2. **Rentang Efisiensi Algoritme:**
   - Untuk $1 \le n < 50$: Algoritme $B$ ($2n^2$) **lebih efisien** dari Algoritme $A$ ($100n$). Contoh: pada $n = 10$, $T_B(10) = 200$ jauh lebih cepat dibanding $T_A(10) = 1.000$.
   - Untuk $n = 50$: Kedua algoritme seimbang ($5.000$ satuan waktu).
   - Untuk $n > 50$: Algoritme $A$ ($100n$) **lebih efisien** dari Algoritme $B$ ($2n^2$). Contoh: pada $n = 1.000$, $T_A(1.000) = 100.000$, sedangkan $T_B(1.000) = 2.000.000$ (Algoritme A 20 kali lebih cepat).

3. **Makna Praktis Asimtotik:**
   Analisis asimtotik berfokus pada perilaku saat $n 	o \infty$. Konstanta besar ($100$) hanya berpengaruh pada data kecil ($n < 50$). Setelah melewati $n_0 = 50$, laju pertumbuhan kuadratik $n^2$ tumbuh tak terkendali dan mendominasi total waktu eksekusi.

---

### Soal 2 (Bocoran Ann 2): Komparasi Kinerja Asimtotik $T_A(n)$ vs $T_B(n)$ (Mana yang Lebih Baik)

**Soal:** Diberikan dua algoritme dengan kompleksitas waktu terburuk $T_1(n) = 2^n$ dan $T_2(n) = 1000 n^3$. Manakah algoritme yang lebih baik secara asimtotik? Buktikan dengan uji limit! Jika sistem hanya memproses masukan kecil $n \le 10$, mana yang dipilih? Apa yang terjadi jika masukan melonjak ke $n = 100$?

**Cara menjawab:** Gunakan uji limit rasio fungsi $\lim_{n 	o \infty} rac{T_1(n)}{T_2(n)}$ dengan aturan L'Hopital untuk membuktikan asimtotik. Hitung nilai konkret pada $n=10$ untuk rekomendasi data kecil, dan paparkan kelumpuhan fungsi eksponensial saat $n=100$.

**Contoh jawaban:**
1. **Uji Limit Rasio Fungsi:**
   Hitung $L = \lim_{n 	o \infty} rac{2^n}{1000 n^3}$. Terapkan aturan L'Hopital 3 kali:
   $$L = \lim_{n 	o \infty} rac{2^n (\ln 2)^3}{6000} = \infty.$$
   Karena limit bernilai $\infty$, fungsi eksponensial $2^n$ tumbuh jauh lebih cepat tak hingga dibanding polinomial $n^3$. Jadi secara asimtotik, **Algoritme 2 ($1000n^3$) jauh lebih baik** ($T_2(n) = O(T_1(n))$).

2. **Evaluasi untuk Masukan Kecil ($n \le 10$):**
   - $T_1(10) = 2^{10} = 1.024$ operasi.
   - $T_2(10) = 1000 	imes 10^3 = 1.000.000$ operasi.
   Pada $n \le 10$, **pilih Algoritme 1 ($2^n$)** karena berjalan hampir 1.000 kali lebih cepat akibat Algoritme 2 dibebani konstanta pengali 1.000.

3. **Dampak Peningkatan ke $n = 100$:**
   - Algoritme 2: $T_2(100) = 1000 	imes 10^6 = 10^9$ operasi (selesai dalam 1 detik pada CPU modern).
   - Algoritme 1: $T_1(100) = 2^{100} pprox 1,27 	imes 10^{30}$ operasi (butuh $4 	imes 10^{13}$ tahun). Algoritme 1 mengalami kelumpuhan total (*intractable*).

---

### Soal 3 (Bocoran Ann 3): Analisis Potongan Kode: Tujuan, Mengisi Kode Kosong, & Kompleksitas

**Soal:** Diberikan potongan algoritme untuk memproses array $A[1 \dots n]$:
```pascal
1: total ← 0
2: for i ← 1 to n do
3:     found ← false
4:     for j ← 1 to ... [KOSONG 1] ... do
5:         if A[i] = A[j] then
6:             found ← ... [KOSONG 2] ...
7:     if found = false then
8:         total ← ... [KOSONG 3] ...
9: return total
```
Jelaskan tujuan algoritme ini, lengkapi baris 4, 6, dan 8, serta tentukan kompleksitas waktu best-case dan worst-case!

**Cara menjawab:** Telusuri variabel `found` dan pembandingan $A[i] = A[j]$. Sadari bahwa loop dalam memeriksa apakah $A[i]$ pernah muncul di indeks sebelum $i$. Turunkan jumlah perbandingan menggunakan sigma $\sum_{i=1}^n (i-1)$ untuk membuktikan $\Theta(n^2)$.

**Contoh jawaban:**
1. **Tujuan Algoritme:**
   Algoritme bertujuan **menghitung banyaknya elemen unik (distinct elements)** dalam array $A$ tanpa duplikasi.

2. **Melengkapi Kode Kosong:**
   - **Baris 4 [KOSONG 1]:** `i - 1` (memeriksa semua elemen sebelum indeks $i$).
   - **Baris 6 [KOSONG 2]:** `true` (menandai bahwa kembaran sudah ditemukan).
   - **Baris 8 [KOSONG 3]:** `total + 1` (menambah hitungan elemen unik).

3. **Analisis Kompleksitas Waktu:**
   - Pembandingan pada baris 5 dieksekusi sebanyak:
     $$T(n) = \sum_{i=1}^n (i - 1) = 0 + 1 + 2 + \dots + (n - 1) = rac{n(n - 1)}{2} = rac{1}{2}n^2 - rac{1}{2}n.$$
   - Karena tidak ada perintah `break` pada inner loop, frekuensi pembandingan bernilai identik di semua kondisi input:
     - **Best-case:** $\mathbf{\Theta(n^2)}$
     - **Worst-case:** $\mathbf{\Theta(n^2)}$
     - **Space complexity:** $\mathbf{\Theta(1)}$ (in-place).

---

### Soal 4 (Bocoran Ann 4): Analisis Biaya Satuan Waktu Baris demi Baris (Step-Count Analysis)

**Soal:** Diberikan algoritme perhitungan rata-rata array:
```c
float HitungRata(int A[], int n) {
    float sum = 0;              // Baris 1
    int i = 0;                  // Baris 2
    while (i < n) {             // Baris 3
        sum = sum + A[i];       // Baris 4
        i = i + 1;              // Baris 5
    }
    float rerata = sum / n;     // Baris 6
    return rerata;              // Baris 7
}
```
Isilah tabel biaya satuan waktu (*cost*) dan frekuensi (*times*), turunkan fungsi $T(n)$, nyatakan dalam notasi $\Theta$, dan jelaskan mengapa Baris 3 dieksekusi $(n+1)$ kali!

**Cara menjawab:** Buat tabel 4 kolom (Baris, Instruksi, Cost $c_i$, Times $t_i$). Jumlahkan $T(n) = \sum c_i t_i$, kelompokkan suku $n$ dan konstanta. Berikan penjelasan bahwa loop condition tetap dievaluasi 1 kali tambahan saat bernilai false untuk terminasi loop.

**Contoh jawaban:**
1. **Tabel Biaya Satuan Waktu:**

| Baris | Instruksi | Biaya (*Cost*) | Frekuensi (*Times*) | Total Biaya |
| :---: | :--- | :---: | :---: | :---: |
| 1 | `float sum = 0;` | $c_1$ | $1$ | $c_1$ |
| 2 | `int i = 0;` | $c_2$ | $1$ | $c_2$ |
| 3 | `while (i < n)` | $c_3$ | $n + 1$ | $c_3(n + 1)$ |
| 4 | `sum = sum + A[i];` | $c_4$ | $n$ | $c_4 \cdot n$ |
| 5 | `i = i + 1;` | $c_5$ | $n$ | $c_5 \cdot n$ |
| 6 | `float rerata = sum / n;` | $c_6$ | $1$ | $c_6$ |
| 7 | `return rerata;` | $c_7$ | $1$ | $c_7$ |

2. **Penurunan Fungsi Waktu $T(n)$:**
   $$T(n) = c_1 + c_2 + c_3(n+1) + c_4(n) + c_5(n) + c_6 + c_7$$
   $$T(n) = (c_3 + c_4 + c_5)n + (c_1 + c_2 + c_3 + c_6 + c_7) = an + b.$$

3. **Kompleksitas Asimtotik:**
   Karena $a = (c_3 + c_4 + c_5) > 0$, maka $T(n) = \mathbf{\Theta(n)}$.

4. **Alasan Baris 3 Dieksekusi $(n+1)$ Kali:**
   Kondisi `i < n` diuji $n$ kali bernilai TRUE (untuk $i = 0, 1, \dots, n-1$) di mana badan loop dieksekusi, ditambah **1 kali pengujian terakhir bernilai FALSE** (saat $i = n$) yang wajib dievaluasi oleh CPU agar perulangan berhenti. Total $= n + 1$ kali.

---

### Soal 5 (Bocoran MUS 5): Tabel Master Theorem Lengkap & Penentuan Kasus

**Soal:** Selesaikan relasi rekurensi berikut dengan mengisi tabel Teorema Master CLRS ($T(n) = aT(n/b) + f(n)$):
1) $T(n) = 4T(n/2) + n$
2) $T(n) = 2T(n/2) + n$
3) $T(n) = T(n/2) + 1$
4) $T(n) = 3T(n/4) + n^2$
5) $T(n) = 8T(n/2) + n^3$

**Cara menjawab:** Tentukan nilai $a$ dan $b$. Hitung nilai $n^{\log_b a}$. Bandingkan $f(n)$ dengan $n^{\log_b a}$ secara polinomial. Tentukan Kasus 1, 2, atau 3 dan tulis solusi $\Theta$-nya.

**Contoh jawaban:**

| No | Persamaan Rekurensi | $a$ | $b$ | $f(n)$ | $n^{\log_b a}$ | Perbandingan Asimtotik | Kasus Master | Solusi Asimtotik $T(n)$ |
| :-: | :--- | :-: | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | $T(n) = 4T(n/2) + n$ | $4$ | $2$ | $n$ | $n^{\log_2 4} = n^2$ | $f(n) = O(n^{2 - \epsilon})$ dengan $\epsilon = 1$ | **Kasus 1** | $\mathbf{\Theta(n^2)}$ |
| 2 | $T(n) = 2T(n/2) + n$ | $2$ | $2$ | $n$ | $n^{\log_2 2} = n$ | $f(n) = \Theta(n^{\log_b a})$ | **Kasus 2** | $\mathbf{\Theta(n \log n)}$ |
| 3 | $T(n) = T(n/2) + 1$ | $1$ | $2$ | $1$ | $n^{\log_2 1} = 1$ | $f(n) = \Theta(n^{\log_b a})$ | **Kasus 2** | $\mathbf{\Theta(\log n)}$ |
| 4 | $T(n) = 3T(n/4) + n^2$ | $3$ | $4$ | $n^2$ | $n^{\log_4 3} pprox n^{0.79}$ | $f(n) = \Omega(n^{\log_4 3 + \epsilon})$ & regularitas $3(n/4)^2 \le c n^2$ | **Kasus 3** | $\mathbf{\Theta(n^2)}$ |
| 5 | $T(n) = 8T(n/2) + n^3$ | $8$ | $2$ | $n^3$ | $n^{\log_2 8} = n^3$ | $f(n) = \Theta(n^{\log_b a})$ | **Kasus 2** | $\mathbf{\Theta(n^3 \log n)}$ |

---

### Soal 6 (Bocoran MUS 6): Algoritme Searching: Tracing & Analisis Komparatif

**Soal:** Diberikan array terurut $A = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78, 82, 89, 94, 99]$ ($n=15$) dan target $x = 82$. Lakukan tracing Binary Search, hitung probe pertama Interpolation Search dengan rumusnya, dan jelaskan kapan Interpolation Search memburuk menjadi $O(n)$!

**Cara menjawab:** Buat tabel tracing Binary Search dengan kolom: Iterasi, `low`, `high`, `mid`, `A[mid]`, Aksi. Hitung rumus $pos = low + \lfloor rac{x - A[low]}{A[high] - A[low]} 	imes (high - low) floor$. Jelaskan degradasi Interpolation Search pada distribusi data non-seragam / eksponensial.

**Contoh jawaban:**
1. **Tracing Binary Search ($x = 82$):**

| Iterasi | `low` | `high` | `mid` | `A[mid]` | Perbandingan & Aksi |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | $1$ | $15$ | $\lfloor(1+15)/2floor = 8$ | $A[8] = 45$ | $82 > 45 \implies low = 8 + 1 = 9$ |
| 2 | $9$ | $15$ | $\lfloor(9+15)/2floor = 12$ | $A[12] = 82$ | $82 = 82 \implies$ **Ditemukan di indeks 12** |

2. **Probe Pertama Interpolation Search:**
   $$pos = 1 + \left\lfloor rac{82 - 2}{99 - 2} 	imes (15 - 1) ightfloor = 1 + \left\lfloor rac{80}{97} 	imes 14 ightfloor = 1 + \lfloor 11,55 floor = \mathbf{12}.$$
   Elemen $A[12] = 82$ langsung ditemukan pada probe pertama (**1 langkah**).

3. **Analisis Komparatif & Kasus Terburuk $O(n)$:**
   - Interpolation Search mencapai $O(\log \log n)$ pada data seragam (*uniform*).
   - Namun jika data terdistribusi eksponensial (misal $A[i] = 2^i$) atau memiliki outlier raksasa, penyebut $(A[high] - A[low])$ sangat besar sehingga $pos$ selalu bergeser hanya 1 elemen per langkah. Algoritme terdegenerasi menjadi linier $\mathbf{O(n)}$.
   - Binary Search lebih tangguh karena selalu menjamin $O(\log n)$ pada distribusi data apa pun.

---

### Soal 7 (Bocoran MUS 7): Insertion Sort: Tracing, Analisis Kasus, & Pembuktian Deret Worst Case

**Soal:** Diberikan larik $A = [9, 7, 5, 3, 1]$. Lakukan tracing langkah demi langkah Insertion Sort (tampilkan `key`, pergeseran, dan kondisi array tiap iterasi)! Nyatakan kompleksitas best, worst, dan average case, serta buktikan secara matematis mengapa kondisi larik terbalik menghasilkan kasus terburuk!

**Cara menjawab:** Tuliskan pass $i = 2$ sampai $n=5$. Tunjukkan nilai `key` dan jumlah pergeseran. Nyatakan Best Case $\Theta(n)$, Worst Case $\Theta(n^2)$, Average Case $\Theta(n^2)$. Turunkan deret aritmetika pergeseran $\sum_{i=2}^n (i-1) = n(n-1)/2 = \Theta(n^2)$.

**Contoh jawaban:**
1. **Tracing Langkah demi Langkah:**
   - $i=2$ (`key=7`): Bandingkan dengan 9, geser 9 $\implies A = \mathbf{[7, 9, 5, 3, 1]}$ *(1 geser)*
   - $i=3$ (`key=5`): Geser 9, geser 7, sisipkan 5 $\implies A = \mathbf{[5, 7, 9, 3, 1]}$ *(2 geser)*
   - $i=4$ (`key=3`): Geser 9, geser 7, geser 5, sisipkan 3 $\implies A = \mathbf{[3, 5, 7, 9, 1]}$ *(3 geser)*
   - $i=5$ (`key=1`): Geser 9, geser 7, geser 5, geser 3, sisipkan 1 $\implies A = \mathbf{[1, 3, 5, 7, 9]}$ *(4 geser)*
   Total pergeseran $= 1 + 2 + 3 + 4 = 10$ operasi.

2. **Kompleksitas Waktu:**
   - **Best Case:** $\mathbf{\Theta(n)}$ (data sudah terurut menaik, loop dalam selalu langsung berhenti).
   - **Worst Case:** $\mathbf{\Theta(n^2)}$ (data terurut menurun/terbalik).
   - **Average Case:** $\mathbf{\Theta(n^2)}$ (data acak, rata-rata $i/2$ geser per iterasi).

3. **Pembuktian Kasus Terburuk pada Data Terbalik:**
   Ketika input terurut terbalik secara sempurna, pada setiap iterasi $i$, elemen `key` $= A[i]$ bernilai lebih kecil dari SEMUA elemen sebelumnya di sub-array $A[1 \dots i-1]$. Akibatnya kondisi loop dalam `A[j] > key` tidak pernah false lebih awal; seluruh $i-1$ elemen harus digeser ke kanan.
   Total operasi pergeseran adalah deret aritmetika:
   $$T(n) = \sum_{i=2}^n (i - 1) = 1 + 2 + \dots + (n - 1) = rac{n(n - 1)}{2} = rac{1}{2}n^2 - rac{1}{2}n = \mathbf{\Theta(n^2)}.$$

---

### Soal 8 (Pendalaman): Urgensi Efisiensi Algoritme vs Spesifikasi Perangkat Keras

**Soal:** Jelaskan mengapa peningkatan spesifikasi perangkat keras (hardware) tidak pernah mampu menolong algoritme yang lambat ketika dihadapkan pada pemrosesan data berskala besar. Sertakan analisis kuantitatif studi kasus Komputer A dan Komputer B!

**Cara menjawab:** Gunakan rumus FKAR: Sebutkan spesifikasi Komputer A ($10^9$ ops/detik, $2n^2$) vs Komputer B ($10^7$ ops/detik, $50n \lg n$) pada data $n = 10^7$. Hitung waktu nyata (2,3 hari vs 20 menit) dan berikan kesimpulan asimtotik.

**Contoh jawaban:**
Perangkat keras berkecepatan tinggi tidak mampu menahan lonjakan pertumbuhan fungsi berorde lambat karena laju pertumbuhan fungsi asimtotik ($O(n \log n)$ vs $O(n^2)$) mendominasi faktor konstanta hardware saat $n 	o \infty$.
- **Analisis Kuantitatif ($n = 10^7$ data):**
  - Komputer A ($10^9$ ops/dtk, Insertion Sort $2n^2$): $rac{2 	imes (10^7)^2}{10^9} = 200.000 	ext{ detik} pprox \mathbf{2,3 	ext{ hari}}$.
  - Komputer B ($10^7$ ops/dtk, Merge Sort $50n \log_2 n$): $rac{50 	imes 10^7 	imes 24}{10^7} pprox 1.200 	ext{ detik} = \mathbf{20 	ext{ menit}}$.
  - Komputer B yang 100x lebih lambat ternyata **166 kali lebih cepat selesai** berkat efisiensi algoritme.

---

### Soal 9 (Pendalaman): Pembuktian Induksi Matematika Deret Aritmetika

**Soal:** Buktikan dengan induksi matematika bahwa jumlah $n$ bilangan bulat positif pertama adalah $\sum_{i=1}^n i = rac{n(n+1)}{2}$ untuk semua $n \ge 1$!

**Cara menjawab:** Paparkan Basis Induksi untuk $n=1$, nyatakan Hipotesis Induksi untuk $n=k$, buktikan Langkah Induktif untuk $n=k+1$, dan tulis kesimpulan akhir.

**Contoh jawaban:**
1. **Basis Induksi ($n = 1$):** Ruas kiri $\sum_{i=1}^1 i = 1$. Ruas kanan $rac{1(1+1)}{2} = 1$. Basis terbukti benar ($1 = 1$).
2. **Hipotesis Induksi:** Asumsikan rumus benar untuk $n = k$, yaitu $\sum_{i=1}^k i = rac{k(k+1)}{2}$.
3. **Langkah Induksi ($n = k + 1$):**
   $$\sum_{i=1}^{k+1} i = \left(\sum_{i=1}^k iight) + (k + 1) = rac{k(k+1)}{2} + (k + 1) = (k + 1)\left(rac{k}{2} + 1ight) = rac{(k+1)(k+2)}{2}.$$
   Bentuk ini persis sama dengan rumus untuk $n = k + 1$.
Terbukti benar untuk semua bilangan bulat positif $n \ge 1$.

---

### Soal 10 (Pendalaman): Pembuktian Loop Invariant Algoritme Faktorial

**Soal:** Buktikan kebenaran algoritme iteratif penghitung faktorial berikut menggunakan framework tiga fase Loop Invariant:
```
Faktorial(n):
1: f = 1; i = 1
2: while i <= n:
3:     f = f * i
4:     i = i + 1
5: return f
```

**Cara menjawab:** Nyatakan invarian loop: Pada awal setiap iterasi while loop, $f = (i - 1)!$. Buktikan 3 fase: Inisialisasi, Pemeliharaan, dan Terminasi.

**Contoh jawaban:**
- **Invarian Loop:** Pada awal setiap iterasi loop, $f = (i - 1)!$.
1. **Inisialisasi:** Sebelum loop dimulai ($i=1, f=1$), $f = 1 = 0! = (1 - 1)!$. Invarian benar.
2. **Pemeliharaan:** Asumsikan invarian benar pada awal iterasi ($f = (i-1)!$). Selama iterasi, $f_{baru} = f 	imes i = (i-1)! 	imes i = i!$. Kemudian $i_{baru} = i + 1$. Maka $f_{baru} = (i_{baru} - 1)!$. Invarian terpelihara untuk iterasi berikutnya.
3. **Terminasi:** Loop berhenti saat $i = n + 1$. Berdasarkan invarian, $f = (i - 1)! = ((n + 1) - 1)! = n!$. Algoritme terbukti mengembalikan nilai $n!$ yang tepat.

---

### Soal 11 (Pendalaman): Pembuktian Formal Batas Atas Big-O

**Soal:** Buktikan secara formal menggunakan definisi batas atas bahwa fungsi $f(n) = 3n^2 + 5n + 7$ adalah $O(n^2)$! Tentukan nilai konstanta $c$ dan $n_0$ yang valid!

**Cara menjawab:** Tulis definisi formal Big-O: $\exists c > 0, n_0 \ge 1$ sehingga $orall n \ge n_0, f(n) \le c \cdot g(n)$. Gunakan teknik pertidaksamaan suku derajat rendah untuk menemukan pasangan $c$ dan $n_0$.

**Contoh jawaban:**
- **Definisi Formal:** $f(n) = O(n^2) \iff \exists c > 0, n_0 \ge 1$ sehingga $orall n \ge n_0, 3n^2 + 5n + 7 \le c \cdot n^2$.
- Untuk semua $n \ge 1$:
  - $5n \le 5n^2$
  - $7 \le 7n^2$
- Maka untuk $n \ge 1$:
  $$3n^2 + 5n + 7 \le 3n^2 + 5n^2 + 7n^2 = (3 + 5 + 7)n^2 = 15n^2.$$
- Pilih konstanta $c = 15$ dan $n_0 = 1$. Karena pertidaksamaan $3n^2 + 5n + 7 \le 15n^2$ berlaku untuk semua $n \ge 1$, terbukti secara formal bahwa $f(n) = O(n^2)$.

---

### Soal 12 (Pendalaman): Analisis Kompleksitas Deret Harmonis & Nested Loop

**Soal:** Analisislah kompleksitas waktu dari potongan kode berikut dan tunjukkan hubungannya dengan deret harmonis:
```c
int sum = 0;
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n / i; j++) {
        sum++;
    }
}
```

**Cara menjawab:** Ubah nested loop ke bentuk sigma ganda $\sum_{i=1}^n \sum_{j=1}^{\lfloor n/i floor} 1$. Keluarkan faktor $n$, hubungkan dengan deret harmonis $H_n = \sum 1/i = \ln n + \gamma$, dan simpulkan $\Theta(n \log n)$.

**Contoh jawaban:**
Total eksekusi operasi `sum++`:
$$T(n) = \sum_{i=1}^n \left\lfloor rac{n}{i} ightfloor pprox n \sum_{i=1}^n rac{1}{i}.$$
Suku $\sum_{i=1}^n rac{1}{i}$ adalah **Deret Harmonis** ($H_n$), yang aproksimasi integralnya adalah:
$$H_n = \ln n + \gamma + O(1/n) \implies \Theta(\log n).$$
Maka:
$$T(n) = n 	imes \Theta(\log n) = \mathbf{\Theta(n \log n)}.$$
Algoritme bukan $\Theta(n^2)$ karena batas inner loop menyusut drastis seiring membesarnya nilai $i$.

---

### Soal 13 (Pendalaman): Evaluasi Kelayakan Divisor Counting ($n \le 10^{12}$)

**Soal:** Sebuah sistem backend bertugas menghitung banyaknya bilangan pembagi (divisor) dari bilangan masif $n \le 10^{12}$ dengan batas waktu respon SLA 1 detik dan kapasitas prosesor $10^8$ ops/detik. Bandingkan metode naif $O(n)$ dengan metode berpasangan pembagi $O(\sqrt{n})$!

**Cara menjawab:** Gunakan framework FKAR: sebutkan sifat simetri pembagi di titik $\sqrt{n}$, hitung waktu naif $10^{12}/10^8 = 10.000$ detik (2,7 jam), dan waktu optimal $10^6/10^8 = 0,01$ detik.

**Contoh jawaban:**
- **Konsep:** Setiap pembagi $d$ dari $n$ selalu memiliki pasangan komplementer $n/d$. Titik temu simetri berada di $d = \sqrt{n}$. Cukup periksa rentang $1 \le d \le \lfloor\sqrt{n}floor$.
- **Metode Naif ($O(n)$):** Menguji semua angka $1 \dots 10^{12}$ butuh $10^{12}$ iterasi $\implies rac{10^{12}}{10^8} = 10.000 	ext{ detik} pprox \mathbf{2,77 	ext{ jam}}$ (Gagal SLA).
- **Metode Optimal ($O(\sqrt{n})$):** Hanya menguji $1 \dots \sqrt{10^{12}} = 10^6$ iterasi. Setiap kali $n \pmod d == 0$, tambahkan 2 faktor ($d$ dan $n/d$).
  Waktu: $rac{10^6}{10^8} = \mathbf{0,01 	ext{ detik}}$ (Lolos SLA dengan margin 99%).

---

### Soal 14 (Pendalaman): Resolusi Pohon Rekursif Subproblem Tak Simetris

**Soal:** Selesaikan relasi rekurensi $T(n) = T(n/4) + T(n/2) + c n^2$ menggunakan metode Pohon Rekursi (*Recursion Tree*)! Tentukan batas asimtotik ketat $\Theta$-nya!

**Cara menjawab:** Gambar pohon pemanggilan subproblem tak simetris, hitung total kerja level 0, level 1, dan level $i$. Tunjukkan bahwa deret per level membentuk deret geometri konvergen rasio $r = 5/16 < 1$, sehingga total didominasi simpul akar $\Theta(n^2)$.

**Contoh jawaban:**
- **Biaya per Level:**
  - Level 0 (Akar): $c n^2$.
  - Level 1 (Anak $n/4$ dan $n/2$): $c(n/4)^2 + c(n/2)^2 = cn^2(1/16 + 4/16) = c n^2 	imes rac{5}{16}$.
  - Level 2: $c n^2 	imes (rac{5}{16})^2$.
  - Level $i$: $c n^2 	imes (rac{5}{16})^i$.
- **Penjumlahan Total Biaya Seluruh Level:**
  Karena rasio $r = rac{5}{16} < 1$, biaya per level menyusut tajam secara geometri konvergen:
  $$T(n) = cn^2 \sum_{i=0}^\infty \left(rac{5}{16}ight)^i = cn^2 \left(rac{1}{1 - 5/16}ight) = rac{16}{11} cn^2 = \mathbf{\Theta(n^2)}.$$
Total waktu didominasi sepenuhnya oleh kerja pada simpul akar (*root-dominated*).

---

## D. Kesalahan Umum yang Harus Dihindari

| Kesalahan Umum | Akibat / Mengapa Fatal | Cara Menjawab yang Benar |
| :--- | :--- | :--- |
| **Lupa Evaluasi +1 pada Kondisi Loop** | Menulis frekuensi pengujian `while (i <= n)` sebanyak $n$ kali. Nilai ujian berkurang karena mengabaikan evaluasi saat kondisi false. | Selalu bedakan badan loop ($n$ kali) dan evaluasi kondisi ($n + 1$ kali). Jelaskan bahwa iterasi terminasi tetap menguji kondisi satu kali sebelum keluar. |
| **Menyamakan Notasi Big-O dengan Worst Case** | Menganggap $O$ hanya milik worst-case. Menunjukkan ketidakpahaman hakiki notasi matematika asimtotik. | Tegaskan bahwa Big-O adalah **batas atas asimtotik matematis** yang berlaku untuk fungsi apa pun (bisa worst-case, best-case, atau average-case). |
| **Mengabaikan Syarat Konstanta Master Theorem** | Memaksakan relasi rekurensi dengan pembagi variabel $a(n) = 2^n$ atau pembagi non-konstan ke Teorema Master. | Periksa syarat $a \ge 1$ dan $b > 1$ wajib berupa konstanta. Jika subproblem asimetris atau variabel, gunakan metode Recursion Tree atau substitusi. |
| **Salah Membedakan Kasus Teorema Master** | Mengira $T(n) = 3T(n/2) + n^2$ adalah Kasus 1, padahal $n^2$ tumbuh lebih cepat secara polinomial daripada $n^{\log_2 3} \approx n^{1.58}$. | Hitung $n^{\log_b a}$ terlebih dahulu, lalu bandingkan rasio pertumbuhan polinomial $n^\epsilon$. Pada contoh ini $n^2 = \Omega(n^{\log_2 3 + \epsilon})$ sehingga masuk Kasus 3. |
| **Melupakan Operator <= pada Merge Sort** | Menyebut Merge Sort pasti stabil tanpa merinci operator pembanding, sehingga kehilangan poin metodologis. | Jelaskan secara eksplisit bahwa stabilitas Merge Sort dijamin oleh operator $\le$ pada pembandingan sub-array kiri vs kanan, sehingga elemen kembar kiri selalu diprioritaskan. |
| **Lupa Biaya Pra-Pemrosesan Binary Search** | Menjawab Binary Search selalu lebih efisien daripada Sequential Search pada data acak yang belum terurut. | Paparkan trade-off: jika hanya 1 kali pencarian pada data tak terurut, biaya sorting $O(n \log n)$ jauh lebih mahal daripada 1 kali linear scan $O(n)$. |
| **Lupa Nilai Balik (Return) pada Rekursi** | Pada pseudocode pencarian nilai ekstrem rekursif, lupa menuliskan `return searchMax(...)`. Program mengembalikan nilai *garbage*. | Pastikan setiap cabang rekursif mengembalikan nilai (*return*) hasil pemanggilan fungsi anak hingga kembali ke caller awal. |

---

## E. Checklist 5 Menit Sebelum Kumpul

1. **Notasi Tepat:** Apakah jawaban meminta $O$ (batas atas), $\Omega$ (batas bawah), atau $\Theta$ (batas ketat)?
2. **Langkah Basis & Induksi:** Apakah pembuktian induksi memiliki basis induksi dan hipotesis yang jelas?
3. **Tiga Fase Loop Invariant:** Apakah jawaban mencakup *Initialization*, *Maintenance*, dan *Termination*?
4. **Basis Logaritma:** Pastikan menulis basis $\log_2 n$ atau $\lg n$, bukan $\log_{10} n$.
5. **Kondisi Khusus & Ekstrem:** Apakah asumsi data terurut seragam atau penanganan array kosong sudah dituliskan?
6. Jika kamu kehabisan waktu: tulis **poin rumus dan kompleksitas singkat** dulu, lengkapi penurunan nanti.

---

## Soal Latihan Mandiri (tanpa kunci)

1. Buktikan menggunakan induksi matematika bahwa $\sum_{k=1}^n k^2 = \frac{n(n + 1)(2n + 1)}{6}$ untuk semua $n \ge 1$.
2. Turunkan kompleksitas waktu kasus terburuk Quick Sort secara formal menggunakan metode substitusi jika diketahui $T(n) = T(n - 1) + cn$.
3. Diberikan algoritme perulangan bersarang bertingkat dengan inkremen $i *= 10$, turunkan fungsi $f(n)$ dan tentukan notasi Big-O akhirnya.
4. Jelaskan mekanisme hybrid sorting pada Timsort dan mengapa kombinasi Merge Sort dan Insertion Sort menjadi standar di Python dan Java.
5. Sebuah matriks 2D $m \times n$ hanya terurut pada masing-masing baris tanpa relasi antarbaris. Buktikan secara matematis mengapa kompleksitas pencariannya bernilai $O(m \log n)$.
