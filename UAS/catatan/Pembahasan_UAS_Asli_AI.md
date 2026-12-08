# Pembahasan Lengkap UAS Asli — Kecerdasan Buatan (IPB 2020/2021)

- **Mata Kuliah**: Kecerdasan Buatan (Departemen Ilmu Komputer, FMIPA IPB)
- **Periode & Kode Soal**: UAS 2020/2021 — Kamis, 7 Januari 2021 — **Kode Soal: YHY** (Sifat: Catatan Terbuka, Waktu: 2 Jam)
- **Referensi Pembanding**: Arsip lembar jawaban mahasiswa `Jawaban UAS AI (1).pdf` (seluruh perhitungan numerik & logika telah diverifikasi ulang secara matematis).

---

## 1. Naïve Bayes

### Soal 1 — Pembuktian *Conditional Independence*

> Jika peubah acak $X$ adalah bebas bersyarat (*conditional independent*) terhadap peubah $Y$ diberikan $Z$ jika dan hanya jika:
> $$P(X \mid Y, Z) = P(X \mid Z)$$
> Buktikan jika $P(X, Y \mid Z) = P(X \mid Z) P(Y \mid Z)$, maka $X$ adalah bebas bersyarat terhadap $Y$ jika diberikan $Z$.

#### Pembahasan & Bukti Matematis

**Diketahui:**
$$P(X, Y \mid Z) = P(X \mid Z) \cdot P(Y \mid Z)$$
dengan asumsi $P(Z) > 0$ dan $P(Y \mid Z) > 0$ (atau $P(Y, Z) > 0$).

**Akan dibuktikan:**
$$P(X \mid Y, Z) = P(X \mid Z)$$

**Langkah Pembuktian:**

1. Berdasarkan definisi peluang bersyarat (*conditional probability*):
   $$P(X \mid Y, Z) = \frac{P(X, Y, Z)}{P(Y, Z)}$$

2. Bagi pembilang dan penyebut dengan $P(Z)$ (aturan rantai / *chain rule*):
   $$P(X \mid Y, Z) = \frac{P(X, Y, Z) / P(Z)}{P(Y, Z) / P(Z)} = \frac{P(X, Y \mid Z)}{P(Y \mid Z)}$$
   *(Atau langsung dari aturan perkalian bersyarat: $P(X, Y \mid Z) = P(X \mid Y, Z) \cdot P(Y \mid Z)$.)*

3. Substitusikan premis yang diketahui, yaitu $P(X, Y \mid Z) = P(X \mid Z) \cdot P(Y \mid Z)$:
   $$P(X \mid Y, Z) = \frac{P(X \mid Z) \cdot P(Y \mid Z)}{P(Y \mid Z)} = P(X \mid Z)$$

Karena $P(X \mid Y, Z) = P(X \mid Z)$ terpenuhi, maka **terbukti** bahwa $X$ bebas bersyarat (*conditionally independent*) terhadap $Y$ diberikan $Z$ ($X \perp\!\!\!\perp Y \mid Z$). $\blacksquare$

---

### Soal 2 — HIV dan Tes ELISA

Tabel 1. Hasil pengujian ELISA untuk 1.000.000 orang:

| Kondisi | Test Positive ($\text{Test}+$) | Test Negative ($\text{Test}-$) | Row Total |
| :--- | :---: | :---: | :---: |
| **Carry HIV** ($\text{HIV}$) | 4.885 (TP) | 115 (FN) | 5.000 |
| **No HIV** ($\neg\text{HIV}$) | 73.630 (FP) | 921.370 (TN) | 995.000 |
| **Column Total** | **78.515** | **921.485** | **1.000.000** |

#### Peluang Dasar (Prior & Joint)
- $P(\text{HIV}) = \frac{5.000}{1.000.000} = 0{,}005$
- $P(\neg\text{HIV}) = \frac{995.000}{1.000.000} = 0{,}995$
- $P(\text{Test}+) = \frac{78.515}{1.000.000} = 0{,}078515$
- $P(\text{Test}-) = \frac{921.485}{1.000.000} = 0{,}921485$

#### Jawaban Sub-soal a–d

- **a. Berapakah peluang *false negative*?**
  - **False Negative Rate (FNR)** — peluang hasil uji negatif padahal orang tersebut menderita HIV (konvensi utama di evaluasi uji medis & kunci arsip):
    $$P(\text{Test}- \mid \text{HIV}) = \frac{\text{FN}}{\text{TP} + \text{FN}} = \frac{115}{5.000} = \mathbf{0{,}023} \quad (2{,}3\%)$$
  - *(Catatan alternatif: jika yang dimaksud adalah peluang gabungan / joint probability kejadian false negative dalam populasi 1 juta orang, maka $P(\text{HIV} \cap \text{Test}-) = \frac{115}{1.000.000} = 0{,}000115$ atau $0{,}0115\%$. Cantumkan FNR sebagai jawaban utama dan beri catatan ini jika perlu.)*

