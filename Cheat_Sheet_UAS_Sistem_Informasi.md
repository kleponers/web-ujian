# Cheat Sheet Persiapan UAS — Sistem Informasi (KOM133A)
**Cakupan:** Kuliah 8 s.d. Kuliah 14 (Laudon Ch. 9, 10, 11, 12, 13, 14, 15 + Valacich & George Ch. 3)  
**Fokus:** Konsep inti, perbandingan wajib hafal, jebakan soal, studi kasus slide, dan 20 soal uji cepat sebelum ujian.

---

## 1. Kuliah 8 (Ch. 9): Enterprise Applications (ERP, SCM, CRM)

### A. Enterprise Systems (ERP — *Enterprise Resource Planning*)
- **Definisi:** Kumpulan modul software terintegrasi dengan **satu database pusat (*common central database*)** untuk hampir seluruh aktivitas bisnis internal (Finance & Accounting, HR, Manufacturing & Production, Sales & Marketing).
- **Cara kerja:** Data yang diinput di satu proses **langsung tersedia** bagi proses lain.
- **Enterprise Software:** Dibangun dari ribuan *predefined business processes* (*best practices*). Implementasi: pilih fungsi → petakan proses bisnis ke proses software → kustomisasi lewat *configuration tables* (bukan ubah kode besar-besaran).
- **Nilai Bisnis:** Efisiensi operasional, informasi lintas perusahaan untuk keputusan, respons cepat ke pelanggan, alat analitik kinerja organisasi.

### B. Supply Chain Management (SCM)
- **3 Bagian Supply Chain:** **Upstream** (pemasok & pemasoknya), **Internal** (transformasi bahan jadi produk), **Downstream** (distribusi & pengiriman ke pelanggan).
- **Inefisiensi:** Bisa membuang hingga **25% biaya operasional** (total biaya SC bisa mencapai **75% anggaran operasi**).
- **Konsep Wajib Hafal:**
  - **Just-in-Time (JIT):** Komponen datang tepat saat dibutuhkan; barang jadi langsung dikirim begitu selesai dirakit (minim stok).
  - **Safety Stock:** Stok cadangan (*buffer*) untuk menutupi kekakuan rantai pasok.
  - **Bullwhip Effect:** Informasi permintaan produk **terdistorsi/membesar** saat berpindah dari satu entitas ke entitas lain di sepanjang rantai pasok (solusi: berbagi data permintaan *real-time* lewat SCM).
- **2 Jenis Software SCM:**
  - **Supply Chain Planning Systems:** Memodelkan SC, *demand planning*, optimasi *sourcing*/produksi, tingkat inventori, moda transportasi.
  - **Supply Chain Execution Systems:** Mengelola aliran fisik produk lewat pusat distribusi dan gudang.
- **Push vs. Pull Model:**

| Aspek | Push-Based Model (*Build-to-Stock*) | Pull-Based Model (*Demand-Driven*) |
|---|---|---|
| Pemicu | Ramalan/tebakan terbaik (*best guesses*) permintaan | Pesanan aktual pelanggan (*customer orders*) |
| Aliran | Berurutan (*sequential*) | Serentak (*concurrent*) berbasis Web/Internet |
| Contoh/Sifat | Sistem SCM lama, stok menumpuk | *Efficient Customer Response*, pemasok menyesuaikan seketika |

### C. Customer Relationship Management (CRM)
- **Tujuan:** Memberikan **single enterprise view of customers** di semua *touch points* (penjualan, layanan, pemasaran).
- **3 Modul Utama CRM:**
  1. **Sales Force Automation (SFA):** Prospek, kontak, pembuatan penawaran harga (*sales quote*).
  2. **Customer Service:** Penanganan keluhan/permintaan layanan, *web-based self-service*.
  3. **Marketing:** Kampanye terarah, pelacakan respon, **cross-selling** (menjual produk pelengkap).
- **Modul Tambahan:** **PRM** (*Partner Relationship Management* — untuk mitra/distributor) & **ERM** (*Employee Relationship Management* — target, kinerja, kompensasi, pelatihan karyawan).
- **Operational vs. Analytical CRM:**
  - **Operational CRM:** Aplikasi *customer-facing* (SFA, call center, marketing automation).
  - **Analytical CRM:** Berbasis *data warehouse* (OLAP, *data mining*) untuk menganalisis data pelanggan → menghitung **CLTV (*Customer Lifetime Value*)**.
- **Churn Rate:** Persentase pelanggan yang berhenti membeli/menggunakan produk (indikator penyusutan basis pelanggan).

