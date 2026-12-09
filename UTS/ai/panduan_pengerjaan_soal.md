# Panduan Lengkap Cara Pengerjaan: Paket Simulasi UTS Kecerdasan Buatan

Berisi 4 paket (P1 sampai P4, makin sulit). Untuk tiap soal ada: **soal**, **kunci jawaban**, dan **cara mengerjakan langkah demi langkah**. Kerjakan soal dulu sendiri, baru cocokkan.

Konvensi search di semua soal: graph search dengan explored set; goal test saat node diekspansi (goal ikut dicantumkan di Order of Expansion); successor left-to-right; kalau prioritas seri, yang lebih dulu masuk frontier didahulukan.

## Resep Umum per Tipe Soal

**1. Esai definisi/konsep.** Struktur: definisi singkat, ciri khas (istilah kunci), satu contoh, penutup perbandingan bila diminta. Tulis istilah kunci dalam bahasa Inggris persis seperti di buku.

**2. Benar/Salah + alasan.** (a) Tandai kata mutlak: selalu, pasti, hanya, semua, tidak pernah. (b) Cari satu detail yang bisa dibalik: observable vs deterministic, complete vs optimal, admissible vs consistent, rasional vs sempurna, semi-dynamic (yang berubah skornya, bukan lingkungannya). (c) Tulis: B/S, lalu satu kalimat alasan memakai istilah kuncinya.

**3. PEAS.** Isi 2 indikator per komponen. P = hasil nyata di lingkungan (bukan kondisi internal). E = tempat dan objek di sekitar agent. A = perangkat yang mengubah lingkungan. S = perangkat yang menerima informasi. Jangan tukar A dan S.

**4. Perumusan masalah pencarian.** Urutan: States (posisi + semua status tambahan), Actions, Successor (apa yang berubah, termasuk status), Goal test (semua syarat), Step cost. Tanya diri: apakah dua state dengan posisi sama tetapi status berbeda punya masa depan berbeda? Kalau ya, status itu wajib masuk state.

**5. Tracing search.** Untuk tiap strategi tulis tabel kecil: iterasi, node diekspansi, frontier, explored.
- DFS: stack, anak paling kiri diekspansi dulu.
- BFS: queue, anak yang sudah di explored/frontier dilewati.
- UCS: prioritas g. Greedy: prioritas h. A*: prioritas f = g + h.
- Goal test saat node dikeluarkan dari frontier. Path dari parent pointer. Cost dijumlah dari path akhir.
- Order of Expansion dan Path Found boleh beda.

**6. CSP.** Formulasi: variabel, domain, constraint (sebut unary/binary). Backtracking: assign berurutan, cek constraint, mundur kalau konflik. Forward checking: setelah assign, coret nilai tetangga yang konflik; domain kosong berarti batalkan. MRV pilih domain terkecil, seri pakai degree, nilai pakai LCV. Arc consistency: untuk tiap nilai di domain Xi cari pendukung di Xj, coret yang tak punya, ulang sampai stabil, cek dua arah.

**7. Wumpus (propositional).** (1) Definisikan simbol. (2) Tulis fakta persepsi. (3) Petak yang dikunjungi bebas pit/wumpus. (4) Aturan bikondisional B(i,j) ⇔ OR tetangga. (5) Sederhanakan dengan fakta. (6) Enumerasi model hanya untuk variabel yang belum diketahui. (7) Entailment: benar di semua model KB. Sebuah petak aman hanya jika tidak ada pit dan tidak ada wumpus di semua model.

**8. FOL.** Terjemahkan dari kuantor terluar ke dalam. Ingat ∀ dengan ⇒ dan ∃ dengan ∧. Urutan kuantor mengubah makna. Untuk menyangkal entailment, buat model kecil (domain 2 objek) yang membuat premis benar dan kesimpulan salah.


---

# Paket Simulasi 1

Aturan: Soal ujian wajib dikumpulkan kembali; Sifat ujian adalah catatan tertutup; Soal dikerjakan sejujur-jujurnya dengan mendahulukan soal yang dianggap mudah; Bagian MKD: boleh memakai kalkulator; bagian KPR: tanpa kalkulator; Pisahkan lembar jawaban berdasarkan kode dosen (MKD dan KPR); Paket ini setara tingkat kesulitan contoh soal asli.


## Soal 1 (MKD, 15 poin): Pendahuluan Artificial Intelligence


### P1-B1-a [Empat kategori definisi] (10 poin)

**Soal:** Dalam buku Artificial Intelligence: A Modern Approach karangan Russell dan Norvig, definisi Kecerdasan Buatan secara umum dikelompokkan ke dalam 4 kategori. Jelaskan definisi AI berdasarkan keempat kategori tersebut dan berikan satu contoh singkat untuk tiap kategori.

**Rubrik penilaian:**
- (2.5) Thinking humanly (cognitive modeling): meniru proses berpikir manusia, mis. memodelkan pengambilan keputusan dan pemecahan masalah manusia
- (2.5) Thinking rationally (laws of thought, logic-based): memakai logika untuk bernalar secara benar, mis. sistem berbasis logika
- (2.5) Acting humanly (Turing test): mesin berperilaku sehingga tidak dapat dibedakan dari manusia, mis. chatbot
- (2.5) Acting rationally (rational agent): agen bertindak untuk mencapai hasil terbaik yang diharapkan, mis. mobil otonom

**Contoh jawaban lengkap:** 1) Thinking humanly (cognitive modeling): AI sebagai upaya membuat mesin berpikir seperti manusia, misalnya mengotomatisasi pengambilan keputusan, pemecahan masalah, dan pembelajaran. 2) Thinking rationally: AI sebagai studi kemampuan mental melalui model komputasi berbasis logika (laws of thought), misalnya sistem penalaran logis. 3) Acting humanly: mesin dianggap cerdas bila perilakunya tak dapat dibedakan dari manusia (Turing test), misalnya chatbot percakapan. 4) Acting rationally: AI sebagai perancangan rational agent yang bertindak untuk memaksimalkan hasil yang diharapkan, misalnya mobil otonom yang memilih aksi paling aman dan efisien.

**Cara mengerjakan:**

Matriks 2x2 Russell dan Norvig memakai dua dimensi: berpikir vs bertindak, serta kinerja manusia vs rasionalitas. Keempat sel: thinking humanly, thinking rationally, acting humanly, acting rationally. Tiap kategori dijelaskan dengan ciri khasnya (cognitive modeling, logika, Turing test, rational agent) dan satu contoh. Kesalahan umum: hanya menyebut nama kategori tanpa penjelasan, atau menukar thinking rationally dengan acting rationally.


### P1-B1-b [Turing test] (5 poin)

**Soal:** Jelaskan apa yang dimaksud dengan Turing test, dan sebutkan minimal dua kemampuan yang harus dimiliki sebuah komputer agar dapat lulus pengujian tersebut.

**Rubrik penilaian:**
- (2) Definisi: komputer lulus bila penguji manusia tidak dapat membedakan jawaban tertulisnya dari jawaban manusia
- (3) Dua kemampuan atau lebih: natural language processing, knowledge representation, automated reasoning, machine learning

**Contoh jawaban lengkap:** Turing test adalah uji untuk acting humanly: seorang penguji mengajukan pertanyaan tertulis; komputer dianggap lulus bila penguji tidak dapat membedakan apakah jawaban berasal dari manusia atau komputer. Kemampuan yang dibutuhkan: natural language processing (berkomunikasi dalam bahasa alami), knowledge representation (menyimpan apa yang diketahui/didengar), automated reasoning (menarik kesimpulan dan menjawab pertanyaan dari pengetahuan tersebut), dan machine learning (beradaptasi serta mengenali pola baru).

**Cara mengerjakan:**

Turing test mewakili kategori acting humanly. Empat kemampuan klasik: NLP, knowledge representation, automated reasoning, machine learning. Total Turing test menambah computer vision dan robotics, tetapi soal ini hanya meminta minimal dua kemampuan.


## Soal 2 (MKD, 20 poin): Intelligent Agents

A. Untuk tiap pernyataan, tentukan Benar (B) atau Salah (S) dan berikan alasan singkat. B. Lengkapi PEAS.


### P1-B2-a [Properti environment] (2 poin)

**Soal:** Terdapat sebuah task environment di mana keputusan agent saat ini memengaruhi keputusan-keputusan yang harus diambilnya di masa depan. Lingkungan tersebut termasuk sequential environment.

**Kunci:** B. Alasan: Pada sequential environment, aksi sekarang berkonsekuensi jangka panjang sehingga episode tidak independen.

**Cara mengerjakan:**

Benar. Sequential environment adalah lingkungan di mana pilihan aksi saat ini memengaruhi keadaan dan keputusan berikutnya (contoh: catur, taksi otonom). Lawannya, episodic, memecah pengalaman menjadi episode independen (contoh: klasifikasi gambar satu per satu).


### P1-B2-b [Jenis agent] (2 poin)

**Soal:** Model-based reflex agent tidak memerlukan internal state karena memilih aksi hanya berdasarkan percept saat ini.

**Kunci:** S. Alasan: Model-based reflex agent justru menyimpan internal state (model dunia) untuk mengatasi observasi parsial; agent yang hanya memakai percept saat ini adalah simple reflex agent.

**Cara mengerjakan:**

Salah. Pernyataan itu menggambarkan simple reflex agent. Model-based reflex agent memelihara internal state dan model tentang bagaimana dunia berevolusi serta dampak aksinya, sehingga dapat bekerja pada lingkungan partially observable.


### P1-B2-c [Properti environment] (2 poin)

**Soal:** Jika sebuah task environment fully observable, maka task environment tersebut pasti deterministic.

**Kunci:** S. Alasan: Observability dan determinisme adalah dimensi yang independen; lingkungan fully observable bisa stochastic.

**Cara mengerjakan:**

Salah. Fully observable berarti sensor memberi akses ke state lengkap; deterministic berarti state berikutnya sepenuhnya ditentukan oleh state sekarang dan aksi. Contoh fully observable tetapi stochastic: permainan dengan lemparan dadu seperti backgammon.


### P1-B2-d [Rasionalitas] (2 poin)

**Soal:** Rasionalitas memaksimalkan expected performance, sedangkan kesempurnaan (perfection) memaksimalkan hasil aktual.

**Kunci:** B. Alasan: Rational agent memilih aksi terbaik berdasarkan percept dan pengetahuannya (expected performance), tidak menjamin hasil aktual terbaik.

**Cara mengerjakan:**

Benar. Contoh materi: orang menyeberang jalan yang sepi lalu tertimpa pintu kargo pesawat. Keputusan menyeberang tetap rasional karena memaksimalkan expected performance berdasarkan informasi yang ada, walaupun hasil aktualnya buruk.


### P1-B2-e [Jenis agent] (2 poin)

**Soal:** Utility-based agent dan goal-based agent sama-sama hanya membedakan state menjadi dua kategori: tujuan tercapai atau tidak tercapai.

**Kunci:** S. Alasan: Utility-based agent memakai fungsi utilitas yang memberi tingkat kepuasan (degree) pada state, sehingga dapat membandingkan beberapa cara mencapai tujuan; goal-based hanya biner.

**Cara mengerjakan:**

Salah. Goal-based agent memakai goal sebagai pembeda biner (tercapai/tidak). Utility-based agent menambahkan fungsi utilitas yang mengukur seberapa memuaskan suatu state, berguna saat ada tujuan yang saling bertentangan atau beberapa jalur menuju tujuan dengan kualitas berbeda.


### P1-B2-f [PEAS] (10 poin)

**Soal:** Sebuah robot pengantar barang otonom digunakan di dalam gudang. Robot mengambil paket dari area penerimaan, membawanya ke rak tujuan sesuai kode paket, dan menghindari tabrakan dengan pekerja maupun robot lain. Lengkapilah komponen PEAS (Performance, Environment, Actuators, Sensors) berikut dengan 2 indikator utama pada setiap komponen.

**Kunci:**
- Performance 1: Paket sampai di rak tujuan yang benar
- Performance 2: Waktu pengantaran/energi minimal
- Environment 1: Lorong dan rak gudang
- Environment 2: Pekerja manusia dan robot lain
- Actuators 1: Motor dan roda penggerak
- Actuators 2: Lengan robot / gripper pengambil paket
- Sensors 1: Kamera
- Sensors 2: LIDAR atau sensor jarak (ultrasonik/inframerah)

**Cara mengerjakan:**

PEAS menetapkan domain masalah sebelum merancang agent. Performance: ukuran keberhasilan yang berbasis perubahan nyata di lingkungan (paket terkirim benar, waktu/energi, keselamatan). Environment: lorong, rak, paket, pekerja, robot lain. Actuators: motor/roda, gripper, sinyal peringatan. Sensors: kamera, barcode scanner, LIDAR/jarak, odometri. Jawaban lain diterima selama relevan dan masuk komponen yang tepat. Kesalahan umum: menaruh sensor di kolom actuators atau menulis performance yang berupa kondisi internal agent, bukan hasil di lingkungan.


## Soal 3 (MKD, 20 poin): Uninformed dan Informed Search Strategies

Perhatikan state search graph pada lampiran lalu lengkapi Tabel 1.


> **Lampiran (graf_pencarian):** Graf berarah dengan start S dan goal G. Cost tiap sisi dan nilai heuristik h(n) tertera pada lampiran. Successor setiap node: S → A (cost 2), B (cost 4); A → C (cost 4), D (cost 1); B → D (cost 2); C → G (cost 3); D → G (cost 5); G → (tidak ada successor). Nilai heuristik: h(S)=6, h(A)=5, h(B)=2, h(C)=3, h(D)=4, h(G)=0.
> Sisi (dari -> ke : cost): S->A:2; S->B:4; A->C:4; A->D:1; B->D:2; C->G:3; D->G:5
> Heuristik: h(S)=6, h(A)=5, h(B)=2, h(C)=3, h(D)=4, h(G)=0

### P1-B3-a [Tracing graf] (15 poin)

**Soal:** Perhatikan state search graph pada lampiran. Cost perlangkah (step cost) tertulis pada setiap sisi dan nilai heuristik h(n) pada setiap node. Pencarian dimulai dari S dan berakhir di goal node G. Konvensi: graph search dengan explored set; goal test dilakukan saat node diekspansi (G ikut dicantumkan pada Order of Expansion); successor dikembalikan left-to-right sesuai urutan pada lampiran; jika prioritas seri, node yang lebih dulu masuk frontier diekspansi lebih dulu. Lengkapi Tabel 1: tulis urutan node dengan tanda hubung (contoh: S-A-B-G), dan tulis none jika goal tidak pernah ditemukan.

**Kunci:**
- Depth First Search: Order of Expansion: **S-A-C-G**
- Depth First Search: Path Found: **S-A-C-G**
- Depth First Search: Cost Path Found: **9**
- Breadth First Search: Order of Expansion: **S-A-B-C-D-G**
- Breadth First Search: Path Found: **S-A-C-G**
- Breadth First Search: Cost Path Found: **9**
- Uniform Cost Search: Order of Expansion: **S-A-D-B-C-G**
- Uniform Cost Search: Path Found: **S-A-D-G**
- Uniform Cost Search: Cost Path Found: **8**
- Greedy (Best-First) Search: Order of Expansion: **S-B-D-G**
- Greedy (Best-First) Search: Path Found: **S-B-D-G**
- Greedy (Best-First) Search: Cost Path Found: **11**
- A* Search: Order of Expansion: **S-B-A-D-G**
- A* Search: Path Found: **S-A-D-G**
- A* Search: Cost Path Found: **8**

**Cara mengerjakan:**

[Depth First Search]

Ekspansi 1: S. Frontier (stack, teratas di kiri): [A, B]. Explored: {S}.

Ekspansi 2: A. Frontier (stack, teratas di kiri): [C, D, B]. Explored: {A, S}.

Ekspansi 3: C. Frontier (stack, teratas di kiri): [G, D, B]. Explored: {A, C, S}.

Ekspansi 4: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-C-G; Path Found S-A-C-G; Cost 9.



[Breadth First Search]

Ekspansi 1: S. Frontier (queue, depan di kiri): [A, B]. Explored: {S}.

Ekspansi 2: A. Frontier (queue, depan di kiri): [B, C, D]. Explored: {A, S}.

Ekspansi 3: B. Frontier (queue, depan di kiri): [C, D]. Explored: {A, B, S}.

Ekspansi 4: C. Frontier (queue, depan di kiri): [D, G]. Explored: {A, B, C, S}.

Ekspansi 5: D. Frontier (queue, depan di kiri): [G]. Explored: {A, B, C, D, S}.

Ekspansi 6: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-D-G; Path Found S-A-C-G; Cost 9.



[Uniform Cost Search]

Ekspansi 1: S (g=0). Frontier (urut prioritas): [A(2), B(4)]. Explored: {S}.

