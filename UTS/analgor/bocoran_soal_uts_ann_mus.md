# BEDAH LENGKAP BOCORAN SOAL UTS ANALISIS ALGORITME
## Berdasarkan Pola Soal Dosen Annisa (Dr. Eng. Annisa) & Dosen MUS (Muslikh / Mustofa)

Dokumen ini membedah secara mendalam 7 arketipe soal yang menjadi pola baku dalam ujian tengah semester (UTS) mata kuliah Analisis Algoritme, lengkap dengan formulasi soal, tabel isian, penurunan matematis, tracing langkah demi langkah, serta tips penilaian dari dosen pembuat soal.

---

# BAGIAN 1: SOAL TIPE DOSEN ANN (Dr. Eng. Annisa, S.Kom., M.Kom.)
*Karakteristik: Menekankan fondasi matematika, komparasi kurva asimtotik, pembuktian kebenaran logika, dan analisis detail biaya eksekusi satuan waktu (step-count analysis).*

---

## SOAL 1: Menentukan Titik Potong Fungsi ($n_0$) & Analisis Efisiensi

### Deskripsi Soal:
Dua buah algoritme dirancang untuk menyelesaikan persoalan pemrosesan data:
- Algoritme $A$ membutuhkan waktu eksekusi $T_A(n) = 100n$ satuan waktu.
- Algoritme $B$ membutuhkan waktu eksekusi $T_B(n) = 2n^2$ satuan waktu.

**Pertanyaan:**
1. Tentukan nilai titik potong fungsi ($n_0$) di mana kedua algoritme memiliki performa yang sama ($T_A(n_0) = T_B(n_0)$)!
2. Tentukan rentang nilai masukan $n$ di mana Algoritme $A$ lebih efisien dibanding Algoritme $B$, dan sebaliknya!
3. Jelaskan mengapa perbandingan asimtotik ($O(n)$ vs $O(n^2)$) baru bermakna praktis ketika ukuran masukan $n > n_0$!

---

### Kunci Jawaban Model & Pembahasan:

#### 1. Menentukan Titik Potong ($n_0$):
Persamaan titik potong diperoleh dengan menyamakan fungsi waktu kedua algoritme:
$$T_A(n) = T_B(n)$$
$$100n = 2n^2$$

Bagi kedua ruas dengan $n$ (dengan asumsi ukuran data masukan $n > 0$):
$$100 = 2n \implies n = \frac{100}{2} = 50$$

Jadi, titik potong fungsi berada pada **$n_0 = 50$**, di mana kedua algoritme sama-sama membutuhkan:
$$T_A(50) = 100 \times 50 = 5.000 \text{ satuan waktu}$$
$$T_B(50) = 2 \times (50)^2 = 2 \times 2.500 = 5.000 \text{ satuan waktu}$$

#### 2. Rentang Efisiensi Algoritme:
- **Untuk $1 \le n < 50$:**
  Algoritme $B$ ($2n^2$) **LEBIH EFISIEN** daripada Algoritme $A$ ($100n$).
  *Contoh:* Untuk $n = 10$:
  - $T_A(10) = 100(10) = 1.000$ satuan waktu.
  - $T_B(10) = 2(10^2) = 200$ satuan waktu (Algoritme B 5x lebih cepat).
- **Untuk $n = 50$:**
  Kedua algoritme memiliki performa seimbang ($5.000$ satuan waktu).
- **Untuk $n > 50$:**
  Algoritme $A$ ($100n$) **LEBIH EFISIEN** daripada Algoritme $B$ ($2n^2$).
  *Contoh:* Untuk $n = 100$:
  - $T_A(100) = 100(100) = 10.000$ satuan waktu.
  - $T_B(100) = 2(100^2) = 20.000$ satuan waktu (Algoritme A 2x lebih cepat).
  *Contoh Ekstrem:* Untuk $n = 10.000$:
  - $T_A(10^4) = 10^6$ satuan waktu.
  - $T_B(10^4) = 2 \times 10^8$ satuan waktu (Algoritme A **200 kali lebih cepat**).