- **b. Berapakah peluang $P(\text{HIV} \mid \text{Test}+)$?** *(Positive Predictive Value / Precision)*
  - Langsung dari tabel kontingensi:
    $$P(\text{HIV} \mid \text{Test}+) = \frac{P(\text{HIV} \cap \text{Test}+)}{P(\text{Test}+)} = \frac{4.885}{78.515} \approx \mathbf{0{,}062217} \quad (6{,}22\%)$$
  - Via Teorema Bayes:
    $$P(\text{HIV} \mid \text{Test}+) = \frac{P(\text{Test}+ \mid \text{HIV}) \cdot P(\text{HIV})}{P(\text{Test}+)} = \frac{0{,}977 \times 0{,}005}{0{,}078515} = \frac{0{,}004885}{0{,}078515} \approx \mathbf{0{,}062217}$$

- **c. Berapakah peluang hasil uji positif jika orang tersebut menderita HIV?** *(Sensitivity / True Positive Rate)*
  $$P(\text{Test}+ \mid \text{HIV}) = \frac{\text{TP}}{\text{TP} + \text{FN}} = \frac{4.885}{5.000} = \mathbf{0{,}977} \quad (97{,}7\%)$$

- **d. Berapakah peluang hasil uji negatif jika orang tersebut tidak menderita HIV?** *(Specificity / True Negative Rate)*
  $$P(\text{Test}- \mid \neg\text{HIV}) = \frac{\text{TN}}{\text{FP} + \text{TN}} = \frac{921.370}{995.000} = \mathbf{0{,}926} \quad (92{,}6\%)$$

---

## 2. Bayesian Network

### Soal 3 — Empat Jenis Teknik Inferensi pada Bayesian Network

Bayesian Network merepresentasikan hubungan sebab-akibat (*Directed Acyclic Graph* / DAG) beserta tabel peluang bersyarat (CPT). Berdasarkan arah aliran informasi dari *evidence* (bukti yang diamati) menuju *query* (variabel yang ditanyakan), terdapat **4 jenis teknik inferensi**:

1. **Diagnostic Reasoning (*Bottom-Up* / Akibat $\to$ Penyebab)**
   - Menalar **berlawanan arah panah**, dari *evidence* pada node akibat (*child/effect*) menuju *query* pada node penyebab (*parent/cause*).
   - Contoh pada graf Heart Disease: diketahui pasien mengalami `Blood Pressure = High` (*evidence*), dicari peluang `Heart Disease = Yes` (*query*) $\to P(HD \mid BP)$.

2. **Causal / Predictive Reasoning (*Top-Down* / Penyebab $\to$ Akibat)**
   - Menalar **searah panah**, dari *evidence* pada node penyebab (*parent/cause*) untuk memprediksi *query* pada node akibat (*child/effect*).
   - Contoh: diketahui pasien melakukan `Diet = Healthy` dan `Exercise = Yes`, dicari peluang `Blood Pressure = High` $\to P(BP \mid D, E)$.

3. **Intercausal Reasoning (*Explaining Away*)**
   - Melibatkan **dua atau lebih penyebab bersama** yang mengarah ke satu akibat yang sama (struktur *v-structure* / *collider*: $A \to C \leftarrow B$).
   - Ketika akibat $C$ diamati (*evidence*), kedua penyebab $A$ dan $B$ yang sebelumnya saling bebas menjadi **bergantung bersyarat**. Jika salah satu penyebab ($A$) diketahui terjadi, maka keberadaan $A$ sudah "menjelaskan" (*explaining away*) munculnya akibat $C$, sehingga peluang penyebab lainnya ($B$) ikut berubah (umumnya menurun).
   - Contoh: diketahui pasien `Heart Disease = Yes` dan `Diet = Healthy` (*evidence*), dicari peluang `Exercise = Yes` (*query*) $\to P(E \mid D, HD)$.

4. **Mixed / Combined Reasoning**
   - Menggabungkan **dua atau lebih** jenis inferensi di atas secara bersamaan (misalnya terdapat *evidence* di node penyebab/atas sekaligus *evidence* di node akibat/bawah, sedangkan *query* berada di node tengah).
   - Contoh: diketahui `Diet = Unhealthy` (atas) dan `Chest Pain = Yes` (bawah), dicari peluang `Heart Disease = Yes` (tengah) $\to P(HD \mid D, CP)$.

---

### Soal 4 — Graf Bayesian Network *Heart Disease*

#### Struktur Graf (DAG)

```text
   Exercise (E)             Diet (D)
         \                 /        \
          \               /          \
           v             v            v
          Heart Disease (HD)       Heartburn (Hb)
             /        \              /
            /          \            /
           v            v          v
    Blood Pressure    Chest Pain (CP)
        (BP)
```

#### Tabel Peluang Bersyarat (CPT) Lengkap

1. **Exercise ($E \in \{\text{Yes}, \text{No}\}$)**
   - $P(E=\text{Yes}) = 0{,}7$
   - $P(E=\text{No}) = 0{,}3$

