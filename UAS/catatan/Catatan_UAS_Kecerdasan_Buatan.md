# Catatan UAS — Kecerdasan Buatan (KOM1327 / KOM321)

**Mata Kuliah:** Kecerdasan Buatan (KOM1327 / KOM321) — Departemen Ilmu Komputer, Sekolah Sains Data, Matematika, dan Informatika (SSMI) IPB University  
**Dosen Pengampu (Materi Pasca-UTS):** Dr. Karlisa Priandana, Dr. Yeni Herdiyeni  
**Cakupan:** Materi Pasca-UTS (Kuliah 8/9 s.d. Kuliah 13/14)

---

## 1. Info Umum KOM1327 & Peta Materi Pasca-UTS

> **Catatan Administratif:** Tidak ditemukan file kontrak kuliah / silabus resmi di bagian *General* LMS pada paket bahan ini. Daftar topik berikut disusun berdasarkan seluruh slide kuliah, tugas latihan, dan bahan bacaan resmi yang diunggah untuk materi pasca-UTS.

### Daftar Lengkap Topik Pasca-UTS

| Pertemuan | Topik Utama | Sumber Slide / Bacaan |
| :--- | :--- | :--- |
| **Kuliah 8/9** | **Inference & First-Order Logic (FOL)** — Resolution, CNF, Horn Clause, Modus Ponens, Forward Chaining, Backward Chaining, Instantiation, Unification, Skolemization | `Pertemuan_9_-_Inference.pdf` (Dr. Karlisa Priandana) |
| **Kuliah 9** | **Naive Bayes & Latihan Bayes** — Probabilitas bersyarat, Teorema Bayes, Prior/Likelihood/Posterior/Evidence, Independensi kondisional, Zero-frequency & Laplace Smoothing | `Kuliah09-Naive-Bayes-YHY.pdf`, `tugas-bayes.pdf` (Dr. Yeni Herdiyeni) |
| **Kuliah 10/11** | **Bayesian Network & Dependency** — DAG, CPT, faktorisasi joint probability, 3 tipe koneksi (Linear/Serial, Diverging, Converging), d-separation, Explaining Away, 4 tipe inferensi, Causal BN (*do*-operator), Inferensi Eksak & Aproksimasi | `Kuliah_10_-_Bayesian_Network_YHY.pdf`, Charniak (1991) *Bayesian Networks without Tears*, `Day_14__2_21_02_.pdf` |
| **Kuliah 11/12** | **Learning from Observation & Decision Tree** — Learning Agent, Supervised/Unsupervised/Reinforcement Learning, Inductive Learning, Information Theory, Entropy, Information Gain, ID3/C4.5, Gini, Overfitting & Pruning | `Kuliah_12_-_Learning_from_Observation.pdf` |
| **Kuliah 12/13** | **Neural Network: Perceptron, Forward & Backward Propagation** — Neuron biologis vs formal, fungsi aktivasi (Sigmoid, ReLU, Tanh), MLP, Forward Pass, Loss (MSE), Gradient Descent, Chain Rule Backpropagation & Update Bobot | `kuliah_12_neural_network.pdf`, `kuliah13-neural-network.pdf` (Dr. Yeni Herdiyeni) |
| **Kuliah 13** | **Deep Learning & Review** — ML vs DL, Hierarchical Feature Learning, Discriminative vs Generative, Taksonomi DL (CNN, RNN/LSTM/GRU, GAN, Autoencoder/VAE, SOM, RBM, DBN, Hybrid, Transfer Learning), Transformer/Attention | `Kuliah_13_Deep_Learning.pdf`, Sarker (2021) `deep-learning.pdf` |

---

## 2. Kuliah 8/9: Inference & First-Order Logic (FOL)

### 2.1 Konsep Dasar Logika & Inferensi
* **Notasi:**
  * $KB \vdash_i \alpha$: kalimat $\alpha$ dapat diturunkan dari *Knowledge Base* ($KB$) menggunakan prosedur inferensi $i$.
  * $KB \models \alpha$ (*entailment*): setiap model yang membuat $KB$ bernilai benar juga membuat $\alpha$ bernilai benar.
* **Properti Prosedur Inferensi:**
  * **Soundness (Sahih):** Jika $KB \vdash_i \alpha$, maka $KB \models \alpha$ (tidak pernah menurunkan kesimpulan salah).
  * **Completeness (Lengkap):** Jika $KB \models \alpha$, maka $KB \vdash_i \alpha$ (mampu menurunkan semua kesimpulan yang benar secara semantik).
* **Validity & Satisfiability:**
  * **Valid (Tautologi):** Benar di **semua** model (contoh: $A \lor \neg A$, $A \Rightarrow A$). **Teorema Deduksi:** $KB \models \alpha \iff (KB \Rightarrow \alpha)$ valid.
  * **Satisfiable:** Benar di **minimal satu** model (contoh: $A \lor B$).
  * **Unsatisfiable (Kontradiksi):** Tidak benar di model mana pun (contoh: $A \land \neg A$).
  * **Proof by Contradiction (Refutation):**
    $$KB \models \alpha \iff (KB \land \neg \alpha) \text{ adalah unsatisfiable}$$

### 2.2 Sintaks First-Order Logic (FOL)
* **Term** (merujuk pada objek):
  * *Constant symbols*: `Fred`, `Japan`, `John`, `Nono`
  * *Variables*: `x`, `y`, `a`
  * *Function symbols*: `Mother-of(John)`, `F(x)`
* **Sentence (Kalimat):**
  * *Predicate* atas term: `on(a, b)`, `King(John)`, `t1 = t2`
  * *Connectives*: $\lor, \land, \Rightarrow, \Leftrightarrow, \neg$
  * *Quantifiers*: $\forall v.\,\Phi$ (*for all* / universal), $\exists v.\,\Phi$ (*there exists* / eksistensial).

### 2.3 Konversi ke CNF (Conjunctive Normal Form)
**CNF** adalah konjungsi ($\land$) dari disjungsi ($\lor$) literal (seperti *Product of Sums* / POS pada Rangkaian Digital), contoh: $(A \lor \neg B) \land (B \lor \neg C \lor \neg D)$.

**Langkah Konversi ke CNF (Propositional & FOL):**
1. **Eliminasi $\Leftrightarrow$:** ganti $\alpha \Leftrightarrow \beta$ dengan $(\alpha \Rightarrow \beta) \land (\beta \Rightarrow \alpha)$.
2. **Eliminasi $\Rightarrow$:** ganti $\alpha \Rightarrow \beta$ dengan $\neg \alpha \lor \beta$.
3. **Dorong $\neg$ ke dalam** (hukum De Morgan & negasi kuantor):
   * $\neg(\alpha \lor \beta) \equiv \neg \alpha \land \neg \beta$
   * $\neg(\alpha \land \beta) \equiv \neg \alpha \lor \neg \beta$
   * $\neg \forall x\, P(x) \equiv \exists x\, \neg P(x)$ dan $\neg \exists x\, P(x) \equiv \forall x\, \neg P(x)$
4. *(Khusus FOL)* **Standardize variables:** pastikan setiap kuantor memakai nama variabel unik.
5. *(Khusus FOL)* **Skolemization:** hilangkan kuantor eksistensial $\exists$:
   * Jika $\exists y$ tidak berada di dalam cakupan $\forall$, ganti $y$ dengan **Skolem constant** baru (misal $M_1$).
   * Jika $\exists y$ berada di dalam cakupan $\forall x_1, \dots, x_k$, ganti $y$ dengan **Skolem function** $F(x_1, \dots, x_k)$ (misal $\forall x\,\exists y\,\text{Loves}(x,y) \to \forall x\,\text{Loves}(x, F(x))$).
6. *(Khusus FOL)* **Drop universal quantifiers** ($\forall$) karena semua variabel yang tersisa implisit universal.
7. **Distribusi $\lor$ terhadap $\land$:** $(A \land B) \lor C \equiv (A \lor C) \land (B \lor C)$.

### 2.4 Algoritma Resolution
Untuk membuktikan $KB \models \alpha$ dengan *proof by contradiction*:
1. Ubah $KB \land \neg \alpha$ ke dalam bentuk **CNF** (kumpulan klausa).
2. Cari dua klausa yang memiliki **literal komplementer** ($l_i$ dan $\neg l_i$, atau pada FOL dapat disatukan melalui *unification*), lalu gabungkan sisanya (*resolvent*):
   $$\frac{l_1 \lor \dots \lor l_k, \quad m_1 \lor \dots \lor m_n}{l_1 \lor \dots \lor l_{i-1} \lor l_{i+1} \lor \dots \lor l_k \lor m_1 \lor \dots \lor m_{j-1} \lor m_{j+1} \lor \dots \lor m_n}$$
3. **Kondisi Berhenti:**
   * Jika muncul **empty clause** ($\square$ / `{}`) $\implies$ $KB \land \neg \alpha$ *unsatisfiable* $\implies$ **$KB \models \alpha$ ($\alpha$ TERBUKTI benar)**.
   * Jika tidak ada klausa baru lagi yang bisa dibentuk $\implies$ $KB \land \neg \alpha$ *satisfiable* $\implies$ **$KB \not\models \alpha$**.

