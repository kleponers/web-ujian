# Cheatsheet Lengkap UTS Kecerdasan Buatan

Cakupan: Pertemuan 1-7 (AI umum, Agen, Search, CSP, Logika Proposisi, FOL). Acuan: Russell & Norvig, *AI: A Modern Approach* (3rd ed.). Python praktikum 3.4/3.5.

## 0. Info Ujian dan Strategi

- Nilai akhir: UTS 30%, UAS 30%, Praktikum 10%, Tugas 10%, Proyek 20%. Kehadiran teori minimal 80%.
- Pola UTS: esai definisi AI, tabel Benar/Salah + alasan, PEAS atau perumusan masalah, tracing search (DFS, BFS, UCS, Greedy, A\*), CSP, Wumpus (propositional), FOL.
- Kerjakan yang mudah dulu. Selalu tulis alasan singkat di soal B/S.
- Tracing: gambar frontier dan explored set tiap langkah. Cek goal test saat ekspansi atau saat generate, dan urutan successor.

## 1. Pendahuluan AI

### Matriks 2x2 definisi AI (Russell & Norvig)

|  | Human performance | Rationality |
| --- | --- | --- |
| Thinking | Think like a human (cognitive modeling) | Think rationally (laws of thought, logika) |
| Acting | Act like a human (Turing test) | Act rationally (rational agent) |

- **Turing test:** komputer lulus bila penguji tidak bisa membedakan jawabannya dari manusia. Kemampuan: NLP, knowledge representation, automated reasoning, machine learning. (Total Turing test + computer vision dan robotics.)
- **Alasan rational agent dipilih:** lebih umum daripada laws of thought (inferensi hanya satu cara untuk bertindak rasional), standar rasionalitas terdefinisi matematis sehingga cocok untuk pengembangan ilmiah.
- **Empat pilar kapabilitas AI:** decision-making, problem-solving, learning, serta perception-reasoning-action.

### Etika AI (tiga ranah)

1. **Bias algoritma:** data latih tidak representatif atau bias historis menghasilkan diskriminasi sistematik. Kasus: alat rekrutmen Amazon (2018) menurunkan nilai resume yang memuat kata "women".
2. **Privasi dan hak cipta:** data internet dipakai tanpa izin dan tanpa kompensasi. Kasus: Lensa AI (Des 2022), ChatGPT.
3. **Lingkungan:** pelatihan model besar memakai daya listrik dan GPU sangat besar, jejak karbon tinggi, sehingga muncul Green AI.

### Pemangku kepentingan tata kelola

| Aktor | Peran |
| --- | --- |
| Academics | Teori, metodologi debiasing, riset interdisipliner |
| Government | Regulasi nasional, contoh laporan NSTC 2016 (AS) |
| Intergovernmental | Konsensus internasional, UNESCO Nov 2021 (193 negara) |
| Non-profit | Inklusivitas (Black in AI, Queer in AI), Asilomar AI Principles (23 prinsip, Future of Life Institute) |
| Private companies | Tim pengawas etika internal, code of conduct |

## 2. Intelligent Agents

### Konsep dasar

- **Agent:** mengindera lingkungan lewat **sensor** dan bertindak lewat **aktuator**.
- **Fungsi agen:** f: P\* -> A (riwayat percept ke aksi). **Program agen** menjalankan fungsi itu di atas **arsitektur fisik**.
- Manusia: sensor mata/telinga, aktuator tangan/kaki. Robot: sensor kamera/infrared, aktuator motor.

### Rasionalitas

- **Performance measure:** objektif, diukur dari perubahan nyata di environment (bukan kondisi internal agent). Vacuum world: +1 per petak bersih per time step.
- **Empat penentu rasionalitas:** (1) performance measure, (2) prior knowledge, (3) aksi yang tersedia, (4) percept sequence sampai saat ini.
- **Rasional vs sempurna:** rasional memaksimalkan *expected performance*, sempurna (omniscient) memaksimalkan hasil aktual. Contoh: menyeberang jalan sepi lalu tertimpa pintu kargo pesawat tetap rasional.
- **Vacuum + penalti gerak -1:** setelah semua bersih, agent refleks yang berosilasi menjadi irasional. Agent rasional memilih NoOp. Aturan agent yang sama bisa rasional atau tidak, tergantung performance measure.

### PEAS