2. **Diet ($D \in \{\text{Healthy}, \text{Unhealthy}\}$)**
   - $P(D=\text{Healthy}) = 0{,}25$
   - $P(D=\text{Unhealthy}) = 0{,}75$

3. **Heart Disease ($HD \in \{\text{Yes}, \text{No}\} \mid E, D$)**

   | $E$ | $D$ | $P(HD=\text{Yes} \mid E, D)$ | $P(HD=\text{No} \mid E, D)$ |
   | :---: | :---: | :---: | :---: |
   | Yes | Healthy | 0,25 | 0,75 |
   | Yes | Unhealthy | 0,45 | 0,55 |
   | No | Healthy | 0,55 | 0,45 |
   | No | Unhealthy | 0,75 | 0,25 |

4. **Heartburn ($Hb \in \{\text{Yes}, \text{No}\} \mid D$)**

   | $D$ | $P(Hb=\text{Yes} \mid D)$ | $P(Hb=\text{No} \mid D)$ |
   | :---: | :---: | :---: |
   | Healthy | 0,20 | 0,80 |
   | Unhealthy | 0,85 | 0,15 |

5. **Blood Pressure ($BP \in \{\text{High}, \text{Normal}\} \mid HD$)**

   | $HD$ | $P(BP=\text{High} \mid HD)$ | $P(BP=\text{Normal} \mid HD)$ |
   | :---: | :---: | :---: |
   | Yes | 0,85 | 0,15 |
   | No | 0,20 | 0,80 |

6. **Chest Pain ($CP \in \{\text{Yes}, \text{No}\} \mid HD, Hb$)**

   | $HD$ | $Hb$ | $P(CP=\text{Yes} \mid HD, Hb)$ | $P(CP=\text{No} \mid HD, Hb)$ |
   | :---: | :---: | :---: | :---: |
   | Yes | Yes | 0,80 | 0,20 |
   | Yes | No | 0,60 | 0,40 |
   | No | Yes | 0,40 | 0,60 |
   | No | No | 0,10 | 0,90 |

---

#### Perhitungan Sub-soal 4a–4d

##### **4a. Berapa peluang terkena Heart Disease ($HD=\text{Yes}$) setelah diketahui dia melakukan diet sehat ($D=\text{Healthy}$)?**

Karena $E$ tidak diketahui, lakukan marginalisasi (*sum out*) atas $E \in \{\text{Yes}, \text{No}\}$. Perhatikan bahwa $E$ dan $D$ saling bebas secara marginal ($P(E \mid D) = P(E)$):

$$\begin{aligned}
P(HD=\text{Yes} \mid D=\text{Healthy}) &= \sum_{e \in \{\text{Yes}, \text{No}\}} P(HD=\text{Yes} \mid E=e, D=\text{Healthy}) \cdot P(E=e) \\
&= P(HD=\text{Yes} \mid E=\text{Yes}, D=\text{Healthy}) \cdot P(E=\text{Yes}) \\
&\quad + P(HD=\text{Yes} \mid E=\text{No}, D=\text{Healthy}) \cdot P(E=\text{No}) \\
&= (0{,}25)(0{,}7) + (0{,}55)(0{,}3) \\
&= 0{,}175 + 0{,}165 = \mathbf{0{,}34}
\end{aligned}$$

---

##### **4b. Berapa peluang dia melakukan Exercise ($E=\text{Yes}$) jika diketahui dia telah melakukan Diet ($D=\text{Healthy}$)?**

- **Jawaban eksak sesuai teks soal ($P(E=\text{Yes} \mid D=\text{Healthy})$):**
  Pada struktur DAG di atas, `Exercise` ($E$) dan `Diet` ($D$) adalah dua *root node* yang bertemu pada *collider* `Heart Disease` ($HD$). Karena **tidak ada evidence** pada $HD$ maupun turunannya ($BP, CP$), maka berdasarkan *d-separation*, $E$ dan $D$ **saling bebas (*marginally independent*)**:
  $$P(E=\text{Yes} \mid D=\text{Healthy}) = P(E=\text{Yes}) = \mathbf{0{,}7}$$

- **Catatan alternatif (jika dianggap melanjutkan kondisi $HD=\text{Yes}$ dari soal 4a, seperti pada arsip jawaban `Jawaban UAS AI (1).pdf`):**
  Jika diketahui $D=\text{Healthy}$ **dan** $HD=\text{Yes}$ (*intercausal / explaining away*), maka:
  $$\begin{aligned}
  P(E=\text{Yes} \mid D=\text{Healthy}, HD=\text{Yes}) &= \frac{P(HD=\text{Yes} \mid E=\text{Yes}, D=\text{Healthy}) \cdot P(E=\text{Yes} \mid D=\text{Healthy})}{P(HD=\text{Yes} \mid D=\text{Healthy})} \\
  &= \frac{0{,}25 \times 0{,}7}{0{,}34} = \frac{0{,}175}{0{,}34} \approx \mathbf{0{,}5147}
  \end{aligned}$$

---

