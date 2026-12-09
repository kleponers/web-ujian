# Kuliah 5: Analisis Algoritme Rekursif dan Relasi Rekurensi (Recurrence)

---

## 1. Konsep Dasar & Struktur Fungsi Rekursif

- **Definisi:** Paradigma dekomposisi masalah kompleks menjadi rantai sub-masalah (*subproblems*) yang identik dengan ukuran lebih kecil, memanggil dirinya sendiri hingga mencapai kondisi terminasi.
- **Contoh Klasik:** Faktorial, FPB / Algoritme Euclid, Menara Hanoi.
- **2 Komponen Struktur Wajib:**
  1. **Langkah Basis (*Base Step*):** Kondisi terminasi eksplisit tanpa pemanggilan diri sendiri (titik henti ekspansi rekursif). Mencegah *infinite recursion* / *stack overflow*.
  2. **Langkah Rekursif (*Recursive Step*):** Memanggil kembali dirinya sendiri dengan argumen/ukuran masalah yang tereduksi.
- **Relasi Iteratif vs Rekursif:** Seluruh algoritma iteratif dapat diubah menjadi rekursif. Namun sebaliknya, terdapat fungsi rekursif yang **tidak dapat** diubah ke perulangan iteratif sederhana tanpa bantuan struktur data stack manual, contohnya **Fungsi Ackermann** ($A(4,2)$ menghasilkan puluhan ribu digit angka).

---

## 2. Implementasi & Analisis Logika Rekursif Terapan

### A. Perkalian ($a \times b$) via Penjumlahan
```c
int multiply(int a, int b) {
    if (b == 0) return 0;
    else return a + multiply(a, b - 1);
}
```
- Basis: $b = 0 \implies 0$. Rekursi: akumulasi $a$ sebanyak $b$ kali via reduksi $b \to b-1$.

### B. Pemangkatan ($a^b$) via Perkalian
```c
int power(int a, int b) {
    if (b == 0) return 1;
    else return a * power(a, b - 1);
}
```
- Basis: $b = 0 \implies 1$ ($a^0 = 1$). Rekursi: perkalian $a$ sebanyak $b$ kali.

### C. Jumlah Digit Bilangan Bulat
```c
int hitungDigit(int n) {
    if (n == 0) return 0;
    else return (n % 10) + hitungDigit(n / 10);
}
```
- $n \% 10$ mengambil digit terakhir; $n / 10$ memotong digit terakhir untuk rekursi berikutnya.

### D. Pencarian Elemen Maksimum dalam Array
```c
int searchMax(int numbers[], int max, int n) {
    if (n == 0) return max;
    else {
        if (numbers[n - 1] > max) max = numbers[n - 1];
        return searchMax(numbers, max, n - 1);
    }
}
```
- **Catatan Implementasi Kritis:** Pemanggilan rekursif non-void **wajib** menyertakan kata kunci `return` (`return searchMax(...)`). Jika tidak, nilai maksimum di *deepest call stack* tidak akan diteruskan kembali ke pemanggil utama (mengembalikan *garbage value*).

---

## 3. Formulasi Relasi Rekurensi $T(n)$

$$T(n) = a T(n/b) + f(n)$$
- $n/b$: Ukuran masing-masing subproblem ($b$ = faktor pembagi input pada fase *Divide*).
- $a$: Jumlah pemanggilan rekursif (*recursive calls*) pada setiap tahap.
- $f(n)$: Total biaya ekstra pada fase *Divide* dan *Combine*.

### Studi Kasus 1: Binary Search
- Pembagian data: Dibagi dua ($b = 2$).
- Pencarian berlanjut: Hanya ke salah satu cabang ($a = 1$).
- Usaha ekstra $f(n)$: Hitung nilai tengah & bandingkan ($O(1)$) + Combine ($0$) $\implies f(n) = 1$.
- **Relasi Rekurensi:** $T(n) = T(n/2) + 1$

### Studi Kasus 2: Merge Sort
- Pembagian data: Dibagi dua ($b = 2$).
- Pencarian berlanjut: Kedua cabang harus diurutkan ($a = 2$).
- Usaha ekstra $f(n)$: Divide $O(1)$ + Combine (`merge` membandingkan maksimal $n-1$ elemen $\implies O(n)$) $\implies f(n) = n$.
- **Relasi Rekurensi:** $T(n) = 2T(n/2) + n$

---

## 4. Metode Penyelesaian Relasi Rekurensi