### D. Tantangan & Generasi Baru Enterprise Applications
- **Tantangan:** Mahal & lama, perubahan proses bisnis & organisasi, *switching costs* tinggi (ketergantungan vendor), standardisasi & *data cleansing*.
- **Next-Gen:** Cloud/on-demand, **SOA**, *open-source*, mobile, **Social CRM** (analitik media sosial), dan integrasi **BI** (*dashboards, what-if*).
- **Studi Kasus Slide:** **Avon** (JDA Manufacturing Intelligent Fulfillment untuk kendalikan SC global & demand volatil), **Soma Bay** (ERP di Cloud), **Kenya Airways** (CRM untuk kinerja bisnis).

---

## 2. Kuliah 9 (Ch. 10): E-Commerce: Digital Markets, Digital Goods

### A. 8 Fitur Unik Teknologi E-Commerce (WAJIB HAFAL)
1. **Ubiquity:** Tersedia di mana saja & kapan saja (*marketspace* virtual; menekan *transaction costs*).
2. **Global Reach:** Melintasi batas budaya dan negara.
3. **Universal Standards:** Satu set standar teknologi global (standar Internet).
4. **Richness:** Mendukung video, audio, dan teks sekaligus.
5. **Interactivity:** Komunikasi dua arah antara penjual dan pembeli.
6. **Information Density:** Informasi melimpah, akurat, murah → **price & cost transparency** meningkat, memicu **price discrimination**.
7. **Personalization / Customization:** Modifikasi pesan pemasaran dan produk sesuai profil individu.
8. **Social Technology:** Mendorong *user-generated content* (UGC) dan jejaring sosial.

### B. Digital Markets & Digital Goods
- **Digital Markets:** Mengurangi **information asymmetry** (ketimpangan informasi), menurunkan **menu costs** (biaya ubah harga), *search costs*, dan *transaction costs*; memungkinkan **dynamic pricing** (harga berubah sesuai permintaan/persediaan); memicu **disintermediation** (menghilangkan perantara seperti distributor/ritel sehingga harga ke konsumen turun).
- **Digital Goods** (musik, e-book, software, video):
  - Biaya produksi **unit pertama** = hampir seluruh biaya produk.
  - Biaya pengiriman/duplikasi unit berikutnya ≈ **hampir nol**.
  - Biaya pemasaran tetap sama; harga sangat bervariasi.

### C. Tipe, Model Bisnis, dan Model Pendapatan
- **Tipe E-Commerce:** **B2C** (Barnes & Noble), **B2B** (ChemConnect), **C2C** (eBay), plus **M-Commerce** (berdasarkan platform mobile).
- **7 Model Bisnis E-Commerce:**
  1. **Portal** (gerbang pencarian & konten), 2. **E-tailer** (toko ritel online), 3. **Content Provider** (berita, musik, video), 4. **Transaction Broker** (perantara transaksi saham/tiket), 5. **Market Creator** (platform mempertemukan penjual-pembeli, mis. eBay, Uber), 6. **Service Provider** (layanan online/cloud), 7. **Community Provider** (jejaring sosial/komunitas).
- **6 Model Pendapatan (*Revenue Models*):** **Advertising**, **Sales**, **Subscription**, **Free/Freemium**, **Transaction Fee**, **Affiliate**.

### D. Transformasi Pemasaran & Social E-Commerce
- **Long Tail Marketing:** Menjangkau audiens besar secara murah untuk menjual produk ceruk (*niche*).
- **Behavioral Targeting:** Melacak perilaku klik/browsing individu untuk iklan tertarget.
- **Programmatic Ad Buying** (pembelian ruang iklan otomatis berbasis data) & **Native Advertising** (iklan menyatu dengan konten).
- **Social E-Commerce:** Berbasis *digital social graph* (newsfeed, timelines, social sign-on, collaborative shopping, network notification, social search).
- **Wisdom of Crowds** & **Crowdsourcing:** Memanfaatkan ide/penilaian banyak orang di internet.

### E. B2B E-Commerce & M-Commerce
- **Teknologi B2B:**
  - **EDI (*Electronic Data Interchange*):** Pertukaran dokumen transaksi standar (invoice, PO) antar komputer secara langsung.
  - **Private Industrial Networks (*Private Exchanges*):** Jaringan aman milik 1 perusahaan besar untuk terhubung dengan pemasok & mitranya.
  - **Net Marketplaces (*e-Hubs*):** Satu pasar digital untuk banyak pembeli & banyak penjual (vertikal/horizontal; barang langsung/tak langsung).
  - **Exchanges:** *Net marketplace* pihak ketiga independen untuk **spot purchasing** (pembelian cepat/mendadak).
- **M-Commerce & Location-Based Services (GPS):**
  - **Geosocial:** Lokasi teman berada.
  - **Geo-advertising:** Promo toko terdekat di sekitar lokasi.
  - **Geo-information:** Informasi lokasi (mis. harga rumah yang sedang dilewati).