Performance, Environment, Actuators, Sensors. Isi 2 indikator tiap komponen. Performance berbasis hasil di lingkungan.

|  | Taksi otonom |
| --- | --- |
| P | aman, tujuan benar, hemat BBM, cepat, legal, nyaman |
| E | jalan, lalu lintas, pejalan kaki, pelanggan |
| A | setir, gas, rem, sein, klakson |
| S | kamera, sonar, speedometer, GPS |

### Tipe environment dan implikasi desain

| Dimensi | Definisi | Implikasi |
| --- | --- | --- |
| Fully vs Partially observable | Sensor memberi state lengkap atau sebagian | Partially butuh internal state/memori |
| Deterministic vs Stochastic | State berikut ditentukan penuh oleh state sekarang + aksi, atau ada ketidakpastian | Stochastic butuh model probabilitas dan re-planning |
| Episodic vs Sequential | Episode independen, atau keputusan sekarang memengaruhi masa depan | Sequential butuh planning dan search |
| Static / Semi-dynamic / Dynamic | Lingkungan tidak berubah; lingkungan tidak berubah tetapi skor berubah menurut waktu; lingkungan terus berubah | Catur dengan jam = semi-dynamic |
| Discrete vs Continuous | State/waktu/aksi diskrit atau kontinu |  |
| Single vs Multi-agent | Satu agent atau ada agent lain |  |
| Known vs Unknown | Agent tahu hukum lingkungan atau tidak | Independen dari observable (solitaire: known tetapi partially observable) |

Contoh klasifikasi:

- **Catur tanpa jam:** fully observable, deterministic, multi-agent, sequential, static, discrete.
- **Taksi otonom:** partially observable, stochastic, sequential, dynamic, continuous, multi-agent.
- **Wumpus world:** partially observable, deterministic, sequential, static, discrete, single-agent.
- **Klasifikasi gambar per gambar:** episodic.
- Fully observable **tidak** berarti deterministic. Deterministic + fully observable **tidak** berarti episodic.

### Jenis agent

| Jenis | Ciri |
| --- | --- |
| Simple reflex | Aksi dari percept saat ini saja (aturan kondisi-aksi). Gagal di partially observable, bisa berosilasi |
| Model-based reflex | Punya internal state + model dunia (bagaimana dunia berevolusi, dampak aksi). Mengatasi partial observability |
| Goal-based | Punya tujuan eksplisit, memakai search/planning. Tujuan biner (tercapai/tidak). Tidak otomatis optimal |
| Utility-based | Fungsi utilitas = tingkat kepuasan state. Dapat memilih di antara jalur yang sama-sama mencapai tujuan |
| Learning agent | Komponen: performance element, learning element, critic (umpan balik terhadap performance standard), problem generator |

### Agen vs perencana

Reflex agent: pemetaan langsung percept ke aksi (how the world IS), tidak melihat konsekuensi jangka panjang. Planning agent: skenario "what if" (how the world WOULD BE), butuh goal test.

## 3. Perumusan Masalah Pencarian