Terdapat 3 metode matematis utama:

### 1. Teknik Substitusi (*Guess and Check*)
Menebak bentuk batas atas Big-O terlebih dahulu, kemudian membuktikannya menggunakan induksi matematika. Sangat berguna untuk rekurensi non-simetris atau saat Master Theorem tidak berlaku.

### 2. Teknik Pohon Rekursif (*Recursion Tree*)
Memvisualisasikan alur rekursi ke struktur *tree*, menghitung *cost* per level, lalu menjumlahkan seluruh level via deret.
- **Keunggulan Utama:** Sangat ampuh menyelesaikan rekurensi subproblem **tak simetris** (tidak bisa diselesaikan Master Theorem).

#### Studi Kasus: $T(n) = T(n/4) + T(n/2) + cn^2$
- **Level 0 (Root):** $cn^2$
- **Level 1:** $c(n/4)^2 + c(n/2)^2 = \frac{cn^2}{16} + \frac{cn^2}{4} = \frac{5}{16} cn^2$
- **Level 2:** $(\frac{5}{16})^2 cn^2$
- **Pola deret geometri tak hingga ($a = cn^2, r = 5/16$):**
  $$S_\infty = \frac{a}{1 - r} = \frac{cn^2}{1 - 5/16} = \frac{16}{11} cn^2 \implies \mathbf{O(n^2)}$$
- **Mengapa ditulis $O(n^2)$ bukan $\Theta(n^2)$?** Karena deret tak hingga mengevaluasi batas atas (*upper bound*); cabang pohon yang pendek ($n/4$) akan berhenti lebih cepat dibanding cabang panjang ($n/2$).

---

### 3. Teknik Teorema Master (*Master Theorem*)

Bentuk umum: $T(n) = a T(n/b) + f(n)$ dengan $a \ge 1$ dan $b > 1$.
Bandingkan $f(n)$ dengan nilai ambang $n^{\log_b a}$:
- **Kasus 1:** $f(n) = O(n^{\log_b a - \epsilon}) \implies T(n) = \Theta(n^{\log_b a})$ (Didominasi daun / *leaves*).
- **Kasus 2:** $f(n) = \Theta(n^{\log_b a}) \implies T(n) = \Theta(n^{\log_b a} \log n)$ (Biaya merata di tiap level).
- **Kasus 3:** $f(n) = \Omega(n^{\log_b a + \epsilon})$ dan memenuhi *regularity condition* $a f(n/b) \le c f(n) \implies T(n) = \Theta(f(n))$ (Didominasi akar / *root*).

#### 5 Latihan Kasus Teorema Master

| No | Relasi Rekurensi | Nilai $a$ | Nilai $b$ | $f(n)$ | $n^{\log_b a}$ | Kasus | Hasil Akhir ($\Theta$) |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | $T(n) = 3T(n/2) + n^2$ | 3 | 2 | $n^2$ | $n^{\log_2 3} \approx n^{1.58}$ | Kasus 3 ($f(n)$ lebih besar) | $\mathbf{\Theta(n^2)}$ |
| 2 | $T(n) = 4T(n/2) + n^2$ | 4 | 2 | $n^2$ | $n^{\log_2 4} = n^2$ | Kasus 2 (sama besar) | $\mathbf{\Theta(n^2 \log n)}$ |
| 3 | $T(n) = T(n/2) + 2^n$ | 1 | 2 | $2^n$ | $n^{\log_2 1} = 1$ | Kasus 3 ($f(n)$ lebih besar) | $\mathbf{\Theta(2^n)}$ |
| 4 | $T(n) = 2^n T(n/2) + n^n$ | $2^n$ | 2 | $n^n$ | - | **Tidak Bisa Diterapkan** | Harus pakai metode lain |
| 5 | $T(n) = 16T(n/4) + n$ | 16 | 4 | $n$ | $n^{\log_4 16} = n^2$ | Kasus 1 ($n^{\log_b a}$ lebih besar) | $\mathbf{\Theta(n^2)}$ |

> **Analisis Kasus 4 (Jebakan Ujian!):** Mengapa Master Theorem gagal pada $T(n) = 2^n T(n/2) + n^n$?
> Karena koefisien subproblem $a(n) = 2^n$ **bukan konstanta riil**, melainkan fungsi yang bertumbuh seiring $n$. Syarat mutlak Teorema Master adalah $a$ harus berupa konstanta tetap ($a \ge 1$).