- **E-Commerce Presence Map (4 Area):** Websites, E-mail, Social Media, Offline Media.
- **Studi Kasus Slide:** **YouTube** (streaming, piggyback ads, subscription), **Uber** (digital disruptor / market creator).

---

## 3. Kuliah 10 (Ch. 11): Managing Knowledge & Artificial Intelligence

### A. Konsep Dasar & KM Value Chain
- **Hierarki:** Data → Information → **Knowledge** (konsep, pengalaman, aturan yang memberi kerangka bertindak) → **Wisdom** (pengalaman kolektif/individu menerapkan pengetahuan untuk memecahkan masalah).
- **Tacit vs. Explicit Knowledge:**
  - **Tacit:** Di dalam pikiran manusia, belum terdokumentasi (intuisi, keahlian pengalaman).
  - **Explicit:** Sudah terdokumentasi (SOP, laporan, manual, paten).
  - **80%** konten bisnis organisasi bersifat *semistructured* atau *unstructured*.
- **4 Dimensi Pengetahuan:** *Firm asset*, *different forms*, *has a location*, *situational*.
- **Knowledge Management Value Chain (4 Tahap):**
  1. **Acquisition** (akuisisi/menciptakan) → 2. **Storage** (penyimpanan: DB, DMS) → 3. **Dissemination** (penyebaran: portal, wiki, search) → 4. **Application** (penerapan ke produk/proses baru).
- **Peran Organisasi:** **CKO** (*Chief Knowledge Officer*) & **Communities of Practice (COPs)** (jaringan sosial informal antar profesional untuk berbagi ilmu & mempercepat *learning curve* karyawan baru).

### B. 3 Jenis Knowledge Management Systems (KMS)
1. **Enterprise-Wide KMS:**
   - **ECM (*Enterprise Content Management*):** Mengelola dokumen terstruktur & semiterstruktur; tantangan utama = membuat **taxonomy** (skema klasifikasi). Juga mencakup *Digital Asset Management* (gambar/video).
   - **Locating & Sharing Expertise:** Direktori pakar internal + *social tagging/bookmarking*.
   - **LMS (*Learning Management Systems*):** Pelatihan karyawan & **MOOCs**.
2. **Knowledge Work Systems (KWS):** Untuk *knowledge workers* (insinyur, ilmuwan, arsitek) yang menciptakan pengetahuan baru. Butuh komputasi & grafis kuat, akses DB eksternal. Contoh: **CAD**, **3D Printing**, **Virtual Reality (VR)**, **Augmented Reality (AR)**.
3. **Intelligent Techniques (AI):** Menangkap pengetahuan tacit, menemukan pola, dan mengoptimalkan keputusan.

### C. 7 Tipe Artificial Intelligence (AI) & Intelligent Agents (WAJIB HAFAL)

| Teknik AI | Cara Kerja / Ciri Khas | Kegunaan Utama |
|---|---|---|
| **Expert Systems** | Aturan *IF-THEN* di **Knowledge Base** + **Inference Engine** (**Forward chaining**: data → kesimpulan; **Backward chaining**: hipotesis → cek data) | Menangkap *tacit knowledge* di domain sempit & sangat terstruktur (diagnosis mesin, kelayakan kredit) |
| **Machine Learning (ML)** | Program belajar meningkatkan kinerja dari data tanpa diprogram eksplisit (**Supervised** = ada label/contoh; **Unsupervised** = cari pola sendiri) | Pencarian Google, rekomendasi Amazon/Netflix |
| **Neural Networks & Deep Learning** | Meniru jaringan saraf untuk menemukan pola kompleks di data masif melalui *training* berulang | Klasifikasi pola, deteksi fraud, prediksi medis/keuangan |
| **Genetic Algorithms** | Berbasis teori **evolusi** (*inheritance, mutation, selection*) menguji ribuan kandidat solusi cepat | Masalah **optimasi** dengan ratusan/ribuan variabel (jadwal, minimasi biaya, desain mesin jet) |
| **Natural Language Processing (NLP)** | Memahami, membaca, menerjemahkan bahasa manusia | Google Translate, spam filter, Siri/Alexa, call center |
| **Computer Vision** | Memetakan piksel gambar & mengenali objek/wajah *near real-time* | Mobil otonom, DeepFace, kontrol paspor bandara |
| **Robotics** | Mesin fisik menggantikan tugas manusia di domain terbatas/berbahaya | Perakitan pabrik, penjinak bom, robot bedah |
| **Intelligent Agents** | Program otonom menjalankan tugas berulang & dapat diprediksi tanpa intervensi manusia | Filter junk email, cari tiket termurah, chatbot, *agent-based modeling* (P&G supply chain) |