Ekspansi 2: A (g=2). Frontier (urut prioritas): [D(3), B(4), C(6)]. Explored: {A, S}.

Ekspansi 3: D (g=3). Frontier (urut prioritas): [B(4), C(6), G(8)]. Explored: {A, D, S}.

Ekspansi 4: B (g=4). Frontier (urut prioritas): [C(6), G(8)]. Explored: {A, B, D, S}.

Ekspansi 5: C (g=6). Frontier (urut prioritas): [G(8)]. Explored: {A, B, C, D, S}.

Ekspansi 6: G (g=8) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-D-B-C-G; Path Found S-A-D-G; Cost 8.



[Greedy (Best-First) Search]

Ekspansi 1: S (h=6). Frontier (urut prioritas): [B(2), A(5)]. Explored: {S}.

Ekspansi 2: B (h=2). Frontier (urut prioritas): [D(4), A(5)]. Explored: {B, S}.

Ekspansi 3: D (h=4). Frontier (urut prioritas): [G(0), A(5)]. Explored: {B, D, S}.

Ekspansi 4: G (h=0) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-B-D-G; Path Found S-B-D-G; Cost 11.



[A* Search]

Ekspansi 1: S (g=0, h=6, f=6). Frontier (urut prioritas): [B(6), A(7)]. Explored: {S}.

Ekspansi 2: B (g=4, h=2, f=6). Frontier (urut prioritas): [A(7), D(10)]. Explored: {B, S}.

Ekspansi 3: A (g=2, h=5, f=7). Frontier (urut prioritas): [D(7), C(9)]. Explored: {A, B, S}.

Ekspansi 4: D (g=3, h=4, f=7). Frontier (urut prioritas): [G(8), C(9)]. Explored: {A, B, D, S}.

Ekspansi 5: G (g=8, h=0, f=8) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-B-A-D-G; Path Found S-A-D-G; Cost 8.



Catatan: Order of Expansion dan Path Found bisa berbeda karena node yang diekspansi belum tentu berada di jalur akhir (misalnya pada BFS, UCS, dan A*).


### P1-B3-b [Perbandingan hasil] (2 poin)

**Soal:** Setelah Tabel 1 terisi, strategi manakah yang menghasilkan Cost Path Found terendah? (jawaban bisa lebih dari satu; pisahkan dengan koma)

**Kunci:** UCS, A*

**Cara mengerjakan:**

Cost per strategi: Depth First Search=9, Breadth First Search=9, Uniform Cost Search=8, Greedy (Best-First) Search=11, A* Search=8. Cost terendah adalah 8, dicapai oleh: UCS, A*. Perhatikan bahwa DFS, BFS, dan Greedy tidak menjamin optimalitas pada graf berbobot; UCS selalu optimal, dan A* optimal bila h admissible.


### P1-B3-c [Admissible heuristic] (3 poin)

**Soal:** Apakah fungsi heuristik pada graf tersebut admissible? Jelaskan alasannya dengan membandingkan h(n) dengan biaya sebenarnya terendah dari n ke goal.

**Kunci:**
- Admissible?: **Ya**
- Alasan: h(n) ≤ h*(n) untuk semua node, mis. h(S)=6 ≤ 8, h(A)=5 ≤ 6, h(B)=2 ≤ 7, h(C)=3 ≤ 3, h(D)=4 ≤ 5

**Cara mengerjakan:**

Admissible berarti 0 ≤ h(n) ≤ h*(n), dengan h*(n) biaya riil terendah dari n ke goal. Hasil perhitungan: h*(S)=8 vs h(S)=6, h*(A)=6 vs h(A)=5, h*(B)=7 vs h(B)=2, h*(C)=3 vs h(C)=3, h*(D)=5 vs h(D)=4, h*(G)=0 vs h(G)=0. Semua h(n) ≤ h*(n), sehingga heuristik admissible. Heuristik ini juga konsisten (h(n) ≤ cost(n,n') + h(n') untuk setiap sisi), sehingga A* graph search menghasilkan solusi optimal, sesuai hasil A* pada Tabel 1.


## Soal 4 (KPR, 15 poin): Constraint Satisfaction Problem (CSP)


### P1-B4-a [Formulasi CSP] (3 poin)

**Soal:** Empat mata praktikum (M1, M2, M3, M4) akan dijadwalkan pada 4 slot, yaitu Lab1-S1, Lab1-S2, Lab2-S1, dan Lab2-S2 (lab 1 atau 2; sesi 1 atau 2). Satu slot hanya boleh dipakai satu mata praktikum. Constraint: (1) M1 dan M2 tidak boleh berada pada sesi yang sama; (2) M3 harus berada di Lab2; (3) M4 harus berada pada sesi yang lebih awal daripada M1 (Sesi 1 lebih awal dari Sesi 2). Tentukan variabel, domain, dan constraint (eksplisit).


> **Lampiran (csp):** Empat variabel M1 sampai M4, masing-masing berdomain empat slot: Lab1-S1, Lab1-S2, Lab2-S1, Lab2-S2.
**Kunci:**
- Variabel: M1, M2, M3, M4
- Domain: Untuk tiap variabel: {Lab1-S1, Lab1-S2, Lab2-S1, Lab2-S2}
- Constraint: M1≠M2≠M3≠M4 (slot berbeda, alldiff); sesi(M1)≠sesi(M2); lab(M3)=Lab2; sesi(M4)<sesi(M1)

**Cara mengerjakan:**

Variabel: X = {M1, M2, M3, M4}. Domain: D(Mi) = {Lab1-S1, Lab1-S2, Lab2-S1, Lab2-S2}. Constraint: (i) Mi ≠ Mj untuk semua i ≠ j (alldiff slot, binary); (ii) sesi(M1) ≠ sesi(M2) (binary); (iii) lab(M3) = Lab2 (unary, setara memangkas domain M3 menjadi {Lab2-S1, Lab2-S2}); (iv) sesi(M4) < sesi(M1) (binary).


### P1-B4-b [Backtracking vs forward checking] (7 poin)

**Soal:** Gunakan urutan variabel M1, M2, M3, M4 dan urutan nilai Lab1-S1, Lab1-S2, Lab2-S1, Lab2-S2. Tentukan solusi dengan (i) backtracking dan (ii) backtracking + forward checking (unary constraint diterapkan lebih dulu pada domain). Tuliskan langkahnya secara sistematis sehingga perbedaan keduanya jelas. Tulis solusi pertama yang ditemukan dengan format Lab1-S2,Lab1-S1,Lab2-S2,Lab2-S1 (urut M1 sampai M4). Hitung juga jumlah percobaan penugasan, yaitu berapa kali sebuah nilai dicoba diberikan kepada variabel, termasuk yang langsung ditolak.


> **Lampiran (csp):** Empat variabel M1 sampai M4, masing-masing berdomain empat slot: Lab1-S1, Lab1-S2, Lab2-S1, Lab2-S2.
**Kunci:**
- Solusi pertama (M1,M2,M3,M4): **Lab1-S2,Lab1-S1,Lab2-S2,Lab2-S1**
- Jumlah percobaan penugasan: backtracking: **38**
- Jumlah percobaan penugasan: backtracking + forward checking: **6**
- Langkah sistematis (BT dan BT+FC): Backtracking mencoba nilai satu per satu dan mundur saat melanggar constraint; forward checking menghapus nilai tetangga yang konflik setelah tiap penugasan dan mundur segera saat domain kosong

**Cara mengerjakan:**

BACKTRACKING (periksa constraint hanya saat nilai diberikan):

M1=Lab1-S1: konsisten.

M2=Lab1-S1: melanggar slot M1≠M2.

M2=Lab1-S2: konsisten.

M3=Lab1-S1: melanggar slot M1≠M3.

M3=Lab1-S2: melanggar slot M2≠M3.

M3=Lab2-S1: konsisten.

M4=Lab1-S1: melanggar slot M1≠M4.

M4=Lab1-S2: melanggar slot M2≠M4.

M4=Lab2-S1: melanggar slot M3≠M4.

M4=Lab2-S2: melanggar sesi M4 lebih awal dari sesi M1.

Semua nilai M4 gagal, backtrack.

Kembali ke M3 (backtrack).

M3=Lab2-S2: konsisten.

M4=Lab1-S1: melanggar slot M1≠M4.

M4=Lab1-S2: melanggar slot M2≠M4.

M4=Lab2-S1: melanggar sesi M4 lebih awal dari sesi M1.

M4=Lab2-S2: melanggar slot M3≠M4.

Semua nilai M4 gagal, backtrack.

Kembali ke M3 (backtrack).

Semua nilai M3 gagal, backtrack.

Kembali ke M2 (backtrack).

M2=Lab2-S1: melanggar sesi M1≠sesi M2.

M2=Lab2-S2: konsisten.

M3=Lab1-S1: melanggar slot M1≠M3.

M3=Lab1-S2: melanggar M3 di Lab2.

M3=Lab2-S1: konsisten.

M4=Lab1-S1: melanggar slot M1≠M4.

M4=Lab1-S2: melanggar sesi M4 lebih awal dari sesi M1.

M4=Lab2-S1: melanggar slot M3≠M4.

M4=Lab2-S2: melanggar slot M2≠M4.

Semua nilai M4 gagal, backtrack.

Kembali ke M3 (backtrack).

M3=Lab2-S2: melanggar slot M2≠M3.

Semua nilai M3 gagal, backtrack.

Kembali ke M2 (backtrack).

Semua nilai M2 gagal, backtrack.

Kembali ke M1 (backtrack).

M1=Lab1-S2: konsisten.

M2=Lab1-S1: konsisten.

M3=Lab1-S1: melanggar slot M2≠M3.

M3=Lab1-S2: melanggar slot M1≠M3.

M3=Lab2-S1: konsisten.

M4=Lab1-S1: melanggar slot M2≠M4.

M4=Lab1-S2: melanggar slot M1≠M4.

M4=Lab2-S1: melanggar slot M3≠M4.

M4=Lab2-S2: melanggar sesi M4 lebih awal dari sesi M1.

Semua nilai M4 gagal, backtrack.

Kembali ke M3 (backtrack).

M3=Lab2-S2: konsisten.

M4=Lab1-S1: melanggar slot M2≠M4.

M4=Lab1-S2: melanggar slot M1≠M4.

M4=Lab2-S1: konsisten.

Jumlah percobaan: 38. Solusi: Lab1-S2,Lab1-S1,Lab2-S2,Lab2-S1.



BACKTRACKING + FORWARD CHECKING (domain awal M3 = {Lab2-S1, Lab2-S2} setelah unary constraint):

M1=Lab1-S1: M2: hapus Lab1-S1, Lab2-S1; M4: hapus Lab1-S1, Lab1-S2, Lab2-S1, Lab2-S2. Domain M4 kosong, batalkan.

M1=Lab1-S2: M2: hapus Lab1-S2, Lab2-S2; M4: hapus Lab1-S2, Lab2-S2.

M2=Lab1-S1: M4: hapus Lab1-S1.

M3=Lab2-S1: M4: hapus Lab2-S1. Domain M4 kosong, batalkan.

M3=Lab2-S2: tidak ada nilai dihapus.

M4=Lab2-S1: tidak ada nilai dihapus.

Jumlah percobaan: 6. Solusi: Lab1-S2,Lab1-S1,Lab2-S2,Lab2-S1.



Perbedaan kunci: pada M1=Lab1-S1, FC langsung melihat domain M4 kosong (tidak ada sesi lebih awal dari Sesi 1) dan membatalkan penugasan, sedangkan backtracking baru menyadarinya setelah menugaskan M2, M3, lalu gagal pada M4 berkali-kali.


### P1-B4-c [Perbedaan backtracking dan forward checking] (5 poin)

**Soal:** Jelaskan perbedaan backtracking dan forward checking pada CSP, dan mengapa forward checking dapat mengurangi jumlah percobaan penugasan.

**Rubrik penilaian:**
- (1.5) Backtracking: DFS yang memberi satu variabel per level dan mundur hanya setelah melanggar constraint
- (1.5) Forward checking: setelah tiap penugasan, hapus nilai domain tetangga yang konflik
- (1) Deteksi dini: domain kosong langsung memotong cabang sebelum variabel lain diisi
- (1) Kaitkan dengan soal: M1=Lab1-S1 langsung gagal pada FC karena domain M4 kosong

**Contoh jawaban lengkap:** Backtracking adalah DFS yang menugaskan satu variabel per level dan mundur ketika sebuah nilai melanggar constraint dengan variabel yang sudah terisi. Forward checking menambahkan penyaringan: setiap kali variabel diberi nilai, nilai pada domain variabel tetangga yang bertentangan dihapus. Bila sebuah domain menjadi kosong, cabang itu langsung ditinggalkan. Pada soal ini, M1=Lab1-S1 mengosongkan domain M4 sehingga FC membatalkannya seketika, sedangkan backtracking harus mencoba banyak kombinasi M2, M3, M4 lebih dulu.

**Cara mengerjakan:**

FC mendeteksi kegagalan lebih awal (fail early) dengan biaya tambahan pemeliharaan domain. Hubungkan dengan hasil percobaan pada (b): 6 percobaan untuk FC dibanding 38 untuk backtracking murni.


## Soal 5 (KPR, 15 poin): Propositional Logic


### P1-B5-a [Knowledge base Wumpus] (6 poin)

**Soal:** Perhatikan gambar dunia Wumpus berikut (hanya pits dan breeze; tanpa stench dan wumpus). Simbol: P(i,j) benar bila ada pit di baris i kolom j; B(i,j) benar bila terasa breeze di baris i kolom j. Petak bertetangga adalah petak atas, bawah, kiri, kanan. Buatlah knowledge base (KB) dalam propositional logic untuk situasi pada gambar, yaitu fakta persepsi, fakta bahwa petak yang dikunjungi aman, dan aturan hubungan breeze dengan pit.


> **Lampiran (grid):** Grid 4x4, i = baris, j = kolom. Agen telah mengunjungi (1,1) dan tidak merasakan breeze, lalu mengunjungi (1,2) dan merasakan breeze. Petak (2,1), (2,2), dan (1,3) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi agen, B = agen merasakan breeze di petak itu, ? = petak belum dikunjungi. Sel: (1,1) A, (1,2) A,B, (2,1) ?, (2,2) ?, (1,3) ?
**Kunci:**
- Fakta persepsi: ¬B(1,1) ∧ B(1,2)
- Petak dikunjungi aman: ¬P(1,1) ∧ ¬P(1,2)
- Aturan breeze (1,1): B(1,1) ⇔ (P(1,2) ∨ P(2,1))
- Aturan breeze (1,2): B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2))

**Cara mengerjakan:**

KB: (1) ¬B(1,1); (2) B(1,2); (3) ¬P(1,1); (4) ¬P(1,2); (5) B(1,1) ⇔ (P(1,2) ∨ P(2,1)); (6) B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2)). Aturan breeze memakai bikondisional karena breeze terjadi jika dan hanya jika setidaknya satu tetangga berisi pit. Kesalahan umum: memakai implikasi satu arah sehingga ¬B tidak dapat dipakai untuk menyimpulkan tidak adanya pit.


### P1-B5-b [Model checking dan entailment] (9 poin)

**Soal:** Gunakan pendekatan model checking dan konsep entailment. Batasi variabel pada P(2,1), P(2,2), dan P(1,3) (8 model); petak (1,1) dan (1,2) sudah dikunjungi sehingga tidak berisi pit. Jawab: berapa jumlah model yang memenuhi KB, lalu tentukan apakah KB meng-entail bahwa (i) petak (2,1) aman, (ii) petak (2,2) aman, dan (iii) petak (1,3) aman.


> **Lampiran (grid):** Grid 4x4, i = baris, j = kolom. Agen telah mengunjungi (1,1) dan tidak merasakan breeze, lalu mengunjungi (1,2) dan merasakan breeze. Petak (2,1), (2,2), dan (1,3) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi agen, B = agen merasakan breeze di petak itu, ? = petak belum dikunjungi. Sel: (1,1) A, (1,2) A,B, (2,1) ?, (2,2) ?, (1,3) ?
**Kunci:**
- Jumlah model yang memenuhi KB: **3**
- KB ⊨ (2,1) aman? (Ya/Tidak): **Ya**
- KB ⊨ (2,2) aman? (Ya/Tidak): **Tidak**
- KB ⊨ (1,3) aman? (Ya/Tidak): **Tidak**

**Cara mengerjakan:**

Dari ¬B(1,1) dan aturan (5): ¬P(1,2) ∧ ¬P(2,1), sehingga P(2,1)=F pada semua model. Dari B(1,2) dan aturan (6) dengan P(1,1)=F: P(1,3) ∨ P(2,2) harus benar. Model yang memenuhi KB (dari 8 kombinasi):

Model 1: P(2,1)=F, P(2,2)=F, P(1,3)=T

Model 2: P(2,1)=F, P(2,2)=T, P(1,3)=F

