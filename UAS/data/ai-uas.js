// Data UAS Kecerdasan Buatan (KOM1327 / KEB1222)
window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.ai = {
  "drillIntroTitle": "Simulasi Ujian Tertulis Esai & Hitungan AI (Format KEB1222)",
  "drillIntroDesc": "Latihan menjawab soal tertulis (B/S + alasan singkat, pembuktian, tracing, dan hitungan langkah demi langkah) sesuai format ujian KEB1222. Tulis jawabanmu lalu buka kunci & rubrik penilaian.",
  "drillSectionTitle": "10 Drill Esai & Hitungan Per Topik (Kuliah 8–13)",
  "simSectionTitle": "6 Paket Simulasi UAS Tertulis Penuh (120 Menit · 100 Poin/Paket)",
  "packages": [
    {
      "id": "ai-uas-p1",
      "title": "Paket 1: FOL, Inference, Naive Bayes & Bayesian Network (25 Soal)",
      "subtitle": "Kuliah 8–10 · 17 PG + 5 Benar/Salah + 3 Isian/Hitungan · 40 Menit · 100 Poin",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Manakah translasi First-Order Logic (FOL) yang paling tepat untuk kalimat \"Semua anjing milik Joe itu lucu\" dengan predikat Owns(x, y), Dog(x), dan Cute(x)?",
          "options": [
            "forall x ((Owns(Joe, x) ^ Dog(x)) => Cute(x))",
            "forall x (Owns(Joe, x) ^ Dog(x) ^ Cute(x))",
            "exists x ((Owns(Joe, x) ^ Dog(x)) => Cute(x))",
            "forall x (Cute(x) => (Owns(Joe, x) ^ Dog(x)))"
          ],
          "answer": 0,
          "explain": "Kuantor universal (forall x) berpasangan dengan implikasi (=>) agar predikat Cute(x) hanya disyaratkan pada objek x yang memenuhi kondisi \"dimiliki Joe DAN merupakan anjing\". Jika semua x memenuhi premis tersebut, barulah disimpulkan Cute(x).",
          "optionExplain": [
            "Benar. Untuk setiap objek x, jika x dimiliki Joe dan x adalah anjing, maka x lucu. Ini pola standar pasangan forall dengan implikasi (=>).",
            "Salah. Memakai konjungsi (^) dengan forall x menyatakan bahwa seluruh objek di semesta (termasuk meja, manusia, dll.) dimiliki Joe, berjenis anjing, dan lucu.",
            "Salah. Kuantor eksistensial (exists x) dengan implikasi (=>) terlalu lemah karena otomatis benar asalkan ada satu objek saja yang bukan anjing milik Joe.",
            "Salah. Arah implikasi terbalik; kalimat ini berarti \"semua objek yang lucu pasti adalah anjing milik Joe\"."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Perhatikan dua kalimat FOL berikut: (1) forall x exists y Loves(x, y) dan (2) exists y forall x Loves(x, y). Manakah pernyataan yang benar mengenai perbedaan makna keduanya?",
          "options": [
            "Keduanya bermakna sama karena urutan kuantor tidak memengaruhi semantik FOL",
            "Kalimat (1) berarti setiap orang mencintai seseorang (boleh berbeda), sedangkan (2) berarti ada satu orang tertentu yang dicintai semua orang",
            "Kalimat (1) berarti ada satu orang yang dicintai semua orang, sedangkan (2) berarti setiap orang mencintai dirinya sendiri",
            "Kalimat (2) lebih lemah daripada kalimat (1), sehingga (1) selalu mengimplikasikan (2)"
          ],
          "answer": 1,
          "explain": "Pada nested quantifiers, urutan kuantor sangat menentukan cakupan (scope). Pada forall x exists y Loves(x, y), pilihan y boleh bergantung pada x. Sebaliknya, pada exists y forall x Loves(x, y), satu objek y yang sama harus berlaku untuk seluruh x.",
          "optionExplain": [
            "Salah. Urutan kuantor hanya boleh ditukar jika jenis kuantornya sama (forall x forall y atau exists x exists y), bukan campuran forall dan exists.",
            "Benar. Pada (1) setiap x bisa memiliki pasangan y masing-masing, sedangkan pada (2) ada satu y tunggal yang dicintai oleh setiap x.",
            "Salah. Makna kalimat (1) dan (2) tertukar, dan kalimat (2) tidak memaksa x = y (mencintai diri sendiri).",
            "Salah. Justru kalimat (2) lebih kuat daripada (1); jika ada satu orang yang dicintai semua orang, otomatis setiap orang mencintai seseorang, bukan sebaliknya."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Saat mengonversi kalimat FOL \"forall x exists y (Person(x) => Loves(x, y))\" ke dalam bentuk CNF, bagaimanakah hasil Skolemization yang benar?",
          "options": [
            "~Person(x) v Loves(x, C1) dengan C1 konstanta Skolem",
            "~Person(x) v Loves(x, F(x)) dengan F(x) fungsi Skolem",
            "~Person(F(y)) v Loves(F(y), y) dengan F(y) fungsi Skolem",
            "Person(x) ^ ~Loves(x, y) setelah menghilangkan kedua kuantor"
          ],
          "answer": 1,
          "explain": "Dalam Skolemization, variabel eksistensial (exists y) yang berada di dalam cakupan kuantor universal (forall x) harus diganti dengan fungsi Skolem yang berargumen semua variabel universal di luarnya, yaitu F(x). Setelah itu implikasi diubah menjadi ~Person(x) v Loves(x, F(x)) dan forall x dibuang.",
          "optionExplain": [
            "Salah. Mengganti y dengan konstanta C1 menyiratkan semua orang mencintai satu objek C1 yang sama, padahal y boleh berbeda untuk tiap x.",
            "Benar. Karena exists y berada dalam cakupan forall x, y diganti fungsi Skolem F(x), lalu implikasi A => B diubah menjadi ~A v B.",
            "Salah. Yang di-Skolemisasi adalah variabel eksistensial y, bukan variabel universal x.",
            "Salah. Konversi implikasi A => B menjadi ~A v B, bukan A ^ ~B, dan kuantor eksistensial y tidak boleh dibuang begitu saja tanpa Skolemization."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Diketahui dua ekspresi FOL: P1 = Knows(John, x) dan P2 = Knows(y, Mother(y)). Manakah Most General Unifier (MGU) yang dihasilkan oleh UNIFY(P1, P2)?",
          "options": [
            "{y / John, x / Mother(John)}",
            "{x / John, y / Mother(x)}",
            "{y / John, x / Mother(y)} tanpa menerapkan substitusi berantai",
            "Gagal unifikasi karena Mother(y) adalah fungsi, bukan konstanta"
          ],
          "answer": 0,
          "explain": "Unifikasi mencocokkan argumen pertama (John dengan y) sehingga diperoleh {y / John}. Lalu argumen kedua (x dengan Mother(y)) dicocokkan dengan substitusi y yang sudah ada, menghasilkan {x / Mother(John)}. Hasilnya kedua ekspresi menjadi Knows(John, Mother(John)).",
          "optionExplain": [
            "Benar. Dengan y = John dan x = Mother(John), P1 dan P2 sama-sama menjadi Knows(John, Mother(John)).",
            "Salah. Variabel x berada di posisi argumen kedua, bukan posisi pertama yang cocok dengan John.",
            "Salah. Substitusi yang belum dikomposisikan membuat P1 menjadi Knows(John, Mother(y)) sementara P2 menjadi Knows(John, Mother(John)), belum identik.",
            "Salah. Term fungsi seperti Mother(y) sah diunifikasi dengan variabel x selama tidak melanggar occur check (x tidak muncul di dalam Mother(y))."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Dalam pembuktian Resolution Refutation untuk membuktikan goal Suka(Ani, Coklat) dari Knowledge Base (KB) berbentuk CNF, langkah awal apa yang wajib dilakukan sebelum melakukan resolusi berpasangan?",
          "options": [
            "Menambahkan goal Suka(Ani, Coklat) langsung ke dalam KB lalu mencari tautologi",
            "Menambahkan negasi goal ~Suka(Ani, Coklat) ke dalam KB lalu mencari penurunan hingga klausa kosong (kontradiksi)",
            "Menghapus semua klausa yang mengandung predikat Suka dari KB",
            "Mengubah semua klausa CNF menjadi Disjunctive Normal Form (DNF)"
          ],
          "answer": 1,
          "explain": "Resolution bekerja dengan prinsip proof by contradiction (refutation): KB |= alpha jika dan hanya jika (KB ^ ~alpha) bersifat unsatisfiable. Oleh karena itu, negasi goal ~Suka(Ani, Coklat) dimasukkan ke KB CNF, lalu diresolusi hingga muncul empty clause (kotak).",
          "optionExplain": [
            "Salah. Menambahkan goal positif tanpa negasi tidak menguji apakah KB menimbulkan kontradiksi bila goal dianggap salah.",
            "Benar. Negasi goal ~Suka(Ani, Coklat) ditambahkan ke kumpulan klausa CNF, lalu diresolusi bersama unifikasi hingga diperoleh klausa kosong.",
            "Salah. Menghapus klausa yang memuat predikat Suka justru menghilangkan aturan yang menghubungkan makanan dengan kesukaan Ani.",
            "Salah. Algoritma Resolution mensyaratkan bentuk Conjunctive Normal Form (CNF), bukan DNF."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Manakah pernyataan yang paling tepat membedakan Forward Chaining dan Backward Chaining pada Horn Knowledge Base?",
          "options": [
            "Forward Chaining bersifat goal-driven (mulai dari query), sedangkan Backward Chaining bersifat data-driven (mulai dari fakta)",
            "Forward Chaining bersifat data-driven (mulai dari fakta menuju kesimpulan baru), sedangkan Backward Chaining bersifat goal-driven (mulai dari query mundur ke premis)",
            "Forward Chaining hanya dapat bekerja pada Propositional Logic, sedangkan Backward Chaining khusus untuk Deep Learning",
            "Backward Chaining selalu menurunkan seluruh fakta yang mungkin dari KB terlebih dahulu sebelum memeriksa query"
          ],
          "answer": 1,
          "explain": "Forward Chaining mulai dari fakta-fakta yang diketahui di KB lalu memicu (fire) aturan yang premisnya terpenuhi hingga query tercapai. Backward Chaining mulai dari query (goal), mencari aturan yang kepalanya cocok dengan query, lalu membuktikan subgoal premisnya secara rekursif.",
          "optionExplain": [
            "Salah. Definisi keduanya tertukar; data-driven adalah Forward Chaining dan goal-driven adalah Backward Chaining.",
            "Benar. Forward Chaining bergerak maju dari fakta ke kesimpulan, sedangkan Backward Chaining bergerak mundur dari target query ke fakta pendukung.",
            "Salah. Keduanya bekerja pada Horn KB baik di Propositional Logic maupun First-Order Logic (dengan unifikasi).",
            "Salah. Justru Forward Chaining yang berisiko menurunkan banyak fakta tidak relevan; Backward Chaining hanya menelusuri aturan yang relevan dengan query."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pada klasifikasi Naive Bayes, kita sering membandingkan nilai P(Y) * Prod P(X_i | Y) antar kelas tanpa membagi dengan evidence P(X). Mengapa P(X) boleh diabaikan saat menentukan kelas prediksi, tetapi wajib dihitung saat meminta nilai probabilitas posterior?",
          "options": [
            "Karena P(X) selalu bernilai 1 untuk semua data uji",
            "Karena P(X) bernilai sama (konstan) untuk semua kandidat kelas Y sehingga tidak mengubah urutan pemenang, namun diperlukan sebagai faktor normalisasi agar jumlah posterior sama dengan 1",
            "Karena P(X) selalu lebih kecil dari P(Y) sehingga tidak signifikan",
            "Karena Teorema Bayes tidak memuat P(X) pada kasus multi-fitur"
          ],
          "answer": 1,
          "explain": "Untuk satu data uji X yang sama, nilai evidence P(X) = sum_y P(X | y)P(y) konstan di semua kelas kandidat y. Maka pembagian dengan P(X) tidak mengubah argmax. Namun untuk memperoleh peluang posterior sejati P(Y | X) yang totalnya 1, pembagian dengan P(X) wajib dilakukan.",
          "optionExplain": [
            "Salah. P(X) adalah peluang gabungan kemunculan fitur X yang umumnya sangat kecil (< 1), bukan selalu 1.",
            "Benar. Sebagai konstanta positif terhadap kelas Y, P(X) tidak mengubah peringkat MAP, tetapi dibutuhkan untuk menormalisasi skor menjadi distribusi probabilitas.",
            "Salah. Besar kecilnya P(X) relatif terhadap P(Y) bukan alasan pengabaiannya; alasannya adalah sifat konstannya terhadap pilihan kelas Y.",
            "Salah. Teorema Bayes tetap memuat penyebut P(X) baik untuk satu fitur maupun banyak fitur."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Diketahui peubah acak X dan Y memenuhi P(X, Y | Z) = P(X | Z) * P(Y | Z) dengan P(Y | Z) > 0. Langkah aljabar manakah yang secara sah membuktikan bahwa P(X | Y, Z) = P(X | Z)?",
          "options": [
            "Menggunakan P(X | Y, Z) = P(X, Y | Z) / P(Y | Z), lalu substitusikan P(X, Y | Z) = P(X | Z)P(Y | Z) dan coret P(Y | Z)",
            "Mengasumsikan P(X, Y) = P(X)P(Y) lalu membagi kedua ruas dengan P(Z)",
            "Menuliskan P(X | Y, Z) = P(X | Z) * P(Y | Z) karena probabilitas selalu dikalikan",
            "Menghapus Y secara langsung karena Z sudah menjadi syarat di sisi kanan"
          ],
          "answer": 0,
          "explain": "Dari definisi peluang bersyarat, P(X | Y, Z) = P(X, Y, Z) / P(Y, Z). Bagi pembilang dan penyebut dengan P(Z) sehingga menjadi P(X, Y | Z) / P(Y | Z). Substitusikan premis P(X, Y | Z) = P(X | Z)P(Y | Z), lalu P(Y | Z) saling meniadakan sehingga tersisa P(X | Z).",
          "optionExplain": [
            "Benar. Ini pembuktian eksak tiga langkah menggunakan aturan rantai bersyarat dan substitusi premis.",
            "Salah. Independensi bersyarat terhadap Z tidak menyiratkan X dan Y bebas secara marginal tanpa Z (P(X, Y) belum tentu sama dengan P(X)P(Y)).",
            "Salah. P(X | Z) * P(Y | Z) adalah nilai P(X, Y | Z), bukan P(X | Y, Z).",
            "Salah. Menghapus Y langsung adalah mengasumsikan apa yang justru sedang diminta untuk dibuktikan (circular reasoning)."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pada Naive Bayes dengan Laplace Smoothing (alpha = 1), rumus estimasi likelihood untuk fitur kategorikal X_i yang memiliki K_i nilai unik adalah P(X_i = x | Y = y) = (count(x, y) + 1) / (count(y) + D). Nilai D yang benar adalah:",
          "options": [
            "Jumlah total kelas target Y",
            "Jumlah seluruh baris data latih N",
            "Jumlah nilai unik (kategori) K_i pada fitur X_i",
            "Jumlah total seluruh fitur dalam dataset"
          ],
          "answer": 2,
          "explain": "Laplace smoothing menambahkan 1 ke setiap kemungkinan kategori fitur X_i (sebanyak K_i kategori). Agar jumlah probabilitas sum_x P(X_i = x | Y = y) tetap sama dengan 1, penyebut harus ditambah alpha * K_i (untuk alpha = 1, ditambah K_i).",
          "optionExplain": [
            "Salah. Menambah jumlah kelas Y akan membuat total probabilitas seluruh nilai fitur X_i dalam kelas y tidak lagi berjumlah 1 (kecuali kebetulan K_i = jumlah kelas).",
            "Salah. Menambah total data N di penyebut membuat probabilitas menyusut berlebihan dan tidak ternormalisasi ke 1.",
            "Benar. Karena setiap dari K_i kategori fitur X_i mendapat tambahan +1 di pembilang, penyebut ditambah K_i agar distribusi tetap valid.",
            "Salah. Distribusi bersyarat dihitung per fitur X_i secara terpisah, sehingga normalisasinya bergantung pada K_i, bukan jumlah fitur."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pada prediksi penyakit tanaman padi dengan Naive Bayes diketahui P(Penyakit) = 0.35, P(Sehat) = 0.65, P(Bercak | Penyakit) = 0.8, P(Bercak | Sehat) = 0.2, P(Menguning | Penyakit) = 0.7, dan P(Menguning | Sehat) = 0.3. Jika ditemukan tanaman dengan Bercak = Ya dan Menguning = Ya, berapakah skor unnormalized kelas Penyakit dan keputusan klasifikasinya?",
          "options": [
            "Skor Penyakit = 0.196; keputusan: Penyakit (karena skor Sehat = 0.039)",
            "Skor Penyakit = 0.560; keputusan: Penyakit (karena prior diabaikan)",
            "Skor Penyakit = 0.196; keputusan: Sehat (karena prior Sehat 0.65 lebih besar)",
            "Skor Penyakit = 0.039; keputusan: Sehat (karena skor Sehat = 0.196)"
          ],
          "answer": 0,
          "explain": "Skor unnormalized Penyakit = P(Penyakit) * P(Bercak | Penyakit) * P(Menguning | Penyakit) = 0.35 * 0.8 * 0.7 = 0.196. Skor unnormalized Sehat = 0.65 * 0.2 * 0.3 = 0.039. Karena 0.196 > 0.039 (posterior Penyakit ~83.4%), keputusan adalah Penyakit.",
          "optionExplain": [
            "Benar. 0.35 * 0.8 * 0.7 = 0.196 untuk Penyakit dan 0.65 * 0.2 * 0.3 = 0.039 untuk Sehat, sehingga kelas Penyakit menang.",
            "Salah. Nilai 0.560 hanya mengalikan 0.8 * 0.7 tanpa mengalikan prior P(Penyakit) = 0.35.",
            "Salah. Keputusan Naive Bayes didasarkan pada posterior (prior * likelihood), bukan semata-mata prior awal.",
            "Salah. Angka skor antara kelas Penyakit dan kelas Sehat tertukar."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Dalam uji HIV ELISA pada 1.000.000 orang, tercatat: 4.885 orang HIV & Test+ (TP), 115 orang HIV & Test- (FN), 73.630 orang No HIV & Test+ (FP), dan 921.370 orang No HIV & Test- (TN). Mengapa P(HIV | Test+) hanya sekitar 6.22% padahal sensitivitas P(Test+ | HIV) sangat tinggi (97.7%)?",
          "options": [
            "Karena jumlah False Negative (115) lebih besar daripada True Positive (4.885)",
            "Karena prior/prevalensi HIV sangat kecil (0.5%), sehingga dari 995.000 orang sehat muncul 73.630 False Positive yang jauh melampaui 4.885 True Positive",
            "Karena P(HIV | Test+) selalu sama dengan 1 dikurangi P(Test+ | HIV)",
            "Karena tabel kontingensi tidak dapat dipakai untuk menghitung Teorema Bayes"
          ],
          "answer": 1,
          "explain": "P(HIV | Test+) = TP / (TP + FP) = 4.885 / (4.885 + 73.630) = 4.885 / 78.515 ≈ 0.0622 (6.22%). Meskipun spesifisitas tes cukup tinggi (92.6%), tingkat False Positive 7.4% dikalikan populasi sehat yang sangat besar (995.000) menghasilkan 73.630 FP, mendominasi hasil positif.",
          "optionExplain": [
            "Salah. TP (4.885) jauh lebih besar dari FN (115); penyebab rendahnya posterior bukan FN melainkan banyaknya FP.",
            "Benar. Ini adalah fenomena base-rate fallacy: prior penyakit yang sangat langka membuat jumlah absolut FP jauh lebih besar daripada TP.",
            "Salah. P(HIV | Test+) dan P(Test+ | HIV) tidak saling berkomplemen terhadap 1; keduanya memiliki ruang syarat yang berbeda.",
            "Salah. Tabel kontingensi justru merepresentasikan frekuensi gabungan langsung yang ekuivalen dengan perhitungan Teorema Bayes."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Apa perbedaan mendasar antara Naive Bayes dan Bayesian Network (BN) serta keuntungan utama faktorisasi CPT pada BN untuk n variabel biner?",
          "options": [
            "Naive Bayes membolehkan siklus pada graf, sedangkan Bayesian Network tidak membolehkan siklus",
            "Naive Bayes mengasumsikan semua fitur saling bebas bersyarat terhadap kelas, sedangkan BN memodelkan ketergantungan antar-variabel lewat DAG dan memangkas jumlah parameter dari 2^n - 1 menjadi jauh lebih sedikit",
            "Bayesian Network membutuhkan lebih banyak parameter daripada full joint probability distribution",
            "Naive Bayes hanya bisa dipakai untuk data kontinu, sedangkan BN hanya untuk data biner"
          ],
          "answer": 1,
          "explain": "Naive Bayes hanyalah kasus khusus BN berbentuk bintang (kelas -> setiap fitur) dengan asumsi independensi bersyarat antar-fitur. BN umum memakai DAG untuk merepresentasikan dependensi langsung antar-variabel, sehingga setiap node hanya perlu CPT terhadap parent-nya (bukan 2^n - 1 angka).",
          "optionExplain": [
            "Salah. Baik struktur Naive Bayes maupun Bayesian Network sama-sama berupa DAG (Directed Acyclic Graph) tanpa siklus.",
            "Benar. BN menangkap ketergantungan parsial secara fleksibel sekaligus sangat hemat parameter dibanding tabel distribusi gabungan penuh.",
            "Salah. Justru BN mengurangi jumlah parameter secara drastis berkat asumsi Markov lokal.",
            "Salah. Keduanya dapat bekerja pada variabel diskrit/kategorikal maupun kontinu (dengan distribusi parametrik seperti Gaussian)."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada Bayesian Network Charniak (Family-Out) terdapat panah: fo -> lo, fo -> do, bp -> do, dan do -> hb (fo dan bp adalah root node). Manakah rumus faktorisasi Joint Probability P(fo, bp, lo, do, hb) yang benar?",
          "options": [
            "P(fo) * P(bp) * P(lo | fo) * P(do | fo, bp) * P(hb | do)",
            "P(fo) * P(bp | fo) * P(lo | fo) * P(do | fo) * P(hb | do, bp)",
            "P(fo) * P(bp) * P(lo) * P(do) * P(hb)",
            "P(fo | do) * P(bp | do) * P(lo | fo) * P(do) * P(hb | do)"
          ],
          "answer": 0,
          "explain": "Aturan rantai Bayesian Network menyatakan P(X_1..X_n) = Prod P(X_i | Parents(X_i)). Root node fo dan bp tidak punya parent (pakai prior), parent lo adalah {fo}, parent do adalah {fo, bp}, dan parent hb adalah {do}.",
          "optionExplain": [
            "Benar. Setiap faktor tepat mengondisikan masing-masing node hanya pada himpunan parent langsungnya di DAG.",
            "Salah. bp tidak memiliki parent fo, do memiliki dua parent (fo dan bp), dan hb hanya memiliki parent do (bukan bp).",
            "Salah. Mengalikan semua prior tanpa syarat berarti mengasumsikan seluruh 5 variabel saling bebas total, mengabaikan seluruh panah DAG.",
            "Salah. Arah pengondisian terbalik; faktorisasi BN selalu mengondisikan child diberikan parent, bukan parent diberikan child."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Dalam aturan d-separation pada Bayesian Network, perhatikan 3 struktur koneksi antara X dan Y melalui node tengah Z: (i) Linear X -> Z -> Y, (ii) Diverging X <- Z -> Y, dan (iii) Converging X -> Z <- Y. Jika Z DIAMATI (menjadi evidence), struktur manakah yang membuat X dan Y menjadi SALING BEBAS (terblokir)?",
          "options": [
            "Hanya struktur (iii) Converging",
            "Struktur (i) Linear dan (ii) Diverging",
            "Semua struktur (i), (ii), dan (iii)",
            "Hanya struktur (i) Linear"
          ],
          "answer": 1,
          "explain": "Ketika node tengah Z diamati, jalur pada struktur Linear (X -> Z -> Y) dan Diverging (X <- Z -> Y) menjadi terblokir sehingga X dan Y bebas bersyarat diberikan Z. Sebaliknya, pada Converging (X -> Z <- Y), mengamati Z justru membuka jalur sehingga X dan Y menjadi dependen.",
          "optionExplain": [
            "Salah. Pada Converging, mengamati Z justru membuka jalur ketergantungan (explaining away), bukan memblokirnya.",
            "Benar. Linear dan Diverging sama-sama terblokir jika Z diketahui, sedangkan Converging berlaku kebalikannya.",
            "Salah. Converging berperilaku berkebalikan dari Linear dan Diverging saat Z diamati.",
            "Salah. Struktur Diverging (common cause) juga terblokir saat penyebab bersama Z sudah diketahui."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada graf Bayesian Network dengan struktur Converging Smoking (S) -> Cancer (C) <- Exposure (E), dan Cancer (C) -> LungTumor (L). Diketahui pasien terdeteksi memiliki LungTumor (L = Yes), sementara status Cancer belum diamati langsung. Bagaimana hubungan antara S dan E?",
          "options": [
            "S dan E tetap saling bebas karena C sendiri tidak diamati secara langsung",
            "S dan E menjadi bergantung (dependent) karena L adalah keturunan (descendant) dari collider C yang diamati",
            "S menjadi penyebab langsung dari E melalui jalur memutar",
            "Peluang E pasti menjadi 0 begitu L diamati"
          ],
          "answer": 1,
          "explain": "Pada aturan d-separation untuk struktur Converging (collider C), jalur antara S dan E terbuka jika C diamati ATAU minimal satu keturunan (descendant) C diamati. Karena L adalah anak dari C dan diamati, S dan E menjadi dependen (efek explaining away berlaku).",
          "optionExplain": [
            "Salah. Mengamati keturunan (descendant) dari collider tetap memberikan informasi tentang collider C sehingga membuka jalur antara S dan E.",
            "Benar. Karena L adalah keturunan C yang diamati, collider C aktif/terbuka dan S tidak lagi bebas bersyarat dari E.",
            "Salah. Ketergantungan probabilistik (explaining away) tidak mengubah struktur kausal sehingga S tidak menjadi penyebab E.",
            "Salah. Mengamati efek L justru menaikkan peluang awal baik S maupun E; peluang E baru turun jika S kemudian diketahui terjadi, dan tidak otomatis menjadi 0."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada graf Heart Disease (Exercise -> HeartDisease <- Diet; HeartDisease -> BloodPressure; HeartDisease -> ChestPain), seorang dokter mengetahui bahwa pasien memiliki Diet = Unhealthy (penyebab di atas) DAN mengalami ChestPain = Yes (gejala di bawah), lalu ingin menghitung P(HeartDisease = Yes | Diet = Unhealthy, ChestPain = Yes). Jenis inferensi Bayesian Network apakah ini?",
          "options": [
            "Diagnostic Inference murni",
            "Causal (Predictive) Inference murni",
            "Intercausal Inference (Explaining Away)",
            "Mixed (Combined) Inference"
          ],
          "answer": 3,
          "explain": "Query berada pada node tengah (HeartDisease) dengan evidence yang datang sekaligus dari atas/penyebab (Diet = Unhealthy, arah causal) dan dari bawah/akibat (ChestPain = Yes, arah diagnostic). Kombinasi arah penalaran ini disebut Mixed (Combined) Inference.",
          "optionExplain": [
            "Salah. Diagnostic murni hanya menggunakan evidence dari node akibat (bawah) menuju penyebab (atas), tanpa evidence Diet di atas.",
            "Salah. Causal murni hanya menalar dari penyebab (atas) ke akibat (bawah), tanpa evidence gejala ChestPain di bawah.",
            "Salah. Intercausal menanyakan satu penyebab ketika akibat dan penyebab alternatif lainnya diketahui (misal P(Exercise | Diet, HeartDisease)).",
            "Benar. Karena menggabungkan evidence dari arah penyebab (top-down) dan arah akibat (bottom-up) secara bersamaan."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Manakah pernyataan yang benar mengenai kompleksitas dan metode inferensi pada Bayesian Network?",
          "options": [
            "Inferensi eksak pada Bayesian Network umum dapat diselesaikan dalam waktu polinomial untuk semua topologi graf",
            "Pada Singly Connected Network (Polytree), inferensi eksak dapat diselesaikan dalam waktu linear; sedangkan untuk Multiply Connected Network dipakai teknik seperti Clustering/Junction Tree atau aproksimasi Sampling",
            "Algoritma Logic Sampling adalah metode inferensi eksak yang tidak pernah memiliki error aproksimasi",
            "Performa metode aproksimasi (sampling) hanya dipengaruhi oleh topologi graf dan tidak terpengaruh oleh nilai probabilitas yang sangat kecil"
          ],
          "answer": 1,
          "explain": "Secara umum, inferensi eksak pada BN bersifat NP-hard. Khusus pada Polytree (singly connected, maksimal 1 jalur tak berarah antar dua node), belief propagation berjalan dalam waktu linear. Pada graf multiply connected, dipakai Junction Tree (eksak) atau metode Sampling seperti Rejection/Likelihood Sampling dan MCMC (aproksimasi).",
          "optionExplain": [
            "Salah. Inferensi eksak pada BN dengan topologi umum (multiply connected) terbukti NP-hard, bukan polinomial.",
            "Benar. Polytree mendukung inferensi eksak linear, sedangkan jaringan bercabang ganda memerlukan pengelompokan (Junction Tree) atau aproksimasi sampling.",
            "Salah. Logic Sampling berbasis pembangkitan sampel acak sehingga merupakan metode aproksimasi, bukan eksak.",
            "Salah. Justru kebalikannya: inferensi eksak sensitif pada topologi graf, sedangkan sampling sensitif pada nilai probabilitas (misal evidence yang sangat jarang membuat banyak sampel ditolak)."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "08",
          "points": 4,
          "q": "Dalam pembuktian Resolution Refutation terhadap KB ^ ~alpha, apabila proses resolusi berakhir dengan menghasilkan klausa kosong (empty clause), maka kesimpulannya adalah pernyataan alpha terbukti SALAH.",
          "answer": false,
          "explain": "Pernyataan ini salah. Klausa kosong menandakan bahwa (KB ^ ~alpha) bersifat kontradiksi (unsatisfiable). Karena menganggap alpha salah menimbulkan kontradiksi dengan KB, maka pernyataan alpha justru terbukti BENAR (KB |= alpha).",
          "optionExplain": {
            "true": "Salah. Menganggap hasil klausa kosong berarti alpha salah adalah jebakan klasik. Yang diuji kontradiksinya adalah ~alpha (negasi goal), bukan alpha.",
            "false": "Benar. Munculnya klausa kosong membuktikan KB ^ ~alpha tidak mungkin benar, sehingga secara logis KB pasti mengimplikasikan alpha (alpha terbukti benar)."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "08",
          "points": 4,
          "q": "Saat mengonversi kalimat First-Order Logic ke bentuk CNF, variabel eksistensial (exists y) yang berada di dalam cakupan kuantor universal (forall x) harus di-Skolemisasi menggunakan fungsi Skolem F(x), bukan sekadar konstanta baru.",
          "answer": true,
          "explain": "Benar. Karena nilai y yang memenuhi kalimat boleh bergantung pada pilihan x, penggantian dengan konstanta tunggal akan mengubah makna kalimat. Fungsi Skolem F(x) mempertahankan ketergantungan tersebut secara tepat.",
          "optionExplain": {
            "true": "Benar. Fungsi Skolem harus menerima seluruh variabel dari kuantor universal yang melingkupi kuantor eksistensial tersebut sebagai argumennya.",
            "false": "Salah. Konstanta Skolem hanya digunakan jika kuantor eksistensial tidak berada di dalam cakupan kuantor universal mana pun."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "09",
          "points": 4,
          "q": "Pada Naive Bayes tanpa Laplace smoothing, jika satu fitur uji memiliki frekuensi kemunculan 0 pada kelas tertentu di data latih, maka seluruh hasil perkalian posterior untuk kelas tersebut akan menjadi 0 meskipun fitur-fitur lain sangat kuat mendukung kelas tersebut.",
          "answer": true,
          "explain": "Benar. Ini adalah Zero-Frequency Problem. Karena Naive Bayes mengalikan semua likelihood P(x_i | C), satu saja nilai 0 akan membuat hasil perkalian seluruhnya bernilai 0.",
          "optionExplain": {
            "true": "Benar. Perkalian dengan nol langsung menghapus kontribusi probabilitas dari seluruh fitur lainnya, itulah sebabnya Laplace smoothing diperlukan.",
            "false": "Salah. Pada rumus perkalian standar Naive Bayes tanpa smoothing, faktor 0 tidak diabaikan melainkan langsung menjadikan skor kelas tersebut 0."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "10",
          "points": 4,
          "q": "Pada struktur Converging (A -> B <- C) di Bayesian Network, apabila node B dan seluruh keturunannya tidak diamati (tidak ada evidence pada B maupun turunannya), maka A dan C saling bergantung (dependent).",
          "answer": false,
          "explain": "Salah. Pada struktur Converging (V-structure), dua penyebab A dan C secara marginal saling BEBAS (independent) selama akibat bersama B dan keturunannya tidak diamati. Jalur baru terbuka (menjadi dependen) apabila B atau keturunannya diamati.",
          "optionExplain": {
            "true": "Salah. Anda tertukar dengan struktur Linear/Diverging. Pada Converging, tidak mengamati B justru memblokir jalur antara A dan C.",
            "false": "Benar. Tanpa informasi mengenai efek bersama B (atau keturunannya), mengetahui penyebab A tidak memberi informasi apa pun tentang penyebab alternatif C."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "10",
          "points": 4,
          "q": "Pada Causal Bayesian Network, menghitung distribusi hasil intervensi P(Y | do(X = x)) dilakukan dengan cara memutus seluruh panah yang masuk ke node X (graph mutilation) lalu menetapkan nilai X = x.",
          "answer": true,
          "explain": "Benar. Operator do(X = x) dari Judea Pearl merepresentasikan intervensi paksa terhadap X, sehingga penyebab-penyebab alami X (panah masuk ke X) tidak lagi memengaruhi X, sementara pengaruh X ke anak-anaknya (panah keluar) tetap dipertahankan.",
          "optionExplain": {
            "true": "Benar. Graph mutilation menghapus semua panah masuk ke X karena nilai X kini ditetapkan secara eksternal, bukan oleh parent-nya.",
            "false": "Salah. Mempertahankan panah masuk ke X berarti menghitung peluang observasional P(Y | X = x), bukan peluang intervensi P(Y | do(X = x))."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "09",
          "points": 4,
          "q": "Dalam klasifikasi teks Naive Bayes, terdapat 8 dokumen berlabel Spam. Kata \"promo\" muncul 0 kali pada dokumen Spam, sedangkan jumlah kosakata unik fitur tersebut adalah K = 12. Dengan Laplace smoothing (alpha = 1), berapakah nilai P(\"promo\" | Spam)? Tulis dalam angka desimal (contoh: 0.25).",
          "accepted": [
            "0.05",
            "0,05",
            ".05",
            "1/20",
            "5%"
          ],
          "displayAnswer": "0.05",
          "explain": "Menggunakan rumus Laplace smoothing: P(x | y) = (count(x, y) + alpha) / (count(y) + alpha * K) = (0 + 1) / (8 + 1 * 12) = 1 / 20 = 0.05.",
          "wrongTraps": [
            "Menjawab 0.125 (1/8) karena lupa menambahkan jumlah kategori unik K = 12 pada penyebut.",
            "Menjawab 0.1 (1/10) karena menambahkan jumlah kelas (2) ke penyebut, padahal yang ditambahkan adalah jumlah nilai unik fitur K = 12."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "10",
          "points": 4,
          "q": "Pada Bayesian Network Heart Disease, Exercise (E) dan Diet (D) adalah dua root node yang saling bebas dan keduanya mengarah ke Heart Disease (HD). Diketahui P(E=Yes) = 0.7, P(E=No) = 0.3, P(HD=Yes | E=Yes, D=Healthy) = 0.25, dan P(HD=Yes | E=No, D=Healthy) = 0.55. Hitunglah P(HD=Yes | D=Healthy) dalam desimal 2 angka di belakang koma.",
          "accepted": [
            "0.34",
            "0,34",
            "0.340",
            "0,340",
            "34%"
          ],
          "displayAnswer": "0.34",
          "explain": "Lakukan marginalisasi (sum out) atas E karena E tidak diketahui dan E bebas dari D: P(HD=Yes | D=Healthy) = P(HD=Yes | E=Yes, D=Healthy) * P(E=Yes) + P(HD=Yes | E=No, D=Healthy) * P(E=No) = (0.25 * 0.7) + (0.55 * 0.3) = 0.175 + 0.165 = 0.34.",
          "wrongTraps": [
            "Menjawab 0.40 karena merata-ratakan langsung (0.25 + 0.55) / 2 tanpa membobotkan dengan peluang prior P(E=Yes) = 0.7 dan P(E=No) = 0.3.",
            "Menjawab 0.25 karena langsung mengambil satu baris CPT saja tanpa memarginalisasi variabel parent E yang tidak diamati."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "08",
          "points": 4,
          "q": "Dalam proses konversi kalimat First-Order Logic (FOL) ke bentuk CNF, apakah nama tahapan yang mengganti variabel pada kuantor eksistensial (exists) dengan konstanta atau fungsi baru agar kuantor tersebut dapat dihilangkan?",
          "accepted": [
            "skolemization",
            "skolemisasi",
            "skolemisation",
            "skolem"
          ],
          "displayAnswer": "Skolemization (Skolemisasi)",
          "explain": "Skolemization adalah langkah ke-4/5 konversi FOL ke CNF untuk mengeliminasi kuantor eksistensial dengan menggantinya menjadi Skolem constant (jika di luar forall) atau Skolem function (jika di dalam cakupan forall).",
          "wrongTraps": [
            "Menjawab Unification; Unification adalah pencocokan dua literal dengan substitusi MGU saat resolusi, bukan penghilangan kuantor eksistensial.",
            "Menjawab Standardization; Standardization hanya mengganti nama variabel agar tidak bentrok antar kuantor sebelum Skolemization."
          ]
        }
      ]
    },
    {
      "id": "ai-uas-p2",
      "title": "Paket 2: Decision Tree, Neural Network & Deep Learning (25 Soal)",
      "subtitle": "Kuliah 11–13 · 17 PG + 5 Benar/Salah + 3 Isian/Hitungan · 40 Menit · 100 Poin",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "12A",
          "points": 4,
          "q": "Sebuah agen belajar memainkan gim papan dengan mencoba berbagai langkah lalu menerima sinyal +1 saat menang dan -1 saat kalah tanpa diberikan contoh langkah benar untuk setiap posisi. Paradigma pembelajaran mesin apakah yang digunakan agen tersebut?",
          "options": [
            "Supervised Learning",
            "Unsupervised Learning",
            "Reinforcement Learning",
            "Inductive Classification berbasis ID3"
          ],
          "answer": 2,
          "explain": "Reinforcement Learning adalah paradigma di mana agen berinteraksi dengan lingkungan, melakukan aksi, dan belajar dari sinyal umpan balik berupa reward atau punishment untuk memaksimalkan total reward jangka panjang.",
          "optionExplain": [
            "Salah. Supervised Learning membutuhkan pasangan data latih (input, label target benar) untuk setiap contoh.",
            "Salah. Unsupervised Learning mencari pola atau klaster dari data tanpa label dan tanpa sinyal reward/punishment.",
            "Benar. Belajar dari interaksi lingkungan melalui sinyal reward (+1) dan punishment (-1) adalah ciri khas Reinforcement Learning.",
            "Salah. ID3 adalah algoritma Supervised Learning untuk klasifikasi berbasis label kelas yang sudah diketahui."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "12A",
          "points": 4,
          "q": "Pada klasifikasi biner (2 kelas) dalam Decision Tree, nilai Entropy(S) = -p1 log2(p1) - p2 log2(p2) mencapai nilai minimum dan maksimum berturut-turut pada kondisi:",
          "options": [
            "Minimum 0 saat data terbagi 50:50; maksimum 1 saat semua data berasal dari 1 kelas",
            "Minimum 0 saat semua data murni 1 kelas; maksimum 1 saat data terbagi seimbang 50:50",
            "Minimum -1 saat data murni 1 kelas; maksimum 0 saat data terbagi 50:50",
            "Minimum 0.5 saat data seimbang 50:50; maksimum 2 saat semua data murni 1 kelas"
          ],
          "answer": 1,
          "explain": "Entropy mengukur tingkat ketidakteraturan (impurity). Saat semua data berada pada satu kelas (p = 1), Entropy = -1 * log2(1) = 0 (murni). Saat proporsi 50:50 (p = 0.5), Entropy = -0.5(-1) - 0.5(-1) = 1 bit (ketidakpastian maksimal untuk 2 kelas).",
          "optionExplain": [
            "Salah. Makna minimum dan maksimumnya terbalik; 50:50 justru memiliki ketidakpastian (Entropy) tertinggi.",
            "Benar. Node murni memiliki Entropy = 0, sedangkan campuran biner seimbang 50:50 memiliki Entropy = 1.",
            "Salah. Nilai Entropy tidak pernah negatif karena 0 <= p <= 1 membuat log2(p) <= 0 lalu dikali tanda minus di depan.",
            "Salah. Nilai maksimum Entropy biner adalah log2(2) = 1, bukan 2, dan 0.5 adalah maksimum Gini Impurity biner."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "12A",
          "points": 4,
          "q": "Dalam membangun pohon keputusan menggunakan algoritma ID3, apakah fungsi objektif (objective function) yang digunakan pada setiap simpul, dan kapan pemecahan cabang berhenti?",
          "options": [
            "Meminimalkan Information Gain; berhenti setelah 1 level pemecahan saja",
            "Memaksimalkan Information Gain; terus memecah cabang yang belum murni (Entropy > 0) hingga semua daun murni atau atribut habis",
            "Memaksimalkan Entropy pada setiap cabang anak agar data makin beragam",
            "Memilih atribut secara acak lalu menghitung akurasi setelah pohon selesai"
          ],
          "answer": 1,
          "explain": "Algoritma ID3 bersifat greedy top-down dengan fungsi objektif memilih atribut yang memaksimalkan Information Gain (penurunan Entropy terbesar). Setiap cabang yang masih berisi campuran kelas (Entropy > 0) harus dipecah lagi pada level berikutnya hingga mencapai daun murni atau tidak ada atribut tersisa.",
          "optionExplain": [
            "Salah. ID3 memaksimalkan (bukan meminimalkan) Information Gain, dan tidak berhenti di Level 1 jika masih ada cabang campuran.",
            "Benar. Memaksimalkan Information Gain berarti meminimalkan rata-rata Entropy tertimbang di cabang anak, dan proses berulang sampai semua daun murni.",
            "Salah. Tujuannya justru menurunkan Entropy sekecil mungkin (menuju 0) pada node anak.",
            "Salah. Pemilihan acak bukan cara kerja ID3; ID3 selalu menghitung Gain seluruh atribut kandidat secara deterministik."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "12A",
          "points": 4,
          "q": "Mengapa algoritma C4.5 mengganti kriteria Information Gain pada ID3 menjadi Gain Ratio, dan kriteria apa yang digunakan oleh algoritma CART?",
          "options": [
            "ID3 bias terhadap atribut bernilai unik sangat banyak (seperti ID/Tanggal), sehingga C4.5 menormalisasi Gain dengan SplitInfo; sedangkan CART menggunakan Gini Impurity",
            "ID3 hanya bisa dipakai untuk data numerik, sehingga C4.5 memakai Gini Impurity dan CART memakai Entropy",
            "ID3 terlalu lambat menghitung logaritma, sehingga C4.5 menghilangkan Entropy sepenuhnya dan CART memakai Gain Ratio",
            "ID3 selalu memilih atribut dengan jumlah cabang paling sedikit, sehingga C4.5 memberi bonus pada atribut bercabang banyak"
          ],
          "answer": 0,
          "explain": "Atribut seperti ID atau Tanggal memecah data menjadi banyak partisi sangat kecil yang langsung murni (Entropy = 0) sehingga Information Gain-nya maksimal tetapi tidak bisa menggeneralisasi. C4.5 mengatasi bias ini dengan membagi Gain terhadap SplitInfo (Gain Ratio). Sementara itu, CART menggunakan Gini Impurity = 1 - sum p_i^2.",
          "optionExplain": [
            "Benar. Gain Ratio = Gain / SplitInfo menghukum atribut dengan terlalu banyak pecahan, dan CART memakai Gini Impurity.",
            "Salah. Justru ID3 standar hanya untuk atribut kategorikal (C4.5 menambah dukungan numerik), dan pasangan C4.5/CART-nya tertukar.",
            "Salah. C4.5 tetap memakai Entropy (untuk Gain dan SplitInfo), sedangkan CART tidak memakai Gain Ratio.",
            "Salah. Bias ID3 justru mengarah ke atribut dengan jumlah nilai unik paling BANYAK, bukan paling sedikit."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "12A",
          "points": 4,
          "q": "Sebuah Decision Tree memiliki akurasi 99.8% pada data latih tetapi hanya 68% pada data validasi karena pohon tumbuh terlalu dalam dan menghafal noise. Manakah pernyataan yang tepat mengenai Pre-pruning dan Post-pruning untuk mengatasi masalah ini?",
          "options": [
            "Pre-pruning memangkas pohon setelah tumbuh penuh menggunakan validation set, sedangkan Post-pruning menghentikan pertumbuhan pohon sejak awal",
            "Pre-pruning menghentikan pemecahan simpul lebih awal (misal batas max depth atau minimum sampel), sedangkan Post-pruning membiarkan pohon tumbuh penuh lalu memangkas subtree yang tidak meningkatkan performa validasi",
            "Baik Pre-pruning maupun Post-pruning bertujuan meningkatkan kedalaman pohon agar training error menjadi 0%",
            "Pruning hanya dapat dilakukan dengan menambah lebih banyak atribut input ke dataset"
          ],
          "answer": 1,
          "explain": "Gejala training accuracy sangat tinggi namun validation accuracy jauh lebih rendah menandakan overfitting. Pre-pruning (early stopping) mencegah cabang tumbuh terlalu dalam sejak awal, sedangkan Post-pruning memangkas cabang dari bawah ke atas setelah pohon penuh terbentuk dengan mengevaluasi validation set.",
          "optionExplain": [
            "Salah. Definisi Pre-pruning dan Post-pruning pada opsi ini terbalik.",
            "Benar. Pre-pruning menerapkan syarat berhenti dini saat membangun pohon, sementara Post-pruning menyederhanakan pohon penuh berdasarkan performa validasi.",
            "Salah. Pruning justru mengurangi kedalaman/kompleksitas pohon agar generalisasi membaik, bukan memaksa training error jadi 0%.",
            "Salah. Menambah atribut tidak menyederhanakan pohon dan justru dapat memperparah overfitting."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "12B",
          "points": 4,
          "q": "Mengapa Single-Layer Perceptron tidak dapat mempelajari gerbang logika XOR, dan bagaimana arsitektur Neural Network mengatasi keterbatasan tersebut?",
          "options": [
            "Karena XOR memiliki 3 kelas output, sehingga butuh Softmax di output layer",
            "Karena data XOR tidak dapat dipisahkan oleh satu garis lurus (tidak linearly separable), sehingga dibutuhkan Multi-Layer Perceptron (minimal 1 hidden layer) dengan fungsi aktivasi non-linear",
            "Karena Single-Layer Perceptron tidak memiliki parameter bias b",
            "Karena gerbang XOR hanya bisa diselesaikan dengan algoritma Decision Tree, bukan Neural Network"
          ],
          "answer": 1,
          "explain": "Single-Layer Perceptron hanya membentuk satu hyperplane linear (w^T x + b = 0). Gerbang AND dan OR bersifat linearly separable sehingga bisa diselesaikan, sedangkan XOR tidak dapat dipisahkan oleh satu garis lurus. MLP dengan hidden layer dan aktivasi non-linear menggabungkan beberapa batas keputusan untuk memisahkan XOR.",
          "optionExplain": [
            "Salah. XOR tetap merupakan masalah klasifikasi biner (output 0 atau 1), bukan 3 kelas.",
            "Benar. Non-linearitas dari hidden layer memungkinkan MLP mempelajari batas keputusan non-linear seperti XOR.",
            "Salah. Single-Layer Perceptron memiliki bias b, tetapi penambahan bias hanya menggeser garis lurus dan tidak membuatnya menjadi kurva non-linear.",
            "Salah. Neural Network berlapis (MLP) mampu menyelesaikan XOR dengan akurasi 100%."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "12B",
          "points": 4,
          "q": "Manakah pasangan fungsi aktivasi, rentang output, dan kegunaan utamanya yang PALING TEPAT?",
          "options": [
            "Sigmoid: rentang (-1, 1), umum dipakai untuk hidden layer CNN dalam agar bebas vanishing gradient",
            "Tanh: rentang [0, inf), umum dipakai untuk klasifikasi multi-kelas di output layer",
            "ReLU: rentang [0, inf) dengan max(0, z), cepat & meredam vanishing gradient di hidden layer; Softmax: rentang (0, 1) berjumlah 1 untuk output klasifikasi multi-kelas",
            "Softmax: rentang (-inf, inf), dipakai untuk menggantikan bias di setiap hidden layer"
          ],
          "answer": 2,
          "explain": "ReLU = max(0, z) memetakan nilai ke [0, inf) dengan turunan konstan 1 untuk z > 0 sehingga efisien dan mengurangi vanishing gradient di hidden layer. Softmax menormalisasi logit menjadi distribusi probabilitas di (0, 1) dengan jumlah total 1 untuk klasifikasi multi-kelas.",
          "optionExplain": [
            "Salah. Rentang Sigmoid adalah (0, 1), bukan (-1, 1) (itu Tanh), dan Sigmoid justru rentan vanishing gradient.",
            "Salah. Rentang Tanh adalah (-1, 1), bukan [0, inf), dan Tanh tidak menghasilkan distribusi probabilitas multi-kelas.",
            "Benar. Karakteristik, rentang, dan penempatan ReLU serta Softmax keduanya tepat.",
            "Salah. Softmax menghasilkan probabilitas di (0, 1) yang totalnya 1 dan digunakan di output layer, bukan pengganti bias."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "12B",
          "points": 4,
          "q": "Diketahui turunan fungsi aktivasi Sigmoid adalah sigma'(z) = y(1 - y) dengan y = sigma(z). Berapakah nilai maksimum turunan Sigmoid, dan mengapa hal ini memicu masalah Vanishing Gradient pada jaringan yang sangat dalam?",
          "options": [
            "Maksimum 0.25 (saat z = 0, y = 0.5); perkalian berulang bilangan <= 0.25 melalui Chain Rule membuat gradien mengecil mendekati 0 di layer awal",
            "Maksimum 1.0 (saat z = 0); perkalian berulang nilai 1.0 membuat gradien meledak tak terhingga",
            "Maksimum 0.5 (saat z = 1); gradien menjadi negatif sehingga bobot tidak pernah diperbarui",
            "Maksimum 2.0 (saat z sangat besar); membuat aktivasi selalu bernilai 0"
          ],
          "answer": 0,
          "explain": "Nilai y(1 - y) mencapai puncaknya pada y = 0.5 sebesar 0.5 * 0.5 = 0.25, dan mendekati 0 saat |z| besar (saturasi). Pada jaringan dalam, Backpropagation mengalikan turunan-turunan ini di setiap layer lewat Chain Rule, sehingga gradien menyusut secara eksponensial (vanishing gradient).",
          "optionExplain": [
            "Benar. Karena turunan Sigmoid paling besar hanya 0.25 (dan jauh lebih kecil di area saturasi), perkalian berantai lintas banyak layer membuat gradien hampir nol.",
            "Salah. Turunan maksimum 1.0 dimiliki oleh Tanh (saat z = 0) dan ReLU (saat z > 0), bukan Sigmoid.",
            "Salah. Saat y = 0.5, y(1 - y) = 0.25, bukan 0.5, dan turunan Sigmoid selalu positif (tidak pernah negatif).",
            "Salah. Saat |z| sangat besar, turunan Sigmoid justru mendekati 0, bukan 2.0."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "12B",
          "points": 4,
          "q": "Dalam melatih Artificial Neural Network, manakah perbedaan penggunaan fungsi loss Mean Squared Error (MSE) dan Cross-Entropy Loss yang paling tepat?",
          "options": [
            "MSE umum digunakan untuk masalah regresi (prediksi nilai kontinu), sedangkan Cross-Entropy umum digunakan untuk klasifikasi (mengukur selisih distribusi probabilitas prediksi terhadap label kelas)",
            "MSE hanya boleh digunakan pada klasifikasi biner, sedangkan Cross-Entropy khusus untuk regresi linear",
            "Cross-Entropy tidak memerlukan label target y_true karena bersifat unsupervised",
            "MSE tidak dapat diturunkan sehingga tidak bisa dipakai dalam Backpropagation"
          ],
          "answer": 0,
          "explain": "MSE mengukur rata-rata kuadrat selisih angka kontinu (y - t)^2 sehingga standar untuk regresi (meski kadang dipakai di contoh sederhana Backprop). Cross-Entropy mengukur divergensi distribusi probabilitas prediksi (dari Sigmoid/Softmax) terhadap kelas target sehingga sangat efektif untuk klasifikasi.",
          "optionExplain": [
            "Benar. MSE cocok untuk target kontinu (regresi), sedangkan Cross-Entropy memberikan gradien yang lebih baik dan tajam untuk output probabilitas klasifikasi.",
            "Salah. Keduanya tertukar; Cross-Entropy untuk klasifikasi dan MSE untuk regresi.",
            "Salah. Cross-Entropy adalah fungsi loss untuk Supervised Learning yang secara eksplisit membandingkan prediksi dengan label target.",
            "Salah. MSE (khususnya half-MSE 1/2(y-t)^2) sangat mudah diturunkan terhadap y, menghasilkan (y - t)."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "12B",
          "points": 4,
          "q": "Pada Backpropagation untuk output neuron beraktivasi Sigmoid dengan fungsi loss L = 1/2 * (y - t)^2, diketahui output prediksi y = 0.731, target t = 0.90, dan aktivasi neuron hidden sebelumnya a_h = 1.0. Bagaimana rumus gradien dL/dw_(h,o) menurut Chain Rule?",
          "options": [
            "dL/dw_(h,o) = (y - t) * y * (1 - y) * a_h",
            "dL/dw_(h,o) = (y + t) * a_h",
            "dL/dw_(h,o) = (y - t) / a_h",
            "dL/dw_(h,o) = y * (1 - y) + a_h"
          ],
          "answer": 0,
          "explain": "Berdasarkan Chain Rule: dL/dw_(h,o) = (dL/dy) * (dy/dz_out) * (dz_out/dw_(h,o)). Masing-masing faktornya adalah dL/dy = (y - t), turunan Sigmoid dy/dz_out = y(1 - y), dan dz_out/dw_(h,o) = a_h. Maka hasilnya adalah (y - t) * y(1 - y) * a_h.",
          "optionExplain": [
            "Benar. Ini hasil langsung penerapan Chain Rule tiga faktor pada output layer dengan loss half-MSE dan aktivasi Sigmoid.",
            "Salah. Turunan 1/2(y - t)^2 adalah (y - t), bukan (y + t), dan turunan fungsi aktivasi Sigmoid tidak boleh dilewatkan.",
            "Salah. Dalam Chain Rule, turunan parsial dikalikan (bukan dibagi), dan faktor turunan Sigmoid y(1 - y) hilang.",
            "Salah. Chain Rule menggunakan operasi perkalian, bukan penjumlahan, serta wajib melibatkan selisih error (y - t)."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "12B",
          "points": 4,
          "q": "Apa dampak yang paling mungkin terjadi saat melatih Neural Network dengan Gradient Descent jika nilai learning rate (eta) ditetapkan TERLALU BESAR?",
          "options": [
            "Proses pelatihan selalu mencapai global minimum lebih cepat dengan loss nol",
            "Langkah pembaruan bobot melompati titik minimum (overshooting) sehingga nilai loss berosilasi hebat atau malah divergen (membesar)",
            "Bobot jaringan tidak pernah berubah sama sekali sejak iterasi pertama",
            "Jumlah hidden layer pada arsitektur otomatis berkurang"
          ],
          "answer": 1,
          "explain": "Learning rate (eta) menentukan besar langkah pembaruan bobot w_baru = w_lama - eta * (dL/dw). Jika eta terlalu besar, pembaruan melampaui lembah minimum (overshooting) sehingga loss naik-turun liar atau divergen. Sebaliknya, jika terlalu kecil, konvergensi sangat lambat.",
          "optionExplain": [
            "Salah. Learning rate terlalu besar justru merusak konvergensi dan tidak menjamin tercapainya minimum.",
            "Benar. Overshooting membuat bobot memantul melewati titik minimum sehingga pelatihan tidak stabil atau divergen.",
            "Salah. Bobot tidak berubah terjadi jika learning rate = 0 atau gradien = 0, bukan jika learning rate terlalu besar.",
            "Salah. Learning rate adalah hyperparameter optimasi dan tidak mengubah jumlah layer arsitektur."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Manakah perbandingan yang paling akurat antara Neural Network tradisional (shallow NN / ML klasik) dan Deep Learning?",
          "options": [
            "Shallow NN memiliki ratusan hidden layer, sedangkan Deep Learning hanya memakai 1 hidden layer agar cepat",
            "Shallow NN umumnya membutuhkan ekstraksi fitur manual oleh manusia dan cocok untuk data kecil-menengah, sedangkan Deep Learning memiliki banyak hidden layer untuk automatic hierarchical feature extraction namun butuh data besar dan komputasi GPU",
            "Deep Learning selalu lebih mudah diinterpretasi (white-box) dibandingkan Decision Tree atau shallow NN",
            "Deep Learning tidak menggunakan algoritma Backpropagation maupun Gradient Descent"
          ],
          "answer": 1,
          "explain": "Deep Learning adalah subset dari Neural Network dengan banyak hidden layer yang mampu mempelajari representasi fitur secara otomatis dan hierarkis (end-to-end) dari data mentah (citra, teks, suara). Konsekuensinya, DL membutuhkan dataset besar, komputasi GPU/TPU, dan cenderung bersifat black-box.",
          "optionExplain": [
            "Salah. Deskripsi kedalaman layer antara shallow NN dan Deep Learning terbalik.",
            "Benar. Mencakup keempat pembeda utama: kedalaman layer, automatic feature learning, kebutuhan data besar, dan kebutuhan komputasi GPU.",
            "Salah. Deep Learning cenderung bersifat black-box (sulit diinterpretasi secara eksplisit), berbeda dengan Decision Tree yang menghasilkan aturan IF-THEN.",
            "Salah. Sebagian besar arsitektur Deep Learning (MLP dalam, CNN, RNN, Transformer) tetap dilatih menggunakan Backpropagation dan varian Gradient Descent (SGD/Adam)."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Pada Convolutional Neural Network (CNN), manakah pernyataan yang tepat mengenai peran lapisan Convolution, Padding, Stride, dan Pooling?",
          "options": [
            "Convolution melakukan downsampling acak, sedangkan Pooling menambahkan jumlah kanal warna gambar",
            "Convolution mengekstrak fitur spasial lokal menggunakan filter/kernel (parameter sharing); Padding menjaga dimensi spasial tepi; Stride mengatur langkah pergeseran filter; dan Pooling melakukan downsampling untuk mengurangi dimensi serta memberi invariansi translasi",
            "Pooling memperbesar resolusi spasial citra agar jumlah parameter Fully Connected meningkat",
            "Padding dan Stride hanya dipakai pada lapisan Fully Connected, bukan lapisan Convolution"
          ],
          "answer": 1,
          "explain": "Pada CNN, lapisan Convolution menggeser kernel dengan langkah sebesar Stride (dan opsional Padding di tepi agar ukuran/informasi tepi terjaga) untuk menghasilkan feature map. Lapisan Pooling (seperti Max Pooling) mereduksi ukuran spasial feature map guna menekan jumlah parameter dan meningkatkan ketahanan terhadap pergeseran kecil.",
          "optionExplain": [
            "Salah. Downsampling dilakukan oleh Pooling (bukan Convolution), dan Pooling tidak menambah jumlah kanal.",
            "Benar. Keempat peran komponen utama CNN dijelaskan secara tepat dan saling melengkapi.",
            "Salah. Pooling justru memperkecil (downsampling) resolusi spasial agar komputasi lebih ringan dan mencegah overfitting.",
            "Salah. Padding dan Stride adalah hyperparameter khas lapisan Convolution dan Pooling, bukan Fully Connected."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Mengapa arsitektur LSTM (Long Short-Term Memory) diperkenalkan untuk mengatasi kelemahan RNN standar pada data sekuensial panjang?",
          "options": [
            "Karena RNN standar tidak dapat menerima input teks maupun time-series",
            "Karena RNN standar rentan mengalami Vanishing Gradient pada sekuens panjang, sedangkan LSTM menggunakan cell state dan 3 gerbang (Forget, Input, Output) untuk menjaga aliran informasi dan gradien jangka panjang",
            "Karena LSTM menghapus seluruh koneksi berulang (recurrent) dan menggantinya dengan konvolusi 2D",
            "Karena LSTM tidak memiliki bobot yang perlu dilatih dengan Backpropagation"
          ],
          "answer": 1,
          "explain": "Pada sekuens panjang, Backpropagation Through Time (BPTT) di RNN standar membuat gradien mengecil (vanishing gradient) sehingga model lupa konteks jauh. LSTM memecahkannya melalui jalur memori cell state yang dikontrol oleh 3 gerbang: Forget Gate, Input Gate, dan Output Gate.",
          "optionExplain": [
            "Salah. RNN standar memang dirancang untuk data sekuensial seperti teks dan time-series, hanya saja lemah pada ketergantungan jangka panjang.",
            "Benar. Cell state bersama Forget, Input, dan Output Gate memungkinkan LSTM mengingat informasi penting lintas banyak langkah waktu.",
            "Salah. LSTM tetap merupakan arsitektur rekuren; yang mengganti rekurensi dengan mekanisme paralel adalah Transformer (Self-Attention).",
            "Salah. Seluruh parameter gerbang LSTM tetap dilatih menggunakan Backpropagation Through Time."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Apa fungsi utama dari teknik Dropout dan Batch Normalization dalam pelatihan Deep Neural Network?",
          "options": [
            "Dropout menonaktifkan sebagian neuron secara acak saat training untuk mencegah overfitting (co-adaptation), sedangkan Batch Normalization menormalkan distribusi aktivasi per mini-batch untuk menstabilkan dan mempercepat konvergensi pelatihan",
            "Dropout memperbanyak jumlah neuron di setiap epoch, sedangkan Batch Normalization menghapus data latih yang bernilai negatif",
            "Dropout hanya digunakan pada data uji (testing), sedangkan Batch Normalization menggantikan fungsi loss",
            "Keduanya berfungsi untuk mengubah model Supervised menjadi Unsupervised"
          ],
          "answer": 0,
          "explain": "Dropout memaksa jaringan tidak bergantung secara berlebihan pada kombinasi neuron tertentu dengan mematikan neuron secara acak selama training (regularisasi). Batch Normalization menstandardisasi aktivasi (mean ~ 0, varians ~ 1) di tiap mini-batch lalu menerapkan skala/geser yang dapat dipelajari, sehingga mengurangi pergeseran distribusi internal dan mempercepat training.",
          "optionExplain": [
            "Benar. Dropout bertindak sebagai regularizer pencegah overfitting, sementara Batch Normalization menstabilkan distribusi aktivasi antar-layer.",
            "Salah. Dropout mematikan (bukan menambah) neuron saat training, dan Batch Normalization tidak menghapus data negatif.",
            "Salah. Dropout justru dimatikan saat testing (seluruh neuron aktif), dan Batch Normalization adalah layer normalisasi, bukan fungsi loss.",
            "Salah. Keduanya adalah teknik pelatihan/regularisasi yang tidak mengubah paradigma Supervised menjadi Unsupervised."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Manakah pernyataan yang paling tepat membedakan regularisasi L1 (Lasso) dan L2 (Ridge / Weight Decay) pada Neural Network?",
          "options": [
            "L1 menambahkan penalti kuadrat bobot (sum w^2) sehingga semua bobot menjadi besar; L2 menambahkan penalti absolut (sum |w|)",
            "L1 menambahkan penalti nilai absolut bobot (lambda * sum |w|) yang cenderung mendorong banyak bobot menjadi tepat 0 (sparsity / seleksi fitur), sedangkan L2 menambahkan penalti kuadrat bobot (lambda * sum w^2) yang memperkecil bobot secara merata mendekati 0 tanpa memaksanya tepat 0",
            "L1 hanya bisa dipakai untuk CNN, sedangkan L2 hanya bisa dipakai untuk Decision Tree",
            "Regularisasi L1 dan L2 sama-sama bertujuan memperbesar nilai bobot agar model lebih cepat menghafal data latih"
          ],
          "answer": 1,
          "explain": "Regularisasi menambahkan suku penalti kompleksitas bobot ke dalam fungsi loss agar model tidak overfitting. Penalti L1 (norma absolut) menghasilkan solusi sparse (banyak bobot tepat 0), sedangkan penalti L2 (norma kuadrat / weight decay) menyusutkan bobot besar secara halus dan merata.",
          "optionExplain": [
            "Salah. Rumus penalti L1 dan L2 tertukar, dan regularisasi bertujuan memperkecil bobot, bukan membesarkannya.",
            "Benar. L1 (sum |w|) mendorong sparsity (bobot tepat nol), sedangkan L2 (sum w^2) menjaga bobot tetap kecil secara merata.",
            "Salah. Baik L1 maupun L2 dapat diterapkan pada berbagai arsitektur Neural Network (MLP, CNN, RNN) maupun model linear.",
            "Salah. Justru kebalikannya: regularisasi menghukum bobot yang terlalu besar agar model tidak menghafal noise data latih."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Manakah pasangan arsitektur Deep Learning dan kategori/mekanismenya yang SALAH?",
          "options": [
            "Autoencoder (AE): Unsupervised/Generative, terdiri dari Encoder -> Latent Space -> Decoder untuk kompresi atau denoising",
            "GAN (Generative Adversarial Network): Generative, mempertandingkan Generator (pembuat data sintetis) melawan Discriminator (pembeda asli vs palsu)",
            "Transformer: menggunakan mekanisme Self-Attention sehingga mampu memproses sekuens secara paralel dan menangkap konteks jarak jauh",
            "CNN (Convolutional Neural Network): model Generative tanpa label yang selalu melatih dua jaringan saling bersaing"
          ],
          "answer": 3,
          "explain": "CNN pada dasarnya adalah model Discriminative/Supervised untuk data grid/citra (ekstraksi fitur spasial lewat konvolusi dan pooling). Yang merupakan model Generative dengan dua jaringan saling bersaing adalah GAN, bukan CNN.",
          "optionExplain": [
            "Salah (pernyataan ini benar). Autoencoder memampatkan input ke latent space lewat Encoder lalu merekonstruksinya lewat Decoder.",
            "Salah (pernyataan ini benar). GAN terdiri atas Generator dan Discriminator yang dilatih secara adversarial.",
            "Salah (pernyataan ini benar). Self-Attention pada Transformer memungkinkan pemrosesan paralel dan menjadi fondasi LLM modern.",
            "Benar (inilah pernyataan yang salah). CNN adalah model Discriminative untuk data spasial, sedangkan dua jaringan bersaing adalah ciri GAN."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "12A",
          "points": 4,
          "q": "Pada klasifikasi biner dalam Decision Tree, nilai Entropy sebesar 0 menunjukkan bahwa ketidakpastian data berada pada tingkat tertinggi karena proporsi kedua kelas terbagi rata 50:50.",
          "answer": false,
          "explain": "Salah. Entropy sebesar 0 justru menandakan simpul yang 100% murni (semua data berada di satu kelas saja, ketidakpastian terendah). Proporsi seimbang 50:50 memiliki Entropy maksimum sebesar 1 bit.",
          "optionExplain": {
            "true": "Salah. Nilai Entropy 0 berarti tidak ada ketidakpastian sama sekali (murni), bukan ketidakpastian tertinggi.",
            "false": "Benar. Kondisi 50:50 pada klasifikasi biner menghasilkan Entropy = 1, sedangkan Entropy = 0 terjadi ketika semua sampel berasal dari kelas yang sama."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "12B",
          "points": 4,
          "q": "Single-Layer Perceptron tanpa hidden layer dapat menyelesaikan gerbang logika XOR dengan akurasi 100% asalkan nilai learning rate diatur cukup kecil dan jumlah epoch diperbanyak.",
          "answer": false,
          "explain": "Salah. Ketidakmampuan Single-Layer Perceptron menyelesaikan XOR disebabkan oleh sifat geometrisnya yang hanya membentuk satu batas keputusan linear, sedangkan XOR tidak linearly separable. Mengubah learning rate atau menambah epoch tidak dapat mengatasi keterbatasan arsitektur ini.",
          "optionExplain": {
            "true": "Salah. Berapa pun jumlah epoch atau sekecil apa pun learning rate-nya, satu garis lurus tidak pernah bisa memisahkan kelas XOR.",
            "false": "Benar. Untuk menyelesaikan XOR secara akurat, diperlukan minimal satu hidden layer dengan fungsi aktivasi non-linear (MLP)."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "12B",
          "points": 4,
          "q": "Pada Backpropagation dengan fungsi loss L = 1/2 * (y - t)^2 dan aturan pembaruan w_baru = w_lama - eta * (dL/dw), jika prediksi y lebih kecil dari target t dan input neuron a_h bernilai positif, maka bobot w akan dinaikkan agar prediksi berikutnya mendekati target.",
          "answer": true,
          "explain": "Benar. Jika y < t, maka (y - t) bernilai negatif. Karena turunan aktivasi Sigmoid y(1 - y) > 0 dan a_h > 0, gradien dL/dw bernilai negatif. Maka w_baru = w_lama - eta * (negatif) = w_lama + nilai positif, sehingga bobot naik.",
          "optionExplain": {
            "true": "Benar. Tanda minus pada aturan Gradient Descent bertemu dengan gradien negatif menghasilkan penambahan bobot, mendorong output y naik menuju target t.",
            "false": "Salah. Jika bobot diturunkan saat y < t dan a_h > 0, nilai z dan prediksi y justru makin kecil dan menjauhi target t."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "13",
          "points": 4,
          "q": "Teknik Dropout menonaktifkan neuron secara acak baik pada tahap pelatihan (training) maupun pada tahap pengujian (inference/testing) agar hasil prediksi model tetap acak.",
          "answer": false,
          "explain": "Salah. Dropout hanya menonaktifkan neuron secara acak selama tahap pelatihan (training). Pada tahap pengujian/inference, seluruh neuron diaktifkan (dengan penskalaan agar ekspektasi aktivasi konsisten) sehingga prediksi bersifat deterministik dan memanfaatkan kapasitas penuh jaringan.",
          "optionExplain": {
            "true": "Salah. Mematikan neuron secara acak saat inference akan membuat prediksi tidak stabil dan menurunkan akurasi.",
            "false": "Benar. Dropout aktif saat training untuk mencegah co-adaptation, dan dinonaktifkan saat inference/testing."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "13",
          "points": 4,
          "q": "Arsitektur GRU (Gated Recurrent Unit) memiliki jumlah gerbang yang lebih sedikit daripada LSTM, yaitu 2 gerbang (Reset Gate dan Update Gate) dibandingkan 3 gerbang pada LSTM (Forget, Input, dan Output Gate).",
          "answer": true,
          "explain": "Benar. GRU menyederhanakan arsitektur LSTM dengan menggabungkan cell state dan hidden state serta hanya memakai 2 gerbang (Reset Gate dan Update Gate), sehingga jumlah parameternya lebih sedikit dan pelatihannya cenderung lebih cepat.",
          "optionExplain": {
            "true": "Benar. LSTM memiliki 3 gerbang (Forget, Input, Output), sedangkan GRU memiliki 2 gerbang (Reset dan Update).",
            "false": "Salah. GRU memang dirancang sebagai varian yang lebih ringkas daripada LSTM dengan 2 gerbang saja."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "12A",
          "points": 4,
          "q": "Sebuah simpul Decision Tree berisi 10 data klasifikasi biner yang terdiri dari 8 data kelas Positif dan 2 data kelas Negatif. Hitunglah nilai Gini Impurity = 1 - (p1^2 + p2^2) pada simpul tersebut dalam desimal 2 angka di belakang koma.",
          "accepted": [
            "0.32",
            "0,32",
            ".32",
            "0.320",
            "0,320"
          ],
          "displayAnswer": "0.32",
          "explain": "Proporsi kelas adalah p1 = 8/10 = 0.8 dan p2 = 2/10 = 0.2. Maka Gini(S) = 1 - (0.8^2 + 0.2^2) = 1 - (0.64 + 0.04) = 1 - 0.68 = 0.32.",
          "wrongTraps": [
            "Menjawab 0.68 karena lupa mengurangkan hasil penjumlahan kuadrat proporsi (0.64 + 0.04) dari angka 1.",
            "Menjawab 0.72 karena menghitung Entropy (-0.8 log2 0.8 - 0.2 log2 0.2), padahal soal meminta Gini Impurity."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "12B",
          "points": 4,
          "q": "Dalam satu iterasi Backpropagation, diketahui bobot awal w_lama = 2.0, learning rate eta = 0.1, dan gradien dL/dw = -0.5. Menggunakan aturan pembaruan Gradient Descent w_baru = w_lama - eta * (dL/dw), berapakah nilai w_baru?",
          "accepted": [
            "2.05",
            "2,05",
            "2.050",
            "2,050"
          ],
          "displayAnswer": "2.05",
          "explain": "Substitusikan ke rumus Gradient Descent: w_baru = 2.0 - (0.1 * -0.5) = 2.0 - (-0.05) = 2.0 + 0.05 = 2.05.",
          "wrongTraps": [
            "Menjawab 1.95 karena salah tanda (mengurangkan 0.05 alih-alih menjumlahkan akibat minus bertemu minus).",
            "Menjawab 2.5 karena lupa mengalikan gradien (-0.5) dengan learning rate eta = 0.1."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "13",
          "points": 4,
          "q": "Sebuah citra input berukuran 32 x 32 dilewatkan ke lapisan Konvolusi 2D dengan filter berukuran F = 5 x 5, padding P = 0, dan stride S = 1. Menggunakan rumus Output = floor((W - F + 2P) / S) + 1, berapakah panjang sisi output feature map (tulis satu bilangan bulat saja)?",
          "accepted": [
            "28",
            "28x28",
            "28 x 28"
          ],
          "displayAnswer": "28",
          "explain": "Substitusikan W = 32, F = 5, P = 0, dan S = 1 ke rumus dimensi konvolusi: Output = floor((32 - 5 + 2 * 0) / 1) + 1 = 27 + 1 = 28 (sehingga feature map berukuran 28 x 28).",
          "wrongTraps": [
            "Menjawab 27 karena lupa menambahkan +1 pada akhir rumus dimensi output konvolusi.",
            "Menjawab 32 karena mengira padding = 0 mempertahankan ukuran citra (untuk mempertahankan ukuran 32 dengan F = 5 dan S = 1 diperlukan padding P = 2)."
          ]
        }
      ]
    }
  ],
  "drills": [
    {
      "id": "AI-D1",
      "level": "Dasar · Format Soal 2A UTS (B/S + Alasan Singkat)",
      "prompt": "Tentukan apakah masing-masing dari 5 pernyataan berikut BENAR (B) atau SALAH (S), lalu tuliskan alasan singkat yang presisi (maksimal 2 kalimat per pernyataan):\n\n1. Dalam First-Order Logic (FOL), kalimat \"Semua mahasiswa ilmu komputer cerdas\" tepat diterjemahkan sebagai: forall x (MahasiswaIK(x) ^ Cerdas(x)).\n2. Dalam pembuktian Resolution Refutation pada (KB ^ ~alpha), apabila proses resolusi berakhir dengan menghasilkan klausa kosong (empty clause / []), maka pernyataan alpha terbukti BENAR.\n3. Pada Naive Bayes tanpa smoothing, apabila satu fitur memiliki frekuensi kemunculan 0 pada kelas tertentu, fitur tersebut diabaikan secara otomatis oleh rumus sehingga skor kelas tidak terpengaruh.\n4. Pada Bayesian Network dengan struktur Converging (A -> B <- C), jika node B dan seluruh keturunannya tidak diamati, maka A dan C saling bebas secara marginal (independent).\n5. Nilai sensitivitas P(Test+ | Penyakit) yang tinggi (misal 98%) otomatis menjamin bahwa peluang seseorang benar-benar sakit saat tesnya positif P(Penyakit | Test+) juga selalu di atas 90%.",
      "answer": "1. SALAH (S)\n   Alasan: Kuantor universal (forall x) harus berpasangan dengan implikasi (=>), bukan konjungsi (^). Bentuk yang benar adalah forall x (MahasiswaIK(x) => Cerdas(x)); memakai (^) berarti mengklaim seluruh objek di semesta adalah mahasiswa IK dan cerdas.\n\n2. BENAR (B)\n   Alasan: Klausa kosong ([]) menandakan bahwa (KB ^ ~alpha) bersifat kontradiksi (unsatisfiable). Karena mengasumsikan negasi goal (~alpha) menimbulkan kontradiksi dengan KB, maka alpha terbukti benar secara logis (KB |= alpha).\n\n3. SALAH (S)\n   Alasan: Karena Naive Bayes mengalikan seluruh likelihood P(x_i | C), satu saja faktor bernilai 0 akan membuat seluruh skor perkalian kelas tersebut menjadi 0 (Zero-Frequency Problem). Masalah ini diatasi dengan Laplace Smoothing.\n\n4. BENAR (B)\n   Alasan: Pada struktur Converging (collider / V-structure), jalur antara dua penyebab A dan C terblokir selama akibat bersama B dan seluruh keturunannya tidak diamati. Jalur baru terbuka (A dan C menjadi dependen) apabila B atau keturunannya diamati.\n\n5. SALAH (S)\n   Alasan: P(Penyakit | Test+) sangat dipengaruhi oleh prevalensi/prior P(Penyakit) dan jumlah False Positive. Jika penyakit sangat langka (prior kecil), jumlah absolut False Positive dari populasi sehat dapat jauh melampaui True Positive sehingga P(Penyakit | Test+) menjadi rendah (base-rate fallacy).",
      "rubric": "Skor penuh (100%): Benar menentukan B/S pada kelima nomor (5 x 10 poin) dan memberikan alasan konseptual yang tepat tanpa terbalik arah/definisi (5 x 10 poin)."
    },
    {
      "id": "AI-D2",
      "level": "Dasar · Format Soal 2A UTS (B/S + Alasan Singkat)",
      "prompt": "Tentukan apakah masing-masing dari 5 pernyataan berikut BENAR (B) atau SALAH (S), lalu tuliskan alasan singkat yang presisi (maksimal 2 kalimat per pernyataan):\n\n1. Pada klasifikasi biner dalam Decision Tree, nilai Entropy sebesar 0 menunjukkan ketidakpastian tertinggi karena distribusi data terbagi rata 50:50.\n2. Algoritma ID3 memiliki bias memilih atribut yang memiliki sangat banyak nilai unik (seperti Nomor ID atau Tanggal), dan kelemahan ini diperbaiki oleh algoritma C4.5 menggunakan Gain Ratio.\n3. Single-Layer Perceptron tanpa hidden layer dapat menyelesaikan fungsi logika XOR secara akurat asalkan learning rate diperkecil dan jumlah epoch ditambah.\n4. Pada arsitektur CNN, lapisan MaxPooling 2x2 dengan stride 2 memiliki 4 parameter bobot yang diperbarui melalui backpropagation pada setiap iterasi pelatihan.\n5. Teknik Dropout menonaktifkan sebagian neuron secara acak hanya pada tahap pelatihan (training) untuk mencegah overfitting, sedangkan pada tahap pengujian (inference) seluruh neuron diaktifkan.",
      "answer": "1. SALAH (S)\n   Alasan: Entropy = 0 menandakan simpul 100% murni (seluruh data berasal dari satu kelas, ketidakpastian terendah). Proporsi seimbang 50:50 pada klasifikasi biner justru menghasilkan Entropy maksimum sebesar 1 bit.\n\n2. BENAR (B)\n   Alasan: Atribut dengan banyak nilai unik memecah data menjadi banyak partisi sangat kecil yang langsung murni sehingga Information Gain-nya maksimal tetapi tidak mampu menggeneralisasi. C4.5 menormalisasi Gain dengan SplitInfo (Gain Ratio = Gain / SplitInfo) untuk menghukum pemecahan berlebihan tersebut.\n\n3. SALAH (S)\n   Alasan: Single-Layer Perceptron hanya membentuk satu batas keputusan linear, sedangkan pola XOR tidak linearly separable. Menambah epoch atau mengubah learning rate tidak mengubah keterbatasan arsitektur ini; diperlukan minimal satu hidden layer non-linear (MLP).\n\n4. SALAH (S)\n   Alasan: Lapisan Pooling (MaxPooling maupun AveragePooling) merupakan operasi downsampling statis yang tidak memiliki parameter bobot maupun bias yang dipelajari (jumlah parameter = 0).\n\n5. BENAR (B)\n   Alasan: Dropout aktif saat training untuk mencegah ketergantungan berlebih antar-neuron (co-adaptation). Saat inference/testing, seluruh neuron dipakai (dengan penskalaan aktivasi yang konsisten) agar prediksi bersifat deterministik dan stabil.",
      "rubric": "Skor penuh (100%): 10 poin per identifikasi B/S yang tepat + 10 poin per penjelasan yang langsung menyentuh akar konsep (Entropy, Gain Ratio, linear separability, parameter Pooling, mekanisme Dropout)."
    },
    {
      "id": "AI-D3",
      "level": "Menengah · Translasi FOL <-> Bahasa Alami (Pola Soal 3 KPR)",
      "prompt": "Diberikan kosakata predikat First-Order Logic (FOL) berikut pada domain kampus:\n- Mhs(x)        : x adalah mahasiswa\n- MK(y)         : y adalah mata kuliah\n- Ambil(x, y)   : x mengambil mata kuliah y\n- Lulus(x, y)   : x lulus mata kuliah y\n- Suka(x, y)    : x menyukai y\n- Konstanta     : AI (mata kuliah Kecerdasan Buatan), Budi (seorang mahasiswa)\n\nKerjakan 4 soal translasi berikut:\na. (Bahasa Alami -> FOL) \"Setiap mahasiswa yang mengambil mata kuliah AI pasti lulus mata kuliah AI.\"\nb. (Bahasa Alami -> FOL) \"Ada mahasiswa yang mengambil suatu mata kuliah tetapi tidak menyukainya.\"\nc. (Bahasa Alami -> FOL) \"Tidak ada mahasiswa yang menyukai semua mata kuliah.\"\nd. (FOL -> Bahasa Alami) Jelaskan perbedaan makna yang tepat antara dua kalimat berikut:\n   (i)  forall x (Mhs(x) => exists y (MK(y) ^ Suka(x, y)))\n   (ii) exists y (MK(y) ^ forall x (Mhs(x) => Suka(x, y)))",
      "answer": "a. forall x ((Mhs(x) ^ Ambil(x, AI)) => Lulus(x, AI))\n   Catatan: Kuantor universal (forall x) dipasangkan dengan implikasi (=>) agar predikat Lulus(x, AI) hanya dikenakan pada objek yang merupakan mahasiswa sekaligus mengambil AI.\n\nb. exists x exists y (Mhs(x) ^ MK(y) ^ Ambil(x, y) ^ ~Suka(x, y))\n   Catatan: Kuantor eksistensial (exists) dipasangkan dengan konjungsi (^) untuk menyatakan keberadaan pasangan objek (x, y) yang memenuhi semua syarat sekaligus.\n\nc. ~exists x (Mhs(x) ^ forall y (MK(y) => Suka(x, y)))\n   Bentuk ekuivalen (setelah mendorong negasi ke dalam via De Morgan):\n   forall x (Mhs(x) => exists y (MK(y) ^ ~Suka(x, y)))\n   (Setiap mahasiswa memiliki minimal satu mata kuliah yang tidak ia sukai.)\n\nd. Perbedaan makna urutan kuantor (nested quantifiers):\n   - (i)  \"Setiap mahasiswa menyukai minimal satu mata kuliah (mata kuliah yang disukai boleh berbeda-beda untuk setiap mahasiswa).\"\n   - (ii) \"Ada satu mata kuliah tertentu yang disukai oleh semua mahasiswa (satu mata kuliah yang sama untuk seluruh mahasiswa).\"",
      "rubric": "Masing-masing sub-soal bernilai 25 poin. Potong poin jika memasangkan forall dengan konjungsi (^), memasangkan exists dengan implikasi (=>), atau salah menafsirkan cakupan (scope) kuantor pada bagian d."
    },
    {
      "id": "AI-D4",
      "level": "Menengah · CNF, Skolemisasi & Resolution Refutation",
      "prompt": "Diberikan Knowledge Base (KB) dalam First-Order Logic berikut:\n1. Setiap mahasiswa yang rajin belajar memiliki minimal satu buku referensi:\n   forall x ((Mhs(x) ^ Rajin(x)) => exists y (Buku(y) ^ Punya(x, y)))\n2. Setiap orang yang memiliki buku referensi adalah mahasiswa berprestasi:\n   forall x forall y ((Buku(y) ^ Punya(x, y)) => Berprestasi(x))\n3. Dina adalah mahasiswa yang rajin belajar:\n   Mhs(Dina) ^ Rajin(Dina)\n\nTugas:\na. Konversikan seluruh kalimat pada KB ke bentuk Conjunctive Normal Form (CNF) secara bertahap (tunjukkan proses penghilangan implikasi, De Morgan, Skolemisasi, dan penghapusan kuantor universal).\nb. Buktikan goal \"Berprestasi(Dina)\" menggunakan metode Resolution Refutation hingga diperoleh klausa kosong ([]), lengkap dengan substitusi unifikasi (MGU) di setiap langkah.",
      "answer": "BAGIAN A — KONVERSI KE CNF\n\nKalimat 1: forall x ((Mhs(x) ^ Rajin(x)) => exists y (Buku(y) ^ Punya(x, y)))\n1. Hilangkan implikasi:\n   forall x (~(Mhs(x) ^ Rajin(x)) v exists y (Buku(y) ^ Punya(x, y)))\n2. Dorong negasi (De Morgan):\n   forall x (~Mhs(x) v ~Rajin(x) v exists y (Buku(y) ^ Punya(x, y)))\n3. Skolemisasi:\n   Karena exists y berada di dalam cakupan forall x, ganti y dengan fungsi Skolem F(x) (bukan konstanta):\n   forall x (~Mhs(x) v ~Rajin(x) v (Buku(F(x)) ^ Punya(x, F(x))))\n4. Hapus kuantor universal (forall x) dan distribusikan (v) terhadap (^):\n   [K1] ~Mhs(x) v ~Rajin(x) v Buku(F(x))\n   [K2] ~Mhs(x) v ~Rajin(x) v Punya(x, F(x))\n\nKalimat 2: forall x forall y ((Buku(y) ^ Punya(x, y)) => Berprestasi(x))\n1. Hilangkan implikasi & De Morgan:\n   forall x forall y (~Buku(y) v ~Punya(x, y) v Berprestasi(x))\n2. Hapus kuantor universal (standardisasi variabel u, v agar tidak bentrok):\n   [K3] ~Buku(v) v ~Punya(u, v) v Berprestasi(u)\n\nKalimat 3: Mhs(Dina) ^ Rajin(Dina)\n   [K4] Mhs(Dina)\n   [K5] Rajin(Dina)\n\n------------------------------------------------------------\nBAGIAN B — BUKTI RESOLUTION REFUTATION\n\nTambahkan NEGASI GOAL ke dalam himpunan klausa:\n   [K6] ~Berprestasi(Dina)\n\nLangkah Resolusi:\n1. Resolusi [K3] dan [K6] dengan MGU {u / Dina}:\n   [K3] ~Buku(v) v ~Punya(u, v) v Berprestasi(u)\n   [K6] ~Berprestasi(Dina)\n   => [K7] ~Buku(v) v ~Punya(Dina, v)\n\n2. Resolusi [K1] dan [K4] dengan MGU {x / Dina}:\n   [K1] ~Mhs(x) v ~Rajin(x) v Buku(F(x))\n   [K4] Mhs(Dina)\n   => [K8] ~Rajin(Dina) v Buku(F(Dina))\n\n3. Resolusi [K8] dan [K5]:\n   [K8] ~Rajin(Dina) v Buku(F(Dina))\n   [K5] Rajin(Dina)\n   => [K9] Buku(F(Dina))\n\n4. Resolusi [K2] dan [K4] dengan MGU {x / Dina}, lalu dengan [K5]:\n   [K2] + [K4] => [K10] ~Rajin(Dina) v Punya(Dina, F(Dina))\n   [K10] + [K5] => [K11] Punya(Dina, F(Dina))\n\n5. Resolusi [K7] dan [K9] dengan MGU {v / F(Dina)}:\n   [K7] ~Buku(v) v ~Punya(Dina, v)\n   [K9] Buku(F(Dina))\n   => [K12] ~Punya(Dina, F(Dina))\n\n6. Resolusi [K12] dan [K11]:\n   [K12] ~Punya(Dina, F(Dina))\n   [K11] Punya(Dina, F(Dina))\n   => [K13] [] (Empty Clause / Kontradiksi)\n\nKesimpulan: Karena KB ^ ~Berprestasi(Dina) menurunkan kontradiksi ([]), maka terbukti bahwa Berprestasi(Dina) bernilai BENAR.",
      "rubric": "Konversi CNF + Skolemisasi F(x) (50 poin; wajib fungsi Skolem F(x), bukan konstanta C). Negasi goal (10 poin). Langkah resolusi + MGU valid sampai [] (40 poin)."
    },
    {
      "id": "AI-D5",
      "level": "Menengah · Pembuktian Matematis Conditional Independence (Pola UAS Asli Soal 1)",
      "prompt": "Diketahui definisi: peubah acak X disebut bebas bersyarat (conditionally independent) terhadap peubah acak Y diberikan Z jika dan hanya jika:\n   P(X | Y, Z) = P(X | Z)\n\na. Buktikan secara matematis bahwa jika P(X, Y | Z) = P(X | Z) * P(Y | Z) dengan P(Z) > 0 dan P(Y | Z) > 0, maka X bebas bersyarat terhadap Y diberikan Z.\nb. Buktikan juga arah sebaliknya: jika P(X | Y, Z) = P(X | Z), maka P(X, Y | Z) = P(X | Z) * P(Y | Z).\nc. Jelaskan secara singkat mengapa bebas bersyarat terhadap Z (X _|_ Y | Z) TIDAK otomatis berarti X dan Y bebas secara marginal (P(X, Y) = P(X) * P(Y)).",
      "answer": "BAGIAN A — BUKTI P(X, Y | Z) = P(X | Z)P(Y | Z) => P(X | Y, Z) = P(X | Z)\n\nDiketahui: P(X, Y | Z) = P(X | Z) * P(Y | Z), dengan P(Z) > 0 dan P(Y | Z) > 0.\n\n1. Dari definisi peluang bersyarat:\n   P(X | Y, Z) = P(X, Y, Z) / P(Y, Z)\n\n2. Bagi pembilang dan penyebut dengan P(Z) (aturan rantai / chain rule):\n   P(X | Y, Z) = [ P(X, Y, Z) / P(Z) ] / [ P(Y, Z) / P(Z) ]\n               = P(X, Y | Z) / P(Y | Z)\n\n3. Substitusikan premis P(X, Y | Z) = P(X | Z) * P(Y | Z):\n   P(X | Y, Z) = [ P(X | Z) * P(Y | Z) ] / P(Y | Z)\n               = P(X | Z)\n\nTerbukti bahwa X bebas bersyarat terhadap Y diberikan Z.\n\n------------------------------------------------------------\nBAGIAN B — BUKTI ARAH SEBALIKNYA\n\nDiketahui: P(X | Y, Z) = P(X | Z).\n\n1. Dari aturan perkalian bersyarat (chain rule):\n   P(X, Y | Z) = P(X | Y, Z) * P(Y | Z)\n\n2. Substitusikan P(X | Y, Z) = P(X | Z):\n   P(X, Y | Z) = P(X | Z) * P(Y | Z)\n\nTerbukti.\n\n------------------------------------------------------------\nBAGIAN C — MENGAPA TIDAK OTOMATIS BEBAS MARGINAL\n\nPada struktur penyebab bersama (common cause / diverging: X <- Z -> Y), misalnya Z = Flu, X = Demam, dan Y = Batuk:\n- Jika status Flu (Z) sudah diketahui, Demam dan Batuk saling bebas bersyarat.\n- Namun jika Flu (Z) TIDAK diketahui, mengamati Demam (X) meningkatkan peluang seseorang terkena Flu, yang ikut meningkatkan peluang munculnya Batuk (Y). Akibatnya P(X, Y) != P(X) * P(Y).",
      "rubric": "Bagian A (45 poin): tidak boleh mengasumsikan P(X, Y) = P(X)P(Y) dan harus menuliskan langkah bagi P(Z) atau chain rule bersyarat. Bagian B (25 poin). Bagian C (30 poin): menjelaskan contoh common cause."
    },
    {
      "id": "AI-D6",
      "level": "Menengah · Tabel Kontingensi & Naive Bayes Laplace Smoothing",
      "prompt": "BAGIAN A — TABEL KONTINGENSI UJI MEDIS\nHasil uji cepat Demam Berdarah (DBD) pada 10.000 pasien tercatat sebagai berikut:\n- Sakit DBD & Test+ (TP) = 450    | Sakit DBD & Test- (FN) = 50    | Total Sakit = 500\n- Sehat & Test+ (FP)     = 475    | Sehat & Test- (TN)     = 9.025 | Total Sehat = 9.500\n- Total Test+            = 925    | Total Test-            = 9.075 | Total       = 10.000\n\nHitunglah:\n1. False Negative Rate (FNR) = P(Test- | Sakit)\n2. Sensitivity (TPR) = P(Test+ | Sakit)\n3. Specificity (TNR) = P(Test- | Sehat)\n4. Positive Predictive Value (PPV) = P(Sakit | Test+), dan verifikasi dengan Teorema Bayes.\n\nBAGIAN B — NAIVE BAYES + LAPLACE SMOOTHING\nTerdapat 10 email latih: 4 Spam dan 6 Ham. Diketahui dua fitur biner (K = 2 nilai unik: {Ada, Tidak}):\n- Kata \"hadiah\": muncul di 3 dari 4 Spam, dan 0 dari 6 Ham.\n- Kata \"rapat\" : muncul di 1 dari 4 Spam, dan 4 dari 6 Ham.\nKlasifikasikan email uji X = (hadiah = Ada, rapat = Ada) menggunakan Naive Bayes dengan Laplace Smoothing (alpha = 1), lalu hitung peluang posterior ternormalisasi P(Spam | X) dan P(Ham | X).",
      "answer": "BAGIAN A — PERHITUNGAN TABEL KONTINGENSI\n\nPeluang dasar:\n- P(Sakit) = 500 / 10.000 = 0.05\n- P(Sehat) = 9.500 / 10.000 = 0.95\n- P(Test+) = 925 / 10.000 = 0.0925\n\n1. False Negative Rate (FNR):\n   P(Test- | Sakit) = FN / (TP + FN) = 50 / 500 = 0.10 (10%)\n\n2. Sensitivity (True Positive Rate):\n   P(Test+ | Sakit) = TP / (TP + FN) = 450 / 500 = 0.90 (90%)\n\n3. Specificity (True Negative Rate):\n   P(Test- | Sehat) = TN / (FP + TN) = 9.025 / 9.500 = 0.95 (95%)\n\n4. Positive Predictive Value (PPV):\n   - Langsung dari tabel:\n     P(Sakit | Test+) = TP / (TP + FP) = 450 / 925 = 18/37 ≈ 0.4865 (48.65%)\n   - Verifikasi Teorema Bayes:\n     P(Sakit | Test+) = [ P(Test+ | Sakit) * P(Sakit) ] / P(Test+)\n                      = (0.90 * 0.05) / 0.0925 = 0.045 / 0.0925 ≈ 0.4865 (Cocok)\n\n------------------------------------------------------------\nBAGIAN B — NAIVE BAYES DENGAN LAPLACE SMOOTHING (alpha = 1, K = 2)\n\nCatatan: Tanpa smoothing, P(hadiah=Ada | Ham) = 0/6 = 0 sehingga skor Ham menjadi 0 (Zero-Frequency Problem).\nRumus Laplace: P(x_i | C) = (count(x_i, C) + 1) / (count(C) + K)\n\n1. Prior:\n   P(Spam) = 4/10 = 0.4\n   P(Ham)  = 6/10 = 0.6\n\n2. Kelas Spam (count = 4, K = 2 => penyebut = 4 + 2 = 6):\n   - P(hadiah=Ada | Spam) = (3 + 1) / 6 = 4/6 ≈ 0.6667\n   - P(rapat=Ada  | Spam) = (1 + 1) / 6 = 2/6 ≈ 0.3333\n   - Skor unnormalized Spam = 0.4 * (4/6) * (2/6) = 32/360 = 4/45 ≈ 0.0889\n\n3. Kelas Ham (count = 6, K = 2 => penyebut = 6 + 2 = 8):\n   - P(hadiah=Ada | Ham) = (0 + 1) / 8 = 1/8 = 0.1250\n   - P(rapat=Ada  | Ham) = (4 + 1) / 8 = 5/8 = 0.6250\n   - Skor unnormalized Ham = 0.6 * (1/8) * (5/8) = 30/640 = 3/64 = 0.0469\n\n4. Normalisasi Posterior:\n   Total evidence P(X) = 0.088889 + 0.046875 = 0.135764\n   - P(Spam | X) = 0.088889 / 0.135764 ≈ 0.6547 (65.47%)\n   - P(Ham  | X) = 0.046875 / 0.135764 ≈ 0.3453 (34.53%)\n\nKeputusan Klasifikasi: Email X diprediksi sebagai SPAM.",
      "rubric": "Bagian A (40 poin: 10 poin per metrik). Bagian B (60 poin: rumus Laplace dengan penyebut count(C) + K = 2 bernilai 30 poin, skor unnormalized 15 poin, normalisasi & keputusan 15 poin)."
    },
    {
      "id": "AI-D7",
      "level": "Menengah · 4 Jenis Inferensi Bayesian Network (Pola UAS Asli Soal 3)",
      "prompt": "Perhatikan struktur Bayesian Network Heart Disease berikut:\n- Exercise (E) -> Heart Disease (HD)\n- Diet (D)     -> Heart Disease (HD)\n- Diet (D)     -> Heartburn (Hb)\n- Heart Disease (HD) -> Blood Pressure (BP)\n- Heart Disease (HD) -> Chest Pain (CP)\n- Heartburn (Hb)     -> Chest Pain (CP)\n\na. Sebutkan dan jelaskan 4 jenis teknik inferensi pada Bayesian Network berdasarkan arah penalaran dari evidence ke query.\nb. Untuk masing-masing dari 4 jenis inferensi tersebut, tuliskan satu contoh notasi probabilitas P(Query | Evidence) yang tepat berdasarkan graf Heart Disease di atas.\nc. Tuliskan rumus faktorisasi Joint Probability P(E, D, HD, Hb, BP, CP) sesuai struktur DAG di atas.",
      "answer": "BAGIAN A & B — 4 JENIS INFERENSI BAYESIAN NETWORK + CONTOH\n\n1. Diagnostic Reasoning (Bottom-Up / Akibat -> Penyebab)\n   - Penjelasan: Menalar berlawanan arah panah, dari evidence pada node akibat (child/gejala) menuju query pada node penyebab (parent/penyakit).\n   - Contoh: Diketahui pasien mengalami Blood Pressure = High, dicari peluang Heart Disease = Yes.\n     Notasi: P(HD = Yes | BP = High)\n\n2. Causal / Predictive Reasoning (Top-Down / Penyebab -> Akibat)\n   - Penjelasan: Menalar searah panah, dari evidence pada node penyebab (parent) untuk memprediksi peluang query pada node akibat (child).\n   - Contoh: Diketahui pasien melakukan Diet = Healthy dan Exercise = Yes, dicari peluang Blood Pressure = High.\n     Notasi: P(BP = High | D = Healthy, E = Yes)\n\n3. Intercausal Reasoning (Explaining Away)\n   - Penjelasan: Terjadi pada struktur Converging/Collider (dua penyebab menuju satu akibat bersama). Ketika akibat diamati, kedua penyebab menjadi dependen: mengetahui satu penyebab sudah \"menjelaskan\" munculnya akibat sehingga peluang penyebab alternatifnya berubah (umumnya menurun).\n   - Contoh: Diketahui pasien menderita Heart Disease = Yes dan Diet = Unhealthy, dicari peluang ia tidak berolahraga Exercise = No.\n     Notasi: P(E = No | HD = Yes, D = Unhealthy)\n\n4. Mixed / Combined Reasoning\n   - Penjelasan: Menggabungkan penalaran dari arah penyebab (top-down) sekaligus dari arah akibat (bottom-up) secara bersamaan, umumnya untuk menanyakan node tengah.\n   - Contoh: Diketahui Diet = Unhealthy (penyebab di atas) dan Chest Pain = Yes (gejala di bawah), dicari peluang Heart Disease = Yes (node tengah).\n     Notasi: P(HD = Yes | D = Unhealthy, CP = Yes)\n\n------------------------------------------------------------\nBAGIAN C — FAKTORISASI JOINT PROBABILITY\n\nBerdasarkan aturan rantai Bayesian Network P(X_1..X_n) = Prod P(X_i | Parents(X_i)):\nP(E, D, HD, Hb, BP, CP) = P(E) * P(D) * P(HD | E, D) * P(Hb | D) * P(BP | HD) * P(CP | HD, Hb)",
      "rubric": "Empat jenis inferensi beserta arah penalaran & contoh notasi yang valid (4 x 20 poin = 80 poin). Faktorisasi Joint Probability 6 faktor dengan himpunan parent yang tepat (20 poin)."
    },
    {
      "id": "AI-D8",
      "level": "Lanjut · d-Separation (3 Pola) + Hitungan Marginalisasi CPT",
      "prompt": "Diberikan Bayesian Network dengan 5 variabel biner: Rain (R), Sprinkler (S), WetGrass (W), Flood (F), dan Slippery (L).\nStruktur DAG:\n- R -> F\n- R -> W\n- S -> W\n- W -> L\n\nCPT yang diketahui:\n- P(R=T) = 0.30, P(R=F) = 0.70\n- P(S=T) = 0.40, P(S=F) = 0.60\n- P(W=T | R=T, S=T) = 0.95 | P(W=T | R=T, S=F) = 0.80\n- P(W=T | R=F, S=T) = 0.70 | P(W=T | R=F, S=F) = 0.10\n- P(L=T | W=T) = 0.90      | P(L=T | W=F) = 0.05\n\nBAGIAN A — CEK D-SEPARATION (Nyatakan Bebas / Bergantung + Jenis Struktur)\n1. Apakah R dan L bebas bersyarat jika W diamati?\n2. Apakah F dan W bebas bersyarat jika R diamati?\n3. Apakah R dan S bebas jika tidak ada node lain yang diamati?\n4. Apakah R dan S tetap bebas jika L = T diamati (sementara W tidak diamati)?\n\nBAGIAN B — HITUNGAN MARGINALISASI CPT\n1. Hitung P(W=T | R=T).\n2. Gunakan hasil (1) untuk menghitung P(L=T | R=T).",
      "answer": "BAGIAN A — ANALISIS D-SEPARATION\n\n1. R dan L diberikan W: BEBAS BERSYARAT (Independent / Terblokir).\n   Alasan: Jalur R -> W -> L adalah struktur Linear (Serial). Ketika node tengah W diamati, aliran informasi terblokir.\n\n2. F dan W diberikan R: BEBAS BERSYARAT (Independent / Terblokir).\n   Alasan: Jalur F <- R -> W adalah struktur Diverging (Common Cause). Ketika penyebab bersama R diamati, jalur antara F dan W terblokir.\n\n3. R dan S tanpa evidence: BEBAS (Marginally Independent / Terblokir).\n   Alasan: Jalur R -> W <- S adalah struktur Converging (Collider). Karena node collider W dan keturunannya (L) tidak diamati, jalur terblokir.\n\n4. R dan S diberikan L = T: BERGANTUNG (Dependent / Terbuka).\n   Alasan: Meskipun W tidak diamati secara langsung, L adalah keturunan (descendant) dari collider W yang diamati. Menurut aturan d-separation, mengamati collider atau keturunannya membuka jalur R -> W <- S (efek explaining away berlaku).\n\n------------------------------------------------------------\nBAGIAN B — HITUNGAN MARGINALISASI CPT\n\n1. Hitung P(W=T | R=T):\n   Karena S tidak diamati dan R _|_ S secara marginal (P(S | R) = P(S)), lakukan sum out atas S in {T, F}:\n   P(W=T | R=T) = P(W=T | R=T, S=T) * P(S=T) + P(W=T | R=T, S=F) * P(S=F)\n                = (0.95 * 0.40) + (0.80 * 0.60)\n                = 0.38 + 0.48\n                = 0.86\n\n   Maka P(W=F | R=T) = 1 - 0.86 = 0.14.\n\n2. Hitung P(L=T | R=T):\n   Karena L hanya bergantung langsung pada W (L _|_ R | W), lakukan sum out atas W in {T, F}:\n   P(L=T | R=T) = P(L=T | W=T) * P(W=T | R=T) + P(L=T | W=F) * P(W=F | R=T)\n                = (0.90 * 0.86) + (0.05 * 0.14)\n                = 0.774 + 0.007\n                = 0.781",
      "rubric": "Bagian A (40 poin: 10 poin per soal d-separation beserta identifikasi struktur Linear/Diverging/Converging). Bagian B (60 poin: 30 poin untuk marginalisasi W dan 30 poin untuk marginalisasi L)."
    },
    {
      "id": "AI-D9",
      "level": "Lanjut · Decision Tree ID3 (Hitungan Manual Entropy & Information Gain)",
      "prompt": "Diberikan 8 data latih keputusan \"Main Tenis\" dengan 3 atribut (Cuaca, Kelembapan, Angin):\nNo | Cuaca | Kelembapan | Angin | Main Tenis\n1  | Cerah | Tinggi     | Lemah | Ya\n2  | Cerah | Tinggi     | Kuat  | Ya\n3  | Cerah | Normal     | Lemah | Ya\n4  | Cerah | Normal     | Kuat  | Ya\n5  | Hujan | Tinggi     | Lemah | Tidak\n6  | Hujan | Tinggi     | Kuat  | Tidak\n7  | Hujan | Normal     | Lemah | Ya\n8  | Hujan | Normal     | Kuat  | Ya\n\n(Bantuan log2: log2(0.75) = -0.4150, log2(0.25) = -2.0000, log2(0.50) = -1.0000)\n\nTugas:\na. Hitung Entropy(S) total dan Information Gain untuk ketiga atribut (Cuaca, Kelembapan, Angin) pada Level 1, lalu pilih Root Node.\nb. Lanjutkan pemecahan pada cabang yang belum murni (Level 2) hingga semua daun murni, lalu gambar pohon keputusan akhirnya.",
      "answer": "BAGIAN A — LEVEL 1 (PENENTUAN ROOT NODE)\n\nTotal data N = 8: 6 Ya, 2 Tidak.\n1. Entropy Total H(S):\n   H(S) = -(6/8) * log2(6/8) - (2/8) * log2(2/8)\n        = -(0.75)(-0.4150) - (0.25)(-2.0000)\n        = 0.3113 + 0.5000 = 0.8113\n\n2. Atribut Cuaca:\n   - Cerah (4 data: 4 Ya, 0 Tidak) => H(Cerah) = 0 (murni Ya)\n   - Hujan (4 data: 2 Ya, 2 Tidak) => H(Hujan) = -0.5(-1) - 0.5(-1) = 1.0000\n   - Gain(S, Cuaca) = 0.8113 - [ (4/8)(0) + (4/8)(1.0000) ]\n                    = 0.8113 - 0.5000 = 0.3113\n\n3. Atribut Kelembapan:\n   - Tinggi (4 data: 2 Ya, 2 Tidak) => H(Tinggi) = 1.0000\n   - Normal (4 data: 4 Ya, 0 Tidak) => H(Normal) = 0 (murni Ya)\n   - Gain(S, Kelembapan) = 0.8113 - [ (4/8)(1.0000) + (4/8)(0) ]\n                         = 0.8113 - 0.5000 = 0.3113\n\n4. Atribut Angin:\n   - Lemah (4 data: 3 Ya, 1 Tidak) => H(Lemah) = 0.8113\n   - Kuat  (4 data: 3 Ya, 1 Tidak) => H(Kuat)  = 0.8113\n   - Gain(S, Angin) = 0.8113 - [ (4/8)(0.8113) + (4/8)(0.8113) ] = 0.0000\n\nKeputusan Level 1:\nCuaca dan Kelembapan memiliki Gain tertinggi yang sama (0.3113). Pilih salah satu sebagai Root, misal Cuaca.\n- Cabang Cuaca = Cerah (4 Ya, 0 Tidak) -> langsung menjadi DAUN: Ya.\n- Cabang Cuaca = Hujan (2 Ya, 2 Tidak, H = 1.0000) -> lanjut ke Level 2.\n\n------------------------------------------------------------\nBAGIAN B — LEVEL 2 (CABANG CUACA = HUJAN, N = 4: No. 5, 6, 7, 8)\n\nH(S_Hujan) = 1.0000. Sisa atribut: Kelembapan dan Angin.\n1. Kelembapan pada S_Hujan:\n   - Tinggi (No. 5, 6: 0 Ya, 2 Tidak) => H = 0 (murni Tidak)\n   - Normal (No. 7, 8: 2 Ya, 0 Tidak) => H = 0 (murni Ya)\n   - Gain(S_Hujan, Kelembapan) = 1.0000 - [ (2/4)(0) + (2/4)(0) ] = 1.0000\n\n2. Angin pada S_Hujan:\n   - Lemah (No. 5, 7: 1 Ya, 1 Tidak) => H = 1.0000\n   - Kuat  (No. 6, 8: 1 Ya, 1 Tidak) => H = 1.0000\n   - Gain(S_Hujan, Angin) = 1.0000 - 1.0000 = 0.0000\n\nPilih Kelembapan sebagai node pemisah pada cabang Hujan. Semua daun sudah murni (Entropy = 0).\n\nGAMBAR POHON KEPUTUSAN:\n                [ Cuaca ]\n               /         \\\n       Cerah  /           \\ Hujan\n             /             \\\n          ( Ya )      [ Kelembapan ]\n                        /        \\\n               Tinggi  /          \\ Normal\n                      /            \\\n                 ( Tidak )       ( Ya )",
      "rubric": "Entropy total & 3 Gain Level 1 (50 poin). Tidak berhenti di Level 1 dan menyelesaikan Level 2 dengan Gain = 1.0000 (30 poin). Gambar pohon keputusan konsisten dan semua daun murni (20 poin)."
    },
    {
      "id": "AI-D10",
      "level": "Lanjut · Neural Network (Forward + Backprop) & Dimensi/Parameter CNN",
      "prompt": "BAGIAN A — 1 ITERASI FORWARD PASS & BACKPROPAGATION (MLP)\nDiketahui jaringan 2 input -> 1 hidden neuron (h) -> 1 output neuron (y) dengan aktivasi Sigmoid f(z) = 1 / (1 + e^-z) dan Loss MSE E = 1/2 * (y - t)^2:\n- Input: x1 = 1.0, x2 = 0.5; Target: t = 1.0; Learning rate: eta = 0.5\n- Bobot & bias awal: w11 = 0.4, w21 = -0.2, b_h = 0.1, w_ho = 0.6, b_o = 0.2\n(Bantuan eksponensial: e^-0.4 = 0.6703, e^-0.5592 = 0.5717)\n\nHitunglah (bulatkan 4 angka di belakang koma):\n1. Forward Pass: z_h, a_h, z_o, y, dan Loss E.\n2. Backpropagation: delta_o, pembaruan w_ho_baru dan b_o_baru, lalu delta_h dan pembaruan w11_baru, w21_baru, b_h_baru.\n\nBAGIAN B — DIMENSI OUTPUT & JUMLAH PARAMETER CNN\nSebuah citra RGB berukuran 64 x 64 x 3 dilewatkan berturut-turut ke:\n1. Lapisan Conv2D: 16 filter ukuran 3 x 3, Padding P = 1, Stride S = 1 (menggunakan bias per filter).\n2. Lapisan MaxPooling2D: kernel 2 x 2, Stride S = 2, Padding P = 0.\n3. Lapisan Flatten.\nHitung dimensi output dan jumlah parameter yang dapat dipelajari (trainable parameters) pada setiap lapisan.",
      "answer": "BAGIAN A — FORWARD PASS & BACKPROPAGATION\n\n1. Forward Pass:\n   - z_h = w11*x1 + w21*x2 + b_h = (0.4)(1.0) + (-0.2)(0.5) + 0.1 = 0.4000\n   - a_h = 1 / (1 + e^-0.4) = 1 / (1 + 0.6703) = 0.5987\n   - z_o = w_ho * a_h + b_o = (0.6)(0.5987) + 0.2 = 0.3592 + 0.2 = 0.5592\n   - y   = 1 / (1 + e^-0.5592) = 1 / (1 + 0.5717) = 0.6363\n   - E   = 0.5 * (y - t)^2 = 0.5 * (0.6363 - 1.0)^2 = 0.5 * (-0.3637)^2 = 0.0661\n\n2. Backpropagation — Output Layer:\n   - delta_o = (y - t) * y * (1 - y)\n             = (0.6363 - 1.0) * 0.6363 * (1 - 0.6363)\n             = (-0.3637) * 0.6363 * 0.3637 = -0.0842\n   - dE/dw_ho = delta_o * a_h = (-0.0842)(0.5987) = -0.0504\n   - w_ho_baru = w_ho - eta * (dE/dw_ho) = 0.6 - 0.5(-0.0504) = 0.6252\n   - b_o_baru  = b_o - eta * delta_o     = 0.2 - 0.5(-0.0842) = 0.2421\n\n3. Backpropagation — Hidden Layer:\n   - delta_h = (delta_o * w_ho) * a_h * (1 - a_h)\n             = (-0.0842 * 0.6) * 0.5987 * (1 - 0.5987)\n             = (-0.0505) * 0.2403 = -0.0121\n   - dE/dw11 = delta_h * x1 = (-0.0121)(1.0) = -0.0121\n   - dE/dw21 = delta_h * x2 = (-0.0121)(0.5) = -0.0061\n   - w11_baru = 0.4  - 0.5(-0.0121) = 0.4061\n   - w21_baru = -0.2 - 0.5(-0.0061) = -0.1970\n   - b_h_baru = 0.1  - 0.5(-0.0121) = 0.1061\n\n------------------------------------------------------------\nBAGIAN B — DIMENSI & PARAMETER CNN\n\nRumus dimensi spasial: Out = floor((W - F + 2P) / S) + 1\n\n1. Conv2D (16 filter, F = 3, P = 1, S = 1, C_in = 3):\n   - Dimensi spasial: floor((64 - 3 + 2*1) / 1) + 1 = 64\n   - Dimensi output : 64 x 64 x 16\n   - Jumlah parameter = ((F_h * F_w * C_in) + 1) * N_filter\n                      = ((3 * 3 * 3) + 1) * 16 = 28 * 16 = 448 parameter\n\n2. MaxPooling2D (F = 2, P = 0, S = 2):\n   - Dimensi spasial: floor((64 - 2 + 0) / 2) + 1 = 32\n   - Dimensi output : 32 x 32 x 16\n   - Jumlah parameter = 0 (operasi pooling tidak memiliki bobot)\n\n3. Flatten:\n   - Dimensi output : 32 * 32 * 16 = 16.384 fitur (vektor 1D)\n   - Jumlah parameter = 0",
      "rubric": "Forward Pass & Loss (25 poin). Backpropagation output & hidden beserta tanda update Gradient Descent (40 poin). Dimensi & parameter CNN termasuk +1 bias per filter dan 0 parameter Pooling (35 poin)."
    }
  ],
  "simulations": [
    {
      "id": "ai-written-1",
      "title": "Paket Simulasi Tertulis 1: Pola UAS Asli AI + Tugas 10 BN — YHY & KPR (120 Menit · 100 Poin)",
      "subtitle": "Format YHY (Naive Bayes, BN, ID3) + KPR (FOL Resolusi, Soundness/Completeness, Generatif vs Diskriminatif & Teori DL)",
      "durationSec": 7200,
      "tasks": [
        {
          "no": 1,
          "prompt": "[Bobot 20 Poin — Pembuktian Conditional Independence & Naive Bayes]\na. (10 poin) Diketahui peubah acak X bebas bersyarat terhadap Y diberikan Z jika dan hanya jika P(X | Y, Z) = P(X | Z). Buktikan secara matematis bahwa jika P(X, Y | Z) = P(X | Z) * P(Y | Z), maka X bebas bersyarat terhadap Y diberikan Z.\nb. (10 poin) Jelaskan asumsi utama Naive Bayes Classifier pada data dengan n fitur (X_1, ..., X_n), mengapa penyebut P(X) boleh diabaikan saat memilih kelas prediksi (MAP), dan mengapa P(X) tetap diperlukan bila diminta nilai peluang posterior.\nc. (Tambahan KPR) Jelaskan mengapa Naive Bayes termasuk Model Generatif, bukan Model Diskriminatif.",
          "answer": "a. Bukti Matematis Conditional Independence:\n   Diketahui: P(X, Y | Z) = P(X | Z) * P(Y | Z), dengan P(Z) > 0 dan P(Y | Z) > 0.\n   1. Dari definisi peluang bersyarat:\n      P(X | Y, Z) = P(X, Y, Z) / P(Y, Z)\n   2. Bagi pembilang dan penyebut dengan P(Z):\n      P(X | Y, Z) = [ P(X, Y, Z) / P(Z) ] / [ P(Y, Z) / P(Z) ]\n                  = P(X, Y | Z) / P(Y | Z)\n   3. Substitusikan premis P(X, Y | Z) = P(X | Z) * P(Y | Z):\n      P(X | Y, Z) = [ P(X | Z) * P(Y | Z) ] / P(Y | Z)\n                  = P(X | Z)\n   Terbukti bahwa X bebas bersyarat terhadap Y diberikan Z.\n\nb. Asumsi Naive Bayes & Peran Evidence P(X):\n   - Asumsi utama: seluruh fitur X_1, ..., X_n saling bebas bersyarat diberikan kelas C, sehingga likelihood gabungan difaktorisasi menjadi P(X_1..X_n | C) = Prod_{i=1..n} P(X_i | C).\n   - Alasan P(X) boleh diabaikan saat prediksi: untuk satu data uji X yang sama, P(X) bernilai konstan (positif) di semua kandidat kelas C sehingga tidak mengubah urutan pemenang argmax_C P(C) * Prod P(X_i | C).\n   - Alasan P(X) wajib dihitung untuk posterior: P(X) = sum_C P(X | C)P(C) bertindak sebagai faktor normalisasi agar jumlah probabilitas posterior di seluruh kelas sama dengan 1.\n\nc. Naive Bayes sebagai Model Generatif:\n   Naive Bayes memodelkan distribusi gabungan P(X, Y) melalui prior P(Y) dan likelihood P(X|Y) untuk setiap kelas, lalu menggunakan Teorema Bayes untuk menghitung P(Y|X). Karena memodelkan bagaimana fitur X dihasilkan oleh kelas Y (bukan langsung memodelkan batas keputusan P(Y|X)), Naive Bayes adalah Model Generatif.",
          "title": "[YHY] Pembuktian Conditional Independence & Konsep Naive Bayes (Generatif)"
        },
        {
          "no": 2,
          "prompt": "[Bobot 20 Poin — Tabel Kontingensi HIV & Tes ELISA (UAS Asli Soal 2)]\nHasil pengujian ELISA terhadap 1.000.000 orang adalah sebagai berikut:\n- Carry HIV & Test+ (TP) = 4.885   | Carry HIV & Test- (FN) = 115     | Row Total = 5.000\n- No HIV & Test+ (FP)    = 73.630  | No HIV & Test- (TN)    = 921.370 | Row Total = 995.000\n- Column Total Test+     = 78.515  | Column Total Test-     = 921.485 | Total     = 1.000.000\n\nHitunglah secara lengkap beserta rumusnya:\na. Peluang False Negative Rate P(Test- | HIV).\nb. Peluang seseorang benar-benar membawa HIV jika hasil tesnya positif: P(HIV | Test+).\nc. Peluang hasil uji positif jika orang tersebut membawa HIV: P(Test+ | HIV) (Sensitivity).\nd. Peluang hasil uji negatif jika orang tersebut tidak membawa HIV: P(Test- | ~HIV) (Specificity).\ne. Jelaskan secara singkat mengapa nilai P(HIV | Test+) pada (b) sangat kecil meskipun Sensitivity pada (c) sangat tinggi.",
          "answer": "Peluang Dasar:\n- P(HIV)   = 5.000 / 1.000.000   = 0.005\n- P(~HIV)  = 995.000 / 1.000.000 = 0.995\n- P(Test+) = 78.515 / 1.000.000  = 0.078515\n\na. False Negative Rate (FNR):\n   P(Test- | HIV) = FN / (TP + FN) = 115 / 5.000 = 0.023 (2.3%)\n   (Catatan joint probability FN di populasi: 115 / 1.000.000 = 0.000115.)\n\nb. Positive Predictive Value P(HIV | Test+):\n   - Langsung dari tabel: TP / (TP + FP) = 4.885 / 78.515 ≈ 0.0622 (6.22%)\n   - Via Teorema Bayes: (0.977 * 0.005) / 0.078515 = 0.004885 / 0.078515 ≈ 0.0622\n\nc. Sensitivity (True Positive Rate):\n   P(Test+ | HIV) = TP / (TP + FN) = 4.885 / 5.000 = 0.977 (97.7%)\n\nd. Specificity (True Negative Rate):\n   P(Test- | ~HIV) = TN / (FP + TN) = 921.370 / 995.000 = 0.926 (92.6%)\n\ne. Penjelasan Base-Rate Fallacy:\n   Prevalensi HIV sangat kecil (0.5%), sehingga populasi sehat berjumlah sangat besar (995.000 orang). Meskipun tingkat False Positive hanya 7.4% (1 - 0.926), 7.4% dari 995.000 menghasilkan 73.630 False Positive yang jauh melampaui 4.885 True Positive, sehingga mayoritas hasil Test+ berasal dari orang sehat.",
          "title": "[YHY] Tabel Kontingensi HIV & Tes ELISA (UAS Asli Soal 2)"
        },
        {
          "no": 3,
          "prompt": "[Bobot 20 Poin — Bayesian Network: 4 Inferensi & Hitungan CPT Heart Disease (UAS Asli Soal 3 & 4)]\nPada graf Heart Disease: E -> HD, D -> HD, D -> Hb, HD -> BP, HD -> CP, Hb -> CP.\nDiketahui CPT:\n- P(E=Yes) = 0.7, P(E=No) = 0.3; P(D=Healthy) = 0.25, P(D=Unhealthy) = 0.75\n- P(HD=Yes | E=Yes, D=Healthy) = 0.25 | P(HD=Yes | E=No, D=Healthy) = 0.55\n- P(HD=Yes | E=Yes, D=Unhealthy) = 0.45 | P(HD=Yes | E=No, D=Unhealthy) = 0.75\n- P(Hb=Yes | D=Healthy) = 0.20 | P(Hb=Yes | D=Unhealthy) = 0.85\n- P(BP=High | HD=Yes) = 0.85   | P(BP=High | HD=No) = 0.20\n- P(CP=Yes | HD=Yes, Hb=Yes) = 0.80 | P(CP=Yes | HD=Yes, Hb=No) = 0.60\n- P(CP=Yes | HD=No, Hb=Yes)  = 0.40 | P(CP=Yes | HD=No, Hb=No)  = 0.10\n\na. Sebutkan 4 jenis inferensi pada Bayesian Network beserta arah penalarannya secara ringkas.\nb. Hitung P(HD=Yes | D=Healthy).\nc. Hitung P(E=Yes | D=Healthy) dan jelaskan alasan d-separation-nya.\nd. Hitung P(BP=High | D=Healthy, E=Yes).\ne. Hitung P(CP=Yes | E=No, D=Unhealthy).",
          "answer": "a. 4 Jenis Inferensi Bayesian Network:\n   1. Diagnostic (Bottom-Up): menalar dari akibat/gejala ke penyebab.\n   2. Causal/Predictive (Top-Down): menalar dari penyebab ke akibat.\n   3. Intercausal (Explaining Away): penalaran antar penyebab saat akibat bersama diamati.\n   4. Mixed/Combined: menggabungkan evidence dari arah penyebab (atas) dan akibat (bawah) sekaligus.\n\nb. P(HD=Yes | D=Healthy) — marginalisasi atas E (karena E _|_ D):\n   = P(HD=Yes | E=Yes, D=Healthy)*P(E=Yes) + P(HD=Yes | E=No, D=Healthy)*P(E=No)\n   = (0.25 * 0.7) + (0.55 * 0.3)\n   = 0.175 + 0.165 = 0.34\n\nc. P(E=Yes | D=Healthy):\n   Pada DAG, E dan D adalah dua root node yang bertemu di collider HD (E -> HD <- D). Karena HD dan turunannya (BP, CP) tidak diamati, jalur terblokir sehingga E dan D saling bebas secara marginal:\n   P(E=Yes | D=Healthy) = P(E=Yes) = 0.7\n   (Catatan: bila HD=Yes juga diketahui, maka P(E=Yes | D=Healthy, HD=Yes) = (0.25 * 0.7) / 0.34 ≈ 0.5147.)\n\nd. P(BP=High | D=Healthy, E=Yes) — marginalisasi atas HD:\n   = P(BP=High | HD=Yes)*P(HD=Yes | E=Yes, D=Healthy) + P(BP=High | HD=No)*P(HD=No | E=Yes, D=Healthy)\n   = (0.85 * 0.25) + (0.20 * 0.75)\n   = 0.2125 + 0.1500 = 0.3625\n\ne. P(CP=Yes | E=No, D=Unhealthy) — marginalisasi atas 4 kombinasi (HD, Hb):\n   Diketahui P(HD=Yes | E=No, D=Unhealthy) = 0.75 (No = 0.25) dan P(Hb=Yes | D=Unhealthy) = 0.85 (No = 0.15).\n   - (HD=Yes, Hb=Yes): 0.80 * 0.75 * 0.85 = 0.51000\n   - (HD=Yes, Hb=No) : 0.60 * 0.75 * 0.15 = 0.06750\n   - (HD=No,  Hb=Yes): 0.40 * 0.25 * 0.85 = 0.08500\n   - (HD=No,  Hb=No) : 0.10 * 0.25 * 0.15 = 0.00375\n   Total = 0.51000 + 0.06750 + 0.08500 + 0.00375 = 0.66625",
          "title": "[YHY] Bayesian Network: 4 Jenis Inferensi & Hitungan CPT Heart Disease"
        },
        {
          "no": 4,
          "prompt": "[Bobot 20 Poin — First-Order Logic & Resolution Refutation (UAS Asli Soal 5)]\nDiberikan kaidah pengetahuan (Knowledge Base) berikut:\n1. Ani menyukai seluruh jenis makanan.\n2. Tempe dan Tahu adalah jenis makanan.\n3. Ani makan Coklat dan masih hidup.\n4. Apa pun yang dimakan oleh siapa saja dan masih hidup adalah makanan.\n\na. Definisikan predikat dan konstanta, lalu tuliskan keempat kaidah tersebut dalam bentuk FOPL.\nb. Konversikan seluruh kalimat FOPL menjadi himpunan klausa CNF.\nc. Buktikan bahwa \"Ani menyukai Coklat\" (Suka(Ani, Coklat)) menggunakan metode Resolution Refutation lengkap dengan unifikasi (MGU) hingga muncul klausa kosong ([]).\nd. (Teori KPR) Jelaskan arti Soundness dan Completeness pada algoritma Resolution Refutation di FOL.",
          "answer": "a. Definisi Predikat, Konstanta & FOPL:\n   Konstanta: Ani, Tempe, Tahu, Coklat\n   Predikat : Makanan(x), Suka(x, y), Makan(x, y), Hidup(x)\n   1. forall x (Makanan(x) => Suka(Ani, x))\n   2. Makanan(Tempe) ^ Makanan(Tahu)\n   3. Makan(Ani, Coklat) ^ Hidup(Ani)\n   4. forall x forall y ((Makan(x, y) ^ Hidup(x)) => Makanan(y))\n   Goal: Suka(Ani, Coklat)\n\nb. Konversi ke Klausa CNF:\n   [K1] ~Makanan(x) v Suka(Ani, x)\n   [K2] Makanan(Tempe)\n   [K3] Makanan(Tahu)\n   [K4] Makan(Ani, Coklat)\n   [K5] Hidup(Ani)\n   [K6] ~Makan(x, y) v ~Hidup(x) v Makanan(y)\n\nc. Bukti Resolution Refutation:\n   Tambahkan negasi goal:\n   [K7] ~Suka(Ani, Coklat)\n\n   1. Resolusi [K1] dan [K7] dengan MGU {x / Coklat}:\n      => [K8] ~Makanan(Coklat)\n   2. Resolusi [K6] dan [K8] dengan MGU {y / Coklat}:\n      => [K9] ~Makan(x, Coklat) v ~Hidup(x)\n   3. Resolusi [K9] dan [K4] dengan MGU {x / Ani}:\n      => [K10] ~Hidup(Ani)\n   4. Resolusi [K10] dan [K5]:\n      => [K11] [] (Empty Clause / Kontradiksi)\n\n   Kesimpulan: Karena KB ^ ~Suka(Ani, Coklat) menghasilkan kontradiksi ([]), maka terbukti bahwa Suka(Ani, Coklat) bernilai BENAR.\n\nd. Soundness & Completeness Resolution di FOL:\n   - Soundness (KB |- alpha => KB |= alpha): Resolution tidak pernah menghasilkan kesimpulan salah dari KB yang benar.\n   - Refutation-Completeness (KB |= alpha => KB & ~alpha |- []): jika alpha benar-benar entailed oleh KB, Resolution pasti menemukan klausa kosong [] dalam langkah berhingga (namun semidecidable jika alpha tidak entailed).",
          "title": "[KPR] First-Order Logic, Resolution Refutation & Soundness/Completeness"
        },
        {
          "no": 5,
          "prompt": "[Bobot 20 Poin — Decision Tree ID3 & Perbandingan Neural Network vs Deep Learning]\na. (10 poin) Pada dataset \"Inflated?\" (N = 20: 12 T, 8 F; Entropy(S) = 0.9710), diketahui pemecahan atribut Act menghasilkan cabang STRETCH (8 T, 0 F; H = 0) dan DIP (4 T, 8 F; H = 0.9183), sedangkan atribut Color menghasilkan YELLOW (6 T, 4 F; H = 0.9710) dan PURPLE (6 T, 4 F; H = 0.9710).\n   - Jelaskan apa fungsi objektif algoritma ID3.\n   - Hitung Information Gain untuk Act dan Color, lalu jelaskan mengapa pada cabang Act = DIP proses ID3 TIDAK boleh berhenti di Level 1.\nb. (10 poin) Jelaskan secara sistematis 4 perbedaan utama antara Neural Network tradisional (Shallow NN) dan Deep Learning (Deep NN), meliputi: kedalaman arsitektur, ekstraksi fitur, kebutuhan data/komputasi, dan jenis data ideal.",
          "answer": "a. Fungsi Objektif ID3 & Hitungan Gain:\n   - Fungsi objektif ID3 adalah memilih atribut pemisah terbaik pada setiap simpul secara greedy (top-down) untuk MEMAKSIMALKAN Information Gain (penurunan Entropy terbesar / kemurnian kelas tertinggi).\n   - Gain(S, Color) = 0.9710 - [ (10/20)(0.9710) + (10/20)(0.9710) ] = 0.0000\n   - Gain(S, Act)   = 0.9710 - [ (8/20)(0) + (12/20)(0.9183) ]\n                    = 0.9710 - 0.5510 = 0.4200\n   - Alasan tidak boleh berhenti di Level 1: cabang Act = STRETCH sudah murni (Entropy = 0 -> daun T), tetapi cabang Act = DIP masih berisi campuran kelas (4 T dan 8 F, Entropy = 0.9183 > 0). ID3 wajib melanjutkan pemecahan Level 2 pada subset DIP (menggunakan atribut tersisa, yakni Age dengan Gain = 0.9183) sampai semua daun murni.\n\nb. 4 Perbedaan Utama Neural Network Tradisional vs Deep Learning:\n   1. Kedalaman Arsitektur: Shallow NN hanya memiliki 1–2 hidden layer, sedangkan Deep Learning memiliki banyak hidden layer (puluhan hingga ratusan layer seperti CNN, RNN, Transformer).\n   2. Ekstraksi Fitur (Feature Extraction): Shallow NN membutuhkan feature engineering manual oleh manusia; Deep Learning melakukan automatic representation/feature learning secara end-to-end dari data mentah.\n   3. Kebutuhan Data & Komputasi: Shallow NN bekerja baik pada dataset kecil–menengah dengan CPU standar; Deep Learning membutuhkan data sangat besar agar tidak overfitting serta komputasi GPU/TPU.\n   4. Jenis Data Ideal: Shallow NN cocok untuk data terstruktur/tabular; Deep Learning unggul pada data tidak terstruktur seperti citra, video, audio, dan bahasa alami.",
          "title": "[YHY + KPR] Decision Tree ID3 & Teori Deep Learning vs Shallow ML"
        }
      ]
    },
    {
      "id": "ai-written-2",
      "title": "Paket Simulasi Tertulis 2: Prediksi UAS AI — YHY & KPR (120 Menit · 100 Poin)",
      "subtitle": "Diselaraskan dengan bocoran UAS 2025: 4 Hitungan YHY + Teori KPR (Generatif vs Diskriminatif, Soundness/Completeness) & Deep Learning Teori",
      "durationSec": 7200,
      "tasks": [
        {
          "no": 1,
          "prompt": "[Bobot 20 Poin — Tabel Benar/Salah + Penjelasan Singkat (5 Pernyataan)]\nTentukan BENAR (B) atau SALAH (S) untuk setiap pernyataan berikut beserta alasan singkatnya (4 poin/nomor):\n1. Backward Chaining pada Horn KB bersifat data-driven karena selalu menurunkan seluruh fakta baru dari KB sebelum memeriksa query.\n2. Pada Naive Bayes dengan Laplace Smoothing (alpha = 1), nilai yang ditambahkan pada penyebut P(X_i = x | Y = y) adalah jumlah kategori unik (K_i) dari fitur X_i, bukan jumlah kelas Y.\n3. Pada Causal Bayesian Network, operator intervensi P(Y | do(X = x)) dihitung dengan memutus seluruh panah yang MASUK ke node X (graph mutilation) lalu menetapkan nilai X = x.\n4. Regularisasi L1 (Lasso) cenderung mendorong banyak bobot Neural Network menjadi tepat nol (sparsity), sedangkan L2 (Ridge) memperkecil bobot secara merata mendekati nol.\n5. Arsitektur Transformer memproses token secara berurutan satu per satu persis seperti RNN sehingga tidak dapat diparalelkan saat pelatihan.\n(f) [Bonus KPR] Forward Chaining dengan Modus Ponens bersifat Sound sekaligus Complete untuk seluruh kalimat First-Order Logic umum (termasuk non-Horn).\n(g) [Bonus KPR] Decision Tree dan Neural Network (MLP) termasuk Model Diskriminatif karena langsung memodelkan pemetaan X -> Y atau P(Y|X).",
          "answer": "1. SALAH (S)\n   Alasan: Backward Chaining bersifat goal-driven (mulai dari query lalu menelusuri premis secara mundur). Yang bersifat data-driven (mulai dari fakta) adalah Forward Chaining.\n\n2. BENAR (B)\n   Alasan: Karena +1 ditambahkan ke setiap dari K_i nilai unik fitur X_i pada pembilang, penyebut wajib ditambah K_i agar jumlah peluang sum_x P(X_i = x | Y = y) tetap sama dengan 1.\n\n3. BENAR (B)\n   Alasan: Intervensi do(X = x) menetapkan nilai X secara paksa dari luar sehingga penyebab alami X (panah masuk ke X) tidak lagi memengaruhi X, sementara pengaruh X ke anak-anaknya (panah keluar) tetap ada.\n\n4. BENAR (B)\n   Alasan: Penalti norma absolut L1 (lambda * sum |w|) menghasilkan solusi sparse (seleksi fitur), sedangkan penalti kuadrat L2 (lambda * sum w^2 / weight decay) menyusutkan bobot besar secara halus.\n\n5. SALAH (S)\n   Alasan: Transformer menggantikan pemrosesan sekuensial RNN dengan mekanisme Self-Attention, sehingga seluruh token dalam sekuens dapat diproses secara paralel sekaligus menangkap ketergantungan jarak jauh.\n\n(f) SALAH — Forward Chaining dengan Modus Ponens memang Sound, tetapi hanya Complete untuk Definite/Horn Clauses, tidak complete untuk FOL umum (untuk FOL umum diperlukan Resolution).\n(g) BENAR — Decision Tree dan MLP langsung mempelajari batas keputusan / P(Y|X) tanpa memodelkan distribusi input P(X), sehingga termasuk Model Diskriminatif.",
          "title": "[KPR] Tabel Benar/Salah + Penjelasan Singkat (Termasuk Generatif/Diskriminatif & Soundness)"
        },
        {
          "no": 2,
          "prompt": "[Bobot 20 Poin — Translasi FOL, Skolemisasi & Resolusi]\nDiberikan pernyataan berikut:\n1. Semua dosen yang membimbing skripsi pasti mengenal minimal satu mahasiswa tingkat akhir.\n   Predikat: Dosen(x), Bimbing(x), MhsAkhir(y), Kenal(x, y).\n2. Pak Budi adalah dosen yang membimbing skripsi.\n3. Setiap orang yang mengenal mahasiswa tingkat akhir akan hadir di sidang.\n   Predikat: HadirSidang(x).\n\na. Terjemahkan kalimat (1)–(3) ke bentuk FOPL.\nb. Konversikan seluruh kalimat FOPL ke klausa CNF (perhatikan Skolemisasi pada kalimat 1).\nc. Buktikan goal \"HadirSidang(Budi)\" dengan Resolution Refutation hingga klausa kosong ([]).",
          "answer": "a. Representasi FOPL:\n   1. forall x ((Dosen(x) ^ Bimbing(x)) => exists y (MhsAkhir(y) ^ Kenal(x, y)))\n   2. Dosen(Budi) ^ Bimbing(Budi)\n   3. forall u forall v ((MhsAkhir(v) ^ Kenal(u, v)) => HadirSidang(u))\n   Goal: HadirSidang(Budi)\n\nb. Konversi ke CNF:\n   Dari (1): hilangkan =>, De Morgan, lalu Skolemisasi exists y menjadi fungsi Skolem S(x) karena berada di dalam forall x, kemudian distribusikan v terhadap ^:\n   [K1] ~Dosen(x) v ~Bimbing(x) v MhsAkhir(S(x))\n   [K2] ~Dosen(x) v ~Bimbing(x) v Kenal(x, S(x))\n   Dari (2):\n   [K3] Dosen(Budi)\n   [K4] Bimbing(Budi)\n   Dari (3):\n   [K5] ~MhsAkhir(v) v ~Kenal(u, v) v HadirSidang(u)\n\nc. Bukti Resolution Refutation:\n   Negasi Goal: [K6] ~HadirSidang(Budi)\n\n   1. [K5] + [K6] dengan {u / Budi}:\n      => [K7] ~MhsAkhir(v) v ~Kenal(Budi, v)\n   2. [K1] + [K3] dengan {x / Budi}, lalu + [K4]:\n      => [K8] MhsAkhir(S(Budi))\n   3. [K2] + [K3] dengan {x / Budi}, lalu + [K4]:\n      => [K9] Kenal(Budi, S(Budi))\n   4. [K7] + [K8] dengan {v / S(Budi)}:\n      => [K10] ~Kenal(Budi, S(Budi))\n   5. [K10] + [K9]:\n      => [K11] [] (Empty Clause / Kontradiksi)\n\n   Kesimpulan: Terbukti HadirSidang(Budi) bernilai BENAR.",
          "title": "[KPR] Translasi FOL, Skolemisasi, Resolusi & Soundness/Completeness"
        },
        {
          "no": 3,
          "prompt": "[Bobot 20 Poin — Naive Bayes + Laplace Smoothing & d-Separation Bayesian Network]\na. (10 poin) Dalam klasifikasi ulasan produk (5 Positif, 5 Negatif), fitur kata \"rusak\" (K = 3 kategori: {Sering, Jarang, Tidak}) muncul dengan frekuensi Sering = 0 pada kelas Positif dan Sering = 4 pada kelas Negatif. Fitur kata \"cepat\" (K = 2 kategori: {Ya, Tidak}) muncul Ya = 4 pada Positif dan Ya = 1 pada Negatif.\n   Gunakan Naive Bayes dengan Laplace Smoothing (alpha = 1) untuk mengklasifikasikan ulasan X = (rusak = Sering, cepat = Ya).\nb. (10 poin) Pada Bayesian Network Charniak (Family-Out): fo -> lo, fo -> do, bp -> do, dan do -> hb.\n   1. Tuliskan faktorisasi Joint Probability P(fo, bp, lo, do, hb).\n   2. Tentukan apakah (fo, bp) bebas jika hb diamati, dan apakah (lo, do) bebas jika fo diamati. Jelaskan alasannya berdasarkan aturan d-separation.",
          "answer": "a. Naive Bayes + Laplace Smoothing (alpha = 1):\n   Prior: P(Pos) = 5/10 = 0.5, P(Neg) = 5/10 = 0.5.\n   - Kelas Positif (count = 5):\n     P(rusak=Sering | Pos) = (0 + 1) / (5 + 3) = 1/8 = 0.1250\n     P(cepat=Ya     | Pos) = (4 + 1) / (5 + 2) = 5/7 ≈ 0.7143\n     Skor Positif = 0.5 * (1/8) * (5/7) = 5/112 ≈ 0.0446\n   - Kelas Negatif (count = 5):\n     P(rusak=Sering | Neg) = (4 + 1) / (5 + 3) = 5/8 = 0.6250\n     P(cepat=Ya     | Neg) = (1 + 1) / (5 + 2) = 2/7 ≈ 0.2857\n     Skor Negatif = 0.5 * (5/8) * (2/7) = 10/112 ≈ 0.0893\n   - Normalisasi:\n     Total = 15/112.\n     P(Pos | X) = 5/15  = 1/3 ≈ 0.3333 (33.33%)\n     P(Neg | X) = 10/15 = 2/3 ≈ 0.6667 (66.67%)\n   - Keputusan: Ulasan X diprediksi sebagai NEGATIF.\n\nb. Analisis Bayesian Network Family-Out:\n   1. Faktorisasi Joint Probability:\n      P(fo, bp, lo, do, hb) = P(fo) * P(bp) * P(lo | fo) * P(do | fo, bp) * P(hb | do)\n   2. Cek d-separation:\n      - (fo, bp) diberikan hb: BERGANTUNG (Dependent / Terbuka). Karena fo -> do <- bp adalah struktur Converging (collider do) dan hb adalah keturunan (descendant) dari do yang diamati, jalur antara fo dan bp menjadi terbuka.\n      - (lo, do) diberikan fo: BEBAS BERSYARAT (Independent / Terblokir). Karena lo <- fo -> do adalah struktur Diverging dan penyebab bersama fo diamati, jalur antara lo dan do terblokir.",
          "title": "[YHY] Naive Bayes + Laplace Smoothing & d-Separation Bayesian Network"
        },
        {
          "no": 4,
          "prompt": "[Bobot 20 Poin — Decision Tree ID3 Multi-Level (Persetujuan Kredit)]\nDiberikan 10 data latih persetujuan kredit (6 Ya, 4 Tidak):\n1. Tinggi, Ada, Baik -> Ya      | 6.  Rendah, Ada, Baik -> Ya\n2. Tinggi, Ada, Baik -> Ya      | 7.  Rendah, Tidak, Baik -> Tidak\n3. Tinggi, Ada, Baik -> Ya      | 8.  Rendah, Tidak, Buruk -> Tidak\n4. Tinggi, Tidak, Baik -> Ya    | 9.  Rendah, Tidak, Buruk -> Tidak\n5. Tinggi, Tidak, Buruk -> Ya   | 10. Rendah, Tidak, Buruk -> Tidak\n(Format: Penghasilan, Jaminan, Riwayat -> Disetujui)\n\n(Bantuan Entropy: H(6,4)=0.9710, H(1,4)=0.7219, H(2,4)=0.9183, H(5,1)=0.6500, H(1,3)=0.8113, H(1,1)=1.0000)\n\na. Hitung Information Gain ketiga atribut pada Level 1 dan pilih Root Node.\nb. Lanjutkan pemecahan cabang yang belum murni pada Level 2 hingga semua daun murni, lalu gambarkan pohon keputusannya.",
          "answer": "a. Level 1 — Penentuan Root Node (N = 10: 6 Ya, 4 Tidak; H(S) = 0.9710):\n   1. Penghasilan:\n      - Tinggi (5: 5 Ya, 0 Tidak) => H = 0\n      - Rendah (5: 1 Ya, 4 Tidak) => H = 0.7219\n      - Gain(S, Penghasilan) = 0.9710 - [ (5/10)(0) + (5/10)(0.7219) ]\n                             = 0.9710 - 0.3610 = 0.6100\n\n   2. Jaminan:\n      - Ada   (4: 4 Ya, 0 Tidak) => H = 0\n      - Tidak (6: 2 Ya, 4 Tidak) => H = 0.9183\n      - Gain(S, Jaminan) = 0.9710 - [ (4/10)(0) + (6/10)(0.9183) ]\n                         = 0.9710 - 0.5510 = 0.4200\n\n   3. Riwayat:\n      - Baik  (6: 5 Ya, 1 Tidak) => H = 0.6500\n      - Buruk (4: 1 Ya, 3 Tidak) => H = 0.8113\n      - Gain(S, Riwayat) = 0.9710 - [ (6/10)(0.6500) + (4/10)(0.8113) ]\n                         = 0.9710 - (0.3900 + 0.3245) = 0.2565\n\n   Root Node terpilih: Penghasilan (Gain terbesar = 0.6100).\n   - Cabang Penghasilan = Tinggi (5 Ya, 0 Tidak) -> DAUN: Ya.\n   - Cabang Penghasilan = Rendah (1 Ya, 4 Tidak; H = 0.7219) -> lanjut Level 2.\n\nb. Level 2 — Cabang Penghasilan = Rendah (Data 6–10: 1 Ya, 4 Tidak; H = 0.7219):\n   1. Jaminan pada S_Rendah:\n      - Ada   (No. 6: 1 Ya, 0 Tidak)        => H = 0 (murni Ya)\n      - Tidak (No. 7–10: 0 Ya, 4 Tidak)     => H = 0 (murni Tidak)\n      - Gain(S_Rendah, Jaminan) = 0.7219 - 0 = 0.7219\n   2. Riwayat pada S_Rendah:\n      - Baik  (No. 6, 7: 1 Ya, 1 Tidak)     => H = 1.0000\n      - Buruk (No. 8–10: 0 Ya, 3 Tidak)     => H = 0\n      - Gain(S_Rendah, Riwayat) = 0.7219 - [ (2/5)(1.0) + (3/5)(0) ] = 0.3219\n\n   Pilih Jaminan pada cabang Rendah. Semua daun telah murni.\n\n   GAMBAR POHON KEPUTUSAN:\n               [ Penghasilan ]\n                /           \\\n       Tinggi  /             \\ Rendah\n              /               \\\n           ( Ya )         [ Jaminan ]\n                           /       \\\n                     Ada  /         \\ Tidak\n                         /           \\\n                      ( Ya )      ( Tidak )",
          "title": "[YHY] Decision Tree ID3 Multi-Level (Persetujuan Kredit)"
        },
        {
          "no": 5,
          "prompt": "[Bobot 20 Poin — Neural Network (Forward + Backprop) & Dimensi/Parameter CNN]\na. (12 poin) Diberikan MLP 2 input -> 1 hidden (h) -> 1 output (y) dengan aktivasi Sigmoid dan Loss MSE E = 1/2 * (y - t)^2:\n   Input: x1 = 0.5, x2 = 1.0; Target: t = 0.0; Learning rate: eta = 0.4\n   Bobot & bias awal: w1 = 0.2, w2 = 0.8, b_h = 0.0, w_ho = 0.5, b_o = -0.1\n   (Bantuan: e^-0.9 = 0.4066, e^-0.2555 = 0.7745)\n   Hitung Forward Pass (z_h, a_h, z_o, y, E) dan 1 langkah Backpropagation untuk memperbarui w_ho, b_o, w1, w2, dan b_h.\n\nb. (8 poin — Teori Deep Learning) Jelaskan secara konseptual:\n   (i) Mengapa aktivasi ReLU lebih disukai daripada Sigmoid pada hidden layer Deep Learning?\n   (ii) Jelaskan peran lapisan Convolution dan Pooling pada CNN, serta mengapa Pooling tidak memiliki parameter yang dilatih.\n   (iii) Jelaskan cara kerja Dropout saat training dibandingkan saat testing.",
          "answer": "a. Forward Pass & Backpropagation (4 desimal):\n   1. Forward Pass:\n      - z_h = (0.2)(0.5) + (0.8)(1.0) + 0.0 = 0.1 + 0.8 = 0.9000\n      - a_h = 1 / (1 + e^-0.9) = 1 / (1 + 0.4066) = 0.7109\n      - z_o = (0.5)(0.7109) + (-0.1) = 0.3555 - 0.1 = 0.2555\n      - y   = 1 / (1 + e^-0.2555) = 1 / (1 + 0.7745) = 0.5635\n      - E   = 0.5 * (0.5635 - 0.0)^2 = 0.1588\n\n   2. Backpropagation — Output Layer:\n      - delta_o  = (y - t) * y * (1 - y) = (0.5635)(0.5635)(0.4365) = 0.1386\n      - dE/dw_ho = delta_o * a_h = (0.1386)(0.7109) = 0.0985\n      - w_ho_baru = 0.5  - 0.4(0.0985) = 0.4606\n      - b_o_baru  = -0.1 - 0.4(0.1386) = -0.1554\n\n   3. Backpropagation — Hidden Layer:\n      - delta_h = (delta_o * w_ho) * a_h * (1 - a_h)\n                = (0.1386 * 0.5) * 0.7109 * 0.2891 = 0.0142\n      - w1_baru  = 0.2 - 0.4(0.0142 * 0.5) = 0.1972\n      - w2_baru  = 0.8 - 0.4(0.0142 * 1.0) = 0.7943\n      - b_h_baru = 0.0 - 0.4(0.0142)       = -0.0057\n\nb. Teori Deep Learning (8 poin):\n   (i) Turunan maksimum Sigmoid hanya 0.25 sehingga perkalian gradien di banyak layer cepat menyusut mendekati 0 (Vanishing Gradient). ReLU (max(0,z)) memiliki turunan konstan 1 untuk z > 0 sehingga gradien tetap mengalir lancar dan komputasinya jauh lebih cepat.\n   (ii) Convolution mengekstrak fitur spasial lokal (tepi, tekstur, bentuk) lewat filter/kernel yang bobotnya dipelajari. Pooling (Max/Average) menurunkan dimensi spasial (downsampling) agar representasi lebih ringkas dan tahan pergeseran kecil; karena hanya mengambil nilai maksimum/rata-rata, Pooling tidak punya bobot yang dilatih.\n   (iii) Saat training, Dropout mematikan sebagian neuron secara acak di tiap iterasi untuk mencegah ketergantungan antar-neuron (overfitting). Saat testing/inference, Dropout dimatikan sehingga seluruh neuron aktif.\n\n\n   1. Conv2D (8 filter, F = 5, P = 0, S = 1, C_in = 1):\n      - Dimensi spasial: floor((28 - 5 + 0) / 1) + 1 = 24 -> output: 24 x 24 x 8\n      - Parameter = ((5 * 5 * 1) + 1) * 8 = 26 * 8 = 208 parameter\n   2. MaxPooling2D (F = 2, P = 0, S = 2):\n      - Dimensi spasial: floor((24 - 2 + 0) / 2) + 1 = 12 -> output: 12 x 12 x 8\n      - Parameter = 0",
          "title": "[YHY + KPR] Neural Network (Forward + Backprop) & Teori Deep Learning"
        }
      ]
    },
    {
      "id": "ai-written-3",
      "title": "Paket Simulasi Tertulis 3: Fokus 4 Hitungan YHY + Teori KPR (120 Menit · 100 Poin)",
      "subtitle": "Hitungan lengkap (Naive Bayes, CART, Backprop) + KPR (Unifikasi/Resolusi, Soundness/Completeness, Generatif vs Diskriminatif & Teori DL)",
      "durationSec": 7200,
      "tasks": [
        {
          "no": 1,
          "points": 20,
          "title": "[KPR] Tabel Benar/Salah + Penjelasan Singkat (5 Pernyataan)",
          "prompt": "[Bobot 20 Poin — Tabel Benar/Salah + Penjelasan Singkat (5 Pernyataan)]\nTentukan BENAR (B) atau SALAH (S) untuk setiap pernyataan berikut beserta alasan singkatnya (4 poin/nomor):\n1. Skolemisasi dan Unifikasi memiliki fungsi yang sama dalam pembuktian FOL, yaitu sama-sama mencari substitusi variabel paling umum (MGU) agar dua literal menjadi identik.\n2. Pada Naive Bayes Classifier, masalah zero-frequency terjadi ketika suatu nilai fitur tidak pernah muncul bersama kelas tertentu pada data latih, sehingga perkalian likelihood kelas tersebut menjadi nol.\n3. Dalam Bayesian Network, Markov Blanket suatu simpul X hanya terdiri dari himpunan orang tua (parents) dan anak-anak (children) dari X saja.\n4. Algoritma C4.5 menggunakan Gain Ratio sebagai perbaikan atas Information Gain milik ID3 untuk mengurangi bias pemilihan atribut yang memiliki sangat banyak nilai unik.\n5. Masalah Dying ReLU terjadi ketika neuron dengan aktivasi ReLU terus-menerus menerima input negatif sehingga gradiennya menjadi nol, sedangkan fungsi aktivasi Softmax digunakan pada lapisan output klasifikasi multi-kelas agar menghasilkan distribusi probabilitas yang berjumlah 1.",
          "answer": "1. SALAH (S)\n   Alasan: Skolemisasi digunakan saat konversi CNF untuk menghilangkan kuantor eksistensial (exists) dengan menggantinya menjadi konstanta atau fungsi Skolem. Sementara itu, Unifikasi digunakan saat inferensi/resolusi untuk mencari substitusi paling umum (MGU) agar dua ekspresi menjadi identik.\n\n2. BENAR (B)\n   Alasan: Karena Naive Bayes mengalikan seluruh peluang bersyarat fitur P(X_i | C), satu saja nilai 0 akan membuat seluruh hasil kali likelihood menjadi 0 dan menghapus pengaruh fitur lainnya. Solusinya adalah Laplace Smoothing.\n\n3. SALAH (S)\n   Alasan: Markov Blanket suatu simpul X dalam Bayesian Network terdiri dari tiga kelompok: orang tua (parents) dari X, anak-anak (children) dari X, serta orang tua lain dari anak-anak X (co-parents / spouses).\n\n4. BENAR (B)\n   Alasan: ID3 bias terhadap atribut ber-kardinalitas tinggi (seperti ID atau tanggal) karena mudah menghasilkan subset murni. C4.5 menormalkan Information Gain dengan Split Information (Gain Ratio = Gain / SplitInfo) untuk memberi penalti pada pemecahan yang terlalu terfragmentasi.\n\n5. BENAR (B)\n   Alasan: Untuk z <= 0, ReLU(z) = 0 dan turunannya 0 sehingga bobot neuron dapat berhenti diperbarui (Dying ReLU). Sementara Softmax mengubah vektor logit menjadi probabilitas positif di rentang (0, 1) yang jumlah seluruh kelasnya sama dengan 1."
        },
        {
          "no": 2,
          "points": 20,
          "title": "[KPR] Unifikasi (MGU + Occur Check), Resolusi FOL & Soundness/Completeness",
          "prompt": "[Bobot 20 Poin — Unifikasi (MGU + Occur Check) & Konversi CNF + Resolution Refutation]\na. (8 poin) Tentukan Most General Unifier (MGU) untuk masing-masing pasangan ekspresi FOL berikut (huruf kecil x, y, z adalah variabel; a, b, c adalah konstanta; f, g adalah fungsi). Jika tidak dapat diunifikasi, sebutkan alasannya:\n   1. P(x, f(y))        dan  P(a, f(g(z)))\n   2. Q(x, x)           dan  Q(f(y), f(a))\n   3. R(x, g(x))        dan  R(y, y)\n   4. S(x, f(b, y), z)  dan  S(a, f(z, c), b)\n\nb. (12 poin) Diberikan basis pengetahuan (Knowledge Base) berikut:\n   1. Setiap peneliti yang menulis makalah yang diterima di konferensi top pasti memperoleh hibah.\n      Predikat: Peneliti(x), Tulis(x, y), KonfTop(y), Hibah(x).\n   2. Semua makalah bertopik Transformer diterima di konferensi top.\n      Predikat: TopikTransformer(y).\n   3. Dina adalah seorang peneliti dan menulis makalah M1.\n   4. Makalah M1 bertopik Transformer.\n\n   Tuliskan bentuk FOPL, konversikan seluruh aturan ke klausa CNF, lalu buktikan bahwa \"Dina memperoleh hibah\" (Hibah(Dina)) menggunakan Resolution Refutation hingga muncul klausa kosong ([]).\nc. (Teori KPR) Jelaskan perbedaan Soundness dan Completeness serta hubungannya dengan pembuktian Resolution Refutation.",
          "answer": "a. Hasil Unifikasi (MGU):\n   1. P(x, f(y)) dan P(a, f(g(z))):\n      Cocokkan argumen ke-1: x / a. Cocokkan argumen ke-2: y / g(z).\n      MGU = { x / a, y / g(z) }.\n\n   2. Q(x, x) dan Q(f(y), f(a)):\n      Cocokkan argumen ke-1: x / f(y).\n      Substitusi ke argumen ke-2: f(y) dengan f(a) => y / a.\n      Komposisi substitusi: x / f(a), y / a.\n      MGU = { x / f(a), y / a }.\n\n   3. R(x, g(x)) dan R(y, y):\n      Cocokkan argumen ke-1: y / x.\n      Substitusi ke argumen ke-2: menyamakan g(x) dengan x.\n      GAGAL (Occur Check): variabel x muncul di dalam term g(x), sehingga tidak dapat membentuk substitusi berhingga.\n\n   4. S(x, f(b, y), z) dan S(a, f(z, c), b):\n      Argumen ke-1: x / a.\n      Argumen ke-2: b dengan z => z / b, dan y / c.\n      Argumen ke-3: z (menjadi b) cocok dengan b.\n      MGU = { x / a, z / b, y / c }.\n\nb. FOPL, Konversi CNF & Resolution Refutation:\n   1. Bentuk FOPL:\n      - forall x forall y ((Peneliti(x) ^ Tulis(x, y) ^ KonfTop(y)) => Hibah(x))\n      - forall y (TopikTransformer(y) => KonfTop(y))\n      - Peneliti(Dina) ^ Tulis(Dina, M1)\n      - TopikTransformer(M1)\n      Goal: Hibah(Dina)\n\n   2. Himpunan Klausa CNF:\n      [K1] ~Peneliti(x) v ~Tulis(x, y) v ~KonfTop(y) v Hibah(x)\n      [K2] ~TopikTransformer(w) v KonfTop(w)\n      [K3] Peneliti(Dina)\n      [K4] Tulis(Dina, M1)\n      [K5] TopikTransformer(M1)\n\n   3. Bukti Resolution Refutation:\n      Tambahkan negasi goal:\n      [K6] ~Hibah(Dina)\n\n      Langkah 1: Resolusi [K1] dan [K6] dengan MGU { x / Dina }:\n                 => [K7] ~Peneliti(Dina) v ~Tulis(Dina, y) v ~KonfTop(y)\n      Langkah 2: Resolusi [K7] dan [K3]:\n                 => [K8] ~Tulis(Dina, y) v ~KonfTop(y)\n      Langkah 3: Resolusi [K8] dan [K4] dengan MGU { y / M1 }:\n                 => [K9] ~KonfTop(M1)\n      Langkah 4: Resolusi [K9] dan [K2] dengan MGU { w / M1 }:\n                 => [K10] ~TopikTransformer(M1)\n      Langkah 5: Resolusi [K10] dan [K5]:\n                 => [K11] [] (Empty Clause / Kontradiksi)\n\n   Kesimpulan: Karena KB ^ ~Hibah(Dina) menghasilkan klausa kosong ([]), maka terbukti bahwa Hibah(Dina) bernilai BENAR.\n\nc. Soundness & Completeness pada Resolusi:\n   - Soundness: setiap kesimpulan yang diturunkan dari KB pasti benar secara semantik (tidak menghasilkan kesimpulan keliru).\n   - Completeness: setiap kalimat yang secara logis mengikuti KB pasti dapat diturunkan. Resolution di FOL bersifat Sound dan Refutation-Complete."
        },
        {
          "no": 3,
          "points": 20,
          "title": "[YHY] Klasifikasi Naive Bayes Multi-Fitur + Laplace Smoothing & Model Generatif",
          "prompt": "[Bobot 20 Poin — Klasifikasi Naive Bayes Multi-Fitur (Dataset 8 Baris + Laplace Smoothing)]\nDiberikan 8 data latih prediksi pembelian laptop (kelas target Beli = {Ya, Tidak}):\nNo | Anggaran | Pelajar | Promo | Beli\n1  | Tinggi   | Ya      | Ada   | Ya\n2  | Tinggi   | Tidak   | Ada   | Ya\n3  | Sedang   | Ya      | Ada   | Ya\n4  | Sedang   | Ya      | Tidak | Ya\n5  | Rendah   | Tidak   | Tidak | Tidak\n6  | Rendah   | Ya      | Tidak | Tidak\n7  | Sedang   | Tidak   | Tidak | Tidak\n8  | Rendah   | Tidak   | Ada   | Tidak\n\nDomain kategori tiap fitur:\n- Anggaran: {Tinggi, Sedang, Rendah} (K = 3)\n- Pelajar : {Ya, Tidak} (K = 2)\n- Promo   : {Ada, Tidak} (K = 2)\n\nAkan diklasifikasikan data uji baru X = (Anggaran = Tinggi, Pelajar = Ya, Promo = Tidak).\na. Hitung probabilitas Prior P(Beli = Ya) dan P(Beli = Tidak).\nb. Jelaskan mengapa Laplace Smoothing (alpha = 1) diperlukan pada data uji X, lalu hitung seluruh nilai Likelihood bersyarat untuk kelas Ya dan Tidak menggunakan Laplace Smoothing (alpha = 1).\nc. Hitung skor tak ternormalisasi serta probabilitas Posterior P(Ya | X) dan P(Tidak | X), lalu tentukan kelas prediksi untuk X.\nc. (Teori KPR) Bandingkan Naive Bayes (Model Generatif) dengan Logistic Regression / Neural Network (Model Diskriminatif) dari sisi distribusi peluang yang dimodelkan dan kemampuan menghasilkan data baru.",
          "answer": "a. Probabilitas Prior (N = 8):\n   - Jumlah kelas Ya    = 4 -> P(Ya)    = 4 / 8 = 0.5\n   - Jumlah kelas Tidak = 4 -> P(Tidak) = 4 / 8 = 0.5\n\nb. Alasan Laplace Smoothing & Hitungan Likelihood (alpha = 1):\n   Pada kelas Beli = Tidak, nilai Anggaran = Tinggi tidak pernah muncul (frekuensi = 0). Tanpa Laplace Smoothing, P(Anggaran=Tinggi | Tidak) = 0 sehingga seluruh hasil kali likelihood kelas Tidak langsung menjadi 0 (zero-frequency problem).\n   Rumus Laplace Smoothing: P(X_i = v | C) = (count(v, C) + 1) / (count(C) + K_i).\n\n   Untuk kelas Beli = Ya (count = 4):\n   - P(Anggaran=Tinggi | Ya) = (2 + 1) / (4 + 3) = 3 / 7 ≈ 0.4286\n   - P(Pelajar=Ya      | Ya) = (3 + 1) / (4 + 2) = 4 / 6 = 2 / 3 ≈ 0.6667\n   - P(Promo=Tidak     | Ya) = (1 + 1) / (4 + 2) = 2 / 6 = 1 / 3 ≈ 0.3333\n\n   Untuk kelas Beli = Tidak (count = 4):\n   - P(Anggaran=Tinggi | Tidak) = (0 + 1) / (4 + 3) = 1 / 7 ≈ 0.1429\n   - P(Pelajar=Ya      | Tidak) = (1 + 1) / (4 + 2) = 2 / 6 = 1 / 3 ≈ 0.3333\n   - P(Promo=Tidak     | Tidak) = (3 + 1) / (4 + 2) = 4 / 6 = 2 / 3 ≈ 0.6667\n\nc. Skor Posterior & Keputusan Prediksi:\n   - Skor(Ya)    = P(Ya) * (3/7) * (2/3) * (1/3)\n                 = (1/2) * (6 / 63) = 6 / 126 = 1 / 21 ≈ 0.047619\n   - Skor(Tidak) = P(Tidak) * (1/7) * (1/3) * (2/3)\n                 = (1/2) * (2 / 63) = 2 / 126 = 1 / 63 ≈ 0.015873\n\n   Normalisasi dengan Evidence P(X) = Skor(Ya) + Skor(Tidak) = (3/63) + (1/63) = 4/63 ≈ 0.063492:\n   - P(Ya    | X) = (3/63) / (4/63) = 3 / 4 = 0.7500 (75.00%)\n   - P(Tidak | X) = (1/63) / (4/63) = 1 / 4 = 0.2500 (25.00%)\n\n   Keputusan: Karena P(Ya | X) = 0.75 > P(Tidak | X) = 0.25, maka data uji X diprediksi sebagai Beli = Ya.\n\nc. Generatif vs Diskriminatif:\n   - Naive Bayes (Generatif) memodelkan P(X, Y) = P(X|Y)P(Y), mampu melakukan sampling/generate data baru, dan cenderung stabil pada dataset kecil.\n   - Logistic Regression / NN (Diskriminatif) langsung memodelkan P(Y|X) (batas keputusan), tidak bisa men-generate data baru, tetapi biasanya lebih akurat saat dataset besar karena tidak perlu asumsi independensi fitur."
        },
        {
          "no": 4,
          "points": 20,
          "title": "[YHY] Decision Tree CART (Gini Impurity) & Pre/Post-Pruning",
          "prompt": "[Bobot 20 Poin — Decision Tree CART (Gini Impurity) & Pre-Pruning vs Post-Pruning]\nDiberikan ringkasan 10 data latih deteksi email Spam (5 Spam, 5 Bukan Spam) dengan dua atribut biner kandidat:\n1. Atribut TautanMencurigakan:\n   - Ya    : 5 data (4 Spam, 1 Bukan Spam)\n   - Tidak : 5 data (1 Spam, 4 Bukan Spam)\n2. Atribut Lampiran:\n   - Ada   : 6 data (4 Spam, 2 Bukan Spam)\n   - Tidak : 4 data (1 Spam, 3 Bukan Spam)\n\na. (12 poin) Hitung Gini Impurity pada simpul Root, lalu hitung Weighted Gini Impurity untuk pemecahan berdasarkan TautanMencurigakan dan Lampiran. Tentukan atribut mana yang dipilih oleh algoritma CART sebagai pemecah terbaik beserta alasannya.\nb. (8 poin) Jelaskan perbedaan antara Pre-Pruning dan Post-Pruning pada Decision Tree (meliputi waktu pelaksanaan, mekanisme kerja, serta kelebihan dan risikonya masing-masing).",
          "answer": "a. Perhitungan Gini Impurity (CART):\n   Rumus: Gini(S) = 1 - sum_i (p_i)^2.\n\n   1. Gini pada Root S (N = 10: 5 Spam, 5 Bukan Spam):\n      Gini(S) = 1 - [ (5/10)^2 + (5/10)^2 ]\n              = 1 - (0.25 + 0.25) = 0.5000\n\n   2. Pemecahan berdasarkan TautanMencurigakan:\n      - Cabang Ya (5 data: 4 Spam, 1 Bukan):\n        Gini(Ya) = 1 - [ (4/5)^2 + (1/5)^2 ] = 1 - (0.64 + 0.04) = 0.3200\n      - Cabang Tidak (5 data: 1 Spam, 4 Bukan):\n        Gini(Tidak) = 1 - [ (1/5)^2 + (4/5)^2 ] = 1 - (0.04 + 0.64) = 0.3200\n      - Gini_split(TautanMencurigakan)\n        = (5/10)(0.3200) + (5/10)(0.3200) = 0.1600 + 0.1600 = 0.3200\n      - Penurunan Gini (Delta Gini) = 0.5000 - 0.3200 = 0.1800\n\n   3. Pemecahan berdasarkan Lampiran:\n      - Cabang Ada (6 data: 4 Spam, 2 Bukan):\n        Gini(Ada) = 1 - [ (4/6)^2 + (2/6)^2 ] = 1 - (16/36 + 4/36) = 16/36 ≈ 0.4444\n      - Cabang Tidak (4 data: 1 Spam, 3 Bukan):\n        Gini(Tidak) = 1 - [ (1/4)^2 + (3/4)^2 ] = 1 - (1/16 + 9/16) = 6/16 = 0.3750\n      - Gini_split(Lampiran)\n        = (6/10)(16/36) + (4/10)(6/16)\n        = (4/15) + (3/20) = 16/60 + 9/60 = 25/60 = 5/12 ≈ 0.4167\n      - Penurunan Gini (Delta Gini) = 0.5000 - 0.4167 = 0.0833\n\n   Pemecah Terbaik CART:\n   Algoritma CART memilih atribut TautanMencurigakan karena menghasilkan Weighted Gini Impurity lebih kecil (0.3200 < 0.4167), yang berarti penurunan ketidakmurnian paling besar.\n\nb. Perbedaan Pre-Pruning dan Post-Pruning:\n   1. Pre-Pruning (Early Stopping):\n      - Waktu & Mekanisme: Dilakukan SAAT pohon sedang dibangun dengan menghentikan pemecahan cabang lebih awal apabila syarat berhenti terpenuhi (misalnya max_depth tercapai, jumlah sampel simpul < min_samples_split, atau penurunan Gini/Gain di bawah ambang batas).\n      - Kelebihan: Lebih cepat dan hemat komputasi karena pohon tidak ditumbuhkan penuh.\n      - Risiko: Horizon effect / underfitting, yakni berhenti terlalu dini sehingga melewatkan kombinasi pemecahan bagus di level lebih dalam.\n\n   2. Post-Pruning:\n      - Waktu & Mekanisme: Dilakukan SETELAH pohon ditumbuhkan hingga maksimal/murni, lalu cabang atau subtree yang tidak meningkatkan performa pada validation set (atau berdasarkan cost-complexity pruning) dipangkas dan diubah menjadi simpul daun.\n      - Kelebihan: Umumnya menghasilkan generalisasi lebih baik karena mengevaluasi struktur pohon secara menyeluruh dan menghindari horizon effect.\n      - Risiko: Biaya komputasi dan waktu pelatihan lebih tinggi karena harus membangun pohon penuh terlebih dahulu."
        },
        {
          "no": 5,
          "points": 20,
          "title": "[YHY + KPR] Neural Network (Forward + Backprop Sigmoid) & Teori Deep Learning",
          "prompt": "[Bobot 20 Poin — Neural Network (Forward + Backprop dengan Bias) & Parameter CNN hingga Dense]\na. (12 poin) Diberikan MLP 2 input -> 1 hidden (h) -> 1 output (y) dengan aktivasi Sigmoid dan Loss MSE E = 1/2 * (y - t)^2:\n   Input: x1 = 1.0, x2 = 0.4; Target: t = 1.0; Learning rate: eta = 0.5\n   Bobot & bias awal: w1 = 0.5, w2 = -0.5, b_h = 0.2, w_ho = 0.8, b_o = 0.1\n   (Bantuan: e^-0.5 = 0.6065, e^-0.5980 = 0.5499)\n   Hitung 1 iterasi Forward Pass (z_h, a_h, z_o, y, E) dan Backpropagation untuk memperoleh bobot & bias baru (w_ho, b_o, w1, w2, b_h) hingga 4 angka di belakang koma.\n\nb. (8 poin — Teori Deep Learning) Jelaskan secara konseptual:\n   (i) Perbedaan arsitektur dan jenis data yang cocok untuk CNN, RNN/LSTM, dan Transformer.\n   (ii) Perbedaan fungsi Batch Normalization dan Regularisasi L2 (Weight Decay) dalam melatih Deep Neural Network.",
          "answer": "a. Forward Pass & Backpropagation (4 desimal):\n   1. Forward Pass:\n      - z_h = w1*x1 + w2*x2 + b_h = (0.5)(1.0) + (-0.5)(0.4) + 0.2 = 0.5 - 0.2 + 0.2 = 0.5000\n      - a_h = 1 / (1 + e^-0.5) = 1 / (1 + 0.6065) = 0.6225\n      - z_o = w_ho*a_h + b_o = (0.8)(0.6225) + 0.1 = 0.4980 + 0.1 = 0.5980\n      - y   = 1 / (1 + e^-0.5980) = 1 / (1 + 0.5499) = 0.6452\n      - E   = 0.5 * (y - t)^2 = 0.5 * (0.6452 - 1.0)^2 = 0.5 * (-0.3548)^2 = 0.0629\n\n   2. Backpropagation — Output Layer:\n      - delta_o  = (y - t) * y * (1 - y)\n                 = (0.6452 - 1.0) * 0.6452 * 0.3548 = -0.0812\n      - dE/dw_ho = delta_o * a_h = (-0.0812)(0.6225) = -0.0505 (eksak: -0.0506)\n      - w_ho_baru = 0.8 - 0.5(-0.0505) = 0.8 + 0.0253 = 0.8253\n      - b_o_baru  = 0.1 - 0.5(-0.0812) = 0.1 + 0.0406 = 0.1406\n\n   3. Backpropagation — Hidden Layer:\n      - delta_h = (delta_o * w_ho) * a_h * (1 - a_h)\n                = (-0.0812 * 0.8) * 0.6225 * 0.3775 = -0.0153\n      - dE/dw1  = delta_h * x1 = (-0.0153)(1.0) = -0.0153\n      - dE/dw2  = delta_h * x2 = (-0.0153)(0.4) = -0.0061\n      - w1_baru  = 0.5  - 0.5(-0.0153) = 0.5077 (eksak tanpa pembulatan antara: 0.5076)\n      - w2_baru  = -0.5 - 0.5(-0.0061) = -0.4969\n      - b_h_baru = 0.2  - 0.5(-0.0153) = 0.2077 (eksak tanpa pembulatan antara: 0.2076)\n      (Catatan: karena y < t, gradien bernilai negatif sehingga bobot w_ho, w1, w2 dan bias meningkat untuk menaikkan prediksi y mendekati 1.0.)\n\nb. Teori Deep Learning (8 poin):\n   (i) CNN cocok untuk data grid/spasial (citra) karena filter konvolusi menangkap pola lokal; RNN/LSTM cocok untuk data sekuensial/time-series karena mempertahankan state antar langkah waktu (LSTM memakai cell state + 3 gate); Transformer memakai Self-Attention sehingga memproses seluruh urutan secara paralel dan unggul menangkap dependensi jarak jauh (NLP/LLM).\n   (ii) Batch Normalization menormalkan distribusi aktivasi tiap mini-batch agar training lebih stabil dan cepat konvergen; Regularisasi L2 menambahkan penalti kuadrat bobot pada fungsi loss agar bobot tetap kecil dan model tidak overfitting.\n\n\n   1. Conv2D (16 filter 3 x 3, C_in = 3, P = 1, S = 1):\n      - Dimensi spasial: floor((32 - 3 + 2*1) / 1) + 1 = 32 -> output: 32 x 32 x 16\n      - Parameter = ((3 * 3 * 3) + 1) * 16 = 28 * 16 = 448 parameter\n   2. MaxPooling2D (2 x 2, P = 0, S = 2):\n      - Dimensi spasial: floor((32 - 2 + 0) / 2) + 1 = 16 -> output: 16 x 16 x 16\n      - Parameter = 0 parameter\n   3. Flatten -> Dense (10 neuron):\n      - Dimensi vektor Flatten = 16 * 16 * 16 = 4.096 fitur\n      - Output Dense = 10 neuron\n      - Parameter Dense = (4.096 + 1) * 10 = 4.097 * 10 = 40.970 parameter\n   4. Total Parameter Jaringan:\n      - Total = 448 + 0 + 40.970 = 41.418 parameter"
        }
      ]
    },
    {
      "id": "ai-written-4",
      "title": "Paket Simulasi Tertulis 4: Try-Out Akhir Full UAS — YHY & KPR (120 Menit · 100 Poin)",
      "subtitle": "Simulasi penuh 120 menit sesuai pola YHY (BN 5 Node, ID3) + KPR (FOL Chaining, Soundness/Completeness, Generatif vs Diskriminatif & Teori DL)",
      "durationSec": 7200,
      "tasks": [
        {
          "no": 1,
          "points": 20,
          "title": "[KPR] Tabel Benar/Salah + Penjelasan Singkat (5 Pernyataan)",
          "prompt": "[Bobot 20 Poin — Tabel Benar/Salah + Penjelasan Singkat (5 Pernyataan)]\nTentukan BENAR (B) atau SALAH (S) untuk setiap pernyataan berikut beserta alasan singkatnya (4 poin/nomor):\n1. Jika terdapat banyak sekali fakta awal namun hanya satu pertanyaan spesifik yang ingin dibuktikan, Forward Chaining umumnya lebih fokus dan efisien daripada Backward Chaining.\n2. Dua peubah acak X dan Y yang saling bebas secara marginal (P(X, Y) = P(X)P(Y)) pasti tetap saling bebas secara bersyarat terhadap variabel Z apa pun.\n3. Fenomena Explaining Away pada struktur Converging (A -> B <- C) berarti bahwa ketika efek B diketahui terjadi, mengetahui penyebab A terjadi akan menurunkan peluang penyebab alternatif C.\n4. Menambahkan regularisasi L2 (Weight Decay) pada fungsi loss Neural Network berfungsi memperbesar bobot dominan agar model semakin cepat menghafal data latih.\n5. Dibandingkan LSTM yang memiliki 3 gate (forget, input, output) dan cell state terpisah, GRU menyederhanakan arsitektur menjadi 2 gate (update dan reset), sedangkan Transformer menghilangkan recurrence sepenuhnya dengan mekanisme Self-Attention.",
          "answer": "1. SALAH (S)\n   Alasan: Ketika hanya ada satu goal/query spesifik, Backward Chaining (goal-driven) jauh lebih fokus karena hanya menelusuri aturan yang relevan dengan goal tersebut. Forward Chaining (data-driven) berisiko menurunkan banyak fakta baru yang tidak relevan dengan pertanyaan.\n\n2. SALAH (S)\n   Alasan: Kebebasan marginal tidak menjamin kebebasan bersyarat. Contoh klasiknya adalah collider (X -> Z <- Y): X dan Y bebas secara marginal saat Z tidak diamati, tetapi menjadi saling bergantung (dependen) begitu Z diamati.\n\n3. BENAR (B)\n   Alasan: Jika efek bersama B sudah diamati dan penyebab A ternyata benar-benar terjadi, maka A sudah cukup menjelaskan munculnya B sehingga kebutuhan akan penjelasan dari penyebab alternatif C berkurang (P(C | B, A) < P(C | B)).\n\n4. SALAH (S)\n   Alasan: Regularisasi L2 menambahkan penalti (lambda * sum w^2) yang justru MENEKAN / memperkecil nilai bobot agar tidak terlalu besar, sehingga mengurangi kompleksitas model dan mencegah overfitting (bukan memperbesar bobot untuk menghafal data).\n\n5. BENAR (B)\n   Alasan: GRU menggabungkan cell state dan hidden state serta hanya memakai reset gate dan update gate sehingga lebih ringkas dari LSTM, sementara Transformer memproses seluruh token secara paralel memakai Self-Attention tanpa loop sekuensial RNN."
        },
        {
          "no": 2,
          "points": 20,
          "title": "[KPR] Translasi FOL, Tracing Forward/Backward Chaining & Soundness/Completeness",
          "prompt": "[Bobot 20 Poin — Translasi 4 Kalimat Kompleks <-> FOL & Forward/Backward Chaining]\na. (10 poin) Lakukan translasi dua arah berikut (gunakan predikat Mhs(x), Matkul(y), Ambil(x, y), Lulus(x, y), Dosen(x), Ajar(x, y)):\n   1. Bahasa alami -> FOL: \"Tidak ada mahasiswa yang lulus semua mata kuliah.\"\n   2. Bahasa alami -> FOL: \"Setiap mahasiswa mengambil minimal satu mata kuliah yang diajar oleh Pak Hadi.\"\n   3. FOL -> Bahasa alami: forall x (Dosen(x) => exists y (Matkul(y) ^ Ajar(x, y)))\n   4. FOL -> Bahasa alami: exists x (Mhs(x) ^ forall y (Ambil(x, y) => Lulus(x, y)))\n\nb. (10 poin) Diberikan basis aturan Horn berikut:\n   Fakta awal: F1: Demam, F2: Batuk, F3: KontakErat\n   Aturan:\n   - R1: Demam ^ Batuk => InfeksiSaluran\n   - R2: InfeksiSaluran ^ KontakErat => RisikoTinggi\n   - R3: RisikoTinggi => TesLab\n   - R4: Demam ^ Ruam => Alergi\n\n   Lakukan tracing langkah demi langkah untuk membuktikan goal \"TesLab\" menggunakan:\n   1. Forward Chaining (mulai dari fakta awal).\n   2. Backward Chaining (mulai dari goal TesLab).\nc. (Teori KPR) Jelaskan mengapa Forward Chaining dan Backward Chaining bersifat Sound dan Complete untuk basis pengetahuan berbentuk Definite/Horn Clauses.",
          "answer": "a. Translasi Dua Arah FOL:\n   1. \"Tidak ada mahasiswa yang lulus semua mata kuliah\":\n      ~exists x (Mhs(x) ^ forall y (Matkul(y) => Lulus(x, y)))\n      (Bentuk ekuivalen: forall x (Mhs(x) => exists y (Matkul(y) ^ ~Lulus(x, y))))\n\n   2. \"Setiap mahasiswa mengambil minimal satu mata kuliah yang diajar oleh Pak Hadi\":\n      forall x (Mhs(x) => exists y (Matkul(y) ^ Ajar(Hadi, y) ^ Ambil(x, y)))\n\n   3. forall x (Dosen(x) => exists y (Matkul(y) ^ Ajar(x, y))):\n      \"Setiap dosen mengajar minimal satu mata kuliah.\"\n\n   4. exists x (Mhs(x) ^ forall y (Ambil(x, y) => Lulus(x, y))):\n      \"Ada minimal satu mahasiswa yang lulus pada semua mata kuliah yang diambilnya.\"\n\nb. Tracing Forward Chaining & Backward Chaining (Goal: TesLab):\n   1. Forward Chaining (Data-Driven):\n      - Fakta awal: { Demam, Batuk, KontakErat }\n      - Iterasi 1: Cek aturan yang seluruh premisnya terpenuhi.\n        * R1 (Demam ^ Batuk) terpenuhi -> tambahkan fakta baru: InfeksiSaluran.\n        * R4 (Demam ^ Ruam) tidak terpenuhi karena Ruam belum ada.\n        Fakta sekarang: { Demam, Batuk, KontakErat, InfeksiSaluran }.\n      - Iterasi 2:\n        * R2 (InfeksiSaluran ^ KontakErat) terpenuhi -> tambahkan fakta baru: RisikoTinggi.\n        Fakta sekarang: { Demam, Batuk, KontakErat, InfeksiSaluran, RisikoTinggi }.\n      - Iterasi 3:\n        * R3 (RisikoTinggi) terpenuhi -> tambahkan fakta baru: TesLab.\n      - Goal \"TesLab\" ditemukan pada himpunan fakta -> TERBUKTI.\n\n   2. Backward Chaining (Goal-Driven):\n      - Goal awal: TesLab (bukan fakta awal). Cari aturan berkonsekuen TesLab -> R3.\n      - Sub-goal 1: RisikoTinggi (dari R3). Cari aturan -> R2.\n      - Sub-goal 2: InfeksiSaluran DAN KontakErat (dari R2).\n        * InfeksiSaluran bukan fakta -> cari aturan -> R1 -> sub-goal: Demam DAN Batuk.\n          - Demam ada di F1 (TERPENUHI).\n          - Batuk ada di F2 (TERPENUHI).\n          => InfeksiSaluran TERBUKTI.\n        * KontakErat ada di F3 (TERPENUHI).\n        => RisikoTinggi TERBUKTI.\n      - Karena RisikoTinggi terbukti, R3 terpenuhi -> Goal \"TesLab\" TERBUKTI.\n      (Catatan: R4 tidak pernah diperiksa pada Backward Chaining karena konsekuennya Alergi tidak relevan dengan goal.)\n\nc. Soundness & Completeness Chaining pada Horn Clauses:\n   - Sound karena setiap langkah memakai Generalized Modus Ponens yang truth-preserving.\n   - Complete untuk Definite/Horn Clauses karena aturan Horn memiliki tepat satu literal positif sehingga tidak memerlukan pemecahan kasus disjungtif (case analysis); semua fakta yang entailed pasti tercapai dalam langkah berhingga."
        },
        {
          "no": 3,
          "points": 20,
          "title": "[YHY] Bayesian Network Klasik 5 Node (Alarm) & Uji d-Separation",
          "prompt": "[Bobot 20 Poin — Bayesian Network 5 Node (Burglary-Earthquake-Alarm-JohnCalls-MaryCalls)]\nDiberikan DAG Bayesian Network klasik 5 node:\nB -> A, E -> A, A -> J, A -> M\n(B = Burglary, E = Earthquake, A = Alarm, J = JohnCalls, M = MaryCalls).\n\nDiketahui CPT:\n- P(B=T) = 0.001, P(E=T) = 0.002\n- P(A=T | B=T, E=T) = 0.95 | P(A=T | B=T, E=F) = 0.94\n- P(A=T | B=F, E=T) = 0.29 | P(A=T | B=F, E=F) = 0.001\n- P(J=T | A=T) = 0.90      | P(J=T | A=F) = 0.05\n- P(M=T | A=T) = 0.70      | P(M=T | A=F) = 0.01\n\na. (4 poin) Tuliskan faktorisasi Joint Probability P(B, E, A, J, M) berdasarkan struktur DAG tersebut.\nb. (8 poin) Hitunglah:\n   1. P(B=F, E=F, A=T, J=T, M=T) (peluang alarm berbunyi dan keduanya menelepon padahal tidak ada pencuri maupun gempa).\n   2. P(J=T | B=T, E=F) (peluang John menelepon jika diketahui ada pencuri tetapi tidak ada gempa).\nc. (8 poin) Uji ketiga query d-Separation berikut (Independen atau Dependen) beserta penjelasan jalurnya:\n   1. Apakah B bebas dari E jika tidak ada evidence (B _|_ E | {})?\n   2. Apakah B bebas dari E jika diketahui John menelepon (B _|_ E | {J})?\n   3. Apakah J bebas dari M jika diketahui status Alarm (J _|_ M | {A})?",
          "answer": "a. Faktorisasi Joint Probability:\n   P(B, E, A, J, M) = P(B) * P(E) * P(A | B, E) * P(J | A) * P(M | A)\n\nb. Perhitungan Probabilitas dari CPT:\n   1. P(B=F, E=F, A=T, J=T, M=T):\n      = P(B=F) * P(E=F) * P(A=T | B=F, E=F) * P(J=T | A=T) * P(M=T | A=T)\n      = (1 - 0.001) * (1 - 0.002) * 0.001 * 0.90 * 0.70\n      = 0.999 * 0.998 * 0.001 * 0.63\n      = 0.997002 * 0.00063\n      = 0.00062811 (sekitar 0.0628%)\n\n   2. P(J=T | B=T, E=F) — marginalisasi atas variabel A (A=T dan A=F):\n      Diketahui P(A=T | B=T, E=F) = 0.94, sehingga P(A=F | B=T, E=F) = 0.06.\n      P(J=T | B=T, E=F)\n      = P(J=T | A=T) * P(A=T | B=T, E=F) + P(J=T | A=F) * P(A=F | B=T, E=F)\n      = (0.90 * 0.94) + (0.05 * 0.06)\n      = 0.8460 + 0.0030 = 0.8490 (84.90%)\n\nc. Uji 3 Query d-Separation:\n   1. B _|_ E | {} -> INDEPENDEN (Terblokir).\n      Penjelasan: Jalur satu-satunya adalah B -> A <- E yang merupakan struktur Converging (V-structure) dengan collider A. Karena A maupun keturunannya (J, M) tidak diamati, jalur terblokir sehingga B dan E saling bebas secara marginal.\n\n   2. B _|_ E | {J} -> DEPENDEN (Terbuka).\n      Penjelasan: Pada jalur Converging B -> A <- E, simpul J adalah keturunan (descendant) dari collider A. Ketika J diamati, jalur melalui collider A menjadi terbuka sehingga B dan E menjadi saling bergantung (intercausal / explaining away).\n\n   3. J _|_ M | {A} -> INDEPENDEN (Terblokir).\n      Penjelasan: Jalur J <- A -> M adalah struktur Diverging dengan penyebab bersama A. Karena simpul A diamati, jalur antara J dan M terblokir sehingga J dan M saling bebas bersyarat diberikan A."
        },
        {
          "no": 4,
          "points": 20,
          "title": "[YHY] Decision Tree ID3 Multi-Level (Dataset 8 Baris Beasiswa)",
          "prompt": "[Bobot 20 Poin — Decision Tree ID3 Lengkap (Seleksi Beasiswa, 8 Baris)]\nDiberikan 8 data latih seleksi beasiswa (target Lulus = {Ya, Tidak}):\nNo | IPK    | Prestasi | Lulus\n1  | Tinggi | Ada      | Ya\n2  | Tinggi | Ada      | Ya\n3  | Tinggi | Tidak    | Ya\n4  | Tinggi | Tidak    | Ya\n5  | Sedang | Ada      | Ya\n6  | Sedang | Tidak    | Tidak\n7  | Sedang | Tidak    | Tidak\n8  | Sedang | Tidak    | Tidak\n\n(Bantuan Entropy: H(5,3) = 0.9544, H(1,3) = 0.8113, H(2,3) = 0.9710)\n\na. Hitung Entropy pada simpul Root S.\nb. Hitung Information Gain untuk atribut IPK dan atribut Prestasi pada Level 1, lalu tentukan Root Node.\nc. Lanjutkan pemecahan cabang yang belum murni pada Level 2 hingga semua daun murni, lalu gambarkan pohon keputusan lengkapnya.",
          "answer": "a. Entropy Root S (N = 8: 5 Ya, 3 Tidak):\n   H(S) = - (5/8) * log2(5/8) - (3/8) * log2(3/8)\n        = H(5, 3) = 0.9544\n\nb. Information Gain Level 1 & Pemilihan Root Node:\n   1. Atribut IPK:\n      - IPK = Tinggi (No. 1–4: 4 Ya, 0 Tidak) => H(4, 0) = 0 (murni Ya)\n      - IPK = Sedang (No. 5–8: 1 Ya, 3 Tidak) => H(1, 3) = 0.8113\n      - Gain(S, IPK) = 0.9544 - [ (4/8)(0) + (4/8)(0.8113) ]\n                     = 0.9544 - 0.40565 = 0.5488\n\n   2. Atribut Prestasi:\n      - Prestasi = Ada   (No. 1, 2, 5: 3 Ya, 0 Tidak)       => H(3, 0) = 0 (murni Ya)\n      - Prestasi = Tidak (No. 3, 4, 6, 7, 8: 2 Ya, 3 Tidak) => H(2, 3) = 0.9710\n      - Gain(S, Prestasi) = 0.9544 - [ (3/8)(0) + (5/8)(0.9710) ]\n                          = 0.9544 - 0.6069 = 0.3475\n\n   Root Node terpilih: IPK, karena memiliki Information Gain terbesar (0.5488 > 0.3475).\n   - Cabang IPK = Tinggi sudah murni (4 Ya, 0 Tidak) -> simpul daun: Ya.\n   - Cabang IPK = Sedang masih campuran (1 Ya, 3 Tidak; H = 0.8113) -> lanjut Level 2.\n\nc. Pemecahan Level 2 (Subset IPK = Sedang: No. 5–8) & Pohon Keputusan:\n   Atribut tersisa adalah Prestasi:\n   - Prestasi = Ada   (No. 5: 1 Ya, 0 Tidak)    => H = 0 (murni Ya)\n   - Prestasi = Tidak (No. 6–8: 0 Ya, 3 Tidak)  => H = 0 (murni Tidak)\n   - Gain(S_Sedang, Prestasi) = 0.8113 - [ (1/4)(0) + (3/4)(0) ] = 0.8113.\n\n   Seluruh cabang kini sudah murni (Entropy = 0).\n\n   GAMBAR POHON KEPUTUSAN:\n                  [ IPK ]\n                  /     \\\n         Tinggi  /       \\ Sedang\n                /         \\\n             ( Ya )   [ Prestasi ]\n                       /        \\\n                 Ada  /          \\ Tidak\n                     /            \\\n                  ( Ya )       ( Tidak )"
        },
        {
          "no": 5,
          "points": 20,
          "title": "[KPR] Teori Model Generatif vs Diskriminatif & Pemetaan Arsitektur Deep Learning",
          "prompt": "[Bobot 20 Poin — Deep Learning: Dimensi & Parameter Conv2D (P=1, S=2) & Pemetaan Arsitektur]\na. (10 poin — Teori KPR) Jelaskan perbedaan Model Generatif dan Model Diskriminatif (rumus peluang yang dipelajari, cara kerja, kelebihan/kekurangan), lalu klasifikasikan: Naive Bayes, Bayesian Network, GAN, VAE, Decision Tree, CNN, dan MLP!\n\nb. (10 poin) Petakan masing-masing dari 5 kasus dunia nyata berikut ke arsitektur Deep Learning yang paling tepat (pilih tepat satu dari: CNN, LSTM, Autoencoder, GAN, atau Transformer) beserta alasan teknis singkat (2 poin/kasus):\n   1. Deteksi tumor paru-paru pada citra medis X-Ray beresolusi tinggi.\n   2. Prediksi beban listrik per jam selama 7 hari ke depan dari data sensor time-series historis.\n   3. Menghilangkan derau (denoising) dan mendeteksi anomali transaksi dari data tanpa label melalui rekonstruksi representasi laten.\n   4. Menghasilkan citra wajah sintetis fotorealistik baru melalui persaingan jaringan pembuat dan pembeda.\n   5. Mesin penerjemah bahasa dan chatbot berskala besar yang memproses konteks kalimat panjang secara paralel.",
          "answer": "a. Model Generatif vs Model Diskriminatif (10 poin):\n   - Generatif memodelkan distribusi gabungan P(X, Y) (atau P(X|Y) dan P(Y)), memahami proses pembentukan data, mampu membuat sampel baru, lebih kuat pada data sedikit/missing value. Contoh: Naive Bayes, Bayesian Network, GAN, VAE.\n   - Diskriminatif langsung memodelkan P(Y|X) atau batas keputusan antar kelas, tidak bisa men-generate data baru, tetapi umumnya memberi akurasi klasifikasi lebih tinggi pada data besar. Contoh: Decision Tree, CNN, MLP.\n\nb. Pemetaan 5 Kasus Nyata ke Arsitektur Deep Learning:\n   1. CNN (Convolutional Neural Network):\n      Alasan: Data berupa citra 2D dengan struktur spasial lokal. Operasi konvolusi (parameter sharing) dan pooling mengekstrak fitur tepi, tekstur, hingga pola organ secara hierarkis dan invarian terhadap translasi kecil.\n\n   2. LSTM (Long Short-Term Memory):\n      Alasan: Data berupa deret waktu (time-series) sekuensial. Mekanisme cell state serta forget, input, dan output gate pada LSTM mampu menjaga ketergantungan temporal jangka panjang sekaligus mengatasi vanishing gradient RNN standar.\n\n   3. Autoencoder:\n      Alasan: Bekerja secara unsupervised dengan mengompresi input ke latent space (Encoder) lalu merekonstruksinya kembali (Decoder). Sangat cocok untuk denoising dan deteksi anomali (data anomali menghasilkan reconstruction error tinggi).\n\n   4. GAN (Generative Adversarial Network):\n      Alasan: Terdiri dari Generator yang menghasilkan data sintetis dan Discriminator yang membedakan data asli vs palsu dalam permainan minimax adversarial, sehingga mampu mensintesis citra baru yang sangat realistis.\n\n   5. Transformer:\n      Alasan: Menggunakan mekanisme Self-Attention (dan Multi-Head Attention) untuk menangkap relasi antar token jarak jauh secara langsung dan memproses seluruh sekuens secara paralel, menjadikannya fondasi model bahasa modern (LLM) dan penerjemahan."
        }
      ]
    },
    {
      "id": "ai-written-5",
      "title": "Paket Simulasi Tertulis 5: Bocoran UAS 2025 — YHY (4 Hitungan) + KPR (Teori & Inference) (120 Menit · 100 Poin)",
      "subtitle": "Mengikuti persis struktur UAS 2025 (soal No. 1 Jagung Naive Bayes asli) + bocoran kating (4 hitungan YHY + teori KPR & Deep Learning)",
      "durationSec": 7200,
      "tasks": [
        {
          "no": 1,
          "points": 20,
          "title": "[YHY] Statistical Inference — Naive Bayes + Laplace Smoothing (Soal Asli No. 1 UAS 2025)",
          "prompt": "Suatu sistem pertanian cerdas ingin memprediksi apakah tanaman jagung akan tumbuh baik (Good) atau tidak baik (Poor) berdasarkan 3 kondisi lingkungan berikut (Table 1 UAS 2025):\n\nNo | Curah Hujan | pH Tanah | Suhu   | Klasifikasi\n1  | Tinggi      | Asam     | Dingin | Poor\n2  | Rendah      | Netral   | Panas  | Good\n3  | Sedang      | Netral   | Normal | Good\n4  | Rendah      | Asam     | Normal | Poor\n5  | Sedang      | Netral   | Panas  | Good\n6  | Tinggi      | Asam     | Normal | Poor\n\nGunakan model Naive Bayes dengan Laplace smoothing alpha = 1 untuk menghitung:\n  P(Good | X) dan P(Poor | X)\ndi mana kondisi input adalah:\n  X = (Curah Hujan = Sedang, pH Tanah = Asam, Suhu = Panas).\n\nHitung nilai posterior (ternormalisasi) dan tentukan klasifikasinya (Good atau Poor).",
          "answer": "LANGKAH 1 — Peluang Prior (N = 6 data)\n- Good = 3 baris (No. 2, 3, 5) -> P(Good) = 3/6 = 0.5\n- Poor = 3 baris (No. 1, 4, 6) -> P(Poor) = 3/6 = 0.5\n\nLANGKAH 2 — Jumlah Kategori Unik (K) Tiap Fitur (WAJIB TELITI)\n- Curah Hujan: {Tinggi, Sedang, Rendah} -> K_CH = 3  (penyebut Laplace = 3 + 3 = 6)\n- pH Tanah:    {Asam, Netral}           -> K_pH = 2  (penyebut Laplace = 3 + 2 = 5)\n- Suhu:        {Dingin, Normal, Panas}  -> K_Suhu = 3 (penyebut Laplace = 3 + 3 = 6)\n\nLANGKAH 3 — Likelihood dengan Laplace Smoothing (alpha = 1): P(x_j | c) = (count + 1) / (N_c + K_j)\nUntuk kelas Good (N_Good = 3):\n- P(CH = Sedang | Good)  = (2 + 1) / (3 + 3) = 3/6 = 0.5000\n- P(pH = Asam   | Good)  = (0 + 1) / (3 + 2) = 1/5 = 0.2000\n- P(Suhu = Panas | Good) = (2 + 1) / (3 + 3) = 3/6 = 0.5000\n\nUntuk kelas Poor (N_Poor = 3):\n- P(CH = Sedang | Poor)  = (0 + 1) / (3 + 3) = 1/6 = 0.1667\n- P(pH = Asam   | Poor)  = (3 + 1) / (3 + 2) = 4/5 = 0.8000\n- P(Suhu = Panas | Poor) = (0 + 1) / (3 + 3) = 1/6 = 0.1667\n\nLANGKAH 4 — Skor Unnormalized & Posterior Ternormalisasi\n- Score(Good) = P(Good) * P(Sedang|Good) * P(Asam|Good) * P(Panas|Good)\n              = 0.5 * 0.5 * 0.2 * 0.5 = 0.025000 (atau 1/40)\n- Score(Poor) = P(Poor) * P(Sedang|Poor) * P(Asam|Poor) * P(Panas|Poor)\n              = 0.5 * (1/6) * 0.8 * (1/6) = 0.4 / 36 = 0.011111 (atau 1/90)\n\nTotal Evidence P(X) = 0.025000 + 0.011111 = 0.036111 (atau 13/360)\n\nPosterior ternormalisasi:\n- P(Good | X) = 0.025000 / 0.036111 = 9/13 = 0.6923 (69.23%)\n- P(Poor | X) = 0.011111 / 0.036111 = 4/13 = 0.3077 (30.77%)\n\nKESIMPULAN: Karena P(Good | X) = 0.6923 > P(Poor | X) = 0.3077, klasifikasi tanaman jagung adalah GOOD.\n\n[Rubrik 20 poin: Prior (2) + K_j tepat per fitur termasuk K_pH=2 (4) + Likelihood 6 nilai (6) + Score & Normalisasi Posterior (6) + Kesimpulan (2)]"
        },
        {
          "no": 2,
          "points": 20,
          "title": "[YHY] Bayesian Network — Faktorisasi, Marginalisasi, Inferensi Diagnostic & d-Separation",
          "prompt": "Diberikan Bayesian Network pertanian cerdas dengan 4 node:\n  Hujan (H) -> Kelembaban (K) -> Panen (P)\n  Pupuk (F) -> Panen (P)\n\nTabel Peluang Bersyarat (CPT):\n- P(H=T) = 0.40,  P(F=T) = 0.70\n- P(K=T | H=T) = 0.90,  P(K=T | H=F) = 0.20\n- P(P=T | K=T, F=T) = 0.95,  P(P=T | K=T, F=F) = 0.60\n- P(P=T | K=F, F=T) = 0.70,  P(P=T | K=F, F=F) = 0.20\n\nKerjakan langkah demi langkah:\na. Tuliskan persamaan faktorisasi Joint Probability P(H, F, K, P).\nb. Hitung peluang marginal P(K=T) dan P(P=T).\nc. Hitung peluang diagnostic P(H=T | P=T).\nd. Cek d-separation: (i) Apakah H _|_ P | K? (ii) Apakah K _|_ F | P? Jelaskan pola jalurnya.",
          "answer": "a. Faktorisasi Joint Probability (4 poin):\n   P(H, F, K, P) = P(H) * P(F) * P(K | H) * P(P | K, F)\n\nb. Peluang Marginal P(K=T) dan P(P=T) (6 poin):\n   1) P(K=T) = P(K=T|H=T)P(H=T) + P(K=T|H=F)P(H=F)\n             = (0.90)(0.40) + (0.20)(0.60) = 0.36 + 0.12 = 0.48\n      Maka P(K=F) = 1 - 0.48 = 0.52.\n\n   2) Karena K dan F independen (tidak ada evidence pada P):\n      - P(P=T | K=T) = P(P=T|K=T,F=T)P(F=T) + P(P=T|K=T,F=F)P(F=F)\n                     = (0.95)(0.70) + (0.60)(0.30) = 0.665 + 0.180 = 0.845\n      - P(P=T | K=F) = P(P=T|K=F,F=T)P(F=T) + P(P=T|K=F,F=F)P(F=F)\n                     = (0.70)(0.70) + (0.20)(0.30) = 0.490 + 0.060 = 0.550\n      - P(P=T) = P(P=T|K=T)P(K=T) + P(P=T|K=F)P(K=F)\n               = (0.845)(0.48) + (0.550)(0.52) = 0.4056 + 0.2860 = 0.6916\n\nc. Inferensi Diagnostic P(H=T | P=T) (6 poin):\n   Gunakan Teorema Bayes: P(H=T | P=T) = P(P=T | H=T) * P(H=T) / P(P=T)\n   - Hitung P(P=T | H=T) = P(P=T|K=T)P(K=T|H=T) + P(P=T|K=F)P(K=F|H=T)\n                         = (0.845)(0.90) + (0.550)(0.10) = 0.7605 + 0.0550 = 0.8155\n   - P(H=T | P=T) = (0.8155 * 0.40) / 0.6916 = 0.3262 / 0.6916 = 0.4717 (47.17%)\n\nd. Uji d-Separation (4 poin):\n   (i)  H _|_ P | K -> YA (Independen). Jalur H -> K -> P adalah jalur Linear (Serial); ketika node tengah K diamati, jalur terblokir.\n   (ii) K _|_ F | P -> TIDAK (Dependen). Jalur K -> P <- F adalah jalur Converging (Collider); ketika collider P diamati, jalur justru terbuka (fenomena Explaining Away)."
        },
        {
          "no": 3,
          "points": 20,
          "title": "[YHY] Decision Tree (ID3) — Entropy, Information Gain & Pohon Keputusan",
          "prompt": "Gunakan kembali Table 1 UAS 2025 (6 data: 3 Good, 3 Poor) dari Soal 1:\n1: (Tinggi, Asam, Dingin) -> Poor\n2: (Rendah, Netral, Panas) -> Good\n3: (Sedang, Netral, Normal) -> Good\n4: (Rendah, Asam, Normal) -> Poor\n5: (Sedang, Netral, Panas) -> Good\n6: (Tinggi, Asam, Normal) -> Poor\n\na. Hitung Entropy awal dataset Entropy(S).\nb. Hitung Information Gain untuk ketiga atribut: pH Tanah, Curah Hujan, dan Suhu.\nc. Tentukan atribut mana yang dipilih sebagai Root Node oleh ID3 dan gambarkan pohon keputusan finalnya.",
          "answer": "a. Entropy Awal Dataset S (3 Good, 3 Poor) (3 poin):\n   Entropy(S) = -(3/6)log2(3/6) - (3/6)log2(3/6) = -0.5(-1) - 0.5(-1) = 1.0000\n\nb. Information Gain Tiap Atribut (12 poin):\n   1) Atribut pH Tanah:\n      - Asam   (3 data: 0 Good, 3 Poor -> murni) -> Entropy = 0\n      - Netral (3 data: 3 Good, 0 Poor -> murni) -> Entropy = 0\n      IG(S, pH Tanah) = 1.0000 - [(3/6)(0) + (3/6)(0)] = 1.0000\n\n   2) Atribut Curah Hujan:\n      - Tinggi (2 data: 0 Good, 2 Poor -> murni) -> Entropy = 0\n      - Sedang (2 data: 2 Good, 0 Poor -> murni) -> Entropy = 0\n      - Rendah (2 data: 1 Good, 1 Poor -> 50:50) -> Entropy = 1.0000\n      IG(S, Curah Hujan) = 1.0000 - [(2/6)(0) + (2/6)(0) + (2/6)(1.0000)] = 1 - 0.3333 = 0.6667\n\n   3) Atribut Suhu:\n      - Dingin (1 data: 0 Good, 1 Poor -> murni) -> Entropy = 0\n      - Panas  (2 data: 2 Good, 0 Poor -> murni) -> Entropy = 0\n      - Normal (3 data: 1 Good, 2 Poor):\n        Entropy = -(1/3)log2(1/3) - (2/3)log2(2/3) = 0.5283 + 0.3900 = 0.9183\n      IG(S, Suhu) = 1.0000 - [(1/6)(0) + (2/6)(0) + (3/6)(0.9183)] = 1 - 0.4591 = 0.5409\n\nc. Pemilihan Root Node & Pohon Keputusan (5 poin):\n   Karena IG(pH Tanah) = 1.0000 adalah yang tertinggi, ID3 memilih [pH Tanah] sebagai Root Node.\n   Karena kedua cabang (Asam dan Netral) sudah murni (Entropy = 0), pohon selesai pada kedalaman 1:\n\n          [pH Tanah]\n          /        \\\n      Asam          Netral\n       |              |\n     (Poor)         (Good)"
        },
        {
          "no": 4,
          "points": 20,
          "title": "[YHY] Neural Network — Forward Pass, Loss MSE & Backpropagation (Sigmoid)",
          "prompt": "Diberikan jaringan saraf sederhana (1 input -> 1 hidden neuron -> 1 output neuron) dengan fungsi aktivasi Sigmoid sigma(z) = 1 / (1 + e^(-z)) pada hidden dan output layer:\n- Input x = 1.0, Target y = 1.0, Learning rate eta = 0.5\n- Bobot & bias awal: w1 = 0.4, b1 = 0.1 (input -> hidden); w2 = 0.6, b2 = 0.2 (hidden -> output)\n- Fungsi Loss: E = 1/2 * (y - y_hat)^2\n\nTuliskan langkah lengkap 1 iterasi:\na. Forward Pass: hitung z1, h = sigma(z1), z2, y_hat = sigma(z2), dan Loss E.\nb. Backpropagation Output Layer: hitung dE/dw2, dE/db2, lalu w2_baru dan b2_baru.\nc. Backpropagation Hidden Layer: hitung dE/dw1, dE/db1, lalu w1_baru dan b1_baru.",
          "answer": "a. Forward Pass (6 poin):\n   - Hidden layer:\n     z1 = w1*x + b1 = (0.4)(1.0) + 0.1 = 0.5000\n     h  = sigma(0.5) = 1 / (1 + e^(-0.5)) = 0.6225\n   - Output layer:\n     z2    = w2*h + b2 = (0.6)(0.6225) + 0.2 = 0.3735 + 0.2 = 0.5735\n     y_hat = sigma(0.5735) = 1 / (1 + e^(-0.5735)) = 0.6396\n   - Loss MSE:\n     E = 0.5 * (1.0 - 0.6396)^2 = 0.5 * (0.3604)^2 = 0.0650\n\nb. Backpropagation Output Layer (7 poin):\n   Gunakan Chain Rule: dE/dz2 = -(y - y_hat) * y_hat * (1 - y_hat)\n   - dE/dz2 = -(1.0 - 0.6396) * (0.6396) * (1 - 0.6396)\n            = -0.3604 * 0.6396 * 0.3604 = -0.0831\n   - dE/dw2 = dE/dz2 * h = (-0.0831)(0.6225) = -0.0517\n   - dE/db2 = dE/dz2 = -0.0831\n   - Update bobot & bias output (eta = 0.5):\n     w2_baru = 0.6 - (0.5)(-0.0517) = 0.6259\n     b2_baru = 0.2 - (0.5)(-0.0831) = 0.2415\n\nc. Backpropagation Hidden Layer (7 poin):\n   - dE/dz1 = (dE/dz2 * w2) * h * (1 - h)\n            = (-0.0831 * 0.6) * (0.6225)(0.3775)\n            = (-0.0499)(0.2350) = -0.0117\n   - dE/dw1 = dE/dz1 * x = (-0.0117)(1.0) = -0.0117\n   - dE/db1 = dE/dz1 = -0.0117\n   - Update bobot & bias hidden (eta = 0.5):\n     w1_baru = 0.4 - (0.5)(-0.0117) = 0.4059\n     b1_baru = 0.1 - (0.5)(-0.0117) = 0.1059"
        },
        {
          "no": 5,
          "points": 20,
          "title": "[KPR] Teori Generatif vs Diskriminatif, Soundness & Completeness, Inference FOL & Deep Learning",
          "prompt": "Jawab pertanyaan teori (gaya Bu Karlisa / KPR & Deep Learning) berikut secara sistematis:\na. Jelaskan perbedaan mendasar antara Model Generatif dan Model Diskriminatif (apa yang dimodelkan secara probabilistik, cara kerja, kelebihan masing-masing), lalu kelompokkan: Naive Bayes, Bayesian Network, Decision Tree, Neural Network, GAN, dan CNN.\nb. Jelaskan konsep Soundness dan Completeness dalam algoritma inferensi logika (gunakan notasi KB |- alpha dan KB |= alpha), serta jelaskan status Soundness & Completeness pada Forward/Backward Chaining dan Resolution Refutation di FOL.\nc. (Jaga-jaga hitungan Inference KPR) Diketahui KB: (1) Ax (Rajin(x) => Lulus(x)), (2) Rajin(Budi). Buktikan Lulus(Budi) menggunakan Resolution Refutation (tulis langkah CNF, negasi goal, unifikasi, hingga klausa kosong).\nd. Jelaskan secara konseptual (teori Deep Learning): (i) perbedaan utama Shallow ML vs Deep Learning, (ii) kenapa LSTM lebih baik dari RNN biasa untuk urutan panjang, dan (iii) perbedaan fungsi Dropout saat training vs testing.",
          "answer": "a. Model Generatif vs Model Diskriminatif (6 poin):\n   - Model Generatif memodelkan distribusi gabungan P(X, Y) (atau P(X|Y) dan prior P(Y)), lalu memakai Teorema Bayes untuk mencari P(Y|X). Model ini memahami bagaimana data tiap kelas terbentuk sehingga bisa menghasilkan (generate) sampel baru dan lebih tahan data sedikit/missing value.\n   - Model Diskriminatif langsung memodelkan batas keputusan atau peluang bersyarat P(Y|X) tanpa memodelkan distribusi input P(X). Umumnya akurasi klasifikasi lebih tinggi jika data latih melimpah.\n   - Pengelompokan:\n     * Generatif: Naive Bayes, Bayesian Network, GAN.\n     * Diskriminatif: Decision Tree, Neural Network (MLP), CNN.\n\nb. Soundness & Completeness (5 poin):\n   - Soundness (Truth-Preserving): jika KB |-_i alpha maka KB |= alpha. Artinya algoritma inferensi tidak pernah menurunkan kesimpulan yang salah dari premis yang benar.\n   - Completeness: jika KB |= alpha maka KB |-_i alpha. Artinya setiap kesimpulan benar yang secara logis mengikuti KB pasti dapat ditemukan oleh algoritma tersebut.\n   - Status di FOL:\n     * Forward/Backward Chaining (Modus Ponens): Sound, dan Complete khusus untuk Definite/Horn Clauses (tidak complete untuk FOL umum).\n     * Resolution Refutation: Sound dan Refutation-Complete untuk FOL (pasti menemukan kontradiksi [] jika KB |= alpha; namun semidecidable jika KB |/= alpha).\n\nc. Bukti Resolution Refutation (4 poin):\n   1) Ubah KB ke CNF:\n      (K1) ~Rajin(x) v Lulus(x)\n      (K2) Rajin(Budi)\n   2) Negasikan goal Lulus(Budi):\n      (K3) ~Lulus(Budi)\n   3) Resolusi K1 dan K3 dengan unifikasi {x / Budi}:\n      (K4) ~Rajin(Budi)\n   4) Resolusi K2 dan K4 -> menghasilkan klausa kosong [] (kontradiksi).\n      Kesimpulan: Lulus(Budi) TERBUKTI.\n\nd. Teori Deep Learning (5 poin):\n   (i)  Shallow ML membutuhkan manual feature engineering oleh manusia sebelum klasifikasi; Deep Learning melakukan automatic hierarchical feature extraction langsung dari data mentah lewat banyak layer tersembunyi.\n   (ii) RNN biasa mengalami vanishing/exploding gradient saat memproses urutan panjang sehingga lupa konteks awal; LSTM mengatasinya dengan jalur Cell State dan 3 gerbang (Forget, Input, Output Gate) yang mengatur informasi mana yang disimpan atau dibuang.\n   (iii) Saat training, Dropout mematikan sebagian neuron secara acak untuk mencegah co-adaptation dan overfitting; saat testing/inference, Dropout dinonaktifkan (seluruh neuron aktif dengan skala bobot yang disesuaikan)."
        }
      ]
    },
    {
      "id": "ai-written-top5",
      "title": "Paket Final (TOP 5 Paling Mungkin Keluar) — YHY & KPR (120 Menit · 100 Poin)",
      "subtitle": "Kombinasi 5 soal dengan probabilitas keluar tertinggi: Naive Bayes Laplace UAS 2025, BN 5 Node + d-Separation, ID3 Multi-Level, Backprop Sigmoid, & Teori KPR + Deep Learning",
      "durationSec": 7200,
      "tasks": [
        {
          "no": 1,
          "points": 20,
          "title": "[YHY] Statistical Inference — Naive Bayes + Laplace Smoothing (Soal Asli No. 1 UAS 2025)",
          "prompt": "Suatu sistem pertanian cerdas ingin memprediksi apakah tanaman jagung akan tumbuh baik (Good) atau tidak baik (Poor) berdasarkan 3 kondisi lingkungan berikut (Table 1 UAS 2025):\n\nNo | Curah Hujan | pH Tanah | Suhu   | Klasifikasi\n1  | Tinggi      | Asam     | Dingin | Poor\n2  | Rendah      | Netral   | Panas  | Good\n3  | Sedang      | Netral   | Normal | Good\n4  | Rendah      | Asam     | Normal | Poor\n5  | Sedang      | Netral   | Panas  | Good\n6  | Tinggi      | Asam     | Normal | Poor\n\nGunakan model Naive Bayes dengan Laplace smoothing alpha = 1 untuk menghitung:\n  P(Good | X) dan P(Poor | X)\ndi mana kondisi input adalah:\n  X = (Curah Hujan = Sedang, pH Tanah = Asam, Suhu = Panas).\n\nHitung nilai posterior (ternormalisasi) dan tentukan klasifikasinya (Good atau Poor).",
          "answer": "LANGKAH 1 — Peluang Prior (N = 6 data)\n- Good = 3 baris (No. 2, 3, 5) -> P(Good) = 3/6 = 0.5\n- Poor = 3 baris (No. 1, 4, 6) -> P(Poor) = 3/6 = 0.5\n\nLANGKAH 2 — Jumlah Kategori Unik (K) Tiap Fitur (WAJIB TELITI)\n- Curah Hujan: {Tinggi, Sedang, Rendah} -> K_CH = 3  (penyebut Laplace = 3 + 3 = 6)\n- pH Tanah:    {Asam, Netral}           -> K_pH = 2  (penyebut Laplace = 3 + 2 = 5)\n- Suhu:        {Dingin, Normal, Panas}  -> K_Suhu = 3 (penyebut Laplace = 3 + 3 = 6)\n\nLANGKAH 3 — Likelihood dengan Laplace Smoothing (alpha = 1): P(x_j | c) = (count + 1) / (N_c + K_j)\nUntuk kelas Good (N_Good = 3):\n- P(CH = Sedang | Good)  = (2 + 1) / (3 + 3) = 3/6 = 0.5000\n- P(pH = Asam   | Good)  = (0 + 1) / (3 + 2) = 1/5 = 0.2000\n- P(Suhu = Panas | Good) = (2 + 1) / (3 + 3) = 3/6 = 0.5000\n\nUntuk kelas Poor (N_Poor = 3):\n- P(CH = Sedang | Poor)  = (0 + 1) / (3 + 3) = 1/6 = 0.1667\n- P(pH = Asam   | Poor)  = (3 + 1) / (3 + 2) = 4/5 = 0.8000\n- P(Suhu = Panas | Poor) = (0 + 1) / (3 + 3) = 1/6 = 0.1667\n\nLANGKAH 4 — Skor Unnormalized & Posterior Ternormalisasi\n- Score(Good) = P(Good) * P(Sedang|Good) * P(Asam|Good) * P(Panas|Good)\n              = 0.5 * 0.5 * 0.2 * 0.5 = 0.025000 (atau 1/40)\n- Score(Poor) = P(Poor) * P(Sedang|Poor) * P(Asam|Poor) * P(Panas|Poor)\n              = 0.5 * (1/6) * 0.8 * (1/6) = 0.4 / 36 = 0.011111 (atau 1/90)\n\nTotal Evidence P(X) = 0.025000 + 0.011111 = 0.036111 (atau 13/360)\n\nPosterior ternormalisasi:\n- P(Good | X) = 0.025000 / 0.036111 = 9/13 = 0.6923 (69.23%)\n- P(Poor | X) = 0.011111 / 0.036111 = 4/13 = 0.3077 (30.77%)\n\nKESIMPULAN: Karena P(Good | X) = 0.6923 > P(Poor | X) = 0.3077, klasifikasi tanaman jagung adalah GOOD.\n\n[Rubrik 20 poin: Prior (2) + K_j tepat per fitur termasuk K_pH=2 (4) + Likelihood 6 nilai (6) + Score & Normalisasi Posterior (6) + Kesimpulan (2)]"
        },
        {
          "no": 2,
          "points": 20,
          "title": "[YHY] Bayesian Network Klasik 5 Node (Alarm) & Uji d-Separation",
          "prompt": "[Bobot 20 Poin — Bayesian Network 5 Node (Burglary-Earthquake-Alarm-JohnCalls-MaryCalls)]\nDiberikan DAG Bayesian Network klasik 5 node:\nB -> A, E -> A, A -> J, A -> M\n(B = Burglary, E = Earthquake, A = Alarm, J = JohnCalls, M = MaryCalls).\n\nDiketahui CPT:\n- P(B=T) = 0.001, P(E=T) = 0.002\n- P(A=T | B=T, E=T) = 0.95 | P(A=T | B=T, E=F) = 0.94\n- P(A=T | B=F, E=T) = 0.29 | P(A=T | B=F, E=F) = 0.001\n- P(J=T | A=T) = 0.90      | P(J=T | A=F) = 0.05\n- P(M=T | A=T) = 0.70      | P(M=T | A=F) = 0.01\n\na. (4 poin) Tuliskan faktorisasi Joint Probability P(B, E, A, J, M) berdasarkan struktur DAG tersebut.\nb. (8 poin) Hitunglah:\n   1. P(B=F, E=F, A=T, J=T, M=T) (peluang alarm berbunyi dan keduanya menelepon padahal tidak ada pencuri maupun gempa).\n   2. P(J=T | B=T, E=F) (peluang John menelepon jika diketahui ada pencuri tetapi tidak ada gempa).\nc. (8 poin) Uji ketiga query d-Separation berikut (Independen atau Dependen) beserta penjelasan jalurnya:\n   1. Apakah B bebas dari E jika tidak ada evidence (B _|_ E | {})?\n   2. Apakah B bebas dari E jika diketahui John menelepon (B _|_ E | {J})?\n   3. Apakah J bebas dari M jika diketahui status Alarm (J _|_ M | {A})?",
          "answer": "a. Faktorisasi Joint Probability:\n   P(B, E, A, J, M) = P(B) * P(E) * P(A | B, E) * P(J | A) * P(M | A)\n\nb. Perhitungan Probabilitas dari CPT:\n   1. P(B=F, E=F, A=T, J=T, M=T):\n      = P(B=F) * P(E=F) * P(A=T | B=F, E=F) * P(J=T | A=T) * P(M=T | A=T)\n      = (1 - 0.001) * (1 - 0.002) * 0.001 * 0.90 * 0.70\n      = 0.999 * 0.998 * 0.001 * 0.63\n      = 0.997002 * 0.00063\n      = 0.00062811 (sekitar 0.0628%)\n\n   2. P(J=T | B=T, E=F) — marginalisasi atas variabel A (A=T dan A=F):\n      Diketahui P(A=T | B=T, E=F) = 0.94, sehingga P(A=F | B=T, E=F) = 0.06.\n      P(J=T | B=T, E=F)\n      = P(J=T | A=T) * P(A=T | B=T, E=F) + P(J=T | A=F) * P(A=F | B=T, E=F)\n      = (0.90 * 0.94) + (0.05 * 0.06)\n      = 0.8460 + 0.0030 = 0.8490 (84.90%)\n\nc. Uji 3 Query d-Separation:\n   1. B _|_ E | {} -> INDEPENDEN (Terblokir).\n      Penjelasan: Jalur satu-satunya adalah B -> A <- E yang merupakan struktur Converging (V-structure) dengan collider A. Karena A maupun keturunannya (J, M) tidak diamati, jalur terblokir sehingga B dan E saling bebas secara marginal.\n\n   2. B _|_ E | {J} -> DEPENDEN (Terbuka).\n      Penjelasan: Pada jalur Converging B -> A <- E, simpul J adalah keturunan (descendant) dari collider A. Ketika J diamati, jalur melalui collider A menjadi terbuka sehingga B dan E menjadi saling bergantung (intercausal / explaining away).\n\n   3. J _|_ M | {A} -> INDEPENDEN (Terblokir).\n      Penjelasan: Jalur J <- A -> M adalah struktur Diverging dengan penyebab bersama A. Karena simpul A diamati, jalur antara J dan M terblokir sehingga J dan M saling bebas bersyarat diberikan A."
        },
        {
          "no": 3,
          "points": 20,
          "title": "[YHY] Decision Tree ID3 Multi-Level (Dataset 8 Baris Beasiswa)",
          "prompt": "[Bobot 20 Poin — Decision Tree ID3 Lengkap (Seleksi Beasiswa, 8 Baris)]\nDiberikan 8 data latih seleksi beasiswa (target Lulus = {Ya, Tidak}):\nNo | IPK    | Prestasi | Lulus\n1  | Tinggi | Ada      | Ya\n2  | Tinggi | Ada      | Ya\n3  | Tinggi | Tidak    | Ya\n4  | Tinggi | Tidak    | Ya\n5  | Sedang | Ada      | Ya\n6  | Sedang | Tidak    | Tidak\n7  | Sedang | Tidak    | Tidak\n8  | Sedang | Tidak    | Tidak\n\n(Bantuan Entropy: H(5,3) = 0.9544, H(1,3) = 0.8113, H(2,3) = 0.9710)\n\na. Hitung Entropy pada simpul Root S.\nb. Hitung Information Gain untuk atribut IPK dan atribut Prestasi pada Level 1, lalu tentukan Root Node.\nc. Lanjutkan pemecahan cabang yang belum murni pada Level 2 hingga semua daun murni, lalu gambarkan pohon keputusan lengkapnya.",
          "answer": "a. Entropy Root S (N = 8: 5 Ya, 3 Tidak):\n   H(S) = - (5/8) * log2(5/8) - (3/8) * log2(3/8)\n        = H(5, 3) = 0.9544\n\nb. Information Gain Level 1 & Pemilihan Root Node:\n   1. Atribut IPK:\n      - IPK = Tinggi (No. 1–4: 4 Ya, 0 Tidak) => H(4, 0) = 0 (murni Ya)\n      - IPK = Sedang (No. 5–8: 1 Ya, 3 Tidak) => H(1, 3) = 0.8113\n      - Gain(S, IPK) = 0.9544 - [ (4/8)(0) + (4/8)(0.8113) ]\n                     = 0.9544 - 0.40565 = 0.5488\n\n   2. Atribut Prestasi:\n      - Prestasi = Ada   (No. 1, 2, 5: 3 Ya, 0 Tidak)       => H(3, 0) = 0 (murni Ya)\n      - Prestasi = Tidak (No. 3, 4, 6, 7, 8: 2 Ya, 3 Tidak) => H(2, 3) = 0.9710\n      - Gain(S, Prestasi) = 0.9544 - [ (3/8)(0) + (5/8)(0.9710) ]\n                          = 0.9544 - 0.6069 = 0.3475\n\n   Root Node terpilih: IPK, karena memiliki Information Gain terbesar (0.5488 > 0.3475).\n   - Cabang IPK = Tinggi sudah murni (4 Ya, 0 Tidak) -> simpul daun: Ya.\n   - Cabang IPK = Sedang masih campuran (1 Ya, 3 Tidak; H = 0.8113) -> lanjut Level 2.\n\nc. Pemecahan Level 2 (Subset IPK = Sedang: No. 5–8) & Pohon Keputusan:\n   Atribut tersisa adalah Prestasi:\n   - Prestasi = Ada   (No. 5: 1 Ya, 0 Tidak)    => H = 0 (murni Ya)\n   - Prestasi = Tidak (No. 6–8: 0 Ya, 3 Tidak)  => H = 0 (murni Tidak)\n   - Gain(S_Sedang, Prestasi) = 0.8113 - [ (1/4)(0) + (3/4)(0) ] = 0.8113.\n\n   Seluruh cabang kini sudah murni (Entropy = 0).\n\n   GAMBAR POHON KEPUTUSAN:\n                  [ IPK ]\n                  /     \\\n         Tinggi  /       \\ Sedang\n                /         \\\n             ( Ya )   [ Prestasi ]\n                       /        \\\n                 Ada  /          \\ Tidak\n                     /            \\\n                  ( Ya )       ( Tidak )"
        },
        {
          "no": 4,
          "points": 20,
          "title": "[YHY] Neural Network — Forward Pass, Loss MSE & Backpropagation (Sigmoid)",
          "prompt": "Diberikan jaringan saraf sederhana (1 input -> 1 hidden neuron -> 1 output neuron) dengan fungsi aktivasi Sigmoid sigma(z) = 1 / (1 + e^(-z)) pada hidden dan output layer:\n- Input x = 1.0, Target y = 1.0, Learning rate eta = 0.5\n- Bobot & bias awal: w1 = 0.4, b1 = 0.1 (input -> hidden); w2 = 0.6, b2 = 0.2 (hidden -> output)\n- Fungsi Loss: E = 1/2 * (y - y_hat)^2\n\nTuliskan langkah lengkap 1 iterasi:\na. Forward Pass: hitung z1, h = sigma(z1), z2, y_hat = sigma(z2), dan Loss E.\nb. Backpropagation Output Layer: hitung dE/dw2, dE/db2, lalu w2_baru dan b2_baru.\nc. Backpropagation Hidden Layer: hitung dE/dw1, dE/db1, lalu w1_baru dan b1_baru.",
          "answer": "a. Forward Pass (6 poin):\n   - Hidden layer:\n     z1 = w1*x + b1 = (0.4)(1.0) + 0.1 = 0.5000\n     h  = sigma(0.5) = 1 / (1 + e^(-0.5)) = 0.6225\n   - Output layer:\n     z2    = w2*h + b2 = (0.6)(0.6225) + 0.2 = 0.3735 + 0.2 = 0.5735\n     y_hat = sigma(0.5735) = 1 / (1 + e^(-0.5735)) = 0.6396\n   - Loss MSE:\n     E = 0.5 * (1.0 - 0.6396)^2 = 0.5 * (0.3604)^2 = 0.0650\n\nb. Backpropagation Output Layer (7 poin):\n   Gunakan Chain Rule: dE/dz2 = -(y - y_hat) * y_hat * (1 - y_hat)\n   - dE/dz2 = -(1.0 - 0.6396) * (0.6396) * (1 - 0.6396)\n            = -0.3604 * 0.6396 * 0.3604 = -0.0831\n   - dE/dw2 = dE/dz2 * h = (-0.0831)(0.6225) = -0.0517\n   - dE/db2 = dE/dz2 = -0.0831\n   - Update bobot & bias output (eta = 0.5):\n     w2_baru = 0.6 - (0.5)(-0.0517) = 0.6259\n     b2_baru = 0.2 - (0.5)(-0.0831) = 0.2415\n\nc. Backpropagation Hidden Layer (7 poin):\n   - dE/dz1 = (dE/dz2 * w2) * h * (1 - h)\n            = (-0.0831 * 0.6) * (0.6225)(0.3775)\n            = (-0.0499)(0.2350) = -0.0117\n   - dE/dw1 = dE/dz1 * x = (-0.0117)(1.0) = -0.0117\n   - dE/db1 = dE/dz1 = -0.0117\n   - Update bobot & bias hidden (eta = 0.5):\n     w1_baru = 0.4 - (0.5)(-0.0117) = 0.4059\n     b1_baru = 0.1 - (0.5)(-0.0117) = 0.1059"
        },
        {
          "no": 5,
          "points": 20,
          "title": "[KPR] Teori Generatif vs Diskriminatif, Soundness & Completeness, Inference FOL & Deep Learning",
          "prompt": "Jawab pertanyaan teori (gaya Bu Karlisa / KPR & Deep Learning) berikut secara sistematis:\na. Jelaskan perbedaan mendasar antara Model Generatif dan Model Diskriminatif (apa yang dimodelkan secara probabilistik, cara kerja, kelebihan masing-masing), lalu kelompokkan: Naive Bayes, Bayesian Network, Decision Tree, Neural Network, GAN, dan CNN.\nb. Jelaskan konsep Soundness dan Completeness dalam algoritma inferensi logika (gunakan notasi KB |- alpha dan KB |= alpha), serta jelaskan status Soundness & Completeness pada Forward/Backward Chaining dan Resolution Refutation di FOL.\nc. (Jaga-jaga hitungan Inference KPR) Diketahui KB: (1) Ax (Rajin(x) => Lulus(x)), (2) Rajin(Budi). Buktikan Lulus(Budi) menggunakan Resolution Refutation (tulis langkah CNF, negasi goal, unifikasi, hingga klausa kosong).\nd. Jelaskan secara konseptual (teori Deep Learning): (i) perbedaan utama Shallow ML vs Deep Learning, (ii) kenapa LSTM lebih baik dari RNN biasa untuk urutan panjang, dan (iii) perbedaan fungsi Dropout saat training vs testing.",
          "answer": "a. Model Generatif vs Model Diskriminatif (6 poin):\n   - Model Generatif memodelkan distribusi gabungan P(X, Y) (atau P(X|Y) dan prior P(Y)), lalu memakai Teorema Bayes untuk mencari P(Y|X). Model ini memahami bagaimana data tiap kelas terbentuk sehingga bisa menghasilkan (generate) sampel baru dan lebih tahan data sedikit/missing value.\n   - Model Diskriminatif langsung memodelkan batas keputusan atau peluang bersyarat P(Y|X) tanpa memodelkan distribusi input P(X). Umumnya akurasi klasifikasi lebih tinggi jika data latih melimpah.\n   - Pengelompokan:\n     * Generatif: Naive Bayes, Bayesian Network, GAN.\n     * Diskriminatif: Decision Tree, Neural Network (MLP), CNN.\n\nb. Soundness & Completeness (5 poin):\n   - Soundness (Truth-Preserving): jika KB |-_i alpha maka KB |= alpha. Artinya algoritma inferensi tidak pernah menurunkan kesimpulan yang salah dari premis yang benar.\n   - Completeness: jika KB |= alpha maka KB |-_i alpha. Artinya setiap kesimpulan benar yang secara logis mengikuti KB pasti dapat ditemukan oleh algoritma tersebut.\n   - Status di FOL:\n     * Forward/Backward Chaining (Modus Ponens): Sound, dan Complete khusus untuk Definite/Horn Clauses (tidak complete untuk FOL umum).\n     * Resolution Refutation: Sound dan Refutation-Complete untuk FOL (pasti menemukan kontradiksi [] jika KB |= alpha; namun semidecidable jika KB |/= alpha).\n\nc. Bukti Resolution Refutation (4 poin):\n   1) Ubah KB ke CNF:\n      (K1) ~Rajin(x) v Lulus(x)\n      (K2) Rajin(Budi)\n   2) Negasikan goal Lulus(Budi):\n      (K3) ~Lulus(Budi)\n   3) Resolusi K1 dan K3 dengan unifikasi {x / Budi}:\n      (K4) ~Rajin(Budi)\n   4) Resolusi K2 dan K4 -> menghasilkan klausa kosong [] (kontradiksi).\n      Kesimpulan: Lulus(Budi) TERBUKTI.\n\nd. Teori Deep Learning (5 poin):\n   (i)  Shallow ML membutuhkan manual feature engineering oleh manusia sebelum klasifikasi; Deep Learning melakukan automatic hierarchical feature extraction langsung dari data mentah lewat banyak layer tersembunyi.\n   (ii) RNN biasa mengalami vanishing/exploding gradient saat memproses urutan panjang sehingga lupa konteks awal; LSTM mengatasinya dengan jalur Cell State dan 3 gerbang (Forget, Input, Output Gate) yang mengatur informasi mana yang disimpan atau dibuang.\n   (iii) Saat training, Dropout mematikan sebagian neuron secara acak untuk mencegah co-adaptation dan overfitting; saat testing/inference, Dropout dinonaktifkan (seluruh neuron aktif dengan skala bobot yang disesuaikan)."
        }
      ]
    }
  ],
  "cheatsheet": [
    {
      "bab": "08",
      "file": "Kuliah 8 · FOL & Inference",
      "title": "K8 — First-Order Logic (FOL) & Inference",
      "badge": "CNF, Skolemization, Resolution, Chaining",
      "items": [
        {
          "cmd": "Sintaks FOL & Pasangan Kuantor",
          "desc": "Kuantor Universal (forall x) WAJIB berpasangan dengan implikasi (=>). Kuantor Eksistensial (exists x) WAJIB berpasangan dengan konjungsi (^). De Morgan: ~forall x P(x) <=> exists x ~P(x)."
        },
        {
          "cmd": "Konversi ke CNF (6 Langkah)",
          "desc": "1) Hilangkan <=> dan => (A=>B menjadi ~A v B); 2) Dorong negasi ~ ke dalam (De Morgan); 3) Standardisasi variabel; 4) Skolemization (ganti exists dgn konstanta/fungsi Skolem dari forall luarnya); 5) Buang forall; 6) Distribusikan v terhadap ^."
        },
        {
          "cmd": "Resolution (Refutation Proof)",
          "desc": "Tambahkan NEGASI dari goal (~alpha) ke KB (dalam bentuk CNF). Lakukan resolusi berpasangan dengan Unification (MGU) hingga menghasilkan klausa kosong (kotak / kontradiksi) -> terbukti!"
        },
        {
          "cmd": "Unification & Generalized Modus Ponens",
          "desc": "Unify(p, q) mencari substitusi theta sehingga p*theta = q*theta (paling umum = MGU). Horn Clause memiliki maksimal 1 literal positif."
        },
        {
          "cmd": "Forward Chaining vs Backward Chaining",
          "desc": "Forward Chaining: data-driven (fakta -> aturan -> kesimpulan baru, cocok utk monitoring). Backward Chaining: goal-driven (mulai dari query/goal mundur ke fakta, cocok utk diagnosis)."
        },
        {
          "cmd": "Soundness & Completeness",
          "desc": "Sound: hanya menurunkan kalimat yang benar-benar entailed. Complete: bisa menurunkan semua kalimat yang entailed. Resolution bersifat sound dan refutation-complete untuk FOL."
        }
      ],
      "trap": "Jebakan: Di ujian FOL (seperti kasus Ani menyukai Coklat), JANGAN lupa negasikan goal (~Suka(Ani, Coklat)) sebelum mulai Resolusi, dan ubah semua aturan ke CNF dulu!"
    },
    {
      "bab": "09",
      "file": "Kuliah 9 · Naive Bayes & Latihan",
      "title": "K9 — Probabilitas & Naïve Bayes Classifier",
      "badge": "Teorema Bayes, Independence, Laplace",
      "items": [
        {
          "cmd": "Teorema Bayes",
          "desc": "P(C | X) = [ P(X | C) * P(C) ] / P(X). Posterior = (Likelihood * Prior) / Evidence."
        },
        {
          "cmd": "Bukti Conditional Independence",
          "desc": "Jika P(X, Y | Z) = P(X | Z)P(Y | Z), maka P(X | Y, Z) = P(X, Y | Z) / P(Y | Z) = [P(X|Z)P(Y|Z)] / P(Y|Z) = P(X | Z)."
        },
        {
          "cmd": "Asumsi Naïve Bayes",
          "desc": "Semua fitur X_1..X_n diasumsikan saling bebas bersyarat (conditionally independent) diberikan kelas C: P(X | C) = Prod P(x_i | C). Pilih kelas C dengan nilai P(C) * Prod P(x_i | C) terbesar (MAP)."
        },
        {
          "cmd": "Zero-Frequency & Laplace Smoothing",
          "desc": "Jika ada frekuensi 0 pada P(x_i | C), perkalian jadi 0. Solusi Laplace (+1): P(x_i | C) = (count(x_i, C) + 1) / (count(C) + k), dengan k = jumlah nilai unik fitur."
        },
        {
          "cmd": "Evaluasi Tabel Kontingensi (Kasus HIV ELISA)",
          "desc": "False Negative Rate = P(Test- | HIV) = FN / (TP + FN). Precision/Posterior = P(HIV | Test+) = TP / (TP + FP). Sensitivity/TPR = TP / (TP + FN). Specificity/TNR = TN / (TN + FP)."
        }
      ],
      "trap": "Jebakan: P(Test+ | HIV) TIDAK SAMA dengan P(HIV | Test+)! Pada kasus penyakit langka (prior kecil), P(HIV | Test+) bisa sangat rendah (6.22%) meski tesnya akurat 97.7%."
    },
    {
      "bab": "10",
      "file": "Kuliah 10/11 · Bayesian Network",
      "title": "K10/11 — Bayesian Network & d-Separation",
      "badge": "DAG, CPT, 3 Koneksi, 4 Inferensi",
      "items": [
        {
          "cmd": "Struktur & Faktorisasi Joint Probability",
          "desc": "DAG (Directed Acyclic Graph) + CPT (Conditional Probability Table) di tiap simpul. Joint: P(X_1..X_n) = Prod P(X_i | Parents(X_i))."
        },
        {
          "cmd": "3 Tipe Koneksi & d-Separation",
          "desc": "1) Serial/Linear (A->B->C): terblokir jika B diketahui. 2) Diverging (A<-B->C): terblokir jika B diketahui. 3) Converging / V-structure (A->B<-C): TERBLOKIR jika B & keturunannya TIDAK diketahui; TERBUKA (dependen!) jika B atau keturunannya diketahui."
        },
        {
          "cmd": "Explaining Away",
          "desc": "Terjadi pada Converging (A->B<-C): saat efek B diketahui, mengetahui penyebab A menurunkan keyakinan terhadap penyebab alternatif C."
        },
        {
          "cmd": "4 Jenis Inferensi Bayesian Network",
          "desc": "1) Diagnostic (efek -> sebab, bottom-up), 2) Causal/Predictive (sebab -> efek, top-down), 3) Intercausal (antar sebab ketika efek diketahui / explaining away), 4) Mixed (kombinasi sebab & efek sekaligus)."
        },
        {
          "cmd": "Inferensi Eksak vs Aproksimasi & Causal BN",
          "desc": "Eksak: Variable Elimination, Polytree, Junction Tree/Clustering. Aproksimasi: Logic/Rejection/Likelihood Sampling, MCMC. Causal BN: do(X=x) memutus semua panah masuk ke X (graph mutilation)."
        }
      ],
      "trap": "Jebakan: Pada struktur Converging (A -> B <- C), jika B TIDAK diketahui, A dan C saling BEBAS (independent). Begitu B diketahui, A dan C menjadi DEPENDEN!"
    },
    {
      "bab": "12A",
      "file": "Kuliah 11/12 · Learning from Observation",
      "title": "K11/12 — Decision Tree (ID3, C4.5, CART)",
      "badge": "Entropy, Information Gain, Pruning",
      "items": [
        {
          "cmd": "Tipe Pembelajaran Mesin",
          "desc": "Supervised (ada label: klasifikasi/regresi), Unsupervised (tanpa label: clustering), Reinforcement Learning (reward/punishment)."
        },
        {
          "cmd": "Entropy (Ketidakmurnian)",
          "desc": "H(S) = - sum p_i * log2(p_i). Jika semua data 1 kelas -> Entropy = 0 (murni). Jika 50:50 (biner) -> Entropy = 1 (maksimal)."
        },
        {
          "cmd": "Information Gain (ID3)",
          "desc": "Gain(S, A) = H(S) - sum_{v in Values(A)} (|S_v| / |S|) * H(S_v). Objective function ID3: pilih atribut dengan Information Gain TERBESAR sebagai root/node."
        },
        {
          "cmd": "C4.5 (Gain Ratio) & CART (Gini)",
          "desc": "ID3 bias ke atribut dengan banyak nilai unik (mis. ID/Tanggal). C4.5 atasi dengan Gain Ratio = Gain / SplitInfo. CART memakai Gini Impurity = 1 - sum p_i^2."
        },
        {
          "cmd": "Overfitting & Pruning",
          "desc": "Pohon terlalu dalam menghafal noise training. Diatasi dengan Pre-pruning (batas kedalaman / min samples) atau Post-pruning (pangkas subtree memakai validation set)."
        }
      ],
      "trap": "Jebakan: Di soal membangun pohon ID3, JANGAN berhenti di Level 1 kalau masih ada cabang yang belum murni (Entropy > 0) — lanjutkan hitung Gain di Level 2 sampai semua daun murni!"
    },
    {
      "bab": "12B",
      "file": "Kuliah 12/13 · Neural Network & Backprop",
      "title": "K12/13 — Neural Network, Forward & Backpropagation",
      "badge": "Perceptron, Aktivasi, Chain Rule, Weight Update",
      "items": [
        {
          "cmd": "Neuron & Fungsi Aktivasi",
          "desc": "z = sum(w_i * x_i) + b, output y = f(z). Sigmoid: 1/(1+e^-z), turunan y(1-y). Tanh: (-1..1). ReLU: max(0, z) (cegah vanishing gradient). Softmax: distribusi probabilitas multi-kelas."
        },
        {
          "cmd": "Perceptron & Keterbatasan XOR",
          "desc": "Single-layer Perceptron hanya bisa memisahkan data linearly separable (AND/OR bisa, XOR TIDAK bisa -> butuh Multi-Layer Perceptron / hidden layer)."
        },
        {
          "cmd": "Forward Propagation & Loss MSE",
          "desc": "Hitung net input z dan aktivasi a lapis demi lapis dari input -> hidden -> output. Error/Loss MSE: E = 1/2 * sum(target - output)^2."
        },
        {
          "cmd": "Backpropagation (Chain Rule)",
          "desc": "Output layer: delta_k = (y_k - t_k) * f'(z_k). Hidden layer: delta_j = (sum_k delta_k * w_jk) * f'(z_j). Gradien: dE/dw_ij = delta_j * a_i."
        },
        {
          "cmd": "Gradient Descent Weight Update",
          "desc": "w_baru = w_lama - eta * (dE / dw), dengan eta = learning rate. Jika dE/dw positif, bobot dikurangi; jika negatif, bobot ditambah."
        }
      ],
      "trap": "Jebakan: Hati-hati tanda pada delta output: jika pakai delta = (output - target) * f'(z), maka update adalah w_baru = w_lama - eta * delta * input (kurang). Jika pakai (target - output), maka tambah (+)."
    },
    {
      "bab": "13",
      "file": "Kuliah 13 · Deep Learning & Review",
      "title": "K13 — Deep Learning & Taksonomi Arsitektur",
      "badge": "NN vs DL, CNN, RNN/LSTM, AE, GAN, Transformer",
      "items": [
        {
          "cmd": "Neural Network vs Deep Learning",
          "desc": "NN klasik punya 1–2 hidden layer & butuh manual feature extraction. Deep Learning punya banyak hidden layer (deep), otomatis melakukan representation/feature learning, butuh data & komputasi GPU besar."
        },
        {
          "cmd": "CNN (Convolutional Neural Network)",
          "desc": "Khusus data grid/citra. Lapisan utama: Convolution (ekstrak fitur lokal via kernel/filter), Pooling (downsampling/invariansi translasi), Fully Connected."
        },
        {
          "cmd": "RNN, LSTM & GRU",
          "desc": "Khusus data sekuensial (teks, time-series, audio). RNN standar rentan vanishing gradient jangka panjang -> diatasi LSTM (forget, input, output gate + cell state) & GRU."
        },
        {
          "cmd": "Autoencoder (AE/VAE) & GAN",
          "desc": "Autoencoder (Encoder -> Latent Space -> Decoder) untuk kompresi/denoising/generatif (VAE). GAN: 2 jaringan bersaing — Generator (buat data palsu) vs Discriminator (bedakan asli vs palsu)."
        },
        {
          "cmd": "Transfer Learning, DRL & Transformer",
          "desc": "Transfer Learning: pakai ulang bobot model pretrained. DRL: gabung DL + Reinforcement Learning. Transformer: mekanisme Self-Attention (paralel, dasar LLM)."
        }
      ],
      "trap": "Jebakan: Di soal UAS AI, sering ditanya \"perbedaan NN dan Deep Learning\" — pastikan sebutkan kedalaman layer, automatic feature extraction, kebutuhan data/komputasi, dan performa pada data besar."
    }
  ],
  "checklist": [
    "Mengubah kalimat bahasa alami ke FOPL, mengonversi ke CNF (termasuk Skolemization), dan membuktikan goal dengan Resolusi.",
    "Membuktikan conditional independence dan menghitung probabilitas Naive Bayes (termasuk tabel kontingensi & Laplace smoothing).",
    "Menentukan dependensi lewat 3 struktur d-separation (Serial, Diverging, Converging/Explaining Away) dan menghitung inferensi pada Bayesian Network.",
    "Menghitung Entropy & Information Gain (ID3) secara manual hingga daun murni (multi-level) dan menggambar pohon keputusan.",
    "Menghitung 1 iterasi Forward Pass, Loss MSE, dan Backward Propagation (weight update) pada MLP dengan aktivasi Sigmoid.",
    "Menjelaskan perbedaan NN vs Deep Learning serta kegunaan CNN, RNN/LSTM, Autoencoder, GAN, dan Transformer."
  ]
};