**Contoh Wumpus World (Slide Kuliah 9):**
* $KB = (B_{1,1} \Leftrightarrow (P_{1,2} \lor P_{2,1})) \land \neg B_{1,1}$, Query $\alpha = \neg P_{1,2}$.
* $KB \land \neg \alpha = (B_{1,1} \Leftrightarrow (P_{1,2} \lor P_{2,1})) \land \neg B_{1,1} \land P_{1,2}$.
* CNF: $(\neg B_{1,1} \lor P_{1,2} \lor P_{2,1}) \land (\neg P_{1,2} \lor B_{1,1}) \land (\neg P_{2,1} \lor B_{1,1}) \land \neg B_{1,1} \land P_{1,2}$.
* Resolusi: $(\neg P_{1,2} \lor B_{1,1})$ dengan $\neg B_{1,1} \to \neg P_{1,2}$. Kemudian $\neg P_{1,2}$ dengan $P_{1,2} \to \square$ (*empty clause*). **Terbukti** $\neg P_{1,2}$ benar!

### 2.5 Horn Clause, Modus Ponens, Forward & Backward Chaining
* **Horn Clause:** Klausa disjungsi yang memiliki **paling banyak 1 literal positif**. Bentuk ekuivalen:
  * Fakta (*proposition symbol*): $C$
  * Aturan (*definite clause*): $\alpha_1 \land \dots \land \alpha_n \Rightarrow \beta$ (*body/premise* $\Rightarrow$ *head/conclusion*).
* **Modus Ponens (untuk Horn KB):**
  $$\frac{\alpha_1, \dots, \alpha_n, \quad \alpha_1 \land \dots \land \alpha_n \Rightarrow \beta}{\beta}$$
* **Forward Chaining (FC):**
  * **Prinsip:** *Data-driven* (maju dari fakta). Jalankan (*fire*) setiap aturan yang seluruh premisnya sudah terpenuhi di $KB$, tambahkan kesimpulannya ke $KB$, ulangi sampai *query* $Q$ ditemukan atau tidak ada fakta baru.
  * **Sifat:** *Sound* dan *complete* untuk Horn KB. Kekurangan: dapat melakukan banyak kerja yang tidak relevan dengan *goal*.
* **Backward Chaining (BC):**
  * **Prinsip:** *Goal-driven* (mundur dari *query* $Q$). Untuk membuktikan $Q$: cek apakah $Q$ sudah diketahui di $KB$, atau cari aturan dengan *head* = $Q$ lalu buktikan semua premisnya secara rekursif.
  * **Pencegahan loop & kerja berulang:** cek apakah *subgoal* baru sudah ada di *goal stack* (cegah loop), atau sudah pernah terbukti benar/gagal.
  * **Keunggulan:** Kompleksitas bisa jauh lebih kecil dari linear terhadap ukuran $KB$; cocok untuk *problem-solving*.

### 2.6 Inferensi di FOL: Instantiation & Unification
* **Universal Instantiation (UI):** Pada aturan $\forall x\, \alpha$, substitusikan $x$ dengan *ground term* apa pun $\{x / g\}$.
* **Existential Instantiation (EI):** Pada aturan $\exists x\, \alpha$, substitusikan $x$ dengan satu konstanta baru $k$ yang belum pernah dipakai di $KB$, lalu buang aturan $\exists$ tersebut.
* **Unification ($\text{UNIFY}(p, q) = \theta$):** Mencari substitusi $\theta$ (*Most General Unifier* / MGU) yang membuat dua ekspresi FOL identik ($p\theta = q\theta$), tanpa perlu menginstansiasi semua kemungkinan kombinasi konstanta.
  * Contoh: $\text{UNIFY}(\text{Knows}(\text{John}, x), \text{Knows}(\text{John}, \text{Jane})) = \{x/\text{Jane}\}$.
  * **Generalized Modus Ponens (GMP):** Menggabungkan premis dengan fakta menggunakan substitusi $\theta$ hasil unifikasi.
* **Contoh Klasik FOL (Colonel West — Slide Kuliah 9):**
  * Premis: $\text{American}(x) \land \text{Weapon}(y) \land \text{Sells}(x, y, z) \land \text{Hostile}(z) \Rightarrow \text{Criminal}(x)$; $\text{Owns}(\text{Nono}, M_1)$; $\text{Missile}(M_1)$; $\text{Missile}(x) \land \text{Owns}(\text{Nono}, x) \Rightarrow \text{Sells}(\text{West}, x, \text{Nono})$; $\text{Missile}(x) \Rightarrow \text{Weapon}(x)$; $\text{Enemy}(x, \text{America}) \Rightarrow \text{Hostile}(x)$; $\text{American}(\text{West})$; $\text{Enemy}(\text{Nono}, \text{America})$.
  * Dengan FC (atau BC) + Unifikasi $\{x/\text{West}, y/M_1, z/\text{Nono}\}$, terbukti $\text{Criminal}(\text{West})$.

---

## 3. Kuliah 9: Naive Bayes & Latihan Bayes

### 3.1 Teorema Bayes & Komponennya
$$P(Y \mid X) = \frac{P(X \mid Y)\, P(Y)}{P(X)}$$

| Komponen | Notasi | Arti |
| :--- | :--- | :--- |
| **Posterior Probability** | $P(Y \mid X)$ | Peluang kelas $Y$ **setelah** fitur/bukti $X$ diamati (target inferensi) |
| **Likelihood** | $P(X \mid Y)$ | Peluang munculnya fitur $X$ **jika** kelasnya adalah $Y$ |
| **Prior Probability** | $P(Y)$ | Peluang awal kelas $Y$ **sebelum** melihat fitur (dari frekuensi data latih) |
| **Evidence (Marginal Likelihood)** | $P(X)$ | Peluang munculnya fitur $X$ secara umum: $P(X) = \sum_y P(X \mid y)P(y)$ |

### 3.2 Asumsi Naive Bayes (Conditional Independence)
Disebut **"Naive"** karena mengasumsikan bahwa setiap fitur $X_1, X_2, \dots, X_n$ **saling bebas bersyarat** (*conditionally independent*) satu sama lain jika kelas $Y$ diketahui:
$$P(X_1, X_2, \dots, X_n \mid Y) = \prod_{i=1}^{n} P(X_i \mid Y)$$
Sehingga:
$$P(Y \mid X_1, \dots, X_n) \propto P(Y) \prod_{i=1}^{n} P(X_i \mid Y)$$
* **Aturan Keputusan (MAP — Maximum A Posteriori):**
  $$\hat{y} = \arg\max_{y} \; P(y) \prod_{i=1}^{n} P(X_i \mid y)$$
* **Mengapa $P(X)$ sering diabaikan saat klasifikasi?** Karena $P(X)$ bernilai **konstan/sama** untuk semua kandidat kelas $Y$, sehingga tidak mengubah urutan kelas pemenang. Namun, $P(X)$ **wajib dihitung** jika soal meminta **probabilitas posterior yang ternormalisasi** (jumlahnya = 1).
* **Urutan variabel fitur tidak berpengaruh** terhadap hasil karena perkalian bersifat komutatif.

### 3.3 Zero-Frequency Problem & Laplace Smoothing
* **Zero-Frequency Problem:** Jika suatu nilai fitur $x_i$ tidak pernah muncul bersama kelas $y$ di data latih, maka $P(x_i \mid y) = 0$. Akibatnya, seluruh hasil perkalian posterior menjadi **0**, menghapus informasi dari semua fitur lainnya.
* **Solusi — Laplace Smoothing (Additive Smoothing) dengan parameter $\alpha$** (umumnya $\alpha = 1$):
  $$P(X_i = x \mid Y = y) = \frac{\text{count}(X_i = x, Y = y) + \alpha}{\text{count}(Y = y) + \alpha \cdot K_i}$$
  di mana $K_i$ adalah jumlah nilai unik (*kategori*) yang mungkin pada fitur $X_i$.
* **Frequentist vs Bayesian:**
  * *Frequentist*: probabilitas = frekuensi jangka panjang; parameter dianggap tetap, data acak.
  * *Bayesian*: probabilitas = derajat kepercayaan (*degree of belief*) yang diperbarui dengan data (Prior $\to$ Posterior).

### 3.4 Contoh Perhitungan Lengkap dari `tugas-bayes.pdf`

#### Kasus 1: Prediksi Pembelian Produk (10 Data Latih)
Dataset: 10 baris (`Membeli = Ya` sebanyak 6 baris; `Membeli = Tidak` sebanyak 4 baris).
* **Prior:**
  * $P(\text{Ya}) = \frac{6}{10} = 0.6$, $\quad P(\text{Tidak}) = \frac{4}{10} = 0.4$
* **Data Uji:** $X = (\text{Umur}=\text{Muda}, \text{Pendapatan}=\text{Rendah}, \text{Mahasiswa}=\text{Ya})$.
* **Likelihood:**
  * $P(\text{Muda} \mid \text{Ya}) = \frac{1}{6} \approx 0.1667$, $\quad P(\text{Muda} \mid \text{Tidak}) = \frac{4}{4} = 1.0$
  * $P(\text{Rendah} \mid \text{Ya}) = \frac{4}{6} \approx 0.6667$, $\quad P(\text{Rendah} \mid \text{Tidak}) = \frac{2}{4} = 0.5$
  * $P(\text{Mahasiswa=Ya} \mid \text{Ya}) = \frac{4}{6} \approx 0.6667$, $\quad P(\text{Mahasiswa=Ya} \mid \text{Tidak}) = \frac{1}{4} = 0.25$