Model 3: P(2,1)=F, P(2,2)=T, P(1,3)=T

Jumlah model = 3. Entailment: KB ⊨ α bila α benar di semua model KB. (i) ¬P(2,1) benar di semua model, jadi (2,1) aman: Ya. (ii) ¬P(2,2) salah pada model dengan P(2,2)=T, jadi tidak ter-entail: Tidak. (iii) ¬P(1,3) salah pada model dengan P(1,3)=T: Tidak. Artinya agen boleh maju ke (2,1), tetapi tidak boleh memastikan (2,2) atau (1,3) aman.


## Soal 6 (KPR, 15 poin): First Order Logic

Tuliskan translasi untuk setiap sintaks First Order Logic (FOL) di bawah ini.


### P1-B6-a [Terjemahan FOL ke bahasa natural] (3 poin)

**Soal:** Terjemahkan kalimat First Order Logic berikut ke dalam bahasa natural. Predikat: Dosen(x), Matkul(x), Sulit(x), Mengajar(x,y) (x mengajar y).

∀x (Dosen(x) ⇒ ∃y (Matkul(y) ∧ Mengajar(x,y)))

**Kunci:**
- Terjemahan: Setiap dosen mengajar setidaknya satu mata kuliah.

**Cara mengerjakan:**

Kalimat: ∀x (Dosen(x) ⇒ ∃y (Matkul(y) ∧ Mengajar(x,y)))

Terjemahan: Setiap dosen mengajar setidaknya satu mata kuliah.

∀ berpasangan dengan ⇒ (untuk semua dosen), ∃ berpasangan dengan ∧ (ada mata kuliah yang diajar). Urutan kuantor ∀x lalu ∃y berarti mata kuliahnya boleh berbeda untuk tiap dosen.


### P1-B6-b [Terjemahan FOL ke bahasa natural] (3 poin)

**Soal:** Terjemahkan kalimat First Order Logic berikut ke dalam bahasa natural. Predikat: Dosen(x), Matkul(x), Sulit(x), Mengajar(x,y) (x mengajar y).

∃x (Matkul(x) ∧ ¬Sulit(x))

**Kunci:**
- Terjemahan: Ada (setidaknya satu) mata kuliah yang tidak sulit.

**Cara mengerjakan:**

Kalimat: ∃x (Matkul(x) ∧ ¬Sulit(x))

Terjemahan: Ada (setidaknya satu) mata kuliah yang tidak sulit.

∃ dengan ∧: benar bila terdapat minimal satu objek yang merupakan mata kuliah dan tidak sulit.


### P1-B6-c [Terjemahan FOL ke bahasa natural] (4 poin)

**Soal:** Terjemahkan kalimat First Order Logic berikut ke dalam bahasa natural. Predikat: Dosen(x), Matkul(x), Sulit(x), Mengajar(x,y) (x mengajar y).

¬∃x (Matkul(x) ∧ Sulit(x))

**Kunci:**
- Terjemahan: Tidak ada mata kuliah yang sulit (semua mata kuliah tidak sulit).

**Cara mengerjakan:**

Kalimat: ¬∃x (Matkul(x) ∧ Sulit(x))

Terjemahan: Tidak ada mata kuliah yang sulit (semua mata kuliah tidak sulit).

¬∃x (P ∧ Q) ekuivalen dengan ∀x (P ⇒ ¬Q): untuk setiap objek, jika mata kuliah maka tidak sulit.


### P1-B6-d [Terjemahan FOL ke bahasa natural] (5 poin)

**Soal:** Terjemahkan kalimat First Order Logic berikut ke dalam bahasa natural. Predikat: Dosen(x), Matkul(x), Sulit(x), Mengajar(x,y) (x mengajar y).

∀x ∀y ((Dosen(x) ∧ Mengajar(x,y)) ⇒ Matkul(y))

**Kunci:**
- Terjemahan: Apa pun yang diajar oleh seorang dosen adalah mata kuliah.

**Cara mengerjakan:**

Kalimat: ∀x ∀y ((Dosen(x) ∧ Mengajar(x,y)) ⇒ Matkul(y))

Terjemahan: Apa pun yang diajar oleh seorang dosen adalah mata kuliah.

Dua kuantor universal dengan implikasi: untuk semua x dan y, jika x dosen dan x mengajar y, maka y adalah mata kuliah. Ini membatasi jenis objek yang dapat diajar.


---

# Paket Simulasi 2

Aturan: Soal ujian wajib dikumpulkan kembali; Sifat ujian adalah catatan tertutup; Soal dikerjakan sejujur-jujurnya dengan mendahulukan soal yang dianggap mudah; Bagian MKD: boleh memakai kalkulator; bagian KPR: tanpa kalkulator; Pisahkan lembar jawaban berdasarkan kode dosen (MKD dan KPR); Paket ini sedikit lebih sulit daripada contoh asli.


## Soal 1 (MKD, 15 poin): Pendahuluan Artificial Intelligence


### P2-B1-a [Kapabilitas AI dan isu etika] (8 poin)

**Soal:** Sebutkan empat pilar kapabilitas utama AI modern, lalu jelaskan tiga ranah tantangan etika AI (bias algoritma, privasi dan hak cipta, serta dampak lingkungan) masing-masing dengan satu contoh kasus.

**Rubrik penilaian:**
- (2) Empat pilar: decision-making, problem-solving, learning, serta integrasi perception, reasoning, dan action
- (2) Bias algoritma: data latih tidak representatif menghasilkan diskriminasi sistematis; contoh alat rekrutmen yang merugikan pelamar wanita
- (2) Privasi dan hak cipta: data besar dari internet dipakai tanpa izin pemilik; contoh generator gambar atau model bahasa
- (2) Lingkungan: pelatihan model besar membutuhkan daya listrik dan GPU besar sehingga jejak karbon tinggi; perlunya Green AI

**Contoh jawaban lengkap:** Empat pilar kapabilitas AI: pengambilan keputusan (decision-making), pemecahan masalah (problem-solving), pembelajaran dari data (learning), serta integrasi persepsi, penalaran, dan aksi. Tiga ranah etika: (1) Bias algoritma: jika data latih tidak representatif atau memuat bias historis, keputusan model mendiskriminasi; contohnya alat rekrutmen berbasis AI yang menurunkan nilai resume pelamar wanita. (2) Privasi dan hak cipta: model dilatih dengan data internet tanpa persetujuan pemilik dan tanpa kompensasi kreator, misalnya aplikasi generator gambar. (3) Lingkungan: pelatihan model besar memakai listrik dan GPU sangat besar sehingga jejak karbon tinggi, mendorong riset Green AI.

**Cara mengerjakan:**

Soal ini mengikuti materi dosen tentang kapabilitas AI dan etika AI. Cek ke slide dosen bila contoh kasus yang dibahas berbeda; contoh lain yang relevan tetap diterima. Kesalahan umum: hanya menyebut isu tanpa contoh, atau menyamakan bias dengan kesalahan teknis acak.


### P2-B1-b [Tata kelola etika AI] (7 poin)

**Soal:** Etika AI memerlukan kontribusi berbagai pemangku kepentingan. Pilih tiga dari lima aktor berikut dan jelaskan peran masing-masing beserta satu contoh: academics, government, intergovernmental entities, non-profit organizations, private companies. Jelaskan juga mengapa tata kelola tidak cukup dibebankan pada satu aktor saja.

**Rubrik penilaian:**
- (2) Peran dan contoh aktor pertama
- (2) Peran dan contoh aktor kedua
- (2) Peran dan contoh aktor ketiga
- (1) Alasan perlunya kolaborasi: tiap aktor punya kewenangan dan kepentingan berbeda (teori, regulasi, konsensus global, inklusivitas, praktik industri)

**Contoh jawaban lengkap:** Academics mengembangkan fondasi teori, metodologi debiasing, dan riset interdisipliner yang menjadi dasar regulasi. Government merumuskan kerangka regulasi nasional, misalnya laporan NSTC 2016 di AS tentang kesiapan menghadapi masa depan AI. Intergovernmental entities membangun konsensus internasional, misalnya kesepakatan 193 negara anggota UNESCO pada 2021 tentang etika AI. Non-profit menjaga inklusivitas (Black in AI, Queer in AI) dan merumuskan pedoman seperti 23 Asilomar AI Principles. Private companies membentuk tim pengawas etika internal dan kode etik. Satu aktor tidak cukup karena riset tanpa regulasi tidak mengikat, regulasi tanpa praktik industri tidak efektif, dan tanpa kelompok minoritas representasi tidak terjamin.

**Cara mengerjakan:**

Soal ini mengikuti materi dosen (Tabel pemangku kepentingan etika AI). Tandai untuk dicek ke slide dosen. Jawaban benar bila tiga aktor dijelaskan dengan peran yang tepat dan contoh nyata.


## Soal 2 (MKD, 20 poin): Intelligent Agents

A. Tentukan Benar (B) atau Salah (S) dan berikan alasan singkat. B. Rumuskan masalah pencarian.


### P2-B2-a [Jenis agent] (2 poin)

**Soal:** Simple reflex agent dapat selalu bertindak rasional pada setiap task environment yang partially observable.

**Kunci:** S. Alasan: Tanpa internal state, simple reflex agent hanya melihat percept saat ini yang dapat ambigu pada lingkungan partially observable, sehingga bisa memilih aksi buruk atau berputar tanpa akhir.

**Cara mengerjakan:**

Salah. Simple reflex agent memilih aksi dari percept saat ini saja. Pada lingkungan partially observable, percept yang sama dapat berasal dari state dunia yang berbeda, sehingga aturan kondisi-aksi sering gagal (contoh: agent pembersih tanpa sensor lokasi dapat berosilasi). Solusinya memakai internal state (model-based agent). Pernyataan hanya bisa benar pada lingkungan tertentu yang cukup sederhana, bukan 'setiap' lingkungan.


### P2-B2-b [Properti environment] (2 poin)

**Soal:** Pada stochastic environment, state berikutnya tidak sepenuhnya ditentukan oleh state saat ini dan aksi yang dilakukan agent.

**Kunci:** B. Alasan: Itu definisi stochastic; pada deterministic, state berikutnya ditentukan sepenuhnya oleh state saat ini dan aksi.

**Cara mengerjakan:**

Benar. Stochastic berarti ada unsur ketidakpastian pada transisi state, sehingga agent memerlukan model probabilitas dan perencanaan ulang (re-planning).


### P2-B2-c [Properti environment] (2 poin)

**Soal:** Wumpus world bersifat fully observable, deterministic, dan static.

**Kunci:** S. Alasan: Wumpus world partially observable karena agent hanya menerima percept lokal (stench, breeze, glitter); deterministic dan static benar.

**Cara mengerjakan:**

Salah pada satu detail: Wumpus world deterministic dan static, tetapi bukan fully observable. Agent harus menyimpulkan lokasi pit dan wumpus dari percept lokal dengan memori internal dan penalaran logis.


### P2-B2-d [Jenis agent] (2 poin)

**Soal:** Utility-based agent dapat memilih di antara dua aksi yang sama-sama mencapai tujuan dengan mempertimbangkan tingkat kepuasan dari state hasilnya.

**Kunci:** B. Alasan: Fungsi utilitas memberi nilai pada state sehingga agent dapat membandingkan jalur yang sama-sama mencapai tujuan.

**Cara mengerjakan:**

Benar. Goal-based agent hanya tahu tujuan tercapai atau tidak; utility-based agent menambahkan ukuran seberapa baik state tersebut sehingga dapat memilih jalur yang lebih cepat, aman, atau murah.


### P2-B2-e [Rasionalitas] (2 poin)

**Soal:** Performance measure sebaiknya dirancang berdasarkan bagaimana agent menilai kondisi internalnya sendiri, bukan berdasarkan perubahan nyata di environment.

**Kunci:** S. Alasan: Performance measure harus menilai perubahan aktual di lingkungan; ukuran berbasis persepsi atau kondisi internal agent mudah dimanipulasi dan menyesatkan.

**Cara mengerjakan:**

Salah. Ukuran kinerja yang baik bersifat objektif dan berbasis hasil nyata di environment (misalnya jumlah petak bersih), bukan pada anggapan agent bahwa tugasnya berhasil.


### P2-B2-f [State representation] (10 poin)

**Soal:** Sebuah robot terjebak di dalam labirin berukuran MxN pada lampiran. Pintu keluar terkunci dan hanya terbuka setelah robot menekan tombol (cukup dengan melewati sel tombol). Robot dapat bergerak satu langkah ke atas, bawah, kiri, atau kanan pada setiap time step selama tidak ada dinding. Tombol dan pintu bersifat statis. Tujuan: keluar dengan langkah sesedikit mungkin. Tuliskan secara singkat representasi states, actions, successor, dan goal test (tidak perlu menyelesaikan labirin).


> **Lampiran (labirin):** Labirin 7x7 (baris dari atas, kolom dari kiri). Robot di baris 2 kolom 2, tombol di baris 3 kolom 6, pintu di baris 6 kolom 5. Dinding berupa tanda #.

```
#######
#R..#.#
#.#.#K#
#.#...#
#.###.#
#...D.#
#######
```
> Legenda: # = dinding, . = sel kosong, R = posisi awal robot, K = tombol (kunci pembuka pintu), D = pintu keluar
**Kunci:**
- States: (baris, kolom, tombol_ditekan) dengan tombol_ditekan ∈ {false, true}; state awal = (posisi R, false)
- Actions: Up, Down, Left, Right (ke sel bersebelahan yang bukan dinding dan masih di dalam grid)
- Successor: Posisi berpindah ke sel tujuan; bila sel tujuan adalah sel tombol maka tombol_ditekan menjadi true, selain itu status tetap; cost tiap langkah = 1
- Goal test: Posisi robot = sel pintu DAN tombol_ditekan = true

**Cara mengerjakan:**

Jawaban model: state = (baris, kolom, tombol_ditekan). Status tombol wajib masuk ke state karena dua state dengan posisi sama tetapi status tombol berbeda memiliki masa depan berbeda (pintu hanya sah dilewati bila tombol sudah ditekan). Actions = gerak ke empat arah yang bukan dinding. Successor = posisi baru; jika sel baru adalah sel tombol maka tombol_ditekan = true. Goal test = di sel pintu dan tombol_ditekan = true. Cost = 1 per langkah sehingga rencana terpendek = langkah paling sedikit. Ukuran ruang state paling banyak M x N x 2. Sebagai pengecekan, BFS pada labirin lampiran memberi rencana terpendek 11 langkah (lewat sel tombol dulu, baru ke pintu). Kesalahan umum: hanya memakai (baris, kolom) sehingga goal test tidak dapat menyatakan syarat tombol.


## Soal 3 (MKD, 20 poin): Uninformed dan Informed Search Strategies

Perhatikan state search graph pada lampiran (ada siklus A-B) lalu lengkapi Tabel 1.


> **Lampiran (graf_pencarian):** Graf berarah dengan start S dan goal G. Cost tiap sisi dan nilai heuristik h(n) tertera pada lampiran. Successor setiap node: S → A (cost 2), C (cost 4); A → B (cost 1), D (cost 6); B → A (cost 1); C → D (cost 2), G (cost 9); D → G (cost 3); G → (tidak ada successor). Nilai heuristik: h(S)=8, h(A)=8, h(B)=3, h(C)=4, h(D)=3, h(G)=0.
> Sisi (dari -> ke : cost): S->A:2; S->C:4; A->B:1; A->D:6; B->A:1; C->D:2; C->G:9; D->G:3
> Heuristik: h(S)=8, h(A)=8, h(B)=3, h(C)=4, h(D)=3, h(G)=0

### P2-B3-a [Tracing graf] (15 poin)

**Soal:** Perhatikan state search graph pada lampiran. Cost perlangkah (step cost) tertulis pada setiap sisi dan nilai heuristik h(n) pada setiap node. Pencarian dimulai dari S dan berakhir di goal node G. Konvensi: graph search dengan explored set; goal test dilakukan saat node diekspansi (G ikut dicantumkan pada Order of Expansion); successor dikembalikan left-to-right sesuai urutan pada lampiran; jika prioritas seri, node yang lebih dulu masuk frontier diekspansi lebih dulu. Lengkapi Tabel 1: tulis urutan node dengan tanda hubung (contoh: S-A-B-G), dan tulis none jika goal tidak pernah ditemukan.

**Kunci:**
- Depth First Search: Order of Expansion: **S-A-B-D-G**
- Depth First Search: Path Found: **S-A-D-G**
- Depth First Search: Cost Path Found: **11**
- Breadth First Search: Order of Expansion: **S-A-C-B-D-G**
- Breadth First Search: Path Found: **S-C-G**
- Breadth First Search: Cost Path Found: **13**
- Uniform Cost Search: Order of Expansion: **S-A-B-C-D-G**
- Uniform Cost Search: Path Found: **S-C-D-G**
- Uniform Cost Search: Cost Path Found: **9**
- Greedy (Best-First) Search: Order of Expansion: **S-C-G**
- Greedy (Best-First) Search: Path Found: **S-C-G**
- Greedy (Best-First) Search: Cost Path Found: **13**
- A* Search: Order of Expansion: **S-C-D-G**
- A* Search: Path Found: **S-C-D-G**
- A* Search: Cost Path Found: **9**