##### **4c. Berapa peluang menderita Blood Pressure ($BP=\text{High}$) setelah diketahui melakukan diet ($D=\text{Healthy}$) dan Exercise ($E=\text{Yes}$)?**

Dari graf, $BP$ hanya bergantung langsung pada $HD$ ($BP \perp\!\!\!\perp \{E, D\} \mid HD$). Marginalisasi atas $HD \in \{\text{Yes}, \text{No}\}$:

$$\begin{aligned}
P(BP=\text{High} \mid D=\text{Healthy}, E=\text{Yes}) &= P(BP=\text{High} \mid HD=\text{Yes}) \cdot P(HD=\text{Yes} \mid E=\text{Yes}, D=\text{Healthy}) \\
&\quad + P(BP=\text{High} \mid HD=\text{No}) \cdot P(HD=\text{No} \mid E=\text{Yes}, D=\text{Healthy}) \\
&= (0{,}85)(0{,}25) + (0{,}20)(0{,}75) \\
&= 0{,}2125 + 0{,}15 = \mathbf{0{,}3625}
\end{aligned}$$

---

##### **4d. Berapa peluang terkena Chest Pain ($CP=\text{Yes}$) setelah diketahui dia tidak melakukan Exercise ($E=\text{No}$) dan tidak melakukan diet sehat ($D=\text{Unhealthy}$)?**

Diberikan $E=\text{No}$ dan $D=\text{Unhealthy}$, node $HD$ dan $Hb$ bersifat *conditionally independent* ($HD \perp\!\!\!\perp Hb \mid E, D$), dengan:
- $P(HD=\text{Yes} \mid E=\text{No}, D=\text{Unhealthy}) = 0{,}75 \implies P(HD=\text{No} \mid E=\text{No}, D=\text{Unhealthy}) = 0{,}25$
- $P(Hb=\text{Yes} \mid D=\text{Unhealthy}) = 0{,}85 \implies P(Hb=\text{No} \mid D=\text{Unhealthy}) = 0{,}15$

Marginalisasi atas seluruh 4 kombinasi $(HD, Hb)$:

| $HD$ | $Hb$ | $P(CP=\text{Yes} \mid HD, Hb)$ | $P(HD \mid E=\text{No}, D=\text{Unhealthy})$ | $P(Hb \mid D=\text{Unhealthy})$ | Hasil Kali |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Yes | Yes | 0,80 | 0,75 | 0,85 | 0,51000 |
| Yes | No | 0,60 | 0,75 | 0,15 | 0,06750 |
| No | Yes | 0,40 | 0,25 | 0,85 | 0,08500 |
| No | No | 0,10 | 0,25 | 0,15 | 0,00375 |
| **Total** | | | | | **0,66625** |

$$\begin{aligned}
P(CP=\text{Yes} \mid E=\text{No}, D=\text{Unhealthy}) &= (0{,}80 \times 0{,}75 \times 0{,}85) + (0{,}60 \times 0{,}75 \times 0{,}15) \\
&\quad + (0{,}40 \times 0{,}25 \times 0{,}85) + (0{,}10 \times 0{,}25 \times 0{,}15) \\
&= 0{,}51 + 0{,}0675 + 0{,}085 + 0{,}00375 = \mathbf{0{,}66625} \quad (\approx 0{,}6663)
\end{aligned}$$

---

## 3. Decision Tree (ID3)

### Soal 1 — *Objective Function* pada Pembelajaran Decision Tree

**Objective function** (fungsi objektif) dalam pembelajaran Decision Tree adalah memilih atribut pemisah (*splitting attribute*) terbaik pada setiap simpul (*node*) secara *greedy* (top-down) untuk **memaksimalkan kemurnian kelas (*node purity*)** atau **meminimalkan ketidakmurnian (*impurity*)** pada himpunan data hasil pemisahan, sehingga menghasilkan pohon klasifikasi yang paling informatif dan ringkas.

Pada algoritme **ID3 (Iterative Dichotomiser 3)**, fungsi objektifnya adalah **memaksimalkan Information Gain**:

$$A^* = \arg\max_{A \in \text{Atribut}} \text{Gain}(S, A)$$

dengan:
- **Entropy** (ukuran ketidakteraturan / *impurity*):
  $$\text{Entropy}(S) = -\sum_{i=1}^{c} p_i \log_2(p_i)$$
- **Information Gain** (penurunan Entropy setelah split berdasarkan atribut $A$):
  $$\text{Gain}(S, A) = \text{Entropy}(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} \text{Entropy}(S_v)$$

*(Pada algoritme lain, fungsi objektif yang sepadan adalah memaksimalkan Gain Ratio pada C4.5 atau meminimalkan Gini Impurity pada CART.)*

---

### Soal 2 — Klasifikasi 20 Data `Inflated?` dengan ID3

#### Ringkasan Dataset ($N = 20$)
- Atribut: `Color` $\in \{\text{YELLOW}, \text{PURPLE}\}$, `Size` $\in \{\text{SMALL}, \text{LARGE}\}$, `Act` $\in \{\text{STRETCH}, \text{DIP}\}$, `Age` $\in \{\text{ADULT}, \text{CHILD}\}$.
- Kelas Target (`Inflated?`): **T = 12**, **F = 8**.