* **Skor Unnormalized:**
  * $S_{\text{Ya}} = 0.6 \times \frac{1}{6} \times \frac{4}{6} \times \frac{4}{6} = \frac{2}{45} \approx 0.0444$
  * $S_{\text{Tidak}} = 0.4 \times 1.0 \times 0.5 \times 0.25 = 0.0500$
* **Evidence & Normalisasi:**
  * $P(X) = S_{\text{Ya}} + S_{\text{Tidak}} = 0.0444 + 0.0500 = 0.0944$ (tepatnya $\frac{17}{180}$)
  * $P(\text{Ya} \mid X) = \frac{0.0444}{0.0944} = \frac{8}{17} \approx \mathbf{0.4706}$ (47.06%)
  * $P(\text{Tidak} \mid X) = \frac{0.0500}{0.0944} = \frac{9}{17} \approx \mathbf{0.5294}$ (52.94%)
* **Kesimpulan:** Kelas terpilih adalah **Tidak Membeli** karena $P(\text{Tidak} \mid X) > P(\text{Ya} \mid X)$. Meski *prior* `Ya` lebih tinggi (0.6), *likelihood* fitur `Umur=Muda` jauh lebih kuat pada kelas `Tidak` (1.0 vs 0.1667).

#### Kasus 2: Prediksi Penyakit Tanaman Padi
Diketahui: $P(\text{Penyakit})=0.35$, $P(\text{Sehat})=0.65$; $P(\text{Bercak} \mid \text{Penyakit})=0.8$, $P(\text{Bercak} \mid \text{Sehat})=0.2$; $P(\text{Menguning} \mid \text{Penyakit})=0.7$, $P(\text{Menguning} \mid \text{Sehat})=0.3$.
* **Data Uji:** Bercak = Ya, Menguning = Ya.
* $S_{\text{Penyakit}} = 0.35 \times 0.8 \times 0.7 = \mathbf{0.196}$
* $S_{\text{Sehat}} = 0.65 \times 0.2 \times 0.3 = \mathbf{0.039}$
* Evidence $P(X) = 0.196 + 0.039 = 0.235$
* Posterior ternormalisasi: $P(\text{Penyakit} \mid X) = \frac{0.196}{0.235} \approx \mathbf{83.40\%}$, $P(\text{Sehat} \mid X) = \frac{0.039}{0.235} \approx \mathbf{16.60\%}$.
* **Kesimpulan:** Tanaman diprediksi mengalami **Penyakit**.

---

## 4. Kuliah 10/11: Bayesian Network & Dependency

### 4.1 Definisi & Komponen Bayesian Network (BN)
**Bayesian Network** (juga disebut *belief network*, *knowledge map*, *probabilistic causal network*) adalah *Probabilistic Graphical Model* berupa **DAG (Directed Acyclic Graph)** di mana:
* **Node (Simpul):** merepresentasikan peubah acak (*random variables*).
* **Edge (Panah berarah):** merepresentasikan relasi ketergantungan langsung / sebab-akibat. Tidak boleh ada siklus (*acyclic*).
* **CPT (Conditional Probability Table):** setiap node $X_i$ memiliki tabel peluang $P(X_i \mid \text{Parents}(X_i))$. Untuk *root node* (tanpa *parent*), diberikan *prior probability* $P(X_i)$.

**Perbedaan Naive Bayes vs Bayesian Network:**
* **Naive Bayes:** Semua fitur diasumsikan saling bebas bersyarat terhadap kelas (struktur bintang satu arah dari kelas ke fitur).
* **Bayesian Network:** Variabel input boleh saling bergantung (*dependent*) melalui struktur DAG yang fleksibel.

**Efisiensi Parameter:** Distribusi gabungan penuh untuk $n$ variabel biner butuh $2^n - 1$ angka (misal 5 variabel butuh 31 angka). Dengan BN Charniak (*family-out*), cukup **10 angka** CPT!

### 4.2 Faktorisasi Joint Probability (Chain Rule untuk BN)
Berdasarkan asumsi Markov lokal (setiap node bebas bersyarat dari *non-descendants*-nya jika *parents*-nya diketahui):
$$P(X_1, X_2, \dots, X_n) = \prod_{i=1}^{n} P(X_i \mid \text{Parents}(X_i))$$

*Contoh (Charniak — Family-Out):*
$$P(fo, bp, lo, do, hb) = P(fo)\, P(bp)\, P(lo \mid fo)\, P(do \mid fo, bp)\, P(hb \mid do)$$

*Contoh (Cancer Network — Slide Kuliah 10):*
$$P(A, G, E, S, C, L, SC) = P(A)\, P(G)\, P(E \mid A)\, P(S \mid A, G)\, P(C \mid E, S)\, P(L \mid C)\, P(SC \mid C)$$

### 4.3 Tiga Tipe Koneksi, d-Separation, dan Explaining Away

| Tipe Koneksi | Struktur Panah | Tanpa Evidence di Tengah ($Z$ tidak diamati) | Dengan Evidence di Tengah ($Z$ diamati) | Contoh (Charniak / Cancer) |
| :--- | :--- | :--- | :--- | :--- |
| **Linear (Serial)** | $X \to Z \to Y$ | **Dependent** (jalur terbuka) | **Independent** ($X \perp Y \mid Z$, jalur *blocked*) | `family-out` $\to$ `dog-out` $\to$ `hear-bark` |
| **Diverging (Common Cause)** | $X \leftarrow Z \to Y$ | **Dependent** (jalur terbuka) | **Independent** ($X \perp Y \mid Z$, jalur *blocked*) | `light-on` $\leftarrow$ `family-out` $\to$ `dog-out` |
| **Converging (Common Effect / V-structure)** | $X \to Z \leftarrow Y$ | **Independent** ($X \perp Y$, jalur *blocked*) | **Dependent** ($X \not\perp Y \mid Z$ atau keturunan $Z$ diamati — jalur **terbuka!**) | `family-out` $\to$ `dog-out` $\leftarrow$ `bowel-problem` |

* **Aturan d-Separation:** Sebuah jalur $p$ antara $X$ dan $Y$ dikatakan **d-separated (blocked)** oleh himpunan *evidence* $E$ jika terdapat minimal satu node internal $m$ di jalur $p$ sehingga:
  1. $m$ bertipe **linear** ($i \to m \to j$) atau **diverging** ($i \leftarrow m \to j$) dan **$m \in E$**, ATAU
  2. $m$ bertipe **converging** ($i \to m \leftarrow j$) dan **$m \notin E$ serta tidak ada keturunan (descendant) $m$ yang $\in E$**.
  Jika **semua** jalur antara $X$ dan $Y$ terblokir oleh $E$, maka $X \perp Y \mid E$.
* **Explaining Away (Efek Interkausal pada Converging):**
  * Awalnya `Smoking` ($S$) dan `Exposure to Toxics` ($E$) saling independen ($E \perp S$).
  * Jika diamati `Cancer` ($C$) atau keturunannya (`Lung Tumor`), peluang $S$ dan $E$ sama-sama naik.
  * Jika kemudian diketahui pasien adalah perokok berat ($S=\text{heavy}$), maka penyebab kanker sudah "terjelaskan" (*explained away*), sehingga peluang $E=\text{heavy}$ **turun kembali**:
    $$P(E=\text{heavy} \mid C=\text{malignant}) > P(E=\text{heavy} \mid C=\text{malignant}, S=\text{heavy})$$

### 4.4 Empat Tipe Inferensi dalam Bayesian Network
1. **Diagnostic Inference (*Bottom-up*):** Menebak penyebab ($Q$) dari akibat yang diamati ($E$). Contoh: $P(fo \mid do)$.
2. **Causal / Predictive Inference (*Top-down*):** Memprediksi akibat ($Q$) dari penyebab ($E$). Contoh: $P(do \mid fo)$.
3. **Intercausal Inference (*Explaining Away*):** Dua penyebab bersaing menjelaskan satu akibat yang sama.
4. **Mixed / Combined Inference:** Gabungan dua atau lebih tipe inferensi di atas. Contoh: $P(C=\text{malignant} \mid \text{Age}>60, \text{Gender}=\text{male}, \text{Serum Calcium}=\text{high})$.

**Contoh Perhitungan (Charniak Family-Out):**
CPT: $P(fo)=0.15, P(bp)=0.01, P(lo \mid fo)=0.6, P(lo \mid \neg fo)=0.05, P(hb \mid do)=0.7, P(hb \mid \neg do)=0.01$, $P(do \mid fo,bp)=0.99, P(do \mid fo,\neg bp)=0.90, P(do \mid \neg fo,bp)=0.97, P(do \mid \neg fo,\neg bp)=0.30$.
* **Causal:** $P(do \mid fo) = P(do \mid fo,bp)P(bp) + P(do \mid fo,\neg bp)P(\neg bp) = 0.99(0.01) + 0.90(0.99) = 0.9009 \approx 0.90$.
* **Marginal $P(do)$:** $P(do \mid \neg fo) = 0.97(0.01) + 0.30(0.99) = 0.3067 \implies P(do) = 0.9009(0.15) + 0.3067(0.85) = 0.39583 \approx 0.40$.
* **Diagnostic:** $P(fo \mid do) = \frac{P(do \mid fo) P(fo)}{P(do)} = \frac{0.9009 \times 0.15}{0.39583} \approx \mathbf{0.341}$ (di slide dibulatkan: $\frac{0.90 \times 0.15}{0.4} \approx 0.34$).