**Cara mengerjakan:**

[Depth First Search]

Ekspansi 1: S. Frontier (stack, teratas di kiri): [A, C]. Explored: {S}.

Ekspansi 2: A. Frontier (stack, teratas di kiri): [B, D, C]. Explored: {A, S}.

Ekspansi 3: B. Frontier (stack, teratas di kiri): [D, C]. Explored: {A, B, S}.

Ekspansi 4: D. Frontier (stack, teratas di kiri): [G, C]. Explored: {A, B, D, S}.

Ekspansi 5: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-D-G; Path Found S-A-D-G; Cost 11.



[Breadth First Search]

Ekspansi 1: S. Frontier (queue, depan di kiri): [A, C]. Explored: {S}.

Ekspansi 2: A. Frontier (queue, depan di kiri): [C, B, D]. Explored: {A, S}.

Ekspansi 3: C. Frontier (queue, depan di kiri): [B, D, G]. Explored: {A, C, S}.

Ekspansi 4: B. Frontier (queue, depan di kiri): [D, G]. Explored: {A, B, C, S}.

Ekspansi 5: D. Frontier (queue, depan di kiri): [G]. Explored: {A, B, C, D, S}.

Ekspansi 6: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-C-B-D-G; Path Found S-C-G; Cost 13.



[Uniform Cost Search]

Ekspansi 1: S (g=0). Frontier (urut prioritas): [A(2), C(4)]. Explored: {S}.

Ekspansi 2: A (g=2). Frontier (urut prioritas): [B(3), C(4), D(8)]. Explored: {A, S}.

Ekspansi 3: B (g=3). Frontier (urut prioritas): [C(4), D(8)]. Explored: {A, B, S}.

Ekspansi 4: C (g=4). Frontier (urut prioritas): [D(6), G(13)]. Explored: {A, B, C, S}.

Ekspansi 5: D (g=6). Frontier (urut prioritas): [G(9)]. Explored: {A, B, C, D, S}.

Ekspansi 6: G (g=9) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-D-G; Path Found S-C-D-G; Cost 9.



[Greedy (Best-First) Search]

Ekspansi 1: S (h=8). Frontier (urut prioritas): [C(4), A(8)]. Explored: {S}.

Ekspansi 2: C (h=4). Frontier (urut prioritas): [G(0), D(3), A(8)]. Explored: {C, S}.

Ekspansi 3: G (h=0) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-C-G; Path Found S-C-G; Cost 13.



[A* Search]

Ekspansi 1: S (g=0, h=8, f=8). Frontier (urut prioritas): [C(8), A(10)]. Explored: {S}.

Ekspansi 2: C (g=4, h=4, f=8). Frontier (urut prioritas): [D(9), A(10), G(13)]. Explored: {C, S}.

Ekspansi 3: D (g=6, h=3, f=9). Frontier (urut prioritas): [G(9), A(10)]. Explored: {C, D, S}.

Ekspansi 4: G (g=9, h=0, f=9) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-C-D-G; Path Found S-C-D-G; Cost 9.



Catatan: Order of Expansion dan Path Found bisa berbeda karena node yang diekspansi belum tentu berada di jalur akhir (misalnya pada BFS, UCS, dan A*).


### P2-B3-b [Perbandingan hasil] (2 poin)

**Soal:** Setelah Tabel 1 terisi, strategi manakah yang menghasilkan Cost Path Found terendah? (jawaban bisa lebih dari satu; pisahkan dengan koma)

**Kunci:** UCS, A*

**Cara mengerjakan:**

Cost per strategi: Depth First Search=11, Breadth First Search=13, Uniform Cost Search=9, Greedy (Best-First) Search=13, A* Search=9. Cost terendah adalah 9, dicapai oleh: UCS, A*. Perhatikan bahwa DFS, BFS, dan Greedy tidak menjamin optimalitas pada graf berbobot; UCS selalu optimal, dan A* optimal bila h admissible.


### P2-B3-c [Consistent heuristic dan tree search] (3 poin)

**Soal:** Heuristik dikatakan consistent bila h(n) ≤ c(n,n') + h(n') untuk setiap sisi (n,n'). (i) Apakah heuristik pada graf konsisten? (ii) Jika tidak, sebutkan sisi yang melanggar (tulis dalam format X-Y). (iii) Jika DFS dijalankan sebagai tree search TANPA explored set dengan urutan successor yang sama, apakah goal G ditemukan? Jawab ya atau none.

**Kunci:**
- Consistent? (Ya/Tidak): **Tidak**
- Sisi yang melanggar (X-Y): **A-B**
- DFS tree search menemukan G? (ya/none): **none**

**Cara mengerjakan:**

Pemeriksaan tiap sisi: (A,B): h(A)=8 > c+h(B)=1+3=4. Sisi lain memenuhi pertidaksamaan. Jadi heuristik TIDAK consistent walaupun admissible (h*(A)=9 sedangkan h(A)=8, h*(B)=10, dll. semuanya ≥ h). Perhatikan: admissible tidak otomatis consistent. Pada tree search tanpa explored set, DFS memperluas S lalu A (anak pertama), lalu B (anak pertama A), lalu A lagi (B hanya punya anak A), dan seterusnya: urutan ekspansi S-A-B-A-B-A-B-A-B-A-B-A-... tidak pernah berakhir sehingga G tidak ditemukan (none). Dengan graph search dan explored set, siklus A-B dipotong sehingga DFS tetap menemukan G (lihat Tabel 1).


## Soal 4 (KPR, 15 poin): Constraint Satisfaction Problem (CSP)


### P2-B4-a [Definisi arc consistency] (3 poin)

**Soal:** Jelaskan definisi arc consistency pada CSP.

**Rubrik penilaian:**
- (2) Arc (Xi,Xj) konsisten bila untuk setiap nilai di domain Xi terdapat setidaknya satu nilai di domain Xj yang memenuhi constraint antara keduanya
- (1) Arc bersifat terarah; nilai tanpa pasangan dihapus dari domain Xi, dan CSP arc consistent bila semua arc konsisten

**Contoh jawaban lengkap:** Sebuah arc terarah (Xi,Xj) disebut arc consistent jika untuk setiap nilai a pada domain Xi terdapat minimal satu nilai b pada domain Xj sehingga pasangan (a,b) memenuhi constraint antara Xi dan Xj. Nilai a yang tidak memiliki pendukung dihapus dari domain Xi. Sebuah CSP arc consistent bila semua arc-nya konsisten.

**Cara mengerjakan:**

Kata kunci: setiap nilai, minimal satu pendukung, terarah. Kesalahan umum: menganggap arc consistency berarti sudah ada solusi.


### P2-B4-b [Pemeriksaan arc] (3 poin)

**Soal:** Perhatikan CSP pada lampiran. Periksa arc (X,Y) dan arc (Y,X) pada kondisi domain awal (sebelum ada penghapusan). Apakah arc (X,Y) konsisten? Nilai mana yang harus dihapus dari domain X karena arc tersebut? Apakah arc (Y,X) konsisten? (Jawab Ya/Tidak dan tulis angka.)


> **Lampiran (csp):** Tiga variabel X, Y, Z. Domain: X={1,2,3,4,5,6}, Y={2,4,6,8,10}, Z={3,4,5,6,7,8,9}. Constraint biner: Y=2X, Z<Y, Z>X.
**Kunci:**
- Arc (X,Y) konsisten?: **Tidak**
- Nilai yang dihapus dari X oleh arc (X,Y): **6**
- Arc (Y,X) konsisten?: **Ya**

**Cara mengerjakan:**

Arc (X,Y) memerlukan untuk tiap x ada y = 2x di domain Y = {2,4,6,8,10}: x=1→2, 2→4, 3→6, 4→8, 5→10 semuanya ada, tetapi x=6 membutuhkan y=12 yang tidak ada, jadi 6 dihapus: arc (X,Y) TIDAK konsisten. Arc (Y,X) memerlukan untuk tiap y ada x = y/2 di X = {1,...,6}: y=2→1, 4→2, 6→3, 8→4, 10→5 semuanya ada, jadi arc (Y,X) KONSISTEN. Arc konsisten pada satu arah tidak menjamin arah sebaliknya konsisten.


### P2-B4-c [Menjadikan CSP arc consistent (AC-3)] (6 poin)

**Soal:** Buat CSP pada lampiran arc consistent dengan memeriksa semua arc dua arah dan menyebarkan penghapusan nilai sampai tidak ada perubahan. Tuliskan domain akhir tiap variabel dalam urutan menaik, dipisahkan koma tanpa spasi (contoh: 1,2,3).


> **Lampiran (csp):** Tiga variabel X, Y, Z. Domain: X={1,2,3,4,5,6}, Y={2,4,6,8,10}, Z={3,4,5,6,7,8,9}. Constraint biner: Y=2X, Z<Y, Z>X.
**Kunci:**
- Domain akhir X: **2,3,4,5**
- Domain akhir Y: **4,6,8,10**
- Domain akhir Z: **3,4,5,6,7,8,9**

**Cara mengerjakan:**

Penyebaran dengan AC-3 (antrean arc awal: (X,Y),(Y,X),(Y,Z),(Z,Y),(X,Z),(Z,X)):

Arc (X,Y): hapus [6] dari X. X=[1, 2, 3, 4, 5]

Arc (Y,X): konsisten.

Arc (Y,Z): hapus [2] dari Y. Y=[4, 6, 8, 10]

Arc (Z,Y): konsisten.

Arc (X,Z): konsisten.

Arc (Z,X): konsisten.

Arc (X,Y): hapus [1] dari X. X=[2, 3, 4, 5]

Arc (Z,X): konsisten.

Domain akhir: X={2,3,4,5}, Y={4,6,8,10}, Z={3,...,9}. Ringkasan sebab: Y=2 tidak punya Z yang memenuhi Z<2 sehingga dihapus; karena Y=2 hilang, X=1 kehilangan pasangan (Y=2X) dan ikut dihapus; X=6 dihapus sejak awal karena Y=12 tidak ada.


### P2-B4-d [Arc consistency vs forward checking] (3 poin)

**Soal:** Jelaskan perbedaan arc consistency dengan forward checking, dan mengapa domain yang sudah arc consistent belum tentu berarti CSP memiliki solusi.

**Rubrik penilaian:**
- (1) Forward checking hanya memeriksa tetangga dari variabel yang baru diberi nilai
- (1) Arc consistency menyebarkan penghapusan berantai ke seluruh arc sampai stabil (AC-3, MAC)
- (1) Domain arc consistent belum menjamin solusi global: constraint banyak variabel dapat tetap tak terpenuhi, sehingga masih diperlukan search

**Contoh jawaban lengkap:** Forward checking hanya memangkas domain tetangga langsung dari variabel yang baru diberi nilai. Arc consistency lebih kuat karena penghapusan nilai pada satu variabel dipropagasikan ke variabel lain secara berantai hingga seluruh arc konsisten (AC-3; bila dipakai di dalam search disebut MAC). Namun arc consistency hanya memeriksa pasangan variabel: domain bisa tidak kosong sementara kombinasi seluruh variabel tetap tak memenuhi semua constraint, sehingga search tetap diperlukan.

**Cara mengerjakan:**

Tiga poin: cakupan FC (satu langkah tetangga), cakupan AC (propagasi berantai), keterbatasan AC (bukan jaminan solusi).


## Soal 5 (KPR, 15 poin): Propositional Logic


### P2-B5-a [Knowledge base Wumpus] (6 poin)

**Soal:** Perhatikan gambar dunia Wumpus (hanya pits dan breeze; tanpa stench dan wumpus). Simbol P(i,j): ada pit di baris i kolom j; B(i,j): ada breeze di baris i kolom j. Buat knowledge base (KB) propositional logic untuk situasi pada gambar, mencakup fakta persepsi, fakta petak aman, dan aturan breeze untuk tiga petak yang dikunjungi.


> **Lampiran (grid):** Grid 4x4 (i = baris, j = kolom). Agen mengunjungi (1,1) tanpa percept, lalu (2,1) dan (1,2); keduanya berbreeze. Petak (2,2), (3,1), (1,3) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi agen, B = breeze terasa di petak itu, ? = petak belum dikunjungi, kandidat pit. Sel: (1,1) A, (2,1) A,B, (1,2) A,B, (2,2) ?, (3,1) ?, (1,3) ?
**Kunci:**
- Fakta persepsi: ¬B(1,1) ∧ B(2,1) ∧ B(1,2)
- Petak dikunjungi aman: ¬P(1,1) ∧ ¬P(2,1) ∧ ¬P(1,2)
- Aturan B(1,1): B(1,1) ⇔ (P(1,2) ∨ P(2,1))
- Aturan B(2,1): B(2,1) ⇔ (P(1,1) ∨ P(3,1) ∨ P(2,2))
- Aturan B(1,2): B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2))

**Cara mengerjakan:**

KB: ¬B(1,1); B(2,1); B(1,2); ¬P(1,1); ¬P(2,1); ¬P(1,2); B(1,1) ⇔ (P(1,2) ∨ P(2,1)); B(2,1) ⇔ (P(1,1) ∨ P(3,1) ∨ P(2,2)); B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2)). Dengan fakta aman, KB menyederhana menjadi (P(3,1) ∨ P(2,2)) ∧ (P(1,3) ∨ P(2,2)).


### P2-B5-b [Model checking dan entailment] (9 poin)

**Soal:** Gunakan model checking dengan variabel P(2,2), P(3,1), P(1,3) (8 model; petak yang dikunjungi tidak berisi pit). Jawab: (i) jumlah model yang memenuhi KB; (ii) apakah KB meng-entail bahwa (2,2) pasti berisi pit; (iii) apakah KB meng-entail bahwa (2,2) aman; (iv) apakah KB meng-entail kalimat P(2,2) ∨ (P(3,1) ∧ P(1,3)).


> **Lampiran (grid):** Grid 4x4 (i = baris, j = kolom). Agen mengunjungi (1,1) tanpa percept, lalu (2,1) dan (1,2); keduanya berbreeze. Petak (2,2), (3,1), (1,3) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi agen, B = breeze terasa di petak itu, ? = petak belum dikunjungi, kandidat pit. Sel: (1,1) A, (2,1) A,B, (1,2) A,B, (2,2) ?, (3,1) ?, (1,3) ?
**Kunci:**
- Jumlah model yang memenuhi KB: **5**
- KB ⊨ P(2,2)? (Ya/Tidak): **Tidak**
- KB ⊨ (2,2) aman? (Ya/Tidak): **Tidak**
- KB ⊨ P(2,2) ∨ (P(3,1) ∧ P(1,3))? (Ya/Tidak): **Ya**

**Cara mengerjakan:**

KB ekuivalen dengan (P(3,1) ∨ P(2,2)) ∧ (P(1,3) ∨ P(2,2)). Model yang memenuhi:

Model 1: P(2,2)=F, P(3,1)=T, P(1,3)=T

Model 2: P(2,2)=T, P(3,1)=F, P(1,3)=F

Model 3: P(2,2)=T, P(3,1)=F, P(1,3)=T

Model 4: P(2,2)=T, P(3,1)=T, P(1,3)=F

Model 5: P(2,2)=T, P(3,1)=T, P(1,3)=T

(i) 5 model: 4 model dengan P(2,2)=T (dua variabel lain bebas) ditambah 1 model P(2,2)=F, P(3,1)=P(1,3)=T. (ii) Tidak: ada model dengan P(2,2)=F. (iii) Tidak: ada model dengan P(2,2)=T, sehingga (2,2) tidak dapat dipastikan aman maupun pasti pit. (iv) Ya: pada setiap model, bila P(2,2)=F maka P(3,1) dan P(1,3) sama-sama T; KB ≡ P(2,2) ∨ (P(3,1) ∧ P(1,3)) (distribusi ∨ terhadap ∧). Agen tidak dapat menyimpulkan petak mana yang aman di antara tiga kandidat, jadi harus mengambil keputusan berisiko atau mencari informasi baru.


## Soal 6 (KPR, 15 poin): First Order Logic


### P2-B6-a [Bahasa natural ke FOL] (3 poin)

**Soal:** Terjemahkan kalimat berikut ke First Order Logic. Predikat: Dosen(x), Mahasiswa(x), Manusia(x), Lulus(x), Suka(x,y) (x menyukai y).

"Semua dosen adalah manusia."

**Kunci:**
- Rumus FOL: ∀x (Dosen(x) ⇒ Manusia(x))

