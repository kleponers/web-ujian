# Kuliah 4: Analisis Kompleksitas Algoritma Iteratif

---

## 1. Fondasi Running Time & Taksonomi Algoritma

- **Dampak Ukuran Input:**
  - *Input Kecil:* Fungsi berorde tinggi ($n^2, n^3$) bisa tampak cepat karena konstanta/overhead rendah.
  - *Input Besar:* Terjadi lonjakan eksekusi drastis; efisiensi asimtotik mutlak menentukan kelayakan sistem.
- **Skala Pertumbuhan:**
  $$\text{Linear } O(n) \longrightarrow O(n \log n) \longrightarrow \text{Quadratic } O(n^2) \longrightarrow \text{Cubic } O(n^3)$$

### Taksonomi: Iteratif vs Rekursif

| Tipe Algoritma | Konstruksi Kontrol | Contoh Pseudocode | Metode Analisis Kompleksitas |
| :--- | :--- | :--- | :--- |
| **Iteratif** | `for`, `while`, `do-while` | `for i := 1 to n do ...` | Penghitungan loop via notasi Sigma ($\sum$), deret, aturan dominansi Big-Oh. |
| **Rekursif** | Pemanggilan fungsi ke diri sendiri | `A(n) { if(...) A(n/2); }` | Formulasi Relasi Rekurens: Substitusi, Pohon Rekursi (*Recursion Tree*), Master Theorem. |

### Jenis Iterasi
1. **Count-Controlled Iteration:** Jumlah iterasi diketahui pasti di awal berbasis *counter* (contoh: traversing array berukuran $n$).
2. **Condition-Controlled Iteration:** Berjalan hingga kondisi logika terpenuhi; jumlah langkah bergantung data masukan (contoh: membaca input hingga nilai sentinel `-99`).
- **Pentingnya Kondisi Berhenti (*Termination Condition*):** Harus ada jaminan matematis perulangan pasti berhenti dalam waktu berhingga guna mencegah *infinite loop*.

---

## 2. Pedoman Praktis Menghitung Kompleksitas Loop

1. **Tanpa Loop:** $T(n) = c \implies \mathbf{O(1)}$.
2. **Satu Loop Linier ($1 \dots n$, step $+1$):** $\sum_{i=1}^n 1 = n \implies \mathbf{O(n)}$.
3. **Nested Loop Identik:**
   - 2 Loop ($n \times n$): $\sum_{i=0}^{n-1} \sum_{j=0}^{n-1} 1 = n^2 \implies \mathbf{O(n^2)}$.
   - 3 Loop ($n \times n \times n$): $n^3 \implies \mathbf{O(n^3)}$.
4. **Inner & Outer Loop Beda Batas ($n$ dan $m$):** $\sum_{i=1}^n \sum_{j=1}^m 1 = nm \implies \mathbf{O(nm)}$.
5. **Pembaruan Variabel Kontrol Non-Linier:**
   - **Geometris ($i *= c$ atau $i /= c$, $c > 1$):** $\mathbf{O(\log_c n)}$.
   - **Eksponensial ($i = \text{pow}(i, c)$, $c > 1$):** $\mathbf{O(\log \log n)}$.
   - **Kondisi Kuadrat/Akar ($i^2 \le n$ atau $i \le \sqrt{n}$, step $+1$):** $\mathbf{O(\sqrt{n})}$.
6. **Prinsip Dominansi Sekuensial:**
   $$T(n) = O(f_1(n)) + O(f_2(n)) + \dots = O(\max(f_1, f_2, \dots))$$

---

## 3. Bedah Kasus Algoritma Terapan

### A. Bubble Sort
Nested loop independen $n \times n$:
$$T(n) = \sum_{i=0}^{n-1} \sum_{j=0}^{n-1} O(1) = n \cdot n \cdot O(1) = \mathbf{O(n^2)}$$

### B. Pattern Matching (String Searching)
Pola panjang $M$, Teks panjang $N$ ($N \ge M$):
Worst case terjadi saat inner loop membandingkan penuh $M$ karakter untuk setiap pergeseran $i$:
$$T(N, M) = \sum_{i=0}^{N-M} \sum_{j=0}^{M-1} 1 = (N - M + 1) \cdot M = NM - M^2 + M \implies \mathbf{O(NM - M^2)}$$

### C. Loop Majemuk Kompleks & Efek Samping (*Side-Effects*)
```cpp
for(int i = 0; i < n*n; i++) {
    for(int j = 0; j < m; i*=2) printf("A");
    for(int j = 0; j < 2*m; i+=2) printf("B");
}
for(int i = 0; i < n*m; i++) printf("C");
```
- **Analisis Statis Slide Tekstual:**
  - Outer: $O(n^2)$
  - Inner 1: $O(\log m)$, Inner 2: $O(m) \implies \max = O(m)$
  - Blok 1: $O(n^2) \times O(m) = O(n^2 m)$
  - Blok 2: $O(nm)$
  - Total: $\max(O(n^2 m), O(nm)) = \mathbf{O(n^2 m)}$.