### 4.5 Inferensi Eksak, Aproksimasi, dan Causal BN (Charniak & Day 14)
* **Kompleksitas Umum:** Evaluasi/inferensi eksak pada BN umum bersifat **NP-hard**.
* **Inferensi Eksak:**
  * **Singly Connected Network (Polytree):** Hanya ada maksimal 1 jalur (tanpa mempedulikan arah) antar dua node $\implies$ bisa diselesaikan dalam waktu **linear** (Pearl's belief propagation).
  * **Multiply Connected Network:** Terdapat lebih dari 1 jalur antar node $\implies$ diubah menjadi polytree dengan teknik **Clustering / Junction Tree** (menggabungkan node menjadi *super-node* dengan *cross-product* nilai, misal Lauritzen-Spiegelhalter). Kelemahan: ledakan kombinatorial jika jaringan padat.
* **Inferensi Aproksimasi (Sampling):**
  * **Logic Sampling (Henrion):** Ambil sampel acak dari *root* sesuai *prior*, lalu turun ke bawah sesuai CPT, hitung frekuensi kemunculan.
  * Performa algoritma eksak dipengaruhi oleh **topologi** jaringan, sedangkan aproksimasi dipengaruhi oleh **nilai probabilitas (kuantitas)**-nya.
* **Causal BN & Intervensi (`Day_14` — Judea Pearl):**
  * Membedakan probabilitas **observasional/evidensial** $P(Y \mid X=x)$ dari probabilitas **intervensi kausal** $P(Y \mid \text{do}(X=x))$.
  * Menghitung $\text{do}(X=x)$ dilakukan dengan **mutilasi graf** (*graph mutilation*): hapus semua panah yang **masuk** ke node $X$, lalu tetapkan nilai $X=x$.
  * Dua DAG bersifat *observationally equivalent* jika memiliki **skeleton** (graf tak berarah) dan **v-structure** yang sama.

---

## 5. Kuliah 11/12: Learning from Observation & Decision Tree

### 5.1 Learning Agent & Jenis Pembelajaran Mesin
* **Mengapa perlu Learning Agent?** Lingkungan selalu berubah, dan manusia/programmer tidak mungkin menuliskan seluruh aturan untuk semua situasi.
* **Komponen Learning Agent:** *Problem Solving Engine* (menggunakan *Knowledge Base* & *Ontology*) + *Learning Engine* (memperluas/memperbaiki *Knowledge Base* dari pengalaman/percept).
* **Tiga Paradigma Utama Machine Learning:**
  1. **Supervised Learning:** Data latih memiliki pasangan $(x, y)$ (input + label/output target). Tujuan: mempelajari fungsi pemetaan $f: X \to Y$ (klasifikasi & regresi).
  2. **Unsupervised Learning:** Data latih **tidak berlabel**. Tujuan: menemukan pola/struktur tersembunyi (clustering, reduksi dimensi).
  3. **Reinforcement Learning:** Agen berinteraksi dengan lingkungan, mengambil aksi, dan menerima sinyal *reward/punishment* (*reinforcement signal*) untuk memaksimalkan *reward* jangka panjang.
* **Inductive Learning & Occam's Razor:** Memilih hipotesis $h$ yang konsisten dengan data latih sekaligus paling sederhana (*consistency & simplicity*) agar memiliki **generalisasi** yang baik (*bias-variance tradeoff* pada *curve-fitting*).

### 5.2 Decision Tree, Information Theory, Entropy & Information Gain
**Decision Tree** memetakan vektor atribut ke keputusan melalui serangkaian tes di *internal node*, cabang nilai atribut, hingga *leaf node* (label kelas). Setiap jalur dari *root* ke *leaf* dapat dikonversi langsung menjadi aturan **IF-THEN** yang mudah diinterpretasi.

1. **Entropy (Mengukur Impurity / Ketidakmurnian Node $S$):**
   $$\text{Entropy}(S) = -\sum_{j=1}^{c} p_j \log_2 p_j$$
   Untuk klasifikasi biner (proporsi positif $p$, negatif $q = 1-p$):
   $$\text{Entropy}(S) = -p \log_2 p - q \log_2 q$$
   * **Minimum = 0:** Node murni (*pure*), semua data berada di satu kelas (informasi paling tinggi).
   * **Maksimum = $\log_2 c$** (= 1 untuk 2 kelas): Data terbagi rata di semua kelas (ketidakpastian tertinggi).
   * Konvensi: $0 \log_2 0 = 0$.

2. **Information Gain (Kriteria Split Algoritma ID3):**
   Mengukur penurunan *entropy* setelah node induk $S$ dipecah berdasarkan atribut $A$ menjadi $k$ partisi $S_1, \dots, S_k$:
   $$\text{Gain}(S, A) = \text{Entropy}(S) - \sum_{i=1}^{k} \frac{|S_i|}{|S|} \text{Entropy}(S_i)$$
   Algoritma **ID3** memilih atribut dengan **Information Gain terbesar** secara *greedy* (*top-down*).

3. **Variasi & Perluasan (C4.5 dan CART/Gini):**
   * **Kelemahan ID3 (Information Gain):** Bias memilih atribut yang memiliki sangat banyak nilai unik (misal `ID_Mahasiswa`, menghasilkan partisi murni tapi tidak bisa generalisasi).
   * **C4.5 (Gain Ratio):** Menormalisasi Information Gain dengan *Split Information*:
     $$\text{GainRatio}(S, A) = \frac{\text{Gain}(S, A)}{\text{SplitInfo}(S, A)}, \qquad \text{SplitInfo}(S, A) = -\sum_{i=1}^{k} \frac{|S_i|}{|S|} \log_2 \frac{|S_i|}{|S|}$$
     C4.5 juga mampu menangani atribut kontinu (*threshold split*) dan *missing values*.
   * **Gini Impurity (digunakan oleh CART):**
     $$\text{Gini}(S) = 1 - \sum_{j=1}^{c} p_j^2$$
     (Minimum 0 saat murni; maksimum $1 - \frac{1}{c} = 0.5$ untuk 2 kelas seimbang).

### 5.3 Contoh Perhitungan ID3: Dataset Play Tennis (Slide Kuliah 12)
Total 14 data: **9 Yes**, **5 No**.
* **Entropy Root:**
  $$\text{Entropy}(S) = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx \mathbf{0.94\text{ bits}}$$
* **Perhitungan Gain tiap atribut di Root:**
  * **Outlook** (Sunny: 2Y/3N $\to E=0.97$; Overcast: 4Y/0N $\to E=0.0$; Rainy: 3Y/2N $\to E=0.97$):
    $$\text{Gain}(\text{Outlook}) = 0.94 - \left(\frac{5}{14}(0.97) + \frac{4}{14}(0.0) + \frac{5}{14}(0.97)\right) = 0.94 - 0.69 = \mathbf{0.25\text{ bits}}$$
  * **Humidity:** $0.94 - 0.79 = 0.15$ bits
  * **Windy:** $0.94 - 0.89 = 0.05$ bits
  * **Temperature:** $0.94 - 0.91 = 0.03$ bits
* **Root terpilih:** `Outlook` (Gain terbesar = 0.25).
  * Cabang `Overcast` $\to$ langsung daun **Yes** ($E = 0$).
  * Cabang `Sunny` (2Y/3N, $E=0.97$) $\to$ Gain terbesar adalah `Humidity` (Gain = 0.97): `High` $\to$ **No**, `Normal` $\to$ **Yes**.
  * Cabang `Rainy` (3Y/2N, $E=0.97$) $\to$ Gain terbesar adalah `Windy` (Gain = 0.97): `False/Weak` $\to$ **Yes**, `True/Strong` $\to$ **No**.
* **Konversi ke Aturan (Rules):**
  * `R1`: IF `(Outlook=Sunny) AND (Humidity=High)` THEN `Play=No`
  * `R2`: IF `(Outlook=Sunny) AND (Humidity=Normal)` THEN `Play=Yes`
  * `R3`: IF `(Outlook=Overcast)` THEN `Play=Yes`
  * `R4`: IF `(Outlook=Rain) AND (Wind=Strong)` THEN `Play=No`
  * `R5`: IF `(Outlook=Rain) AND (Wind=Weak)` THEN `Play=Yes`

### 5.4 Overfitting & Pruning pada Decision Tree
* **Overfitting:** Pohon tumbuh terlalu dalam sehingga menghafal *noise* pada data latih (*training error* sangat kecil, tetapi *validation/test error* membesar).
* **Solusi — Pruning (Pemangkasan):**
  * **Pre-pruning (Early Stopping):** Hentikan pemecahan cabang lebih awal (misal dengan membatasi *max depth*, jumlah sampel minimum per daun, atau *threshold* minimal Information Gain).
  * **Post-pruning:** Biarkan pohon tumbuh penuh terlebih dahulu, lalu pangkas sub-pohon dari bawah ke atas jika pemangkasan meningkatkan akurasi pada *validation set* (contoh: *Reduced Error Pruning*, *Cost-Complexity Pruning*).

---

## 6. Kuliah 12/13: Neural Network, Perceptron, Forward & Backward Propagation

### 6.1 Struktur Neuron Buatan & Perceptron
Terinspirasi dari neuron biologis (McCulloch & Pitts 1943; Frank Rosenblatt's Perceptron 1958).
* **Kombinasi Linier (Net Input):**
  $$z = \sum_{i=1}^{K} w_i x_i + b = \mathbf{w}^T \mathbf{x} + b$$
* **Output Neuron:**
  $$a = f(z)$$
  di mana $x_i$ = input, $w_i$ = bobot (*weight*), $b$ = bias, dan $f(\cdot)$ = fungsi aktivasi.
* **Perceptron Learning Rule (Single-Layer Perceptron):**
  Untuk output biner $\hat{y} = \text{step}(z)$ dan target $t$:
  $$w_i \leftarrow w_i + \eta (t - \hat{y}) x_i, \qquad b \leftarrow b + \eta (t - \hat{y})$$
  *Keterbatasan:* Single-layer perceptron hanya mampu memisahkan data yang **linearly separable** (gagal pada gerbang **XOR**). Solusinya adalah **Multilayer Perceptron (MLP)** dengan $\ge 1$ *hidden layer* dan fungsi aktivasi **non-linear**.

### 6.2 Fungsi Aktivasi (Activation Functions)
Berfungsi menambahkan **non-linearitas** agar jaringan dapat mempelajari pola kompleks ("membengkokkan" ruang fitur) serta membatasi rentang output neuron.

| Fungsi Aktivasi | Rumus $f(z)$ | Rentang Output | Turunan $f'(z)$ | Karakteristik |
| :--- | :--- | :--- | :--- | :--- |
| **Sigmoid** | $\sigma(z) = \dfrac{1}{1 + e^{-z}}$ | $(0, 1)$ | $\sigma(z)(1 - \sigma(z))$ | Output seperti probabilitas; rentan *vanishing gradient* di nilai ekstrem ($\|z\|$ besar) |
| **Tanh** | $\tanh(z) = \dfrac{e^z - e^{-z}}{e^z + e^{-z}}$ | $(-1, 1)$ | $1 - \tanh^2(z)$ | *Zero-centered* (simetris di 0); masih rentan *vanishing gradient* |
| **ReLU** | $\text{ReLU}(z) = \max(0, z)$ | $[0, \infty)$ | $1$ jika $z>0$; $0$ jika $z<0$ | Komputasi cepat, mengurangi *vanishing gradient*; risiko *dying ReLU* untuk $z<0$ |
| **Softmax** | $\dfrac{e^{z_j}}{\sum_k e^{z_k}}$ | $(0, 1)$, total $= 1$ | — | Umum digunakan di *output layer* untuk klasifikasi multi-kelas |

*Nilai acuan Sigmoid yang sering muncul:* $\sigma(0) = 0.5$, $\sigma(1) \approx 0.731$, $\sigma(2) \approx 0.88$, $\sigma(-3) \approx 0.05$.

### 6.3 Multilayer Perceptron (MLP), Forward Pass, Loss & Backpropagation
* **Arsitektur MLP:** *Input Layer* $\to$ *Hidden Layer(s)* $\to$ *Output Layer*. ("Deep" berarti memiliki banyak *hidden layer*, $N \ge 2$.)
* **Tahapan Forward Propagation:**
  1. Masukkan input $(x_1, x_2, \dots)$.
  2. Hitung $z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)}$ dan aktivasi $a^{(l)} = f(z^{(l)})$ pada setiap *hidden layer* hingga *output layer* menghasilkan prediksi $y$.
