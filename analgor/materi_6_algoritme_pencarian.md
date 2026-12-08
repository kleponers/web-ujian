# Kuliah 6: Algoritme Pencarian (Searching Algorithms)

---

## 1. Konsep Dasar & Perbandingan Linear vs Binary Search

- **Formulasi Masalah:** Diberikan array $A[1 \dots n]$ dan target $a$. Cari indeks $i$ sedemikian rupa $A[i] = a$.

| Properti | Linear Search | Binary Search |
| :--- | :--- | :--- |
| **Prasyarat Data** | Tidak ada (acak / tidak terurut) | **Wajib terurut (*sorted*)** |
| **Worst-Case** | $O(n)$ | $O(\log n)$ |
| **Metode** | Sekuensial (satu per satu dari awal) | Divide & Conquer (bagi 2 ruang pencarian) |
| **Kesesuaian** | Data kecil / pencarian tunggal | Data besar terurut / pencarian berulang |

> **Analisis Biaya Pra-Pemrosesan (*Preprocessing Cost*):**
> Mengurutkan array acak butuh $O(n \log n)$. Jika pencarian hanya dilakukan 1 kali ($k = 1$), Linear Search $O(n)$ jauh lebih efisien. Jika pencarian dilakukan berulang kali ($k \gg 1$), investasi sorting akan terbayar lunas.

---

## 2. Interpolation Search (Pencarian Interpolasi)

- **Asumsi Matematis:** Data terurut dan nilainya **terdistribusi seragam / merata** (mendekati barisan aritmetika). Analogi: membuka buku telepon.
- **Rumus Estimasi Posisi ($\text{pos}$):**
  $$\text{pos} = L + \left\lfloor \frac{(x - A[L]) \times (R - L)}{A[R] - A[L]} \right\rfloor$$
- **Analisis Kompleksitas Waktu:**
  - **Best Case:** $\mathbf{O(1)}$ (tebakan pertama langsung tepat).
  - **Average Case:** $\mathbf{O(\log \log n)}$ (karena rentang tersisa $r_k = n^{1/2^k} \approx 1 \implies 2^k \approx \log n \implies k \approx \log \log n$). Jauh lebih cepat dari Binary Search!
  - **Worst Case:** $\mathbf{O(n)}$ (jika data sangat tidak merata, miring, atau eksponensial).

---

## 3. Exponential Search (Pencarian Eksponensial)

- **Karakteristik Penggunaan:** Khusus untuk array terurut yang sangat besar atau berukuran tidak terbatas (*unbounded array*).
- **2 Tahapan Algoritme:**
  1. **Bound Finding (Mencari Rentang):** Mulai $i = 1$, gandakan $i \leftarrow i \times 2$ selama $i \le n$ dan $A[i] < x$. Berhenti saat $x \le A[i]$. Rentang target diisolasi pada $[i/2 + 1, \min(i, n)]$.
  2. **Binary Search:** Jalankan pencarian biner pada sub-array rentang tersebut.
- **Kompleksitas Waktu:**
  - **Best Case:** $O(1)$ (jika target di $A[1]$).
  - **Average & Worst Case:** $\mathbf{O(\log n)}$ (secara spesifik $O(\log i)$ di mana $i$ adalah posisi indeks target). Sangat unggul jika target berada dekat di awal array.

---

## 4. Pencarian dalam Ruang 2D (Matriks $A[m \times n]$)

Pencarian target $a$ pada matriks berukuran $m$ baris $\times$ $n$ kolom.

| Kondisi Matriks | Karakteristik Keterurutan | Strategi Pencarian | Kompleksitas Waktu |
| :--- | :--- | :--- | :--- |
| **Kondisi 1: Acak / Unordered** | Elemen tersebar acak tanpa pola | Scan sekuensial seluruh baris & kolom | $\mathbf{O(m \times n)}$ |
| **Kondisi 2: Terurut Per Baris** | Tiap baris terurut, tetapi tidak ada relasi antarbaris | Binary Search independen di setiap baris ($m$ kali) | $\mathbf{O(m \log n)}$ |
| **Kondisi 3: Terurut Monoton 2D** | $A[i][n] \le A[i+1][1]$ (elemen akhir baris $\le$ awal baris berikutnya) | Pemetaan ke array 1D virtual + Binary Search tunggal | $\mathbf{O(\log(m \cdot n))}$ |

### Formula Konversi Indeks Virtual (Kondisi 3, berbasis indeks-0):
Diberikan indeks virtual $k \in [0, (m \cdot n) - 1]$:
$$\text{row } (i) = \lfloor k / n \rfloor$$
$$\text{col } (j) = k \pmod n$$
*(Catatan: Jika berbasis indeks-1, tambahkan $+1$ pada baris dan kolom).*

---

## 5. Matriks Sintesis Pemilihan Algoritme Pencarian

| Jenis Algoritme | Prasyarat Data | Best Case | Average Case | Worst Case | Skenario Terbaik |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Linear Search** | Tidak ada (acak/kecil) | $O(1)$ | $O(n)$ | $O(n)$ | Data kecil, acak, pencarian tunggal |
| **Binary Search** | Array 1D terurut | $O(1)$ | $O(\log n)$ | $O(\log n)$ | Array terurut umum |
| **Interpolation Search** | Array 1D terurut & distribusi seragam | $O(1)$ | $O(\log \log n)$ | $O(n)$ | Data numerik terdistribusi merata |
| **Exponential Search** | Array 1D terurut (sangat besar/unbounded) | $O(1)$ | $O(\log n)$ | $O(\log n)$ | Array unbounded, target dekat di awal |
| **Matrix Kondisi 1** | Matriks acak | $O(1)$ | $O(mn)$ | $O(mn)$ | Matriks tidak terstruktur |
| **Matrix Kondisi 2** | Terurut per baris | $O(1)$ | $O(m \log n)$ | $O(m \log n)$ | Keterurutan hanya lokal per baris |
| **Matrix Kondisi 3** | Terurut monoton 2D kontinu | $O(1)$ | $O(\log(mn))$ | $O(\log(mn))$ | Matriks kontinu antarbaris |