- **Studi Kasus Slide:** **Akershus University Hospital** (ML / Watson Explorer untuk analisis CT scan & keputusan perawatan), **Sargent & Lundy** (KM karyawan), **P&G** (Intelligent Agents di supply chain).

---

## 4. Kuliah 11 (Ch. 12): Enhancing Decision Making

### A. Tipe Keputusan & Proses Pengambilan Keputusan
- **3 Tipe Keputusan:**
  - **Unstructured:** Tidak rutin, butuh penilaian (*judgment*), evaluasi, dan wawasan → **Senior Managers**.
  - **Semistructured:** Sebagian punya prosedur baku, sebagian butuh penilaian → **Middle Managers**.
  - **Structured:** Berulang, rutin, prosedur pasti → **Operational Managers & karyawan operasional**.
- **4 Tahap Decision Making (Herbert Simon):**
  1. **Intelligence** (menemukan & memahami masalah) → 2. **Design** (merancang alternatif solusi) → 3. **Choice** (memilih solusi terbaik) → 4. **Implementation** (menjalankan & memantau hasil).

### B. Peran Manajerial & Realitas Pengambilan Keputusan
- **Model Klasik (5 fungsi):** Planning, Organizing, Coordinating, Deciding, Controlling.
- **Mintzberg’s 10 Managerial Roles (3 Kelompok):**
  - **Interpersonal:** Figurehead, Leader, Liaison.
  - **Informational:** Nerve center (monitor), Disseminator, Spokesperson.
  - **Decisional:** Entrepreneur, Disturbance handler, Resource allocator, Negotiator.
- **3 Alasan Investasi IT Tidak Selalu Memperbaiki Keputusan:**
  1. **Information Quality** (data tidak akurat/lengkap), 2. **Management Filters** (bias selektif manajer menolak info yang tak sesuai keyakinan), 3. **Organizational Inertia and Politics** (resistensi terhadap perubahan besar).
- **High-Velocity Automated Decision Making:** Algoritma mengeksekusi keputusan terstruktur super cepat **tanpa manusia** (mis. *high-speed trading* dalam 30 milidetik; butuh *safeguards*).

### C. Business Intelligence (BI) & Business Analytics (BA)
- **Bedanya:** **BI** = infrastruktur pengumpulan, penyimpanan, dan analisis data (DB, *data warehouse*, *data mart*). **BA** = alat & teknik analisis datanya (OLAP, statistik, model, *data mining*).
- **6 Elemen Lingkungan BI:** (1) Data lingkungan bisnis, (2) Infrastruktur BI, (3) Toolset BA, (4) Pengguna & metode manajerial, (5) Platform penyampaian (MIS, DSS, ESS), (6) Antarmuka & visualisasi data.
- **6 Kapabilitas Analitik BI:** *Production reports*, *Parameterized reports*, *Dashboards/scorecards*, *Ad hoc query*, *Drill down* (melihat detail lebih dalam), *Forecasts/scenarios/models*.
- **Jenis Analitik Modern:**
  - **Predictive Analytics:** Prediksi tren/perilaku masa depan (*credit scoring*, deteksi fraud).
  - **Big Data Analytics:** Data masif (medsos, sensor, *smart cities*).
  - **Operational Intelligence:** *Business activity monitoring* berbasis aliran sensor **IoT**.
  - **Location Analytics & GIS:** Wawasan bisnis dari data geografis/peta (mis. waktu tanggap bencana).

### D. Sistem Pendukung Keputusan per Level
- **DSS (*Decision-Support Systems*) — Semistructured:**
  - **What-if analysis** (ubah variabel input, lihat dampak output), **Sensitivity analysis** (ubah 1 variabel berulang kali), **Backward sensitivity / Goal-seeking** (tetapkan target output, cari inputnya), **OLAP / Multidimensional analysis** (contoh: **Pivot Table**).
- **ESS (*Executive Support Systems*) — Unstructured (Senior Management):**
  - **Balanced Scorecard (4 Dimensi + KPI):** **Financial**, **Business Process**, **Customer**, **Learning and Growth**.
  - **BPM (*Business Performance Management*):** Menerjemahkan strategi perusahaan ke target operasional terukur lewat KPI.
- **GDSS (*Group Decision-Support Systems*):** Memfasilitasi pemecahan masalah tak terstruktur secara berkelompok (ruang kolaborasi virtual, anonimitas ide, pemeringkatan).
- **Studi Kasus Slide:** **Precision Agriculture** (Big Data & IoT untuk petani), **Siemens** (*Process Mining*), **Anthem** (BI untuk HR).

---

## 5. Kuliah 12 (Ch. 13): Building Information Systems