* **Loss Function (Mean Squared Error / Half-MSE di Slide):**
  $$L = \frac{1}{2}(y - t)^2$$
  *(Faktor $\frac{1}{2}$ memudahkan turunan karena pangkat 2 saling meniadakan: $\frac{\partial L}{\partial y} = y - t$.)*
* **Backward Propagation (Chain Rule) & Gradient Descent:**
  Tujuan: meminimalkan $L$ dengan menggeser bobot berlawanan arah gradien:
  $$w_{\text{baru}} = w_{\text{lama}} - \eta \frac{\partial L}{\partial w}$$
  di mana $\eta$ adalah *learning rate*.
  * **Gradien Bobot Output Layer ($w_{h,o}$ dengan aktivasi Sigmoid):**
    $$\frac{\partial L}{\partial w_{h,o}} = \underbrace{\frac{\partial L}{\partial y}}_{(y - t)} \cdot \underbrace{\frac{\partial y}{\partial z_{\text{out}}}}_{y(1 - y)} \cdot \underbrace{\frac{\partial z_{\text{out}}}{\partial w_{h,o}}}_{a_h} = \delta_o \cdot a_h$$
    dengan sinyal error output $\delta_o = (y - t)\, y(1 - y)$.
  * **Gradien Bobot Hidden Layer ($w_{i,h}$ dengan aktivasi Sigmoid):**
    $$\delta_h = \left(\sum_{o} \delta_o \, w_{h,o}\right) a_h (1 - a_h), \qquad \frac{\partial L}{\partial w_{i,h}} = \delta_h \cdot x_i$$

### 6.4 Contoh Perhitungan Lengkap Forward & Backward Pass (`kuliah13-neural-network.pdf`)
**Diketahui:**
* Input: $x_1 = 30,\; x_2 = 70$. Aktivasi: Sigmoid. Target: $t = 0.90$. Learning rate: $\eta = 0.1$.
* Bobot Input $\to$ Hidden: $w_{1,1}=0.5,\; w_{2,1}=0.1,\; b_{h1}=1.0$; $\quad w_{1,2}=-0.3,\; w_{2,2}=0.8,\; b_{h2}=0.0$.
* Bobot Hidden $\to$ Output: $w_{h1,o}=2.0,\; w_{h2,o}=-1.5,\; b_o=0.5$.

**1. Forward Propagation:**
* Hidden neuron 1: $z_{h1} = 0.5(30) + 0.1(70) + 1.0 = 23.0 \implies a_{h1} = \sigma(23.0) \approx 1.0$
* Hidden neuron 2: $z_{h2} = -0.3(30) + 0.8(70) + 0.0 = 47.0 \implies a_{h2} = \sigma(47.0) \approx 1.0$
* Output neuron: $z_{\text{out}} = 2.0(1.0) + (-1.5)(1.0) + 0.5 = 1.0 \implies y = \sigma(1.0) = \frac{1}{1+e^{-1}} \approx \mathbf{0.731}$

**2. Hitung Loss:**
$$L = \frac{1}{2}(0.731 - 0.90)^2 = \frac{1}{2}(-0.169)^2 \approx \mathbf{0.0143}$$

**3. Backward Propagation (Update Bobot Output Layer):**
* Turunan sigmoid output: $y(1 - y) = 0.731 \times 0.269 = 0.1966$
* Gradien:
  $$\frac{\partial L}{\partial w_{h1,o}} = (0.731 - 0.90) \times 0.1966 \times 1.0 = (-0.169)(0.1966) \approx -0.0332$$
  (Karena $a_{h2} = 1.0$, maka $\frac{\partial L}{\partial w_{h2,o}} \approx -0.0332$ juga.)
* Update bobot ($\eta = 0.1$):
  $$w_{h1,o}^{\text{new}} = 2.0 - 0.1(-0.0332) = \mathbf{2.00332}$$
  $$w_{h2,o}^{\text{new}} = -1.5 - 0.1(-0.0332) = \mathbf{-1.49668}$$
  *(Bobot naik karena prediksi $0.731 <$ target $0.90$, sehingga pada iterasi berikutnya prediksi makin mendekati $0.90$.)*

---

## 7. Kuliah 13: Deep Learning & Review

### 7.1 ML Tradisional vs Deep Learning
* **Alur Pembangunan Sistem AI:** *Data Understanding & Preprocessing* $\to$ *Model Building & Training* (Training, Validation, Testing) $\to$ *Validation & Generalization*.
* **Perbedaan Kunci:**

| Aspek | Machine Learning Tradisional | Deep Learning (DL) |
| :--- | :--- | :--- |
| **Feature Engineering** | Manual (*handcrafted features* butuh pakar domain) | **Otomatis / End-to-End** (*hierarchical representation*: pixels $\to$ edges $\to$ textures $\to$ parts $\to$ objects, terinspirasi *Visual Cortex*) |
| **Kebutuhan Data** | Bekerja baik pada data kecil–menengah | Membutuhkan **data sangat besar** (performa terus naik seiring data membesar; buruk pada data kecil) |
| **Hardware & Waktu Latih** | CPU cukup, latih cepat (detik–jam) | Butuh **GPU/TPU** (operasi matriks/tensor paralel), waktu latih lama, tapi *inference/testing* cepat |
| **Interpretabilitas** | Relatif tinggi (misal Decision Tree: aturan IF-THEN) | Cenderung **Black-box** (sulit dijelaskan secara eksplisit) |

### 7.2 Discriminative vs Generative Models
* **Discriminative Models:** Mempelajari batas keputusan (*decision boundary*) atau distribusi bersyarat $P(Y \mid X)$ secara langsung untuk klasifikasi.
  * *Contoh:* k-NN, Logistic Regression, SVM, Decision Tree, Random Forest, Conditional Random Fields (CRF), **MLP, CNN, RNN**.
* **Generative Models:** Mempelajari distribusi gabungan $P(X, Y)$ atau distribusi data $P(X)$ sehingga mampu membangkitkan (*generate*) sampel baru dan belajar dari data tak berlabel.
  * *Contoh:* **Naive Bayes**, Bayesian Network, LDA, Gaussian Mixture Model (GMM), Hidden Markov Model (HMM), **RBM, DBN, Autoencoder / VAE, GAN**.

### 7.3 Taksonomi Arsitektur Deep Learning (`Kuliah_13_Deep_Learning.pdf` & Sarker 2021)

