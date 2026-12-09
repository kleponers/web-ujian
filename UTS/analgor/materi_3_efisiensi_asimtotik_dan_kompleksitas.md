# Kuliah 3: Efisiensi Asimtotik, Laju Pertumbuhan Fungsi, dan Kompleksitas Komputasi

---

## 1. Konsep Dasar Analisis Asimtotik

- **Tujuan:** Menyediakan tolok ukur efisiensi teoretis yang abstrak dan independen dari spesifikasi mesin (*machine specs*), compiler, beban OS, dan lingkungan fisik.
- **Model Matematis:** $y = f(x)$ atau $T(n)$
  - $y / T(n)$: Total waktu eksekusi teoretis / jumlah langkah operasional dasar.
  - $x / n$: Ukuran masukan (*input size*).
- **Fokus Asimtotik:** Menganalisis perilaku fungsi saat ukuran masukan membesar menuju tak hingga ($n \to \infty$). Faktor konstanta dan suku non-dominan diabaikan.

---

## 2. Laju Pertumbuhan Fungsi & Titik Ambang Batas ($n_0$)

### Studi Kasus Komparatif
- **Algoritma A (Linier):** $f_a(n) = 30n + 408$
- **Algoritma B (Kuadratik):** $f_b(n) = n^2 + 8$

Mencari titik potong efisiensi ($n_0$):
$$n^2 + 8 = 30n + 408 \implies n^2 - 30n - 400 = 0 \implies (n + 10)(n - 40) = 0$$
Akar non-negatif: **$n_0 = 40$**.

| Wilayah Masukan | Perbandingan Nilai | Implikasi Keputusan (*So What?*) |
| :--- | :--- | :--- |
| **$n < n_0$ ($n < 40$)** | $f_b(n) < f_a(n)$ | Algoritma B (kuadratik) mengeksekusi lebih sedikit langkah karena konstanta 408 pada A mendominasi. Cocok HANYA jika input selalu berskala kecil. |
| **$n > n_0$ ($n > 40$)** | $f_b(n) > f_a(n)$ | Pertumbuhan $n^2$ membengkak masif. Algoritma A (linier) jauh lebih unggul dan terukur. Prioritas utama sistem berskala besar. |

### Hirarki Kelas Pertumbuhan Fungsi (Paling Efisien ke Terlambat)
$$\log n \prec n \prec n \log n \prec n^2 \prec n^3 \prec 2^n$$

---

## 3. Klasifikasi Kasus Analisis Kompleksitas

| Skenario Kasus | Definisi Operasional | Batas Kompleksitas | Kegunaan Praktis |
| :--- | :--- | :--- | :--- |
| **Kasus Terbaik (*Best Case*)** | Susunan input dengan jumlah langkah minimum. | Batas Bawah (*Lower Bound*) | Jarang memberi nilai praktis skalabilitas. |
| **Kasus Terburuk (*Worst Case*)**| Susunan input dengan jumlah langkah maksimum. | Batas Atas (*Upper Bound*) | **Standar utama rekayasa**; menjamin durasi terpanjang. |
| **Kasus Rata-rata (*Average Case*)**| Ekspektasi jumlah langkah seluruh variasi input. | Nilai Harapan (*Expected Value*) | Relevan untuk penggunaan riil; butuh model probabilistik. |

### Studi Kasus: Sequential Search
1. **Best Case:** Target ada di indeks pertama (`data[0]`) $\implies 1$ operasi $\implies O(1)$.
2. **Worst Case:** Target tidak ditemukan atau di indeks terakhir (`data[n-1]`) $\implies n$ operasi $\implies O(n)$.
3. **Average Case (Distribusi Seragam pada $n+1$ kemungkinan posisi):**
   $$\text{Rata-rata Langkah} = \frac{\sum_{i=1}^{n+1} i}{n + 1} = \frac{\frac{(n+1)(n+2)}{2}}{n+1} = \frac{n+2}{2} = \frac{1}{2}n + 1 \implies O(n)$$

---

## 4. Notasi Asimtotik Batas Atas: Big-O ($\mathcal{O}$) & Pembuktian Formal

- **Definisi Formal:**
  $$\mathcal{O}(g(n)) = \{f(n) : \exists c > 0, n_0 > 0 \text{ sedemikian hingga } 0 \le f(n) \le c \cdot g(n), \, \forall n \ge n_0\}$$