**Cara mengerjakan:**

Jawaban model: ∀x (Dosen(x) ⇒ Manusia(x)). Pasangan kanonik: ∀ dengan ⇒.


### P2-B6-b [Bahasa natural ke FOL] (3 poin)

**Soal:** Terjemahkan kalimat berikut ke First Order Logic. Predikat: Dosen(x), Mahasiswa(x), Manusia(x), Lulus(x), Suka(x,y) (x menyukai y).

"Ada mahasiswa yang tidak lulus."

**Kunci:**
- Rumus FOL: ∃x (Mahasiswa(x) ∧ ¬Lulus(x))

**Cara mengerjakan:**

Jawaban model: ∃x (Mahasiswa(x) ∧ ¬Lulus(x)). Pasangan kanonik: ∃ dengan ∧.


### P2-B6-c [Bahasa natural ke FOL] (4 poin)

**Soal:** Terjemahkan kalimat berikut ke First Order Logic. Predikat: Dosen(x), Mahasiswa(x), Manusia(x), Lulus(x), Suka(x,y) (x menyukai y).

"Setiap mahasiswa menyukai paling tidak satu dosen."

**Kunci:**
- Rumus FOL: ∀x (Mahasiswa(x) ⇒ ∃y (Dosen(y) ∧ Suka(x,y)))

**Cara mengerjakan:**

Jawaban model: ∀x (Mahasiswa(x) ⇒ ∃y (Dosen(y) ∧ Suka(x,y))). ∀x di luar dan ∃y di dalam: dosen yang disukai boleh berbeda untuk tiap mahasiswa.


### P2-B6-d [Kesalahan pemodelan kuantor] (5 poin)

**Soal:** Seorang mahasiswa menerjemahkan "Ada kucing yang berwarna hitam" menjadi ∃x (Kucing(x) ⇒ Hitam(x)). Jelaskan mengapa rumus ini salah secara semantik, lalu tuliskan rumus yang benar.

**Kunci:**
- Penjelasan kesalahan: Implikasi bernilai True jika anteseden False. Cukup ada satu objek yang bukan kucing (mis. sebuah meja) maka rumus bernilai benar secara vacuous, tanpa ada kucing hitam sama sekali.
- Rumus yang benar: ∃x (Kucing(x) ∧ Hitam(x))

**Cara mengerjakan:**

Kesalahan: ∃ dipasangkan dengan ⇒. Karena P ⇒ Q ≡ ¬P ∨ Q, rumus ini benar jika ada satu objek x yang bukan kucing, walaupun tidak ada kucing hitam. Perbaikan: ∃x (Kucing(x) ∧ Hitam(x)), yang hanya benar bila ada setidaknya satu objek yang sekaligus kucing dan hitam. Aturan praktis: ∀ dengan ⇒, ∃ dengan ∧.


---

# Paket Simulasi 3

Aturan: Soal ujian wajib dikumpulkan kembali; Sifat ujian adalah catatan tertutup; Soal dikerjakan sejujur-jujurnya dengan mendahulukan soal yang dianggap mudah; Bagian MKD: boleh memakai kalkulator; bagian KPR: tanpa kalkulator; Pisahkan lembar jawaban berdasarkan kode dosen (MKD dan KPR); Paket ini lebih sulit daripada contoh asli.


## Soal 1 (MKD, 15 poin): Pendahuluan Artificial Intelligence


### P3-B1-a [Rational vs omniscient] (8 poin)

**Soal:** Sebuah agent penyiram tanaman memeriksa sensor kelembapan, mendapati tanah kering, lalu menyiram. Sesaat kemudian hujan deras turun mendadak tanpa ada tanda-tanda sebelumnya, sehingga penyiraman itu sia-sia dan boros air. Apakah tindakan agent tersebut irasional? Jelaskan dengan membedakan rasionalitas, omniscience, dan perfection.

**Rubrik penilaian:**
- (2) Rasionalitas = memilih aksi yang memaksimalkan expected performance berdasarkan percept sequence dan prior knowledge
- (2) Omniscience/perfection = mengetahui atau memaksimalkan hasil aktual; mustahil bagi agent dengan sensor terbatas
- (2) Penerapan: keputusan menyiram wajar berdasarkan informasi yang tersedia, sehingga rasional meskipun hasilnya buruk
- (2) Penutup: rasionalitas dinilai pada saat keputusan, bukan hasil; agent rasional boleh memperbaiki dengan information gathering (mis. cek prakiraan cuaca)

**Contoh jawaban lengkap:** Tindakan itu tidak irasional. Rasionalitas berarti memilih aksi yang diharapkan memaksimalkan ukuran kinerja berdasarkan percept sequence dan pengetahuan bawaan agent; ia berbeda dari omniscience (mengetahui hasil aktual) dan perfection (memaksimalkan hasil aktual). Dengan sensor menunjukkan tanah kering dan tanpa tanda hujan, menyiram memaksimalkan expected performance. Hujan mendadak adalah faktor yang tidak terjangkau sensor, sehingga hasil buruk tidak membuat keputusan menjadi irasional. Agent rasional dapat meningkatkan kinerjanya dengan information gathering, misalnya memeriksa prakiraan cuaca sebelum menyiram.

**Cara mengerjakan:**

Pola soal sama dengan contoh Champs Élysées di materi (pintu kargo pesawat jatuh). Kunci: rasionalitas dinilai dari keputusan berdasarkan informasi saat itu, bukan dari hasil aktual.


### P3-B1-b [Empat penentu rasionalitas] (7 poin)

**Soal:** Sebutkan empat faktor yang menentukan rasionalitas suatu agent pada waktu tertentu. Lalu jelaskan mengapa agent pembersih lantai refleks sederhana (bersihkan jika kotor, jika tidak pindah petak) menjadi tidak rasional ketika semua petak sudah bersih dan setiap perpindahan dikenai penalti -1.

**Rubrik penilaian:**
- (2) Empat faktor: performance measure, prior knowledge, aksi yang dapat dilakukan, percept sequence sampai saat ini
- (1) Dengan +1 per petak bersih per time step dan tanpa penalti gerak, perilaku itu rasional
- (2) Saat semua bersih dan gerak berpenalti, agent berosilasi A-B dan skor memburuk
- (2) Agent rasional seharusnya memilih NoOp; rasionalitas bergantung pada performance measure dan lingkungan, bukan hanya aturan agent

**Contoh jawaban lengkap:** Empat penentu rasionalitas: (1) performance measure, (2) prior knowledge tentang lingkungan, (3) aksi yang dapat dilakukan, dan (4) percept sequence sampai saat ini. Pada skenario pembersih lantai standar (skor +1 per petak bersih per time step), aturan 'bersihkan jika kotor, jika tidak pindah' rasional. Jika performance measure ditambah penalti -1 untuk tiap gerakan dan semua petak telah bersih, agent refleks yang terus berpindah A-B menambah penalti tanpa menambah petak bersih, sehingga skornya buruk dan perilakunya menjadi irasional. Agent rasional akan memilih NoOp. Pelajaran: aturan agent yang sama dapat rasional atau tidak tergantung ukuran kinerja dan lingkungan.

**Cara mengerjakan:**

Kunci: rasionalitas bukan sifat intrinsik aturan agent, melainkan bergantung pada empat faktor di atas.


## Soal 2 (MKD, 20 poin): Intelligent Agents

A. Tentukan Benar (B) atau Salah (S) dan berikan alasan singkat. B. Lengkapi PEAS.


### P3-B2-a [Properti environment] (2 poin)

**Soal:** Task environment taksi otonom di jalan raya bersifat partially observable, stochastic, sequential, dynamic, continuous, dan multi-agent.

**Kunci:** B. Alasan: Itu klasifikasi standar: sensor terbatas, kejadian lalu lintas tak pasti, keputusan berantai, lingkungan terus berubah, state dan waktu kontinu, banyak pengemudi.

**Cara mengerjakan:**

Benar. Semua enam properti sesuai klasifikasi Russell dan Norvig untuk taksi otonom, lingkungan yang termasuk paling kompleks.


### P3-B2-b [Properti environment] (2 poin)

**Soal:** Pada lingkungan semi-dynamic, lingkungan itu sendiri berubah seiring berjalannya waktu ketika agent sedang berpikir, sedangkan performance score agent tidak berubah.

**Kunci:** S. Alasan: Terbalik: pada semi-dynamic, lingkungan tidak berubah oleh waktu tetapi performance score agent berkurang seiring waktu (contoh: catur dengan jam).

**Cara mengerjakan:**

Salah karena kedua klausa tertukar. Static: lingkungan dan skor tidak berubah saat agent berpikir. Semi-dynamic: lingkungan tidak berubah tetapi skor dipengaruhi waktu (catur dengan jam). Dynamic: lingkungan itu sendiri terus berubah (mengemudi).


### P3-B2-c [Jenis agent] (2 poin)

**Soal:** Model-based reflex agent membutuhkan fungsi utilitas untuk memperbarui internal state-nya.

**Kunci:** S. Alasan: Internal state diperbarui dengan model tentang bagaimana dunia berevolusi dan dampak aksi agent, bukan dengan fungsi utilitas; utilitas milik utility-based agent.

**Cara mengerjakan:**

Salah. Model-based reflex agent memakai model transisi dunia untuk melacak bagian yang tidak teramati. Fungsi utilitas adalah ciri utility-based agent.


### P3-B2-d [Jenis agent] (2 poin)

**Soal:** Pada learning agent, komponen critic menilai perilaku agent berdasarkan performance standard dan memberi umpan balik kepada learning element.

**Kunci:** B. Alasan: Critic memberi tahu learning element seberapa baik agent berkinerja terhadap performance standard sehingga learning element dapat memperbaiki performance element.

**Cara mengerjakan:**

Benar. Komponen learning agent: performance element, learning element, critic, dan problem generator.


### P3-B2-e [Rasionalitas] (2 poin)

**Soal:** Rasionalitas suatu aksi hanya bergantung pada performance measure dan aksi yang tersedia, tidak bergantung pada percept sequence agent.

**Kunci:** S. Alasan: Percept sequence sampai saat ini dan prior knowledge juga menentukan; dua agent dengan performance measure sama tetapi percept berbeda dapat memilih aksi rasional berbeda.

**Cara mengerjakan:**

Salah. Empat penentu rasionalitas: performance measure, prior knowledge, aksi yang tersedia, dan percept sequence. Pernyataan menghilangkan dua di antaranya.


### P3-B2-f [PEAS] (10 poin)

**Soal:** Sebuah chatbot layanan pelanggan berbasis AI dipakai oleh toko online untuk menjawab pertanyaan pelanggan tentang pesanan, pengembalian barang, dan pembayaran, serta mengalihkan ke petugas manusia bila tidak mampu menjawab. Lengkapi komponen PEAS berikut dengan 2 indikator utama pada tiap komponen.

**Kunci:**
- Performance 1: Persentase pertanyaan terjawab dengan benar
- Performance 2: Waktu respons cepat
- Environment 1: Pelanggan dan percakapan teks/suara
- Environment 2: Basis data pesanan dan katalog produk
- Actuators 1: Menampilkan jawaban teks/suara
- Actuators 2: Memanggil API untuk membuat pengembalian atau memperbarui pesanan
- Sensors 1: Input teks atau suara pelanggan
- Sensors 2: Data pesanan dan status pembayaran dari basis data

**Cara mengerjakan:**

Untuk agent perangkat lunak, sensors adalah masukan digital (teks/suara, data pesanan) dan actuators adalah keluaran (jawaban, pemanggilan API, eskalasi). Performance harus berbasis hasil nyata (jawaban benar, masalah selesai, kepuasan), bukan keyakinan chatbot bahwa ia benar. Jawaban lain yang relevan diterima.


## Soal 3 (MKD, 20 poin): Uninformed dan Informed Search Strategies

Perhatikan state search graph pada lampiran. Ada self-loop pada node D dan seri prioritas pada A*; ikuti aturan tie-break yang tertulis.


> **Lampiran (graf_pencarian):** Graf berarah dengan start S dan goal G. Cost tiap sisi dan nilai heuristik h(n) tertera pada lampiran. Successor setiap node: S → A (cost 1), D (cost 8); A → B (cost 3), C (cost 4); B → C (cost 8), D (cost 5), G (cost 8); C → D (cost 4), G (cost 9); D → D (cost 4), G (cost 7); G → (tidak ada successor). Nilai heuristik: h(S)=9, h(A)=9, h(B)=6, h(C)=7, h(D)=7, h(G)=0.
> Sisi (dari -> ke : cost): S->A:1; S->D:8; A->B:3; A->C:4; B->C:8; B->D:5; B->G:8; C->D:4; C->G:9; D->D:4; D->G:7
> Heuristik: h(S)=9, h(A)=9, h(B)=6, h(C)=7, h(D)=7, h(G)=0

### P3-B3-a [Tracing graf] (15 poin)

**Soal:** Perhatikan state search graph pada lampiran. Cost perlangkah (step cost) tertulis pada setiap sisi dan nilai heuristik h(n) pada setiap node. Pencarian dimulai dari S dan berakhir di goal node G. Konvensi: graph search dengan explored set; goal test dilakukan saat node diekspansi (G ikut dicantumkan pada Order of Expansion); successor dikembalikan left-to-right sesuai urutan pada lampiran; jika prioritas seri, node yang lebih dulu masuk frontier diekspansi lebih dulu. Lengkapi Tabel 1: tulis urutan node dengan tanda hubung (contoh: S-A-B-G), dan tulis none jika goal tidak pernah ditemukan.

**Kunci:**
- Depth First Search: Order of Expansion: **S-A-B-C-D-G**
- Depth First Search: Path Found: **S-A-B-C-D-G**
- Depth First Search: Cost Path Found: **23**
- Breadth First Search: Order of Expansion: **S-A-D-B-C-G**
- Breadth First Search: Path Found: **S-D-G**
- Breadth First Search: Cost Path Found: **15**
- Uniform Cost Search: Order of Expansion: **S-A-B-C-D-G**
- Uniform Cost Search: Path Found: **S-A-B-G**
- Uniform Cost Search: Cost Path Found: **12**
- Greedy (Best-First) Search: Order of Expansion: **S-D-G**
- Greedy (Best-First) Search: Path Found: **S-D-G**
- Greedy (Best-First) Search: Cost Path Found: **15**
- A* Search: Order of Expansion: **S-A-B-C-G**
- A* Search: Path Found: **S-A-B-G**
- A* Search: Cost Path Found: **12**

**Cara mengerjakan:**

[Depth First Search]

Ekspansi 1: S. Frontier (stack, teratas di kiri): [A, D]. Explored: {S}.

Ekspansi 2: A. Frontier (stack, teratas di kiri): [B, C, D]. Explored: {A, S}.

Ekspansi 3: B. Frontier (stack, teratas di kiri): [C, D, G, C, D]. Explored: {A, B, S}.

Ekspansi 4: C. Frontier (stack, teratas di kiri): [D, G, D, G, D]. Explored: {A, B, C, S}.

Ekspansi 5: D. Frontier (stack, teratas di kiri): [G, G, G]. Explored: {A, B, C, D, S}.

Ekspansi 6: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-D-G; Path Found S-A-B-C-D-G; Cost 23.



[Breadth First Search]

Ekspansi 1: S. Frontier (queue, depan di kiri): [A, D]. Explored: {S}.

Ekspansi 2: A. Frontier (queue, depan di kiri): [D, B, C]. Explored: {A, S}.

Ekspansi 3: D. Frontier (queue, depan di kiri): [B, C, G]. Explored: {A, D, S}.

Ekspansi 4: B. Frontier (queue, depan di kiri): [C, G]. Explored: {A, B, D, S}.

Ekspansi 5: C. Frontier (queue, depan di kiri): [G]. Explored: {A, B, C, D, S}.

Ekspansi 6: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-D-B-C-G; Path Found S-D-G; Cost 15.



[Uniform Cost Search]

Ekspansi 1: S (g=0). Frontier (urut prioritas): [A(1), D(8)]. Explored: {S}.

Ekspansi 2: A (g=1). Frontier (urut prioritas): [B(4), C(5), D(8)]. Explored: {A, S}.

Ekspansi 3: B (g=4). Frontier (urut prioritas): [C(5), D(8), G(12)]. Explored: {A, B, S}.

Ekspansi 4: C (g=5). Frontier (urut prioritas): [D(8), G(12)]. Explored: {A, B, C, S}.

Ekspansi 5: D (g=8). Frontier (urut prioritas): [G(12)]. Explored: {A, B, C, D, S}.

Ekspansi 6: G (g=12) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-D-G; Path Found S-A-B-G; Cost 12.



[Greedy (Best-First) Search]

Ekspansi 1: S (h=9). Frontier (urut prioritas): [D(7), A(9)]. Explored: {S}.

Ekspansi 2: D (h=7). Frontier (urut prioritas): [G(0), A(9)]. Explored: {D, S}.