### A. 4 Tingkat Perubahan Organisasi Berbasis TI (Risiko & Imbalan: Rendah → Tinggi)
1. **Automation:** Mengganti tugas manual rutin → risiko paling rendah, imbalan paling kecil.
2. **Rationalization of Procedures:** Merampingkan SOP (sering dipadukan dengan **TQM** dan **Six Sigma**).
3. **Business Process Redesign (BPR):** Menganalisis, menyederhanakan, dan merancang ulang alur kerja secara radikal (menggabungkan langkah, menghapus pengulangan).
4. **Paradigm Shifts:** Mengubah sifat dasar bisnis dan menciptakan model bisnis baru → risiko paling tinggi, imbalan paling besar.

### B. Business Process Management (BPM) — 5 Langkah
1. Identifikasi proses yang akan diubah → 2. Analisis proses saat ini (*as-is*) → 3. Rancang proses baru (*to-be*) → 4. Implementasi proses baru → 5. Pengukuran berkelanjutan.
> **Jebakan:** Sebagian besar proyek reengineering gagal mencapai terobosan karena **manajemen perubahan (*change management*) yang tidak memadai**.

### C. 6 Aktivitas Inti Systems Development (SDLC)
1. **Systems Analysis:** Mendefinisikan masalah, penyebab, solusi, **feasibility study**, dan **information requirements** *(kesalahan analisis kebutuhan = penyebab utama kegagalan sistem & pembengkakan biaya)*.
2. **Systems Design:** Spesifikasi manajerial, organisasional, dan teknologis (Output, Input, UI, DB, Processing, Controls, Security, dll.). *Keterlibatan end-user sangat krusial*.
3. **Programming:** Menerjemahkan spesifikasi desain menjadi kode program.
4. **Testing (3 Tahap):**
   - **Unit testing:** Uji tiap modul/program secara terpisah.
   - **System testing:** Uji keseluruhan sistem secara terpadu.
   - **Acceptance testing:** Pastikan sistem siap dipakai pengguna di lingkungan produksi.
5. **Conversion (*Cutover*) — 4 Strategi (WAJIB HAFAL):**
   - **Parallel strategy:** Sistem lama & baru jalan bersamaan (paling aman, tapi paling mahal).
   - **Direct cutover:** Langsung ganti total ke sistem baru pada tanggal tertentu (paling berisiko).
   - **Pilot study:** Uji coba di satu area/unit terbatas dulu.
   - **Phased approach:** Diterapkan bertahap per fungsi/modul atau per unit.
6. **Production & Maintenance:** Operasional, *post-implementation audit*, perbaikan bug, dan penyesuaian kebutuhan baru.

### D. Metodologi Pemodelan: Structured vs. Object-Oriented
- **Structured Methodologies:** *Process-oriented*, **memisahkan data dari proses**. Alat: **DFD (*Data Flow Diagram*)**, **ERD (*Entity-Relationship Diagram*)**, **Data Dictionary**, *Process Specifications*, **Structure Chart** (*top-down*).
- **Object-Oriented Development (OOD):** Unit dasar = **Object** yang **menggabungkan data + proses**. Berbasis **Class** & **Inheritance**. Lebih iteratif, inkremental, dan **reusable** (menghemat waktu & biaya).

### E. Metode Alternatif & Pendekatan Modern
- **Traditional SDLC (Waterfall):** Bertahap kaku (1 tahap selesai baru lanjut), dokumentasi formal, cocok untuk sistem besar kompleks, tapi mahal & tidak fleksibel. *(Makin lambat masalah ditemukan, makin mahal memperbaikinya).*
- **Prototyping:** Membuat versi awal kerja (*experimental*) secara cepat & murah untuk dievaluasi user. Cocok jika kebutuhan belum pasti / desain UI. Kelemahan: bisa melewatkan dokumentasi/testing & tidak siap skala besar.
- **Application Software Packages & RFP:** Hemat waktu/biaya; evaluasi vendor memakai **RFP (*Request for Proposal*)**.
- **Outsourcing:** **Domestic** (butuh keahlian tambahan) vs **Offshore** (penghematan biaya). Kelemahan: **hidden costs** (seleksi vendor, transisi) & membuka proses bisnis rahasia ke pihak ketiga.
- **Pendekatan Modern:**
  - **RAD (*Rapid Application Development*)** & **JAD (*Joint Application Design* — percepat kumpul kebutuhan bareng user)**.
  - **Agile Development:** Membagi proyek besar jadi sub-proyek kecil (*sprints*) dengan rilis cepat & iteratif.
  - **Automated Software Testing** (kasus: McAfee).
  - **DevOps (CI/CD & Infrastructure-as-Code/IaC):** Kolaborasi + otomatisasi antara tim *Development* dan *Operations*.
  - **Low-Code / No-Code:** Membuat aplikasi visual tanpa/minim coding (risiko *no-code*: fitur terbatas & kurang pengawasan manajemen).
  - **Mobile & Responsive Web Design:** Tata letak web menyesuaikan otomatis dengan ukuran layar perangkat.