#### 3. Penjelasan Makna Asimtotik:
Konsep notasi asimtotik ($O, \Omega, \Theta$) mengabaikan faktor konstanta pengali (seperti angka $100$ pada $T_A$ atau $2$ pada $T_B$) karena fokus utamanya adalah laju pertumbuhan (*rate of growth*) saat ukuran data masukan membesar menuju tak hingga ($n \to \infty$). Nilai $n_0$ merupakan **ambang batas (threshold)** transisi di mana dominasi suku fungsi derajat tinggi ($n^2$) mulai mengalahkan konstanta besar pada fungsi derajat rendah ($100n$). Sebelum mencapai $n_0$, konstanta mendominasi; setelah melampaui $n_0$, bentuk kurva asimtotik yang menentukan segalanya.

---

## SOAL 2: Komparasi Kinerja Asimtotik $T_A(n)$ vs $T_B(n)$ (Mana yang Lebih Baik)

### Deskripsi Soal:
Diberikan dua algoritme dengan fungsi kompleksitas waktu terburuk:
- Algoritme 1: $T_1(n) = 2^{n}$
- Algoritme 2: $T_2(n) = 1000 n^3$

**Pertanyaan:**
1. Manakah algoritme yang lebih baik secara asimtotik? Buktikan menggunakan uji limit rasio fungsi $\lim_{n \to \infty} \frac{T_1(n)}{T_2(n)}$!
2. Jika Anda seorang perancang perangkat lunak yang hanya memproses masukan kecil berukuran $n \le 10$, algoritme mana yang akan Anda pilih? Berikan alasan kuantitatifnya!
3. Jika sistem ditingkatkan untuk memproses $n = 100$, apa yang terjadi pada Algoritme 1?

---

### Kunci Jawaban Model & Pembahasan:

#### 1. Pembuktian Asimtotik via Uji Limit:
Kita hitung rasio pertumbuhan kedua fungsi saat $n \to \infty$:
$$L = \lim_{n \to \infty} \frac{T_1(n)}{T_2(n)} = \lim_{n \to \infty} \frac{2^n}{1000 n^3}$$

Terapkan aturan L'Hôpital (turunkan pembilang dan penyebut terhadap $n$) sebanyak 3 kali:
- Turunan ke-1: $\lim_{n \to \infty} \frac{2^n \ln 2}{3000 n^2}$
- Turunan ke-2: $\lim_{n \to \infty} \frac{2^n (\ln 2)^2}{6000 n}$
- Turunan ke-3: $\lim_{n \to \infty} \frac{2^n (\ln 2)^3}{6000} = \infty$

Karena limit bernilai $\infty$, fungsi eksponensial $2^n$ tumbuh jauh lebih cepat tak hingga dibanding polinomial $n^3$.
Secara asimtotik:
$$T_2(n) = O(T_1(n)) \quad \text{dan} \quad T_1(n) = \Omega(T_2(n))$$
**Kesimpulan:** Secara asimtotik, **Algoritme 2 ($1000 n^3$) JAUH LEBIH BAIK** daripada Algoritme 1 ($2^n$).

#### 2. Analisis Kasus Masukan Kecil ($n \le 10$):
Mari kita evaluasi kuantitatif untuk $n = 10$:
- Algoritme 1: $T_1(10) = 2^{10} = 1.024$ operasi dasar.
- Algoritme 2: $T_2(10) = 1000 \times (10)^3 = 1000 \times 1000 = 1.000.000$ operasi dasar.

**Rekomendasi:** Untuk $n \le 10$, kita memilih **Algoritme 1 ($2^n$)**, karena berjalan hampir **1.000 kali lebih cepat** daripada Algoritme 2 pada rentang masukan kecil ini akibat konstanta pengali 1.000 yang sangat membebani Algoritme 2.

#### 3. Dampak Peningkatan Skala ke $n = 100$:
- Algoritme 2: $T_2(100) = 1000 \times (100)^3 = 1000 \times 10^6 = 10^9$ operasi dasar.
  Pada prosesor $10^9$ ops/detik, ini selesai dalam **1 detik**.
- Algoritme 1: $T_1(100) = 2^{100} \approx 1,267 \times 10^{30}$ operasi dasar.
  Waktu eksekusi: $\frac{1,267 \times 10^{30}}{10^9} \approx 1,267 \times 10^{21} \text{ detik} \approx \mathbf{4 \times 10^{13} \text{ tahun}}$ (jutaan kali umur alam semesta!).
  Algoritme 1 mengalami kelumpuhan total (*intractable*).

---

## SOAL 3: Potongan Kode: Tujuan, Melengkapi Kode Kosong, & Kompleksitas

### Deskripsi Soal:
Diberikan potongan algoritme berikut:

```pascal
Algorithm Misteri(A, n)
Input: Array A berukuran n elemen [1 .. n]
Output: Suatu nilai numerik hasil komputasi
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

**Pertanyaan:**
1. Potongan kode algoritme di atas bertujuan untuk menghitung/menyelesaikan apa?
2. Lengkapi bagian kode kosong pada baris 4, baris 6, dan baris 8 agar algoritme berfungsi dengan benar!
3. Analisislah kompleksitas waktu terburuk (*worst-case*) dan terbaik (*best-case*) dari algoritme tersebut dalam notasi Big-O/Theta!

---

### Kunci Jawaban Model & Pembahasan:

#### 1. Tujuan Algoritme:
Algoritme `Misteri` bertujuan untuk **menghitung banyaknya elemen unik (distinct elements / tidak ada duplikasi)** dalam array $A$. Mekanismenya: untuk setiap elemen $A[i]$, algoritme memeriksa apakah elemen tersebut sudah pernah muncul pada indeks sebelumnya ($1$ hingga $i-1$). Jika belum pernah muncul sebelumnya (`found = false`), maka `total` elemen unik ditambah 1.

#### 2. Melengkapi Kode Kosong:
- **Baris 4 [KOSONG 1]:** `i - 1`
  *Penjelasan:* Inner loop memeriksa elemen-elemen sebelum posisi $i$ (dari indeks $1$ sampai $i-1$) untuk mendeteksi apakah $A[i]$ merupakan duplikat dari elemen terdahulu.
- **Baris 6 [KOSONG 2]:** `true`
  *Penjelasan:* Jika ditemukan $A[i] = A[j]$ untuk suatu $j < i$, artinya elemen tersebut sudah pernah muncul, maka variabel bendera diset `found ← true`.
- **Baris 8 [KOSONG 3]:** `total + 1`
  *Penjelasan:* Jika tidak ditemukan kembaran di elemen sebelumnya, tambahkan 1 ke akumulator penghitung elemen unik.

Kode lengkap yang benar:
```pascal
1: total ← 0
2: for i ← 1 to n do
3:     found ← false
4:     for j ← 1 to i - 1 do
5:         if A[i] = A[j] then
6:             found ← true
7:     if found = false then
8:         total ← total + 1
9: return total
```

#### 3. Analisis Kompleksitas Waktu:
- **Operasi Dasar:** Pembandingan kesamaan elemen `A[i] = A[j]` pada baris 5.
- Inner loop selalu berjalan dari $j = 1$ hingga $i - 1$.
- Total pembandingan pada baris 5:
  $$T(n) = \sum_{i=1}^n \sum_{j=1}^{i-1} 1 = \sum_{i=1}^n (i - 1) = 0 + 1 + 2 + \dots + (n - 1) = \frac{n(n - 1)}{2} = \frac{1}{2}n^2 - \frac{1}{2}n$$
- Karena tidak ada perintah `break` pada inner loop saat `found ← true`, inner loop selalu dieksekusi sebanyak $i - 1$ kali pada SEMUA kondisi masukan (baik elemen unik semua, maupun elemen kembar semua).
- Oleh karena itu:
  - **Best-case Time Complexity:** $\mathbf{\Theta(n^2)}$
  - **Worst-case Time Complexity:** $\mathbf{\Theta(n^2)}$
  - **Average-case Time Complexity:** $\mathbf{\Theta(n^2)}$
  - **Space Complexity:** $\mathbf{\Theta(1)}$ (hanya menggunakan variabel bantu `total`, `i`, `j`, `found`).

---

## SOAL 4: Analisis Biaya Satuan Waktu Baris demi Baris (Step-Count Analysis)

### Deskripsi Soal:
Diberikan algoritme perhitungan rata-rata array berikut:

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

**Pertanyaan:**
1. Isilah tabel analisis biaya satuan waktu (*cost*) dan frekuensi eksekusi (*times*) untuk setiap baris kode di atas!
2. Turunkan fungsi total waktu $T(n)$ sebagai kombinasi linier dari biaya satuan waktu!
3. Nyatakan kompleksitas asimtotik hasil perhitungan dalam notasi $\Theta$!
4. Jelaskan mengapa pada Baris 3 frekuensi eksekusinya adalah $(n + 1)$ dan bukan $n$!

---

### Kunci Jawaban Model & Pembahasan:

#### 1. Tabel Biaya Satuan Waktu dan Frekuensi Eksekusi:

| Baris Kode | Instruksi | Biaya Satuan Waktu (*Cost*) | Frekuensi Eksekusi (*Times*) | Total Biaya Baris |
| :---: | :--- | :---: | :---: | :---: |
| 1 | `float sum = 0;` | $c_1$ | $1$ | $c_1 \times 1$ |
| 2 | `int i = 0;` | $c_2$ | $1$ | $c_2 \times 1$ |
| 3 | `while (i < n)` | $c_3$ | $n + 1$ | $c_3(n + 1)$ |
| 4 | `sum = sum + A[i];` | $c_4$ | $n$ | $c_4 \cdot n$ |
| 5 | `i = i + 1;` | $c_5$ | $n$ | $c_5 \cdot n$ |
| 6 | `float rerata = sum / n;`| $c_6$ | $1$ | $c_6 \times 1$ |
| 7 | `return rerata;` | $c_7$ | $1$ | $c_7 \times 1$ |

#### 2. Penurunan Fungsi Total Waktu $T(n)$:
$$T(n) = c_1(1) + c_2(1) + c_3(n + 1) + c_4(n) + c_5(n) + c_6(1) + c_7(1)$$

Kelompokkan suku-suku yang mengandung variabel $n$ dan suku-suku konstanta:
$$T(n) = (c_3 + c_4 + c_5)n + (c_1 + c_2 + c_3 + c_6 + c_7)$$

Misalkan:
- $a = (c_3 + c_4 + c_5)$
- $b = (c_1 + c_2 + c_3 + c_6 + c_7)$

Maka bentuk umum fungsi waktu eksekusi adalah:
$$T(n) = an + b$$

#### 3. Kompleksitas Asimtotik:
Karena $a > 0$ dan suku tertinggi berderajat 1, maka:
$$T(n) = \mathbf{\Theta(n)}$$

#### 4. Penjelasan Frekuensi Eksekusi Baris 3 adalah $(n + 1)$:
Perulangan `while (i < n)` memeriksa kondisi kebenaran sebanyak:
- $n$ kali saat kondisi bernilai **BENAR (TRUE)** untuk $i = 0, 1, 2, \dots, n - 1$. Pada setiap kondisi benar ini, badan perulangan (baris 4 dan 5) dieksekusi.
- **1 kali tambahan saat kondisi bernilai SALAH (FALSE)**, yaitu saat $i = n$. Pemeriksaan evaluasi kondisi ini **tetap harus dilakukan oleh CPU** untuk memutuskan penghentian perulangan (*loop termination*).
Total pemeriksaan kondisi = $n + 1$ kali. Ini adalah jebakan ujian yang sangat sering menguji ketelitian mahasiswa!

---

# BAGIAN 2: SOAL TIPE DOSEN MUS (Muslikh / Mustofa)
*Karakteristik: Format tabel terstruktur Teorema Master, penelusuran step-by-step Insertion Sort, tracing searching, dan pembuktian matematis degenerasi kasus terburuk.*

---

## SOAL 5: Tabel Master Theorem Lengkap

### Deskripsi Soal:
Lengkapilah tabel penyelesaian relasi rekurensi di bawah ini menggunakan **Teorema Master** CLRS:
Bentuk umum relasi rekurensi divide and conquer:
$$T(n) = a T\left(\frac{n}{b}\right) + f(n)$$
dengan nilai dasar $T(1) = \Theta(1)$.

Isilah kolom: Nilai $a$, Nilai $b$, Fungsi $f(n)$, Nilai $n^{\log_b a}$, Perbandingan $f(n)$ vs $n^{\log_b a}$, Kasus Teorema Master (Kasus 1, 2, atau 3), dan Solusi Asimtotik $T(n)$!

---

### Kunci Jawaban Model (Tabel Lengkap):

| No | Persamaan Rekurensi $T(n)$ | $a$ | $b$ | $f(n)$ | $n^{\log_b a}$ | Perbandingan $f(n)$ vs $n^{\log_b a}$ | Kasus Master | Solusi Asimtotik $T(n)$ |
| :-: | :--- | :-: | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | $T(n) = 4T(n/2) + n$ | $4$ | $2$ | $n$ | $n^{\log_2 4} = n^2$ | $f(n) = O(n^{2 - \epsilon})$ dengan $\epsilon = 1$ ($f(n)$ lebih lambat secara polinomial) | **Kasus 1** | $\mathbf{\Theta(n^2)}$ |
| 2 | $T(n) = 2T(n/2) + n$ (Merge Sort) | $2$ | $2$ | $n$ | $n^{\log_2 2} = n^1$ | $f(n) = \Theta(n^{\log_b a})$ (tumbuh setara) | **Kasus 2** | $\mathbf{\Theta(n \log n)}$ |
| 3 | $T(n) = T(n/2) + 1$ (Binary Search) | $1$ | $2$ | $1 = n^0$ | $n^{\log_2 1} = n^0 = 1$ | $f(n) = \Theta(n^{\log_b a})$ (tumbuh setara) | **Kasus 2** | $\mathbf{\Theta(\log n)}$ |
| 4 | $T(n) = 3T(n/4) + n^2$ | $3$ | $4$ | $n^2$ | $n^{\log_4 3} \approx n^{0.793}$ | $f(n) = \Omega(n^{\log_4 3 + \epsilon})$ dengan $\epsilon \approx 1.2$ ($f(n)$ lebih cepat polinomial) & $3(n/4)^2 = \frac{3}{16}n^2 \le c n^2$ | **Kasus 3** | $\mathbf{\Theta(n^2)}$ |
| 5 | $T(n) = 8T(n/2) + n^3$ | $8$ | $2$ | $n^3$ | $n^{\log_2 8} = n^3$ | $f(n) = \Theta(n^{\log_b a})$ | **Kasus 2** | $\mathbf{\Theta(n^3 \log n)}$ |
| 6 | $T(n) = 9T(n/3) + n$ | $9$ | $3$ | $n$ | $n^{\log_3 9} = n^2$ | $f(n) = O(n^{2 - 1})$ | **Kasus 1** | $\mathbf{\Theta(n^2)}$ |
| 7 | $T(n) = 2T(n/2) + n \log n$ | $2$ | $2$ | $n \log n$ | $n^{\log_2 2} = n$ | $f(n)$ lebih besar dari $n$, tetapi **bukan secara polinomial** ($n \log n / n = \log n \ne n^\epsilon$). Gunakan Teorema Master Diperluas: $f(n) = \Theta(n \log^k n)$ dengan $k=1$. | **Kasus 2 (Ext)** | $\mathbf{\Theta(n \log^2 n)}$ |

*Tips Ujian Dosen MUS:* Pada Kasus 3, jangan lupa sebutkan **kondisi regularitas**: $a f(n/b) \le c f(n)$ untuk suatu konstanta $c < 1$ dan $n$ cukup besar.

---

## SOAL 6: Algoritme Searching: Tracing & Analisis Komparatif

### Deskripsi Soal:
Diberikan array terurut berisi 15 elemen:
$$A = [2, 5, 8, 12, 16, 23, 38, 45, 56, 67, 78, 82, 89, 94, 99]$$
Indeks array dimulai dari $1$ hingga $15$. Kita ingin mencari nilai target $x = 82$.

**Pertanyaan:**
1. Lakukan penelusuran (*tracing*) langkah demi langkah menggunakan **Binary Search** dengan melengkapi tabel: Iterasi, nilai `low`, `high`, `mid`, `A[mid]`, dan aksi perbandingan!
2. Jika pencarian menggunakan **Interpolation Search**, hitung indeks probe pertama ($pos$) menggunakan rumus interpolasi!
3. Jelaskan kelebihan dan kelemahan Interpolation Search dibandingkan Binary Search, serta kapan Interpolation Search mengalami performa terburuk $O(n)$!

---

### Kunci Jawaban Model & Pembahasan:

#### 1. Tracing Binary Search (Target $x = 82$):
Rumus titik tengah: $mid = \lfloor (low + high) / 2 \rfloor$.

| Iterasi | `low` | `high` | `mid` | `A[mid]` | Perbandingan ($x$ vs $A[mid]$) | Aksi / Pembaruan Rentang |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **1** | $1$ | $15$ | $\lfloor(1+15)/2\rfloor = 8$ | $A[8] = 45$ | $82 > 45$ | Target lebih besar $\implies low = mid + 1 = 9$ |
| **2** | $9$ | $15$ | $\lfloor(9+15)/2\rfloor = 12$ | $A[12] = 82$ | $82 = 82$ | **Kunci Ditemukan!** Kembalikan indeks $12$. |

Pencarian selesai hanya dalam **2 iterasi** pembandingan.

#### 2. Probe Pertama Interpolation Search:
Rumus perkiraan posisi probe:
$$pos = low + \left\lfloor \frac{x - A[low]}{A[high] - A[low]} \times (high - low) \right\rfloor$$

Pada langkah awal: $low = 1, high = 15, x = 82$.
- $A[low] = A[1] = 2$
- $A[high] = A[15] = 99$

Hitung pecahan interpolasi:
$$\frac{82 - 2}{99 - 2} = \frac{80}{97} \approx 0,8247$$

Hitung posisi:
$$pos = 1 + \lfloor 0,8247 \times (15 - 1) \rfloor = 1 + \lfloor 0,8247 \times 14 \rfloor = 1 + \lfloor 11,546 \rfloor = 1 + 11 = 12$$

Periksa nilai pada probe pertama:
$$A[12] = 82 = x$$
Interpolation Search langsung menemukan elemen target hanya dalam **1 kali probe**!

#### 3. Analisis Komparatif & Kasus Terburuk Interpolation Search:
- **Kelebihan Interpolation Search:** Pada data yang terdistribusi seragam (*uniform distribution*), kompleksitas waktu rata-rata mencapai $\mathbf{O(\log \log n)}$, jauh lebih cepat dibanding Binary Search ($O(\log n)$). Pada 1 milyar data seragam ($n = 10^9$), Binary Search butuh $\approx 30$ probe, sedangkan Interpolation Search hanya butuh $\approx 5$ probe.
- **Kelemahan & Kasus Terburuk $O(n)$:**
  Interpolation Search **sangat sensitif terhadap distribusi data**. Jika data terdistribusi secara eksponensial (misal: $A = [1, 2, 4, 8, 16, \dots, 2^n]$) atau terdapat pencilan (*outlier*) raksasa pada ujung data, rumus pecahan interpolasi menghasilkan nilai mendekati 0 atau 1. Akibatnya, setiap langkah probe hanya memotong ruang pencarian sebesar 1 elemen. Algoritme terdegenerasi menjadi **pencarian sekuensial dengan kompleksitas $O(n)$**.
  Sebaliknya, **Binary Search selalu menjamin $O(\log n)$** dalam kondisi distribusi data apa pun.

---

## SOAL 7: Insertion Sort: Tracing Matriks/Larik, Analisis Kasus, & Pembuktian Worst Case

### Deskripsi Soal:
Diberikan larik $A$ berikut:
$$A = [9, 7, 5, 3, 1]$$

**Pertanyaan:**
1. Lakukan penelusuran (*tracing*) langkah demi langkah pengurutan larik $A$ secara menaik (*ascending*) menggunakan **Insertion Sort**! Tunjukkan nilai `key`, pergeseran elemen pada inner loop, dan kondisi array setelah setiap iterasi luar ($i = 2$ sampai $n$)!
2. Jelaskan kompleksitas waktu Insertion Sort untuk:
   - Kasus Terbaik (*Best Case*)
   - Kasus Terburuk (*Worst Case*)
   - Kasus Rata-rata (*Average Case*)
3. **Kapan kondisi Insertion Sort mengalami worst-case dan KENAPA secara matematis dan prosedural bisa terjadi demikian?**

---

### Kunci Jawaban Model & Pembahasan:

#### 1. Tracing Step-by-Step Insertion Sort:
Kondisi awal: $A = [9, 7, 5, 3, 1]$ dengan $n = 5$.

- **Iterasi $i = 2$ (`key = 7`):**
  - Bandingkan `key (7)` dengan $A[1] = 9$. Karena $9 > 7$, geser $9$ ke kanan: $A[2] \leftarrow 9$.
  - Selesai loop dalam, sisipkan `key`: $A[1] \leftarrow 7$.
  - Kondisi Array: $\mathbf{[7, 9, 5, 3, 1]}$ *(1 pergeseran)*

- **Iterasi $i = 3$ (`key = 5`):**
  - Bandingkan `key (5)` dengan $A[2] = 9$. Karena $9 > 5$, geser $9$: $A[3] \leftarrow 9$.
  - Bandingkan `key (5)` dengan $A[1] = 7$. Karena $7 > 5$, geser $7$: $A[2] \leftarrow 7$.
  - Sisipkan `key`: $A[1] \leftarrow 5$.
  - Kondisi Array: $\mathbf{[5, 7, 9, 3, 1]}$ *(2 pergeseran)*

- **Iterasi $i = 4$ (`key = 3`):**
  - Bandingkan `key (3)` dengan $A[3] = 9 \implies$ geser $9$: $A[4] \leftarrow 9$.
  - Bandingkan `key (3)` dengan $A[2] = 7 \implies$ geser $7$: $A[3] \leftarrow 7$.
  - Bandingkan `key (3)` dengan $A[1] = 5 \implies$ geser $5$: $A[2] \leftarrow 5$.
  - Sisipkan `key`: $A[1] \leftarrow 3$.
  - Kondisi Array: $\mathbf{[3, 5, 7, 9, 1]}$ *(3 pergeseran)*

- **Iterasi $i = 5$ (`key = 1`):**
  - Bandingkan `key (1)` dengan $A[4] = 9 \implies$ geser $9$: $A[5] \leftarrow 9$.
  - Bandingkan `key (1)` dengan $A[3] = 7 \implies$ geser $7$: $A[4] \leftarrow 7$.
  - Bandingkan `key (1)` dengan $A[2] = 5 \implies$ geser $5$: $A[3] \leftarrow 5$.
  - Bandingkan `key (1)` dengan $A[1] = 3 \implies$ geser $3$: $A[2] \leftarrow 3$.
  - Sisipkan `key`: $A[1] \leftarrow 1$.
  - Kondisi Array: $\mathbf{[1, 3, 5, 7, 9]}$ *(4 pergeseran)*

Total pergeseran elemen $= 1 + 2 + 3 + 4 = 10$ kali. Array terurut sempurna!

#### 2. Kompleksitas Waktu Insertion Sort:
1. **Best Case:** $\mathbf{\Theta(n)}$
   - Terjadi saat data **sudah terurut menaik** ($A[1] \le A[2] \le \dots \le A[n]$).
   - Pada setiap iterasi $i$, pembandingan $A[i-1] \le key$ langsung bernilai salah pada pemeriksaan pertama. Inner loop berhenti seketika tanpa melakukan pergeseran. Total pembandingan $= n - 1$.
2. **Worst Case:** $\mathbf{\Theta(n^2)}$
   - Terjadi saat data **terurut terbalik (menurun/descending)**.
3. **Average Case:** $\mathbf{\Theta(n^2)}$
   - Terjadi pada susunan data acak. Rata-rata elemen baru disisipkan di tengah-tengah sub-array terurut, membutuhkan sekitar $i/2$ pergeseran per iterasi.
   - Total operasi: $\sum_{i=2}^n \frac{i}{2} \approx \frac{n^2}{4} = \Theta(n^2)$.

#### 3. Kapan Kondisi Worst-Case Terjadi dan KENAPA Bisa Begitu?
- **Kondisi Pemicu:**
  Worst case Insertion Sort terjadi ketika **larik masukan berada dalam susunan terurut terbalik secara sempurna (descending order)** terhadap urutan target (ascending).
- **Alasan Prosedural & Mekanisme Internal:**
  Pada setiap iterasi luar ke-$i$, sub-array di sebelah kiri $A[1 \dots i-1]$ sudah berstatus terurut menaik, namun seluruh elemen di dalamnya berharga **LEBIH BESAR** daripada elemen baru yang sedang diproses (`key = A[i]`).
  Akibatnya:
  1. Kondisi pengujian inner loop `while (j > 0 and A[j] > key)` **TIDAK PERNAH bernilai False lebih awal**.
  2. Algoritme terpaksa menelusuri mundur dari indeks $i-1$ hingga indeks $1$ tanpa henti.
  3. Setiap elemen di sub-array kiri harus digeser satu slot ke kanan ($A[j+1] \leftarrow A[j]$), sebanyak tepat $(i - 1)$ pergeseran.
- **Penurunan Matematis Deret:**
  Total operasi pergeseran adalah jumlahan deret aritmetika bilangan bulat dari $1$ hingga $n-1$:
  $$T(n) = \sum_{i=2}^n (i - 1) = 1 + 2 + 3 + \dots + (n - 1) = \frac{(n - 1) \cdot n}{2} = \frac{1}{2}n^2 - \frac{1}{2}n$$
  Karena suku berderajat tertinggi adalah kuadratik ($n^2$), maka:
  $$T(n) = \mathbf{\Theta(n^2)}$$
  Inilah pembuktian matematis mengapa Insertion Sort mengalami degradasi kinerja paling parah saat data masukan terbalik.