Ekspansi 3: G (h=0) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-D-G; Path Found S-D-G; Cost 15.



[A* Search]

Ekspansi 1: S (g=0, h=9, f=9). Frontier (urut prioritas): [A(10), D(15)]. Explored: {S}.

Ekspansi 2: A (g=1, h=9, f=10). Frontier (urut prioritas): [B(10), C(12), D(15)]. Explored: {A, S}.

Ekspansi 3: B (g=4, h=6, f=10). Frontier (urut prioritas): [C(12), G(12), D(15)]. Explored: {A, B, S}.

Ekspansi 4: C (g=5, h=7, f=12). Frontier (urut prioritas): [G(12), D(15)]. Explored: {A, B, C, S}.

Ekspansi 5: G (g=12, h=0, f=12) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-G; Path Found S-A-B-G; Cost 12.



Catatan: Order of Expansion dan Path Found bisa berbeda karena node yang diekspansi belum tentu berada di jalur akhir (misalnya pada BFS, UCS, dan A*).


### P3-B3-b [Perbandingan hasil] (2 poin)

**Soal:** Setelah Tabel 1 terisi, strategi manakah yang menghasilkan Cost Path Found terendah? (jawaban bisa lebih dari satu; pisahkan dengan koma)

**Kunci:** UCS, A*

**Cara mengerjakan:**

Cost per strategi: Depth First Search=23, Breadth First Search=15, Uniform Cost Search=12, Greedy (Best-First) Search=15, A* Search=12. Cost terendah adalah 12, dicapai oleh: UCS, A*. Perhatikan bahwa DFS, BFS, dan Greedy tidak menjamin optimalitas pada graf berbobot; UCS selalu optimal, dan A* optimal bila h admissible.


### P3-B3-c [BFS vs UCS vs A*] (3 poin)

**Soal:** Pada graf ini BFS menghasilkan cost 15 sedangkan UCS dan A* menghasilkan 12. Jelaskan mengapa BFS tidak menjamin solusi optimal pada graf berbobot, kapan BFS optimal, dan apa keunggulan A* dibanding UCS.

**Rubrik penilaian:**
- (1) BFS meminimalkan jumlah langkah (kedalaman), bukan total cost; optimal hanya bila semua step cost sama
- (1) UCS mengekspansi berdasarkan g(n) sehingga optimal untuk step cost positif
- (1) A* memakai f(n)=g(n)+h(n) dengan h admissible, sehingga tetap optimal tetapi mengekspansi node lebih sedikit karena terarah ke goal

**Contoh jawaban lengkap:** BFS memperluas node per lapisan kedalaman sehingga menemukan goal dengan langkah paling sedikit, yaitu S-D-G dengan cost 15, walaupun ada jalur lebih murah. BFS optimal hanya bila semua step cost sama. UCS memperluas node berdasarkan g(n) terkecil sehingga optimal selama step cost positif, tetapi mengembang ke segala arah tanpa petunjuk goal. A* menambahkan h(n): f(n)=g(n)+h(n). Dengan h admissible, A* tetap optimal dan umumnya mengekspansi lebih sedikit node daripada UCS (pada graf ini A* mengekspansi 5 node versus 6 untuk UCS).

**Cara mengerjakan:**

Kunci: BFS = optimal dalam jumlah langkah; UCS = optimal dalam cost; A* = optimal dalam cost dengan arah goal.


## Soal 4 (KPR, 15 poin): Constraint Satisfaction Problem (CSP)


### P3-B4-a [Teknik penguat backtracking] (6 poin)

**Soal:** Jelaskan teknik-teknik yang dapat digunakan untuk meningkatkan performa algoritme CSP yang telah dilengkapi dengan backtracking. Sebutkan minimal empat teknik dan jelaskan cara kerja singkat masing-masing.

**Rubrik penilaian:**
- (1.5) Heuristik urutan variabel: MRV (fail-first) dan degree heuristic sebagai tie-breaker
- (1) Heuristik urutan nilai: LCV memilih nilai yang paling sedikit membatasi tetangga
- (1.5) Filtering: forward checking dan arc consistency (AC-3/MAC) memangkas domain dan mendeteksi domain kosong lebih dini
- (1) Backjumping/conflict-directed backjumping: melompat ke variabel penyebab konflik
- (1) Struktur masalah: pecah sub-masalah independen, tree-structured CSP, atau cutset conditioning

**Contoh jawaban lengkap:** Teknik utama: (1) MRV memilih variabel dengan nilai legal tersisa paling sedikit (fail-first), dengan degree heuristic memutus seri dengan memilih variabel yang terhubung ke paling banyak variabel belum terisi. (2) LCV mengurutkan nilai sehingga yang paling sedikit mengurangi pilihan tetangga dicoba lebih dulu. (3) Forward checking menghapus nilai tetangga yang konflik setelah setiap penugasan; arc consistency (AC-3, dipakai di dalam search sebagai MAC) mempropagasikan penghapusan berantai. (4) Conflict-directed backjumping melompat langsung ke variabel yang menyebabkan konflik. (5) Memanfaatkan struktur: memecah sub-masalah independen (contoh Tasmania), tree-structured CSP, dan cutset conditioning.

**Cara mengerjakan:**

Materi dosen membahas backtracking, forward checking, MRV, degree, LCV, dan sub-masalah independen. MAC, backjumping, dan cutset adalah tambahan dari contoh soal UTS 2021 (jawaban model).


### P3-B4-b [MRV, degree, LCV, dan forward checking] (9 poin)

**Soal:** Wilayah D telah diberi warna Merah dan B diberi warna Biru, dan forward checking sudah diterapkan setelah kedua penugasan itu. Gunakan backtracking dengan MRV, degree heuristic sebagai pemutus seri, lalu LCV. Tentukan: domain A, C, E, F setelah forward checking (tulis nilai sesuai urutan Merah,Hijau,Biru dipisah koma tanpa spasi); himpunan variabel kandidat hasil MRV (urut abjad, pisah koma); variabel yang dipilih setelah degree heuristic; dan nilai pertama yang dicoba menurut LCV.


> **Lampiran (csp):** Peta enam wilayah A sampai F dengan tiga warna (Merah, Hijau, Biru). Pasangan bertetangga (harus beda warna): A-B, A-C, A-E, A-F, B-D, C-D, C-F, D-E.
**Kunci:**
- Domain A: **Merah,Hijau**
- Domain C: **Hijau,Biru**
- Domain E: **Hijau,Biru**
- Domain F: **Merah,Hijau,Biru**
- Kandidat MRV (seri): **A,C,E**
- Variabel terpilih setelah degree heuristic: **A**
- Nilai pertama menurut LCV: **Merah**

**Cara mengerjakan:**

Forward checking: D=Merah: C: hapus Merah; B: hapus Merah; E: hapus Merah. B=Biru: A: hapus Biru. Hasil domain: A={Merah,Hijau} (B Biru menghapus Biru), C={Hijau,Biru} dan E={Hijau,Biru} (D Merah menghapus Merah), F={Merah,Hijau,Biru} (F tidak bertetangga dengan B maupun D). MRV: jumlah nilai legal A=2, C=2, E=2, F=3, sehingga kandidat A, C, E. Degree heuristic (jumlah tetangga yang belum terisi): A bertetangga dengan C, E, F = 3; C bertetangga dengan A, F = 2; E bertetangga dengan A = 1. Dipilih A. LCV untuk A: Merah menghapus nilai dari tetangga belum terisi: hanya F yang memiliki Merah, jadi 1 nilai terhapus; Hijau dimiliki C, E, dan F, jadi 3 nilai terhapus. LCV memilih Merah lebih dulu.


## Soal 5 (KPR, 15 poin): Propositional Logic


### P3-B5-a [Knowledge base Wumpus world] (6 poin)

**Soal:** Perhatikan gambar dunia Wumpus (pits, breeze, wumpus, dan stench). Simbol: P(i,j) pit di baris i kolom j; W(i,j) wumpus di baris i kolom j; B(i,j) breeze; S(i,j) stench. Petak bertetangga adalah atas, bawah, kiri, kanan. Buat knowledge base (KB) propositional logic untuk situasi pada gambar: fakta persepsi untuk tiga petak yang dikunjungi, fakta bahwa petak yang dikunjungi aman dari pit dan wumpus, aturan breeze-pit, dan aturan stench-wumpus untuk petak (2,1) dan (1,2).


> **Lampiran (grid):** Grid 4x4 (i = baris, j = kolom). Agen mengunjungi (1,1) tanpa percept apa pun. Di (2,1) agen merasakan stench saja (tanpa breeze). Di (1,2) agen merasakan breeze saja (tanpa stench). Petak (2,2), (3,1), (1,3) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi agen, S = stench terasa di petak itu (tanpa breeze), B = breeze terasa di petak itu (tanpa stench), ? = petak belum dikunjungi. Sel: (1,1) A, (2,1) A,S, (1,2) A,B, (2,2) ?, (3,1) ?, (1,3) ?
**Kunci:**
- Fakta persepsi: ¬B(1,1) ∧ ¬S(1,1) ∧ ¬B(2,1) ∧ S(2,1) ∧ B(1,2) ∧ ¬S(1,2)
- Petak dikunjungi aman: ¬P(1,1) ∧ ¬W(1,1) ∧ ¬P(2,1) ∧ ¬W(2,1) ∧ ¬P(1,2) ∧ ¬W(1,2)
- Aturan breeze-pit: B(2,1) ⇔ (P(1,1) ∨ P(3,1) ∨ P(2,2)); B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2))
- Aturan stench-wumpus: S(2,1) ⇔ (W(1,1) ∨ W(3,1) ∨ W(2,2)); S(1,2) ⇔ (W(1,1) ∨ W(1,3) ∨ W(2,2))

**Cara mengerjakan:**

KB: ¬B(1,1), ¬S(1,1), ¬B(2,1), S(2,1), B(1,2), ¬S(1,2); ¬P dan ¬W untuk (1,1), (2,1), (1,2); B(2,1) ⇔ (P(1,1) ∨ P(3,1) ∨ P(2,2)); B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2)); S(2,1) ⇔ (W(1,1) ∨ W(3,1) ∨ W(2,2)); S(1,2) ⇔ (W(1,1) ∨ W(1,3) ∨ W(2,2)). Setelah fakta aman dimasukkan, KB menyederhana menjadi: ¬P(3,1) ∧ ¬P(2,2); W(3,1) ∨ W(2,2); P(1,3) ∨ P(2,2); ¬W(1,3) ∧ ¬W(2,2).


### P3-B5-b [Model checking dan entailment] (9 poin)

**Soal:** Gunakan model checking dengan enam variabel P(2,2), P(3,1), P(1,3), W(2,2), W(3,1), W(1,3) (64 model; petak yang dikunjungi bebas pit dan wumpus). Jawab: (i) jumlah model yang memenuhi KB; (ii) apakah KB meng-entail bahwa (2,2) aman (tidak ada pit dan tidak ada wumpus); (iii) apakah KB meng-entail bahwa (3,1) aman; (iv) di petak mana wumpus berada (tulis dalam format (i,j)).


> **Lampiran (grid):** Grid 4x4 (i = baris, j = kolom). Agen mengunjungi (1,1) tanpa percept apa pun. Di (2,1) agen merasakan stench saja (tanpa breeze). Di (1,2) agen merasakan breeze saja (tanpa stench). Petak (2,2), (3,1), (1,3) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi agen, S = stench terasa di petak itu (tanpa breeze), B = breeze terasa di petak itu (tanpa stench), ? = petak belum dikunjungi. Sel: (1,1) A, (2,1) A,S, (1,2) A,B, (2,2) ?, (3,1) ?, (1,3) ?
**Kunci:**
- Jumlah model yang memenuhi KB: **1**
- KB ⊨ (2,2) aman? (Ya/Tidak): **Ya**
- KB ⊨ (3,1) aman? (Ya/Tidak): **Tidak**
- Lokasi wumpus: **(3,1)**

**Cara mengerjakan:**

Dari ¬B(2,1): ¬P(3,1) dan ¬P(2,2) (pit tidak ada di tetangga (2,1)). Dari B(1,2) dan ¬P(2,2): P(1,3). Dari ¬S(1,2): ¬W(1,3) dan ¬W(2,2). Dari S(2,1) dengan ¬W(2,2): W(3,1). Setiap variabel terpaksa bernilai tertentu, sehingga hanya ada 1 model: P(2,2)=F, P(3,1)=F, P(1,3)=T, W(2,2)=F, W(3,1)=T, W(1,3)=F. (ii) (2,2) tidak berpit dan tidak berwumpus di satu-satunya model, jadi aman: Ya. (iii) (3,1) berisi wumpus, jadi tidak aman: Tidak (walaupun tidak berpit). (iv) Wumpus di (3,1); pit juga pasti di (1,3). Perhatikan perlunya membandingkan dua percept: stench di (2,1) saja menyisakan (3,1) atau (2,2), dan ketiadaan stench di (1,2) mengeliminasi (2,2).


## Soal 6 (KPR, 15 poin): First Order Logic


### P3-B6-a [Urutan kuantor] (5 poin)

**Soal:** Predikat Mencintai(x,y) berarti x mencintai y; domain adalah sekumpulan orang. Terjemahkan ke bahasa natural: (i) ∀x ∃y Mencintai(x,y); (ii) ∃y ∀x Mencintai(x,y), dan jelaskan perbedaan makna keduanya.

**Kunci:**
- (i) ∀x ∃y Mencintai(x,y): Setiap orang mencintai seseorang (orang yang dicintai boleh berbeda-beda).
- (ii) ∃y ∀x Mencintai(x,y) dan perbedaannya: Ada seseorang yang dicintai oleh semua orang. Pada (ii) orang yang dicintai sama untuk semua x, sedangkan pada (i) bisa berbeda untuk tiap x.

**Cara mengerjakan:**

(i) Untuk setiap orang x ada paling tidak satu orang y yang ia cintai; y boleh berbeda tiap x. (ii) Ada satu orang y tertentu yang dicintai oleh setiap orang x. Menukar urutan kuantor ∀ dan ∃ mengubah makna: (ii) lebih kuat daripada (i).


### P3-B6-b [Entailment dengan kuantor] (5 poin)

**Soal:** Misalkan α = ∃y ∀x Mencintai(x,y) dan β = ∀x ∃y Mencintai(x,y). Tentukan (i) apakah α ⊨ β, dan (ii) apakah β ⊨ α. Untuk jawaban Tidak, berikan model penyangkal (domain dan interpretasi Mencintai).

**Kunci:**
- α ⊨ β? (Ya/Tidak): **Ya**
- β ⊨ α? (Ya/Tidak): **Tidak**
- Model penyangkal untuk β ⊨ α: Domain {a, b}; Mencintai = {(a,b), (b,a)}. β benar (a mencintai b, b mencintai a) tetapi α salah (tidak ada orang yang dicintai oleh a maupun b sekaligus).

**Cara mengerjakan:**

(i) Jika ada y0 yang dicintai semua x, maka untuk tiap x ada y (yaitu y0) yang dicintai x. Jadi M(α) ⊆ M(β), yaitu α ⊨ β. (ii) Sebaliknya tidak berlaku. Model penyangkal: D = {a, b}, I(Mencintai) = {(a,b), (b,a)}. β benar karena a mencintai b dan b mencintai a. α salah karena y=a tidak dicintai oleh a, dan y=b tidak dicintai oleh b, sehingga tidak ada y yang dicintai semua x. Maka β ⊭ α.


### P3-B6-c [Negasi kuantor] (5 poin)

**Soal:** Tuliskan negasi dari ∀x (Burung(x) ⇒ Terbang(x)) dalam bentuk ekuivalen yang tidak memuat tanda negasi di depan kuantor (geser negasi ke dalam), lalu terjemahkan hasilnya ke bahasa natural.

**Kunci:**
- Bentuk ekuivalen: ∃x (Burung(x) ∧ ¬Terbang(x))
- Bahasa natural: Ada burung yang tidak dapat terbang.

**Cara mengerjakan:**

¬∀x (P ⇒ Q) ≡ ∃x ¬(P ⇒ Q) ≡ ∃x ¬(¬P ∨ Q) ≡ ∃x (P ∧ ¬Q). Jadi negasi 'semua burung dapat terbang' adalah 'ada burung yang tidak dapat terbang': ∃x (Burung(x) ∧ ¬Terbang(x)). Perhatikan pasangan kanonik ∃ dengan ∧. Kesalahan umum: ∃x (Burung(x) ⇒ ¬Terbang(x)), yang benar secara vacuous bila ada objek bukan burung.


---

# Paket Simulasi 4