#### Level 1 — Penentuan Root Node

1. **Entropy Total ($S$):**
   $$\text{Entropy}(S) = -\frac{12}{20}\log_2\left(\frac{12}{20}\right) - \frac{8}{20}\log_2\left(\frac{8}{20}\right) = -0{,}6\log_2(0{,}6) - 0{,}4\log_2(0{,}4) \approx \mathbf{0{,}970951}$$

2. **Atribut `Color`:**
   - `YELLOW` ($10$: $6\text{ T}, 4\text{ F}$): $\text{Entropy} = -\frac{6}{10}\log_2\frac{6}{10} - \frac{4}{10}\log_2\frac{4}{10} = 0{,}970951$
   - `PURPLE` ($10$: $6\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}970951$
   - $\text{Gain}(S, \text{Color}) = 0{,}970951 - \left[\frac{10}{20}(0{,}970951) + \frac{10}{20}(0{,}970951)\right] = \mathbf{0}$

3. **Atribut `Size`:**
   - `SMALL` ($10$: $6\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}970951$
   - `LARGE` ($10$: $6\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}970951$
   - $\text{Gain}(S, \text{Size}) = 0{,}970951 - \left[\frac{10}{20}(0{,}970951) + \frac{10}{20}(0{,}970951)\right] = \mathbf{0}$

4. **Atribut `Act`:**
   - `STRETCH` ($8$: $8\text{ T}, 0\text{ F}$): $\text{Entropy} = -\frac{8}{8}\log_2(1) - 0 = \mathbf{0}$ *(murni T)*
   - `DIP` ($12$: $4\text{ T}, 8\text{ F}$): $\text{Entropy} = -\frac{4}{12}\log_2\frac{4}{12} - \frac{8}{12}\log_2\frac{8}{12} \approx \mathbf{0{,}918296}$
   - $\text{Gain}(S, \text{Act}) = 0{,}970951 - \left[\frac{8}{20}(0) + \frac{12}{20}(0{,}918296)\right] = 0{,}970951 - 0{,}550978 = \mathbf{0{,}419973}$

5. **Atribut `Age`:**
   - `ADULT` ($8$: $8\text{ T}, 0\text{ F}$): $\text{Entropy} = \mathbf{0}$ *(murni T)*
   - `CHILD` ($12$: $4\text{ T}, 8\text{ F}$): $\text{Entropy} = \mathbf{0{,}918296}$
   - $\text{Gain}(S, \text{Age}) = 0{,}970951 - \left[\frac{8}{20}(0) + \frac{12}{20}(0{,}918296)\right] = \mathbf{0{,}419973}$

| Atribut | Information Gain (Level 1) |
| :--- | :---: |
| `Color` | 0,000000 |
| `Size` | 0,000000 |
| **`Act`** | **0,419973** |
| **`Age`** | **0,419973** |

Karena `Act` dan `Age` memiliki Information Gain tertinggi yang sama ($0{,}419973$), pilih salah satu sebagai **Root**, misalnya **`Act`**.
- Cabang **`Act = STRETCH`** ($8\text{ T}, 0\text{ F}$, $\text{Entropy} = 0$) langsung menjadi **daun `T`**.
- Cabang **`Act = DIP`** ($4\text{ T}, 8\text{ F}$, $\text{Entropy} = 0{,}918296$) masih campuran $\to$ **lanjut ke Level 2!**

---

#### Level 2 — Pemecahan Cabang `Act = DIP` ($N = 12$: $4\text{ T}, 8\text{ F}$)

$\text{Entropy}(S_{\text{DIP}}) = 0{,}918296$. Sisa atribut: `Color`, `Size`, `Age`.

1. **`Color` pada `Act = DIP`:**
   - `YELLOW` ($6$: $2\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}918296$
   - `PURPLE` ($6$: $2\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}918296$
   - $\text{Gain}(S_{\text{DIP}}, \text{Color}) = 0{,}918296 - 0{,}918296 = \mathbf{0}$

2. **`Size` pada `Act = DIP`:**
   - `SMALL` ($6$: $2\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}918296$
   - `LARGE` ($6$: $2\text{ T}, 4\text{ F}$): $\text{Entropy} = 0{,}918296$
   - $\text{Gain}(S_{\text{DIP}}, \text{Size}) = 0{,}918296 - 0{,}918296 = \mathbf{0}$

3. **`Age` pada `Act = DIP`:**
   - `ADULT` ($4$: $4\text{ T}, 0\text{ F}$): $\text{Entropy} = \mathbf{0}$ *(murni T)*
   - `CHILD` ($8$: $0\text{ T}, 8\text{ F}$): $\text{Entropy} = \mathbf{0}$ *(murni F)*
   - $\text{Gain}(S_{\text{DIP}}, \text{Age}) = 0{,}918296 - \left[\frac{4}{12}(0) + \frac{8}{12}(0)\right] = \mathbf{0{,}918296}$

