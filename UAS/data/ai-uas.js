window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.ai = {
  packages: [],
  drills: [],
  simulations: [],
  cheatsheet: [
    {
      bab: '08',
      file: 'Kuliah 8 · FOL & Inference',
      title: 'K8 — First-Order Logic (FOL) & Inference',
      badge: 'CNF, Skolemization, Resolution, Chaining',
      items: [
        { cmd: 'Sintaks FOL & Pasangan Kuantor', desc: 'Kuantor Universal (forall x) WAJIB berpasangan dengan implikasi (=>). Kuantor Eksistensial (exists x) WAJIB berpasangan dengan konjungsi (^). De Morgan: ~forall x P(x) <=> exists x ~P(x).' },
        { cmd: 'Konversi ke CNF (6 Langkah)', desc: '1) Hilangkan <=> dan => (A=>B menjadi ~A v B); 2) Dorong negasi ~ ke dalam (De Morgan); 3) Standardisasi variabel; 4) Skolemization (ganti exists dgn konstanta/fungsi Skolem dari forall luarnya); 5) Buang forall; 6) Distribusikan v terhadap ^.' },
        { cmd: 'Resolution (Refutation Proof)', desc: 'Tambahkan NEGASI dari goal (~alpha) ke KB (dalam bentuk CNF). Lakukan resolusi berpasangan dengan Unification (MGU) hingga menghasilkan klausa kosong (kotak / kontradiksi) -> terbukti!' },
        { cmd: 'Unification & Generalized Modus Ponens', desc: 'Unify(p, q) mencari substitusi theta sehingga p*theta = q*theta (paling umum = MGU). Horn Clause memiliki maksimal 1 literal positif.' },
        { cmd: 'Forward Chaining vs Backward Chaining', desc: 'Forward Chaining: data-driven (fakta -> aturan -> kesimpulan baru, cocok utk monitoring). Backward Chaining: goal-driven (mulai dari query/goal mundur ke fakta, cocok utk diagnosis).' },
        { cmd: 'Soundness & Completeness', desc: 'Sound: hanya menurunkan kalimat yang benar-benar entailed. Complete: bisa menurunkan semua kalimat yang entailed. Resolution bersifat sound dan refutation-complete untuk FOL.' }
      ],
      trap: 'Jebakan: Di ujian FOL (seperti kasus Ani menyukai Coklat), JANGAN lupa negasikan goal (~Suka(Ani, Coklat)) sebelum mulai Resolusi, dan ubah semua aturan ke CNF dulu!'
    },
    {
      bab: '09',
      file: 'Kuliah 9 · Naive Bayes & Latihan',
      title: 'K9 — Probabilitas & Naïve Bayes Classifier',
      badge: 'Teorema Bayes, Independence, Laplace',
      items: [
        { cmd: 'Teorema Bayes', desc: 'P(C | X) = [ P(X | C) * P(C) ] / P(X). Posterior = (Likelihood * Prior) / Evidence.' },
        { cmd: 'Bukti Conditional Independence', desc: 'Jika P(X, Y | Z) = P(X | Z)P(Y | Z), maka P(X | Y, Z) = P(X, Y | Z) / P(Y | Z) = [P(X|Z)P(Y|Z)] / P(Y|Z) = P(X | Z).' },
        { cmd: 'Asumsi Naïve Bayes', desc: 'Semua fitur X_1..X_n diasumsikan saling bebas bersyarat (conditionally independent) diberikan kelas C: P(X | C) = Prod P(x_i | C). Pilih kelas C dengan nilai P(C) * Prod P(x_i | C) terbesar (MAP).' },
        { cmd: 'Zero-Frequency & Laplace Smoothing', desc: 'Jika ada frekuensi 0 pada P(x_i | C), perkalian jadi 0. Solusi Laplace (+1): P(x_i | C) = (count(x_i, C) + 1) / (count(C) + k), dengan k = jumlah nilai unik fitur.' },
        { cmd: 'Evaluasi Tabel Kontingensi (Kasus HIV ELISA)', desc: 'False Negative Rate = P(Test- | HIV) = FN / (TP + FN). Precision/Posterior = P(HIV | Test+) = TP / (TP + FP). Sensitivity/TPR = TP / (TP + FN). Specificity/TNR = TN / (TN + FP).' }
      ],
      trap: 'Jebakan: P(Test+ | HIV) TIDAK SAMA dengan P(HIV | Test+)! Pada kasus penyakit langka (prior kecil), P(HIV | Test+) bisa sangat rendah (6.22%) meski tesnya akurat 97.7%.'
    },
    {
      bab: '10',
      file: 'Kuliah 10/11 · Bayesian Network',
      title: 'K10/11 — Bayesian Network & d-Separation',
      badge: 'DAG, CPT, 3 Koneksi, 4 Inferensi',
      items: [
        { cmd: 'Struktur & Faktorisasi Joint Probability', desc: 'DAG (Directed Acyclic Graph) + CPT (Conditional Probability Table) di tiap simpul. Joint: P(X_1..X_n) = Prod P(X_i | Parents(X_i)).' },
        { cmd: '3 Tipe Koneksi & d-Separation', desc: '1) Serial/Linear (A->B->C): terblokir jika B diketahui. 2) Diverging (A<-B->C): terblokir jika B diketahui. 3) Converging / V-structure (A->B<-C): TERBLOKIR jika B & keturunannya TIDAK diketahui; TERBUKA (dependen!) jika B atau keturunannya diketahui.' },
        { cmd: 'Explaining Away', desc: 'Terjadi pada Converging (A->B<-C): saat efek B diketahui, mengetahui penyebab A menurunkan keyakinan terhadap penyebab alternatif C.' },
        { cmd: '4 Jenis Inferensi Bayesian Network', desc: '1) Diagnostic (efek -> sebab, bottom-up), 2) Causal/Predictive (sebab -> efek, top-down), 3) Intercausal (antar sebab ketika efek diketahui / explaining away), 4) Mixed (kombinasi sebab & efek sekaligus).' },
        { cmd: 'Inferensi Eksak vs Aproksimasi & Causal BN', desc: 'Eksak: Variable Elimination, Polytree, Junction Tree/Clustering. Aproksimasi: Logic/Rejection/Likelihood Sampling, MCMC. Causal BN: do(X=x) memutus semua panah masuk ke X (graph mutilation).' }
      ],
      trap: 'Jebakan: Pada struktur Converging (A -> B <- C), jika B TIDAK diketahui, A dan C saling BEBAS (independent). Begitu B diketahui, A dan C menjadi DEPENDEN!'
    },
    {
      bab: '12A',
      file: 'Kuliah 11/12 · Learning from Observation',
      title: 'K11/12 — Decision Tree (ID3, C4.5, CART)',
      badge: 'Entropy, Information Gain, Pruning',
      items: [
        { cmd: 'Tipe Pembelajaran Mesin', desc: 'Supervised (ada label: klasifikasi/regresi), Unsupervised (tanpa label: clustering), Reinforcement Learning (reward/punishment).' },
        { cmd: 'Entropy (Ketidakmurnian)', desc: 'H(S) = - sum p_i * log2(p_i). Jika semua data 1 kelas -> Entropy = 0 (murni). Jika 50:50 (biner) -> Entropy = 1 (maksimal).' },
        { cmd: 'Information Gain (ID3)', desc: 'Gain(S, A) = H(S) - sum_{v in Values(A)} (|S_v| / |S|) * H(S_v). Objective function ID3: pilih atribut dengan Information Gain TERBESAR sebagai root/node.' },
        { cmd: 'C4.5 (Gain Ratio) & CART (Gini)', desc: 'ID3 bias ke atribut dengan banyak nilai unik (mis. ID/Tanggal). C4.5 atasi dengan Gain Ratio = Gain / SplitInfo. CART memakai Gini Impurity = 1 - sum p_i^2.' },
        { cmd: 'Overfitting & Pruning', desc: 'Pohon terlalu dalam menghafal noise training. Diatasi dengan Pre-pruning (batas kedalaman / min samples) atau Post-pruning (pangkas subtree memakai validation set).' }
      ],
      trap: 'Jebakan: Di soal membangun pohon ID3, JANGAN berhenti di Level 1 kalau masih ada cabang yang belum murni (Entropy > 0) — lanjutkan hitung Gain di Level 2 sampai semua daun murni!'
    },
    {
      bab: '12B',
      file: 'Kuliah 12/13 · Neural Network & Backprop',
      title: 'K12/13 — Neural Network, Forward & Backpropagation',
      badge: 'Perceptron, Aktivasi, Chain Rule, Weight Update',
      items: [
        { cmd: 'Neuron & Fungsi Aktivasi', desc: 'z = sum(w_i * x_i) + b, output y = f(z). Sigmoid: 1/(1+e^-z), turunan y(1-y). Tanh: (-1..1). ReLU: max(0, z) (cegah vanishing gradient). Softmax: distribusi probabilitas multi-kelas.' },
        { cmd: 'Perceptron & Keterbatasan XOR', desc: 'Single-layer Perceptron hanya bisa memisahkan data linearly separable (AND/OR bisa, XOR TIDAK bisa -> butuh Multi-Layer Perceptron / hidden layer).' },
        { cmd: 'Forward Propagation & Loss MSE', desc: 'Hitung net input z dan aktivasi a lapis demi lapis dari input -> hidden -> output. Error/Loss MSE: E = 1/2 * sum(target - output)^2.' },
        { cmd: 'Backpropagation (Chain Rule)', desc: 'Output layer: delta_k = (y_k - t_k) * f\'(z_k). Hidden layer: delta_j = (sum_k delta_k * w_jk) * f\'(z_j). Gradien: dE/dw_ij = delta_j * a_i.' },
        { cmd: 'Gradient Descent Weight Update', desc: 'w_baru = w_lama - eta * (dE / dw), dengan eta = learning rate. Jika dE/dw positif, bobot dikurangi; jika negatif, bobot ditambah.' }
      ],
      trap: 'Jebakan: Hati-hati tanda pada delta output: jika pakai delta = (output - target) * f\'(z), maka update adalah w_baru = w_lama - eta * delta * input (kurang). Jika pakai (target - output), maka tambah (+).'
    },
    {
      bab: '13',
      file: 'Kuliah 13 · Deep Learning & Review',
      title: 'K13 — Deep Learning & Taksonomi Arsitektur',
      badge: 'NN vs DL, CNN, RNN/LSTM, AE, GAN, Transformer',
      items: [
        { cmd: 'Neural Network vs Deep Learning', desc: 'NN klasik punya 1–2 hidden layer & butuh manual feature extraction. Deep Learning punya banyak hidden layer (deep), otomatis melakukan representation/feature learning, butuh data & komputasi GPU besar.' },
        { cmd: 'CNN (Convolutional Neural Network)', desc: 'Khusus data grid/citra. Lapisan utama: Convolution (ekstrak fitur lokal via kernel/filter), Pooling (downsampling/invariansi translasi), Fully Connected.' },
        { cmd: 'RNN, LSTM & GRU', desc: 'Khusus data sekuensial (teks, time-series, audio). RNN standar rentan vanishing gradient jangka panjang -> diatasi LSTM (forget, input, output gate + cell state) & GRU.' },
        { cmd: 'Autoencoder (AE/VAE) & GAN', desc: 'Autoencoder (Encoder -> Latent Space -> Decoder) untuk kompresi/denoising/generatif (VAE). GAN: 2 jaringan bersaing — Generator (buat data palsu) vs Discriminator (bedakan asli vs palsu).' },
        { cmd: 'Transfer Learning, DRL & Transformer', desc: 'Transfer Learning: pakai ulang bobot model pretrained. DRL: gabung DL + Reinforcement Learning. Transformer: mekanisme Self-Attention (paralel, dasar LLM).' }
      ],
      trap: 'Jebakan: Di soal UAS AI, sering ditanya "perbedaan NN dan Deep Learning" — pastikan sebutkan kedalaman layer, automatic feature extraction, kebutuhan data/komputasi, dan performa pada data besar.'
    }
  ],
  checklist: [
    'Mengubah kalimat bahasa alami ke FOPL, mengonversi ke CNF (termasuk Skolemization), dan membuktikan goal dengan Resolusi.',
    'Membuktikan conditional independence dan menghitung probabilitas Naive Bayes (termasuk tabel kontingensi & Laplace smoothing).',
    'Menentukan dependensi lewat 3 struktur d-separation (Serial, Diverging, Converging/Explaining Away) dan menghitung inferensi pada Bayesian Network.',
    'Menghitung Entropy & Information Gain (ID3) secara manual hingga daun murni (multi-level) dan menggambar pohon keputusan.',
    'Menghitung 1 iterasi Forward Pass, Loss MSE, dan Backward Propagation (weight update) pada MLP dengan aktivasi Sigmoid.',
    'Menjelaskan perbedaan NN vs Deep Learning serta kegunaan CNN, RNN/LSTM, Autoencoder, GAN, dan Transformer.'
  ]
};