- **Studi Kasus Slide:** **Vinci Energies** (aplikasi mobile timesheet MOBTIME), **Tommy Hilfiger** (digital showrooms untuk BPR penjualan grosir).

---

## 6. Kuliah 14A (Ch. 14 & Pertemuan 14): Managing IS Projects

### A. Dasar Manajemen Proyek (Laudon Ch. 14 + Valacich & George Ch. 3)
- **Runaway Projects:** **30–40%** proyek TI melebihi jadwal, melebihi anggaran, atau gagal memenuhi spesifikasi.
- **5 Variabel Utama Proyek (Laudon):** **Scope, Time, Cost, Quality, Risk**.
- **4 Fase Manajemen Proyek (Valacich & George):**
  1. **Initiating:** Menilai ukuran/ruang lingkup; menghasilkan **Project Workbook** (repositori online semua dokumen proyek) & **Project Charter** (dokumen ringkas berisi tujuan, ruang lingkup, stakeholder, jadwal, dan tanda tangan persetujuan).
  2. **Planning:** Menyusun aktivitas rinci, estimasi biaya (**COCOMO**), **Gantt Chart** (batang horizontal menunjukkan durasi & jadwal tugas), **Network Diagram** (menunjukkan ketergantungan/urutan antar tugas), **PERT** (*optimistic, pessimistic, realistic*), **Critical Path** (jalur terpanjang / waktu terpendek proyek bisa selesai), **Slack Time** (waktu tunda maksimal suatu aktivitas tanpa menunda proyek), dan *communication plan*.
  3. **Executing:** Menjalankan rencana.
  4. **Closing Down:** Mengakhiri proyek & evaluasi pasca-proyek.

### B. Seleksi & Penilaian Nilai Bisnis Proyek
- **Hierarki Kontrol Proyek (4 Level):** Corporate Strategic Planning Group → IS Steering Committee → Project Management Group → Project Team.
- **Information Systems Plan:** Peta jalan yang menyelaraskan proyek SI dengan rencana bisnis strategis (berisi KPI, inventaris sistem, strategi manajemen, anggaran).
- **Portfolio Analysis (4 Kuadran Risiko vs. Manfaat):**
  - *High Benefit, Low Risk* → Identifikasi & kembangkan segera.
  - *High Benefit, High Risk* → Periksa hati-hati.
  - *Low Benefit, Low Risk* → Proyek rutin.
  - *Low Benefit, High Risk* → **HINDARI TOTAL!**
- **Scoring Models:** Memberi bobot pada banyak kriteria lalu menghitung skor tertimbang (cocok untuk memilih antar vendor ERP).
- **Tangible vs. Intangible Benefits:**
  - *Tangible:* Bisa diukur uang langsung (penghematan tenaga kerja/ruang — TPS).
  - *Intangible:* Tidak langsung terukur uang (keputusan lebih baik, layanan pelanggan — DSS/ESS).
- **Model Keuangan:** **Capital Budgeting** (Payback Period, ROI, NPV, IRR) dan **Real Options Pricing Models (ROPM)** (investasi bertahap/pilot untuk proyek berisiko & pendapatan tak pasti; memberi hak—bukan kewajiban—untuk lanjut/berhenti). *Kelemahan model keuangan: mengabaikan dimensi sosial & organisasi.*

### C. Manajemen Risiko & Change Management
- **3 Dimensi Risiko Proyek:** (1) **Project Size** (biaya, waktu, jumlah unit terdampak), (2) **Project Structure** (makin jelas/terstruktur kebutuhannya, makin rendah risikonya), (3) **Experience with Technology** (makin asing teknologinya, makin tinggi risikonya).
- **Change Agent:** Peran *systems analyst* sebagai katalisator perubahan organisasi agar sistem baru diterima.
- **User-Designer Communication Gap:** Perbedaan latar belakang, kosakata, prioritas, dan kekhawatiran antara pengguna dan spesialis TI.
- **Counterimplementation:** Strategi disengaja oleh pengguna untuk menggagalkan sistem baru (meningkatkan error, sabotase, *turnover*).
- **Alat Pengendali Risiko:**
  - **Internal Integration Tools** (atasi kompleksitas teknis): pemimpin proyek berpengalaman, rapat tim rutin, bantuan pakar teknis luar.
  - **External Integration Tools** (atasi resistensi user): libatkan user di semua level, pelatihan, perbaikan UI, insentif.
  - **Formal Planning & Control Tools:** Gantt Chart & PERT Chart.