**Search problem:** state space S, actions A(s), transition/successor function, start state, goal test, path cost function (step cost c(s,a,s'), total g(n)). Solusi = urutan aksi dari start ke goal.

- **Problem-solving agent:** subkelas goal-based dengan representasi atomik (state dianggap satu kesatuan).
- **World state vs search state:** search state hanya memuat variabel relevan. Contoh Pacman: pathing = 120; eat-all-dots = 120 x 2^30; safe passage = 120 x 2^30 x 2^k x (t\_scared+1).
- **Tips perumusan:** masukkan **status tambahan** ke dalam state (tombol ditekan, punya kunci, barang diambil). Contoh labirin MxN dengan tombol: state = (baris, kolom, tombol\_ditekan). Goal test = di pintu DAN tombol\_ditekan = true. Ukuran ruang state = M x N x 2 (dua status boolean menjadi M x N x 4). Kesalahan umum: lupa status di state, atau lupa cost tidak seragam.
- **Kelas Problem (6 method):** initial\_state, goal\_test, actions/get\_successors (mengembalikan next\_state, action, step\_cost), result, action\_cost, path\_cost.

### State space graph vs search tree

- **Graph:** tiap state muncul **satu kali**, model statis, hampir tak pernah bisa dibangun penuh.
- **Tree:** dibangun dinamis, tiap node = seluruh **path**, state yang sama bisa muncul berulang. Node = (state, parent, action, g(n)), g(n) = g(parent) + c.
- **Fringe/frontier:** node yang sudah dibangkitkan tetapi belum diekspansi.
- Parameter: b (branching factor), d (kedalaman solusi terdangkal), m (kedalaman maksimum), C\* (biaya optimal), e (biaya busur minimum > 0).

## 4. Uninformed Search

|  | DFS | BFS | UCS |
| --- | --- | --- | --- |
| Frontier | Stack (LIFO) | Queue (FIFO) | Priority queue (g(n)) |
| Waktu | O(b^m) | O(b^d) | O(b^(C\*/e)) |
| Ruang | O(bm) | O(b^d) | O(b^(C\*/e)) |
| Complete | Tidak pada tree/siklus; ya pada graph search berhingga | Ya (b berhingga) | Ya (e > 0) |
| Optimal | Tidak | Hanya jika semua step cost sama | Ya |

- DFS hemat memori, tidak optimal. BFS: memori jadi kendala, optimal untuk **jumlah langkah**, bukan cost. UCS: memperluas menurut kontur biaya, melingkar ke segala arah tanpa petunjuk goal.
- **Tree search tanpa explored set** pada graf ber-siklus atau self-loop dapat membuat DFS berputar selamanya (jawaban "none"). Dengan explored set (graph search) siklus terpotong.

## 5. Informed Search

- **Heuristik h(n):** estimasi biaya sisa ke goal (forward cost), tanpa g(n). Contoh: Manhattan, Euclidean, straight-line distance, largest out-of-place pancake.

|  | f(n) | Complete | Optimal |
| --- | --- | --- | --- |
| UCS | g(n) | Ya | Ya |
| Greedy Best-First | h(n) | Tidak | Tidak (terjebak, bisa seperti DFS buruk) |
| A\* | g(n) + h(n) | Ya | Ya jika h admissible (tree search) / consistent (graph search) |

### A\*

- **Termination:** berhenti saat goal di-**dequeue**, bukan saat di-enqueue. Contoh S-A-B-G: via B enqueue G dengan f=5, via A kemudian f=4. Berhenti saat enqueue memberi hasil salah.
- **Admissible:** 0 <= h(n) <= h\*(n), h\* = biaya riil terendah ke goal. Heuristik pesimis (inadmissible) menahan jalur optimal di frontier sehingga A\* bisa mengembalikan jalur suboptimal.
- **Consistent:** h(n) <= c(n,n') + h(n') untuk setiap sisi. Consistent otomatis admissible, tidak sebaliknya.
- **Bukti optimalitas A* tree search:*\* A goal optimal, B goal suboptimal. Selalu ada leluhur n dari A di fringe dengan f(n) <= f(A) < f(B), jadi n diekspansi sebelum B, akhirnya A di-dequeue sebelum B.
- **Relaxed problem** untuk membuat heuristik admissible. 8-puzzle: h1 = misplaced tiles, h2 = Manhattan distance.
- **Dominansi:** h2 mendominasi h1 jika h2(n) >= h1(n) untuk semua n (keduanya admissible). A\* dengan h2 tidak mengekspansi lebih banyak node. Node di-expand: kedalaman 4: UCS 112, h1 13, h2 12; kedalaman 8: 6.300, 39, 25; kedalaman 12: 3,6 x 10^6, 227, 73.

### Cara tracing (graph search + explored set)

1. Tulis frontier dan explored tiap iterasi. Goal test saat node diekspansi (goal ikut masuk Order of Expansion).
2. Successor diproses left-to-right. DFS: ekspansi anak paling kiri dulu (push terbalik ke stack).
3. BFS: anak yang sudah di explored atau frontier tidak dimasukkan lagi.
4. UCS/A\*: jika node di frontier ditemukan lewat jalur dengan g lebih kecil, perbarui. Seri prioritas: FIFO (yang lebih dulu masuk frontier).
5. **Order of Expansion** (node yang diekspansi) bisa berbeda dari **Path Found** (jalur akhir) dan **Cost** (total biaya jalur akhir).
6. Greedy dan A\* butuh h. Greedy abaikan g. Cost terendah biasanya UCS (dan A\* jika h admissible).

## 6. Constraint Satisfaction Problem (CSP)

- **Beda dengan search biasa:** CSP mencari **assignment akhir**, jalur tidak penting, state tidak black box (variabel Xi berdomain Di), goal test = kumpulan constraint.
- **Definisi formal:** (X, D, C): variabel, domain, constraint.
- **Jenis variabel:** diskrit finite (O(d^n) assignment, mis. SAT NP-complete), diskrit infinite (integer, constraint linear bisa diselesaikan, non-linear undecidable), kontinu (constraint linear: Linear Programming, waktu polinomial).
- **Jenis constraint:** unary (SA ≠ green, setara memangkas domain), binary (SA ≠ WA), higher-order/n-ary (D+E = Y+10·X1), soft constraint/preferences (fungsi biaya, constrained optimization).
- **Eksplisit vs implisit:** eksplisit = daftar pasangan nilai atau pertidaksamaan langsung. Implisit = predikat seperti **alldiff** (mewakili semua Xi ≠ Xj).
- **Constraint graph:** node = variabel, edge = constraint binary. Node terisolasi = sub-masalah independen (Tasmania). Jika n = n1 + n2, kompleksitas turun dari O(d^n) ke O(d^n1 + d^n2).

### Contoh formulasi

- **Map coloring Australia:** 7 variabel (WA, NT, SA, Q, NSW, V, T), domain {red, green, blue}, constraint beda warna untuk tetangga.
- **N-Queens:** formulasi 1 Xij ∈ {0,1} dengan jumlah = N. Formulasi 2 Qi ∈ {1..N} (baris Ratu di kolom i), Qi ≠ Qj dan tidak sama diagonal.
- **Cryptarithmetic (SEND+MORE=MONEY):** huruf + carry X1..X3 (domain {0,1}), alldiff, S ≠ 0, M ≠ 0, constraint aritmatika per kolom.
- **Sudoku:** alldiff tiap baris, kolom, blok 3x3.
- **Penjadwalan:** variabel = kelompok/tugas, domain = slot waktu, constraint: tidak boleh slot sama (alldiff), "setelah" (urutan), "tidak di hari yang sama".

### Algoritma penyelesaian

- **Formulasi pencarian:** initial state = assignment kosong; successor = beri nilai ke variabel belum terisi tanpa melanggar constraint.
- **Backtracking:** DFS satu variabel per level, mundur saat melanggar constraint.
- **Forward checking (FC):** setelah assign, hapus nilai tetangga yang konflik. Domain tetangga kosong = batalkan segera (deteksi dini).
- **Arc consistency:** arc terarah (Xi,Xj) konsisten jika **setiap** nilai Xi punya **minimal satu** nilai Xj yang memenuhi constraint. Nilai tanpa pendukung dihapus dari Xi. Arah (X,Y) dan (Y,X) harus dicek **dua-duanya**. Propagasi berantai = AC-3 (di dalam search = MAC). AC tidak menjamin ada solusi, hanya mengecilkan domain.
  - Contoh a>b, a={11..15}, b={12..16}: arc (a,b) tidak konsisten (11,12 dihapus), arc (b,a) tidak konsisten (15,16 dihapus). Hasil: a={13,14,15}, b={12,13,14}.
- **Heuristik urutan:**
  - **MRV:** pilih variabel dengan nilai legal paling sedikit (**fail-first**).
  - **Degree heuristic:** variabel dengan constraint terbanyak ke variabel belum terisi. Dipakai sebagai **tie-breaker** MRV.
  - **LCV:** pilih nilai yang paling sedikit membatasi tetangga (**fail-last**).
- **Mengapa MRV fail-first, LCV fail-last?** Semua variabel harus terisi, jadi kegagalan dideteksi cepat di atas pohon. Untuk nilai, cukup satu yang benar, jadi pilih yang paling fleksibel agar sukses di percabangan pertama.
- **Teknik penguat backtracking (jawaban esai):** MRV + degree, LCV, forward checking, arc consistency/AC-3/MAC, conflict-directed backjumping, dekomposisi sub-masalah independen, tree-structured CSP, cutset conditioning.
- **Perbedaan BT vs BT+FC (jawaban esai):** BT hanya sadar konflik saat nilai diberikan. FC memangkas domain tetangga tiap assignment sehingga domain kosong terdeteksi lebih awal, jumlah percobaan assignment lebih sedikit.
- 1000-Queens bisa diselesaikan praktis dengan gabungan teknik di atas.
- **Aplikasi:** assignment problem, timetabling, hardware configuration/VLSI, transportation dan factory scheduling, fault diagnosis.

## 7. Knowledge-Based Agents

- **KB** = kumpulan kalimat dalam bahasa formal. Pendekatan **deklaratif**: isi pengetahuan via **TELL**, tanya via **ASK**. Pengetahuan dipisah dari mesin penalaran.
- **Knowledge level:** apa yang diketahui, spesifik domain. **Implementation level:** struktur data dan algoritma (inference engine), independen domain.
- **KB-AGENT:** TELL(percept sentence) -> ASK(action query) -> TELL(action sentence) -> t = t + 1 -> return action.
- **Lima kapabilitas:** representasi state/aksi, inkorporasi persepsi, update model dunia, deduksi properti tersembunyi, deduksi aksi tepat.

### Wumpus world (grid 4x4)

- **Performance:** +1000 ambil emas dan keluar; -1000 mati (Pit/Wumpus); -1 per langkah; -10 tembak panah (hanya 1 panah).
- **Environment:** Stench di sebelah Wumpus, Breeze di sebelah Pit, Glitter jika emas di petak agen. Mulai di \[1,1\] menghadap Timur.
- **Actuators:** Turn Left, Turn Right, Forward, Grab, Release, Shoot.
- **Sensors:** \[Stench, Breeze, Glitter, Bump, Scream\].
- **Properti:** partially observable, deterministic, sequential, static, discrete, single-agent.
- **Pola inferensi:**
  - Tidak ada breeze/stench di suatu petak berarti semua tetangganya aman.
  - Breeze di petak X berarti minimal satu tetangga X berpit. Stench berarti minimal satu tetangga berwumpus.
  - Bandingkan percept antar petak untuk mengeliminasi kandidat. Contoh: stench di (2,1) dan tidak ada stench di (1,2) menyingkirkan (2,2) sebagai lokasi wumpus.
  - Petak aman = **tidak ada pit DAN tidak ada wumpus**.

## 8. Logika Proposisi

### Fondasi

- **Sintaks:** aturan pembentukan kalimat sah. **Semantik:** nilai kebenaran kalimat terhadap suatu model.
- **Model m** memuaskan α jika α True di m. M(α) = himpunan model yang memuaskan α.
- **Entailment:** KB ⊨ α jika dan hanya jika M(KB) ⊆ M(α), yaitu α benar di semua model tempat KB benar.
- **Inferensi** KB ⊢i α: α diturunkan dengan prosedur i.
  - **Sound:** jika KB ⊢i α maka KB ⊨ α (tidak ada kesimpulan palsu).
  - **Complete:** jika KB ⊨ α maka KB ⊢i α (tidak ada kesimpulan valid yang terlewat).
- FOL punya prosedur inferensi sound dan complete (Resolution).

### Operator

| Operator | Simbol | Catatan |
| --- | --- | --- |
| Negasi | ¬S | membalik nilai |
| Konjungsi | S1 ∧ S2 | True hanya jika keduanya True |
| Disjungsi | S1 ∨ S2 | True jika salah satu/kedua True |
| Implikasi | S1 ⇒ S2 | False **hanya** jika S1 True dan S2 False |
| Bikondisional | S1 ⇔ S2 | True jika nilai kebenaran sama |

### Sifat kalimat dan ekuivalensi

- **Tautologi** (selalu True): P ∨ ¬P, P ⇒ P, P ⇒ (P ⇒ P).
- **Kontradiksi** (selalu False): P ∧ ¬P.
- **Kontingensi:** nilai bervariasi, contoh P, (P ⇒ P) ⇒ P.
- **P ⇒ Q ≡ ¬P ∨ Q.** ¬P ≡ (P ⇒ False). ¬P **tidak** ekuivalen dengan (False ⇒ P) maupun (¬P ∨ Q).
- ¬(H ⇒ ¬E) ≡ H ∧ E. De Morgan: ¬(A ∧ B) ≡ ¬A ∨ ¬B.
- A ⇔ B ≡ (A ⇒ B) ∧ (B ⇒ A).
- **XOR** (salah satu, tidak keduanya): (C ∧ ¬D) ∨ (¬C ∧ D).
- KB ⊨ S dan ¬KB ⊨ S keduanya benar **jika dan hanya jika S tautologi**.

### Model checking dan KB Wumpus (langkah baku)

1. **Simbol:** P(i,j) pit di baris i kolom j, B(i,j) breeze, S(i,j) stench, W(i,j) wumpus.
2. **Fakta persepsi:** misal ¬B(1,1), B(1,2).
3. **Petak dikunjungi aman:** ¬P(1,1), ¬P(1,2) (dan ¬W bila ada wumpus).
4. **Aturan:** B(i,j) ⇔ (P tetangga 1 ∨ P tetangga 2 ∨ ...), gunakan **bikondisional**. Stench dengan W serupa. Tetangga = atas, bawah, kiri, kanan.
5. **Enumerasi model** atas variabel yang belum diketahui (n variabel = 2^n model), simpan model yang memenuhi KB.
6. **Entailment:** α ter-entail bila benar di **semua** model KB. "(x,y) aman" ter-entail hanya jika tidak berpit di semua model KB.
7. Jika ada model KB dengan pit di petak itu, petak itu **tidak dapat dipastikan** aman (bukan berarti pasti pit).

### Keterbatasan logika proposisi

Simbol per fakta per lokasi/waktu meledak (P11, P12, ...) dan tidak bisa menyatakan aturan umum ringkas. Solusi: FOL.

## 9. Representasi Pengetahuan dan FOL

### Komitmen bahasa formal

| Bahasa | Ontologis | Epistemologis |
| --- | --- | --- |
| Propositional | Facts | True/False/Unknown |
| FOL | Facts, objects, relations | True/False/Unknown |
| Temporal | Facts, objects, relations, times | True/False/Unknown |
| Probability | Facts | Degree of belief \[0,1\] |
| Fuzzy | Facts dengan derajat kebenaran | Known interval value |

- **Sistem representasi:** bahasa pemrograman (prosedural, domain-dependent), database (deklaratif tetapi Closed World Assumption, tak bisa informasi parsial/disjungsi), logika formal deklaratif (KB terpisah dari inference engine, mendukung informasi parsial dan generalisasi).
- **Tiga sifat bahasa representasi baik:** deklaratif, **komposisional** (makna kalimat = fungsi makna komponennya), **context independent** (bebas ambiguitas).
- **Kelemahan bahasa alami:** bergantung konteks ("Look!"), non-komposisional ("Then she saw it"), ambigu ("spring").
- Contoh efisiensi: ∀s (Breezy(s) ⇔ ∃p (Adjacent(s,p) ∧ Pit(p))) menggantikan banyak aturan propositional.

### Ontologi dan sintaks FOL

- **Objek:** John, England, 1200. **Properti** (relasi unari): King(x). **Relasi n-ari:** Ruled(John, England, 1200). **Fungsi:** memetakan ke **tepat satu** objek (Plus(1,2) = 3, FatherOf(John)).
- **Simbol:** konstanta (huruf kapital), variabel (huruf kecil), simbol fungsi, simbol predikat.
- **Term:** konstanta, variabel, atau F(t1,...,tn). **Kalimat atomik:** P(t1,...,tn) atau t1 = t2. **Kalimat kompleks:** gabungan dengan ∧, ∨, ⇒, ⇔, ¬. **Kuantor:** ∀ (semua), ∃ (minimal satu).

### Semantik model

- **M = ⟨D, I⟩.** D = domain (himpunan **tak-kosong**). I memetakan konstanta ke elemen D, predikat n-ari ke I(P) ⊆ D^n, fungsi n-ari ke I(F): D^n -> D.
- ∀x Φ(x) benar jika Φ benar untuk **setiap** elemen D. ∃x Φ(x) benar jika **minimal satu** elemen D membuat Φ benar.

### Aturan emas kuantor dan jebakan

- **∀ berpasangan dengan ⇒:** ∀x (King(x) ⇒ Evil(x)).
- **∃ berpasangan dengan ∧:** ∃x (King(x) ∧ Evil(x)).
- **Jebakan 1:** ∀x (King(x) ∧ Evil(x)) berarti **semua** objek raja dan jahat, False jika ada objek bukan raja (angka 3, meja).
- **Jebakan 2:** ∃x (King(x) ⇒ Evil(x)) benar secara **vacuous** bila ada satu objek bukan raja (False ⇒ apa pun = True), tanpa ada raja jahat.
- **Urutan kuantor:** ∀x ∃y Mencintai(x,y) = setiap orang mencintai seseorang (bisa berbeda). ∃y ∀x Mencintai(x,y) = ada satu orang yang dicintai semua orang. Yang kedua lebih kuat dan meng-entail yang pertama, tidak sebaliknya.
- **Negasi kuantor:** ¬∀x P ≡ ∃x ¬P. ¬∃x P ≡ ∀x ¬P. Contoh ¬∀x (B ⇒ T) ≡ ∃x (B ∧ ¬T).

### Pola terjemahan (sering keluar)

| FOL | Bahasa natural |
| --- | --- |
| ∀x (Mahasiswa(x) ⇒ Pintar(x)) | Semua mahasiswa pintar |
| ∃x Mahasiswa(x) | Ada mahasiswa |
| ∃x (Mahasiswa(x) ∧ Pintar(x)) | Ada mahasiswa yang pintar |
| ∀x (Mhs(x) ⇒ ∃y (Mhs(y) ∧ ¬(x=y) ∧ Mencintai(x,y))) | Setiap mahasiswa mencintai mahasiswa lain (bukan dirinya sendiri) |
| ¬∃x (Matkul(x) ∧ Sulit(x)) | Tidak ada mata kuliah yang sulit (≡ semua matkul tidak sulit) |

Pemeriksaan entailment sederhana: {∀x (Mhs(x) ⇒ Pintar(x)), Mhs(Budi)} ⊨ Pintar(Budi) (instansiasi universal + modus ponens), dan ⊨ ∃x Pintar(x). Tetapi {∃x Mhs(x)} ⊭ ∀x Mhs(x).

## 10. Python (praktikum)

- **Delapan karakteristik:** interpreted, portable, readable, object oriented, extensible, embeddable, easy to learn, "batteries included". Multi-paradigma, dynamic typing, garbage collection. Dibuat Guido van Rossum (1990); nama dari Monty Python's Flying Circus.
- **Tipe dasar:** Boolean (True=1, False=0), String, Integer, Float, Hexadecimal (0x81a), Complex (1+8j), List (mutable, heterogen).
- **Generator (`yield`):** `f(5)` mengembalikan objek generator. `__next__()` ke-1 = 5, ke-2 = 6, ke-3 memicu `StopIteration`. `type(f)` = function, `type(f(10))` = generator.
- **Fungsi:** tanpa `return` hasilnya `None`. Baris setelah `return` tidak dijalankan.
- **Argumen:** default; keyword (argumen posisi tidak boleh setelah keyword); `*args` -> tuple; `**kwargs` -> dictionary.
- **Scope:** variabel lokal hanya di dalam fungsi; global read-only di dalam fungsi kecuali memakai kata kunci `global`. Higher-order function: fungsi menerima fungsi lain (`apply(kuadrat, 7)` = 49).
- **OOP:** `__init__()` konstruktor, `self` parameter pertama. Atribut bawaan: `__doc__`, `__name__`, `__dict__`, `__module__`, `__bases__`. Package = direktori dengan `__init__.py`, modul = file `.py`.
- **Simulasi agent (BlindDog/Park):** `percept(agent)` mengembalikan objek di lokasi agent. `execute_action(agent, action)` mengubah status; jika eat/drink berhasil objek dihapus dengan `delete_thing()`. Program: Food -> 'eat', Water -> 'drink', selain itu 'move down' (location +1).

## 11. Daftar Jebakan B/S yang Sering Muncul

- Fully observable ≠ deterministic. Deterministic + fully observable ≠ episodic.
- Complete ≠ optimal. BFS optimal hanya jika step cost sama. DFS tidak selalu complete. Greedy tidak optimal.
- Admissible ≠ consistent. A\* dengan h inadmissible bisa suboptimal.
- Rasional ≠ sempurna ≠ omniscient.
- Simple reflex tidak cukup untuk partially observable.
- Semi-dynamic: lingkungan tetap, **skor** berubah menurut waktu.
- Model-based butuh model dunia (bukan fungsi utilitas). Utility-based memakai utilitas.
- ∃ dengan ⇒ dan ∀ dengan ∧ hampir selalu salah.
- Arc consistency tidak menjamin solusi. FC tidak sama dengan arc consistency penuh.
- Petak dengan Wumpus tidak aman walaupun tidak berpit.
- Satu catatan materi: tupel search problem ditulis dengan 6 komponen tetapi kesimpulannya menyebut "5-tupel". Ikuti versi dosen.