Pilih **`Age`** sebagai node pemisah pada cabang `Act = DIP`. Kedua cabangnya langsung murni ($\text{Entropy} = 0$), sehingga algoritma ID3 **selesai**.

---

#### Gambar Pohon Keputusan (ASCII)

```text
                  [ Act ]
                 /       \
       STRETCH  /         \  DIP
               /           \
            ( T )        [ Age ]
                         /     \
                 ADULT  /       \  CHILD
                       /         \
                    ( T )       ( F )
```

*(Catatan: Jika `Age` dipilih sebagai Root pada Level 1, pohonnya ekuivalen: `Age = ADULT -> T`; `Age = CHILD -> [Act] -> (STRETCH -> T, DIP -> F)`. Aturan logika kedua pohon identik: `Inflated = T` jika dan hanya jika `Act = STRETCH` ATAU `Age = ADULT`.)*

---

## 4. Neural Network dan Deep Learning

### Soal 1 — Ide Dasar dan Arsitektur Neural Network

#### Ide Dasar Neural Network (Jaringan Saraf Tiruan / ANN)
Neural Network terinspirasi dari cara kerja **sistem saraf biologis (otak manusia)** yang terdiri dari miliaran neuron yang saling terhubung melalui sinapsis. Ide dasarnya adalah memodelkan pemrosesan informasi secara paralel menggunakan unit komputasi sederhana (*artificial neuron* / *perceptron*) yang:
1. Menerima sekumpulan sinyal masukan ($x_1, x_2, \dots, x_n$).
2. Mengalikan setiap masukan dengan **bobot (*weight*, $w_i$)** yang merepresentasikan kekuatan koneksi, lalu menjumlahkannya bersama **bias ($b$)** menjadi kombinasi linear $z = \sum_{i=1}^{n} w_i x_i + b$.
3. Melewatkan $z$ melalui **fungsi aktivasi (*activation function*, $\sigma / f$)** non-linear (seperti Sigmoid, ReLU, Tanh, atau Step) untuk menghasilkan keluaran $\hat{y} = f(z)$.
4. **Belajar (*training*)** dengan cara memperbarui bobot dan bias secara iteratif (misalnya melalui *Backpropagation* dan *Gradient Descent*) untuk meminimalkan galat (*loss*) antara keluaran prediksi $\hat{y}$ dan target sebenarnya $y$.

#### Arsitektur Neural Network (Multi-Layer Perceptron / Feedforward NN)

```text
  Input Layer          Hidden Layer(s)         Output Layer
 (Fitur Masukan)      (Ekstraksi Pola)        (Prediksi ŷ)

    ( x1 ) ----\        /--- ( h1 ) ---\
                \      /                \
    ( x2 ) ------+----+----- ( h2 ) -----+----> ( ŷ )
                /      \                /
    ( x3 ) ----/        \--- ( h3 ) ---/

   [Bobot W(1), b(1)]      [Bobot W(2), b(2)]
```

**Detail di dalam 1 Neuron:**
```text
x1 ---(w1)---\
x2 ---(w2)----+--> [ Σ (wi * xi) + b ] ---> [ Aktivasi f(z) ] ---> Output (ŷ)
xn ---(wn)---/              ^
                            |
                         bias (b)
```

---

### Soal 2 — Perbedaan Neural Network dan Deep Learning

Deep Learning (DL) pada dasarnya adalah **bagian (*subset*) dari Neural Network** yang memiliki arsitektur sangat dalam (*many hidden layers*). Perbedaan utamanya:

| Aspek | Neural Network Tradisional (*Shallow NN*) | Deep Learning (*Deep NN*) |
| :--- | :--- | :--- |
| **Kedalaman Arsitektur** | Hanya memiliki 1–2 *hidden layer* (arsitektur dangkal). | Memiliki banyak *hidden layer* (puluhan hingga ratusan layer; mis. CNN, RNN, Transformer). |
| **Feature Extraction** | Membutuhkan *feature engineering* secara manual oleh manusia sebelum data dimasukkan. | Melakukan **automatic feature learning** secara *end-to-end* langsung dari data mentah (gambar, teks, audio). |
| **Kebutuhan Data** | Bekerja cukup baik pada dataset berukuran kecil–menengah. | Membutuhkan volume data sangat besar (*big data*) agar tidak *overfitting* dan mencapai performa optimal. |
| **Komputasi & Hardware** | Umumnya cukup dijalankan di CPU standar; waktu pelatihan cepat. | Membutuhkan komputasi tinggi (GPU/TPU) dan waktu pelatihan jauh lebih lama. |
| **Jenis Data Ideal** | Data terstruktur / tabular. | Data tidak terstruktur (citra, video, suara, bahasa alami). |
| **Interpretabilitas** | Relatif lebih mudah dianalisis. | Cenderung bersifat *black-box* (sulit diinterpretasi secara langsung). |

---