- **Desain Organisasi:** **Ergonomics** (interaksi manusia-mesin), **Organizational Impact Analysis**, dan **Sociotechnical Design** (mengoptimalkan aspek teknis dan sosial secara seimbang).
- **Studi Kasus Slide:** **Nu Skin** (SAP ERP HCM), **Westinghouse Electric** (risiko *Big Bang*), **UK NHS Choose & Book** (kegagalan proyek), **Pine Valley Furniture** (Valacich).

---

## 7. Kuliah 14B (Ch. 15): Managing Global Systems

### A. Arsitektur, Pendorong, & Hambatan Global
- **5 Dimensi Arsitektur SI Internasional:** Global environment → Corporate global strategies → Organization structure → Management & business processes → Technology platform.
- **Global Business Drivers:**
  - *General Cultural:* Teknologi komunikasi/transportasi global, budaya global, norma sosial global, stabilitas politik, basis pengetahuan global.
  - *Specific Business:* Pasar global, produksi/operasi global, koordinasi global, tenaga kerja global, *economies of scale* global.
- **Hambatan Global:**
  - *General Cultural:* **Cultural particularism** (nasionalisme, regionalisme, perbedaan bahasa), ekspektasi sosial (jam kerja, merek), hukum politik & **Transborder Data Flow** (regulasi privasi/data lintas batas negara).
  - *Specific:* Standar berbeda (EDI, akuntansi, telekomunikasi), keandalan jaringan, kecepatan transfer data, kurangnya tenaga ahli/konsultan.

### B. 4 Strategi Bisnis Global vs. 4 Konfigurasi Sistem (WAJIB HAFAL!)

| Strategi Global | Struktur Bisnis | Konfigurasi SI Dominan | Penjelasan Konfigurasi SI |
|---|---|---|---|
| **Domestic Exporter** | Terpusat di negara asal (*heavy centralization*) | **Centralized** | Pengembangan & operasi sistem sepenuhnya di kantor pusat negara asal |
| **Multinational** | Keuangan terpusat, produksi/marketing terdesentralisasi ke unit lokal | **Decentralized** | Tiap unit asing merancang solusi & sistemnya sendiri |
| **Franchiser** | Produk dibuat di negara asal, produksi/penjualan direplikasi di luar negeri | **Duplicated** | Dikembangkan di kantor pusat, lalu diduplikasi & dioperasikan unit otonom di luar negeri |
| **Transnational** | Tanpa negara asal tunggal; semua unit setara & terkoordinasi global | **Networked** | Pengembangan & operasi terkoordinasi lintas semua unit secara global |

### C. Manajemen & Teknologi Sistem Global
- **3 Lapisan Sistem Global:**
  1. **Core Systems:** Fungsi kritis yang **wajib dibagi & dikoordinasi terpusat** (dibuat seminimal mungkin agar *agency/coordination costs* tidak membengkak).
  2. **Partially Coordinated Systems:** Berbagi beberapa elemen kunci, tapi variasi lokal tetap dibolehkan.
  3. **Peripheral Systems:** Khusus kebutuhan lokal saja.
- **Pendekatan Implementasi:** Hindari *piecemeal* & *grand design* (sering gagal) → gunakan **evolusi inkremental** dari sistem yang ada.
- **Mengatasi Resistensi Lokal:** **Cooptation** (melibatkan pihak penentang ke dalam proses desain/implementasi tanpa melepas kendali arah perubahan), izinkan tiap negara kembangkan 1 aplikasi transnasional, buat *transnational centers of excellence*.
- **Tantangan Teknologi:** Integrasi & standardisasi data lintas divisi, konektivitas (pakai **VPN/private networks** karena Internet publik tak menjamin SLA), dan **Software Localization** (mengonversi software agar sesuai bahasa & antarmuka lokal).
- **Studi Kasus Slide:** **Apple iPhone Global Supply Chain** (desain AS, komponen Jerman/Italia/Prancis/Korsel, perakitan Cina), **South Korea's Restricted Internet**, **E-Commerce in Russia**.

---