Aturan: Soal ujian wajib dikumpulkan kembali; Sifat ujian adalah catatan tertutup; Soal dikerjakan sejujur-jujurnya dengan mendahulukan soal yang dianggap mudah; Bagian MKD: boleh memakai kalkulator; bagian KPR: tanpa kalkulator; Pisahkan lembar jawaban berdasarkan kode dosen (MKD dan KPR); Paket ini paling sulit dan menggabungkan beberapa konsep.


## Soal 1 (MKD, 15 poin): Pendahuluan Artificial Intelligence


### P4-B1-a [Bias algoritma] (8 poin)

**Soal:** Jelaskan bagaimana bias algoritma dapat muncul pada sistem AI, berikan satu contoh kasus nyata beserta dampaknya, dan sebutkan minimal dua langkah mitigasi yang dapat dilakukan oleh pemangku kepentingan.

**Rubrik penilaian:**
- (2.5) Mekanisme: data latih tidak representatif atau memuat bias historis sehingga model memproyeksikan diskriminasi sistematis
- (2.5) Contoh kasus dan dampak: alat rekrutmen AI yang menurunkan nilai resume pelamar wanita sehingga berimplikasi hukum dan merusak reputasi
- (3) Mitigasi minimal dua: data representatif, metodologi debiasing (akademisi), regulasi (pemerintah), tim pengawas etika dan code of conduct (swasta), inklusivitas (non-profit)

**Contoh jawaban lengkap:** Bias muncul ketika model dilatih dengan himpunan data yang tidak representatif atau mengandung bias historis; keputusan otonomnya lalu memproyeksikan diskriminasi secara sistematis. Contoh: alat rekrutmen berbasis AI yang terbukti menurunkan penilaian resume yang memuat kata 'women', sehingga mendiskriminasi pelamar wanita dan menimbulkan implikasi hukum serta kerugian reputasi. Mitigasi: menggunakan data yang representatif dan metodologi debiasing (peran akademisi), kerangka regulasi (pemerintah), tim pengawas etika dan kode etik internal (perusahaan), serta pelibatan kelompok minoritas (organisasi non-profit).

**Cara mengerjakan:**

Mengikuti materi dosen (AI and Bias, tabel pemangku kepentingan). Tandai untuk dicek ke slide dosen.


### P4-B1-b [Pendekatan rational agent] (7 poin)

**Soal:** Dari empat kategori definisi AI menurut Russell dan Norvig, pendekatan acting rationally (rational agent) sering dipilih sebagai dasar perancangan AI modern. Jelaskan dua alasan pemilihan tersebut dan jelaskan keterbatasan pendekatan acting humanly (Turing test) dibanding pendekatan tersebut.

**Rubrik penilaian:**
- (2.5) Rational agent lebih umum daripada laws of thought: inferensi logis hanyalah salah satu mekanisme untuk bertindak rasional, dan bertindak rasional dapat tanpa inferensi (mis. refleks)
- (2.5) Standar rasionalitas terdefinisi matematis dan umum, sehingga lebih cocok untuk pengembangan ilmiah daripada niat meniru manusia
- (2) Keterbatasan Turing test: berorientasi meniru perilaku manusia (termasuk kelemahannya), sulit dirumuskan secara matematis dan bukan tujuan rekayasa

**Contoh jawaban lengkap:** Pendekatan rational agent dipilih karena (1) lebih umum daripada pendekatan laws of thought: inferensi hanyalah salah satu cara mencapai rasionalitas, sedangkan sebagian perilaku rasional (misalnya refleks menarik tangan dari api) tidak memerlukan inferensi; (2) standar rasionalitas terdefinisi jelas dan bebas dari kekhasan manusia sehingga lebih mudah dikembangkan secara ilmiah dan dioptimalkan. Pendekatan acting humanly berfokus meniru perilaku manusia (termasuk kekeliruannya), tidak mudah diformulasikan secara matematis, dan keberhasilan meniru manusia bukan tujuan rekayasa agent yang optimal.

**Cara mengerjakan:**

Jawaban dapat memakai argumen lain yang masuk akal asalkan membandingkan dengan kategori manusia dan laws of thought.


## Soal 2 (MKD, 20 poin): Intelligent Agents

A. Tentukan Benar (B) atau Salah (S) dan berikan alasan singkat; perhatikan detail yang menjebak. B. Rumuskan masalah pencarian.


### P4-B2-a [Rasionalitas] (2 poin)

**Soal:** Pada dunia pembersih dua petak dengan penalti -1 untuk setiap gerakan, setelah seluruh petak bersih agent yang rasional memilih NoOp, sehingga agent refleks 'jika bersih pindah petak' menjadi tidak rasional pada kondisi tersebut.

**Kunci:** B. Alasan: Rasionalitas bergantung pada performance measure; dengan penalti gerak, perpindahan tanpa manfaat menurunkan skor sehingga NoOp memaksimalkan expected performance.

**Cara mengerjakan:**

Benar. Aturan agent yang sama rasional pada ukuran kinerja tanpa penalti tetapi tidak rasional ketika penalti gerak ditambahkan dan semua petak sudah bersih.


### P4-B2-b [Properti environment] (2 poin)

**Soal:** Task environment yang deterministic dan fully observable pasti bersifat episodic.

**Kunci:** S. Alasan: Episodic vs sequential adalah dimensi yang independen dari observability dan determinisme; catur deterministic dan fully observable tetapi sequential.

**Cara mengerjakan:**

Salah. Episodic berarti tiap episode independen; catur tanpa jam deterministic dan fully observable, tetapi gerakan sekarang memengaruhi gerakan berikutnya sehingga sequential.


### P4-B2-c [Properti environment] (2 poin)

**Soal:** Lingkungan yang known (agent mengetahui aturan atau hukum lingkungannya) dapat tetap bersifat partially observable.

**Kunci:** B. Alasan: Known/unknown menyangkut pengetahuan agent tentang hukum lingkungan, sedangkan observable menyangkut apa yang ditangkap sensor; keduanya independen (contoh: permainan kartu solitaire).

**Cara mengerjakan:**

Benar. Pada solitaire, aturan permainan diketahui (known) tetapi kartu yang tertutup tidak terlihat (partially observable).


### P4-B2-d [Jenis agent] (2 poin)

**Soal:** Karena memiliki representasi tujuan secara eksplisit, goal-based agent selalu menghasilkan rencana dengan cost terendah.

**Kunci:** S. Alasan: Tujuan eksplisit hanya menyatakan kondisi yang ingin dicapai; optimalitas cost bergantung pada algoritma pencarian dan fungsi biaya (mis. Greedy tidak optimal), bukan pada jenis agent.

**Cara mengerjakan:**

Salah. Goal-based agent dapat menemukan rencana mencapai tujuan, tetapi kualitas rencana bergantung pada algoritma yang dipakai dan ukuran kinerja. Membandingkan kualitas tujuan adalah peran utility.


### P4-B2-e [Properti environment] (2 poin)

**Soal:** Task environment permainan catur tanpa jam adalah fully observable, deterministic, multi-agent, sequential, static, dan discrete.

**Kunci:** B. Alasan: Papan terlihat penuh, hasil gerakan pasti, ada lawan, gerakan berkonsekuensi jangka panjang, lingkungan tidak berubah saat berpikir, dan state/aksi diskrit.

**Cara mengerjakan:**

Benar. Bila ditambah jam (clock), lingkungan menjadi semi-dynamic karena performance score dipengaruhi waktu.


### P4-B2-f [State representation dengan beberapa status] (10 poin)

**Soal:** Sebuah robot berada di labirin MxN pada lampiran. Pintu keluar hanya terbuka bila robot sudah mengambil kunci DAN menarik tuas (cukup dengan melewati sel masing-masing, urutan bebas). Robot bergerak ke empat arah ke sel bersebelahan yang bukan dinding. Memasuki sel licin (~) berbiaya 2, sel lain berbiaya 1. Tujuan: keluar dengan total biaya sekecil mungkin. Tuliskan representasi states, actions, successor, goal test, step cost, serta batas atas ukuran ruang state (tidak perlu menyelesaikan labirin).


> **Lampiran (labirin):** Labirin 7x7. Robot di baris 2 kolom 2, kunci di baris 2 kolom 6, tuas di baris 5 kolom 2, pintu di baris 5 kolom 6. Sel bertanda ~ (baris 2 kolom 4 dan baris 6 kolom 4) licin: masuk ke sel itu berbiaya 2; sel lain berbiaya 1.

```
#######
#R.~.K#
#.#.#.#
#.#...#
#L#.#D#
#.~...#
#######
```
> Legenda: # = dinding, . = sel kosong, ~ = lantai licin (cost masuk 2), R = robot, K = kunci, L = tuas, D = pintu keluar
**Kunci:**
- States: (baris, kolom, punya_kunci, tuas_ditarik) dengan dua status boolean
- Actions: Up, Down, Left, Right ke sel yang bukan dinding
- Successor: Posisi baru; punya_kunci menjadi true di sel kunci; tuas_ditarik menjadi true di sel tuas; status lain tetap
- Goal test: Posisi = pintu DAN punya_kunci = true DAN tuas_ditarik = true
- Step cost: 2 bila sel tujuan licin (~), 1 untuk sel lain
- Batas atas ukuran ruang state: **4MN**

**Cara mengerjakan:**

Jawaban model: state = (baris, kolom, punya_kunci, tuas_ditarik). Dua status boolean wajib ada di state karena memengaruhi goal test dan keputusan. Actions: empat arah, tidak menembus dinding. Successor: posisi baru; di sel kunci punya_kunci menjadi true; di sel tuas tuas_ditarik menjadi true. Goal test: posisi pintu, punya_kunci = true, tuas_ditarik = true. Step cost: 2 untuk sel licin, 1 untuk lainnya (karena cost tidak seragam, BFS tidak menjamin optimal; gunakan UCS atau A*). Ruang state paling banyak M x N x 2 x 2 = 4MN. Sebagai pengecekan, UCS pada lampiran memberi total biaya minimum 14. Kesalahan umum: hanya satu status boolean atau lupa bahwa cost tidak seragam.


## Soal 3 (MKD, 20 poin): Uninformed dan Informed Search Strategies

Perhatikan state search graph pada lampiran (ada self-loop pada B dan siklus). Waspadai heuristik yang tidak admissible.


> **Lampiran (graf_pencarian):** Graf berarah dengan start S dan goal G. Cost tiap sisi dan nilai heuristik h(n) tertera pada lampiran. Successor setiap node: S → A (cost 4); A → B (cost 1), D (cost 9); B → B (cost 3), C (cost 1); C → D (cost 4), E (cost 7), G (cost 9); D → E (cost 9), G (cost 1); E → G (cost 6); G → (tidak ada successor). Nilai heuristik: h(S)=11, h(A)=5, h(B)=5, h(C)=9, h(D)=1, h(E)=5, h(G)=0.
> Sisi (dari -> ke : cost): S->A:4; A->B:1; A->D:9; B->B:3; B->C:1; C->D:4; C->E:7; C->G:9; D->E:9; D->G:1; E->G:6
> Heuristik: h(S)=11, h(A)=5, h(B)=5, h(C)=9, h(D)=1, h(E)=5, h(G)=0

### P4-B3-a [Tracing graf] (15 poin)

**Soal:** Perhatikan state search graph pada lampiran. Cost perlangkah (step cost) tertulis pada setiap sisi dan nilai heuristik h(n) pada setiap node. Pencarian dimulai dari S dan berakhir di goal node G. Konvensi: graph search dengan explored set; goal test dilakukan saat node diekspansi (G ikut dicantumkan pada Order of Expansion); successor dikembalikan left-to-right sesuai urutan pada lampiran; jika prioritas seri, node yang lebih dulu masuk frontier diekspansi lebih dulu. Lengkapi Tabel 1: tulis urutan node dengan tanda hubung (contoh: S-A-B-G), dan tulis none jika goal tidak pernah ditemukan.

**Kunci:**
- Depth First Search: Order of Expansion: **S-A-B-C-D-E-G**
- Depth First Search: Path Found: **S-A-B-C-D-E-G**
- Depth First Search: Cost Path Found: **25**
- Breadth First Search: Order of Expansion: **S-A-B-D-C-E-G**
- Breadth First Search: Path Found: **S-A-D-G**
- Breadth First Search: Cost Path Found: **14**
- Uniform Cost Search: Order of Expansion: **S-A-B-C-D-G**
- Uniform Cost Search: Path Found: **S-A-B-C-D-G**
- Uniform Cost Search: Cost Path Found: **11**
- Greedy (Best-First) Search: Order of Expansion: **S-A-D-G**
- Greedy (Best-First) Search: Path Found: **S-A-D-G**
- Greedy (Best-First) Search: Cost Path Found: **14**
- A* Search: Order of Expansion: **S-A-B-D-G**
- A* Search: Path Found: **S-A-D-G**
- A* Search: Cost Path Found: **14**

**Cara mengerjakan:**

[Depth First Search]

Ekspansi 1: S. Frontier (stack, teratas di kiri): [A]. Explored: {S}.

Ekspansi 2: A. Frontier (stack, teratas di kiri): [B, D]. Explored: {A, S}.

Ekspansi 3: B. Frontier (stack, teratas di kiri): [C, D]. Explored: {A, B, S}.

Ekspansi 4: C. Frontier (stack, teratas di kiri): [D, E, G, D]. Explored: {A, B, C, S}.

Ekspansi 5: D. Frontier (stack, teratas di kiri): [E, G, E, G]. Explored: {A, B, C, D, S}.

Ekspansi 6: E. Frontier (stack, teratas di kiri): [G, G, G]. Explored: {A, B, C, D, E, S}.

Ekspansi 7: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-D-E-G; Path Found S-A-B-C-D-E-G; Cost 25.



[Breadth First Search]

Ekspansi 1: S. Frontier (queue, depan di kiri): [A]. Explored: {S}.

Ekspansi 2: A. Frontier (queue, depan di kiri): [B, D]. Explored: {A, S}.

Ekspansi 3: B. Frontier (queue, depan di kiri): [D, C]. Explored: {A, B, S}.

Ekspansi 4: D. Frontier (queue, depan di kiri): [C, E, G]. Explored: {A, B, D, S}.

Ekspansi 5: C. Frontier (queue, depan di kiri): [E, G]. Explored: {A, B, C, D, S}.

Ekspansi 6: E. Frontier (queue, depan di kiri): [G]. Explored: {A, B, C, D, E, S}.

Ekspansi 7: G adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-D-C-E-G; Path Found S-A-D-G; Cost 14.



[Uniform Cost Search]

Ekspansi 1: S (g=0). Frontier (urut prioritas): [A(4)]. Explored: {S}.

Ekspansi 2: A (g=4). Frontier (urut prioritas): [B(5), D(13)]. Explored: {A, S}.

Ekspansi 3: B (g=5). Frontier (urut prioritas): [C(6), D(13)]. Explored: {A, B, S}.

Ekspansi 4: C (g=6). Frontier (urut prioritas): [D(10), E(13), G(15)]. Explored: {A, B, C, S}.

Ekspansi 5: D (g=10). Frontier (urut prioritas): [G(11), E(13)]. Explored: {A, B, C, D, S}.

Ekspansi 6: G (g=11) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-C-D-G; Path Found S-A-B-C-D-G; Cost 11.



[Greedy (Best-First) Search]

Ekspansi 1: S (h=11). Frontier (urut prioritas): [A(5)]. Explored: {S}.

Ekspansi 2: A (h=5). Frontier (urut prioritas): [D(1), B(5)]. Explored: {A, S}.

Ekspansi 3: D (h=1). Frontier (urut prioritas): [G(0), B(5), E(5)]. Explored: {A, D, S}.

Ekspansi 4: G (h=0) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-D-G; Path Found S-A-D-G; Cost 14.



[A* Search]

Ekspansi 1: S (g=0, h=11, f=11). Frontier (urut prioritas): [A(9)]. Explored: {S}.

Ekspansi 2: A (g=4, h=5, f=9). Frontier (urut prioritas): [B(10), D(14)]. Explored: {A, S}.

Ekspansi 3: B (g=5, h=5, f=10). Frontier (urut prioritas): [D(14), C(15)]. Explored: {A, B, S}.

Ekspansi 4: D (g=13, h=1, f=14). Frontier (urut prioritas): [G(14), C(15), E(27)]. Explored: {A, B, D, S}.

Ekspansi 5: G (g=14, h=0, f=14) adalah goal. Pencarian berhenti.

Hasil: Order of Expansion S-A-B-D-G; Path Found S-A-D-G; Cost 14.



Catatan: Order of Expansion dan Path Found bisa berbeda karena node yang diekspansi belum tentu berada di jalur akhir (misalnya pada BFS, UCS, dan A*).


### P4-B3-b [Perbandingan hasil] (2 poin)

**Soal:** Setelah Tabel 1 terisi, strategi manakah yang menghasilkan Cost Path Found terendah? (jawaban bisa lebih dari satu; pisahkan dengan koma)

**Kunci:** UCS

**Cara mengerjakan:**