## 5. Inference FOL (First-Order Predicate Logic & Resolusi)

### Kaidah Pengetahuan (Knowledge Base)
1. Ani menyukai seluruh jenis makanan.
2. Tempe dan Tahu adalah jenis makanan.
3. Ani makan Coklat dan masih hidup.
4. Apapun yang dimakan oleh siapa saja dan masih hidup adalah makanan.

---

### Bagian A — Konversi ke FOPL dan Bentuk Klausa (CNF)

#### Definisi Predikat & Konstanta
- **Konstanta**: $\text{Ani}, \text{Tempe}, \text{Tahu}, \text{Coklat}$
- **Predikat**:
  - $\text{Makanan}(x)$: "$x$ adalah makanan"
  - $\text{Suka}(x, y)$: "$x$ menyukai $y$"
  - $\text{Makan}(x, y)$: "$x$ makan $y$"
  - $\text{Hidup}(x)$: "$x$ masih hidup"

#### 1. Representasi FOPL
1. $\forall x \; (\text{Makanan}(x) \rightarrow \text{Suka}(\text{Ani}, x))$
2. $\text{Makanan}(\text{Tempe}) \land \text{Makanan}(\text{Tahu})$
3. $\text{Makan}(\text{Ani}, \text{Coklat}) \land \text{Hidup}(\text{Ani})$
4. $\forall x \, \forall y \; ((\text{Makan}(x, y) \land \text{Hidup}(x)) \rightarrow \text{Makanan}(y))$

**Goal yang akan dibuktikan:** $\text{Suka}(\text{Ani}, \text{Coklat})$

#### 2. Konversi ke CNF (*Conjunctive Normal Form* / Klausa)
Hilangkan implikasi ($P \rightarrow Q \equiv \neg P \lor Q$), terapkan hukum De Morgan, hilangkan kuantor universal $\forall$, dan pisahkan konjungsi ($\land$) menjadi klausa terpisah:

- Dari (1): $\neg \text{Makanan}(x) \lor \text{Suka}(\text{Ani}, x)$ $\longrightarrow$ **[K1]**
- Dari (2a): $\text{Makanan}(\text{Tempe})$ $\longrightarrow$ **[K2]**
- Dari (2b): $\text{Makanan}(\text{Tahu})$ $\longrightarrow$ **[K3]**
- Dari (3a): $\text{Makan}(\text{Ani}, \text{Coklat})$ $\longrightarrow$ **[K4]**
- Dari (3b): $\text{Hidup}(\text{Ani})$ $\longrightarrow$ **[K5]**
- Dari (4): $\neg (\text{Makan}(x, y) \land \text{Hidup}(x)) \lor \text{Makanan}(y)$
  $\equiv \neg \text{Makan}(x, y) \lor \neg \text{Hidup}(x) \lor \text{Makanan}(y)$ $\longrightarrow$ **[K6]**

---

### Bagian B — Pembuktian dengan Teknik Inferensi Resolusi

Untuk membuktikan $\text{Suka}(\text{Ani}, \text{Coklat})$ dengan **Resolution Refutation**, tambahkan **negasi dari goal** ke dalam himpunan klausa, lalu turunkan klausa kosong ($\square$ / kontradiksi):

- **Negasi Goal:** $\neg \text{Suka}(\text{Ani}, \text{Coklat})$ $\longrightarrow$ **[K7]**

#### Langkah-langkah Resolusi & Unifikasi

1. **Resolusi [K1] dan [K7]** dengan unifikasi $\{x / \text{Coklat}\}$:
   - `[K1]`: $\neg \text{Makanan}(x) \lor \text{Suka}(\text{Ani}, x)$
   - `[K7]`: $\neg \text{Suka}(\text{Ani}, \text{Coklat})$
   - $\implies$ **`[K8]`**: $\neg \text{Makanan}(\text{Coklat})$

2. **Resolusi [K6] dan [K8]** dengan unifikasi $\{y / \text{Coklat}\}$:
   - `[K6]`: $\neg \text{Makan}(x, y) \lor \neg \text{Hidup}(x) \lor \text{Makanan}(y)$
   - `[K8]`: $\neg \text{Makanan}(\text{Coklat})$
   - $\implies$ **`[K9]`**: $\neg \text{Makan}(x, \text{Coklat}) \lor \neg \text{Hidup}(x)$

3. **Resolusi [K9] dan [K4]** dengan unifikasi $\{x / \text{Ani}\}$:
   - `[K9]`: $\neg \text{Makan}(x, \text{Coklat}) \lor \neg \text{Hidup}(x)$
   - `[K4]`: $\text{Makan}(\text{Ani}, \text{Coklat})$
   - $\implies$ **`[K10]`**: $\neg \text{Hidup}(\text{Ani})$

4. **Resolusi [K10] dan [K5]**:
   - `[K10]`: $\neg \text{Hidup}(\text{Ani})$
   - `[K5]`: $\text{Hidup}(\text{Ani})$
   - $\implies$ **`[K11]`**: $\square$ *(Kontradiksi / Empty Clause)*