### Pembuktian Formal Big-O:
1. **Tunjukkan $T(n) = 30n + 8 = O(n)$:**
   - Pertidaksamaan: $30n + 8 \le c \cdot n \implies 30 + \frac{8}{n} \le c$.
   - Fungsi $30 + \frac{8}{n}$ monoton turun untuk $n \ge 1$.
   - Pilih titik ambang $n_0 = 8 \implies c = 30 + \frac{8}{8} = 31$.
   - Maka $30n + 8 \le 31n$ terbukti benar untuk **$c = 31$ dan $n_0 = 8$**.

2. **Tunjukkan $T(n) = n^2 + 1 = O(n^2)$:**
   - Pertidaksamaan: $n^2 + 1 \le c \cdot n^2 \implies 1 + \frac{1}{n^2} \le c$.
   - Pilih $n_0 = 1 \implies c = 1 + \frac{1}{1^2} = 2$.
   - Terbukti benar untuk **$c = 2$ dan $n_0 = 1$**.

3. **Tunjukkan $T(n) = 2n^2 + 6n + 1 = O(n^2)$:**
   - Pertidaksamaan: $2 + \frac{6}{n} + \frac{1}{n^2} \le c$.
   - Pilih $n_0 = 1 \implies c = 2 + 6 + 1 = 9$.
   - Terbukti benar untuk **$c = 9$ dan $n_0 = 1$**.

---

## 5. Notasi Batas Bawah ($\Omega$) & Batas Ketat ($\Theta$)

### A. Big-Omega ($\Omega$) - Batas Bawah
$$\Omega(g(n)) = \{f(n) : \exists c > 0, n_0 > 0 \text{ sedemikian hingga } 0 \le c \cdot g(n) \le f(n), \, \forall n \ge n_0\}$$

- **Bukti Formal $T(n) = n^3 + 20n = \Omega(n^2)$:**
  - Pilih $c = 1$. Untuk $n \ge 1$, berlaku $20n \ge 0 \implies n^3 + 20n \ge n^3$.
  - Karena untuk $n \ge 1$ juga berlaku $n^3 \ge n^2$, maka secara transitif:
    $$n^3 + 20n \ge n^3 \ge 1 \cdot n^2 \implies n^3 + 20n \ge 1 \cdot n^2$$
  - Terbukti untuk **$c = 1$ dan $n_0 = 1$**.

### B. Big-Theta ($\Theta$) - Batas Ketat (*Tight Bound*)
$$\Theta(g(n)) = \{f(n) : \exists c_1 > 0, c_2 > 0, n_0 > 0 \text{ sedemikian hingga } 0 \le c_1 g(n) \le f(n) \le c_2 g(n), \, \forall n \ge n_0\}$$
- **Teorema Ekuivalensi:** $f(n) = \Theta(g(n)) \iff f(n) = O(g(n))$ dan $f(n) = \Omega(g(n))$.

---

## 6. Sifat-Sifat Matematika Notasi Asimtotik

1. **Hukum Penjumlahan (*Addition Law*):**
   $$\mathcal{O}(f + g) = \max\{\mathcal{O}(f), \mathcal{O}(g)\}$$
   *Aplikasi:* Instruksi sekuensial diambil blok dengan kompleksitas paling dominan.
2. **Hukum Perkalian (*Multiplication Law*):**
   $$\mathcal{O}(f \cdot g) = \mathcal{O}(f) \cdot \mathcal{O}(g)$$
   *Aplikasi:* Nested loop (loop luar dikalikan loop dalam).
3. **Sifat Transitivitas (*Transitivity Property*):**
   $$\text{Jika } g = \mathcal{O}(f) \text{ dan } f = \mathcal{O}(h), \text{ maka } g = \mathcal{O}(h)$$
   *Bukti aljabar:* $\frac{5}{2}n \le 5n \le 5n^2 \implies \frac{5}{2}n \le 5n^2$.

### Studi Kasus Kode Bersarang (`method3`)
```java
void method3(int [] arr) {
    for (int i = 0; i < arr.length; i++) { // Loop luar: O(n)
        method1(arr); // O(n)
        method2(arr); // O(n^2)
    }
}
```
- **Dalam Loop:** $\max\{O(n), O(n^2)\} = O(n^2)$ (Hukum Penjumlahan).
- **Luar Loop:** $O(n)$ iterasi.
- **Total Kompleksitas:** $O(n) \times O(n^2) = \mathbf{O(n^3)}$ (Hukum Perkalian).