#### A. Deep Networks untuk Supervised / Discriminative Learning
1. **MLP (Multi-Layer Perceptron):** Fondasi *feedforward* DNN (*fully connected*), dilatih dengan Backpropagation + optimizer (SGD, L-BFGS, Adam).
2. **CNN (Convolutional Neural Network / ConvNet):**
   * Dirancang khusus untuk data spasial/2D (citra, video, medis).
   * Komponen utama: **Convolution layer** (ekstraksi fitur lokal dengan *filter/kernel*), **Pooling layer** (downsampling & reduksi dimensi), **Fully Connected layer**, serta **Dropout** untuk mencegah *overfitting*.
   * Arsitektur populer: **AlexNet, VGG, Inception, ResNet, Xception**.
3. **RNN (Recurrent Neural Network) & Variannya:**
   * Dirancang untuk data **sekuensial / time-series / teks / suara** karena memiliki *feedback connection* ("memori" dari langkah waktu sebelumnya).
   * Kelemahan RNN standar: **Vanishing Gradient** pada sekuens panjang.
   * **LSTM (Long Short-Term Memory):** Mengatasi *vanishing gradient* dengan *memory cell* dan **3 gerbang (gates)**: **Forget Gate** (buang info tak relevan), **Input Gate** (simpan info baru), **Output Gate** (kontrol output).
   * **BiLSTM (Bidirectional LSTM):** Dua LSTM berjalan maju dan mundur sekaligus (menangkap konteks masa lalu & masa depan; sangat populer di NLP).
   * **GRU (Gated Recurrent Unit):** Varian lebih ringan dari LSTM dengan **2 gerbang**: **Reset Gate** dan **Update Gate** (tanpa output gate terpisah) $\implies$ parameter lebih sedikit & komputasi lebih cepat.

#### B. Deep Networks untuk Unsupervised / Generative Learning
1. **Autoencoder (AE):** Terdiri dari **Encoder** (kompresi input) $\to$ **Code / Latent Space** $\to$ **Decoder** (rekonstruksi input). Digunakan untuk reduksi dimensi, *denoising*, deteksi anomali, ekstraksi fitur. (AE 1-layer linier setara dengan PCA.)
   * *Varian:* **Sparse AE (SAE)** (penalti sparsity), **Denoising AE (DAE)** (latih dari input ber-noise untuk merekonstruksi input bersih), **Contractive AE (CAE)** (robust terhadap perubahan kecil input), **Variational AE (VAE)** (memetakan input ke parameter distribusi probabilitas seperti $\mu, \sigma^2$ Gaussian untuk *generative modeling*).
2. **GAN (Generative Adversarial Network — Ian Goodfellow):**
   * Dua jaringan yang saling berkompetisi (*adversarial*): **Generator ($G$)** membuat data sintetis menyerupai asli untuk menipu $D$, sedangkan **Discriminator ($D$)** membedakan data asli vs palsu dari $G$. Aplikasi: augmentasi data, sintesis citra/video/suara.
3. **SOM (Self-Organizing Map / Kohonen Map):** *Competitive learning* (bukan backprop) untuk memetakan data berdimensi tinggi ke grid 2D dengan mempertahankan topologi (clustering & visualisasi).
4. **RBM (Restricted Boltzmann Machine) & DBN (Deep Belief Network):**
   * **RBM:** Jaringan stokastik generatif (*visible* & *hidden layer*, tanpa koneksi intra-layer), dilatih dengan *Contrastive Divergence*.
   * **DBN:** Tumpukan (*stacked*) RBM atau AE yang dilatih secara *unsupervised* lapis demi lapis lalu di-*fine-tune*.

#### C. Hybrid, Transfer Learning, Reinforcement Learning & Attention/Transformer
* **Hybrid Deep Learning:** Menggabungkan 2+ model untuk memanfaatkan kelebihan keduanya, misal: `CNN + LSTM` (fitur spasial + temporal), `AE + GAN`, `DBN + MLP`, atau `CNN + SVM`.
* **Deep Transfer Learning (DTL):** Menggunakan bobot *pre-trained model* dari domain sumber lalu dilakukan **fine-tuning** pada tugas target — sangat vital saat data berlabel terbatas (misal citra medis).
* **Deep Reinforcement Learning (DRL):** Menggabungkan DL dengan RL untuk mengambil keputusan pada ruang state berdimensi tinggi.
* **Attention Mechanism & Transformer:** Disebut dalam aplikasi NLP/Hybrid (`CNN + Attention`); mekanisme *self-attention* memungkinkan pemrosesan sekuens secara paralel dan menangkap ketergantungan jarak jauh lebih baik daripada RNN/LSTM.
* **Framework DL Populer:** **PyTorch** (dengan Lightning), **TensorFlow** (dengan **Keras**).

---

## 8. Rumus Wajib Hafal & Jebakan Ujian AI

### 8.1 Cheat Sheet Rumus Wajib Hafal

| Topik | Rumus Inti |
| :--- | :--- |
| **Refutation (Resolution)** | $KB \models \alpha \iff (KB \land \neg \alpha) \text{ unsatisfiable} \implies \text{empty clause } \square$ |
| **Eliminasi Implikasi & Biimplikasi** | $\alpha \Rightarrow \beta \equiv \neg \alpha \lor \beta$; $\quad \alpha \Leftrightarrow \beta \equiv (\alpha \Rightarrow \beta) \land (\beta \Rightarrow \alpha)$ |
| **Teorema Bayes** | $P(Y \mid X) = \dfrac{P(X \mid Y)\, P(Y)}{P(X)}$ |
| **Naive Bayes (MAP)** | $\hat{y} = \arg\max_y \, P(y) \prod_{i=1}^n P(X_i \mid y)$ |
| **Laplace Smoothing** | $P(X_i = x \mid Y = y) = \dfrac{\text{count}(x, y) + \alpha}{\text{count}(y) + \alpha K_i}$ (biasanya $\alpha=1$) |
| **Joint Prob. Bayesian Network** | $P(X_1, \dots, X_n) = \prod_{i=1}^n P(X_i \mid \text{Parents}(X_i))$ |
| **Total Probability (Marginalisasi)** | $P(A) = \sum_b P(A \mid B=b)\, P(B=b)$ |
| **Entropy (ID3)** | $\text{Entropy}(S) = -\sum_j p_j \log_2 p_j$ |
| **Information Gain** | $\text{Gain}(S, A) = \text{Entropy}(S) - \sum_i \dfrac{|S_i|}{|S|} \text{Entropy}(S_i)$ |
| **Gini Impurity** | $\text{Gini}(S) = 1 - \sum_j p_j^2$ |
| **Net Input & Aktivasi** | $z = \sum w_i x_i + b$; $\quad \sigma(z) = \dfrac{1}{1+e^{-z}}$; $\quad \text{ReLU}(z) = \max(0, z)$ |
| **Turunan Sigmoid & Tanh** | $\sigma'(z) = \sigma(z)(1 - \sigma(z))$; $\quad \tanh'(z) = 1 - \tanh^2(z)$ |
| **Loss (Half-MSE)** | $L = \dfrac{1}{2}(y - t)^2$ |
| **Gradient Descent & Backprop Output** | $w \leftarrow w - \eta \dfrac{\partial L}{\partial w}$; $\quad \dfrac{\partial L}{\partial w_{h,o}} = (y - t)\, y(1-y)\, a_h$ |

### 8.2 Jebakan Ujian AI yang Sering Muncul

1. **Lupa Menegasikan Query ($\neg \alpha$) pada Resolution:**
   * *Jebakan:* Langsung memasukkan $\alpha$ ke $KB$ tanpa negasi.
   * *Ingat:* Resolution selalu membuktikan **kontradiksi** dari $KB \land \mathbf{\neg \alpha}$. Jika menghasilkan *empty clause* ($\square$), barulah $\alpha$ **TERBUKTI BENAR** (bukan salah!).
2. **Salah Urutan Konversi CNF & Skolemization:**
   * Jangan lupa mendorong $\neg$ ke dalam *sebelum* distribusi, dan pada Skolemization, variabel eksistensial di dalam $\forall x$ harus diganti **fungsi** $F(x)$, bukan sekadar konstanta!
3. **Salah Membaca Koneksi Converging (V-Structure) pada Bayesian Network:**
   * *Jebakan:* Mengira semua node tengah yang diamati selalu memblokir jalur.
   * *Ingat:* Pada **Linear** ($X \to Z \to Y$) dan **Diverging** ($X \leftarrow Z \to Y$), mengamati $Z$ membuat $X \perp Y \mid Z$ (*blocked*). Sebaliknya, pada **Converging** ($X \to Z \leftarrow Y$), $X$ dan $Y$ awalnya **independen**, dan mengamati $Z$ (atau **keturunannya!**) justru **MEMBUKA** jalur sehingga $X \not\perp Y \mid Z$ (*explaining away*).
4. **Salah Menghitung $P(X)$ / Evidence & Lupa Normalisasi di Naive Bayes / BN:**
   * Jika soal hanya tanya "kelas mana yang dipilih", skor *unnormalized* $S_y$ cukup. Tapi jika soal tanya "**berapa probabilitas** $P(Y \mid X)$", wajib dibagi $P(X) = \sum_y S_y$ agar total probabilitas = 1.
   * Pada *Zero-Frequency Problem*, penyebut Laplace smoothing ditambah $\alpha \cdot K_i$ (jumlah kategori fitur $X_i$), **bukan** ditambah jumlah kelas $Y$ atau jumlah total data.