- **Jebakan Ujian (*Side-Effects*):** Di kode nyata, variabel $i$ dari outer loop diubah di dalam inner loop (`i *= 2` dan `i += 2`), yang mempercepat lonjakan $i$ menuju $n^2$ secara eksponensial.

### D. Studi Kasus: Divisor Counting (Menghitung Faktor Pembagi)
- Batasan: $n \le 10^{12}$, Server $10^8$ instruksi/detik, Time Limit = 1 detik.
- **Pendekatan Naif $O(n)$:** $\frac{10^{12}}{10^8} = 10.000$ detik ($\approx 2,77$ jam) $\implies$ **TLE / Gagal**.
- **Pendekatan Optimal $O(\sqrt{n})$:** Cukup uji faktor hingga $\sqrt{n}$ karena sifat simetri pasangan faktor $(d, n/d)$:
  $$\frac{\sqrt{10^{12}}}{10^8} = \frac{10^6}{10^8} = 0,01 \text{ detik} \implies \mathbf{Lolos / Sangat Layak}$$

---

## 4. Kompendium 13 Pola Snippet Kode dan Kompleksitasnya

| No | Potongan Kode (*Snippet*) | Kompleksitas | Derivasi Formal & Penjelasan |
| :---: | :--- | :---: | :--- |
| 1 | `i:=0; while i<n do begin i:=i+1; end;` | $O(n)$ | $\sum_{i=0}^{n-1} 1 = n$. Perulangan linier standar. |
| 2 | `i:=-2; while i<n do begin i:=i+1; end;` | $O(n)$ | $\sum_{i=-2}^{n-1} 1 = n+2 \sim O(n)$. |
| 3 | `i:=1; while i<n do begin i:=i*2; end;` | $O(\log n)$ | $i$ membentuk deret geometri $2^k < n \implies k = \log_2 n$. |
| 4 | `for(int i=0; i<n; i++) { a++; }` | $O(n)$ | $\sum_{i=0}^{n-1} 1 = n$. |
| 5 | `for(int i=0; i<n; i++) { a++; b++; }` | $O(n)$ | $\sum_{i=0}^{n-1} 2 = 2n \sim O(n)$. |
| 6 | Nested loop independent $n \times n$ | $O(n^2)$ | $\sum_{i=0}^{n-1} \sum_{j=0}^{n-1} 1 = n^2$. |
| 7 | `for(j=0; j<m; j++) for(i=0; i<n; i++)` | $O(mn)$ | $\sum_{j=0}^{m-1} \sum_{i=0}^{n-1} 1 = mn$. |
| 8 | Outer $j \le n$, inner $i \le n$ (`i *= 10`) | $O(n \log_{10} n) = O(n \log n)$ | Outer linier, inner logaritmik basis 10. |
| 9 | `for(j=0; j<n; j++) for(i=0; i<=j; i++)` | $O(n^2)$ | $\sum_{j=0}^{n-1} (j+1) = \frac{n(n+1)}{2} = \frac{1}{2}n^2 + \frac{1}{2}n \implies O(n^2)$. |
| 10 | `int i=0, s=0; while(s<=n) { i++; s=s+i; }` | $O(\sqrt{n})$ | $s = \frac{i(i+1)}{2} \le n \implies i^2 \approx 2n \implies i = O(\sqrt{n})$. |
| 11 | `for(i=1; i<=n; i++) for(j=1; j<=n; j+=i)` | $O(n \log n)$ | Inner loop berjalan $\lfloor n/i \rfloor$ kali. Total: $\sum_{i=1}^n \frac{n}{i} = n \sum_{i=1}^n \frac{1}{i} = n \cdot H_n = O(n \log n)$ (**Deret Harmonis**). |
| 12 | `for(i=1; i<=n; i++) for(j=1; j<=i*i; j++) for(m=1; m<=n/2; m++)` | $O(n^4)$ | $\frac{n}{2} \sum_{i=1}^n i^2 = \frac{n}{2} \cdot \frac{n(n+1)(2n+1)}{6} \implies O(n^4)$. |
| 13 | `for(i=n/2; i<=n; i++) for(j=1; j<=n/2; j++) for(m=1; m<=n; m*=2)` | $O(n^2 \log n)$ | Outer $\frac{n}{2}$, middle $\frac{n}{2}$, inner $\log_2 n \implies \left(\frac{n}{2}\right) \left(\frac{n}{2}\right) \log_2 n = O(n^2 \log n)$. |