#### Diagram Pohon Resolusi (ASCII)

```text
  [K1] ¬Makanan(x) ∨ Suka(Ani, x)        [K7] ¬Suka(Ani, Coklat)
                 \                        /  {x / Coklat}
                  \                      /
                   v                    v
                 [K8] ¬Makanan(Coklat)      [K6] ¬Makan(x,y) ∨ ¬Hidup(x) ∨ Makanan(y)
                             \                    /  {y / Coklat}
                              \                  /
                               v                v
                     [K9] ¬Makan(x, Coklat) ∨ ¬Hidup(x)     [K4] Makan(Ani, Coklat)
                                      \                       /  {x / Ani}
                                       \                     /
                                        v                   v
                                    [K10] ¬Hidup(Ani)     [K5] Hidup(Ani)
                                              \           /
                                               \         /
                                                v       v
                                                   [ □ ]
```

**Kesimpulan:** Karena asumsi $\neg \text{Suka}(\text{Ani}, \text{Coklat})$ menghasilkan kontradiksi ($\square$), maka **terbukti** bahwa $\text{Suka}(\text{Ani}, \text{Coklat})$ bernilai **benar** (*Ani menyukai Coklat*). $\blacksquare$

---

## 6. Catatan Verifikasi vs `Jawaban UAS AI (1).pdf`

Hasil audit terhadap lembar jawaban arsip (`Jawaban UAS AI (1).pdf` — Renny Atikasari, G64190040):

| Nomor Soal | Status di `Jawaban UAS AI (1).pdf` | Catatan Koreksi / Verifikasi |
| :--- | :---: | :--- |
| **NB No. 1** (Bukti Conditional Independence) | **Keliru** | Langkah aljabarnya salah (menulis $P(X \mid Y, Z) = P(X \mid Z)P(X)$ dan mengasumsikan $X, Y$ bebas mutlak). Bukti yang benar cukup 3 baris via $P(X \mid Y, Z) = \frac{P(X, Y \mid Z)}{P(Y \mid Z)}$. |
| **NB No. 2a–d** (HIV ELISA) | **Sebagian besar cocok** | 2a (`0.023`), 2b (`0.06221`), 2d (`0.926`) cocok. Pada **2c**, arsip mendapat `0.97699` karena galat pembulatan memutar lewat Bayes; nilai eksak langsung $\frac{4.885}{5.000} = 0{,}977$. |
| **BN No. 3** (4 Teknik Inferensi) | **Nama cocok, redaksi kurang presisi** | 4 nama teknik benar, tetapi deskripsi *Diagnostic* ("data sebelumnya") dan *Causal* ("data setelahnya") agak membingungkan. Seharusnya *Diagnostic* = *effect $\to$ cause* (*bottom-up*) dan *Causal* = *cause $\to$ effect* (*top-down*). |
| **BN No. 4a** ($P(HD \mid D)$) | **Cocok eksak** | Hasil `0.34` benar. |
| **BN No. 4b** ($P(E \mid D)$) | **Beda interpretasi** | Teks soal hanya memberi syarat $D$ $\to$ jawaban eksak $P(E \mid D) = P(E) = \mathbf{0{,}7}$. Arsip menghitung $P(E \mid D, HD) = 0{,}5147$ (menambahkan kondisi $HD=\text{Yes}$ yang tidak tertulis di 4b). |
| **BN No. 4c** ($P(BP \mid D, E)$) | **Hasil akhir cocok, ada typo substitusi** | Di baris tengah, arsip salah menulis `0.4` alih-alih `0.75` untuk $P(HD=\text{No} \mid E=\text{Yes}, D=\text{Healthy})$, tetapi hasil akhirnya `0.3625` dihitung dengan angka yang benar (`0.75`). |
| **BN No. 4d** ($P(CP \mid E^c, D^c)$) | **Cocok** | Arsip menulis `0.6662` (pemotongan 4 desimal dari nilai eksak `0.66625`). |
| **DT No. 1 & 2** (ID3 `Inflated?`) | **Level 1 cocok, pohon belum selesai** | Semua angka Entropy & Gain Level 1 cocok, tetapi pada halaman 5 arsip **berhenti di Level 1** (cabang `Act = dip` masih `?`). Seharusnya dilanjutkan ke Level 2 dengan split `Age` ($\text{Gain} = 0{,}918296$) hingga daun murni (`ADULT -> T`, `CHILD -> F`). |
| **NN & DL No. 1 & 2** | **Cukup, perlu dilengkapi** | Di tabel No. 2 ada typo `DP` (seharusnya `DL`) dan hanya memuat 3 poin ringkas. |
| **Inference FOL A & B** | **Keliru / Tidak sesuai metode** | Bagian A banyak kesalahan sintaks FOPL (konstanta `Ani`/`Coklat` dijadikan predikat, `makanan(y) => y(Tempe, tahu)` tidak valid). Bagian B **tidak menggunakan Resolusi** (tidak ada negasi goal, CNF, maupun derivasi $\square$). |