5. **Tebakan Salah pada Diagnostic Inference BN:**
   * Di `Kuliah_10` slide 19 (`Apakah benar jawabannya?`), ingat bahwa menghitung $P(do \mid fo)$ **tidak bisa** langsung ambil satu angka dari CPT karena `do` punya **2 parent** (`fo` dan `bp`) — harus dimarginalisasi dulu terhadap `bp`: $P(do \mid fo) = P(do \mid fo,bp)P(bp) + P(do \mid fo,\neg bp)P(\neg bp)$.
6. **Salah Basis Logaritma pada Entropy:**
   * Entropy menggunakan **$\log_2$** (satuan *bits*), bukan $\ln$ atau $\log_{10}$. Ingat juga $\text{Entropy} = 0$ berarti **paling murni** (bukan paling buruk!), dan nilai maksimum untuk 2 kelas adalah **1.0** (saat 50:50).
7. **Salah Tanda $(y - t)$ vs $(t - y)$ pada Backpropagation:**
   * Jika memakai rumus $w_{\text{new}} = w_{\text{old}} \mathbf{-} \eta \frac{\partial L}{\partial w}$ dengan $L = \frac{1}{2}(y-t)^2$, maka $\frac{\partial L}{\partial y} = (y - t)$. Cek logika cepat: jika prediksi $y < t$ (terlalu kecil) dan input $a_h > 0$, maka bobot $w$ seharusnya **naik**!
8. **Tertukar Jumlah Gate LSTM vs GRU & Discriminative vs Generative:**
   * **LSTM = 3 gates** (*Forget, Input, Output*); **GRU = 2 gates** (*Reset, Update*).
   * **Naive Bayes** adalah **Generative** (memodelkan $P(X \mid Y)P(Y)$), sedangkan **Logistic Regression, SVM, Decision Tree, CNN, RNN** adalah **Discriminative**.

---

## 9. Suplemen Buku Teks FOL, Contoh Soal FOL & Praktikum 7–13

### 9.1 Pendalaman First-Order Logic (`Textbook_First_Order_Logic.pdf` — AIMA Bab 8)

#### A. Komitmen Ontologis & Epistemologis
| Bahasa Formal | Komitmen Ontologis (Apa yang ada di dunia) | Komitmen Epistemologis (Keyakinan agen) |
| :--- | :--- | :--- |
| **Propositional Logic** | Fakta saja | `true / false / unknown` |
| **First-Order Logic (FOL)** | Fakta, **objek**, dan **relasi** (termasuk fungsi) | `true / false / unknown` |
| **Temporal Logic** | Fakta, objek, relasi, dan **waktu** | `true / false / unknown` |
| **Probability Theory** | Fakta | Derajat keyakinan (*degree of belief*) $\in [0, 1]$ |
| **Fuzzy Logic** | Fakta dengan derajat kebenaran $\in [0, 1]$ | Nilai interval yang diketahui |

#### B. Sintaks, Semantik, Fungsi vs Predikat & Equality
* **Model & Interpretasi:** Sebuah *model* FOL terdiri dari **domain** (himpunan objek/elemen domain), **relasi** (himpunan *tuple* objek: unary = properti, $n$-ary = relasi), dan **fungsi total** (memetakan setiap tuple input ke tepat 1 objek). **Interpretasi** memetakan simbol konstanta $\to$ objek, predikat $\to$ relasi, dan fungsi $\to$ fungsi pada model.
* **Term vs Sentence:**
  * **Term** merujuk pada **objek**: berupa *Constant* (`John`, `Richard`), *Variable* (`x`, `s`), atau *Complex Term* (`LeftLeg(John)`, `Father(Richard)`). **Ground term** adalah term tanpa variabel.
  * **Atomic Sentence** menyatakan **fakta** (bernilai True/False): `Predicate(Term, ...)` atau `Term = Term`.
* **Fungsi vs Predikat (Kapan pakai mana?):**
  * Gunakan **Fungsi** jika relasi menjamin **tepat satu nilai** untuk setiap input (misal `Mother(c)`, `LeftLeg(x)`, `Type(X1) = XOR`, `Home(Wumpus)`). Kelebihannya: semantik fungsi otomatis menjamin keunikan tanpa perlu menulis aksioma tambahan bahwa satu objek hanya punya satu nilai.
  * Gunakan **Predikat** jika satu objek bisa berelasi dengan nol, satu, atau banyak objek lain (misal `Brother(x, y)`, `Connected(t1, t2)`).
* **Equality (`=` dan `≠`):**
  * Menyatakan dua term merujuk pada objek yang sama (`Father(John) = Henry`).
  * Sangat penting bersama negasi `¬(x = y)` (atau `x ≠ y`) untuk menyatakan **objek berbeda** (*distinct*), misal "Richard punya minimal 2 saudara":
    $$\exists x, y \; \text{Brother}(x, \text{Richard}) \land \text{Brother}(y, \text{Richard}) \land (x \neq y)$$
    *(Tanpa $x \neq y$, kalimat tetap bernilai benar walau Richard hanya punya 1 saudara karena $x$ dan $y$ bisa merujuk ke orang yang sama.)*

#### C. Kuantor ($\forall / \exists$), Pasangan Konektif, Nested Quantifiers & Negasi
* **Pasangan Konektif Wajib (Jebakan Klasik!):**
  * **Universal ($\forall$)** berpasangan dengan **Implikasi ($\Rightarrow$)**: $\forall x\; \text{King}(x) \Rightarrow \text{Person}(x)$. *(Salah fatal jika pakai $\land$: $\forall x\; \text{King}(x) \land \text{Person}(x)$ berarti SEMUA objek di semesta—termasuk mahkota & kaki—adalah raja dan manusia!)*
  * **Eksistensial ($\exists$)** berpasangan dengan **Konjungsi ($\land$)**: $\exists x\; \text{Crown}(x) \land \text{OnHead}(x, \text{John})$. *(Salah fatal jika pakai $\Rightarrow$: kalimat menjadi sangat lemah / otomatis benar asalkan ada satu objek saja yang bukan mahkota.)*
* **Nested Quantifiers (Urutan Sangat Menentukan Makna):**
  * $\forall x \exists y\; \text{Loves}(x, y)$ $\equiv$ "Setiap orang mencintai seseorang" (boleh berbeda-beda).
  * $\exists y \forall x\; \text{Loves}(x, y)$ $\equiv$ "Ada **satu orang tertentu** yang dicintai oleh semua orang".
  * *Aturan scoping:* Jika nama variabel sama dipakai ulang, variabel terikat pada **kuantor terdalam** yang menyebutnya (sebaiknya selalu gunakan nama variabel berbeda).
* **Aturan De Morgan untuk Negasi Kuantor:**
  $$\forall x\; \neg P \equiv \neg \exists x\; P \qquad \neg \forall x\; P \equiv \exists x\; \neg P \qquad \forall x\; P \equiv \neg \exists x\; \neg P \qquad \exists x\; P \equiv \neg \forall x\; \neg P$$
* **Substitusi / Binding List (`TELL`/`ASK`):**
  * Query eksistensial seperti `ASK(KB, ∃x Person(x))` dijawab dengan **substitution / binding list** berbentuk `{x/John}` (pasangan variabel/term yang membuat query *entailed* oleh KB).
* **Knowledge Engineering (7 Langkah Membangun KB FOL):**
  1. Identifikasi tugas $\to$ 2. Kumpulkan pengetahuan domain (*knowledge acquisition*) $\to$ 3. Tentukan kosakata / **ontologi** (predikat, fungsi, konstanta) $\to$ 4. Enkode pengetahuan umum (aksioma/aturan) $\to$ 5. Enkode fakta spesifik kasus $\to$ 6. Ajukan query ke inferensi $\to$ 7. **Debug KB** (contoh dari domain sirkuit: lupa menambahkan fakta dasar $1 \neq 0$ membuat gerbang XOR gagal menyimpulkan output).
  * *Catatan Domain Wumpus:* Bedakan **Diagnostic rules** (efek $\Rightarrow$ sebab, misal $\text{Breezy}(s) \Rightarrow \exists r\; \text{Adjacent}(r,s) \land \text{Pit}(r)$) vs **Causal / Model-based rules** (sebab $\Rightarrow$ efek, misal $\text{Pit}(r) \Rightarrow \forall s\; \text{Adjacent}(r,s) \Rightarrow \text{Breezy}(s)$).

---

### 9.2 Contoh Soal & Kunci Penyelesaian FOL (`solutions-First-Order_Logic.pdf`)

1. **Translasi Bahasa Alami $\to$ FOL** (predikat: `Owns(x,y)`, `Dog(x)`, `Cat(x)`, `Cute(x)`, `Scary(x)`):
   * *Joe has a cute dog:* $\exists x\; (\text{Owns}(\text{Joe}, x) \land \text{Dog}(x) \land \text{Cute}(x))$
   * *All of Joe's dogs are cute:* $\forall x\; ((\text{Owns}(\text{Joe}, x) \land \text{Dog}(x)) \Rightarrow \text{Cute}(x))$
   * *Unless Joe owns a dog, he is scary:* $\neg(\exists x\; (\text{Owns}(\text{Joe}, x) \land \text{Dog}(x))) \Rightarrow \text{Scary}(\text{Joe})$
   * *Either Joe has $\ge 1$ cat and $\ge 1$ dog, or he is scary (XOR / tidak keduanya):*
     $$(\exists x\; (\text{Owns}(\text{Joe}, x) \land \text{Dog}(x))) \land (\exists y\; (\text{Owns}(\text{Joe}, y) \land \text{Cat}(y))) \Leftrightarrow \neg \text{Scary}(\text{Joe})$$
   * *Not all dogs are both scary and cute:* $\exists x\; (\text{Dog}(x) \land \neg(\text{Scary}(x) \land \text{Cute}(x)))$