## 8. Jebakan Soal UAS Paling Sering Keluar
1. **Push vs Pull SCM:** Push = *build-to-stock* (ramalan/tebakan); Pull = *demand-driven* (pesanan nyata pelanggan). Jangan terbalik!
2. **Operational vs Analytical CRM:** Operational = *customer-facing* (SFA, call center); Analytical = *data warehouse* + OLAP/data mining untuk **CLTV**.
3. **Private Industrial Network vs Exchange (B2B):** Private network = milik 1 perusahaan besar untuk pemasok tetapnya; Exchange = pihak ketiga independen untuk **spot purchasing**.
4. **Forward vs Backward Chaining (Expert System):** Forward = mulai dari **fakta/data** → kesimpulan; Backward = mulai dari **hipotesis** → cek fakta.
5. **Genetic Algorithm vs Neural Network:** Neural Network = menemukan pola/klasifikasi di data masif; Genetic Algorithm = mencari **solusi optimal** (evolusi: mutasi, seleksi, pewarisan).
6. **Structured vs OOD:** Structured **memisahkan** data dan proses (DFD, Structure Chart); Object-Oriented **menggabungkan** data dan proses dalam satu Object.
7. **Conversion Strategy:** Paling aman tapi mahal = **Parallel**; paling cepat tapi paling berisiko = **Direct Cutover**.
8. **Gantt Chart vs PERT/Network Diagram:** Gantt = menunjukkan **durasi & jadwal (batang horizontal)**; PERT/Network = menunjukkan **ketergantungan/urutan antar tugas** dan *critical path*.
9. **Franchiser vs Multinational (Ch. 15):** Franchiser pakai konfigurasi **Duplicated**; Multinational pakai **Decentralized**; Transnational pakai **Networked**.
10. **Cooptation vs Counterimplementation:** *Counterimplementation* = sabotase/penolakan user terhadap sistem baru; *Cooptation* = mengajak penentang ikut merancang sistem agar mau mendukung (tanpa melepas kendali).

---

## 9. Uji Cepat 20 Soal (Self-Test 5 Menit Sebelum Ujian)

1. Distorsi informasi permintaan yang makin membesar di sepanjang rantai pasok disebut apa?
2. Modul CRM yang fokus pada analisis data warehouse untuk menghitung *Customer Lifetime Value (CLTV)* disebut?
3. Penghapusan perantara (distributor/ritel) dalam pasar digital disebut?
4. Pada *digital goods*, biaya apa yang mendominasi hampir seluruh biaya produk?
5. Marketplace B2B pihak ketiga independen yang khusus dipakai untuk *spot purchasing* disebut?
6. Layanan m-commerce berbasis GPS yang memberi tahu promosi toko terdekat disebut?
7. Dalam Expert System, pencarian aturan yang dimulai dari hipotesis lalu mengecek data disebut?
8. Teknik AI berbasis proses evolusi (*mutation, selection, inheritance*) untuk optimasi ribuan variabel disebut?
9. Dalam KM, jaringan sosial informal antar karyawan/profesional untuk berbagi pengetahuan disebut?
10. Keputusan rutin yang berulang dan memiliki prosedur baku disebut keputusan tipe apa?
11. Sebutkan 4 tahap proses pengambilan keputusan menurut Herbert Simon secara berurutan!
12. Dalam Mintzberg's Managerial Roles, *Entrepreneur* dan *Resource Allocator* masuk kelompok peran apa?
13. Metode pada ESS yang mengukur kinerja perusahaan lewat 4 dimensi (Financial, Business Process, Customer, Learning & Growth) disebut?
14. Tingkat perubahan organisasi berbasis TI yang memiliki risiko dan imbalan paling tinggi adalah?
15. Strategi konversi sistem yang paling berisiko karena langsung mematikan sistem lama dan memakai sistem baru disebut?
16. Pengujian untuk memastikan sistem secara keseluruhan bekerja terpadu disebut?
17. Dokumen ringkas pada fase *Project Initiation* yang berisi ruang lingkup, tujuan, stakeholder, dan tanda tangan persetujuan disebut?
18. Dalam *Portfolio Analysis*, kuadran proyek mana yang harus dihindari total?
19. Strategi sengaja yang dilakukan pengguna untuk menggagalkan implementasi sistem baru disebut?
20. Konfigurasi sistem informasi yang paling cocok untuk strategi global **Franchiser** dan **Transnational** berturut-turut adalah?

<details>
<summary><b>🔑 Klik untuk Kunci Jawaban Uji Cepat (1–20)</b></summary>

1. **Bullwhip effect**  
2. **Analytical CRM**  
3. **Disintermediation**  
4. **Biaya produksi unit pertama** (*cost of producing first unit*)  
5. **Exchanges**  
6. **Geo-advertising**  
7. **Backward chaining**  
8. **Genetic algorithms**  
9. **Communities of Practice (COPs)**  
10. **Structured decisions**  
11. **Intelligence → Design → Choice → Implementation**  
12. **Decisional roles**  
13. **Balanced Scorecard**  
14. **Paradigm shifts**  
15. **Direct cutover**  
16. **System testing**  
17. **Project Charter**  
18. **Low benefit, high risk**  
19. **Counterimplementation**  
20. **Duplicated** (Franchiser) dan **Networked** (Transnational)

</details>