Cost per strategi: Depth First Search=25, Breadth First Search=14, Uniform Cost Search=11, Greedy (Best-First) Search=14, A* Search=14. Cost terendah adalah 11, dicapai oleh: UCS. Perhatikan bahwa DFS, BFS, dan Greedy tidak menjamin optimalitas pada graf berbobot; UCS selalu optimal, dan A* optimal bila h admissible.


### P4-B3-c [Heuristik inadmissible] (3 poin)

**Soal:** Pada graf ini A* tidak menghasilkan cost terendah. Tentukan satu node yang nilai heuristiknya tidak admissible, tulis h*(n) (biaya sebenarnya terendah dari node itu ke G), dan jelaskan bagaimana kesalahan itu membuat A* melewatkan jalur optimal.

**Kunci:**
- Node dengan h tidak admissible: **C**
- Nilai h* dari node tersebut: **5**
- Penjelasan: h(C)=9 melebihi h*(C)=5 sehingga f(C) terlalu besar dan C yang berada di jalur optimal tertahan di frontier; G lewat jalur lain dengan f lebih kecil diekspansi lebih dulu.

**Cara mengerjakan:**

Biaya riil terendah h*: h*(S)=11, h*(A)=7, h*(B)=6, h*(C)=5, h*(D)=1, h*(E)=6, h*(G)=0. Hanya C yang melanggar 0 ≤ h(n) ≤ h*(n): h(C)=9 > h*(C)=5. Pada jalur optimal S-A-B-C-D-G (cost 11), g(C)=6 sehingga f(C)=6+9=15. Sementara itu D sudah masuk frontier lewat S-A-D dengan g=13, f=13+1=14, dan G masuk dengan f=14 setelah D diekspansi. Karena 14 < 15, G didequeue sebelum C, sehingga A* mengembalikan jalur suboptimal S-A-D-G bercost 14 (lihat jejak A* pada Tabel 1). Pelajaran: A* hanya terjamin optimal bila h admissible.


## Soal 4 (KPR, 15 poin): Constraint Satisfaction Problem (CSP)


### P4-B4-a [Formulasi CSP] (3 poin)

**Soal:** Rumuskan masalah penentuan saluran enam antena pada lampiran sebagai CSP: tentukan variabel, domain, dan constraint (eksplisit), serta sebutkan jenis constraint (unary/binary).


> **Lampiran (csp):** Enam antena A sampai F memilih satu dari tiga saluran (1, 2, 3). Antena bertetangga tidak boleh memakai saluran sama: A-C, A-D, A-E, B-D, B-F, C-E, C-F, D-E, E-F. Pembatasan perangkat: C hanya saluran 1 atau 2, D hanya 2 atau 3, F hanya 2 atau 3.
**Kunci:**
- Variabel: A, B, C, D, E, F
- Domain: D(A)=D(B)=D(E)={1,2,3}; D(C)={1,2}; D(D)={2,3}; D(F)={2,3}
- Constraint dan jenis: Binary: pertidaksamaan untuk setiap pasangan bertetangga A≠C, A≠D, A≠E, B≠D, B≠F, C≠E, C≠F, D≠E, E≠F; Unary: C∈{1,2}, D∈{2,3}, F∈{2,3}

**Cara mengerjakan:**

X = {A,...,F}. D(A)=D(B)=D(E)={1,2,3}. Constraint unary (setara memangkas domain): C ∈ {1,2}, D ∈ {2,3}, F ∈ {2,3}, sehingga domain C, D, F berukuran 2. Constraint binary (graf constraint dengan 9 sisi): A≠C, A≠D, A≠E, B≠D, B≠F, C≠E, C≠F, D≠E, E≠F.


### P4-B4-b [Backtracking + FC + MRV/degree] (8 poin)

**Soal:** Selesaikan CSP dengan backtracking + forward checking. Pemilihan variabel: MRV, seri diputus degree heuristic (jumlah tetangga yang belum terisi), seri berikutnya diputus urutan abjad. Nilai dicoba menaik (1,2,3). Domain awal sudah memuat constraint unary. Tentukan: variabel pertama yang dipilih; jumlah percobaan penugasan (berapa kali sebuah nilai dicoba diberikan pada variabel, termasuk yang kemudian dibatalkan karena domain tetangga kosong); jumlah kejadian domain kosong (dead-end); dan solusi akhir dengan format A=..,B=..,C=..,D=..,E=..,F=.. (tanpa spasi).


> **Lampiran (csp):** Enam antena A sampai F memilih satu dari tiga saluran (1, 2, 3). Antena bertetangga tidak boleh memakai saluran sama: A-C, A-D, A-E, B-D, B-F, C-E, C-F, D-E, E-F. Pembatasan perangkat: C hanya saluran 1 atau 2, D hanya 2 atau 3, F hanya 2 atau 3.
**Kunci:**
- Variabel pertama: **C**
- Jumlah percobaan penugasan: **11**
- Jumlah kejadian domain kosong: **2**
- Solusi akhir: **A=3,B=1,C=2,D=2,E=1,F=3**

**Cara mengerjakan:**

Domain awal: A={1,2,3}, B={1,2,3}, C={1,2}, D={2,3}, E={1,2,3}, F={2,3}. Pemilihan pertama: MRV memberi kandidat C, D, F (ukuran 2); degree tiap kandidat = 3, seri lagi, jadi urutan abjad memilih C. Jejak (setiap baris adalah satu percobaan penugasan beserta penghapusan domain tetangga oleh forward checking):

C=1: A: hapus 1; E: hapus 1.

D=2: A: hapus 2; B: hapus 2; E: hapus 2.

E=3: A: hapus 3. Domain A kosong, batalkan.

Kembali ke D (backtrack).

D=3: A: hapus 3; B: hapus 3; E: hapus 3.

E=2: A: hapus 2. Domain A kosong, batalkan.

Kembali ke D (backtrack).

Kembali ke C (backtrack).

C=2: A: hapus 2; F: hapus 2; E: hapus 2.

F=3: B: hapus 3; E: hapus 3.

E=1: A: hapus 1.

A=3: D: hapus 3.

D=2: B: hapus 2.

B=1: tidak ada nilai dihapus.

Jumlah percobaan = 11; kejadian domain kosong = 2 (kedua kali pada domain A, saat C=1 dengan D=2 lalu D=3); solusi = A=3,B=1,C=2,D=2,E=1,F=3. Solusi unik. Terlihat C=1 gagal total sehingga FC harus mundur sampai C; MRV membantu karena variabel paling terbatas dipilih lebih dulu.


### P4-B4-c [MRV fail-first vs LCV fail-last] (4 poin)

**Soal:** Mengapa pemilihan variabel memakai prinsip fail-first (MRV), sedangkan pemilihan nilai memakai prinsip fail-last (LCV)?

**Rubrik penilaian:**
- (2) Variabel: semua variabel harus terisi, sehingga cabang yang ditakdirkan gagal sebaiknya dideteksi sedini mungkin di atas pohon agar banyak eksplorasi sia-sia terpangkas
- (2) Nilai: cukup satu nilai yang benar per variabel, jadi pilih nilai yang menyisakan fleksibilitas terbesar bagi tetangga agar peluang sukses di percabangan pertama tinggi dan backtracking berkurang

**Contoh jawaban lengkap:** Semua variabel pada akhirnya harus diberi nilai, sehingga bila suatu bagian pohon pasti gagal, lebih hemat menemukan kegagalan itu cepat di tingkat atas; MRV memilih variabel dengan pilihan paling sedikit (paling mungkin gagal) lebih dulu. Untuk nilai, algoritma tidak perlu mencoba semuanya, hanya membutuhkan satu yang mengarah ke solusi; LCV memilih nilai yang paling sedikit membatasi tetangga sehingga kemungkinan solusi tetap besar dan backtracking di masa depan berkurang.

**Cara mengerjakan:**

Pasangan konsep: variabel = fail-first (semua harus terisi); nilai = fail-last (cukup satu yang benar).


## Soal 5 (KPR, 15 poin): Propositional Logic


### P4-B5-a [Knowledge base Wumpus world] (6 poin)

**Soal:** Perhatikan gambar dunia Wumpus (hanya pits dan breeze). Simbol P(i,j) dan B(i,j) seperti biasa. Buat KB propositional logic untuk situasi pada gambar: fakta persepsi, fakta petak yang dikunjungi aman (agen selamat), dan aturan breeze untuk keempat petak yang dikunjungi.


> **Lampiran (grid):** Grid 4x4 (i = baris, j = kolom). Agen selamat setelah mengunjungi (1,1) (tanpa percept), (1,2), (2,1), dan (1,3); ketiga petak terakhir berbreeze. Petak (2,2), (3,1), (2,3), (1,4) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi (agen selamat), B = breeze terasa di petak itu, ? = petak belum dikunjungi. Sel: (1,1) A, (1,2) A,B, (2,1) A,B, (1,3) A,B, (2,2) ?, (3,1) ?, (2,3) ?, (1,4) ?
**Kunci:**
- Fakta persepsi: ¬B(1,1) ∧ B(1,2) ∧ B(2,1) ∧ B(1,3)
- Petak dikunjungi aman: ¬P(1,1) ∧ ¬P(1,2) ∧ ¬P(2,1) ∧ ¬P(1,3)
- Aturan B(1,1) dan B(1,2): B(1,1) ⇔ (P(1,2) ∨ P(2,1)); B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2))
- Aturan B(2,1) dan B(1,3): B(2,1) ⇔ (P(1,1) ∨ P(3,1) ∨ P(2,2)); B(1,3) ⇔ (P(1,2) ∨ P(1,4) ∨ P(2,3))

**Cara mengerjakan:**

KB: ¬B(1,1), B(1,2), B(2,1), B(1,3); ¬P untuk (1,1), (1,2), (2,1), (1,3); B(1,1) ⇔ (P(1,2) ∨ P(2,1)); B(1,2) ⇔ (P(1,1) ∨ P(1,3) ∨ P(2,2)); B(2,1) ⇔ (P(1,1) ∨ P(3,1) ∨ P(2,2)); B(1,3) ⇔ (P(1,2) ∨ P(1,4) ∨ P(2,3)). Setelah fakta aman: B(1,2) memaksa P(2,2) (karena (1,1) dan (1,3) tidak berpit); B(2,1) ⇒ P(3,1) ∨ P(2,2); B(1,3) ⇒ P(1,4) ∨ P(2,3).


### P4-B5-b [Model checking dan entailment] (9 poin)

**Soal:** Gunakan model checking dengan variabel P(2,2), P(3,1), P(2,3), P(1,4) (16 model; petak yang dikunjungi tidak berisi pit). Jawab: (i) jumlah model yang memenuhi KB; (ii) apakah KB meng-entail P(2,2); (iii) apakah KB meng-entail bahwa (3,1) aman; (iv) apakah KB meng-entail P(2,3) ∨ P(1,4).


> **Lampiran (grid):** Grid 4x4 (i = baris, j = kolom). Agen selamat setelah mengunjungi (1,1) (tanpa percept), (1,2), (2,1), dan (1,3); ketiga petak terakhir berbreeze. Petak (2,2), (3,1), (2,3), (1,4) belum dikunjungi.
> Keterangan: A = petak yang sudah dikunjungi (agen selamat), B = breeze terasa di petak itu, ? = petak belum dikunjungi. Sel: (1,1) A, (1,2) A,B, (2,1) A,B, (1,3) A,B, (2,2) ?, (3,1) ?, (2,3) ?, (1,4) ?
**Kunci:**
- Jumlah model yang memenuhi KB: **6**
- KB ⊨ P(2,2)? (Ya/Tidak): **Ya**
- KB ⊨ (3,1) aman? (Ya/Tidak): **Tidak**
- KB ⊨ P(2,3) ∨ P(1,4)? (Ya/Tidak): **Ya**

**Cara mengerjakan:**

Dari B(1,2) dengan ¬P(1,1) dan ¬P(1,3): P(2,2) benar di semua model, sehingga B(2,1) otomatis terpenuhi dan P(3,1) bebas (2 nilai). B(1,3) dengan ¬P(1,2) menghasilkan P(1,4) ∨ P(2,3): tiga kombinasi (T,T), (T,F), (F,T) pada (P(2,3),P(1,4)). Jumlah model = 1 x 2 x 3 = 6:

Model 1: P(2,2)=T, P(3,1)=F, P(2,3)=F, P(1,4)=T

Model 2: P(2,2)=T, P(3,1)=F, P(2,3)=T, P(1,4)=F

Model 3: P(2,2)=T, P(3,1)=F, P(2,3)=T, P(1,4)=T

Model 4: P(2,2)=T, P(3,1)=T, P(2,3)=F, P(1,4)=T

Model 5: P(2,2)=T, P(3,1)=T, P(2,3)=T, P(1,4)=F

Model 6: P(2,2)=T, P(3,1)=T, P(2,3)=T, P(1,4)=T

(ii) Ya. (iii) Tidak: ada model dengan P(3,1)=T, jadi (3,1) tidak dapat dipastikan aman (juga tidak dapat dipastikan berpit). (iv) Ya: tiap model memenuhi disjungsi itu. Meskipun P(2,2) pasti pit, kita tidak dapat menyimpulkan apa pun yang pasti tentang (3,1).


## Soal 6 (KPR, 15 poin): First Order Logic


### P4-B6-a [Evaluasi kalimat pada model] (8 poin)

**Soal:** Perhatikan model pada lampiran. Tentukan nilai kebenaran (Benar/Salah) tiap kalimat FOL berikut pada model tersebut.

s1: ∀x (Mahasiswa(x) ⇒ Pintar(x))

s3: ∀x ∃y Suka(x,y)

s4: ∃y ∀x Suka(x,y)

s5: ∀x (Mahasiswa(x) ⇒ ∃y (Mahasiswa(y) ∧ ¬(x=y) ∧ Suka(x,y)))


> **Lampiran (tabel):** Model M = <D, I> dengan D = {Ani, Budi, Citra}; Mahasiswa = {Ani, Budi}; Pintar = {Ani, Citra}; Suka(x,y) benar tepat untuk pasangan (Ani,Budi), (Budi,Citra), (Citra,Citra).
> Komponen model | Isi
> Domain D | {Ani, Budi, Citra}
> I(Mahasiswa) | {Ani, Budi}
> I(Pintar) | {Ani, Citra}
> I(Suka) | {(Ani,Budi), (Budi,Citra), (Citra,Citra)}
**Kunci:**
- Nilai kebenaran s1: **Salah**
- Nilai kebenaran s3: **Benar**
- Nilai kebenaran s4: **Salah**
- Nilai kebenaran s5: **Salah**

**Cara mengerjakan:**

s1 ∀x (Mahasiswa(x) ⇒ Pintar(x)): Salah. Budi adalah mahasiswa tetapi tidak Pintar, sehingga ada contoh penyangkal.

s3 ∀x ∃y Suka(x,y): Benar. Ani menyukai Budi, Budi menyukai Citra, Citra menyukai Citra: setiap objek menyukai seseorang.

s4 ∃y ∀x Suka(x,y): Salah. Budi hanya disukai Ani; Citra tidak disukai Ani; Ani tidak disukai siapa pun. Tidak ada y yang disukai semua x.

s5 ∀x (Mahasiswa(x) ⇒ ∃y (Mahasiswa(y) ∧ ¬(x=y) ∧ Suka(x,y))): Salah. Ani menyukai Budi (mahasiswa lain) sehingga lolos, tetapi Budi hanya menyukai Citra yang bukan mahasiswa dan Suka(Budi,Ani) tidak ada, sehingga Budi gagal.

Perhatikan pelajaran urutan kuantor: s3 benar tetapi s4 salah.


### P4-B6-b [Entailment sederhana] (7 poin)

**Soal:** Tentukan apakah entailment berikut berlaku (Ya/Tidak). (i) {∀x (Mahasiswa(x) ⇒ Pintar(x)), Mahasiswa(Budi)} ⊨ Pintar(Budi). (ii) Pada KB yang sama, KB ⊨ ∃x Pintar(x). (iii) {∃x Mahasiswa(x)} ⊨ ∀x Mahasiswa(x).

**Kunci:**
- (i) Berlaku?: **Ya**
- (ii) Berlaku?: **Ya**
- (iii) Berlaku?: **Tidak**

**Cara mengerjakan:**

(i) Universal instantiation dengan x=Budi memberi Mahasiswa(Budi) ⇒ Pintar(Budi); bersama Mahasiswa(Budi), modus ponens menghasilkan Pintar(Budi): Ya. (ii) Dari Pintar(Budi) dan semantik FOL (domain tak kosong), ∃x Pintar(x) benar di setiap model KB (existential generalization): Ya. (iii) Tidak: model dengan domain {a,b}, Mahasiswa = {a} membuat premis benar tetapi ∀x Mahasiswa(x) salah (b bukan mahasiswa).