2. **Translasi FOL $\to$ Bahasa Alami & Definisi Relasi Keluarga:**
   * $\forall x\; (\text{Apple}(x) \Rightarrow \text{Red}(x))$ $\to$ Semua apel berwarna merah.
   * $\forall x \exists y\; \text{Loves}(x, y)$ $\to$ Setiap orang memiliki seseorang yang ia cintai.
   * $\exists y \forall x\; \text{Loves}(x, y)$ $\to$ Ada satu orang tertentu yang dicintai semua orang.
   * *Definisi Nenek (`IsGrandMotherOf`):*
     $$\forall x, y\; (\text{IsGrandMotherOf}(x, y) \Leftrightarrow \exists z\; (\text{IsMotherOf}(x, z) \land (\text{IsMotherOf}(z, y) \lor \text{IsFatherOf}(z, y))))$$

3. **Status Valid / Satisfiable / Unsatisfiable:**
   * $P(A) \Rightarrow \forall x\; P(x)$ : **Satisfiable, not valid** (salah jika $P(A)$ benar tapi ada $B$ dengan $\neg P(B)$).
   * $P(A) \Rightarrow \forall x\; \neg P(x)$ : **Satisfiable, not valid** (benar saat $P(A)$ salah).
   * $P(A) \Rightarrow \exists x\; P(x)$ : **VALID** (jika $P(A)$ benar, pasti ada minimal satu $x$, yaitu $A$, yang memenuhi $P(x)$).
   * $P(A) \Rightarrow \exists x\; \neg P(x)$ : **Satisfiable, not valid** (salah jika semua objek memenuhi $P$).

4. **Pembuktian Resolution FOL (AIMA Problem 9.23 — "Kepala Kuda adalah Kepala Hewan"):**
   * **Premis:** $\forall x\; (\text{Horse}(x) \Rightarrow \text{Animal}(x))$ $\xrightarrow{\text{CNF}}$ `(1)` $\neg \text{Horse}(x) \lor \text{Animal}(x)$
   * **Goal:** $\forall h\; ((\exists y\; (\text{HeadOf}(h,y) \land \text{Horse}(y))) \Rightarrow (\exists z\; (\text{HeadOf}(h,z) \land \text{Animal}(z))))$
   * **Negasi Goal $\to$ Dorong $\neg$ $\to$ Skolemize ($h \to H, y \to Y$) $\to$ CNF:**
     * `(2)` $\text{HeadOf}(H, Y)$
     * `(3)` $\text{Horse}(Y)$
     * `(4)` $\neg \text{HeadOf}(H, z) \lor \neg \text{Animal}(z)$
   * **Langkah Resolution:**
     * `(5)` Resolusi `(2)` & `(4)` dengan $\{z/Y\}$ $\implies \neg \text{Animal}(Y)$
     * `(6)` Resolusi `(1)` & `(5)` dengan $\{x/Y\}$ $\implies \neg \text{Horse}(Y)$
     * `(7)` Resolusi `(3)` & `(6)` $\implies \bot$ (**Kontradiksi $\implies$ TERBUKTI!**)

---

### 9.3 Ringkasan Implementasi & Latihan Praktikum 7–13

| Praktikum | Topik & Library | Konsep Inti, Alur Kode & Contoh Kasus |
| :--- | :--- | :--- |
| **Praktikum 7** | **First-Order Logic** (`aima-python`: `logic.py`, `Expr`, `FolKB`) | • `FolKB` hanya menerima **definite clauses** (`is_definite_clause`).<br>• Metode utama: `tell(expr)`, `retract(expr)`, `ask_generator(expr)` (memanggil `fol_bc_ask` lalu memfilter binding variabel query).<br>• **Kasus 1 (`test_kb` — Mac & Pete):** `Human(x)` $\to$ `[{x: Mac}, {x: MrsMac}]`; query ground salah `Rabbit(MrsMac)` $\to$ `[]` (False); query ground benar `Rabbit(MrsRabbit)` $\to$ `[{}]` (True).<br>• **Kasus 2 (`crime_kb` — West & Nono):** `Criminal(x)` $\to$ `[{x: West}]`, `Weapon(x)` $\to$ `[{x: M1}]`. |
| **Praktikum 8** | **Inference: FC & BC** (`fol_fc_ask`, `fol_bc_or`, `fol_bc_and`) | • **Forward Chaining (`fol_fc_ask`):** *Data-driven*; mengenumerasi substitusi konstanta (`enum_subst`), mencocokkan premis dengan fakta di KB, menambah fakta baru via `KB.tell()`, berhenti jika tidak ada fakta baru atau cocok dengan `alpha` via `unify`. Contoh: `Hostile(x)` awalnya `[{x: Nono}]`, setelah `tell('Enemy(JaJa, America)')` menjadi `[{x: Nono}, {x: JaJa}]`.<br>• **Backward Chaining (`fol_bc_or` / `fol_bc_and`):** *Goal-driven*; standarisasi variabel aturan (`standardize_variables`), cocokkan RHS dengan `goal` (`unify_mm`), lalu buktikan semua sub-goal LHS secara rekursif. Output `ask_generator(expr('Hostile(x)'))` $\to$ `[{v_5: Nono, x: Nono}]`. |
| **Praktikum 9** | **Naive Bayes** (Perhitungan Manual) | • **Contoh 1 (Berolahraga, 6 data):** $P(\text{Ya})=4/6$, $P(\text{Tidak})=2/6$. Untuk `Cuaca=Cerah, Angin=Kencang`:<br>&nbsp;&nbsp;– Skor `Ya` $= P(\text{Cerah}\mid\text{Ya})\cdot P(\text{Kencang}\mid\text{Ya})\cdot P(\text{Ya}) = 1 \times \frac{1}{4} \times \frac{4}{6} = \frac{1}{6}$.<br>&nbsp;&nbsp;– Skor `Tidak` $= 0 \times \frac{1}{2} \times \frac{2}{6} = 0$ $\implies$ Keputusan: **Ya**.<br>• **Contoh 2 (Tes HIV San Francisco):** Prevalensi $P(+)=0.03$, $FP = P(\text{test}+\mid -)=0.001$, $FN = P(\text{test}-\mid +)=0.01 \implies TP = 0.99$.<br>&nbsp;&nbsp;– $P(+\mid \text{test}+) = \dfrac{0.99 \times 0.03}{(0.99 \times 0.03) + (0.001 \times 0.97)} = \dfrac{0.0297}{0.03067} \approx \mathbf{96{,}84\%}$. |
| **Praktikum 11** | **Bayesian Network** (`pgmpy`, `networkx`, `matplotlib`) | • **Struktur DAG:** `Cloudy` $\to$ `Rain` & `Sprinkler`, keduanya $\to$ `Wet Grass`.<br>• **Langkah kode:**<br>&nbsp;&nbsp;1. `model = BayesianNetwork([('Cloudy','Rain'), ('Cloudy','Sprinkler'), ('Rain','Wet Grass'), ('Sprinkler','Wet Grass')])`<br>&nbsp;&nbsp;2. Definisikan tiap node dengan `TabularCPD(variable=..., variable_card=2, values=..., evidence=..., evidence_card=...)`.<br>&nbsp;&nbsp;3. `model.add_cpds(...)` lalu validasi `assert model.check_model()`.<br>&nbsp;&nbsp;4. Inferensi: `inference = VariableElimination(model)` $\to$ `inference.query(variables=['Wet Grass'], evidence={'Cloudy': 1})`.<br>&nbsp;&nbsp;5. Visualisasi graf: `model.to_markov_model()` $\to$ `nx.DiGraph()` $\to$ `nx.draw(...)`. |
| **Praktikum 13** | **Perceptron & Backpropagation** (`numpy`, `pandas`, `sklearn.datasets.load_iris`) | • **Perceptron (1-layer, gerbang AND):** `z = sigmoid(np.dot(X, w) + b)` dengan threshold `z > 0.5` $\to 1$ else $0$. Update per sampel (`lr=0.1, epochs=20`): `error = yi - y_pred`; `w += lr * error * xi`; `bias += lr * error`.<br>• **Backpropagation (MLP 4–2–3, dataset Iris):** One-hot target (`pd.get_dummies`), `test_size=20`, `lr=0.1`, `iterations=5000`, aktivasi `sigmoid`, loss `Half-MSE` $= \frac{\sum (y_{\text{pred}}-y_{\text{true}})^2}{2N}$.<br>&nbsp;&nbsp;1. **Feedforward:** `Z1 = X @ W1`, `A1 = sigmoid(Z1)`, `Z2 = A1 @ W2`, `A2 = sigmoid(Z2)`.<br>&nbsp;&nbsp;2. **Backward (Chain Rule):** `E1 = A2 - y`, `dW1 = E1 * A2 * (1 - A2)`, `E2 = dW1 @ W2.T`, `dW2 = E2 * A1 * (1 - A1)`.<br>&nbsp;&nbsp;3. **Update (Batch GD):** `W2 -= lr * (A1.T @ dW1) / N`; `W1 -= lr * (X.T @ dW2) / N`. Evaluasi akurasi via `argmax(axis=1)`. |
