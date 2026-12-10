// Data UAS Sistem Informasi (KOM133A) — Kuliah 8–14 (Ch. 9–15 Laudon & Valacich Ch. 3)
window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.si = {
  "cheatsheet": [
    {
      "bab": "8",
      "file": "Kuliah 8 · Ch. 9 Enterprise Applications",
      "title": "Kuliah 8 — Enterprise Applications (Laudon Ch. 9)",
      "badge": "Operational Excellence",
      "items": [
        {
          "cmd": "ERP (Enterprise Systems)",
          "desc": "Suite modul software terintegrasi dengan SATU database pusat (common central database) untuk Finance/Accounting, HR, Manufacturing/Production, Sales/Marketing. Data di satu proses langsung tersedia untuk proses lain."
        },
        {
          "cmd": "Implementasi Enterprise Software",
          "desc": "Dibangun dari ribuan predefined business processes (best practices). Cara pakai: pilih fungsi -> petakan proses bisnis -> kustomisasi lewat configuration tables."
        },
        {
          "cmd": "Supply Chain (Upstream / Internal / Downstream)",
          "desc": "Upstream = pemasok & sub-pemasok; Internal = transformasi bahan jadi produk; Downstream = distribusi & pengiriman ke pelanggan. Inefisiensi buang hingga 25% biaya operasi (total SC bisa 75% anggaran)."
        },
        {
          "cmd": "JIT, Safety Stock & Bullwhip Effect",
          "desc": "JIT = komponen datang tepat saat dibutuhkan; Safety stock = buffer kekakuan SC; Bullwhip effect = distorsi informasi permintaan yang membesar sepanjang rantai pasok."
        },
        {
          "cmd": "SCM Planning vs Execution",
          "desc": "Planning = memodelkan SC, demand planning, optimasi sourcing/inventori; Execution = mengelola aliran fisik produk lewat gudang & pusat distribusi."
        },
        {
          "cmd": "Push vs Pull Supply Chain",
          "desc": "Push (build-to-stock) = jadwal berbasis ramalan/tebakan (sequential); Pull (demand-driven) = pesanan aktual pelanggan memicu produksi/pengiriman (concurrent berbasis Web)."
        },
        {
          "cmd": "CRM (SFA, Service, Marketing) + PRM/ERM",
          "desc": "Memberikan single enterprise view of customers. Modul utama: SFA (prospek, sales quote), Customer Service (self-service), Marketing (cross-selling). Tambahan: PRM (mitra) & ERM (kinerja karyawan)."
        },
        {
          "cmd": "Operational vs Analytical CRM & Churn Rate",
          "desc": "Operational CRM = customer-facing (SFA, call center, marketing automation). Analytical CRM = data warehouse (OLAP, data mining) untuk menghitung CLTV (Customer Lifetime Value). Churn rate = % pelanggan yang berhenti membeli."
        },
        {
          "cmd": "Tantangan & Next-Gen (Kasus: Avon, Soma Bay, Kenya Airways)",
          "desc": "Tantangan: mahal, lama, ubah proses bisnis, switching costs, data cleansing. Next-Gen: Cloud, SOA, open-source, mobile, Social CRM, integrasi BI."
        }
      ],
      "trap": "Jebakan: Push = ramalan (build-to-stock), Pull = pesanan nyata (demand-driven). Operational CRM = customer-facing, Analytical CRM = data warehouse & CLTV."
    },
    {
      "bab": "9",
      "file": "Kuliah 9 · Ch. 10 E-Commerce",
      "title": "Kuliah 9 — E-Commerce: Digital Markets & Digital Goods (Laudon Ch. 10)",
      "badge": "B2C / B2B / M-Commerce",
      "items": [
        {
          "cmd": "8 Fitur Unik E-Commerce",
          "desc": "1) Ubiquity (marketspace virtual, tekan transaction cost), 2) Global reach, 3) Universal standards (Internet), 4) Richness (video/audio/teks), 5) Interactivity, 6) Information density (price & cost transparency, price discrimination), 7) Personalization/customization, 8) Social technology (UGC)."
        },
        {
          "cmd": "Digital Markets",
          "desc": "Mengurangi information asymmetry, menurunkan menu costs (biaya ubah harga), search & transaction costs; memungkinkan dynamic pricing & disintermediation (menghilangkan perantara agar harga turun)."
        },
        {
          "cmd": "Digital Goods",
          "desc": "Barang yang dikirim lewat jaringan digital (musik, e-book, software). Biaya produksi UNIT PERTAMA = hampir seluruh biaya; biaya distribusi unit berikutnya ~0; biaya pemasaran tetap sama."
        },
        {
          "cmd": "Tipe & 7 Model Bisnis E-Commerce",
          "desc": "Tipe: B2C (Barnes & Noble), B2B (ChemConnect), C2C (eBay), M-Commerce. 7 Model Bisnis: Portal, E-tailer, Content Provider, Transaction Broker, Market Creator (eBay, Uber), Service Provider, Community Provider."
        },
        {
          "cmd": "6 Model Pendapatan (Revenue Models)",
          "desc": "Advertising, Sales, Subscription, Free/Freemium, Transaction Fee, Affiliate."
        },
        {
          "cmd": "Transformasi Pemasaran & Social E-Commerce",
          "desc": "Long tail marketing (produk ceruk), Behavioral targeting, Programmatic ad buying, Native advertising. Social e-commerce berbasis digital social graph (newsfeed, social sign-on, collaborative shopping, wisdom of crowds, crowdsourcing)."
        },
        {
          "cmd": "B2B: EDI, Private Networks, Net Marketplaces, Exchanges",
          "desc": "EDI = pertukaran komputer-ke-komputer dokumen standar (PO, invoice). Private industrial networks = jaringan aman 1 perusahaan besar ke pemasoknya. Net marketplaces (e-hubs) = banyak pembeli & penjual. Exchanges = pihak ketiga independen untuk SPOT PURCHASING."
        },
        {
          "cmd": "M-Commerce & Location-Based Services",
          "desc": "Berbasis GPS: Geosocial (lokasi teman), Geo-advertising (promo toko terdekat), Geo-information (info harga rumah yang dilewati). E-Commerce Presence Map (4 area): Websites, E-mail, Social media, Offline media."
        }
      ],
      "trap": "Jebakan: Private industrial network milik 1 perusahaan besar untuk pemasok tetap; Exchange adalah pihak ketiga independen khusus SPOT PURCHASING. Menu costs = biaya mengubah harga."
    },
    {
      "bab": "10",
      "file": "Kuliah 10 · Ch. 11 KM & AI",
      "title": "Kuliah 10 — Managing Knowledge & Artificial Intelligence (Laudon Ch. 11)",
      "badge": "KMS, KWS & 7 Tipe AI",
      "items": [
        {
          "cmd": "Dimensi Pengetahuan & Tacit vs Explicit",
          "desc": "Hierarki: Data -> Information -> Knowledge -> Wisdom. Tacit = di pikiran manusia, belum terdokumentasi; Explicit = terdokumentasi (SOP, laporan). 80% konten bisnis semistructured/unstructured. 4 Dimensi: firm asset, different forms, has a location, situational."
        },
        {
          "cmd": "KM Value Chain (4 Tahap) & COPs",
          "desc": "1) Acquisition -> 2) Storage -> 3) Dissemination -> 4) Application. CKO (Chief Knowledge Officer) & Communities of Practice (COPs = jaringan sosial informal profesional untuk berbagi ilmu & percepat learning curve)."
        },
        {
          "cmd": "3 Tipe KMS (Enterprise-Wide, KWS, AI)",
          "desc": "1) Enterprise-Wide: ECM (tantangan utama: taxonomy), Digital Asset Management, Expert directory, LMS & MOOCs. 2) KWS (Knowledge Work Systems untuk insinyur/ilmuwan): CAD, 3D printing, VR, AR. 3) Intelligent Techniques (AI)."
        },
        {
          "cmd": "Expert Systems (Forward vs Backward Chaining)",
          "desc": "Menangkap tacit knowledge di domain sempit & terstruktur sebagai aturan IF-THEN di Knowledge Base. Inference engine: Forward chaining (data -> kesimpulan) vs Backward chaining (hipotesis -> cek data)."
        },
        {
          "cmd": "Machine Learning & Neural Networks / Deep Learning",
          "desc": "ML: belajar dari data tanpa diprogram eksplisit (Supervised = ada label; Unsupervised = cari pola sendiri; contoh: Google, Amazon/Netflix). Neural Networks: temukan pola kompleks di data masif via training berulang (prediksi medis/fraud)."
        },
        {
          "cmd": "Genetic Algorithms",
          "desc": "Mencari solusi OPTIMAL dari ratusan/ribuan variabel berbasis evolusi: inheritance, mutation, selection (contoh: jadwal efisien, minimasi biaya, desain mesin jet)."
        },
        {
          "cmd": "NLP, Computer Vision & Robotics",
          "desc": "NLP = pahami/terjemahkan bahasa manusia (Google Translate, Siri/Alexa, spam filter). Computer Vision = petakan piksel gambar & kenali objek real-time (mobil otonom, DeepFace). Robotics = mesin fisik di pabrik/bedah/penjinak bom."
        },
        {
          "cmd": "Intelligent Agents (Kasus: P&G, Akershus Hospital)",
          "desc": "Program otonom jalankan tugas berulang tanpa intervensi manusia (filter spam, cari tiket termurah, chatbot, agent-based modeling P&G). Akershus Hospital: Watson Explorer / ML untuk analisis CT scan."
        }
      ],
      "trap": "Jebakan: Forward chaining mulai dari FAKTA/DATA -> kesimpulan; Backward chaining mulai dari HIPOTESIS -> cek fakta. Genetic algorithm = optimasi berbasis evolusi; Neural network = pengenalan pola."
    },
    {
      "bab": "11",
      "file": "Kuliah 11 · Ch. 12 Decision Making",
      "title": "Kuliah 11 — Meningkatkan Pengambilan Keputusan (Laudon Ch. 12)",
      "badge": "Decision & Analytics",
      "items": [
        {
          "cmd": "3 Tipe Keputusan & Level Manajemen",
          "desc": "Unstructured (butuh judgment/insight -> Senior managers); Semistructured (sebagian baku, sebagian judgment -> Middle managers); Structured (rutin, prosedur pasti -> Operational managers & staf)."
        },
        {
          "cmd": "4 Tahap Decision Making (Herbert Simon)",
          "desc": "1) Intelligence (identifikasi masalah) -> 2) Design (rancang alternatif solusi) -> 3) Choice (pilih alternatif terbaik) -> 4) Implementation (laksanakan & pantau)."
        },
        {
          "cmd": "Model Klasik vs Mintzberg 10 Managerial Roles",
          "desc": "Klasik: 5 fungsi (planning, organizing, coordinating, deciding, controlling). Mintzberg: Interpersonal (Figurehead, Leader, Liaison), Informational (Nerve center, Disseminator, Spokesperson), Decisional (Entrepreneur, Disturbance handler, Resource allocator, Negotiator)."
        },
        {
          "cmd": "3 Alasan IT Gagal & High-Velocity Decision Making",
          "desc": "3 alasan gagal: Information quality, Management filters (bias selektif), Organizational inertia & politics. High-velocity automated decision making: algoritma eksekusi keputusan terstruktur tanpa manusia (mis. trading 30 ms)."
        },
        {
          "cmd": "BI vs BA & 6 Kapabilitas Analitik BI",
          "desc": "BI = infrastruktur simpan/kumpul data (DB, data warehouse, data mart); BA = alat analisis (OLAP, statistik, data mining). 6 Kapabilitas: Production reports, Parameterized reports, Dashboards/scorecards, Ad hoc query, Drill down, Forecasts/scenarios/models."
        },
        {
          "cmd": "Predictive, Big Data, Operational & Location Analytics",
          "desc": "Predictive = prediksi tren (credit scoring); Big Data = data masif (smart cities); Operational intelligence = aliran sensor IoT real-time; Location analytics & GIS = data geografis/peta (tanggap bencana)."
        },
        {
          "cmd": "DSS (Semistructured) & ESS (Unstructured)",
          "desc": "DSS: What-if analysis, Sensitivity analysis, Backward sensitivity (goal-seeking), OLAP/Pivot table. ESS: Balanced Scorecard (4 dimensi: Financial, Business Process, Customer, Learning & Growth + KPI) dan BPM (terjemahkan strategi ke target operasional)."
        },
        {
          "cmd": "GDSS (Kasus: Precision Agriculture, Siemens, Anthem)",
          "desc": "GDSS = sistem interaktif untuk keputusan kelompok tak terstruktur (anonimitas ide, pemeringkatan, virtual collaboration room). Siemens pakai Process Mining; Precision Agriculture pakai IoT & Big Data."
        }
      ],
      "trap": "Jebakan: Jangan tertukar urutan 4 tahap Simon (Intelligence -> Design -> Choice -> Implementation). Balanced Scorecard punya 4 dimensi (Financial, Business Process, Customer, Learning & Growth)."
    },
    {
      "bab": "12",
      "file": "Kuliah 12 · Ch. 13 Building IS",
      "title": "Kuliah 12 — Membangun Sistem Informasi (Laudon Ch. 13)",
      "badge": "SDLC, Testing & Conversion",
      "items": [
        {
          "cmd": "4 Level Perubahan Organisasi (Risiko & Reward: Rendah -> Tinggi)",
          "desc": "1) Automation (ganti tugas manual) -> 2) Rationalization of procedures (rampingkan SOP; TQM & Six Sigma) -> 3) Business Process Redesign / BPR (rancang ulang alur kerja) -> 4) Paradigm Shifts (ubah model bisnis total — risiko & imbalan tertinggi)."
        },
        {
          "cmd": "BPM (5 Langkah)",
          "desc": "1) Identify processes -> 2) Analyze existing (as-is) -> 3) Design new (to-be) -> 4) Implement -> 5) Continuous measurement. Proyek reengineering sering gagal karena change management buruk."
        },
        {
          "cmd": "6 Aktivitas Inti Systems Development",
          "desc": "1) Systems Analysis (feasibility study, information requirements — salah requirement = penyebab utama gagal!), 2) Systems Design (peran end-user krusial), 3) Programming, 4) Testing, 5) Conversion, 6) Production & Maintenance (post-implementation audit)."
        },
        {
          "cmd": "3 Tahap Testing",
          "desc": "Unit testing (uji tiap modul/program terpisah) -> System testing (uji keseluruhan sistem terpadu) -> Acceptance testing (pastikan siap dipakai user di produksi)."
        },
        {
          "cmd": "4 Strategi Conversion (Cutover)",
          "desc": "Parallel (lama & baru jalan bareng — paling aman tapi mahal), Direct cutover (langsung ganti total — paling berisiko), Pilot study (uji di 1 unit terbatas dulu), Phased approach (bertahap per modul/unit)."
        },
        {
          "cmd": "Structured vs Object-Oriented Development",
          "desc": "Structured: process-oriented, MEMISAHKAN data & proses (DFD, ERD, Data Dictionary, Structure Chart). Object-Oriented: unit dasar Object MENGGABUNGKAN data & proses, berbasis Class & Inheritance, iteratif & reusable."
        },
        {
          "cmd": "Waterfall, Prototyping, RFP & Outsourcing",
          "desc": "Waterfall: bertahap kaku, formal, mahal jika error baru ketahuan di akhir. Prototyping: versi awal cepat/murah utk uji UI/kebutuhan tak pasti (lemah di dokumentasi & skala besar). RFP = evaluasi paket software vendor. Outsourcing: Domestic (keahlian) vs Offshore (hemat biaya; awas hidden costs)."
        },
        {
          "cmd": "RAD, JAD, Agile, DevOps, Low/No-Code & Mobile",
          "desc": "RAD (bangun cepat), JAD (kumpul kebutuhan bareng user), Agile (sub-proyek pendek iteratif), DevOps (CI/CD, kolaborasi Dev+Ops, IaC), Low-code/No-code (visual, awas keterbatasan & minim pengawasan), Responsive Web Design (layout adaptif layar)."
        }
      ],
      "trap": "Jebakan: Structured MEMISAHKAN data & proses; Object-Oriented MENGGABUNGKAN data & proses. Konversi paling aman = Parallel; paling berisiko = Direct Cutover."
    },
    {
      "bab": "14A",
      "file": "Kuliah 14A · Ch. 14 & Valacich Ch. 3",
      "title": "Kuliah 14 — Manajemen Proyek Sistem Informasi (Laudon Ch. 14)",
      "badge": "Project Management",
      "items": [
        {
          "cmd": "Runaway Projects & 5 Variabel Proyek",
          "desc": "30–40% proyek TI melebihi jadwal/anggaran atau gagal spesifikasi. 5 Variabel Utama (Laudon): Scope, Time, Cost, Quality, Risk."
        },
        {
          "cmd": "4 Fase Proyek (Valacich) & Dokumen Inisiasi",
          "desc": "1) Initiating -> 2) Planning -> 3) Executing -> 4) Closing Down. Initiating menghasilkan Project Workbook (repositori online dokumen proyek) & Project Charter (dokumen ringkas tujuan, ruang lingkup, stakeholder, jadwal, tanda tangan persetujuan)."
        },
        {
          "cmd": "Gantt Chart, Network Diagram, PERT, Critical Path & COCOMO",
          "desc": "Gantt Chart = batang horizontal tunjukkan durasi/jadwal tugas. Network Diagram / PERT (optimistic, pessimistic, realistic) = ketergantungan & urutan antar tugas. Critical Path = waktu terpendek proyek selesai. Slack time = waktu tunda maksimal tanpa menunda proyek. COCOMO = model estimasi biaya software."
        },
        {
          "cmd": "Hierarki Kontrol & Seleksi Proyek",
          "desc": "4 Level: Corporate Strategic Planning Group -> IS Steering Committee -> Project Management Group -> Project Team. Alat seleksi: IS Plan, Portfolio Analysis (4 kuadran Risk vs Benefit — HINDARI Low Benefit + High Risk!), Scoring Models (bobot banyak kriteria)."
        },
        {
          "cmd": "Nilai Bisnis: Tangible/Intangible, Capital Budgeting & ROPM",
          "desc": "Tangible (terukur uang: hemat tenaga/ruang — TPS) vs Intangible (keputusan lebih baik — DSS/ESS). Capital Budgeting: Payback, ROI, NPV, IRR. ROPM (Real Options Pricing Models): investasi bertahap/pilot untuk proyek berisiko & pendapatan tak pasti."
        },
        {
          "cmd": "3 Dimensi Risiko Proyek",
          "desc": "1) Project size (biaya, waktu, unit terdampak), 2) Project structure (kebutuhan jelas = risiko rendah), 3) Experience with technology (makin asing = risiko tinggi)."
        },
        {
          "cmd": "Change Management, Change Agent & Counterimplementation",
          "desc": "Systems analyst berperan sebagai Change Agent. User-designer communication gap = beda kosakata & prioritas. Counterimplementation = strategi disengaja user menggagalkan sistem (error, sabotase, turnover)."
        },
        {
          "cmd": "Integration Tools, Ergonomics & Sociotechnical Design",
          "desc": "Internal integration tools = atasi kompleksitas teknis (pemimpin berpengalaman, rapat rutin). External integration tools = atasi resistensi user (partisipasi, pelatihan, perbaikan UI). Ergonomics (interaksi manusia-mesin) & Sociotechnical Design (seimbangkan tujuan teknis & sosial)."
        }
      ],
      "trap": "Jebakan: Gantt Chart tunjukkan durasi/jadwal (batang horizontal), sedangkan PERT/Network Diagram tunjukkan KETERGANTUNGAN & urutan antar tugas. Hindari kuadran Low Benefit + High Risk!"
    },
    {
      "bab": "14B",
      "file": "Kuliah 14B · Ch. 15 Global Systems",
      "title": "Kuliah 14 — Manajemen Sistem Global (Laudon Ch. 15)",
      "badge": "Global Strategy & IT",
      "items": [
        {
          "cmd": "5 Dimensi Arsitektur SI Global",
          "desc": "Global environment -> Corporate global strategies -> Organization structure -> Management & business processes -> Technology platform."
        },
        {
          "cmd": "Global Business Drivers (Cultural vs Specific)",
          "desc": "Cultural: teknologi komunikasi/transportasi, budaya & norma global, stabilitas politik, basis pengetahuan global. Specific: pasar global, produksi/operasi global, koordinasi, tenaga kerja, economies of scale."
        },
        {
          "cmd": "Hambatan Global (Particularism & Transborder Data Flow)",
          "desc": "Cultural particularism (nasionalisme, regionalisme, bahasa), ekspektasi sosial, hukum politik & Transborder Data Flow (regulasi privasi lintas negara). Hambatan spesifik: standar EDI/akuntansi berbeda, keandalan jaringan, kecepatan, kurangnya konsultan."
        },
        {
          "cmd": "4 Strategi Global vs 4 Konfigurasi SI (WAJIB HAFAL)",
          "desc": "1) Domestic Exporter -> Centralized (pengembangan & operasi di negara asal); 2) Multinational -> Decentralized (tiap unit asing buat sistem sendiri); 3) Franchiser -> Duplicated (dibuat di pusat, diduplikasi ke luar negeri); 4) Transnational -> Networked (terkoordinasi global lintas semua unit)."
        },
        {
          "cmd": "Core vs Partially Coordinated vs Peripheral Systems",
          "desc": "Core systems = fungsi kritis yang wajib dikoordinasi terpusat (buat seminimal mungkin agar agency cost rendah). Partially coordinated = bagi elemen kunci + variasi lokal. Peripheral = khusus lokal saja."
        },
        {
          "cmd": "Solusi Manajemen & Cooptation",
          "desc": "Hindari piecemeal & grand design -> pakai evolusi inkremental. Atasi resistensi lokal dengan Cooptation (libatkan penentang dalam desain/implementasi tanpa melepas kendali), izinkan tiap negara buat 1 aplikasi transnasional, bangun centers of excellence."
        },
        {
          "cmd": "Tantangan Teknologi & Software Localization",
          "desc": "Standardisasi data & antarmuka, konektivitas (VPN / private networks karena Internet publik tak jamin SLA), dan Software Localization (konversi software ke bahasa & antarmuka lokal). Kasus: Apple iPhone global supply chain, South Korea restricted Internet."
        }
      ],
      "trap": "Jebakan: Hafal mati pasangannya! Domestic Exporter = Centralized | Multinational = Decentralized | Franchiser = Duplicated | Transnational = Networked. Cooptation != Counterimplementation!"
    }
  ],
  "packages": [
    {
      "id": "si-uas-p1",
      "title": "Paket 1: Simulasi Lengkap UAS SI (45 Soal Campur)",
      "subtitle": "Kuliah 8–14 (Ch. 9–15) · 25 PG + 10 Benar/Salah + 10 Isian Singkat · 30 Menit",
      "durationSec": 1800,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Dalam sistem ERP (Enterprise Systems), mengapa data yang dimasukkan pada proses penjualan langsung tersedia bagi divisi akuntansi dan produksi?",
          "options": [
            "Karena setiap divisi mengirim salinan file secara manual setiap hari",
            "Karena semua modul ERP berbagi satu database pusat yang sama (common central database)",
            "Karena ERP hanya berjalan di satu komputer tunggal",
            "Karena ERP menggantikan semua keputusan manajemen"
          ],
          "answer": 1,
          "explain": "Menurut Laudon Ch. 9, Enterprise Systems (ERP) adalah kumpulan modul perangkat lunak terintegrasi yang memakai satu database pusat bersama (common central database). Saat transaksi dicatat di modul penjualan, datanya langsung tersedia secara real-time bagi modul akuntansi, produksi, dan SDM tanpa perlu input ulang.",
          "optionExplain": [
            "Salah: pengiriman salinan file secara manual tiap hari justru mencerminkan sistem fungsional yang terpisah (silo), bukan ERP yang terintegrasi real-time.",
            "Benar: satu common central database membuat seluruh modul ERP berbagi data yang sama secara langsung lintas departemen.",
            "Salah: ERP dijalankan pada arsitektur server/cloud perusahaan yang diakses banyak pengguna sekaligus, bukan hanya satu komputer tunggal.",
            "Salah: ERP mengotomatisasi dan mengintegrasikan proses bisnis, tetapi keputusan manajerial strategis tetap diambil oleh manusia."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Penghilangan perantara (seperti distributor atau agen perjalanan tradisional) dalam saluran distribusi e-commerce disebut ...",
          "options": [
            "Disintermediation",
            "Price discrimination",
            "Information asymmetry",
            "Dynamic pricing"
          ],
          "answer": 0,
          "explain": "Disintermediation (Laudon Ch. 10) adalah penghapusan lapisan perantara seperti distributor, grosir, atau agen tradisional dalam saluran distribusi. Dengan e-commerce, produsen dapat menjual langsung ke konsumen akhir sehingga rantai distribusi lebih pendek dan harga jual bisa lebih rendah.",
          "optionExplain": [
            "Benar: disintermediation secara spesifik berarti menghilangkan organisasi atau lapisan perantara dalam rantai distribusi.",
            "Salah: price discrimination adalah strategi menjual barang yang sama kepada kelompok pembeli berbeda dengan harga berbeda.",
            "Salah: information asymmetry adalah kondisi saat satu pihak dalam transaksi memiliki informasi lebih banyak daripada pihak lain.",
            "Salah: dynamic pricing adalah penyesuaian harga barang secara real-time berdasarkan permintaan pasar atau karakteristik pelanggan."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "14A",
          "points": 2,
          "q": "Pada manajemen proyek sistem informasi (PERT/CPM), jalur rangkaian aktivitas terpanjang yang menentukan durasi minimum penyelesaian proyek disebut ...",
          "options": [
            "Baseline path",
            "Critical path",
            "Scope creep",
            "Milestone chart"
          ],
          "answer": 1,
          "explain": "Dalam PERT/CPM (Laudon Ch. 14 / Valacich Ch. 3), critical path adalah jalur rangkaian aktivitas terpanjang dari awal hingga akhir proyek yang menentukan waktu terpendek penyelesaian proyek. Semua aktivitas di jalur ini memiliki slack time = 0, sehingga keterlambatan sekecil apa pun akan menunda jadwal selesai seluruh proyek.",
          "optionExplain": [
            "Salah: baseline bukan istilah jalur aktivitas terpanjang; baseline project plan adalah rencana acuan awal proyek untuk memantau progres.",
            "Benar: critical path adalah jalur terpanjang pada network diagram yang menentukan durasi minimum proyek dan memiliki slack = 0.",
            "Salah: scope creep adalah meluasnya ruang lingkup proyek secara tidak terkendali di luar rencana awal, bukan jalur penjadwalan.",
            "Salah: milestone chart hanya menampilkan titik-titik pencapaian penting, bukan jalur ketergantungan aktivitas terpanjang."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Karakteristik utama dari sistem Enterprise Resource Planning (ERP) yang membedakannya dari sistem fungsional terpisah adalah ...",
          "options": [
            "Menggunakan database terpisah di setiap departemen agar aman",
            "Kumpulan modul terintegrasi dengan satu common central database sehingga data langsung tersedia lintas proses",
            "Hanya digunakan untuk mengelola hubungan dengan pelanggan eksternal",
            "Dibangun dari nol tanpa proses bisnis bawaan"
          ],
          "answer": 1,
          "explain": "Ciri pembeda utama ERP dibandingkan sistem fungsional tradisional (silo) adalah integrasi lintas fungsi bisnis melalui satu common central database (Laudon Ch. 9). Dengan begitu, informasi dari proses penjualan, produksi, keuangan, dan SDM selalu konsisten dan mutakhir di seluruh organisasi.",
          "optionExplain": [
            "Salah: database terpisah per departemen justru merupakan ciri sistem fungsional terfragmentasi yang menyebabkan duplikasi dan inkonsistensi data.",
            "Benar: ERP menyatukan berbagai modul fungsional di atas satu common central database agar data langsung tersedia lintas proses.",
            "Salah: sistem yang berfokus mengelola hubungan dengan pelanggan eksternal adalah CRM, bukan keseluruhan fungsi ERP.",
            "Salah: software ERP justru dibangun dari ribuan proses bisnis bawaan (predefined best practices), bukan ditulis dari nol."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Fenomena ketika informasi mengenai permintaan produk semakin terdistorsi dan membesar saat berpindah dari pengecer ke distributor hingga ke pemasok bahan baku disebut ...",
          "options": [
            "Just-in-time effect",
            "Safety stock distortion",
            "Bullwhip effect",
            "Pull-based cascade"
          ],
          "answer": 2,
          "explain": "Bullwhip effect (Laudon Ch. 9) terjadi ketika informasi permintaan produk semakin terdistorsi dan membesar saat bergerak ke hulu dari pengecer ke distributor, produsen, hingga pemasok bahan baku. Dampaknya adalah penumpukan inventori berlebih, biaya penyimpanan tinggi, atau justru kehabisan stok.",
          "optionExplain": [
            "Salah: Just-in-Time (JIT) adalah strategi pengiriman komponen tepat saat dibutuhkan produksi untuk menekan stok, bukan distorsi permintaan.",
            "Salah: safety stock adalah stok cadangan yang disimpan sebagai penyangga (buffer) untuk mengantisipasi ketidakpastian, bukan nama fenomena distorsi permintaan.",
            "Benar: bullwhip effect menggambarkan fluktuasi informasi permintaan yang makin membesar di sepanjang rantai pasok.",
            "Salah: pull-based model justru solusi berbasis pesanan aktual untuk meredam bullwhip effect, bukan penyebab distorsinya."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Model rantai pasok di mana pesanan aktual dari pelanggan langsung memicu peristiwa produksi dan pengiriman secara serentak berbasis Web disebut ...",
          "options": [
            "Push-based model (build-to-stock)",
            "Pull-based model (demand-driven)",
            "Sequential supply model",
            "Safety-stock model"
          ],
          "answer": 1,
          "explain": "Pada pull-based model atau demand-driven model (Laudon Ch. 9), pesanan aktual dari pelanggan langsung memicu aktivitas produksi dan pengiriman di seluruh rantai pasok secara serentak (concurrent) melalui Internet. Model ini mengurangi penumpukan stok dibandingkan model berbasis ramalan.",
          "optionExplain": [
            "Salah: push-based model (build-to-stock) menjadwalkan produksi berdasarkan ramalan atau tebakan permintaan, bukan pesanan aktual pelanggan.",
            "Benar: pull-based model (demand-driven) menjadikan pesanan nyata pelanggan sebagai pemicu langsung produksi dan pengiriman.",
            "Salah: sequential supply model adalah alur berurutan tradisional yang umum pada model push, bukan respons serentak berbasis Web.",
            "Salah: safety-stock bukan nama model rantai pasok, melainkan persediaan penyangga untuk menutup kekakuan rantai pasok."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Sebuah maskapai menggunakan data warehouse, OLAP, dan data mining untuk menganalisis pola pembelian penumpang guna menghitung Customer Lifetime Value (CLTV). Sistem yang digunakan termasuk kategori ...",
          "options": [
            "Operational CRM",
            "Analytical CRM",
            "Supply Chain Execution System",
            "Partner Relationship Management (PRM)"
          ],
          "answer": 1,
          "explain": "Laudon Ch. 9 membagi CRM menjadi dua: Operational CRM untuk interaksi langsung dengan pelanggan (customer-facing), dan Analytical CRM yang memakai data warehouse, OLAP, serta data mining untuk menganalisis perilaku pelanggan, segmentasi, dan menghitung Customer Lifetime Value (CLTV).",
          "optionExplain": [
            "Salah: Operational CRM berfokus pada aplikasi customer-facing seperti SFA, call center, dan marketing automation, bukan analitik data warehouse.",
            "Benar: Analytical CRM mengolah data pelanggan di data warehouse dengan OLAP dan data mining untuk menghitung CLTV serta memprediksi churn.",
            "Salah: Supply Chain Execution System mengelola aliran fisik barang di gudang dan pusat distribusi, bukan analisis nilai pelanggan.",
            "Salah: PRM (Partner Relationship Management) mengelola kolaborasi dengan mitra atau distributor, bukan analisis CLTV penumpang."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Dalam pasar digital (digital markets), hilangnya peran perantara seperti distributor atau toko ritel sehingga produsen menjual langsung ke konsumen disebut ...",
          "options": [
            "Price discrimination",
            "Information asymmetry",
            "Disintermediation",
            "Menu cost reduction"
          ],
          "answer": 2,
          "explain": "Disintermediation (Laudon Ch. 10) adalah proses menghilangkan lapisan perantara dalam saluran distribusi sehingga produsen dapat bertransaksi langsung dengan konsumen akhir. Dampaknya, biaya distribusi berkurang dan harga produk bagi konsumen bisa menjadi lebih kompetitif.",
          "optionExplain": [
            "Salah: price discrimination adalah penetapan harga berbeda untuk produk yang sama kepada segmen pembeli yang berbeda.",
            "Salah: information asymmetry adalah ketimpangan informasi antara penjual dan pembeli, yang justru berkurang di pasar digital.",
            "Benar: disintermediation adalah penghilangan peran perantara (distributor atau toko ritel) agar produsen menjual langsung ke konsumen.",
            "Salah: menu cost reduction adalah penurunan biaya penjual saat mengubah harga produk, bukan penghapusan perantara."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Manakah pernyataan yang PALING TEPAT mengenai struktur biaya pada digital goods (mis. e-book, musik streaming, software)?",
          "options": [
            "Biaya distribusi per unit sangat tinggi namun biaya unit pertama rendah",
            "Biaya produksi unit pertama merupakan hampir seluruh biaya produk, sedangkan biaya distribusi unit berikutnya mendekati nol",
            "Biaya pemasaran turun menjadi nol pada produk digital",
            "Harga produk digital selalu seragam dan tidak dapat bervariasi"
          ],
          "answer": 1,
          "explain": "Menurut Laudon Ch. 10, digital goods (seperti e-book, musik digital, film streaming, dan perangkat lunak) memiliki struktur biaya khas: hampir seluruh biaya habis untuk memproduksi unit pertama, sementara biaya menggandakan dan mendistribusikan unit berikutnya lewat Internet mendekati nol, dan biaya pemasaran tetap sama seperti produk fisik.",
          "optionExplain": [
            "Salah: pernyataan ini terbalik; pada digital goods biaya produksi unit pertama justru sangat tinggi, sedangkan biaya distribusi per unit tambahan hampir nol.",
            "Benar: biaya produksi unit pertama mendominasi total biaya, sedangkan biaya marjinal distribusi digital unit berikutnya mendekati nol.",
            "Salah: biaya pemasaran untuk mempromosikan produk digital tetap signifikan dan tidak turun menjadi nol.",
            "Salah: harga produk digital justru sangat bervariasi dan fleksibel (misalnya model langganan, freemium, atau dynamic pricing)."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Model bisnis e-commerce seperti eBay atau Uber yang menyediakan lingkungan digital untuk mempertemukan pembeli dan penjual disebut ...",
          "options": [
            "E-tailer",
            "Content provider",
            "Market creator",
            "Portal"
          ],
          "answer": 2,
          "explain": "Dalam 7 model bisnis e-commerce (Laudon Ch. 10), Market Creator membangun lingkungan digital tempat pembeli dan penjual dapat bertemu, menampilkan produk, mencari penawaran, dan menetapkan harga. Contoh klasiknya adalah eBay, Priceline, dan Uber.",
          "optionExplain": [
            "Salah: E-tailer adalah toko ritel online yang menjual produk langsung kepada konsumen (seperti Amazon retail atau Walmart.com), bukan sekadar mempertemukan penjual dan pembeli.",
            "Salah: Content provider menghasilkan pendapatan dengan menyediakan konten digital seperti berita, musik, atau video (misalnya WSJ atau Spotify).",
            "Benar: Market creator menyediakan platform digital yang mempertemukan pembeli dan penjual untuk bertransaksi, seperti eBay dan Uber.",
            "Salah: Portal menyediakan titik masuk awal ke Web berisi pencarian, berita, dan layanan terintegrasi (seperti Yahoo atau MSN)."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Dalam B2B e-commerce, pasar digital pihak ketiga yang dimiliki secara independen dan khusus digunakan untuk pembelian mendadak/cepat (spot purchasing) disebut ...",
          "options": [
            "Private industrial network",
            "Exchanges",
            "Electronic Data Interchange (EDI)",
            "Social shopping site"
          ],
          "answer": 1,
          "explain": "Dalam B2B e-commerce (Laudon Ch. 10), Exchanges adalah Net marketplace milik pihak ketiga independen yang menghubungkan ribuan pemasok dan pembeli secara khusus untuk spot purchasing (pembelian cepat atau mendadak sesuai harga pasar saat itu).",
          "optionExplain": [
            "Salah: Private industrial network dimiliki oleh satu perusahaan besar untuk berkoordinasi jangka panjang dengan pemasok tetapnya, bukan pihak ketiga independen.",
            "Benar: Exchanges adalah pasar digital pihak ketiga independen yang memfasilitasi pembelian spot (spot purchasing) antar banyak pembeli dan penjual.",
            "Salah: EDI adalah standar pertukaran dokumen transaksi komputer-ke-komputer (seperti PO dan invoice), bukan marketplace pihak ketiga.",
            "Salah: Social shopping site adalah fitur social e-commerce di ranah konsumen (B2C), bukan platform B2B untuk spot purchasing."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Layanan m-commerce berbasis GPS yang memberi tahu pengguna mengenai promosi atau toko yang berada di dekat lokasinya saat ini adalah ...",
          "options": [
            "Geosocial services",
            "Geo-advertising",
            "Geo-information services",
            "Behavioral targeting"
          ],
          "answer": 1,
          "explain": "Laudon Ch. 10 membagi layanan berbasis lokasi (location-based services) pada m-commerce menjadi tiga: Geo-advertising (notifikasi toko atau promo terdekat), Geosocial (mengetahui lokasi teman), dan Geo-information (info objek atau properti di sekitar lokasi yang dilewati).",
          "optionExplain": [
            "Salah: Geosocial services memberi tahu pengguna di mana lokasi teman-temannya berada, bukan promo toko terdekat.",
            "Benar: Geo-advertising mengirimkan iklan, diskon, atau pemberitahuan toko dan restoran yang dekat dengan lokasi GPS pengguna.",
            "Salah: Geo-information services memberikan informasi tentang tempat yang dilewati, misalnya harga rumah yang sedang dijual atau info wisata.",
            "Salah: Behavioral targeting melacak riwayat penelusuran dan klik pengguna di berbagai situs web untuk menayangkan iklan, bukan khusus berbasis GPS."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Pengetahuan yang berada di dalam pikiran karyawan berupa intuisi, pengalaman, dan keahlian yang belum terdokumentasi disebut ...",
          "options": [
            "Explicit knowledge",
            "Structured knowledge",
            "Tacit knowledge",
            "Enterprise taxonomy"
          ],
          "answer": 2,
          "explain": "Laudon Ch. 11 membedakan dua bentuk pengetahuan: tacit knowledge adalah pengetahuan yang tersimpan di dalam pikiran karyawan berupa pengalaman, intuisi, dan keahlian yang belum terdokumentasi; sedangkan explicit knowledge adalah pengetahuan yang sudah terdokumentasi secara formal seperti laporan, SOP, atau manual.",
          "optionExplain": [
            "Salah: Explicit knowledge adalah pengetahuan yang sudah tertulis dan terdokumentasi rapi dalam manual, dokumen, atau database.",
            "Salah: Structured knowledge merujuk pada pengetahuan terstruktur dalam dokumen formal atau laporan, bukan intuisi tak terdokumentasi di pikiran.",
            "Benar: Tacit knowledge adalah pengetahuan informal yang berada di pikiran karyawan dan belum terdokumentasi.",
            "Salah: Enterprise taxonomy adalah skema klasifikasi untuk mengorganisasi dokumen dalam ECM, bukan jenis pengetahuan di pikiran manusia."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Sebuah sistem pakar (Expert System) mulai bekerja dari sebuah hipotesis diagnosis, lalu menelusuri aturan IF-THEN ke belakang untuk mengecek apakah fakta mendukung hipotesis tersebut. Strategi inference engine ini disebut ...",
          "options": [
            "Forward chaining",
            "Backward chaining",
            "Unsupervised learning",
            "Agent-based modeling"
          ],
          "answer": 1,
          "explain": "Inference engine pada Expert System (Laudon Ch. 11) memiliki dua strategi penelusuran aturan IF-THEN di knowledge base: Backward chaining dimulai dari sebuah hipotesis lalu mundur mencari fakta pendukungnya, sedangkan Forward chaining dimulai dari data/fakta yang dimasukkan pengguna lalu maju menuju kesimpulan.",
          "optionExplain": [
            "Salah: Forward chaining bekerja dari fakta atau data awal yang dimasukkan pengguna lalu menyusuri aturan hingga mencapai kesimpulan.",
            "Benar: Backward chaining memulai dari sebuah hipotesis (misalnya dugaan diagnosis), lalu menelusuri aturan ke belakang untuk memverifikasi fakta pendukungnya.",
            "Salah: Unsupervised learning adalah metode Machine Learning untuk menemukan pola pada data tanpa label, bukan mekanisme Expert System.",
            "Salah: Agent-based modeling adalah simulasi perilaku sistem kompleks memakai banyak intelligent agents, bukan strategi penelusuran aturan IF-THEN."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Teknik AI yang terinspirasi dari proses evolusi biologis (inheritance, mutation, selection) untuk mencari solusi optimal dari ribuan variabel seperti penjadwalan atau desain mesin jet adalah ...",
          "options": [
            "Neural networks",
            "Natural language processing",
            "Genetic algorithms",
            "Expert systems"
          ],
          "answer": 2,
          "explain": "Genetic algorithms (Laudon Ch. 11) adalah teknik AI yang meniru mekanisme evolusi biologis (inheritance, mutation, dan selection) untuk mengevaluasi ribuan kandidat solusi secara cepat dan menemukan solusi optimal pada masalah dengan banyak variabel, seperti penjadwalan, optimasi biaya, atau desain mesin jet.",
          "optionExplain": [
            "Salah: Neural networks meniru jaringan saraf untuk mengenali pola kompleks dalam data besar melalui pelatihan berulang, bukan evolusi mutasi dan seleksi.",
            "Salah: Natural language processing (NLP) berfokus pada pemahaman dan pemrosesan bahasa manusia, bukan optimasi evolusioner.",
            "Benar: Genetic algorithms memakai prinsip inheritance, mutation, dan selection untuk mencari solusi optimal dari ribuan kombinasi variabel.",
            "Salah: Expert systems mengandalkan aturan IF-THEN tetap yang disusun pakar manusia, bukan evolusi kandidat solusi."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Sistem seperti CAD (Computer-Aided Design), 3D printing, dan Virtual Reality yang membantu insinyur dan ilmuwan menciptakan pengetahuan baru termasuk kategori ...",
          "options": [
            "Enterprise Content Management (ECM)",
            "Knowledge Work Systems (KWS)",
            "Learning Management Systems (LMS)",
            "Transaction Processing Systems (TPS)"
          ],
          "answer": 1,
          "explain": "Laudon Ch. 11 mengelompokkan Knowledge Management Systems menjadi tiga tipe: Enterprise-Wide KMS (seperti ECM dan LMS), Knowledge Work Systems (KWS), dan Intelligent Techniques (AI). KWS seperti CAD, 3D printing, dan VR dirancang khusus bagi knowledge workers (insinyur, arsitek, ilmuwan) untuk menciptakan pengetahuan dan desain baru.",
          "optionExplain": [
            "Salah: ECM (Enterprise Content Management) berfungsi menyimpan, mengklasifikasi, dan mengelola dokumen organisasi, bukan alat desain rekayasa.",
            "Benar: KWS (Knowledge Work Systems) menyediakan workstation dan aplikasi khusus seperti CAD, 3D printing, dan VR untuk penciptaan pengetahuan baru.",
            "Salah: LMS (Learning Management Systems) mengelola pelatihan dan pembelajaran karyawan, bukan perancangan produk teknik.",
            "Salah: TPS (Transaction Processing Systems) mencatat transaksi operasional rutin harian seperti penjualan atau penggajian, bukan pekerjaan desain."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Urutan 4 tahap proses pengambilan keputusan menurut Herbert Simon yang benar adalah ...",
          "options": [
            "Design -> Intelligence -> Choice -> Implementation",
            "Intelligence -> Choice -> Design -> Implementation",
            "Intelligence -> Design -> Choice -> Implementation",
            "Choice -> Intelligence -> Design -> Implementation"
          ],
          "answer": 2,
          "explain": "Herbert Simon (Laudon Ch. 12) merumuskan 4 tahap proses pengambilan keputusan secara berurutan: (1) Intelligence untuk menemukan dan memahami masalah, (2) Design untuk merancang berbagai alternatif solusi, (3) Choice untuk memilih alternatif terbaik, dan (4) Implementation untuk melaksanakan solusi serta memantau hasilnya.",
          "optionExplain": [
            "Salah: Design tidak bisa dilakukan sebelum Intelligence karena alternatif solusi baru dapat dirancang setelah masalah diidentifikasi.",
            "Salah: Choice tidak bisa mendahului Design karena kita harus memiliki alternatif solusi terlebih dahulu sebelum memilihnya.",
            "Benar: urutan baku menurut Herbert Simon adalah Intelligence -> Design -> Choice -> Implementation.",
            "Salah: Choice adalah tahap ketiga setelah masalah dipahami (Intelligence) dan alternatif dirancang (Design), bukan tahap pertama."
          ]
        },
        {
          "id": 18,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Dalam 10 peran manajerial Mintzberg, peran Nerve Center (Monitor), Disseminator, dan Spokesperson termasuk dalam kelompok ...",
          "options": [
            "Interpersonal roles",
            "Informational roles",
            "Decisional roles",
            "Classical roles"
          ],
          "answer": 1,
          "explain": "Henry Mintzberg (Laudon Ch. 12) membagi 10 peran manajerial ke dalam 3 kelompok: Interpersonal (Figurehead, Leader, Liaison), Informational (Nerve center/Monitor, Disseminator, Spokesperson), dan Decisional (Entrepreneur, Disturbance handler, Resource allocator, Negotiator).",
          "optionExplain": [
            "Salah: Interpersonal roles terdiri atas Figurehead, Leader, dan Liaison yang berkaitan dengan hubungan antarmanusia.",
            "Benar: Informational roles mencakup Nerve center (memantau informasi), Disseminator (menyebarkan info internal), dan Spokesperson (juru bicara eksternal).",
            "Salah: Decisional roles terdiri atas Entrepreneur, Disturbance handler, Resource allocator, dan Negotiator.",
            "Salah: Classical roles bukan kategori Mintzberg; model klasik manajemen berbicara tentang 5 fungsi (planning, organizing, coordinating, deciding, controlling)."
          ]
        },
        {
          "id": 19,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Metode pada Executive Support Systems (ESS) yang mengukur kinerja organisasi melalui 4 dimensi (Financial, Business Process, Customer, serta Learning and Growth) menggunakan KPI adalah ...",
          "options": [
            "Sensitivity analysis",
            "Balanced scorecard",
            "Process mining",
            "Backward sensitivity"
          ],
          "answer": 1,
          "explain": "Balanced Scorecard pada Executive Support Systems (Laudon Ch. 12) melengkapi ukuran keuangan tradisional dengan tiga dimensi lain, sehingga total ada 4 dimensi: Financial, Business Process, Customer, serta Learning and Growth. Masing-masing dimensi diukur memakai Key Performance Indicators (KPI).",
          "optionExplain": [
            "Salah: Sensitivity analysis adalah teknik DSS untuk melihat dampak perubahan satu variabel input terhadap output, bukan kerangka 4 dimensi kinerja.",
            "Benar: Balanced Scorecard menilai kinerja perusahaan dari 4 dimensi (Financial, Business Process, Customer, Learning & Growth) menggunakan KPI.",
            "Salah: Process mining menganalisis log aktivitas sistem untuk memetakan dan memperbaiki proses bisnis aktual, bukan kerangka KPI 4 dimensi.",
            "Salah: Backward sensitivity (goal-seeking) mencari nilai input untuk mencapai target output tertentu pada DSS."
          ]
        },
        {
          "id": 20,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Tingkat perubahan organisasi berbasis TI yang memiliki tingkat RISIKO dan IMBALAN (reward) PALING TINGGI karena mengubah sifat dasar dan model bisnis perusahaan adalah ...",
          "options": [
            "Automation",
            "Rationalization of procedures",
            "Business process redesign",
            "Paradigm shifts"
          ],
          "answer": 3,
          "explain": "Laudon Ch. 12/13 memetakan 4 tingkat perubahan organisasi berbasis TI dari risiko dan imbalan terendah ke tertinggi: Automation -> Rationalization of procedures -> Business Process Redesign (BPR) -> Paradigm Shifts. Paradigm shifts mengubah sifat dasar bisnis dan model bisnis perusahaan secara menyeluruh sehingga risiko kegagalan dan potensi imbalannya paling tinggi.",
          "optionExplain": [
            "Salah: Automation hanya mengotomatisasi tugas manual yang sudah ada, sehingga risiko dan imbalannya paling rendah.",
            "Salah: Rationalization of procedures sekadar merampingkan SOP dan menghilangkan bottleneck (seperti TQM/Six Sigma), risikonya di tingkat kedua.",
            "Salah: Business process redesign merancang ulang alur kerja secara radikal, tetapi belum sampai mengubah sifat dasar bisnis seperti paradigm shifts.",
            "Benar: Paradigm shifts menata ulang model bisnis dan definisi bisnis perusahaan secara total sehingga memiliki risiko sekaligus imbalan tertinggi."
          ]
        },
        {
          "id": 21,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Strategi konversi (cutover) sistem di mana sistem lama dan sistem baru dijalankan secara bersamaan sampai sistem baru terbukti bekerja dengan benar disebut ...",
          "options": [
            "Direct cutover",
            "Parallel strategy",
            "Pilot study",
            "Phased approach"
          ],
          "answer": 1,
          "explain": "Dalam 4 strategi konversi sistem (Laudon Ch. 13), Parallel strategy menjalankan sistem lama dan sistem baru secara bersamaan sampai semua pihak yakin sistem baru berjalan tanpa masalah. Ini merupakan strategi paling aman karena ada cadangan langsung, tetapi paling mahal akibat beban operasional ganda.",
          "optionExplain": [
            "Salah: Direct cutover langsung mematikan sistem lama dan menggantinya total dengan sistem baru pada tanggal tertentu; ini justru paling berisiko.",
            "Benar: Parallel strategy mengoperasikan sistem lama dan baru secara paralel hingga sistem baru terbukti stabil dan akurat.",
            "Salah: Pilot study hanya menerapkan sistem baru di satu unit atau cabang terbatas terlebih dahulu, bukan menjalankan keduanya bersamaan di seluruh organisasi.",
            "Salah: Phased approach menerapkan sistem baru secara bertahap per modul atau per unit organisasi dari waktu ke waktu."
          ]
        },
        {
          "id": 22,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Perbedaan mendasar antara Object-Oriented Development (OOD) dengan Structured Methodologies adalah ...",
          "options": [
            "OOD memisahkan data dan proses, sedangkan Structured menggabungkannya",
            "OOD menggabungkan data dan proses ke dalam satu Object, sedangkan Structured memisahkan data dari proses",
            "Structured menggunakan konsep Class dan Inheritance, sedangkan OOD menggunakan DFD",
            "OOD tidak mendukung penggunaan ulang kode (reusability)"
          ],
          "answer": 1,
          "explain": "Laudon Ch. 13 menjelaskan perbedaan inti metodologi pengembangan: Structured Methodologies bersifat process-oriented dan memisahkan data dari proses (memakai DFD, ERD, Structure Chart), sedangkan Object-Oriented Development (OOD) memakai Object sebagai unit dasar yang menggabungkan data sekaligus proses, serta mendukung Class, Inheritance, dan reusability.",
          "optionExplain": [
            "Salah: pernyataan ini terbalik; justru OOD yang menggabungkan data dan proses, sedangkan Structured yang memisahkannya.",
            "Benar: OOD menyatukan data dan proses di dalam satu Object, sedangkan Structured memodelkan data dan proses secara terpisah.",
            "Salah: pernyataan ini juga terbalik; Class dan Inheritance adalah konsep OOD, sedangkan DFD adalah alat utama Structured Methodologies.",
            "Salah: salah satu keunggulan utama OOD justru tingginya reusability kode melalui konsep Class dan Inheritance."
          ]
        },
        {
          "id": 23,
          "type": "pg",
          "bab": "14A",
          "points": 2,
          "q": "Dalam Portfolio Analysis untuk menyeleksi proyek SI, kategori proyek yang HARUS DIHINDARI TOTAL adalah ...",
          "options": [
            "High benefit, high risk",
            "High benefit, low risk",
            "Low benefit, low risk",
            "Low benefit, high risk"
          ],
          "answer": 3,
          "explain": "Portfolio Analysis (Laudon Ch. 14) memetakan kandidat proyek SI ke dalam 4 kuadran berdasarkan tingkat risiko (Risk) dan potensi manfaat (Benefit). Proyek di kuadran Low Benefit + High Risk tidak memberikan nilai sepadan dengan bahayanya sehingga harus dihindari sepenuhnya.",
          "optionExplain": [
            "Salah: High benefit, high risk tidak langsung ditolak; proyek ini tetap bisa dikaji secara hati-hati dengan manajemen risiko ketat karena imbalannya besar.",
            "Salah: High benefit, low risk justru merupakan kuadran terbaik yang harus diidentifikasi dan diprioritaskan untuk segera dikembangkan.",
            "Salah: Low benefit, low risk tergolong proyek rutin yang masih boleh dikerjakan bila sumber daya tersedia, tidak harus dihindari total.",
            "Benar: Low benefit, high risk memberikan manfaat kecil dengan bahaya kegagalan besar sehingga wajib dihindari."
          ]
        },
        {
          "id": 24,
          "type": "pg",
          "bab": "14A",
          "points": 2,
          "q": "Alat manajemen proyek yang secara grafis menggambarkan ketergantungan (dependencies) dan urutan antar tugas untuk menentukan jalur kritis (critical path) adalah ...",
          "options": [
            "Gantt chart",
            "Network diagram / PERT chart",
            "Scoring model",
            "Project charter"
          ],
          "answer": 1,
          "explain": "PERT chart atau Network diagram (Laudon Ch. 14 / Valacich Ch. 3) secara grafis memetakan urutan, keterkaitan, dan ketergantungan (dependencies) antar tugas proyek sehingga manajer proyek dapat menghitung critical path dan slack time.",
          "optionExplain": [
            "Salah: Gantt chart menampilkan jadwal, tanggal mulai/selesai, dan durasi tiap tugas sebagai batang horizontal, tetapi tidak sejelas network diagram dalam menunjukkan ketergantungan kompleks dan critical path.",
            "Benar: Network diagram / PERT chart secara eksplisit memodelkan urutan dan ketergantungan antar aktivitas untuk menentukan critical path.",
            "Salah: Scoring model digunakan pada tahap seleksi proyek untuk memberi bobot pada beberapa kriteria evaluasi, bukan penjadwalan ketergantungan tugas.",
            "Salah: Project charter adalah dokumen ringkas persetujuan inisiasi proyek, bukan diagram jaringan penjadwalan."
          ]
        },
        {
          "id": 25,
          "type": "pg",
          "bab": "14B",
          "points": 2,
          "q": "Perusahaan global dengan strategi FRANCHISER (produk/konsep dibuat di negara asal lalu direplikasi ke luar negeri) secara dominan menggunakan konfigurasi sistem informasi bertipe ...",
          "options": [
            "Centralized",
            "Decentralized",
            "Duplicated",
            "Networked"
          ],
          "answer": 2,
          "explain": "Laudon Ch. 15 memasangkan 4 strategi bisnis global dengan konfigurasi sistem informasi dominannya: Domestic Exporter -> Centralized, Multinational -> Decentralized, Franchiser -> Duplicated, dan Transnational -> Networked. Pada Franchiser, sistem dikembangkan di kantor pusat lalu diduplikasi untuk dijalankan unit-unit di luar negeri.",
          "optionExplain": [
            "Salah: Centralized adalah konfigurasi dominan untuk strategi Domestic Exporter, di mana seluruh pengembangan dan operasi berpusat di negara asal.",
            "Salah: Decentralized adalah konfigurasi dominan untuk strategi Multinational, di mana tiap cabang asing merancang sistemnya sendiri.",
            "Benar: Franchiser memakai konfigurasi Duplicated — sistem dibuat di kantor pusat lalu direplikasi ke unit-unit waralaba di berbagai negara.",
            "Salah: Networked adalah konfigurasi dominan untuk strategi Transnational yang mengoordinasikan pengembangan dan operasi secara global lintas unit."
          ]
        },
        {
          "id": 26,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Tacit knowledge adalah pengetahuan yang sudah terdokumentasi rapi dalam manual, buku panduan, atau database formal.",
          "answer": false,
          "explain": "Pernyataan ini salah. Menurut Laudon Ch. 11, pengetahuan yang sudah terdokumentasi rapi dalam manual, SOP, atau database formal adalah Explicit knowledge. Sebaliknya, Tacit knowledge adalah pengetahuan informal yang berada di pikiran karyawan berupa pengalaman, intuisi, dan keahlian yang belum terdokumentasi.",
          "optionExplain": {
            "true": "Keliru: definisi pada soal menggambarkan pengetahuan yang sudah terdokumentasi formal, yang sebenarnya merupakan definisi explicit knowledge, bukan tacit knowledge.",
            "false": "Tepat: tacit knowledge bersifat informal dan tersimpan di pikiran/pengalaman manusia, sedangkan pengetahuan terdokumentasi di manual atau database adalah explicit knowledge."
          }
        },
        {
          "id": 27,
          "type": "bs",
          "bab": "8",
          "points": 2,
          "q": "Churn rate adalah metrik CRM yang mengukur persentase pelanggan baru yang berhasil diakuisisi dalam satu kuartal.",
          "answer": false,
          "explain": "Pernyataan ini salah. Dalam CRM (Laudon Ch. 9), Churn rate mengukur jumlah atau persentase pelanggan yang BERHENTI menggunakan atau membeli produk/jasa perusahaan dalam periode tertentu, bukan pelanggan baru yang diakuisisi. Churn rate tinggi menjadi tanda peringatan kegagalan retensi.",
          "optionExplain": {
            "true": "Keliru: persentase pelanggan baru yang diakuisisi adalah customer acquisition rate, bukan churn rate.",
            "false": "Tepat: churn rate justru mengukur persentase pelanggan yang pergi atau berhenti membeli dari perusahaan."
          }
        },
        {
          "id": 28,
          "type": "bs",
          "bab": "9",
          "points": 2,
          "q": "Pasar digital (digital markets) cenderung meningkatkan information asymmetry karena penjual lebih mudah menyembunyikan harga.",
          "answer": false,
          "explain": "Pernyataan ini salah. Menurut Laudon Ch. 10, pasar digital (digital markets) justru MENGURANGI information asymmetry karena konsumen dapat dengan mudah membandingkan harga, spesifikasi, dan ulasan berbagai penjual secara transparan lewat Internet.",
          "optionExplain": {
            "true": "Keliru: pasar digital tidak menyembunyikan harga; justru transparansi harga dan biaya meningkat tajam dibanding pasar tradisional.",
            "false": "Tepat: digital markets menekan information asymmetry sehingga pembeli dan penjual memiliki akses informasi yang jauh lebih setara."
          }
        },
        {
          "id": 29,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Sekitar 80% konten bisnis di dalam sebuah organisasi berbentuk semiterstruktur atau tidak terstruktur (mis. email, memo, video).",
          "answer": true,
          "explain": "Pernyataan ini benar. Laudon Ch. 11 mencatat bahwa sekitar 80% konten bisnis di dalam perusahaan berbentuk semiterstruktur atau tidak terstruktur — seperti email, memo, presentasi, laporan teks, audio, dan video — sehingga perusahaan membutuhkan Enterprise Content Management (ECM).",
          "optionExplain": {
            "true": "Tepat: mayoritas (sekitar 80%) informasi bisnis memang tidak berada dalam tabel database terstruktur, melainkan dalam format semiterstruktur/tidak terstruktur.",
            "false": "Keliru: data terstruktur di database relasional hanya mencakup sebagian kecil (~20%) dari total konten bisnis perusahaan."
          }
        },
        {
          "id": 30,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Business Intelligence (BI) mengacu pada alat dan teknik analisis seperti OLAP dan data mining, sedangkan Business Analytics (BA) mengacu pada infrastruktur penyimpanan seperti data warehouse.",
          "answer": false,
          "explain": "Pernyataan ini salah karena definisinya tertukar. Menurut Laudon Ch. 12, Business Intelligence (BI) adalah infrastruktur untuk mengumpulkan, menyimpan, dan mengintegrasikan data (database, data warehouse, data mart), sedangkan Business Analytics (BA) adalah alat dan teknik untuk menganalisis data tersebut (OLAP, statistik, data mining).",
          "optionExplain": {
            "true": "Keliru: soal menukar definisi BI dan BA; BI bukan sekadar alat analitik, dan BA bukan infrastruktur penyimpanan data.",
            "false": "Tepat: BI merujuk pada infrastruktur pengumpulan dan penyimpanan data, sedangkan BA merujuk pada alat dan teknik analisis datanya."
          }
        },
        {
          "id": 31,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Manajer senior (senior managers) paling banyak menghadapi keputusan bertipe unstructured yang membutuhkan penilaian dan wawasan.",
          "answer": true,
          "explain": "Pernyataan ini benar. Laudon Ch. 12 memetakan tipe keputusan ke level manajemen: Senior managers menghadapi keputusan unstructured (butuh judgment dan insight), Middle managers menghadapi keputusan semistructured, dan Operational managers/staf menangani keputusan structured yang rutin.",
          "optionExplain": {
            "true": "Tepat: masalah strategis jangka panjang di level senior tidak memiliki prosedur baku sehingga bersifat unstructured dan memerlukan penilaian serta wawasan.",
            "false": "Keliru: keputusan rutin/terstruktur ditangani manajer operasional, sedangkan manajer senior memang paling dominan menghadapi keputusan unstructured."
          }
        },
        {
          "id": 32,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Kesalahan pada tahap analisis kebutuhan informasi (faulty requirements analysis) merupakan penyebab utama kegagalan sistem dan membengkaknya biaya pengembangan.",
          "answer": true,
          "explain": "Pernyataan ini benar. Dalam Laudon Ch. 13, kesalahan pada tahap Systems Analysis — khususnya faulty requirements analysis (salah mendefinisikan kebutuhan informasi) — adalah penyebab nomor satu kegagalan proyek sistem dan pembengkakan biaya, karena makin telat kesalahan ditemukan makin mahal perbaikannya.",
          "optionExplain": {
            "true": "Tepat: jika kebutuhan informasi sejak awal salah dirumuskan, seluruh desain dan pemrograman berikutnya akan meleset dari kebutuhan bisnis.",
            "false": "Keliru: kegagalan sistem lebih sering berakar dari kesalahan analisis kebutuhan daripada sekadar bug teknis pemrograman."
          }
        },
        {
          "id": 33,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Prototyping sangat ideal digunakan untuk membangun sistem berskala sangat besar dengan jutaan data tanpa perlu pengujian dan dokumentasi lanjutan.",
          "answer": false,
          "explain": "Pernyataan ini salah. Menurut Laudon Ch. 13, Prototyping cocok untuk sistem kecil/menengah atau antarmuka yang kebutuhannya belum jelas, tetapi memiliki kelemahan besar: sering melewatkan pengujian dan dokumentasi yang memadai serta kurang mampu menangani volume data atau jumlah pengguna berskala sangat besar.",
          "optionExplain": {
            "true": "Keliru: prototyping bukan metode ideal untuk sistem raksasa dengan jutaan data tanpa pengujian dan dokumentasi formal.",
            "false": "Tepat: mengabaikan pengujian dan dokumentasi pada prototyping justru kelemahan utamanya, apalagi untuk sistem berskala sangat besar."
          }
        },
        {
          "id": 34,
          "type": "bs",
          "bab": "14A",
          "points": 2,
          "q": "Counterimplementation adalah strategi yang disengaja oleh pengguna untuk menghambat atau menggagalkan implementasi sistem informasi baru.",
          "answer": true,
          "explain": "Pernyataan ini benar. Dalam Laudon Ch. 14, Counterimplementation adalah strategi yang disengaja oleh pengguna atau kelompok tertentu untuk menggagalkan implementasi sistem informasi baru, misalnya dengan memicu tingkat error tinggi, sabotase, gangguan kerja, atau meningkatkan turnover karyawan.",
          "optionExplain": {
            "true": "Tepat: counterimplementation memang merupakan bentuk resistensi aktif dan disengaja untuk menghambat atau menggagalkan sistem baru.",
            "false": "Keliru: istilah ini bukan tentang upaya mendukung implementasi, melainkan perlawanan terencana dari pihak yang merasa dirugikan sistem baru."
          }
        },
        {
          "id": 35,
          "type": "bs",
          "bab": "14B",
          "points": 2,
          "q": "Untuk mengurangi agency cost dan biaya koordinasi di perusahaan global, strategi terbaik adalah membagikan sebanyak mungkin aplikasi lokal agar semua sistem menjadi sistem global terpusat.",
          "answer": false,
          "explain": "Pernyataan ini salah. Menurut Laudon Ch. 15, memaksakan semua aplikasi lokal menjadi sistem global justru menaikkan agency cost, biaya koordinasi, dan resistensi lokal. Strategi terbaik adalah hanya menstandardisasi sedikit Core Systems yang benar-benar vital secara global, sementara sistem periferal dibiarkan dikelola lokal.",
          "optionExplain": {
            "true": "Keliru: menyeragamkan seluruh aplikasi lokal menjadi sistem global terpusat justru memperbesar biaya koordinasi dan memicu penolakan unit lokal.",
            "false": "Tepat: perusahaan global seharusnya menjaga jumlah core systems tetap minimal agar biaya koordinasi terkendali, dan membiarkan sistem periferal tetap lokal."
          }
        },
        {
          "id": 36,
          "type": "isian",
          "bab": "14B",
          "points": 3,
          "q": "Sebutkan istilah untuk strategi sistem global di mana sistem inti dikembangkan di kantor pusat dan unit lokal di luar negeri menjalankan duplikatnya (contoh: McDonald’s / waralaba)!",
          "accepted": [
            "franchiser",
            "franchisers",
            "domestic exporter",
            "franchising"
          ],
          "displayAnswer": "Franchiser",
          "explain": "Strategi bisnis global Franchiser (Laudon Ch. 15) merancang produk, proses, dan sistem inti di negara asal lalu mereplikasinya ke unit-unit luar negeri dengan konfigurasi SI Duplicated. Contoh klasiknya adalah jaringan waralaba makanan cepat saji seperti McDonald's.",
          "wrongTraps": [
            "Menjawab \"Duplicated\": Duplicated adalah nama konfigurasi sistem informasinya, bukan nama strategi bisnis globalnya (strateginya adalah Franchiser).",
            "Menjawab \"Multinational\": pada strategi Multinational tiap unit asing justru merancang sistemnya sendiri (Decentralized), bukan menduplikasi sistem dari kantor pusat."
          ]
        },
        {
          "id": 37,
          "type": "isian",
          "bab": "8",
          "points": 3,
          "q": "Stok cadangan (buffer) yang disimpan perusahaan untuk menutupi kurangnya fleksibilitas dalam rantai pasok disebut ... (2 kata bahasa Inggris)",
          "accepted": [
            "safety stock"
          ],
          "displayAnswer": "Safety stock",
          "explain": "Safety stock (Laudon Ch. 9) adalah persediaan cadangan (buffer) yang sengaja disimpan perusahaan untuk menutup ketidakpastian permintaan atau kurangnya fleksibilitas dalam rantai pasok. Sistem SCM modern membantu menekan kebutuhan safety stock yang mahal.",
          "wrongTraps": [
            "Menjawab \"Just-in-time (JIT)\": JIT adalah strategi menekan stok hingga minimal agar komponen tiba tepat saat produksi, kebalikan dari menyimpan stok cadangan.",
            "Menjawab \"Bullwhip effect\": Bullwhip effect adalah fenomena distorsi informasi permintaan yang sering memicu perusahaan menimbun safety stock terlalu besar, bukan nama stok cadangannya."
          ]
        },
        {
          "id": 38,
          "type": "isian",
          "bab": "9",
          "points": 3,
          "q": "Pertukaran dokumen transaksi standar (seperti invoice dan purchase order) secara langsung komputer-ke-komputer antarperusahaan B2B disebut ... (singkatan 3 huruf)",
          "accepted": [
            "EDI",
            "Electronic Data Interchange"
          ],
          "displayAnswer": "EDI (Electronic Data Interchange)",
          "explain": "EDI atau Electronic Data Interchange (Laudon Ch. 10) adalah pertukaran komputer-ke-komputer antar dua organisasi untuk dokumen transaksi standar seperti purchase order, faktur (invoice), dan daftar pengiriman barang menggunakan format standar industri.",
          "wrongTraps": [
            "Menjawab \"ERP\": ERP adalah sistem terintegrasi internal perusahaan, bukan standar pertukaran dokumen antarperusahaan B2B.",
            "Menjawab \"SCM\": SCM adalah sistem pengelolaan keseluruhan rantai pasok, bukan singkatan 3 huruf khusus pertukaran dokumen transaksi standar komputer-ke-komputer."
          ]
        },
        {
          "id": 39,
          "type": "isian",
          "bab": "10",
          "points": 3,
          "q": "Jaringan sosial informal para profesional dan karyawan di dalam organisasi untuk berbagi pengetahuan dan mempercepat kurva belajar karyawan baru disebut ... (singkatan atau nama lengkap bahasa Inggris)",
          "accepted": [
            "COP",
            "COPs",
            "Communities of Practice",
            "Community of Practice"
          ],
          "displayAnswer": "Communities of Practice (COPs)",
          "explain": "Communities of Practice atau COPs (Laudon Ch. 11) adalah jaringan sosial informal para profesional dan karyawan di dalam maupun lintas organisasi yang memiliki minat/keahlian serupa untuk berbagi praktik terbaik, dokumen, dan mempercepat kurva belajar karyawan baru.",
          "wrongTraps": [
            "Menjawab \"CKO (Chief Knowledge Officer)\": CKO adalah jabatan eksekutif puncak yang memimpin program KM, bukan jaringan sosial informal karyawan.",
            "Menjawab \"LMS (Learning Management System)\": LMS adalah perangkat lunak formal untuk manajemen pelatihan/kursus, bukan komunitas informal antarprofesional."
          ]
        },
        {
          "id": 40,
          "type": "isian",
          "bab": "11",
          "points": 3,
          "q": "Analisis DSS di mana pengguna mengubah nilai variabel input untuk melihat dampaknya terhadap output (misalnya \"bagaimana jika harga naik 10%?\") disebut ... analysis.",
          "accepted": [
            "what-if",
            "what if",
            "what-if analysis",
            "what if analysis"
          ],
          "displayAnswer": "What-if",
          "explain": "What-if analysis pada Decision-Support Systems (Laudon Ch. 12) memungkinkan manajer mengubah satu atau lebih variabel input (misalnya menaikkan harga 10% atau menambah biaya promosi) untuk melihat dampaknya secara langsung terhadap hasil output seperti laba bersih.",
          "wrongTraps": [
            "Menjawab \"Backward sensitivity\" atau \"Goal-seeking\": teknik ini kebalikan dari what-if, yaitu menetapkan target output terlebih dahulu lalu menghitung input yang diperlukan.",
            "Menjawab \"Drill down\": drill down adalah fitur BI untuk menelusuri data ringkasan menuju rincian yang lebih detail, bukan simulasi perubahan asumsi input."
          ]
        },
        {
          "id": 41,
          "type": "isian",
          "bab": "12",
          "points": 3,
          "q": "Dokumen daftar pertanyaan rinci yang dikirim perusahaan kepada vendor perangkat lunak untuk mengevaluasi paket software atau layanan cloud disebut ... (singkatan 3 huruf)",
          "accepted": [
            "RFP",
            "Request for Proposal"
          ],
          "displayAnswer": "RFP (Request for Proposal)",
          "explain": "RFP atau Request for Proposal (Laudon Ch. 13) adalah dokumen daftar pertanyaan terperinci yang dikirimkan organisasi kepada para vendor perangkat lunak atau penyedia cloud untuk mengevaluasi dan membandingkan paket software secara objektif sebelum pembelian.",
          "wrongTraps": [
            "Menjawab \"SLA (Service Level Agreement)\": SLA adalah kontrak formal tingkat layanan antara perusahaan dan penyedia jasa setelah vendor dipilih, bukan dokumen evaluasi tender.",
            "Menjawab \"DFD\" atau \"ERD\": keduanya adalah diagram pemodelan pada structured analysis, bukan dokumen evaluasi vendor software."
          ]
        },
        {
          "id": 42,
          "type": "isian",
          "bab": "12",
          "points": 3,
          "q": "Pengujian tahap pertama dalam SDLC yang menguji setiap modul atau program secara terpisah disebut ... testing.",
          "accepted": [
            "unit",
            "unit testing"
          ],
          "displayAnswer": "Unit",
          "explain": "Dalam 3 tahap pengujian SDLC (Laudon Ch. 13), Unit testing (atau program testing) adalah tahap pertama yang menguji setiap modul atau program secara terpisah untuk memastikan logika tiap komponen berjalan benar sebelum digabung pada System testing dan Acceptance testing.",
          "wrongTraps": [
            "Menjawab \"System testing\": System testing adalah tahap kedua yang menguji keseluruhan sistem informasi secara terpadu, bukan tiap modul secara terpisah.",
            "Menjawab \"Acceptance testing\": Acceptance testing adalah tahap terakhir untuk memastikan sistem siap digunakan oleh pengguna akhir di lingkungan produksi."
          ]
        },
        {
          "id": 43,
          "type": "isian",
          "bab": "14A",
          "points": 3,
          "q": "Jumlah waktu maksimal suatu aktivitas proyek dapat ditunda TANPA menunda tanggal penyelesaian keseluruhan proyek disebut ... (2 kata bahasa Inggris)",
          "accepted": [
            "slack time",
            "slack"
          ],
          "displayAnswer": "Slack time",
          "explain": "Slack time (Valacich Ch. 3 / Kuliah 14) adalah jumlah waktu maksimal suatu aktivitas non-kritis dapat ditunda tanpa menunda tanggal penyelesaian keseluruhan proyek. Aktivitas yang berada di critical path selalu memiliki slack time sama dengan nol.",
          "wrongTraps": [
            "Menjawab \"Critical path\": Critical path adalah rangkaian aktivitas terpanjang dengan slack = 0, bukan nama kelonggaran waktu tundanya.",
            "Menjawab \"Lead time\": Lead time adalah total waktu tunggu sejak pemesanan hingga barang/hasil diterima, bukan kelonggaran tunda aktivitas di jadwal proyek."
          ]
        },
        {
          "id": 44,
          "type": "isian",
          "bab": "14B",
          "points": 3,
          "q": "Strategi mengatasi resistensi unit lokal dengan melibatkan pihak penentang ke dalam proses desain dan implementasi sistem global tanpa melepas kendali arah perubahan disebut ... (1 kata bahasa Inggris)",
          "accepted": [
            "cooptation"
          ],
          "displayAnswer": "Cooptation",
          "explain": "Cooptation (Laudon Ch. 15) adalah strategi manajemen perubahan pada sistem global yang mengatasi resistensi unit lokal dengan cara melibatkan pihak penentang ke dalam proses desain dan implementasi sistem tanpa melepas kendali arah perubahan.",
          "wrongTraps": [
            "Menjawab \"Counterimplementation\": Counterimplementation justru tindakan sabotase/perlawanan dari pengguna untuk menggagalkan sistem, kebalikan dari cooptation.",
            "Menjawab \"Change agent\": Change agent adalah peran analis sistem sebagai pendorong perubahan, bukan nama strategi merangkul pihak penentang."
          ]
        },
        {
          "id": 45,
          "type": "isian",
          "bab": "14B",
          "points": 3,
          "q": "Proses mengonversi perangkat lunak agar dapat beroperasi dalam bahasa kedua serta menyesuaikan antarmuka dengan budaya lokal disebut software ... (1 kata bahasa Inggris)",
          "accepted": [
            "localization",
            "software localization"
          ],
          "displayAnswer": "Localization (Software localization)",
          "explain": "Software localization (Laudon Ch. 15) adalah proses mengonversi perangkat lunak agar dapat beroperasi dalam bahasa kedua serta menyesuaikan antarmuka pengguna (UI), format tanggal, mata uang, dan konvensi budaya dengan negara setempat.",
          "wrongTraps": [
            "Menjawab \"Standardization\": Standardization justru menyeragamkan data dan antarmuka secara global, bukan menyesuaikannya ke bahasa dan budaya lokal.",
            "Menjawab \"Customization\": Customization lebih umum merujuk pada penyesuaian fitur bisnis software (seperti lewat configuration tables di ERP), sedangkan konversi bahasa/budaya lintas negara disebut localization."
          ]
        }
      ]
    },
    {
      "id": "si-uas-p2",
      "title": "Paket 2: Simulasi Cepat & Jebakan UAS SI (35 Soal)",
      "subtitle": "Fokus Jebakan, Perbandingan Konsep & Kasus Slide · 20 PG + 8 B/S + 7 Isian · 25 Menit",
      "durationSec": 1500,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Menurut empat tahap pengambilan keputusan Herbert Simon, tahap memilih salah satu alternatif solusi terbaik dari beberapa opsi yang telah dirancang disebut ...",
          "options": [
            "Intelligence",
            "Design",
            "Choice",
            "Implementation"
          ],
          "answer": 2,
          "explain": "Dalam 4 tahap pengambilan keputusan Herbert Simon (Laudon Ch. 12), tahap Choice adalah tahap ketiga ketika pengambil keputusan memilih satu alternatif solusi terbaik dari berbagai opsi yang telah dirancang pada tahap Design.",
          "optionExplain": [
            "Salah: Intelligence adalah tahap pertama untuk menemukan, mengidentifikasi, dan memahami masalah yang terjadi di organisasi.",
            "Salah: Design adalah tahap kedua untuk merancang dan mengembangkan berbagai kemungkinan alternatif solusi.",
            "Benar: Choice adalah tahap ketiga di mana pengambil keputusan memilih satu alternatif terbaik dari opsi yang tersedia.",
            "Salah: Implementation adalah tahap keempat untuk menerapkan solusi terpilih serta memantau seberapa baik hasilnya."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Strategi konversi sistem di mana sistem lama dan sistem baru dijalankan bersamaan untuk sementara waktu hingga sistem baru terbukti andal disebut ...",
          "options": [
            "Direct cutover",
            "Parallel strategy",
            "Pilot study",
            "Phased approach"
          ],
          "answer": 1,
          "explain": "Parallel strategy (Laudon Ch. 13) menjalankan sistem lama dan sistem baru secara berdampingan selama periode tertentu sampai sistem baru terbukti andal. Meski membutuhkan biaya dan tenaga operasional ganda, strategi ini paling aman dari risiko gangguan bisnis.",
          "optionExplain": [
            "Salah: Direct cutover langsung menghentikan sistem lama dan beralih penuh ke sistem baru dalam satu waktu sehingga paling berisiko.",
            "Benar: Parallel strategy mengoperasikan sistem lama dan baru bersamaan hingga sistem baru terbukti bekerja dengan benar.",
            "Salah: Pilot study menguji sistem baru hanya di satu area atau cabang terbatas terlebih dahulu sebelum diperluas.",
            "Salah: Phased approach mengganti sistem lama secara bertahap per modul atau per bagian organisasi."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Pada kasus Avon di slide Kuliah 8, masalah permintaan yang volatil, operasi global, dan proses manual diatasi dengan menerapkan sistem ...",
          "options": [
            "Salesforce Social CRM",
            "JDA Manufacturing & Intelligent Fulfillment",
            "Google DoubleClick",
            "IBM Watson Explorer"
          ],
          "answer": 1,
          "explain": "Pada studi kasus Avon di Laudon Ch. 9 (Kuliah 8), Avon menghadapi masalah permintaan produk yang sangat fluktuatif, rantai pasok global yang kompleks, dan proses manual. Avon mengatasinya dengan menerapkan sistem SCM JDA Manufacturing & Intelligent Fulfillment.",
          "optionExplain": [
            "Salah: Salesforce Social CRM adalah platform CRM/media sosial, bukan solusi rantai pasok yang diterapkan pada kasus Avon di slide Kuliah 8.",
            "Benar: Avon mengimplementasikan JDA Manufacturing & Intelligent Fulfillment untuk merencanakan inventori, produksi, dan estimasi permintaan global.",
            "Salah: Google DoubleClick adalah platform periklanan digital/programmatic advertising (Ch. 10), bukan sistem SCM.",
            "Salah: IBM Watson Explorer digunakan pada kasus Akershus University Hospital di Ch. 11 untuk analisis medis dan CT scan, bukan kasus Avon."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Ketika sebuah perusahaan ingin mengimplementasikan software ERP (seperti SAP), langkah yang PALING disarankan agar tidak merusak praktik terbaik bawaan software adalah ...",
          "options": [
            "Menulis ulang seluruh kode sumber ERP agar sama persis dengan kebiasaan lama",
            "Memetakan proses bisnis ke proses software dan memanfaatkan configuration tables untuk kustomisasi",
            "Membuat database terpisah untuk tiap divisi",
            "Menonaktifkan modul keuangan dan SDM"
          ],
          "answer": 1,
          "explain": "Menurut Laudon Ch. 9, software ERP dibangun dari ribuan predefined business processes (best practices). Cara implementasi yang benar adalah memilih fungsi yang dibutuhkan, memetakan proses bisnis perusahaan ke proses bawaan software, dan memakai configuration tables untuk kustomisasi ringan — bukan menulis ulang kode sumber ERP.",
          "optionExplain": [
            "Salah: menulis ulang kode sumber ERP sangat mahal, berisiko tinggi, menghancurkan best practices bawaan, dan mempersulit pembaruan (upgrade) sistem.",
            "Benar: memetakan proses bisnis ke proses ERP dan menyesuaikan lewat configuration tables menjaga keunggulan integrasi dan best practices software.",
            "Salah: membuat database terpisah per divisi justru menghilangkan inti utama ERP yaitu satu common central database.",
            "Salah: menonaktifkan modul inti seperti keuangan dan SDM merusak integrasi lintas fungsi yang menjadi tujuan penerapan ERP."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "8",
          "points": 2,
          "q": "Modul pelengkap CRM yang secara khusus menangani penetapan target karyawan, penilaian kinerja, kompensasi berbasis kinerja, dan pelatihan karyawan adalah ...",
          "options": [
            "PRM (Partner Relationship Management)",
            "ERM (Employee Relationship Management)",
            "SFA (Sales Force Automation)",
            "SCM Execution"
          ],
          "answer": 1,
          "explain": "Selain tiga modul inti CRM (SFA, Customer Service, Marketing), Laudon Ch. 9 membahas dua modul pelengkap: PRM (Partner Relationship Management) untuk mitra/distributor dan ERM (Employee Relationship Management) untuk pengelolaan target, penilaian kinerja, kompensasi berbasis kinerja, dan pelatihan karyawan.",
          "optionExplain": [
            "Salah: PRM (Partner Relationship Management) ditujukan untuk mengintegrasikan data dan kolaborasi dengan mitra bisnis atau distributor eksternal.",
            "Benar: ERM (Employee Relationship Management) khusus mengelola penetapan target, evaluasi kinerja, kompensasi, dan pelatihan karyawan.",
            "Salah: SFA (Sales Force Automation) membantu tenaga penjualan melacak prospek, kontak pelanggan, dan penawaran harga (sales quote).",
            "Salah: SCM Execution mengelola aliran fisik barang di gudang dan pengiriman, bukan pengelolaan kinerja karyawan."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Fitur unik e-commerce yang memungkinkan meningkatnya transparansi harga dan biaya, sekaligus memungkinkan penjual menerapkan price discrimination adalah ...",
          "options": [
            "Ubiquity",
            "Richness",
            "Information density",
            "Universal standards"
          ],
          "answer": 2,
          "explain": "Dari 8 fitur unik teknologi e-commerce (Laudon Ch. 10), Information density berarti jumlah dan kualitas informasi yang tersedia bagi semua peserta pasar meningkat drastis. Dampaknya adalah price transparency, cost transparency, dan kemampuan penjual menerapkan price discrimination.",
          "optionExplain": [
            "Salah: Ubiquity berarti teknologi e-commerce tersedia di mana saja dan kapan saja (marketspace virtual), menekan biaya transaksi dan energi kognitif.",
            "Salah: Richness mengacu pada kemampuan menyampaikan pesan kompleks memakai gabungan video, audio, dan teks sekaligus.",
            "Benar: Information density menurunkan biaya pemrosesan informasi sehingga meningkatkan transparansi harga/biaya sekaligus memungkinkan price discrimination.",
            "Salah: Universal standards berarti standar teknis Internet yang seragam secara global sehingga menekan biaya masuk pasar dan biaya pencarian."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Biaya yang harus dikeluarkan penjual untuk mengubah harga produk (misalnya mencetak ulang katalog atau label harga fisik) yang turun drastis di pasar digital disebut ...",
          "options": [
            "Switching costs",
            "Menu costs",
            "Search costs",
            "Agency costs"
          ],
          "answer": 1,
          "explain": "Menu costs (Laudon Ch. 10) adalah biaya yang harus ditanggung penjual untuk mengubah harga produk, seperti mencetak ulang katalog, brosur, atau mengganti label harga di rak. Di pasar digital, menu costs turun mendekati nol sehingga penjual mudah melakukan dynamic pricing.",
          "optionExplain": [
            "Salah: Switching costs adalah biaya atau hambatan yang ditanggung pelanggan/perusahaan saat berpindah dari satu vendor atau sistem ke vendor lain.",
            "Benar: Menu costs adalah biaya mengubah harga yang di pasar digital menjadi sangat murah karena cukup memperbarui database situs web.",
            "Salah: Search costs adalah waktu dan usaha yang dikeluarkan pembeli untuk mencari informasi produk dan membandingkan harga.",
            "Salah: Agency costs adalah biaya pengelolaan dan pengawasan karyawan atau unit organisasi agar bertindak sesuai kepentingan pemilik."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "9",
          "points": 2,
          "q": "Sebuah perusahaan manufaktur besar membuat portal web aman khusus yang hanya menghubungkan dirinya dengan pemasok tetap dan mitra logistiknya. Sistem B2B ini disebut ...",
          "options": [
            "Private industrial network (private exchange)",
            "Independent exchange",
            "C2C marketplace",
            "Affiliate network"
          ],
          "answer": 0,
          "explain": "Private industrial network atau private exchange (Laudon Ch. 10) adalah jaringan B2B berbasis web yang aman dan dimiliki oleh satu perusahaan besar untuk menghubungkan dirinya dengan pemasok tetap, distributor, dan mitra logistik strategis.",
          "optionExplain": [
            "Benar: Private industrial network dimiliki oleh satu perusahaan besar khusus untuk berkolaborasi erat dengan pemasok dan mitra tetapnya.",
            "Salah: Independent exchange dimiliki pihak ketiga independen yang mempertemukan banyak pembeli dan penjual untuk spot purchasing.",
            "Salah: C2C marketplace adalah platform jual-beli antar konsumen individu (seperti eBay atau Tokopedia C2C), bukan jaringan B2B manufaktur.",
            "Salah: Affiliate network adalah model pendapatan pemasaran berbasis komisi rujukan tautan, bukan portal kolaborasi rantai pasok B2B."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Tantangan utama saat perusahaan membangun Enterprise Content Management (ECM) agar dokumen mudah ditemukan kembali oleh karyawan adalah menyusun ...",
          "options": [
            "Neural network",
            "Taxonomy (skema klasifikasi dokumen)",
            "Backward chaining",
            "Gantt chart"
          ],
          "answer": 1,
          "explain": "Dalam Enterprise Content Management (Laudon Ch. 11), tantangan terbesar agar jutaan dokumen semiterstruktur dan tidak terstruktur mudah dicari kembali adalah merancang taxonomy, yaitu skema klasifikasi dan penandaan (tagging) yang tepat dan konsisten.",
          "optionExplain": [
            "Salah: Neural network adalah teknik AI untuk pengenalan pola pada data besar, bukan skema klasifikasi dokumen ECM.",
            "Benar: Taxonomy adalah skema klasifikasi terstruktur yang wajib disusun agar karyawan dapat menandai, menyimpan, dan menemukan dokumen ECM dengan cepat.",
            "Salah: Backward chaining adalah strategi penelusuran aturan pada Expert System, bukan teknik pengorganisasian konten ECM.",
            "Salah: Gantt chart adalah alat penjadwalan proyek pada manajemen proyek SI (Ch. 14), tidak terkait dengan klasifikasi dokumen ECM."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Program perangkat lunak yang bekerja di latar belakang secara otonom tanpa intervensi manusia langsung untuk menjalankan tugas berulang seperti menyaring spam atau mensimulasikan rantai pasok P&G disebut ...",
          "options": [
            "Expert systems",
            "Intelligent agents",
            "Computer vision",
            "Knowledge work systems"
          ],
          "answer": 1,
          "explain": "Intelligent agents (Laudon Ch. 11) adalah program perangkat lunak yang bekerja di latar belakang secara otonom tanpa intervensi manusia langsung untuk menjalankan tugas berulang atau terprediksi, seperti menyaring spam, mencari tiket pesawat termurah, hingga agent-based modeling rantai pasok pada kasus Procter & Gamble (P&G).",
          "optionExplain": [
            "Salah: Expert systems mengandalkan aturan IF-THEN untuk memberi rekomendasi keputusan di domain sempit, bukan program latar belakang otonom untuk simulasi agen.",
            "Benar: Intelligent agents bekerja otonom di latar belakang untuk tugas berulang (filter spam, pencari harga, chatbot, dan simulasi rantai pasok P&G).",
            "Salah: Computer vision berfokus pada pemrosesan citra/piksel dan pengenalan objek visual seperti pada mobil otonom.",
            "Salah: Knowledge work systems adalah perangkat desain seperti CAD dan VR untuk membantu insinyur menciptakan pengetahuan baru."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Pada kasus Akershus University Hospital di slide Kuliah 10, teknologi yang digunakan untuk menganalisis volume besar data tak terstruktur dan hasil CT scan adalah ...",
          "options": [
            "Genetic algorithm & CAD",
            "Machine learning (Watson Explorer)",
            "EDI & Private Exchange",
            "PERT & COCOMO"
          ],
          "answer": 1,
          "explain": "Pada studi kasus Akershus University Hospital di Laudon Ch. 11 (Kuliah 10), rumah sakit tersebut memanfaatkan Machine Learning melalui IBM Watson Explorer serta sistem analisis CT scan untuk mengolah data klinis tidak terstruktur dalam jumlah besar guna mendukung diagnosis dan perawatan pasien.",
          "optionExplain": [
            "Salah: Genetic algorithm untuk optimasi variabel dan CAD untuk desain teknik, bukan teknologi yang dipakai pada kasus Akershus University Hospital.",
            "Benar: Akershus University Hospital melatih Machine Learning (IBM Watson Explorer) untuk menganalisis data medis tak terstruktur dan gambar CT scan.",
            "Salah: EDI dan Private Exchange adalah teknologi B2B e-commerce (Ch. 10), bukan sistem analitik klinis rumah sakit.",
            "Salah: PERT dan COCOMO adalah alat penjadwalan dan estimasi biaya proyek SI (Ch. 14), tidak berkaitan dengan analisis CT scan."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Salah satu dari 3 alasan utama investasi TI tidak selalu meningkatkan kualitas keputusan adalah kecenderungan manajer menolak informasi yang bertentangan dengan keyakinan sebelumnya. Fenomena ini disebut ...",
          "options": [
            "Organizational inertia",
            "Management filters",
            "Information asymmetry",
            "Cultural particularism"
          ],
          "answer": 1,
          "explain": "Laudon Ch. 12 menyebut 3 alasan utama investasi TI tidak selalu menghasilkan keputusan lebih baik: (1) Information quality yang buruk, (2) Management filters (perhatian selektif dan bias manajer yang menolak informasi bertentangan dengan keyakinan awal), serta (3) Organizational inertia and politics.",
          "optionExplain": [
            "Salah: Organizational inertia adalah kecenderungan birokrasi dan kekuatan politik organisasi mempertahankan cara kerja lama, bukan bias kognitif individu manajer.",
            "Benar: Management filters adalah penyaringan selektif dan bias manajer yang membuat mereka mengabaikan data yang tidak sesuai prakonsepsinya.",
            "Salah: Information asymmetry adalah ketimpangan informasi antara dua pihak dalam transaksi pasar (Ch. 10), bukan bias kognitif manajer.",
            "Salah: Cultural particularism adalah hambatan global akibat penolakan terhadap pengaruh budaya asing (Ch. 15)."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Sistem yang mengaitkan data bisnis dengan peta geografis, misalnya membantu pemerintah daerah menghitung waktu tanggap bencana, disebut ...",
          "options": [
            "GDSS",
            "GIS (Geographic Information Systems)",
            "TPS",
            "CRM"
          ],
          "answer": 1,
          "explain": "GIS atau Geographic Information Systems (Laudon Ch. 12) adalah alat utama Location Analytics yang memvisualisasikan dan mengaitkan data bisnis atau layanan publik dengan peta geografis, misalnya untuk memilih lokasi cabang baru atau menghitung waktu tanggap darurat bencana.",
          "optionExplain": [
            "Salah: GDSS (Group Decision-Support Systems) adalah sistem kolaborasi interaktif untuk membantu rapat pengambilan keputusan kelompok yang tak terstruktur.",
            "Benar: GIS memetakan data yang memiliki atribut lokasi ke peta geografis untuk analisis spasial dan tanggap bencana.",
            "Salah: TPS (Transaction Processing Systems) mencatat transaksi operasional harian seperti penjualan atau absensi, bukan pemetaan spasial.",
            "Salah: CRM (Customer Relationship Management) mengelola interaksi dan data pelanggan, bukan khusus analisis peta geografis."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Analisis DSS yang menetapkan target hasil terlebih dahulu lalu menghitung berapa nilai input yang dibutuhkan untuk mencapai target tersebut (kebalikan what-if) disebut ...",
          "options": [
            "Drill down",
            "Backward sensitivity analysis",
            "Production reporting",
            "Process mining"
          ],
          "answer": 1,
          "explain": "Backward sensitivity analysis atau goal-seeking pada DSS (Laudon Ch. 12) bekerja terbalik dari what-if analysis: manajer menetapkan target output terlebih dahulu (misalnya laba Rp500 juta), lalu sistem menghitung berapa nilai variabel input (misalnya volume penjualan) yang dibutuhkan untuk mencapainya.",
          "optionExplain": [
            "Salah: Drill down adalah kapabilitas BI untuk melihat rincian data yang lebih detail dari angka ringkasan, bukan pencarian nilai input.",
            "Benar: Backward sensitivity analysis menetapkan target hasil lebih dulu lalu menghitung mundur nilai input yang diperlukan.",
            "Salah: Production reporting adalah laporan rutin berkala yang sudah ditetapkan formatnya dalam BI, bukan simulasi target.",
            "Salah: Process mining menganalisis log kejadian untuk menemukan hambatan pada proses bisnis aktual."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Praktik pengembangan modern yang menekankan kolaborasi erat serta otomatisasi (CI/CD dan Infrastructure-as-Code) antara tim pengembang dan tim operasional adalah ...",
          "options": [
            "Waterfall",
            "DevOps",
            "Structured analysis",
            "Direct cutover"
          ],
          "answer": 1,
          "explain": "DevOps (Laudon Ch. 13) memperluas prinsip Agile menjadi praktik organisasi dengan menjembatani tim pengembangan (Development) dan tim operasional (Operations) melalui kolaborasi erat, otomatisasi pengujian/rilis (CI/CD), serta Infrastructure-as-Code (IaC).",
          "optionExplain": [
            "Salah: Waterfall adalah pendekatan pengembangan tradisional yang berurutan dan kaku antar tahap, tanpa otomatisasi CI/CD.",
            "Benar: DevOps menyatukan tim Dev dan Ops dengan otomatisasi CI/CD dan Infrastructure-as-Code agar rilis perangkat lunak lebih cepat dan andal.",
            "Salah: Structured analysis adalah metodologi pemodelan sistem tradisional berbasis DFD dan kamus data, bukan praktik kolaborasi Dev dan Ops.",
            "Salah: Direct cutover adalah strategi konversi sistem lama ke baru secara langsung, bukan praktik kolaborasi pengembangan dan operasional."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Perusahaan memilih strategi konversi di mana sistem baru hanya diuji coba di SATU cabang terlebih dahulu sebelum disebar ke cabang lain. Strategi ini disebut ...",
          "options": [
            "Direct cutover",
            "Parallel strategy",
            "Pilot study",
            "Phased approach"
          ],
          "answer": 2,
          "explain": "Dalam 4 strategi konversi sistem (Laudon Ch. 13), Pilot study memperkenalkan sistem baru pada satu area terbatas terlebih dahulu — misalnya satu departemen atau satu cabang — untuk diuji dalam kondisi nyata sebelum diluncurkan ke seluruh organisasi.",
          "optionExplain": [
            "Salah: Direct cutover mengganti sistem lama dengan sistem baru secara serentak di seluruh organisasi pada satu tanggal.",
            "Salah: Parallel strategy menjalankan sistem lama dan sistem baru bersamaan di seluruh ruang lingkup hingga sistem baru terbukti stabil.",
            "Benar: Pilot study menguji coba sistem baru di satu cabang atau unit terbatas dulu sebelum diterapkan lebih luas.",
            "Salah: Phased approach meluncurkan sistem baru secara bertahap per modul fungsi atau per tahapan waktu secara bergelombang, bukan uji coba khusus satu cabang percontohan."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "14A",
          "points": 2,
          "q": "Model evaluasi investasi TI yang meminjam konsep opsi keuangan — cocok saat pendapatan masa depan tidak pasti dan biaya awal tinggi — sehingga manajemen bisa menguji proyek secara bertahap/pilot adalah ...",
          "options": [
            "Payback method",
            "Real Options Pricing Models (ROPM)",
            "COCOMO",
            "Scoring model"
          ],
          "answer": 1,
          "explain": "Real Options Pricing Models atau ROPM (Laudon Ch. 14) meminjam konsep opsi keuangan untuk menilai proyek TI yang berisiko tinggi dan pendapatannya belum pasti. ROPM memberi manajemen fleksibilitas (hak, bukan kewajiban) untuk memulai dengan proyek pilot bertahap sebelum memutuskan memperluas atau menghentikan investasi.",
          "optionExplain": [
            "Salah: Payback method hanya menghitung berapa lama waktu yang dibutuhkan hingga arus kas masuk menutup biaya awal, tanpa memperhitungkan fleksibilitas investasi bertahap.",
            "Benar: ROPM memodelkan nilai fleksibilitas manajerial untuk menguji proyek secara bertahap/pilot ketika ketidakpastian pendapatan tinggi.",
            "Salah: COCOMO (Constructive Cost Model) adalah model estimasi biaya dan usaha pengembangan software, bukan model penilaian opsi investasi finansial.",
            "Salah: Scoring model memberi skor berbobot pada kriteria kualitatif dan kuantitatif saat memilih proyek, bukan model opsi keuangan."
          ]
        },
        {
          "id": 18,
          "type": "pg",
          "bab": "14A",
          "points": 2,
          "q": "Pendekatan perancangan proyek yang menyusun solusi teknis dan solusi sosial secara terpisah lalu memilih rancangan akhir yang paling menyeimbangkan keduanya disebut ...",
          "options": [
            "Sociotechnical design",
            "Internal integration",
            "Big bang implementation",
            "Counterimplementation"
          ],
          "answer": 0,
          "explain": "Sociotechnical design (Laudon Ch. 14) mengatasi kegagalan implementasi dengan menyusun seperangkat solusi desain teknis dan solusi desain sosial secara terpisah, kemudian memilih rancangan akhir yang paling baik menyeimbangkan kebutuhan teknologi sekaligus kepuasan kerja dan struktur sosial pengguna.",
          "optionExplain": [
            "Benar: Sociotechnical design memadukan rancangan teknis dan rancangan sosial untuk menghasilkan sistem yang efektif sekaligus diterima manusia.",
            "Salah: Internal integration adalah alat manajemen proyek untuk mengatasi kompleksitas teknis tim internal (seperti rapat rutin dan pemimpin berpengalaman).",
            "Salah: Big bang implementation merujuk pada peluncuran sistem secara serentak sekaligus, bukan penyelarasan desain sosial dan teknis.",
            "Salah: Counterimplementation adalah perlawanan disengaja oleh pengguna untuk menggagalkan sistem baru."
          ]
        },
        {
          "id": 19,
          "type": "pg",
          "bab": "14B",
          "points": 2,
          "q": "Hambatan sistem global berupa peraturan hukum suatu negara yang membatasi perpindahan data pribadi atau komersial keluar dari batas negaranya disebut ...",
          "options": [
            "Cultural particularism",
            "Transborder data flow",
            "Software localization",
            "Economies of scale"
          ],
          "answer": 1,
          "explain": "Transborder data flow (Laudon Ch. 15) adalah pergerakan informasi melintasi batas internasional dalam berbagai bentuk. Banyak negara menerapkan hukum privasi dan regulasi komersial yang membatasi data pribadi atau data komersial keluar dari wilayah negaranya, sehingga menjadi hambatan besar bagi sistem informasi global.",
          "optionExplain": [
            "Salah: Cultural particularism adalah hambatan sosial-budaya berupa penolakan terhadap konsep atau produk asing karena nasionalisme, bahasa, atau agama.",
            "Benar: Transborder data flow merujuk pada perpindahan data lintas batas negara yang kerap dibatasi oleh regulasi privasi dan hukum lokal.",
            "Salah: Software localization adalah proses menerjemahkan dan menyesuaikan antarmuka software ke bahasa/budaya lokal, bukan hambatan hukum perpindahan data.",
            "Salah: Economies of scale adalah penghematan biaya per unit karena produksi massal global — ini merupakan pendorong (driver), bukan hambatan."
          ]
        },
        {
          "id": 20,
          "type": "pg",
          "bab": "14B",
          "points": 2,
          "q": "Perusahaan global dengan strategi MULTINATIONAL (keuangan terpusat, tetapi produksi & pemasaran otonom di tiap negara) secara dominan memakai konfigurasi SI bertipe ...",
          "options": [
            "Centralized",
            "Decentralized",
            "Duplicated",
            "Networked"
          ],
          "answer": 1,
          "explain": "Strategi bisnis global Multinational (Laudon Ch. 15) memusatkan manajemen keuangan dan kontrol di negara asal, tetapi mendesentralisasikan produksi, penjualan, dan pemasaran ke unit-unit di tiap negara. Oleh karena itu, konfigurasi sistem informasi dominannya adalah Decentralized (tiap unit asing merancang sistemnya sendiri).",
          "optionExplain": [
            "Salah: Centralized adalah konfigurasi dominan untuk strategi Domestic Exporter, bukan Multinational.",
            "Benar: Multinational memberi otonomi besar pada unit asing sehingga konfigurasi SI dominannya adalah Decentralized.",
            "Salah: Duplicated adalah konfigurasi dominan untuk strategi Franchiser yang mereplikasi sistem dari kantor pusat.",
            "Salah: Networked adalah konfigurasi dominan untuk strategi Transnational yang terkoordinasi global tanpa satu pusat dominan."
          ]
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "8",
          "points": 2,
          "q": "Supply Chain Planning Systems bertugas mengelola aliran fisik produk melalui gudang dan pusat distribusi.",
          "answer": false,
          "explain": "Pernyataan ini salah. Laudon Ch. 9 membedakan dua kategori software SCM: Supply Chain Planning Systems untuk memodelkan rantai pasok, meramalkan permintaan (demand planning), dan mengoptimalkan sourcing/inventori; sedangkan Supply Chain Execution Systems yang mengelola aliran fisik produk melalui gudang dan pusat distribusi.",
          "optionExplain": {
            "true": "Keliru: pengelolaan aliran fisik barang di gudang dan pusat distribusi adalah fungsi Supply Chain Execution Systems, bukan Planning Systems.",
            "false": "Tepat: Supply Chain Planning Systems berfokus pada perencanaan permintaan dan optimasi, sementara aliran fisik produk dikelola oleh Supply Chain Execution Systems."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "9",
          "points": 2,
          "q": "Long tail marketing memanfaatkan biaya distribusi dan jangkauan internet yang murah untuk menjual produk ceruk (niche) yang kurang laku di toko fisik.",
          "answer": true,
          "explain": "Pernyataan ini benar. Long tail marketing (Laudon Ch. 10) memanfaatkan biaya penyimpanan digital dan jangkauan Internet yang murah sehingga perusahaan tetap untung menjual produk-produk ceruk (niche) yang permintaannya kecil jika hanya dijual di toko fisik.",
          "optionExplain": {
            "true": "Tepat: Internet memungkinkan penjual menjangkau audiens global berbiaya rendah untuk memasarkan produk niche yang tidak ekonomis dipajang di toko fisik.",
            "false": "Keliru: justru kemampuan menjual banyak produk ceruk secara kumulatif dengan biaya distribusi rendah inilah inti dari long tail marketing."
          }
        },
        {
          "id": 23,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Dalam Machine Learning, Unsupervised Learning melatih sistem menggunakan dataset yang sudah diberi label jawaban benar oleh pakar manusia.",
          "answer": false,
          "explain": "Pernyataan ini salah. Dalam Machine Learning (Laudon Ch. 11), melatih sistem menggunakan dataset yang sudah diberi label jawaban benar oleh manusia disebut Supervised Learning. Sebaliknya, Unsupervised Learning memberikan data tanpa label agar algoritma menemukan pola atau pengelompokan sendiri.",
          "optionExplain": {
            "true": "Keliru: dataset yang sudah diberi label jawaban benar adalah ciri Supervised Learning, bukan Unsupervised Learning.",
            "false": "Tepat: Unsupervised Learning bekerja tanpa label jawaban untuk mencari pola tersembunyi secara mandiri, sedangkan pelatihan dengan data berlabel adalah Supervised Learning."
          }
        },
        {
          "id": 24,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "High-velocity automated decision making memungkinkan algoritma komputer mengeksekusi keputusan yang sangat terstruktur dalam hitungan milidetik tanpa campur tangan manusia.",
          "answer": true,
          "explain": "Pernyataan ini benar. High-velocity automated decision making (Laudon Ch. 12) memungkinkan algoritma komputer mengeksekusi keputusan yang sangat terstruktur dalam hitungan milidetik tanpa campur tangan manusia (misalnya program high-speed trading 30 ms), meski tetap membutuhkan pengaman (safeguards) agar kesalahan algoritma tidak memicu kerugian masif.",
          "optionExplain": {
            "true": "Tepat: keputusan terstruktur berkecepatan tinggi kini banyak dijalankan otomatis oleh algoritma dalam hitungan milidetik, seperti pada perdagangan saham otomatis.",
            "false": "Keliru: teknologi high-velocity automated decision making memang dirancang untuk mengeksekusi keputusan terstruktur secara otomatis tanpa intervensi manusia langsung."
          }
        },
        {
          "id": 25,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Joint Application Design (JAD) digunakan untuk mempercepat pengumpulan kebutuhan informasi dan penyusunan desain awal secara kolaboratif bersama pengguna.",
          "answer": true,
          "explain": "Pernyataan ini benar. Joint Application Design atau JAD (Laudon Ch. 13) mempertemukan pengguna akhir dan spesialis sistem informasi dalam sesi interaktif bersama untuk mempercepat pengumpulan kebutuhan informasi dan penyusunan desain awal sistem.",
          "optionExplain": {
            "true": "Tepat: JAD memang dirancang untuk mempercepat tahap requirements analysis dan desain awal melalui kolaborasi intensif antara user dan tim SI.",
            "false": "Keliru: JAD tidak dilakukan secara terpisah oleh programmer saja, melainkan kolaborasi aktif dengan pengguna akhir untuk mempercepat perumusan kebutuhan."
          }
        },
        {
          "id": 26,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Pada proyek offshore outsourcing, biaya kontrak awal selalu mencerminkan total biaya sebenarnya tanpa ada hidden costs.",
          "answer": false,
          "explain": "Pernyataan ini salah. Laudon Ch. 13 menegaskan bahwa proyek offshore outsourcing sering mengandung berbagai hidden costs di luar nilai kontrak awal, seperti biaya seleksi vendor, biaya transisi dan transfer pengetahuan, perbedaan budaya dan zona waktu, serta biaya pengelolaan kontrak yang berkelanjutan.",
          "optionExplain": {
            "true": "Keliru: harga kontrak awal offshore outsourcing hampir tidak pernah mencerminkan total biaya sebenarnya karena banyak biaya tersembunyi.",
            "false": "Tepat: perusahaan harus memperhitungkan hidden costs (seleksi vendor, transisi, perbedaan budaya, dan pengawasan kontrak) saat mengevaluasi offshore outsourcing."
          }
        },
        {
          "id": 27,
          "type": "bs",
          "bab": "14A",
          "points": 2,
          "q": "Semakin terstruktur dan jelas kebutuhan suatu proyek SI (high project structure), semakin RENDAH tingkat risikonya.",
          "answer": true,
          "explain": "Pernyataan ini benar. Dalam 3 dimensi risiko proyek (Laudon Ch. 14) — Project size, Project structure, dan Experience with technology — semakin jelas, stabil, dan terstruktur kebutuhan proyek (high project structure), semakin kecil kemungkinan salah desain sehingga risiko proyek semakin rendah.",
          "optionExplain": {
            "true": "Tepat: kebutuhan yang terstruktur dan jelas mengurangi ketidakpastian ruang lingkup sehingga menekan tingkat risiko kegagalan proyek.",
            "false": "Keliru: justru proyek dengan struktur rendah (kebutuhan kabur dan sering berubah) yang memiliki risiko kegagalan tinggi."
          }
        },
        {
          "id": 28,
          "type": "bs",
          "bab": "14B",
          "points": 2,
          "q": "Strategi global Transnational menggunakan konfigurasi sistem Networked di mana pengembangan dan operasi dilakukan secara terkoordinasi lintas semua unit global.",
          "answer": true,
          "explain": "Pernyataan ini benar. Pada strategi global Transnational (Laudon Ch. 15), perusahaan tidak terikat pada satu negara asal tunggal melainkan mengoptimalkan sumber daya secara global, sehingga memakai konfigurasi SI Networked di mana pengembangan dan operasi dilakukan secara terkoordinasi lintas semua unit global.",
          "optionExplain": {
            "true": "Tepat: pasangan resmi di Laudon Ch. 15 untuk strategi Transnational memang konfigurasi Networked yang terkoordinasi secara global.",
            "false": "Keliru: Transnational tidak memakai Centralized, Decentralized, maupun Duplicated sebagai konfigurasi utamanya, melainkan Networked."
          }
        },
        {
          "id": 29,
          "type": "isian",
          "bab": "8",
          "points": 3,
          "q": "Strategi pemasaran pada CRM yang menawarkan produk pelengkap kepada pelanggan yang sudah membeli produk utama disebut ... (2 kata bahasa Inggris, boleh pakai tanda hubung)",
          "accepted": [
            "cross-selling",
            "cross selling"
          ],
          "displayAnswer": "Cross-selling",
          "explain": "Cross-selling pada modul Marketing CRM (Laudon Ch. 9) adalah strategi memasarkan produk pelengkap (komplementer) kepada pelanggan yang sudah membeli produk utama — misalnya menawarkan asuransi perjalanan kepada pembeli tiket pesawat.",
          "wrongTraps": [
            "Menjawab \"Up-selling\": Up-selling menawarkan versi produk yang lebih mahal atau lebih tinggi tingkatannya (upgrade), bukan produk pelengkap yang berbeda.",
            "Menjawab \"Bundling\": Bundling menjual beberapa produk sekaligus dalam satu paket harga sejak awal, bukan khusus menawarkan produk tambahan ke pelanggan eksisting."
          ]
        },
        {
          "id": 30,
          "type": "isian",
          "bab": "10",
          "points": 3,
          "q": "Dalam Expert System, komponen yang berisi ratusan hingga ribuan aturan IF-THEN disebut ... (2 kata bahasa Inggris)",
          "accepted": [
            "knowledge base"
          ],
          "displayAnswer": "Knowledge base",
          "explain": "Knowledge base pada Expert System (Laudon Ch. 11) adalah komponen yang menyimpan pengetahuan pakar dalam bentuk ratusan hingga ribuan aturan IF-THEN (rule base). Aturan ini kemudian ditelusuri oleh Inference engine.",
          "wrongTraps": [
            "Menjawab \"Inference engine\": Inference engine adalah mekanisme penelusuran aturan (forward/backward chaining), bukan tempat penyimpanan aturan IF-THEN-nya.",
            "Menjawab \"Data warehouse\": Data warehouse menyimpan data historis perusahaan untuk analitik BI/BA, bukan kumpulan aturan pakar IF-THEN."
          ]
        },
        {
          "id": 31,
          "type": "isian",
          "bab": "11",
          "points": 3,
          "q": "Kemampuan BI untuk berpindah dari ringkasan data tingkat tinggi menuju rincian data yang lebih detail disebut ... (2 kata bahasa Inggris)",
          "accepted": [
            "drill down",
            "drill-down"
          ],
          "displayAnswer": "Drill down",
          "explain": "Drill down adalah salah satu dari 6 kapabilitas analitik Business Intelligence (Laudon Ch. 12) yang memungkinkan manajer berpindah dari tampilan data ringkasan tingkat tinggi menuju rincian data yang lebih detail, misalnya dari total penjualan nasional ke level provinsi hingga per cabang.",
          "wrongTraps": [
            "Menjawab \"Ad hoc query\": Ad hoc query adalah kemampuan pengguna membuat kueri laporan kustom secara mendadak sesuai kebutuhan spesifik, bukan menelusuri ringkasan ke detail.",
            "Menjawab \"Data mining\": Data mining adalah teknik mencari pola atau korelasi tersembunyi pada data besar, bukan navigasi hierarki dari ringkasan ke detail."
          ]
        },
        {
          "id": 32,
          "type": "isian",
          "bab": "12",
          "points": 3,
          "q": "Teknik desain web yang membuat tata letak situs otomatis menyesuaikan ukuran layar perangkat (HP, tablet, laptop) disebut ... web design.",
          "accepted": [
            "responsive",
            "responsive web design"
          ],
          "displayAnswer": "Responsive",
          "explain": "Responsive web design (Laudon Ch. 13) adalah teknik perancangan situs web yang membuat tata letak, gambar, dan navigasi otomatis menyesuaikan ukuran layar dan resolusi perangkat pengguna (ponsel, tablet, maupun laptop) tanpa perlu membuat situs terpisah.",
          "wrongTraps": [
            "Menjawab \"Native app\": Native app adalah aplikasi khusus yang dibangun untuk sistem operasi tertentu (iOS/Android), bukan teknik desain tata letak web adaptif.",
            "Menjawab \"Mobile web app\": Mobile web app merujuk pada aplikasi berbasis browser untuk perangkat seluler secara umum, bukan istilah khusus teknik tata letak otomatis lintas ukuran layar."
          ]
        },
        {
          "id": 33,
          "type": "isian",
          "bab": "14A",
          "points": 3,
          "q": "Dokumen ringkas yang disiapkan untuk klien pada tahap Project Initiation yang memuat tujuan, ruang lingkup tingkat tinggi, stakeholder, jadwal, dan tanda tangan persetujuan disebut ... (2 kata bahasa Inggris)",
          "accepted": [
            "project charter"
          ],
          "displayAnswer": "Project Charter",
          "explain": "Project Charter (Valacich Ch. 3 / Kuliah 14) adalah dokumen ringkas resmi yang disiapkan untuk klien pada fase Project Initiation. Dokumen ini memuat judul, tujuan, ruang lingkup tingkat tinggi, daftar stakeholder utama, jadwal awal, serta tanda tangan persetujuan.",
          "wrongTraps": [
            "Menjawab \"Project Workbook\": Project Workbook adalah repositori online atau folder terpusat yang menyimpan seluruh dokumen proyek sepanjang siklus hidupnya, bukan dokumen persetujuan ringkas untuk klien.",
            "Menjawab \"Baseline Project Plan (BPP)\": BPP adalah dokumen rencana teknis yang jauh lebih rinci dan disusun pada fase Project Planning, bukan ringkasan persetujuan awal di fase Initiation."
          ]
        },
        {
          "id": 34,
          "type": "isian",
          "bab": "14A",
          "points": 3,
          "q": "Model estimasi biaya perangkat lunak otomatis berbasis data historis proyek dan karakteristik proyek yang dibahas di Pertemuan 14 disebut ... (singkatan 6 huruf)",
          "accepted": [
            "COCOMO",
            "Constructive Cost Model"
          ],
          "displayAnswer": "COCOMO (Constructive Cost Model)",
          "explain": "COCOMO atau Constructive Cost Model (Kuliah 14 / Valacich) adalah model estimasi biaya dan usaha pengembangan perangkat lunak secara algoritmik berdasarkan data historis proyek serta karakteristik ukuran dan kompleksitas proyek.",
          "wrongTraps": [
            "Menjawab \"PERT\": PERT adalah teknik penjadwalan jaringan berbasis tiga estimasi waktu (optimistic, pessimistic, realistic), bukan model estimasi biaya software.",
            "Menjawab \"ROPM\": ROPM (Real Options Pricing Models) digunakan untuk menilai investasi TI bertahap pada proyek berisiko tinggi, bukan model estimasi biaya pemrograman."
          ]
        },
        {
          "id": 35,
          "type": "isian",
          "bab": "14B",
          "points": 3,
          "q": "Konfigurasi sistem informasi yang dominan digunakan oleh perusahaan global dengan strategi Domestic Exporter adalah ... (1 kata bahasa Inggris)",
          "accepted": [
            "centralized"
          ],
          "displayAnswer": "Centralized",
          "explain": "Menurut tabel pasangan strategi global di Laudon Ch. 15, perusahaan dengan strategi Domestic Exporter memusatkan produksi, keuangan, dan pengembangan di negara asal sambil mengekspor produk ke luar negeri, sehingga konfigurasi SI dominannya adalah Centralized.",
          "wrongTraps": [
            "Menjawab \"Duplicated\": Duplicated adalah konfigurasi dominan untuk strategi Franchiser, bukan Domestic Exporter.",
            "Menjawab \"Decentralized\": Decentralized adalah konfigurasi dominan untuk strategi Multinational di mana tiap unit asing membangun sistem sendiri."
          ]
        }
      ]
    },
    {
      "id": "si-uas-p3",
      "title": "Paket 3 — Bank Soal Asli Kuis 3 & Latihan (Bab 8–9)",
      "subtitle": "89 soal (Enterprise Applications & E-Commerce — Study with Edu, Kuis 3 SI 2025, Laudon)",
      "durationSec": 3600,
      "questions": [
        {
          "id": 1,
          "code": "ent-01",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sistem yang mengintegrasikan seluruh proses bisnis internal perusahaan ke dalam satu basis data disebut",
          "answer": 0,
          "explain": "Menurut Laudon Bab 9, sistem enterprise atau Enterprise Resource Planning (ERP) mengintegrasikan seluruh proses bisnis internal utama perusahaan (keuangan, akuntansi, SDM, manufaktur, produksi, penjualan, dan pemasaran) ke dalam satu basis data terpusat. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 1)",
          "optionExplain": [
            "Benar: ERP (Enterprise Resource Planning) adalah sistem yang mengintegrasikan proses bisnis internal lintas departemen dalam satu basis data terpusat.",
            "Salah: Decision Support System (DSS) berfokus mendukung keputusan manajerial yang unik dan semiterstruktur, bukan mengintegrasikan seluruh proses internal.",
            "Salah: Transaction Processing System (TPS) mencatat transaksi operasional harian rutin, tetapi tidak mengintegrasikan seluruh fungsi perusahaan secara menyeluruh.",
            "Salah: Management Support System adalah istilah umum untuk sistem pendukung manajemen, bukan sistem integrasi proses bisnis berbasis satu basis data."
          ],
          "options": [
            "Enterprise Resource Planning",
            "Decision Support System",
            "Transaction Processing System",
            "Management Support System"
          ]
        },
        {
          "id": 2,
          "code": "ent-02",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Tujuan utama dari penerapan sistem enterprise adalah",
          "answer": 0,
          "explain": "Tujuan utama penerapan sistem enterprise adalah menghilangkan sekat informasi (information silos) dengan mengintegrasikan data dan proses bisnis dari berbagai departemen agar dapat berbagi informasi secara langsung di seluruh perusahaan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 2)",
          "optionExplain": [
            "Benar: Sistem enterprise dirancang untuk mengintegrasikan proses bisnis dan data di seluruh departemen dalam satu platform terpadu.",
            "Salah: Sistem enterprise melengkapi atau bekerja berdampingan dengan CRM, bukan bertujuan mengganti sistem manajemen pelanggan.",
            "Salah: Menghapus semua sistem lama bukanlah tujuan utama; banyak perusahaan tetap mengintegrasikan sistem lama tertentu bila diperlukan.",
            "Salah: Fokus utama sistem enterprise adalah efisiensi dan integrasi informasi, bukan sekadar mengurangi jumlah tenaga kerja."
          ],
          "options": [
            "Mengintegrasikan proses dan data di seluruh departemen",
            "Mengganti sistem manajemen pelanggan",
            "Menghapus semua sistem lama perusahaan",
            "Mengurangi jumlah tenaga kerja"
          ]
        },
        {
          "id": 3,
          "code": "ent-03",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Mengapa data yang dimasukkan ke dalam sistem ERP langsung tersedia untuk proses lain?",
          "answer": 2,
          "explain": "Sistem ERP mengumpulkan data dari berbagai fungsi bisnis dan menyimpannya dalam satu basis data (database) terpusat. Begitu data dimasukkan oleh satu proses, data tersebut langsung diperbarui dan tersedia bagi proses bisnis lain secara real-time. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 3)",
          "optionExplain": [
            "Salah: ERP justru mengotomatiskan aliran informasi, bukan dijalankan secara manual.",
            "Salah: ERP menyimpan data historis dan transaksional jangka panjang untuk keperluan operasional dan analisis.",
            "Benar: Penggunaan satu basis data terpusat membuat setiap pembaruan data langsung dapat diakses oleh modul dan departemen lain.",
            "Salah: Basis data terpisah untuk tiap divisi justru merupakan ciri sistem terfragmentasi yang ingin diatasi oleh ERP."
          ],
          "options": [
            "Karena ERP dijalankan secara manual oleh pengguna",
            "Karena ERP tidak menyimpan data jangka panjang",
            "Karena ERP menggunakan database terpusat yang saling terhubung",
            "Karena ERP memiliki database terpisah untuk setiap divisi"
          ]
        },
        {
          "id": 4,
          "code": "ent-04",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Salah satu manfaat bisnis dari sistem enterprise adalah",
          "answer": 0,
          "explain": "Manfaat bisnis utama sistem enterprise meliputi peningkatan efisiensi operasional, penyediaan informasi seluruh perusahaan untuk mendukung pengambilan keputusan manajerial yang lebih baik, respons lebih cepat terhadap pelanggan, serta alat analitis untuk menilai kinerja organisasi. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 4)",
          "optionExplain": [
            "Benar: Integrasi data lintas departemen mempercepat operasional dan memberi manajer data akurat untuk keputusan yang lebih berkualitas.",
            "Salah: Sistem enterprise memperlancar dan menstandarkan komunikasi antar divisi, bukan menghapus kebutuhan berkomunikasi.",
            "Salah: Dengan data terpusat dan real-time, pengambilan keputusan justru menjadi lebih cepat, bukan lebih lambat.",
            "Salah: Dalam jangka panjang, sistem enterprise bertujuan menekan biaya operasional melalui efisiensi, bukan meningkatkannya."
          ],
          "options": [
            "Meningkatkan efisiensi operasional dan kualitas keputusan",
            "Menghapus kebutuhan akan komunikasi antar divisi",
            "Memperlambat pengambilan keputusan",
            "Meningkatkan biaya operasional"
          ]
        },
        {
          "id": 5,
          "code": "ent-05",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Apa yang dimaksud dengan upstream supply chain?",
          "answer": 2,
          "explain": "Dalam Laudon Bab 9, bagian hulu rantai pasokan (upstream supply chain) mencakup pemasok perusahaan, pemasok dari pemasok tersebut, serta seluruh proses untuk mengelola hubungan dan pengadaan bahan baku dari mereka. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 5)",
          "optionExplain": [
            "Salah: Proses yang berhubungan dengan distribusi ke pelanggan akhir termasuk bagian hilir (downstream supply chain).",
            "Salah: Proses transformasi bahan baku menjadi produk di dalam perusahaan disebut rantai pasokan internal (internal supply chain).",
            "Benar: Upstream supply chain berfokus pada pemasok bahan baku, sub-pemasok, dan pengelolaan hubungan pengadaan dengan mereka.",
            "Salah: Distribusi produk jadi ke pelanggan merupakan bagian hilir (downstream), bukan hulu (upstream)."
          ],
          "options": [
            "Proses yang berhubungan dengan pelanggan akhir",
            "Proses internal perusahaan",
            "Proses yang melibatkan pemasok bahan baku",
            "Proses distribusi produk ke pelanggan"
          ]
        },
        {
          "id": 6,
          "code": "ent-06",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Dalam manajemen rantai pasokan, bullwhip effect mengacu pada",
          "answer": 2,
          "explain": "Bullwhip effect (efek cambuk) adalah fenomena di mana informasi mengenai permintaan suatu produk mengalami distorsi dan pembesaran fluktuasi saat berpindah dari satu entitas ke entitas berikutnya di sepanjang rantai pasokan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 6)",
          "optionExplain": [
            "Salah: Peningkatan loyalitas pelanggan merupakan hasil manajemen pelanggan (CRM), bukan bullwhip effect.",
            "Salah: Bullwhip effect justru menyebabkan ketidaktepatan dan pemborosan perencanaan bahan baku, bukan efisiensi.",
            "Benar: Bullwhip effect menggambarkan distorsi informasi permintaan yang membesar dari hilir ke hulu di sepanjang rantai pasokan.",
            "Salah: Bullwhip effect muncul akibat kurangnya akurasi dan keterlambatan berbagi data, bukan peningkatan akurasi data logistik."
          ],
          "options": [
            "Efek peningkatan loyalitas pelanggan",
            "Efisiensi perencanaan bahan baku",
            "Distorsi informasi permintaan sepanjang rantai pasokan",
            "Peningkatan akurasi data logistik"
          ]
        },
        {
          "id": 7,
          "code": "ent-07",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Strategi just-in-time dalam SCM bertujuan untuk",
          "answer": 0,
          "explain": "Strategi just-in-time (JIT) adalah pendekatan penjadwalan untuk meminimalkan persediaan dengan memastikan komponen tiba tepat pada saat dibutuhkan dalam produksi dan barang jadi segera dikirim setelah selesai dirakit. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 7)",
          "optionExplain": [
            "Benar: Just-in-time bertujuan memasok komponen tepat ketika diperlukan sehingga biaya penyimpanan persediaan dapat ditekan.",
            "Salah: JIT justru membutuhkan koordinasi yang sangat erat dengan pemasok, bukan menghapus pemasok.",
            "Salah: Meningkatkan stok cadangan (safety stock) berlawanan dengan prinsip JIT yang meminimalkan persediaan.",
            "Salah: Mengirim barang sebelum ada permintaan merupakan pendekatan berbasis dorong (push), bukan just-in-time."
          ],
          "options": [
            "Menyediakan komponen tepat saat dibutuhkan",
            "Menghapus semua pemasok",
            "Meningkatkan stok cadangan",
            "Mengirim barang sebelum permintaan"
          ]
        },
        {
          "id": 8,
          "code": "ent-08",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sistem perencanaan rantai pasokan (supply chain planning system) berfungsi untuk",
          "answer": 2,
          "explain": "Supply chain planning systems memungkinkan perusahaan memodelkan rantai pasokan yang ada, membuat peramalan permintaan (demand planning), serta menyusun rencana pengadaan bahan baku dan jadwal produksi yang optimal. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 8)",
          "optionExplain": [
            "Salah: Pengelolaan keuangan merupakan fungsi modul keuangan dan akuntansi dalam ERP, bukan fungsi utama sistem perencanaan rantai pasokan.",
            "Salah: Pengelolaan data dan interaksi pelanggan merupakan tugas sistem CRM.",
            "Benar: Sistem perencanaan rantai pasokan meramalkan permintaan serta menentukan rencana produksi dan kebutuhan bahan baku.",
            "Salah: Pengaturan pelatihan karyawan merupakan fungsi manajemen sumber daya manusia (SDM) atau ERM."
          ],
          "options": [
            "Mengelola keuangan perusahaan",
            "Mengatur data pelanggan",
            "Menentukan rencana produksi dan kebutuhan bahan",
            "Mengatur pelatihan karyawan"
          ]
        },
        {
          "id": 9,
          "code": "ent-09",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Perbedaan utama antara push-based model dan pull-based model pada SCM adalah",
          "answer": 2,
          "explain": "Dalam push-based model (build-to-stock), jadwal produksi induk didasarkan pada perkiraan atau prediksi permintaan sehingga produk didorong ke pelanggan. Sebaliknya, dalam pull-based model (demand-driven atau build-to-order), pesanan aktual pelanggan memicu aktivitas di rantai pasokan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 9)",
          "optionExplain": [
            "Salah: Baik model push maupun pull modern dapat memanfaatkan internet, khususnya model pull yang sangat terbantu oleh komunikasi internet real-time.",
            "Salah: Opsi ini tidak menjelaskan perbedaan antara model push dan model pull.",
            "Benar: Model push bergantung pada prediksi permintaan, sedangkan model pull digerakkan langsung oleh pesanan aktual pelanggan.",
            "Salah: Pernyataan ini terbalik antara definisi model push dan model pull."
          ],
          "options": [
            "Keduanya tidak menggunakan internet",
            "Push menggunakan data historis pelanggan",
            "Push berbasis prediksi, pull berbasis permintaan pelanggan",
            "Push berbasis permintaan pelanggan, pull berbasis prediksi"
          ]
        },
        {
          "id": 10,
          "code": "ent-10",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Internet membantu SCM global dengan cara",
          "answer": 2,
          "explain": "Internet membantu pengelolaan rantai pasokan global dengan mempercepat komunikasi, koordinasi logistik, pemantauan pesanan, pengelolaan gudang, dan berbagi informasi secara serempak lintas negara. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 10)",
          "optionExplain": [
            "Salah: Internet membantu koordinasi dengan distributor, bukan serta-merta menghapus kebutuhan distributor di semua industri.",
            "Salah: Perbedaan hukum dan regulasi antar negara tetap ada walaupun perusahaan menggunakan internet.",
            "Benar: Internet menyediakan konektivitas global yang mempercepat komunikasi dan koordinasi logistik antar mitra rantai pasokan.",
            "Salah: Internet membantu menjaga standar dan ketepatan pengiriman, bukan mengurangi kualitas produk."
          ],
          "options": [
            "Menghapus kebutuhan distributor",
            "Menghilangkan perbedaan hukum antar negara",
            "Mempercepat koordinasi logistik dan komunikasi",
            "Mengurangi kualitas produk"
          ]
        },
        {
          "id": 11,
          "code": "ent-11",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Salah satu tantangan rantai pasokan global adalah",
          "answer": 3,
          "explain": "Rantai pasokan global menghadapi tantangan jarak geografis yang lebih jauh, perbedaan zona waktu, bahasa, budaya, serta perbedaan standar kinerja, regulasi, dan hukum antar negara. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 11)",
          "optionExplain": [
            "Salah: Ketersediaan data yang seragam adalah kondisi ideal yang justru sulit dicapai dalam rantai pasokan global.",
            "Salah: Akses informasi pelanggan di berbagai negara sering berbeda akibat infrastruktur dan regulasi lokal.",
            "Salah: Koordinasi pemasok global biasanya tersebar di banyak negara, bukan terpusat secara sederhana.",
            "Benar: Perbedaan standar kinerja, peraturan pemerintah, dan hukum di tiap negara merupakan tantangan nyata rantai pasokan global."
          ],
          "options": [
            "Ketersediaan data yang seragam",
            "Akses informasi pelanggan yang identik",
            "Koordinasi pemasok yang terpusat",
            "Perbedaan standar kinerja dan hukum antar negara"
          ]
        },
        {
          "id": 12,
          "code": "ent-12",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Nilai bisnis utama dari SCM adalah",
          "answer": 1,
          "explain": "Menurut Laudon Bab 9, nilai bisnis utama SCM meliputi pencocokan pasokan dengan permintaan, pengurangan tingkat persediaan, peningkatan layanan pengiriman, percepatan waktu produk ke pasar (time to market), serta pemanfaatan aset yang lebih efisien. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 12)",
          "optionExplain": [
            "Salah: SCM justru membantu mengurangi kebutuhan gudang dan stok berlebih, bukan menambah jumlah gudang.",
            "Benar: SCM mempercepat peluncuran dan pengiriman produk ke pasar serta meningkatkan efisiensi penggunaan aset perusahaan.",
            "Salah: SCM memperkuat kolaborasi dan integrasi dengan pemasok, bukan menghapus hubungan dengan mereka.",
            "Salah: Tujuan SCM adalah menekan biaya rantai pasokan dan logistik, bukan menambahnya."
          ],
          "options": [
            "Menambah jumlah gudang",
            "Meningkatkan kecepatan produk ke pasar dan efisiensi aset",
            "Menghapus hubungan dengan pemasok",
            "Menambah biaya logistik"
          ]
        },
        {
          "id": 13,
          "code": "ent-13",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "CRM membantu perusahaan mencapai",
          "answer": 3,
          "explain": "Customer Relationship Management (CRM) menangkap dan mengintegrasikan data pelanggan dari seluruh organisasi untuk membangun kedekatan hubungan dengan pelanggan (customer intimacy) melalui layanan dan penawaran yang lebih tepat sasaran. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 13)",
          "optionExplain": [
            "Salah: Pengurangan tenaga kerja bukan tujuan utama sistem CRM.",
            "Salah: Efisiensi produksi lebih banyak dicapai melalui sistem ERP dan manufaktur, bukan CRM.",
            "Salah: Otomasi rantai pasokan merupakan fokus utama sistem SCM.",
            "Benar: CRM dirancang untuk memahami pelanggan secara menyeluruh demi mencapai customer intimacy."
          ],
          "options": [
            "Pengurangan tenaga kerja",
            "Efisiensi produksi",
            "Otomasi rantai pasokan",
            "Kedekatan hubungan dengan pelanggan (customer intimacy)"
          ]
        },
        {
          "id": 14,
          "code": "ent-14",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "CRM mengumpulkan data pelanggan dari",
          "answer": 2,
          "explain": "Sistem CRM mengumpulkan dan mengkonsolidasikan data pelanggan dari semua titik kontak (touch points) di seluruh organisasi, termasuk telepon, email, situs web, media sosial, penjualan langsung, dan layanan purna jual. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 14)",
          "optionExplain": [
            "Salah: Layanan purna jual hanyalah salah satu dari banyak titik kontak pelanggan.",
            "Salah: Sistem keuangan hanya mencatat aspek penagihan atau pembayaran, bukan seluruh interaksi pelanggan.",
            "Benar: CRM menyatukan data dari seluruh titik kontak organisasi untuk memberikan pandangan tunggal terhadap pelanggan.",
            "Salah: Bagian pemasaran hanya mencakup sebagian interaksi pelanggan sebelum dan saat kampanye."
          ],
          "options": [
            "Hanya dari layanan purna jual",
            "Hanya dari sistem keuangan",
            "Semua titik kontak di organisasi",
            "Hanya dari bagian pemasaran"
          ]
        },
        {
          "id": 15,
          "code": "ent-15",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "CRM operasional difokuskan pada",
          "answer": 1,
          "explain": "CRM operasional (operational CRM) mencakup aplikasi yang berhadapan langsung dengan pelanggan (customer-facing applications), seperti otomasi tenaga penjualan, dukungan pusat panggilan dan layanan pelanggan, serta otomasi pemasaran. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 15)",
          "optionExplain": [
            "Salah: Analisis data pelanggan untuk menemukan pola dan tren merupakan fungsi CRM analitik.",
            "Benar: CRM operasional berfokus pada proses dan aplikasi yang berinteraksi langsung dengan pelanggan.",
            "Salah: Manajemen inventori termasuk ranah sistem ERP dan SCM.",
            "Salah: Manajemen keuangan merupakan modul akuntansi dan keuangan pada ERP."
          ],
          "options": [
            "Analisis data pelanggan untuk tren",
            "Aktivitas yang langsung berhubungan dengan pelanggan",
            "Manajemen inventori",
            "Manajemen keuangan"
          ]
        },
        {
          "id": 16,
          "code": "ent-16",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "CRM analitik digunakan untuk",
          "answer": 2,
          "explain": "CRM analitik (analytical CRM) menganalisis data pelanggan yang dikumpulkan oleh CRM operasional menggunakan data warehouse dan alat analisis untuk meningkatkan kinerja bisnis, termasuk menghitung Customer Lifetime Value (CLTV). (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 16)",
          "optionExplain": [
            "Salah: Penyimpanan transaksi keuangan dilakukan oleh sistem TPS dan modul keuangan ERP.",
            "Salah: CRM analitik tidak bertujuan menambah jumlah karyawan.",
            "Benar: Salah satu keluaran penting CRM analitik adalah perhitungan nilai seumur hidup pelanggan (CLTV) guna menilai profitabilitas pelanggan.",
            "Salah: CRM analitik justru memanfaatkan data historis pelanggan untuk analisis jangka panjang, bukan menghapusnya."
          ],
          "options": [
            "Menyimpan transaksi keuangan",
            "Meningkatkan jumlah karyawan",
            "Menganalisis data pelanggan untuk menemukan nilai seumur hidup pelanggan (CLTV)",
            "Menghapus data pelanggan lama"
          ]
        },
        {
          "id": 17,
          "code": "ent-17",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Salah satu modul umum dalam CRM adalah",
          "answer": 2,
          "explain": "Tiga modul utama yang umum terdapat dalam paket perangkat lunak CRM adalah otomasi tenaga penjualan (Sales Force Automation / SFA), layanan pelanggan (Customer Service), dan pemasaran (Marketing). (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 17)",
          "optionExplain": [
            "Salah: Perencanaan produksi merupakan bagian dari modul manufaktur ERP atau SCM.",
            "Salah: Manajemen stok bahan baku termasuk fungsi SCM dan modul inventori ERP.",
            "Benar: Sales Force Automation (SFA) membantu staf penjualan mengelola prospek, kontak, dan peluang penjualan dalam CRM.",
            "Salah: Manajemen gudang merupakan bagian dari sistem eksekusi rantai pasokan (SCM)."
          ],
          "options": [
            "Perencanaan produksi",
            "Manajemen stok bahan baku",
            "Otomasi tenaga penjualan (Sales Force Automation)",
            "Manajemen gudang"
          ]
        },
        {
          "id": 18,
          "code": "ent-18",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Partner Relationship Management (PRM) dalam CRM berfungsi untuk",
          "answer": 2,
          "explain": "Partner Relationship Management (PRM) menggunakan data, perangkat, dan sistem yang serupa dengan CRM untuk meningkatkan kolaborasi antara perusahaan dan mitra penjualannya (seperti distributor atau agen), termasuk mengintegrasikan informasi dan menilai kinerja mitra. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 18)",
          "optionExplain": [
            "Salah: Penanganan transaksi keuangan umum merupakan tugas modul keuangan ERP.",
            "Salah: Pelatihan karyawan internal dikelola melalui Employee Relationship Management (ERM) atau sistem SDM.",
            "Benar: PRM membantu perusahaan berkolaborasi dengan mitra penjualan, berbagi informasi pelanggan, dan mengevaluasi kinerja mitra.",
            "Salah: Pengelolaan hubungan dengan pemasok bahan baku merupakan bagian dari hulu SCM, bukan PRM dalam CRM."
          ],
          "options": [
            "Menangani transaksi keuangan",
            "Mengatur pelatihan internal",
            "Mengintegrasikan dan menilai kinerja mitra bisnis",
            "Mengatur hubungan dengan pemasok bahan baku"
          ]
        },
        {
          "id": 19,
          "code": "ent-19",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Employee Relationship Management (ERM) dalam CRM digunakan untuk",
          "answer": 0,
          "explain": "Employee Relationship Management (ERM) berkaitan dengan pengelolaan isu-isu karyawan yang terkait erat dengan CRM, seperti penetapan tujuan, manajemen kinerja karyawan, kompensasi berbasis kinerja, dan pelatihan karyawan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 19)",
          "optionExplain": [
            "Benar: ERM berfokus pada manajemen kinerja, penetapan target, kompensasi, dan pelatihan karyawan.",
            "Salah: Hubungan antar pelanggan biasanya difasilitasi melalui komunitas pelanggan atau social CRM, bukan ERM.",
            "Salah: Pengaturan rantai pasokan merupakan fungsi sistem SCM.",
            "Salah: Pengelolaan anggaran produksi merupakan fungsi keuangan dan perencanaan manufaktur."
          ],
          "options": [
            "Mengelola kinerja dan pelatihan karyawan",
            "Mengatur hubungan antar pelanggan",
            "Mengatur rantai pasokan",
            "Mengelola anggaran produksi"
          ]
        },
        {
          "id": 20,
          "code": "ent-20",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Nilai bisnis dari CRM adalah",
          "answer": 1,
          "explain": "Nilai bisnis CRM meliputi peningkatan kepuasan pelanggan, penurunan biaya pemasaran langsung, pemasaran yang lebih efektif, biaya perolehan dan retensi pelanggan yang lebih rendah, serta peningkatan pendapatan dan loyalitas pelanggan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 20)",
          "optionExplain": [
            "Salah: CRM justru bertujuan meningkatkan kepuasan pelanggan, bukan menurunkannya.",
            "Benar: CRM meningkatkan loyalitas pelanggan serta membuat kampanye pemasaran lebih tepat sasaran dan efisien.",
            "Salah: CRM membantu mempertahankan dan menambah pelanggan yang menguntungkan, bukan mengurangi jumlah pelanggan.",
            "Salah: CRM mengefisienkan biaya pemasaran dan promosi, tetapi tidak menghapus seluruh biaya promosi."
          ],
          "options": [
            "Menurunkan kepuasan pelanggan",
            "Meningkatkan loyalitas pelanggan dan efisiensi pemasaran",
            "Mengurangi jumlah pelanggan",
            "Menghapus semua biaya promosi"
          ]
        },
        {
          "id": 21,
          "code": "ent-21",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Churn rate digunakan untuk mengukur",
          "answer": 2,
          "explain": "Churn rate adalah indikator dalam CRM yang mengukur jumlah atau persentase pelanggan yang berhenti menggunakan atau membeli produk dan layanan perusahaan dalam periode tertentu. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 21)",
          "optionExplain": [
            "Salah: Jumlah pelanggan baru diukur melalui tingkat akuisisi pelanggan (customer acquisition), bukan churn rate.",
            "Salah: Pertumbuhan karyawan berkaitan dengan manajemen SDM, bukan metrik churn rate pelanggan.",
            "Benar: Churn rate mengukur tingkat pelanggan yang berhenti berlangganan atau berhenti membeli dari perusahaan.",
            "Salah: Pendapatan per pelanggan berkaitan dengan metrik seperti ARPU atau CLTV, bukan churn rate."
          ],
          "options": [
            "Jumlah pelanggan baru",
            "Tingkat pertumbuhan karyawan",
            "Pelanggan yang berhenti menggunakan produk",
            "Pendapatan per pelanggan"
          ]
        },
        {
          "id": 22,
          "code": "ent-22",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Tantangan utama dalam implementasi aplikasi enterprise adalah",
          "answer": 0,
          "explain": "Implementasi aplikasi enterprise sangat menantang karena membutuhkan biaya pembelian dan penerapan yang sangat besar, perubahan teknologi yang mendalam, serta perubahan mendasar pada proses bisnis dan organisasi. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 22)",
          "optionExplain": [
            "Benar: Biaya tinggi serta kebutuhan perubahan teknologi, proses bisnis, dan budaya organisasi adalah tantangan utama aplikasi enterprise.",
            "Salah: Aplikasi enterprise justru memerlukan pelatihan karyawan secara intensif agar sistem digunakan dengan benar.",
            "Salah: Implementasi aplikasi enterprise umumnya memakan waktu lama dan berbiaya besar, bukan cepat dan murah.",
            "Salah: Penerapan sistem enterprise memerlukan perencanaan, migrasi data, dan adaptasi bertahap, bukan proses instan."
          ],
          "options": [
            "Biaya tinggi serta perubahan teknologi dan organisasi",
            "Tidak memerlukan pelatihan karyawan",
            "Proses yang cepat dan murah",
            "Implementasi yang instan"
          ]
        },
        {
          "id": 23,
          "code": "ent-23",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Salah satu faktor penghambat implementasi ERP adalah",
          "answer": 2,
          "explain": "Salah satu tantangan dan hambatan implementasi ERP menurut Laudon Bab 9 adalah biaya peralihan (switching costs) yang tinggi dan ketergantungan pada satu vendor perangkat lunak untuk pemeliharaan dan pembaruan sistem. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 23)",
          "optionExplain": [
            "Salah: Perusahaan menerapkan ERP justru karena membutuhkan integrasi lintas fungsi.",
            "Salah: Kesiapan organisasi yang tinggi merupakan faktor pendukung keberhasilan, bukan penghambat.",
            "Benar: Ketergantungan pada vendor perangkat lunak (vendor lock-in) dan tingginya switching costs menjadi penghambat dan risiko utama ERP.",
            "Salah: Standarisasi data yang baik justru mempermudah implementasi ERP."
          ],
          "options": [
            "Tidak adanya kebutuhan integrasi",
            "Kesiapan organisasi yang tinggi",
            "Ketergantungan pada vendor perangkat lunak",
            "Standarisasi data yang baik"
          ]
        },
        {
          "id": 24,
          "code": "ent-24",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Teknologi cloud-based ERP memberi keuntungan karena",
          "answer": 0,
          "explain": "Cloud-based ERP memberikan keuntungan berupa pengurangan biaya investasi perangkat keras dan infrastruktur lokal, kemudahan akses dari berbagai lokasi melalui internet, serta fleksibilitas penskalaan bagi perusahaan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 24)",
          "optionExplain": [
            "Benar: ERP berbasis cloud menurunkan biaya infrastruktur di lokasi dan memudahkan akses pengguna secara luas.",
            "Salah: Instalasi besar di lokasi (on-premise) justru dihindari dengan penggunaan cloud-based ERP.",
            "Salah: Cloud ERP justru sangat mendukung kolaborasi jarak jauh lintas lokasi.",
            "Salah: Layanan cloud umumnya lebih fleksibel terhadap perubahan kapasitas dan pembaruan dibandingkan instalasi lokal tradisional."
          ],
          "options": [
            "Mengurangi biaya infrastruktur dan meningkatkan aksesibilitas",
            "Memerlukan instalasi besar di lokasi",
            "Tidak mendukung kolaborasi jarak jauh",
            "Tidak fleksibel terhadap perubahan"
          ]
        },
        {
          "id": 25,
          "code": "ent-25",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Next-generation enterprise applications berfokus pada",
          "answer": 0,
          "explain": "Next-generation enterprise applications berfokus menjadikan aplikasi enterprise lebih fleksibel, berbasis web, mampu berintegrasi dengan sistem lain melalui cloud dan layanan web, serta mendukung platform mobile dan social CRM. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 25)",
          "optionExplain": [
            "Benar: Aplikasi enterprise generasi berikutnya menekankan integrasi berbasis web, komputasi cloud, dan dukungan perangkat mobile.",
            "Salah: Modul CRM justru diperluas dengan fitur sosial dan analitik, bukan dihapus.",
            "Salah: Aplikasi generasi baru bersifat lebih terbuka dan terotomatisasi, bukan tertutup dan manual.",
            "Salah: Peningkatan stok dan gudang bukan tujuan aplikasi enterprise modern."
          ],
          "options": [
            "Integrasi berbasis web, cloud, dan platform mobile",
            "Penghapusan modul CRM",
            "Sistem tertutup dan manual",
            "Peningkatan stok dan gudang"
          ]
        },
        {
          "id": 26,
          "code": "ent-26",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Konsep Social CRM mengacu pada",
          "answer": 2,
          "explain": "Social CRM menggabungkan perangkat lunak CRM dengan teknologi jejaring sosial sehingga perusahaan dapat memantau percakapan publik, mengumpulkan wawasan pelanggan, dan berinteraksi langsung dengan pelanggan melalui media sosial. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 26)",
          "optionExplain": [
            "Salah: Pelatihan karyawan tidak menjadi definisi utama Social CRM.",
            "Salah: Social CRM justru memperkaya data pelanggan dari interaksi online, bukan menghapusnya.",
            "Benar: Social CRM memanfaatkan media sosial untuk memantau sentimen, terhubung, dan berinteraksi dengan pelanggan.",
            "Salah: Pengelolaan inventori adalah fungsi SCM dan ERP, bukan Social CRM."
          ],
          "options": [
            "Pelatihan karyawan menggunakan sosial media",
            "Menghapus semua data pelanggan online",
            "Penggunaan media sosial untuk memantau dan berinteraksi dengan pelanggan",
            "Pengelolaan inventori di media sosial"
          ]
        },
        {
          "id": 27,
          "code": "ent-27",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Integrasi Business Intelligence dalam aplikasi enterprise bertujuan untuk",
          "answer": 1,
          "explain": "Integrasi Business Intelligence (BI) ke dalam aplikasi enterprise memungkinkan manajer memperoleh pelaporan yang fleksibel, analisis ad-hoc, dasbor interaktif, dan visualisasi data secara dinamis dari data enterprise. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 27)",
          "optionExplain": [
            "Salah: BI memanfaatkan data historis dan terkini untuk analisis, bukan untuk menghapus data lama.",
            "Benar: Integrasi BI menyediakan kemampuan analisis data dinamis dan laporan fleksibel untuk mendukung keputusan.",
            "Salah: BI justru mempermudah dan memperluas akses manajer terhadap informasi yang relevan.",
            "Salah: BI melengkapi CRM dengan kemampuan analitis, bukan menggantikan fungsi CRM."
          ],
          "options": [
            "Menghapus data lama",
            "Menyediakan analisis data dinamis dan laporan fleksibel",
            "Membatasi akses manajer terhadap data",
            "Mengganti fungsi CRM"
          ]
        },
        {
          "id": 28,
          "code": "ent-28",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Salah satu contoh penggunaan ERP dalam kehidupan nyata adalah",
          "answer": 1,
          "explain": "Dalam buku Laudon Bab 9, Avon dicontohkan menggunakan perangkat lunak enterprise dan manufaktur/rantai pasokan (termasuk JDA Manufacturing) untuk mengendalikan serta menyelaraskan operasional rantai pasokannya secara global. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 28)",
          "optionExplain": [
            "Salah: Pengelolaan gudang secara manual bukan merupakan contoh penggunaan sistem ERP.",
            "Benar: Penggunaan JDA Manufacturing oleh Avon merupakan contoh nyata penerapan sistem enterprise untuk mengelola rantai pasokan.",
            "Salah: Pembelian langsung dari pabrik adalah model saluran penjualan, bukan contoh penggunaan ERP.",
            "Salah: Pencatatan inventori dengan spreadsheet terpisah tidak mencerminkan sistem ERP yang terintegrasi."
          ],
          "options": [
            "Perusahaan mengelola gudang secara manual",
            "Avon menggunakan JDA Manufacturing untuk mengendalikan rantai pasokan",
            "Pelanggan membeli produk langsung dari pabrik",
            "Staf menggunakan spreadsheet untuk mencatat inventori"
          ]
        },
        {
          "id": 29,
          "code": "ent-29",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Dalam studi kasus Kenya Airways, penerapan CRM membantu perusahaan",
          "answer": 3,
          "explain": "Dalam studi kasus Kenya Airways (Laudon Bab 9), penerapan sistem CRM berbasis cloud membantu maskapai mengintegrasikan data pelanggan, merespons keluhan dan permintaan lebih cepat, serta meningkatkan efisiensi operasional layanan. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 29)",
          "optionExplain": [
            "Salah: Penerapan CRM justru memperkuat layanan pelanggan, bukan menghapusnya.",
            "Salah: CRM mendukung dan mengoptimalkan proses penjualan, bukan menghilangkannya.",
            "Salah: Tujuan CRM adalah meningkatkan layanan dan loyalitas penumpang, bukan mengurangi jumlah penerbangan.",
            "Benar: CRM membantu Kenya Airways mempererat hubungan pelanggan sekaligus meningkatkan efisiensi operasional."
          ],
          "options": [
            "Menghapus layanan pelanggan",
            "Menghilangkan sistem penjualan",
            "Mengurangi jumlah penerbangan",
            "Meningkatkan hubungan pelanggan dan efisiensi operasional"
          ]
        },
        {
          "id": 30,
          "code": "ent-30",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sistem enterprise berperan penting dalam mencapai operational excellence karena",
          "answer": 0,
          "explain": "Sistem enterprise mendukung pencapaian operational excellence karena menyatukan data lintas departemen sehingga alur kerja lebih efisien, biaya operasional turun, dan manajer dapat mengambil keputusan secara cepat berbasis data akurat. (Sumber: Latihan Soal K8 - Aplikasi Enterprise (Study with Edu) No. 30)",
          "optionExplain": [
            "Benar: Informasi terintegrasi meningkatkan efisiensi proses bisnis serta mempercepat pengambilan keputusan yang tepat.",
            "Salah: Sistem enterprise mengoptimalkan proses produksi, bukan menghapusnya.",
            "Salah: Sistem enterprise memperlancar koordinasi dan komunikasi antar divisi, bukan menghambatnya.",
            "Salah: Sistem enterprise justru menstandarkan dan memanfaatkan data secara menyeluruh, bukan mengurangi kebutuhan data."
          ],
          "options": [
            "Menyediakan informasi terintegrasi untuk efisiensi dan keputusan cepat",
            "Menghapus semua proses produksi",
            "Menghambat komunikasi antar divisi",
            "Mengurangi kebutuhan data"
          ]
        },
        {
          "id": 31,
          "code": "ent-31",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Kompleksitas dan skala dari rantai pasokan meningkat ketika perusahaan-perusahaan:",
          "answer": 1,
          "explain": "Sesuai test bank Laudon Bab 9, kompleksitas dan skala rantai pasokan meningkat ketika perusahaan mengembangkan produk dan layanan yang memerlukan koordinasi dengan banyak perusahaan serta pemasok lain di berbagai tingkatan. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 1)",
          "optionExplain": [
            "Salah: Globalisasi memang menambah tantangan geografis, tetapi menurut kunci Laudon pemicu langsung peningkatan kompleksitas dan skala pada soal ini adalah koordinasi dengan banyak perusahaan dan pemasok.",
            "Benar: Mengembangkan produk dan layanan yang harus berkoordinasi dengan banyak perusahaan dan pemasok secara langsung memperbesar skala dan kompleksitas rantai pasokan.",
            "Salah: Mengelola sendiri fungsi pengadaan, manufaktur, dan distribusi secara internal justru menyederhanakan koordinasi antarperusahaan.",
            "Salah: Alih daya tenaga kerja saja tidak otomatis menjelaskan perluasan jaringan banyak perusahaan dan pemasok dalam pengembangan produk.",
            "Salah: Memodifikasi alur kerja agar sesuai sistem SCM dilakukan untuk menyederhanakan dan mengelola rantai pasokan, bukan memperumitnya."
          ],
          "options": [
            "bergerak menuju globalisasi.",
            "mengembangkan produk dan layanan yang berkoordinasi dengan banyak perusahaan dan pemasok.",
            "mengelola sendiri fungsi pengadaan, manufaktur, dan distribusi.",
            "mengalihdayakan lebih banyak tenaga kerja.",
            "memodifikasi alur kerja mereka yang ada untuk mematuhi sistem manajemen rantai pasokan."
          ]
        },
        {
          "id": 32,
          "code": "ent-32",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Yang manakah dari berikut ini yang TIDAK benar mengenai sistem-sistem enterprise?",
          "answer": 2,
          "explain": "Pernyataan yang TIDAK benar adalah bahwa perangkat lunak enterprise dibangun untuk meniru praktik bisnis unik perusahaan. Sebaliknya, perangkat lunak enterprise dibangun berdasarkan ribuan proses bisnis standar yang mencerminkan praktik terbaik industri (best practices). (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 2)",
          "optionExplain": [
            "Salah: Pernyataan ini benar karena sistem enterprise memang dilengkapi alat analitis untuk mengevaluasi kinerja organisasi secara keseluruhan.",
            "Salah: Pernyataan ini benar karena sistem enterprise menerapkan definisi dan format data yang terstandardisasi di seluruh perusahaan.",
            "Benar: Pernyataan ini TIDAK benar karena perangkat lunak enterprise tidak dirancang untuk meniru praktik unik perusahaan; perusahaanlah yang umumnya harus menyesuaikan prosesnya dengan best practices perangkat lunak.",
            "Salah: Pernyataan ini benar karena sistem enterprise menyediakan informasi lintas perusahaan untuk membantu manajer membuat keputusan yang lebih baik.",
            "Salah: Pernyataan ini benar karena integrasi data memungkinkan perusahaan merespons permintaan informasi atau pesanan pelanggan dengan cepat."
          ],
          "options": [
            "Perangkat lunak enterprise mencakup alat-alat analitis untuk mengevaluasi kinerja organisasi secara keseluruhan.",
            "Data sistem enterprise memiliki definisi dan format yang terstandardisasi yang diterima oleh seluruh organisasi.",
            "Perangkat lunak enterprise secara khusus dibangun untuk memungkinkan perusahaan meniru praktik bisnis unik mereka.",
            "Sistem enterprise menyediakan informasi seluruh perusahaan untuk membantu manajer membuat keputusan yang lebih baik.",
            "Sistem enterprise membantu perusahaan merespons dengan cepat permintaan pelanggan akan informasi atau produk."
          ]
        },
        {
          "id": 33,
          "code": "ent-33",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Mengapa menimbun stok berlebih di gudang bukanlah merupakan solusi yang efektif untuk masalah ketersediaan yang rendah?",
          "answer": 3,
          "explain": "Menurut Laudon Bab 9, menimbun persediaan berlebih di gudang (sebagai stok pengaman berlebihan) bukanlah solusi efektif untuk masalah ketersediaan yang rendah karena hal tersebut secara langsung meningkatkan biaya persediaan (penyimpanan, modal tertahan, dan risiko usang). (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 3)",
          "optionExplain": [
            "Salah: Meskipun tidak mempercepat inovasi produk, alasan utama dalam Laudon mengapa overstocking tidak efektif adalah lonjakan biaya persediaan.",
            "Salah: Masalah utama overstocking adalah pada biaya penyimpanan barang jadi atau stok, bukan sekadar penggunaan bahan baku.",
            "Salah: Biaya penjualan berkaitan dengan aktivitas pemasaran dan tenaga penjual, bukan dampak langsung dari menimbun stok di gudang.",
            "Benar: Menimbun stok berlebih di gudang menyebabkan biaya persediaan (inventory costs) membengkak secara signifikan.",
            "Salah: Menimbun stok justru dimaksudkan untuk menaikkan fill rate, namun caranya tidak efisien karena menaikkan biaya persediaan."
          ],
          "options": [
            "Hal itu tidak mempercepat waktu produk ke pasar.",
            "Hal itu merupakan penggunaan bahan baku yang tidak efisien.",
            "Hal itu meningkatkan biaya penjualan.",
            "Hal itu meningkatkan biaya persediaan.",
            "Hal itu menurunkan tingkat pemenuhan pesanan (fill rate)."
          ]
        },
        {
          "id": 34,
          "code": "ent-34",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Perangkat lunak enterprise dibangun di sekitar ribuan proses bisnis yang telah ditentukan sebelumnya yang mencerminkan:",
          "answer": 3,
          "explain": "Perangkat lunak enterprise dibangun di sekitar ribuan proses bisnis yang telah ditentukan sebelumnya yang mencerminkan praktik-praktik terbaik (best practices), yakni cara paling berhasil di suatu industri untuk mencapai tujuan bisnis secara konsisten dan efektif. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 4)",
          "optionExplain": [
            "Salah: Analisis alur kerja adalah metode evaluasi proses, bukan isi dari proses bisnis bawaan perangkat lunak enterprise.",
            "Salah: Budaya perusahaan bersifat unik untuk tiap organisasi, sedangkan perangkat lunak enterprise bersifat standar.",
            "Salah: Struktur organisasi perusahaan berbeda-beda dan tidak menjadi dasar bawaan ribuan proses dalam paket ERP.",
            "Benar: Ribuan proses bisnis bawaan dalam perangkat lunak enterprise mencerminkan best practices di industri.",
            "Salah: Tujuan industri terlalu umum dan bukan istilah yang digunakan Laudon untuk proses bawaan perangkat lunak enterprise."
          ],
          "options": [
            "analisis alur kerja yang mutakhir.",
            "budaya perusahaan.",
            "organisasi perusahaan.",
            "praktik-praktik terbaik (best practices).",
            "tujuan-tujuan industri."
          ]
        },
        {
          "id": 35,
          "code": "ent-35",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sistem-sistem yang memungkinkan sebuah perusahaan untuk menghasilkan perkiraan permintaan untuk sebuah produk dan untuk menyusun rencana pengadaan dan manufaktur untuk produk tersebut paling tepat menggambarkan sistem ______ rantai pasokan.",
          "answer": 1,
          "explain": "Supply chain planning systems (sistem perencanaan rantai pasokan) memungkinkan perusahaan memodelkan rantai pasokan, menghasilkan perkiraan permintaan (demand forecasts), serta menyusun rencana pengadaan dan manufaktur produk. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 5)",
          "optionExplain": [
            "Salah: Perencanaan permintaan adalah salah satu fungsi di dalam sistem perencanaan, bukan nama kategori utamanya.",
            "Benar: Sistem perencanaan (planning) rantai pasokan bertugas membuat peramalan permintaan serta rencana pengadaan dan produksi.",
            "Salah: Optimasi merupakan tujuan atau teknik di dalam perencanaan, bukan kategori sistem rantai pasokan menurut Laudon.",
            "Salah: Sistem eksekusi (execution) mengelola aliran fisik produk melalui gudang dan pusat distribusi, bukan menyusun peramalan dan rencana produksi.",
            "Salah: Pengiriman adalah bagian dari tahap eksekusi, bukan kategori utama untuk peramalan permintaan dan manufaktur."
          ],
          "options": [
            "permintaan (demand)",
            "perencanaan (planning)",
            "optimasi (optimization)",
            "eksekusi (execution)",
            "pengiriman (delivery)"
          ]
        },
        {
          "id": 36,
          "code": "ent-36",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Ketika menyesuaikan suatu aspek tertentu dari sebuah sistem dengan cara perusahaan menjalankan bisnisnya, perangkat lunak enterprise dapat menyediakan bagi perusahaan:",
          "answer": 4,
          "explain": "Menurut Laudon Bab 9, jika perusahaan perlu menyesuaikan aspek tertentu dari perangkat lunak enterprise dengan cara kerja bisnisnya, perangkat lunak menyediakan tabel-tabel konfigurasi (configuration tables) agar penyesuaian dilakukan tanpa mengubah kode program inti. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 6)",
          "optionExplain": [
            "Salah: Plug-in kustom bukan mekanisme standar yang disebutkan Laudon untuk menyesuaikan parameter proses bisnis dalam ERP.",
            "Salah: Middleware digunakan untuk menghubungkan aplikasi yang berbeda, bukan untuk menyesuaikan aturan proses di dalam paket ERP.",
            "Salah: Layanan web (Web services) dipakai untuk integrasi antar sistem melalui internet, bukan konfigurasi internal proses ERP.",
            "Salah: Kamus data mendefinisikan struktur dan arti elemen data, bukan mengatur penyesuaian proses bisnis.",
            "Benar: Configuration tables memungkinkan perusahaan menyesuaikan aspek tertentu dari perangkat lunak enterprise dengan praktik bisnisnya."
          ],
          "options": [
            "plug-in yang dikustomisasi.",
            "middleware.",
            "layanan web (Web services).",
            "kamus data (data dictionary).",
            "tabel-tabel konfigurasi (configuration tables)."
          ]
        },
        {
          "id": 37,
          "code": "ent-37",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Untuk mencapai manfaat yang maksimal dari sebuah paket perangkat lunak enterprise, sebuah bisnis:",
          "answer": 1,
          "explain": "Untuk memperoleh manfaat maksimal dari paket perangkat lunak enterprise, perusahaan harus mengubah cara kerjanya agar sesuai dengan proses bisnis best practices bawaan perangkat lunak, bukan memaksakan kustomisasi besar-besaran pada perangkat lunak. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 7)",
          "optionExplain": [
            "Salah: Mempertahankan banyak sistem lama (legacy) justru menghambat integrasi penuh dari sistem enterprise.",
            "Benar: Mengubah proses bisnis perusahaan agar selaras dengan proses bawaan perangkat lunak memberikan manfaat efisiensi dan integrasi paling maksimal.",
            "Salah: Hampir tidak ada paket ERP standar yang seratus persen cocok dengan seluruh proses lama tanpa penyesuaian cara kerja.",
            "Salah: Mengustomisasi perangkat lunak secara luas sangat mahal, menurunkan kinerja, dan merusak integrasi informasi.",
            "Salah: Menggunakan sebagian kecil proses saja akan membuat manfaat integrasi menyeluruh dari sistem enterprise tidak tercapai."
          ],
          "options": [
            "mempertahankan sistem lama (legacy) yang paling cocok bekerja dengan perangkat lunak tersebut.",
            "mengubah cara kerjanya agar sesuai dengan proses bisnis perangkat lunak tersebut.",
            "hanya memilih perangkat lunak yang paling cocok dengan proses bisnisnya yang sudah ada.",
            "mengustomisasi perangkat lunak agar sesuai dengan semua proses bisnisnya.",
            "hanya menggunakan proses-proses di dalam perangkat lunak yang sesuai dengan proses miliknya sendiri."
          ]
        },
        {
          "id": 38,
          "code": "ent-38",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sebuah jaringan dari organisasi-organisasi dan proses-proses bisnis untuk mengadakan bahan baku, mengubah bahan-bahan tersebut menjadi produk setengah jadi dan produk jadi, serta mendistribusikan produk jadi kepada pelanggan disebut sebagai:",
          "answer": 3,
          "explain": "Rantai pasokan (supply chain) adalah jaringan organisasi dan proses bisnis untuk mengadakan bahan baku, mengubahnya menjadi produk setengah jadi dan produk jadi, serta mendistribusikan produk jadi tersebut kepada pelanggan. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 8)",
          "optionExplain": [
            "Salah: Rantai nilai (value chain) memandang perusahaan sebagai rangkaian aktivitas primer dan pendukung yang menambah nilai, bukan jaringan pengadaan-distribusi lintas organisasi.",
            "Salah: Sistem informasi adalah kumpulan komponen pengolah data menjadi informasi, bukan jaringan fisik pengadaan dan distribusi barang.",
            "Salah: Saluran distribusi hanya mencakup bagian hilir penyaluran produk ke konsumen, tidak mencakup pengadaan bahan baku dan manufaktur.",
            "Benar: Definisi tersebut adalah definisi baku rantai pasokan (supply chain) dalam Laudon Bab 9.",
            "Salah: Saluran pemasaran berfokus pada promosi dan penjualan produk ke pasar, bukan keseluruhan proses dari bahan baku hingga distribusi."
          ],
          "options": [
            "rantai nilai (value chain).",
            "sistem informasi.",
            "saluran distribusi.",
            "rantai pasokan (supply chain).",
            "saluran pemasaran."
          ]
        },
        {
          "id": 39,
          "code": "ent-39",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sebuah distorsi dari informasi mengenai permintaan untuk sebuah produk ketika informasi tersebut berpindah dari satu entitas ke entitas berikutnya di sepanjang rantai pasokan disebut sebagai efek ______.",
          "answer": 3,
          "explain": "Efek cambuk (bullwhip effect) adalah distorsi informasi permintaan produk yang semakin membesar ketika informasi bergerak dari satu entitas ke entitas lain dari hilir ke hulu di sepanjang rantai pasokan. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 9)",
          "optionExplain": [
            "Salah: Efek pusaran air (whirlpool) bukan istilah dalam manajemen rantai pasokan.",
            "Salah: Difraksi adalah istilah fisika gelombang, bukan fenomena distorsi permintaan.",
            "Salah: Efek riak (ripple) tidak digunakan oleh Laudon untuk menyebut distorsi informasi permintaan rantai pasokan.",
            "Benar: Efek cambuk (bullwhip effect) menggambarkan pembesaran distorsi informasi permintaan di sepanjang rantai pasokan.",
            "Salah: Efek jaringan (network effect) berkaitan dengan peningkatan nilai jaringan saat jumlah penggunanya bertambah."
          ],
          "options": [
            "pusaran air (whirlpool)",
            "difraksi (diffraction)",
            "riak (ripple)",
            "cambuk (bullwhip)",
            "jaringan (network)"
          ]
        },
        {
          "id": 40,
          "code": "ent-40",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Anda telah diminta untuk mengimplementasikan perangkat lunak enterprise untuk sebuah produsen peralatan dapur. Apakah langkah pertama yang harus Anda ambil?",
          "answer": 3,
          "explain": "Sesuai Laudon Bab 9, saat mengimplementasikan perangkat lunak enterprise, langkah pertama yang harus dilakukan perusahaan adalah memilih fungsi-fungsi dari sistem yang ingin digunakan, baru kemudian memetakan proses bisnis perusahaan ke proses bisnis bawaan perangkat lunak. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 11)",
          "optionExplain": [
            "Salah: Memetakan proses bisnis perusahaan ke proses bisnis perangkat lunak adalah langkah kedua setelah memilih fungsi sistem yang ingin digunakan.",
            "Salah: Arah pemetaannya terbalik dan juga bukan langkah pertama dalam prosedur Laudon.",
            "Salah: Langkah pertama menurut Laudon bukan sekadar memilih proses untuk diotomatisasi, melainkan memilih fungsi-fungsi sistem enterprise yang akan dipakai.",
            "Benar: Dalam Laudon Bab 9, langkah pertama implementasi perangkat lunak enterprise adalah memilih fungsi-fungsi sistem yang ingin digunakan.",
            "Salah: Menulis ulang perangkat lunak sangat tidak disarankan karena mahal, kompleks, dan merusak integrasi."
          ],
          "options": [
            "Memetakan proses bisnis perusahaan ke proses bisnis perangkat lunak.",
            "Memetakan proses bisnis perangkat lunak ke proses bisnis perusahaan.",
            "Memilih proses-proses bisnis yang ingin Anda otomatisasi.",
            "Memilih fungsi-fungsi dari sistem yang ingin Anda gunakan.",
            "Menulis ulang perangkat lunak untuk mendukung cara kerja proses bisnis perusahaan."
          ]
        },
        {
          "id": 41,
          "code": "ent-41",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Jika para produsen memiliki informasi yang sempurna, mereka dapat mengimplementasikan sebuah:",
          "answer": 0,
          "explain": "Dalam Laudon Bab 9 dijelaskan bahwa apabila produsen memiliki informasi yang sempurna mengenai kapan komponen dibutuhkan dan kapan produk terjual, mereka dapat menjalankan strategi just-in-time sehingga komponen datang tepat waktu tanpa perlu menumpuk persediaan. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 12)",
          "optionExplain": [
            "Benar: Informasi yang sempurna memungkinkan penerapan strategi just-in-time untuk meminimalkan persediaan secara optimal.",
            "Salah: Istilah strategi tanpa gesekan (frictionless) bukan istilah yang digunakan Laudon untuk kondisi ini.",
            "Salah: Strategi yang dirampingkan (streamlined) bukan istilah baku yang dimaksud Laudon.",
            "Salah: Bullwhip justru merupakan masalah distorsi akibat informasi yang tidak sempurna, bukan strategi.",
            "Salah: Strategi hiper-efisien bukan istilah standar dalam pembahasan SCM Laudon."
          ],
          "options": [
            "strategi just-in-time.",
            "strategi tanpa gesekan (frictionless).",
            "strategi yang dirampingkan (streamlined).",
            "strategi bullwhip.",
            "strategi hiper-efisien."
          ]
        },
        {
          "id": 42,
          "code": "ent-42",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Para pemasok dari sebuah perusahaan, pemasok dari para pemasok tersebut, dan proses-proses untuk mengelola hubungan dengan mereka adalah merupakan:",
          "answer": 3,
          "explain": "Bagian hulu (upstream) dari rantai pasokan mencakup para pemasok perusahaan, pemasok dari pemasok tersebut (pemasok tingkat lanjut), serta proses-proses untuk mengelola hubungan dengan mereka. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 13)",
          "optionExplain": [
            "Salah: Istilah rantai pasokan eksternal terlalu umum karena mencakup baik sisi pemasok (hulu) maupun sisi distributor/pelanggan (hilir).",
            "Salah: Bagian tengah (onstream) bukan klasifikasi baku bagian rantai pasokan dalam Laudon.",
            "Salah: Rantai pasokan internal milik pemasok hanya merujuk pada proses di dalam perusahaan pemasok itu sendiri.",
            "Benar: Upstream supply chain adalah bagian hulu yang melibatkan pemasok, sub-pemasok, dan pengelolaan hubungan dengan mereka.",
            "Salah: Bagian hilir (downstream) melibatkan organisasi dan proses distribusi produk ke pelanggan akhir."
          ],
          "options": [
            "rantai pasokan eksternal.",
            "bagian tengah (onstream) dari rantai pasokan.",
            "rantai pasokan internal milik pemasok.",
            "bagian hulu (upstream) dari rantai pasokan.",
            "bagian hilir (downstream) dari rantai pasokan."
          ]
        },
        {
          "id": 43,
          "code": "ent-43",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Yang manakah dari berikut ini solusi tradisional yang memungkinkan para produsen untuk menghadapi ketidakpastian di dalam rantai pasokan?",
          "answer": 2,
          "explain": "Secara tradisional, karena tidak memiliki informasi yang sempurna, produsen mengatasi ketidakpastian dalam rantai pasokan dengan menyimpan persediaan berlebih di gudang yang disebut stok pengaman (safety stock). (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 14)",
          "optionExplain": [
            "Salah: Perencanaan permintaan adalah pendekatan modern berbasis sistem informasi SCM, bukan solusi tradisional.",
            "Salah: Pengisian ulang berkelanjutan (continuous replenishment) merupakan praktik modern berbasis berbagi data real-time.",
            "Benar: Stok pengaman (safety stock) adalah penyangga tradisional yang digunakan produsen untuk meredam ketidakpastian pasokan dan permintaan.",
            "Salah: Informasi yang sempurna adalah kondisi ideal yang tidak tersedia pada rantai pasokan tradisional.",
            "Salah: Strategi just-in-time adalah pendekatan modern yang justru berupaya mengurangi ketergantungan pada stok pengaman."
          ],
          "options": [
            "perencanaan permintaan",
            "pengisian ulang berkelanjutan",
            "stok pengaman (safety stock)",
            "informasi yang sempurna",
            "strategi-strategi just-in-time"
          ]
        },
        {
          "id": 44,
          "code": "ent-44",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Organisasi-organisasi dan proses-proses dari sebuah perusahaan untuk mendistribusikan dan mengirimkan produk kepada pelanggan akhir adalah merupakan:",
          "answer": 2,
          "explain": "Bagian hilir (downstream) dari rantai pasokan terdiri atas organisasi-organisasi dan proses-proses yang mendistribusikan serta mengirimkan produk jadi kepada pelanggan akhir. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 15)",
          "optionExplain": [
            "Salah: Rantai pasokan internal milik pemasok berada di sisi hulu sebelum bahan masuk ke perusahaan.",
            "Salah: Bagian hulu (upstream) berkaitan dengan pemasok dan pengadaan bahan baku.",
            "Benar: Bagian hilir (downstream) mencakup saluran distribusi dan pengiriman produk kepada pelanggan akhir.",
            "Salah: Rantai pasokan eksternal mencakup hulu sekaligus hilir sehingga kurang spesifik.",
            "Salah: Bagian tengah (onstream) bukan istilah standar dalam pembagian rantai pasokan Laudon."
          ],
          "options": [
            "rantai pasokan internal milik pemasok.",
            "bagian hulu (upstream) dari rantai pasokan.",
            "bagian hilir (downstream) dari rantai pasokan.",
            "rantai pasokan eksternal.",
            "bagian tengah (onstream) dari rantai pasokan."
          ]
        },
        {
          "id": 45,
          "code": "ent-45",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Perangkat lunak rantai pasokan dapat diklasifikasikan sebagai sistem _____ rantai pasokan atau sistem _____ rantai pasokan.",
          "answer": 0,
          "explain": "Menurut Laudon Bab 9, perangkat lunak manajemen rantai pasokan diklasifikasikan menjadi dua kategori utama, yaitu sistem perencanaan rantai pasokan (supply chain planning systems) dan sistem eksekusi rantai pasokan (supply chain execution systems). (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 16)",
          "optionExplain": [
            "Benar: Perangkat lunak SCM terbagi menjadi sistem perencanaan (planning) dan sistem eksekusi (execution).",
            "Salah: Dorong (push) dan tarik (pull) adalah model operasional rantai pasokan, bukan klasifikasi perangkat lunak SCM.",
            "Salah: Permintaan dan berkelanjutan bukan dua kategori perangkat lunak rantai pasokan.",
            "Salah: Pemeliharaan dan pengembangan merupakan istilah siklus hidup perangkat lunak, bukan kategori SCM.",
            "Salah: Hulu dan hilir adalah bagian dari struktur rantai pasokan, bukan klasifikasi perangkat lunak SCM."
          ],
          "options": [
            "perencanaan; eksekusi",
            "dorong; tarik",
            "permintaan; berkelanjutan",
            "pemeliharaan; pengembangan",
            "hulu; hilir"
          ]
        },
        {
          "id": 46,
          "code": "ent-46",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sebuah sistem penjadwalan untuk meminimalkan persediaan dengan membuat komponen-komponen tiba tepat pada saat dibutuhkan dan barang jadi dikirim segera setelah keluar dari lini perakitan paling tepat menggambarkan sebuah strategi ______.",
          "answer": 3,
          "explain": "Strategi just-in-time (JIT) adalah sistem penjadwalan yang meminimalkan persediaan dengan memastikan komponen tiba tepat pada saat dibutuhkan untuk perakitan dan barang jadi langsung dikirim begitu keluar dari lini produksi. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 17)",
          "optionExplain": [
            "Salah: Stok pengaman justru menyimpan persediaan cadangan ekstra, berlawanan dengan prinsip meminimalkan persediaan.",
            "Salah: Bullwhip adalah efek distorsi informasi permintaan, bukan sistem penjadwalan.",
            "Salah: Tanpa gesekan (frictionless) bukan nama strategi penjadwalan persediaan ini.",
            "Benar: Deskripsi tersebut merupakan definisi tepat dari strategi just-in-time dalam Laudon Bab 9.",
            "Salah: Dirampingkan (streamlined) bukan istilah baku untuk sistem penjadwalan komponen tepat waktu tersebut."
          ],
          "options": [
            "stok pengaman (safety stock)",
            "bullwhip",
            "tanpa gesekan (frictionless)",
            "just-in-time",
            "dirampingkan (streamlined)"
          ]
        },
        {
          "id": 47,
          "code": "ent-47",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Komponen-komponen atau bagian-bagian dari produk jadi disebut sebagai:",
          "answer": 3,
          "explain": "Dalam alur rantai pasokan Laudon Bab 9, bahan baku diolah menjadi komponen atau bagian dari produk jadi yang disebut produk setengah jadi (intermediate products), sebelum akhirnya dirakit menjadi produk jadi (finished products). (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 18)",
          "optionExplain": [
            "Salah: Bahan baku (raw materials) adalah material mentah sebelum diolah menjadi komponen atau bagian produk.",
            "Salah: Produk sekunder bukan istilah yang digunakan Laudon untuk komponen produk jadi.",
            "Salah: Produk pertengahan rantai bukan istilah baku dalam literatur rantai pasokan Laudon.",
            "Benar: Komponen atau bagian yang membentuk produk jadi disebut produk setengah jadi (intermediate products)."
          ],
          "options": [
            "bahan baku (raw materials).",
            "produk sekunder.",
            "produk pertengahan rantai.",
            "produk setengah jadi (intermediate products)."
          ]
        },
        {
          "id": 48,
          "code": "ent-48",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sebuah rangkaian modul perangkat lunak terintegrasi untuk keuangan dan akuntansi, sumber daya manusia, manufaktur dan produksi, serta penjualan dan pemasaran yang memungkinkan data digunakan oleh berbagai fungsi dan proses bisnis paling tepat menggambarkan:",
          "answer": 2,
          "explain": "Sistem ERP (Enterprise Resource Planning) adalah rangkaian modul perangkat lunak terintegrasi untuk keuangan dan akuntansi, SDM, manufaktur dan produksi, serta penjualan dan pemasaran yang berbagi satu basis data terpusat untuk berbagai fungsi bisnis. (Sumber: Kuis 3 SI 2025 (Quiz 3 LMS, diterjemahkan dari bahasa Inggris) No. 19)",
          "optionExplain": [
            "Salah: Perangkat lunak manajemen proses (BPM) berfokus pada perancangan dan perbaikan alur proses, bukan paket modul fungsional terintegrasi.",
            "Salah: Perangkat lunak aplikasi terlalu umum dan dapat merujuk pada program apa pun seperti pengolah kata atau spreadsheet.",
            "Benar: Sistem ERP mengintegrasikan modul keuangan, SDM, manufaktur, serta penjualan dan pemasaran dalam satu basis data bersama.",
            "Salah: Sistem SCM berfokus mengelola aliran bahan, informasi, dan produk lintas pemasok hingga pelanggan, bukan seluruh fungsi internal seperti SDM dan akuntansi.",
            "Salah: Groupware adalah perangkat lunak kolaborasi tim (seperti email atau kalender bersama), bukan sistem integrasi fungsi bisnis enterprise."
          ],
          "options": [
            "perangkat lunak manajemen proses.",
            "perangkat lunak aplikasi.",
            "sistem ERP.",
            "sistem manajemen rantai pasokan.",
            "groupware."
          ]
        },
        {
          "id": 49,
          "code": "ent-49",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Sistem-sistem yang mengelola aliran dari produk-produk melalui pusat distribusi dan gudang-gudang untuk memastikan bahwa produk-produk tersebut dikirimkan ke lokasi yang benar dengan cara yang paling efisien adalah merupakan sistem-sistem rantai pasok yang manakah dari berikut ini?",
          "answer": 3,
          "explain": "Supply chain execution systems (sistem eksekusi rantai pasokan) mengelola aliran fisik produk melalui pusat distribusi dan gudang untuk memastikan produk dikirim ke lokasi yang tepat dengan cara paling efisien. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 9)",
          "optionExplain": [
            "Salah: Hulu (upstream) adalah bagian jaringan pemasok, bukan kategori perangkat lunak pengelola aliran gudang dan distribusi.",
            "Salah: Permintaan (demand) berkaitan dengan peramalan kebutuhan pelanggan pada tahap perencanaan.",
            "Salah: Analitis (analytical) adalah kategori dalam CRM, bukan kategori perangkat lunak SCM.",
            "Benar: Sistem eksekusi (execution) rantai pasokan melacak status fisik barang, pengelolaan gudang, transportasi, dan pengiriman ke tujuan.",
            "Salah: Sistem perencanaan (planning) berfokus pada pemodelan, peramalan permintaan, dan penyusunan rencana produksi."
          ],
          "options": [
            "hulu (upstream)",
            "permintaan (demand)",
            "analitis (analytical)",
            "eksekusi (execution)",
            "perencanaan (planning)"
          ]
        },
        {
          "id": 50,
          "code": "ent-50",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Di dalam sebuah model yang berbasis-tarik (pull-based), yang manakah dari berikut ini yang memicu kejadian-kejadian di dalam rantai pasokan?",
          "answer": 1,
          "explain": "Dalam model berbasis tarik (pull-based model atau build-to-order), pesanan aktual pelanggan atau pembelian nyata di titik penjualan memicu kejadian-kejadian di seluruh rantai pasokan, mulai dari pengiriman hingga produksi dan pengadaan komponen. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 9)",
          "optionExplain": [
            "Salah: Perkiraan permintaan terbaik (best guesses) memicu produksi pada model berbasis dorong (push-based), bukan pull-based.",
            "Benar: Pesanan aktual pelanggan menjadi pemicu utama aliran produksi dan pasokan dalam model pull-based.",
            "Salah: Kapasitas gudang pemasok merupakan batasan sumber daya, bukan pemicu permintaan pada model pull.",
            "Salah: Jadwal produksi induk berbasis prediksi adalah ciri khas model push-based.",
            "Salah: Tingkat stok pengaman digunakan sebagai penyangga ketidakpastian, bukan pemicu utama model pull-based."
          ],
          "options": [
            "perkiraan permintaan terbaik",
            "pesanan aktual pelanggan",
            "kapasitas gudang pemasok",
            "jadwal produksi induk",
            "tingkat stok pengaman"
          ]
        },
        {
          "id": 51,
          "code": "ent-51",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Internet dan teknologi internet memungkinkan untuk sebuah perpindahan dari rantai-rantai pasok yang sekuensial menuju kepada rantai-rantai pasok yang:",
          "answer": 4,
          "explain": "Menurut Laudon Bab 9, internet dan teknologi internet memungkinkan pergeseran dari rantai pasokan sekuensial (di mana informasi dan barang mengalir langkah demi langkah) menuju rantai pasokan konkuren (concurrent supply chains), di mana informasi mengalir serentak ke berbagai arah di antara seluruh anggota jaringan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 9)",
          "optionExplain": [
            "Salah: Rantai pasokan linear sama sifatnya dengan rantai pasokan sekuensial tradisional yang ingin ditinggalkan.",
            "Salah: Internet justru membuat koordinasi rantai pasokan lebih terbuka dan terhubung, bukan tertutup.",
            "Salah: Internet mendukung pergeseran ke arah model berbasis tarik (pull-based), bukan kembali ke berbasis dorong.",
            "Salah: Walaupun jaringan tersebar, istilah spesifik dalam Laudon Bab 9 untuk lawan dari sekuensial adalah konkuren (concurrent).",
            "Benar: Teknologi internet memungkinkan rantai pasokan konkuren (concurrent) di mana seluruh mitra menerima dan merespons informasi secara bersamaan."
          ],
          "options": [
            "linear",
            "tertutup",
            "berbasis-dorong",
            "terdesentralisasi",
            "konkuren (concurrent)"
          ]
        },
        {
          "id": 52,
          "code": "ent-52",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Total biaya dari rantai pasokan dapat merupakan hingga sebesar berapa persen dari anggaran operasional sebuah perusahaan di banyak industri?",
          "answer": 0,
          "explain": "Laudon Bab 9 menyebutkan bahwa total biaya rantai pasokan mewakili porsi terbesar dari beban operasional banyak bisnis, dan di beberapa industri biayanya dapat mencapai hingga 75 persen dari total anggaran operasional perusahaan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 9)",
          "optionExplain": [
            "Benar: Menurut Laudon Bab 9, total biaya rantai pasokan di banyak industri dapat mencapai hingga 75 persen dari anggaran operasional.",
            "Salah: Angka 25 persen adalah perkiraan kerugian akibat inefisiensi rantai pasokan (sekitar 25 persen dari biaya operasional), bukan total biaya rantai pasokan.",
            "Salah: Angka 90 persen melebihi angka rujukan yang tercantum dalam buku Laudon Bab 9.",
            "Salah: Angka 10 persen terlalu kecil dibanding porsi riil biaya rantai pasokan dalam anggaran operasional.",
            "Salah: Angka 50 persen lebih rendah daripada batas atas 75 persen yang disebut dalam Laudon Bab 9."
          ],
          "options": [
            "75 persen",
            "25 persen",
            "90 persen",
            "10 persen",
            "50 persen"
          ]
        },
        {
          "id": 53,
          "code": "ent-53",
          "type": "pg",
          "bab": "8",
          "points": 1,
          "q": "Semua dari berikut ini adalah merupakan aplikasi-aplikasi CRM operasional, KECUALI:",
          "answer": 3,
          "explain": "CRM operasional mencakup aplikasi yang berhadapan langsung dengan pelanggan, yaitu dukungan pusat panggilan, otomasi pemasaran, otomasi tenaga penjualan, dan manajemen layanan pelanggan. Sementara itu, perhitungan nilai seumur hidup pelanggan (CLTV) merupakan keluaran dari CRM analitik. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 9)",
          "optionExplain": [
            "Salah: Dukungan pusat panggilan (call center support) adalah bagian dari CRM operasional karena langsung melayani pelanggan.",
            "Salah: Otomasi pemasaran (marketing automation) merupakan bagian dari CRM operasional.",
            "Salah: Otomasi tenaga penjualan (Sales Force Automation) adalah modul inti CRM operasional.",
            "Benar: Perhitungan nilai seumur hidup pelanggan (CLTV) termasuk CRM analitik, bukan CRM operasional.",
            "Salah: Manajemen layanan pelanggan (customer service) adalah aplikasi CRM operasional yang berinteraksi langsung dengan pelanggan."
          ],
          "options": [
            "dukungan pusat panggilan",
            "otomasi pemasaran",
            "otomasi tenaga penjualan",
            "perhitungan nilai seumur hidup pelanggan",
            "manajemen layanan pelanggan"
          ]
        },
        {
          "id": 54,
          "code": "ent-55",
          "type": "bs",
          "bab": "8",
          "points": 1,
          "q": "Menurut buku, kustomisasi besar-besaran pada perangkat lunak enterprise disarankan agar perangkat lunak meniru proses bisnis unik perusahaan.",
          "answer": false,
          "explain": "Pernyataan tersebut salah. Menurut Laudon Bab 9, kustomisasi besar-besaran pada perangkat lunak enterprise justru sangat tidak disarankan karena memakan biaya tinggi, menurunkan kinerja sistem, menyulitkan pembaruan (upgrade), dan merusak integrasi informasi. Perusahaan disarankan menyesuaikan proses bisnisnya dengan best practices perangkat lunak dan hanya memakai tabel konfigurasi untuk penyesuaian terbatas. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 9)",
          "optionExplain": {
            "true": "Salah: Buku Laudon justru memperingatkan agar perusahaan menghindari kustomisasi besar-besaran terhadap kode perangkat lunak enterprise karena berisiko merusak integrasi dan kinerja sistem.",
            "false": "Benar: Perusahaan disarankan mengubah cara kerjanya mengikuti praktik terbaik (best practices) bawaan perangkat lunak enterprise, bukan melakukan kustomisasi besar-besaran."
          }
        },
        {
          "id": 55,
          "code": "ecom-01",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "E-commerce dapat didefinisikan sebagai",
          "answer": 3,
          "explain": "Menurut Laudon Bab 10, e-commerce adalah penggunaan internet, World Wide Web (web), serta aplikasi dan peramban seluler (mobile apps and browsers) untuk melakukan transaksi bisnis secara digital antarorganisasi maupun individu. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 1)",
          "optionExplain": [
            "Salah: Media komunikasi internal perusahaan lebih mengacu pada intranet atau sistem kolaborasi internal, bukan definisi e-commerce.",
            "Salah: Sistem manajemen pelanggan berbasis desktop merujuk pada perangkat lunak CRM lokal, bukan e-commerce.",
            "Salah: Pertukaran data memakai fax bukan merupakan transaksi berbasis internet dan web.",
            "Benar: E-commerce secara tepat didefinisikan sebagai penggunaan internet dan web untuk melaksanakan transaksi bisnis."
          ],
          "options": [
            "Media komunikasi internal perusahaan",
            "Sistem manajemen pelanggan berbasis desktop",
            "Pertukaran data antarperusahaan menggunakan fax",
            "Penggunaan internet dan web untuk melakukan transaksi bisnis"
          ]
        },
        {
          "id": 56,
          "code": "ecom-02",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Salah satu ciri utama e-commerce adalah ubiquity, yang berarti",
          "answer": 3,
          "explain": "Ubiquity (ketersediaan di mana-mana) adalah salah satu dari delapan fitur unik teknologi e-commerce yang berarti teknologi internet dan web tersedia hampir di mana saja dan kapan saja, sehingga pasar menjadi ruang virtual (marketspace) yang terlepas dari batas lokasi fisik dan jam buka. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 2)",
          "optionExplain": [
            "Salah: Pembatasan transaksi pada lokasi tertentu merupakan ciri pasar fisik tradisional, kebalikan dari ubiquity.",
            "Salah: E-commerce berlaku baik untuk produk fisik maupun produk dan layanan digital.",
            "Salah: Standar teknologi yang berbeda antarperusahaan bertentangan dengan fitur universal standards, bukan makna ubiquity.",
            "Benar: Ubiquity menciptakan marketspace virtual yang memungkinkan transaksi dilakukan dari mana saja dan kapan saja."
          ],
          "options": [
            "Transaksi hanya dapat dilakukan di lokasi tertentu",
            "Hanya berlaku untuk produk fisik",
            "Setiap perusahaan memiliki standar teknologi berbeda",
            "Pasar menjadi virtual dan transaksi dapat dilakukan di mana saja"
          ]
        },
        {
          "id": 57,
          "code": "ecom-03",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Fitur global reach dalam e-commerce berarti",
          "answer": 1,
          "explain": "Global reach (jangkauan global) berarti teknologi e-commerce memungkinkan transaksi komersial melintasi batas budaya, wilayah, dan negara dengan lebih mudah serta berbiaya jauh lebih efisien dibandingkan perdagangan tradisional. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 3)",
          "optionExplain": [
            "Salah: E-commerce dilakukan secara daring tanpa mensyaratkan pertemuan tatap muka.",
            "Benar: Global reach memungkinkan bisnis dan transaksi menjangkau pelanggan melintasi batas negara dan budaya.",
            "Salah: E-commerce dapat dimanfaatkan oleh usaha kecil, menengah, maupun perusahaan besar.",
            "Salah: Menjangkau pelanggan lokal saja bertentangan dengan konsep jangkauan global."
          ],
          "options": [
            "Transaksi harus dilakukan secara tatap muka",
            "Transaksi dapat melintasi batas negara dan budaya",
            "Sistem hanya digunakan untuk perusahaan besar",
            "Bisnis hanya dapat menjangkau pelanggan lokal"
          ]
        },
        {
          "id": 58,
          "code": "ecom-04",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Universal standards dalam konteks e-commerce menunjukkan bahwa",
          "answer": 3,
          "explain": "Universal standards (standar universal) berarti standar teknis internet dan e-commerce digunakan bersama secara global di seluruh dunia, sehingga menurunkan biaya masuk pasar bagi pedagang serta menekan biaya pencarian bagi konsumen. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 4)",
          "optionExplain": [
            "Salah: Standar universal berkaitan dengan protokol teknis komunikasi (seperti TCP/IP dan HTTP), bukan keseragaman desain tampilan situs web.",
            "Salah: Sistem tertutup per perusahaan justru bertentangan dengan konsep standar universal yang terbuka.",
            "Salah: Internet tidak memakai protokol terpisah untuk tiap negara, melainkan satu standar teknis bersama.",
            "Benar: Universal standards menunjukkan bahwa internet menggunakan satu set standar teknologi yang sama di seluruh dunia."
          ],
          "options": [
            "Semua situs web memiliki tampilan seragam",
            "Perusahaan membuat sistem tertutup untuk keamanan",
            "Setiap negara memiliki protokol web sendiri",
            "Internet menggunakan satu set standar teknologi yang sama"
          ]
        },
        {
          "id": 59,
          "code": "ecom-05",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Kemampuan e-commerce untuk menampilkan video, audio, dan teks disebut",
          "answer": 2,
          "explain": "Richness (kekayaan informasi) merujuk pada kompleksitas dan isi suatu pesan. Melalui web, e-commerce mampu menyampaikan pesan pemasaran yang kaya dengan memadukan video, audio, dan teks sekaligus kepada audiens luas. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 5)",
          "optionExplain": [
            "Salah: Information density merujuk pada total jumlah dan kualitas informasi yang tersedia bagi seluruh peserta pasar, bukan format multimedia pesan.",
            "Salah: Customization merujuk pada penyesuaian produk atau layanan sesuai preferensi individu pengguna.",
            "Benar: Richness adalah kemampuan e-commerce menampilkan pesan kaya multimedia seperti video, audio, dan teks.",
            "Salah: Interaktivitas adalah kemampuan komunikasi dua arah antara pedagang dan konsumen."
          ],
          "options": [
            "Information density",
            "Customization",
            "Richness",
            "Interaktivitas"
          ]
        },
        {
          "id": 60,
          "code": "ecom-06",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Information density dalam pasar digital menyebabkan",
          "answer": 2,
          "explain": "Information density (kepadatan informasi) meningkatkan total jumlah dan kualitas informasi yang tersedia secara murah bagi pembeli dan penjual. Dampaknya adalah meningkatnya transparansi harga (price transparency) dan transparansi biaya (cost transparency), sekaligus memungkinkan diskriminasi harga oleh pedagang. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 6)",
          "optionExplain": [
            "Salah: Information density justru membuat informasi lebih melimpah, akurat, dan cepat diakses.",
            "Salah: Ketersediaan informasi yang lebih baik meningkatkan efisiensi transaksi, bukan menurunkannya.",
            "Benar: Tingginya kepadatan informasi membuat pembeli lebih mudah membandingkan harga dan mengetahui struktur biaya sehingga transparansi meningkat.",
            "Salah: Informasi yang lebih rinci justru memudahkan pembeli membandingkan dan membedakan produk."
          ],
          "options": [
            "Informasi menjadi lebih lambat diakses",
            "Penurunan efisiensi transaksi",
            "Transparansi harga dan biaya menjadi lebih tinggi",
            "Kesulitan membedakan produk"
          ]
        },
        {
          "id": 61,
          "code": "ecom-07",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Personalization dan customization dalam e-commerce berfungsi untuk",
          "answer": 1,
          "explain": "Personalization memungkinkan pedagang menargetkan pesan pemasaran ke individu tertentu berdasarkan nama, minat, dan riwayat pembelian, sedangkan customization memungkinkan perubahan produk atau layanan yang dikirimkan berdasarkan preferensi pengguna. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 7)",
          "optionExplain": [
            "Salah: Personalization dan customization justru memperluas penyesuaian variasi penawaran sesuai kebutuhan pengguna.",
            "Benar: Keduanya berfungsi menyesuaikan pesan pemasaran maupun produk dan layanan berdasarkan preferensi masing-masing pengguna.",
            "Salah: Keduanya melengkapi pengalaman pelanggan secara digital, bukan bertujuan mengganti semua interaksi manusia.",
            "Salah: Fitur ini justru membutuhkan dan memanfaatkan data preferensi pelanggan, bukan menghapusnya."
          ],
          "options": [
            "Membatasi variasi produk",
            "Menyesuaikan pesan atau produk berdasarkan preferensi pengguna",
            "Mengganti semua interaksi manusia",
            "Menghapus data pelanggan"
          ]
        },
        {
          "id": 62,
          "code": "ecom-08",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Salah satu dampak dari disintermediation adalah",
          "answer": 3,
          "explain": "Disintermediation adalah penghapusan organisasi atau lapisan proses bisnis perantara (seperti distributor dan pengecer) dalam rantai distribusi. Dengan menjual langsung ke konsumen, produsen dapat menekan biaya distribusi sehingga harga produk bagi konsumen menjadi lebih rendah. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 8)",
          "optionExplain": [
            "Salah: Disintermediation berfokus pada pemangkasan jalur perantara distribusi, bukan peningkatan biaya promosi.",
            "Salah: Penambahan jumlah perantara merupakan kebalikan dari disintermediation.",
            "Salah: Pemangkasan jalur perantara umumnya justru memperpendek dan mempercepat distribusi.",
            "Benar: Penghapusan perantara memangkas margin dan biaya distribusi sehingga harga ke konsumen dapat turun."
          ],
          "options": [
            "Peningkatan biaya promosi",
            "Bertambahnya jumlah perantara dalam rantai distribusi",
            "Keterlambatan pengiriman produk ke pelanggan",
            "Penurunan harga karena penghapusan perantara"
          ]
        },
        {
          "id": 63,
          "code": "ecom-09",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Barang digital memiliki karakteristik bahwa",
          "answer": 2,
          "explain": "Menurut Laudon Bab 10, barang digital (digital goods) seperti musik, film, perangkat lunak, dan e-book memiliki karakteristik biaya produksi unit pertama yang sangat tinggi (mencakup hampir seluruh biaya produk), sementara biaya marjinal untuk memproduksi dan mendistribusikan unit tambahan hampir nol. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 9)",
          "optionExplain": [
            "Salah: Biaya produksi unit pertama barang digital justru sangat besar (seperti biaya produksi film atau pengembangan perangkat lunak).",
            "Salah: Ciri utama barang digital adalah dapat dikirimkan langsung melalui jaringan digital seperti internet.",
            "Benar: Hampir seluruh biaya barang digital terletak pada produksi unit pertama, sedangkan biaya duplikasi berikutnya mendekati nol.",
            "Salah: Barang digital sangat mudah diduplikasi dengan kualitas identik dan biaya hampir nol."
          ],
          "options": [
            "Biaya produksi unit pertama sangat kecil",
            "Tidak dapat dikirim melalui jaringan digital",
            "Biaya produksi unit pertama mencakup hampir seluruh biaya produk",
            "Tidak dapat diduplikasi"
          ]
        },
        {
          "id": 64,
          "code": "ecom-10",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Industri yang paling terdampak oleh digital goods adalah",
          "answer": 2,
          "explain": "Industri musik, penerbitan (buku, koran, majalah), film, perangkat lunak, dan media digital merupakan sektor yang paling terdampak oleh barang digital karena produknya dapat sepenuhnya didigitalisasi dan didistribusikan melalui internet. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 10)",
          "optionExplain": [
            "Salah: Energi dan pertambangan menghasilkan komoditas fisik yang tidak dapat dikirimkan sebagai barang digital.",
            "Salah: Transportasi dan logistik tetap menangani perpindahan barang atau manusia secara fisik.",
            "Benar: Industri musik, penerbitan, dan media digital mengalami perubahan model bisnis paling besar akibat kemunculan digital goods.",
            "Salah: Pertanian dan konstruksi menghasilkan produk dan infrastruktur fisik, bukan barang digital."
          ],
          "options": [
            "Energi dan pertambangan",
            "Transportasi dan logistik",
            "Musik, penerbitan, dan media digital",
            "Pertanian dan konstruksi"
          ]
        },
        {
          "id": 65,
          "code": "ecom-11",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Contoh model e-commerce Business-to-Consumer (B2C) adalah",
          "answer": 1,
          "explain": "Business-to-Consumer (B2C) e-commerce melibatkan penjualan produk dan layanan secara ritel dari perusahaan langsung kepada pembeli individu melalui internet, misalnya belanja buku atau elektronik di toko daring. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 11)",
          "optionExplain": [
            "Salah: Pelanggan menjual barang bekas ke pelanggan lain di eBay adalah contoh Consumer-to-Consumer (C2C).",
            "Benar: Perusahaan yang menjual produk langsung kepada konsumen individu melalui situs web adalah model B2C.",
            "Salah: Transaksi bahan baku antar dua perusahaan termasuk model Business-to-Business (B2B).",
            "Salah: Pemrosesan faktur internal merupakan proses bisnis internal perusahaan, bukan transaksi B2C."
          ],
          "options": [
            "Pelanggan menjual barang bekas di eBay",
            "Perusahaan menjual produk langsung ke pelanggan melalui situs web",
            "Dua perusahaan melakukan transaksi bahan baku",
            "Perusahaan memproses faktur internal"
          ]
        },
        {
          "id": 66,
          "code": "ecom-12",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Model Business-to-Business (B2B) terjadi ketika",
          "answer": 2,
          "explain": "Business-to-Business (B2B) e-commerce mencakup penjualan barang dan jasa antarperusahaan (antarbisnis), seperti produsen membeli bahan baku atau komponen dari pemasok melalui platform elektronik. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 12)",
          "optionExplain": [
            "Salah: Konsumen menjual ke bisnis adalah model Consumer-to-Business (C2B), bukan B2B.",
            "Salah: Transaksi perusahaan kepada pegawainya termasuk kategori internal atau B2E, bukan B2B.",
            "Benar: Model B2B terjadi ketika satu perusahaan menjual barang atau jasa kepada perusahaan lain.",
            "Salah: Transaksi antar konsumen merupakan model Consumer-to-Consumer (C2C)."
          ],
          "options": [
            "Konsumen menjual langsung ke bisnis",
            "Perusahaan menjual ke pegawainya",
            "Perusahaan menjual produk ke perusahaan lain",
            "Konsumen membeli dari konsumen lain"
          ]
        },
        {
          "id": 67,
          "code": "ecom-13",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Consumer-to-Consumer (C2C) dapat ditemukan pada platform seperti",
          "answer": 3,
          "explain": "Consumer-to-Consumer (C2C) e-commerce memungkinkan konsumen menjual barang atau jasa langsung kepada konsumen lain dengan bantuan platform pembuat pasar daring seperti eBay atau Craigslist. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 13)",
          "optionExplain": [
            "Salah: Salesforce adalah penyedia perangkat lunak CRM berbasis cloud untuk bisnis (B2B).",
            "Salah: Amazon Business secara khusus dirancang untuk pengadaan dan transaksi antarperusahaan (B2B).",
            "Salah: LinkedIn adalah jejaring profesional dan platform rekrutmen, bukan contoh klasik marketplace C2C seperti eBay.",
            "Benar: eBay adalah contoh klasik platform C2C tempat konsumen melelang dan menjual barang langsung ke konsumen lain."
          ],
          "options": [
            "Salesforce",
            "Amazon Business",
            "LinkedIn",
            "eBay"
          ]
        },
        {
          "id": 68,
          "code": "ecom-14",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Model bisnis e-commerce portal berfungsi sebagai",
          "answer": 2,
          "explain": "Menurut Laudon Bab 10, model bisnis portal (seperti Yahoo, MSN, atau Google) menawarkan gerbang awal (entry point) ke web disertai alat pencarian, berita, email, dan layanan terpadu sehingga menjadi tempat utama pengguna memulai aktivitas online. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 14)",
          "optionExplain": [
            "Salah: Sistem periklanan berbasis media sosial merupakan layanan periklanan, bukan definisi model bisnis portal.",
            "Salah: Aplikasi pengatur pembayaran elektronik adalah layanan payment gateway atau dompet digital.",
            "Benar: Portal berfungsi sebagai titik awal utama bagi pengguna saat menjelajah internet untuk mencari informasi, berita, dan layanan.",
            "Salah: Platform penjual musik secara spesifik lebih termasuk content provider atau e-tailer."
          ],
          "options": [
            "Sistem periklanan berbasis media sosial",
            "Aplikasi untuk mengatur pembayaran elektronik",
            "Tempat utama pelanggan memulai aktivitas online untuk menemukan informasi atau layanan",
            "Platform untuk menjual produk musik"
          ]
        },
        {
          "id": 69,
          "code": "ecom-15",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "E-tailer dalam e-commerce mengacu pada",
          "answer": 3,
          "explain": "E-tailer (electronic retailer) adalah toko ritel daring yang menjual produk fisik maupun layanan langsung kepada konsumen individu atau bisnis kecil melalui internet, contohnya Amazon atau Walmart.com. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 15)",
          "optionExplain": [
            "Salah: Layanan transportasi daring lebih tepat dikategorikan sebagai market creator atau service provider.",
            "Salah: Platform berita digital termasuk model bisnis content provider.",
            "Salah: Penyedia layanan digital (seperti penyimpanan cloud atau aplikasi daring) masuk kategori service provider.",
            "Benar: E-tailer adalah pengecer daring yang menjual produk barang dan jasa secara online kepada pelanggan."
          ],
          "options": [
            "Layanan transportasi daring",
            "Platform berita digital",
            "Penyedia layanan digital",
            "Penjual produk barang dan jasa secara online"
          ]
        },
        {
          "id": 70,
          "code": "ecom-16",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Model bisnis transaction broker menghasilkan pendapatan melalui",
          "answer": 0,
          "explain": "Model bisnis transaction broker (seperti E*TRADE atau Expedia) memproses transaksi daring bagi konsumen (misalnya jual beli saham atau pemesanan perjalanan) dan memperoleh pendapatan dari komisi atau biaya atas setiap transaksi yang difasilitasi. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 16)",
          "optionExplain": [
            "Benar: Transaction broker menghasilkan pendapatan berupa biaya atau komisi (transaction fee) dari setiap transaksi yang diproses.",
            "Salah: Penjualan konten eksklusif merupakan sumber pendapatan utama content provider.",
            "Salah: Layanan langganan tahunan lebih umum digunakan pada model subscription content atau service provider.",
            "Salah: Pendapatan utama transaction broker berasal dari komisi transaksi, bukan semata-mata iklan pihak ketiga."
          ],
          "options": [
            "Komisi dari setiap transaksi yang difasilitasi",
            "Penjualan konten eksklusif",
            "Layanan langganan tahunan",
            "Iklan dari pihak ketiga"
          ]
        },
        {
          "id": 71,
          "code": "ecom-17",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Contoh model community provider adalah",
          "answer": 2,
          "explain": "Community provider (penyedia komunitas) menciptakan lingkungan digital tempat orang-orang dengan minat sama dapat berkumpul, berbagi konten, berkomunikasi, dan berinteraksi, contohnya jejaring sosial, situs berbagi video, dan forum seperti Reddit atau Facebook. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 17)",
          "optionExplain": [
            "Salah: Platform cloud computing termasuk kategori service provider.",
            "Salah: Marketplace logistik termasuk kategori market creator atau B2B net marketplace.",
            "Benar: Forum komunitas seperti Reddit dan platform berbagi konten berbasis interaksi pengguna adalah contoh community provider.",
            "Salah: Aplikasi keuangan perbankan merupakan layanan finansial atau transaction broker."
          ],
          "options": [
            "Platform cloud computing",
            "Marketplace logistik",
            "Situs berbagi video dan forum komunitas seperti Reddit",
            "Aplikasi keuangan perbankan"
          ]
        },
        {
          "id": 72,
          "code": "ecom-18",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Model pendapatan freemium berarti",
          "answer": 1,
          "explain": "Model pendapatan freemium (free + premium) menawarkan layanan atau konten dasar secara gratis kepada pengguna, lalu mengenakan biaya langganan atau pembayaran bagi pengguna yang menginginkan fitur lanjutan atau bebas iklan. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 18)",
          "optionExplain": [
            "Salah: Freemium tidak memberikan semua fitur secara gratis tanpa batas, karena fitur lanjutan tetap berbayar.",
            "Benar: Pada model freemium, akses dasar diberikan gratis sementara fitur tambahan atau premium memerlukan pembayaran.",
            "Salah: Layanan yang berbayar sejak awal merupakan model langganan (subscription) atau penjualan biasa, bukan freemium.",
            "Salah: Pendapatan freemium berasal dari konversi pengguna gratis ke paket berbayar, bukan dari donasi sukarela."
          ],
          "options": [
            "Semua layanan gratis tanpa batas",
            "Pengguna mendapat akses dasar gratis dan membayar untuk fitur tambahan",
            "Semua layanan berbayar sejak awal",
            "Penghasilan berasal dari donasi pengguna"
          ]
        },
        {
          "id": 73,
          "code": "ecom-19",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Strategi long tail marketing memungkinkan",
          "answer": 3,
          "explain": "Strategi long tail marketing memanfaatkan rendahnya biaya penyimpanan katalog dan distribusi di internet untuk menjangkau audiens yang sangat luas dengan menjual berbagai produk ceruk (niche) yang permintaannya kecil per item tetapi besar secara agregat, yang tidak ekonomis dipajang di toko fisik. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 19)",
          "optionExplain": [
            "Salah: Fokus hanya pada produk paling populer justru merupakan pendekatan tradisional (head of the curve), bukan long tail.",
            "Salah: Long tail justru mempertahankan dan menjual banyak produk yang jarang laku karena biaya daftarnya sangat rendah di internet.",
            "Salah: Long tail marketing adalah strategi berbasis jangkauan internet, bukan promosi offline.",
            "Benar: Long tail memungkinkan penjualan beragam produk niche yang umumnya tidak tersedia di rak toko fisik."
          ],
          "options": [
            "Perusahaan fokus hanya pada produk populer",
            "Penghapusan semua produk jarang laku",
            "Promosi offline lebih besar daripada online",
            "Penjualan produk niche yang tidak dijual di toko fisik"
          ]
        },
        {
          "id": 74,
          "code": "ecom-20",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Behavioral targeting digunakan untuk",
          "answer": 0,
          "explain": "Behavioral targeting adalah teknik pemasaran digital yang melacak aliran klik (clickstream) dan perilaku penjelajahan pengguna di ribuan situs web untuk memahami minat mereka serta menampilkan iklan yang paling relevan. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 20)",
          "optionExplain": [
            "Benar: Behavioral targeting melacak aktivitas dan perilaku daring pengguna agar iklan yang ditampilkan sesuai minat mereka.",
            "Salah: Penentuan metode pembayaran merupakan bagian dari proses checkout transaksi, bukan behavioral targeting.",
            "Salah: Penentuan harga berbasis lokasi lebih terkait dengan diskriminasi harga geografis atau layanan berbasis lokasi.",
            "Salah: Behavioral targeting justru memanfaatkan cookie dan pelacak untuk mengumpulkan data perilaku, bukan menghapusnya."
          ],
          "options": [
            "Melacak perilaku pengguna untuk menampilkan iklan yang relevan",
            "Menentukan bentuk pembayaran",
            "Menentukan harga berdasarkan lokasi",
            "Menghapus cookie dari browser pengguna"
          ]
        },
        {
          "id": 75,
          "code": "ecom-21",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Salah satu contoh nyata dari social e-commerce adalah",
          "answer": 2,
          "explain": "Social e-commerce adalah perdagangan elektronik yang memanfaatkan jejaring sosial dan interaksi sosial daring, termasuk kolaborasi pembelian, rekomendasi teman, ulasan komunitas, dan fitur belanja langsung di media sosial. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 21)",
          "optionExplain": [
            "Salah: Program afiliasi perusahaan adalah model pendapatan rujukan yang dapat berjalan di luar media sosial.",
            "Salah: Penjualan melalui toko offline adalah perdagangan tradisional, bukan social e-commerce.",
            "Benar: Kolaborasi pembelian (collaborative shopping) dan interaksi jual beli melalui media sosial merupakan contoh nyata social e-commerce.",
            "Salah: Pengiriman manual ke rumah pelanggan adalah proses logistik fisik, bukan contoh social e-commerce."
          ],
          "options": [
            "Program afiliasi perusahaan",
            "Penjualan melalui toko offline",
            "Kolaborasi pembelian melalui media sosial",
            "Pengiriman manual ke rumah pelanggan"
          ]
        },
        {
          "id": 76,
          "code": "ecom-22",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Fitur seperti newsfeed, timeline, dan social sign-on merupakan bagian dari",
          "answer": 1,
          "explain": "Menurut Laudon Bab 10, fitur-fitur seperti newsfeed, timeline, social sign-on, collaborative shopping, dan social search merupakan komponen utama yang mendorong aktivitas social e-commerce. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 22)",
          "optionExplain": [
            "Salah: Enterprise application merujuk pada ERP, SCM, dan CRM skala perusahaan, bukan fitur jejaring sosial seperti newsfeed dan timeline.",
            "Benar: Newsfeed, timeline, dan social sign-on adalah fitur khas yang mendukung keterlibatan pengguna dalam social e-commerce.",
            "Salah: Supply chain management berfokus pada pengadaan, produksi, dan distribusi barang.",
            "Salah: Decision support system adalah sistem pendukung keputusan manajerial, bukan fitur jejaring sosial."
          ],
          "options": [
            "Enterprise application",
            "Social e-commerce",
            "Supply chain management",
            "Decision support system"
          ]
        },
        {
          "id": 77,
          "code": "ecom-23",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Konsep wisdom of crowds pada social commerce berarti",
          "answer": 2,
          "explain": "Wisdom of crowds (kebijaksanaan kerumunan) adalah konsep bahwa sekelompok besar orang dapat membuat keputusan, penilaian, atau rekomendasi yang lebih baik mengenai beragam topik atau produk dibandingkan satu individu atau pakar saja. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 23)",
          "optionExplain": [
            "Salah: Wisdom of crowds justru sangat mengandalkan dan menghimpun pendapat banyak pengguna.",
            "Salah: Keputusan yang dibuat satu pakar tunggal bertentangan dengan prinsip kolektif wisdom of crowds.",
            "Benar: Wisdom of crowds berarti keputusan atau penilaian diambil berdasarkan masukan kolektif dari banyak pengguna.",
            "Salah: Konsep ini membutuhkan umpan balik, peringkat, dan ulasan aktif dari para pengguna."
          ],
          "options": [
            "Semua pendapat pengguna diabaikan",
            "Keputusan bisnis dibuat oleh satu pakar",
            "Keputusan diambil berdasarkan masukan banyak pengguna",
            "Pengguna tidak dapat memberikan umpan balik"
          ]
        },
        {
          "id": 78,
          "code": "ecom-24",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Dalam konteks B2B, Electronic Data Interchange (EDI) digunakan untuk",
          "answer": 3,
          "explain": "Electronic Data Interchange (EDI) dalam e-commerce B2B memungkinkan pertukaran dokumen transaksi bisnis standar (seperti pesanan pembelian, faktur, dan pemberitahuan pengiriman) secara langsung dari komputer ke komputer antara dua organisasi. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 24)",
          "optionExplain": [
            "Salah: Pengiriman surat elektronik antar pelanggan dilakukan dengan email biasa, bukan EDI.",
            "Salah: Layanan pelanggan otomatis merupakan bagian dari CRM atau chatbot layanan.",
            "Salah: Penyimpanan data pelanggan adalah fungsi basis data atau sistem CRM.",
            "Benar: EDI digunakan untuk pertukaran data transaksi bisnis berformat standar secara langsung antar komputer perusahaan."
          ],
          "options": [
            "Mengirim surat elektronik antar pelanggan",
            "Menyediakan layanan pelanggan otomatis",
            "Menyimpan data pelanggan",
            "Pertukaran data transaksi standar antar komputer perusahaan"
          ]
        },
        {
          "id": 79,
          "code": "ecom-25",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Private industrial network (private exchange) adalah",
          "answer": 2,
          "explain": "Private industrial network (sering disebut private exchange) adalah jaringan B2B privat milik satu perusahaan besar yang secara eksklusif menghubungkan perusahaan tersebut dengan pemasok, distributor, dan mitra bisnis utamanya untuk koordinasi rantai pasokan dan kolaborasi. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 25)",
          "optionExplain": [
            "Salah: Situs penjualan ritel termasuk model B2C e-tailer, bukan private industrial network.",
            "Salah: Marketplace publik yang terbuka untuk semua perusahaan merupakan ciri net marketplace atau exchange publik, bukan private exchange.",
            "Benar: Private industrial network adalah platform digital eksklusif milik perusahaan besar yang menghubungkannya dengan pemasok dan mitra terpilih.",
            "Salah: Forum pelanggan merupakan bagian dari community provider atau layanan pelanggan, bukan jaringan B2B privat."
          ],
          "options": [
            "Situs penjualan ritel",
            "Marketplace publik terbuka untuk semua perusahaan",
            "Platform digital eksklusif yang menghubungkan perusahaan besar dengan pemasok dan mitra",
            "Forum pelanggan"
          ]
        },
        {
          "id": 80,
          "code": "ecom-26",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Net marketplace berbeda dari private exchange karena",
          "answer": 2,
          "explain": "Net marketplace (e-hub) berbeda dari private industrial network karena menyediakan satu pasar digital berbasis internet yang mempertemukan banyak pembeli dan banyak penjual sekaligus, serta umumnya dimiliki pihak ketiga atau konsorsium industri. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 26)",
          "optionExplain": [
            "Salah: Net marketplace justru berbasis internet untuk menghubungkan banyak pihak secara daring.",
            "Salah: Pembelian internal di dalam satu perusahaan tidak memerlukan net marketplace.",
            "Benar: Net marketplace menyediakan satu pasar digital bersama bagi banyak pembeli dan banyak penjual, bukan jaringan eksklusif satu perusahaan.",
            "Salah: Net marketplace melibatkan banyak pemasok dan pembeli sekaligus, bukan hanya satu pemasok."
          ],
          "options": [
            "Tidak menggunakan internet",
            "Hanya digunakan untuk pembelian internal",
            "Menyediakan satu pasar digital untuk banyak pembeli dan penjual",
            "Hanya berisi satu pemasok"
          ]
        },
        {
          "id": 81,
          "code": "ecom-27",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Contoh penerapan m-commerce adalah",
          "answer": 3,
          "explain": "Mobile commerce (m-commerce) adalah penggunaan perangkat nirkabel bergerak seperti ponsel pintar dan tablet untuk melakukan transaksi bisnis, membeli produk atau layanan, serta mengakses layanan berbasis lokasi melalui aplikasi seluler atau browser mobile. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 27)",
          "optionExplain": [
            "Salah: Pengiriman barang dengan faktur kertas adalah praktik logistik konvensional, bukan m-commerce.",
            "Salah: Pembayaran memakai cek manual adalah metode pembayaran tradisional non-elektronik.",
            "Salah: Penjualan langsung di toko fisik bukan merupakan transaksi seluler daring.",
            "Benar: Melakukan transaksi belanja melalui aplikasi seluler di ponsel pintar merupakan contoh penerapan m-commerce."
          ],
          "options": [
            "Pengiriman barang dengan faktur kertas",
            "Pembayaran menggunakan cek manual",
            "Penjualan langsung dari toko fisik",
            "Transaksi belanja melalui aplikasi seluler"
          ]
        },
        {
          "id": 82,
          "code": "ecom-28",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Layanan geo-advertising dalam m-commerce berfungsi untuk",
          "answer": 3,
          "explain": "Layanan geo-advertising (bagian dari location-based services dalam m-commerce) mengirimkan dan menampilkan iklan kepada pengguna perangkat seluler berdasarkan lokasi geografis mereka saat itu, misalnya promo restoran di sekitar pengguna. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 28)",
          "optionExplain": [
            "Salah: Geo-advertising justru menampilkan iklan berbasis peta atau lokasi, bukan menghapus iklan.",
            "Salah: Geo-advertising memanfaatkan informasi lokasi pengguna, bukan menyembunyikannya.",
            "Salah: Pengiriman email massal tidak memanfaatkan posisi geografis real-time pengguna seluler.",
            "Benar: Geo-advertising berfungsi menampilkan iklan yang relevan berdasarkan lokasi geografis pengguna."
          ],
          "options": [
            "Menghapus iklan pada peta",
            "Menyembunyikan lokasi pengguna dari aplikasi",
            "Mengirim email promosi secara massal",
            "Menampilkan iklan berdasarkan lokasi pengguna"
          ]
        },
        {
          "id": 83,
          "code": "ecom-29",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Salah satu tantangan dalam membangun kehadiran e-commerce adalah",
          "answer": 3,
          "explain": "Menurut Laudon Bab 10, membangun kehadiran e-commerce yang sukses menuntut kejelasan visi dan tujuan bisnis, pemilihan model bisnis dan pendapatan yang tepat, perancangan presence map, serta pemilihan teknologi, anggaran, dan tahapan pengembangan yang sesuai. (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 29)",
          "optionExplain": [
            "Salah: Media sosial justru merupakan salah satu pilar penting dalam membangun kehadiran e-commerce.",
            "Salah: Interaksi pelanggan harus ditingkatkan melalui situs web, email, dan media sosial, bukan diabaikan.",
            "Salah: Pengembangan e-commerce memerlukan perencanaan bertahap (timeline dan milestone), bukan dijalankan tanpa tahapan.",
            "Benar: Tantangan utama dalam membangun kehadiran e-commerce mencakup penentuan tujuan bisnis yang jelas dan pemilihan teknologi yang tepat."
          ],
          "options": [
            "Menghapus semua media sosial",
            "Mengabaikan interaksi pelanggan",
            "Menjalankan proyek tanpa tahapan",
            "Menentukan tujuan bisnis dan memilih teknologi yang tepat"
          ]
        },
        {
          "id": 84,
          "code": "ecom-30",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "E-commerce presence map biasanya mencakup empat area utama yaitu",
          "answer": 2,
          "explain": "Dalam Laudon Bab 10 (Tabel E-Commerce Presence Map), peta kehadiran e-commerce mencakup empat jenis kehadiran utama, yaitu situs web (websites), surat elektronik (e-mail), media sosial (social media), dan media offline (offline media). (Sumber: Latihan Soal K9 - E-Commerce, Pasar Digital, & Barang Digital (Study with Edu) No. 30)",
          "optionExplain": [
            "Salah: Gudang, kasir, stok, dan logistik adalah komponen operasional ritel dan rantai pasokan, bukan empat area e-commerce presence map.",
            "Salah: Supplier, distributor, agen, dan pelanggan adalah pihak dalam rantai pasokan, bukan area peta kehadiran e-commerce.",
            "Benar: Empat area utama dalam e-commerce presence map menurut Laudon adalah website, e-mail, media sosial, dan media offline.",
            "Salah: Produksi, penjualan, akuntansi, dan keuangan merupakan empat fungsi bisnis internal dasar dalam sistem ERP."
          ],
          "options": [
            "Gudang, kasir, stok, dan logistik",
            "Supplier, distributor, agen, dan pelanggan",
            "Website, e-mail, media sosial, dan media offline",
            "Produksi, penjualan, akuntansi, dan keuangan"
          ]
        },
        {
          "id": 85,
          "code": "ecom-31",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Semua dari berikut ini adalah merupakan model-model bisnis Internet yang utama, KECUALI:",
          "answer": 2,
          "explain": "Menurut Laudon Bab 10, tujuh model bisnis Internet utama adalah E-tailer, Transaction broker, Market creator, Content provider, Community provider, Portal, dan Service provider. Sementara itu, Affiliate (afiliasi) adalah model pendapatan (revenue model), bukan model bisnis Internet. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 10)",
          "optionExplain": [
            "Salah: Market creator (seperti eBay atau Uber) termasuk salah satu dari tujuh model bisnis Internet utama.",
            "Salah: Portal (seperti Yahoo atau Google) termasuk salah satu dari tujuh model bisnis Internet utama.",
            "Benar: Affiliate bukan model bisnis Internet, melainkan salah satu dari enam model pendapatan (revenue models) e-commerce.",
            "Salah: Content provider (seperti Netflix atau WSJ) termasuk salah satu model bisnis Internet utama.",
            "Salah: Community provider (seperti Facebook atau Reddit) termasuk salah satu model bisnis Internet utama."
          ],
          "options": [
            "Market creator",
            "Portal",
            "Affiliate",
            "Content provider",
            "Community provider"
          ]
        },
        {
          "id": 86,
          "code": "ecom-32",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Sebuah situs ulasan produk yang menerima sebuah bayaran setiap kali seorang pengunjung mengklik tautan menuju ke toko mitranya dan kemudian melakukan pembelian adalah menggunakan model pendapatan yang manakah dari berikut ini?",
          "answer": 4,
          "explain": "Dalam model pendapatan afiliasi (affiliate revenue model), sebuah situs web (seperti situs ulasan produk atau blog) mengirim pengunjung ke situs mitra melalui tautan rujukan dan menerima biaya rujukan atau persentase komisi dari setiap pembelian yang terjadi. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 10)",
          "optionExplain": [
            "Salah: Model pendapatan periklanan (advertising) menghasilkan uang dari penayangan atau klik iklan tanpa harus berbasis komisi pembelian di toko mitra.",
            "Salah: Model biaya transaksi (transaction fee) mengenakan biaya langsung atas pemrosesan transaksi sebagai perantara transaksi (broker).",
            "Salah: Model langganan (subscription) menarik biaya berkala dari pengguna untuk mengakses konten atau layanan.",
            "Salah: Model freemium memberikan layanan dasar gratis dan menjual fitur tambahan berbayar.",
            "Benar: Menerima komisi rujukan saat pengunjung mengklik tautan ke toko mitra lalu membeli adalah definisi model pendapatan afiliasi."
          ],
          "options": [
            "periklanan",
            "biaya transaksi",
            "langganan",
            "freemium",
            "afiliasi"
          ]
        },
        {
          "id": 87,
          "code": "ecom-33",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Kemampuan dari para pedagang online untuk mengubah harga-harga dengan mudah dan murah, karena biaya dari mengganti harga adalah hampir nol, adalah merujuk kepada penurunan dari:",
          "answer": 2,
          "explain": "Biaya menu (menu costs) adalah biaya yang harus dikeluarkan pedagang untuk mengubah harga (seperti mencetak ulang katalog atau label harga). Di pasar digital, pedagang online dapat memperbarui harga hampir seketika dengan biaya mendekati nol sehingga menu costs turun drastis. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 10)",
          "optionExplain": [
            "Salah: Biaya pencarian (search costs) adalah biaya dan waktu yang dikeluarkan konsumen untuk mencari produk dan membandingkan harga.",
            "Salah: Gratifikasi tertunda (delayed gratification) adalah jeda waktu menunggu pengiriman barang fisik yang dibeli online.",
            "Benar: Penurunan biaya bagi pedagang untuk mengganti daftar harga di pasar digital disebut penurunan biaya menu (menu costs).",
            "Salah: Biaya peralihan (switching costs) adalah biaya yang ditanggung pelanggan saat berpindah dari satu pemasok atau platform ke yang lain.",
            "Salah: Asimetri informasi adalah ketimpangan informasi antara penjual dan pembeli mengenai produk atau harga."
          ],
          "options": [
            "biaya pencarian",
            "gratifikasi tertunda",
            "biaya menu (menu costs)",
            "biaya peralihan (switching costs)",
            "asimetri informasi"
          ]
        },
        {
          "id": 88,
          "code": "ecom-34",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Pasar-pasar digital dikatakan untuk mengurangi asimetri informasi. Yang manakah dari berikut ini yang paling baik menggambarkan pernyataan tersebut?",
          "answer": 1,
          "explain": "Asimetri informasi terjadi ketika satu pihak dalam transaksi memiliki informasi jauh lebih banyak daripada pihak lain. Pasar digital mengurangi asimetri informasi karena informasi produk, ulasan, harga, dan struktur biaya tersedia luas sehingga pembeli dan penjual memiliki informasi yang lebih setara. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 10)",
          "optionExplain": [
            "Salah: Pengurangan asimetri informasi tidak otomatis membuat harga sama persis di semua toko; penjual bahkan dapat menerapkan penetapan harga dinamis.",
            "Benar: Berkurangnya asimetri informasi berarti kesenjangan informasi menyempit sehingga pembeli dan penjual memiliki informasi yang lebih setara.",
            "Salah: Biaya pengiriman barang fisik berkaitan dengan logistik, bukan definisi pengurangan asimetri informasi.",
            "Salah: Pasar digital justru sering memicu disintermediation atau berkurangnya peran perantara tradisional.",
            "Salah: Penjual yang selalu tahu jauh lebih banyak daripada pembeli justru menggambarkan kondisi asimetri informasi yang tinggi."
          ],
          "options": [
            "harga menjadi sama di semua toko",
            "pembeli dan penjual memiliki informasi yang lebih setara",
            "biaya pengiriman barang fisik turun",
            "perantara menjadi lebih penting",
            "penjual selalu tahu lebih banyak daripada pembeli"
          ]
        },
        {
          "id": 89,
          "code": "ecom-35",
          "type": "pg",
          "bab": "9",
          "points": 1,
          "q": "Sebuah net marketplace yang dimiliki oleh pihak ketiga yang independen dan digunakan untuk pembelian-pembelian spot (spot purchasing) adalah disebut sebagai:",
          "answer": 1,
          "explain": "Menurut Laudon Bab 10, exchange adalah net marketplace publik milik pihak ketiga yang independen, yang mempertemukan ribuan pemasok dan pembeli untuk transaksi jangka pendek atau pembelian spot (spot purchasing). (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 10)",
          "optionExplain": [
            "Salah: EDI adalah teknologi pertukaran dokumen transaksi standar antar komputer perusahaan, bukan marketplace pihak ketiga untuk spot purchasing.",
            "Benar: Exchange adalah net marketplace independen milik pihak ketiga yang digunakan untuk pembelian spot antar banyak pembeli dan penjual.",
            "Salah: E-tailer adalah toko ritel daring B2C yang menjual barang langsung ke konsumen.",
            "Salah: Portal adalah gerbang informasi dan pencarian di web, bukan marketplace B2B untuk spot purchasing.",
            "Salah: Private industrial network dimiliki oleh satu perusahaan besar secara privat untuk koordinasi jangka panjang dengan mitra tetapnya, bukan milik pihak ketiga untuk pembelian spot."
          ],
          "options": [
            "EDI",
            "exchange",
            "e-tailer",
            "portal",
            "private industrial network"
          ]
        }
      ]
    },
    {
      "id": "si-uas-p4",
      "title": "Paket 4 — Bank Soal Asli Kuis 4–5 & Latihan (Bab 10–11)",
      "subtitle": "113 soal (Knowledge/AI & Decision Making — Study with Edu, Kuis 4 & 5 SI 2025, Laudon)",
      "durationSec": 4500,
      "questions": [
        {
          "id": 1,
          "code": "km-01",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Sistem manajemen pengetahuan berperan penting bagi bisnis karena",
          "answer": 2,
          "explain": "Menurut Laudon (Bab 11), sistem manajemen pengetahuan (knowledge management systems) penting bagi bisnis karena membantu organisasi secara sistematis menciptakan, menangkap, menyimpan, menyebarkan, dan menerapkan pengetahuan untuk meningkatkan pengambilan keputusan, efisiensi proses bisnis, serta daya saing. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 1)",
          "optionExplain": [
            "Salah: Sistem manajemen pengetahuan bertujuan mendukung dan memperkuat kapabilitas karyawan, bukan menggantikan seluruh tenaga kerja.",
            "Salah: Pelatihan karyawan tetap diperlukan agar karyawan mampu memanfaatkan sistem dan memperbarui kompetensinya.",
            "Benar: Fungsi inti sistem manajemen pengetahuan adalah membantu organisasi menciptakan, menyimpan, mendistribusikan, dan menerapkan pengetahuan.",
            "Salah: Pengelolaan data keuangan hanyalah sebagian kecil dari sistem akuntansi/keuangan, sedangkan manajemen pengetahuan mencakup aset pengetahuan di seluruh organisasi."
          ],
          "options": [
            "Menggantikan seluruh tenaga kerja",
            "Menghapus kebutuhan pelatihan karyawan",
            "Membantu organisasi menciptakan, menyimpan, dan menerapkan pengetahuan",
            "Hanya mengelola data keuangan"
          ]
        },
        {
          "id": 2,
          "code": "km-02",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Salah satu alasan banyak perusahaan berinvestasi pada knowledge management adalah karena",
          "answer": 0,
          "explain": "Dalam ekonomi berbasis pengetahuan modern, sebagian besar nilai pasar perusahaan berasal dari aset tak berwujud (intangible assets) seperti pengetahuan, merek, reputasi, dan proses bisnis yang unik, bukan semata-mata aset fisik. Oleh karena itu, perusahaan berinvestasi pada knowledge management untuk menjaga dan memaksimalkan nilai aset tersebut. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 2)",
          "optionExplain": [
            "Benar: Sebagian besar nilai perusahaan modern berasal dari aset tak berwujud seperti pengetahuan, keahlian, merek, dan reputasi.",
            "Salah: Pengetahuan justru memiliki nilai ekonomi yang sangat tinggi dan menjadi sumber keunggulan kompetitif.",
            "Salah: Pengetahuan organisasi sulit ditiru dan tidak mudah digantikan hanya dengan aset fisik.",
            "Salah: Pengetahuan eksplisit dapat disimpan secara digital dalam basis data, sistem manajemen konten, dan repositori pengetahuan."
          ],
          "options": [
            "Sebagian besar nilai perusahaan berasal dari aset tak berwujud seperti pengetahuan dan reputasi",
            "Pengetahuan tidak memiliki nilai ekonomi",
            "Pengetahuan mudah digantikan oleh aset fisik",
            "Pengetahuan tidak dapat disimpan secara digital"
          ]
        },
        {
          "id": 3,
          "code": "km-03",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Pengetahuan tacit mengacu pada",
          "answer": 1,
          "explain": "Pengetahuan tacit adalah pengetahuan yang tersimpan di dalam pikiran karyawan, bersifat pribadi, berasal dari pengalaman langsung, intuisi, serta keahlian praktis, sehingga sulit diformalkan atau dijelaskan secara tertulis. Sebaliknya, pengetahuan yang sudah terdokumentasi disebut pengetahuan explicit. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 3)",
          "optionExplain": [
            "Salah: Pengetahuan yang dapat terdokumentasi secara langsung merupakan definisi pengetahuan explicit, bukan tacit.",
            "Benar: Pengetahuan tacit bersifat pribadi, melekat pada pengalaman individu, dan sulit diungkapkan atau didokumentasikan secara formal.",
            "Salah: Laporan formal adalah contoh pengetahuan explicit yang sudah terstruktur dan tertulis.",
            "Salah: Data numerik mentah atau laporan angka termasuk informasi terstruktur atau pengetahuan explicit, bukan pengetahuan tacit."
          ],
          "options": [
            "Pengetahuan yang dapat terdokumentasi langsung",
            "Pengetahuan yang bersifat pribadi, sulit dijelaskan, dan berdasarkan pengalaman",
            "Pengetahuan berbentuk laporan formal",
            "Pengetahuan berbasis data numerik"
          ]
        },
        {
          "id": 4,
          "code": "km-04",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Salah satu dimensi pengetahuan adalah bahwa",
          "answer": 3,
          "explain": "Laudon menjelaskan beberapa dimensi penting pengetahuan, salah satunya bahwa pengetahuan bersifat situasional dan bergantung pada konteks (sticky dan kontekstual). Artinya, mengetahui kapan dan bagaimana menerapkan suatu prosedur pada kondisi tertentu sama pentingnya dengan mengetahui prosedurnya sendiri. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 4)",
          "optionExplain": [
            "Salah: Pengetahuan bersifat dinamis dan terus berkembang seiring pengalaman serta temuan baru.",
            "Salah: Pengetahuan berada baik di dalam pikiran manusia (tacit) maupun dalam dokumen dan sistem komputer (explicit).",
            "Salah: Meskipun pengetahuan tacit cenderung sulit dipindahkan, pengetahuan tetap dapat dibagikan melalui pelatihan, kolaborasi, dan sistem KM.",
            "Benar: Salah satu dimensi utama pengetahuan adalah sifatnya yang situasional dan bergantung pada konteks penerapannya."
          ],
          "options": [
            "Pengetahuan tidak dapat berubah",
            "Pengetahuan hanya berada dalam sistem komputer",
            "Pengetahuan tidak dapat dipindahkan",
            "Pengetahuan bersifat situasional dan bergantung pada konteks"
          ]
        },
        {
          "id": 5,
          "code": "km-05",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Tahap knowledge acquisition dalam knowledge management value chain mencakup",
          "answer": 3,
          "explain": "Tahap knowledge acquisition (akuisisi pengetahuan) dalam rantai nilai manajemen pengetahuan mencakup kegiatan memperoleh pengetahuan dengan mendokumentasikan pengetahuan tacit dan explicit, mengumpulkan data dari transaksi, membangun jaringan pakar, serta melacak tren dari sumber eksternal. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 5)",
          "optionExplain": [
            "Salah: Memblokir akses ke database justru menghambat perolehan dan pemanfaatan pengetahuan.",
            "Salah: Akuisisi pengetahuan tidak terbatas pada data transaksi, melainkan mencakup pengetahuan tacit dan explicit dari berbagai sumber.",
            "Salah: Menghapus seluruh dokumen lama berisiko menghilangkan pengetahuan historis yang bernilai bagi organisasi.",
            "Benar: Mendokumentasikan pengetahuan tacit dan explicit merupakan aktivitas inti dalam tahap knowledge acquisition."
          ],
          "options": [
            "Memblokir akses ke database",
            "Hanya menyimpan data transaksi",
            "Menghapus seluruh dokumen lama",
            "Mendokumentasikan pengetahuan tacit dan explicit"
          ]
        },
        {
          "id": 6,
          "code": "km-06",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Tahap knowledge storage biasanya melibatkan",
          "answer": 1,
          "explain": "Tahap knowledge storage (penyimpanan pengetahuan) bertugas mengorganisasi, mengindeks, dan menyimpan pengetahuan yang telah diakuisisi ke dalam repositori seperti basis data, sistem manajemen dokumen, dan sistem pakar, didukung peran manajemen untuk memastikan integritas serta kemudahan aksesnya. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 6)",
          "optionExplain": [
            "Salah: Kotak suara telepon bukan media penyimpanan pengetahuan organisasi yang terstruktur.",
            "Benar: Penyimpanan pengetahuan melibatkan basis data, sistem dokumen, serta peran manajemen dalam mengatur skema penyimpanan dan akses.",
            "Salah: Menyimpan di hard disk pribadi karyawan membuat pengetahuan terisolasi dan rentan hilang jika karyawan keluar.",
            "Salah: Media sosial perusahaan lebih berfungsi untuk komunikasi atau diseminasi, bukan repositori utama penyimpanan pengetahuan terstruktur."
          ],
          "options": [
            "Kotak suara telepon",
            "Database, sistem dokumen, dan peran manajemen",
            "Penyimpanan hard disk pribadi karyawan",
            "Media sosial perusahaan"
          ]
        },
        {
          "id": 7,
          "code": "km-07",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Salah satu metode knowledge dissemination adalah",
          "answer": 3,
          "explain": "Tahap knowledge dissemination (penyebaran pengetahuan) bertujuan memastikan pengetahuan sampai kepada pihak yang tepat pada waktu yang tepat. Teknologi yang umum digunakan meliputi portal perusahaan, e-mail, pesan instan, wiki, mesin pencari, serta alat kolaborasi online. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 7)",
          "optionExplain": [
            "Salah: Menghapus akses informasi bertentangan dengan tujuan penyebaran pengetahuan.",
            "Salah: Melarang komunikasi internal menghalangi berbagi pengalaman dan informasi antar karyawan.",
            "Salah: Penyebaran file fisik lambat, terbatas jangkauannya, dan tidak memanfaatkan kapabilitas sistem informasi modern.",
            "Benar: Portal perusahaan, e-mail, dan alat kolaborasi online merupakan metode utama dalam tahap knowledge dissemination."
          ],
          "options": [
            "Menghapus akses informasi",
            "Melarang komunikasi internal",
            "Hanya menyebarkan file fisik",
            "Menggunakan portal, e-mail, dan kolaborasi online"
          ]
        },
        {
          "id": 8,
          "code": "km-08",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Knowledge application dapat menghasilkan",
          "answer": 3,
          "explain": "Knowledge application (penerapan pengetahuan) terjadi ketika pengetahuan yang telah diakuisisi, disimpan, dan disebarkan benar-benar diintegrasikan ke dalam proses bisnis dan pengambilan keputusan, sehingga menghasilkan produk, layanan, atau praktik bisnis baru yang memberi nilai tambah. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 8)",
          "optionExplain": [
            "Salah: Penerapan pengetahuan justru mendorong inovasi, bukan menguranginya.",
            "Salah: Mempertahankan produk lama dengan cara lama menunjukkan tidak adanya penerapan pengetahuan baru.",
            "Salah: Penerapan pengetahuan yang tepat meningkatkan kualitas keputusan manajemen, bukan menurunkannya.",
            "Benar: Penerapan pengetahuan secara efektif menghasilkan produk, layanan, proses, atau praktik bisnis baru."
          ],
          "options": [
            "Pengurangan inovasi perusahaan",
            "Produk lama dengan cara lama",
            "Penurunan kualitas keputusan",
            "Layanan atau praktik bisnis baru"
          ]
        },
        {
          "id": 9,
          "code": "km-09",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Communities of practice (COPs) adalah",
          "answer": 1,
          "explain": "Communities of practice (COPs) adalah jaringan sosial informal yang terdiri atas para profesional dan karyawan dengan minat atau bidang pekerjaan serupa, baik di dalam maupun lintas organisasi, yang saling berbagi pengalaman, gagasan, dan praktik terbaik. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 9)",
          "optionExplain": [
            "Salah: Sistem keuangan perusahaan adalah sistem pemrosesan transaksi dan akuntansi, bukan komunitas berbagi praktik kerja.",
            "Benar: Communities of practice adalah jaringan karyawan informal untuk saling bertukar pengalaman, pengetahuan, dan praktik terbaik.",
            "Salah: Sistem penjualan otomatis termasuk sistem CRM atau sales force automation, bukan COPs.",
            "Salah: Program rekrutmen karyawan adalah fungsi manajemen sumber daya manusia untuk mencari tenaga kerja baru."
          ],
          "options": [
            "Sistem keuangan perusahaan",
            "Jaringan karyawan informal untuk berbagi pengalaman dan praktik terbaik",
            "Sistem penjualan otomatis",
            "Program rekrutmen karyawan"
          ]
        },
        {
          "id": 10,
          "code": "km-10",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Sistem manajemen pengetahuan tingkat enterprise bertujuan untuk",
          "answer": 3,
          "explain": "Enterprise-wide knowledge management systems adalah upaya menyeluruh di tingkat perusahaan untuk mengumpulkan, menyimpan, mendistribusikan, dan menerapkan konten serta pengetahuan digital (baik terstruktur, semiterstruktur, maupun tidak terstruktur) agar dapat dimanfaatkan lintas unit organisasi. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 10)",
          "optionExplain": [
            "Salah: Tujuannya bukan menghapus dokumen lama secara sembarangan, melainkan mengelola siklus hidup dokumen dan pengetahuan.",
            "Salah: Sistem KM tingkat enterprise membantu pekerja mengambil keputusan lebih baik, bukan menggantikan seluruh pekerja manusia.",
            "Salah: Sistem ini justru memfasilitasi kolaborasi lintas departemen, bukan membatasinya.",
            "Benar: Sistem manajemen pengetahuan tingkat enterprise bertujuan mengumpulkan, menyimpan, dan mendistribusikan konten pengetahuan secara menyeluruh di organisasi."
          ],
          "options": [
            "Menghapus dokumen lama",
            "Menggantikan semua pekerja manusia",
            "Membatasi kolaborasi",
            "Mengumpulkan, menyimpan, dan mendistribusikan konten pengetahuan secara menyeluruh"
          ]
        },
        {
          "id": 11,
          "code": "km-11",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Knowledge work systems (KWS) terutama digunakan oleh",
          "answer": 1,
          "explain": "Knowledge Work Systems (KWS) adalah sistem khusus yang dirancang untuk para pekerja pengetahuan (knowledge workers) seperti insinyur, ilmuwan, arsitek, dan desainer guna membantu mereka menciptakan pengetahuan, desain, dan produk baru bagi perusahaan. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 11)",
          "optionExplain": [
            "Salah: Pemasaran tingkat dasar biasanya menggunakan aplikasi perkantoran atau CRM standar, bukan KWS spesialis.",
            "Benar: KWS dirancang khusus bagi insinyur, ilmuwan, dan desainer untuk mendukung penciptaan pengetahuan dan produk baru.",
            "Salah: Staf administrasi umumnya menggunakan sistem otomasi kantor (office systems) atau TPS, bukan KWS.",
            "Salah: Kasir minimarket menggunakan Transaction Processing Systems (TPS) seperti sistem Point of Sale (POS)."
          ],
          "options": [
            "Bagian pemasaran tingkat dasar",
            "Engineers, ilmuwan, dan desainer untuk menciptakan pengetahuan baru",
            "Staf administrasi",
            "Kasir minimarket"
          ]
        },
        {
          "id": 12,
          "code": "km-12",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Kebutuhan utama dari KWS adalah",
          "answer": 0,
          "explain": "Karena pekerja pengetahuan menangani pemodelan, simulasi, dan analisis yang rumit, KWS membutuhkan daya komputasi tinggi untuk menangani grafik canggih, pemodelan 3D, kalkulasi kompleks, akses cepat ke basis data eksternal, serta antarmuka yang ramah pengguna. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 12)",
          "optionExplain": [
            "Benar: KWS memerlukan kemampuan komputasi yang kuat untuk pemrosesan grafik canggih, simulasi, dan analisis kompleks.",
            "Salah: KWS justru sangat bergantung pada visualisasi canggih dan antarmuka grafis interaktif.",
            "Salah: Spreadsheet saja tidak memadai untuk pemodelan teknik, simulasi ilmiah, atau desain 3D.",
            "Salah: Kapasitas komputasi rendah tidak mampu menjalankan perangkat lunak analisis dan pemodelan berat pada KWS."
          ],
          "options": [
            "Komputasi kuat untuk grafik dan analisis kompleks",
            "Interface minimalis tanpa visual",
            "Hanya membutuhkan spreadsheet",
            "Kapasitas komputasi rendah"
          ]
        },
        {
          "id": 13,
          "code": "km-13",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Contoh KWS adalah",
          "answer": 3,
          "explain": "Contoh utama Knowledge Work Systems (KWS) menurut Laudon meliputi Computer-Aided Design (CAD), sistem 3D printing, sistem realitas virtual (VR) dan augmented reality (AR) untuk simulasi desain, serta workstation analisis investasi bagi analis keuangan. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 13)",
          "optionExplain": [
            "Salah: Mesin kasir supermarket adalah contoh Transaction Processing System (TPS), bukan KWS.",
            "Salah: Sistem penggajian juga merupakan contoh TPS untuk memproses transaksi rutin operasional.",
            "Salah: Aplikasi media sosial adalah alat komunikasi atau kolaborasi, bukan sistem khusus penciptaan pengetahuan teknis seperti KWS.",
            "Benar: CAD untuk desain teknik dan 3D printing merupakan contoh klasik KWS yang digunakan insinyur dan desainer."
          ],
          "options": [
            "Mesin kasir supermarket",
            "Sistem penggajian",
            "Aplikasi media sosial",
            "CAD untuk desain teknik dan 3D printing"
          ]
        },
        {
          "id": 14,
          "code": "km-14",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Artificial Intelligence (AI) menurut visi realistis adalah",
          "answer": 0,
          "explain": "Laudon membedakan antara visi besar (grand vision) AI yang meniru seluruh kecerdasan manusia dan visi realistis AI. Menurut visi realistis, AI adalah sistem berbasis komputer yang mampu menerima input, memproses data besar, belajar pola, dan menjalankan tugas kompleks tertentu secara efektif. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 14)",
          "optionExplain": [
            "Benar: Visi realistis memandang AI sebagai sistem yang memproses input, mengidentifikasi pola, dan menyelesaikan tugas kompleks secara spesifik.",
            "Salah: Menggantikan seluruh kecerdasan manusia merupakan visi besar (grand vision) atau fiksi ilmiah, bukan visi realistis saat ini.",
            "Salah: Sistem yang hanya menjalankan perintah statis adalah perangkat lunak tradisional biasa, bukan AI.",
            "Salah: Salah satu karakteristik utama AI modern (seperti machine learning) justru kemampuannya untuk belajar dari data."
          ],
          "options": [
            "Sistem yang memproses input dan melakukan tugas kompleks",
            "Sistem yang menggantikan seluruh kecerdasan manusia",
            "Sistem yang hanya menjalankan perintah statis",
            "Teknologi yang tidak dapat belajar"
          ]
        },
        {
          "id": 15,
          "code": "km-15",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Contoh penerapan AI yang disebut dalam materi adalah",
          "answer": 1,
          "explain": "Dalam materi Laudon Bab 11, salah satu contoh nyata kapabilitas AI di bidang medis adalah kemampuannya membaca dan menginterpretasi jutaan citra medis seperti CT scan atau MRI dalam hitungan menit untuk membantu dokter mendeteksi kelainan secara lebih cepat dan akurat. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 15)",
          "optionExplain": [
            "Salah: Membaca pesan teks secara manual dilakukan oleh manusia, bukan contoh penerapan kecerdasan buatan.",
            "Benar: Menginterpretasi jutaan CT scan dalam beberapa menit adalah contoh penerapan AI di bidang kesehatan yang dibahas dalam materi.",
            "Salah: Menghapus data pelanggan adalah operasi basis data biasa dan bukan contoh penerapan AI.",
            "Salah: Menulis surat fisik secara otomatis bukan contoh utama penerapan AI yang disorot dalam materi."
          ],
          "options": [
            "Membaca pesan teks manual",
            "Menginterpretasi jutaan CT scan dalam beberapa menit",
            "Menghapus data pelanggan",
            "Menulis surat fisik secara otomatis"
          ]
        },
        {
          "id": 16,
          "code": "km-16",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Expert systems berfungsi untuk",
          "answer": 0,
          "explain": "Expert systems (sistem pakar) adalah teknik kecerdasan buatan yang menangkap pengetahuan tacit para ahli manusia dalam suatu domain masalah yang sempit dan terbatas, lalu merepresentasikannya sebagai sekumpulan aturan (biasanya aturan IF-THEN) dalam basis pengetahuan. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 16)",
          "optionExplain": [
            "Benar: Sistem pakar menangkap keahlian manusia dalam domain terbatas dan memodelkannya dalam bentuk aturan-aturan logika.",
            "Salah: Menghasilkan gambar 3D adalah fungsi perangkat lunak CAD atau pemodelan grafis, bukan fungsi utama sistem pakar.",
            "Salah: Sistem pakar hanya mendukung pengambilan keputusan pada domain spesifik, tidak menggantikan seluruh proses produksi.",
            "Salah: Sistem pakar justru lemah pada masalah yang terlalu luas atau membutuhkan akal sehat umum, sehingga hanya efektif pada domain terbatas."
          ],
          "options": [
            "Menangkap pengetahuan ahli dalam domain terbatas menggunakan aturan",
            "Menghasilkan gambar 3D",
            "Menggantikan seluruh proses produksi",
            "Menyelesaikan masalah sangat luas tanpa batas"
          ]
        },
        {
          "id": 17,
          "code": "km-17",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Komponen inference engine pada expert system digunakan untuk",
          "answer": 2,
          "explain": "Inference engine (mesin inferensi) adalah komponen inti dalam sistem pakar yang bertugas menerapkan strategi pencarian (seperti forward chaining atau backward chaining) pada basis pengetahuan (knowledge base) berisi aturan-aturan untuk menarik kesimpulan atau rekomendasi. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 17)",
          "optionExplain": [
            "Salah: Pembaruan atau penghapusan aturan lama dilakukan oleh knowledge engineer atau pakar domain, bukan tugas inference engine.",
            "Salah: Konversi gambar berkaitan dengan pemrosesan citra atau computer vision, bukan fungsi inference engine pada sistem pakar.",
            "Benar: Inference engine menjalankan strategi pencarian terhadap aturan di basis pengetahuan untuk menghasilkan kesimpulan.",
            "Salah: Mencetak laporan adalah fungsi keluaran antarmuka pengguna, bukan mekanisme penalaran inference engine."
          ],
          "options": [
            "Menghapus aturan yang lama",
            "Mengonversi gambar",
            "Menyusun strategi pencarian aturan untuk menghasilkan kesimpulan",
            "Mencetak laporan"
          ]
        },
        {
          "id": 18,
          "code": "km-18",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Machine learning memungkinkan sistem",
          "answer": 3,
          "explain": "Machine learning adalah cabang AI yang mempelajari bagaimana program komputer dapat meningkatkan kinerjanya secara otomatis melalui pengalaman dan pelatihan menggunakan data, sehingga mampu mengenali pola dan membuat prediksi tanpa diprogram secara eksplisit untuk setiap aturan. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 18)",
          "optionExplain": [
            "Salah: Mengikuti aturan statis tanpa belajar adalah ciri sistem berbasis aturan tradisional, bukan machine learning.",
            "Salah: Machine learning justru terus memperbarui parameter modelnya berdasarkan data baru.",
            "Salah: Data historis sangat dibutuhkan sebagai data latih (training data) bagi algoritma machine learning.",
            "Benar: Machine learning memungkinkan sistem belajar pola dari data dan meningkatkan kinerjanya tanpa pemrograman aturan secara eksplisit."
          ],
          "options": [
            "Hanya mengikuti aturan statis",
            "Menolak pembaruan model",
            "Menghapus semua data historis",
            "Belajar dari data tanpa pemrograman eksplisit"
          ]
        },
        {
          "id": 19,
          "code": "km-19",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Neural network digunakan untuk",
          "answer": 1,
          "explain": "Neural networks (jaringan saraf tiruan) meniru cara kerja jaringan saraf biologis untuk memindai data dalam jumlah besar dan menemukan pola, hubungan, atau klasifikasi yang sangat kompleks yang sulit dipahami atau dirumuskan oleh manusia secara manual. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 19)",
          "optionExplain": [
            "Salah: Walaupun model bahasa modern memakai arsitektur neural network khusus, fungsi fundamental neural network dalam materi KM adalah penemuan pola kompleks dari data.",
            "Benar: Neural network digunakan untuk menemukan pola dan hubungan kompleks dalam data besar yang sulit dianalisis secara manual oleh manusia.",
            "Salah: Mendefinisikan struktur database dilakukan oleh administrator basis data menggunakan ERD dan skema relasional.",
            "Salah: Pengaturan penggajian adalah tugas rutin yang ditangani oleh Transaction Processing System (TPS)."
          ],
          "options": [
            "Menulis artikel secara otomatis",
            "Menemukan pola kompleks yang sulit dianalisis manusia",
            "Mendefinisikan struktur database",
            "Mengatur penggajian"
          ]
        },
        {
          "id": 20,
          "code": "km-20",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Deep learning adalah",
          "answer": 3,
          "explain": "Deep learning adalah subbidang machine learning yang menggunakan neural networks dengan banyak lapisan tersembunyi (deep neural networks) untuk memproses data berdimensi tinggi dan mempelajari representasi serta pola yang sangat kompleks, seperti pengenalan wajah dan suara. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 20)",
          "optionExplain": [
            "Salah: Neural network dengan sedikit lapisan disebut shallow neural network, sedangkan deep learning justru memiliki banyak lapisan.",
            "Salah: Sistem berbasis spreadsheet bukanlah arsitektur pembelajaran mesin ataupun deep learning.",
            "Salah: Manajemen inventori adalah aplikasi operasional bisnis, bukan definisi deep learning.",
            "Benar: Deep learning adalah jaringan saraf tiruan dengan banyak lapisan yang mampu mempelajari pola sangat kompleks dari data besar."
          ],
          "options": [
            "Neural network dengan sejumlah kecil lapisan",
            "Sistem berbasis spreadsheet",
            "Software untuk manajemen inventori",
            "Neural network dengan banyak lapisan untuk mempelajari pola yang sangat kompleks"
          ]
        },
        {
          "id": 21,
          "code": "km-21",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Genetic algorithm bekerja dengan cara",
          "answer": 1,
          "explain": "Genetic algorithms (algoritma genetika) mencari solusi optimal untuk masalah kompleks dengan meniru proses evolusi biologis, seperti pewarisan (inheritance), mutasi (mutation), seleksi (selection), dan persilangan (crossover), untuk mengevaluasi ribuan kandidat solusi secara iteratif. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 21)",
          "optionExplain": [
            "Salah: Algoritma genetika tidak bergantung pada satu aturan tunggal, melainkan mengevaluasi populasi banyak kandidat solusi.",
            "Benar: Algoritma genetika meniru mekanisme evolusi biologis seperti seleksi, persilangan, dan mutasi guna menemukan solusi optimal.",
            "Salah: Algoritma genetika mencari kombinasi solusi terbaik, bukan sekadar menghapus variabel yang tidak relevan.",
            "Salah: Meski inisialisasi awal bisa acak, pencarian berikutnya terarah melalui fungsi fitness dan seleksi evolusioner, bukan tebakan acak semata."
          ],
          "options": [
            "Menentukan solusi menggunakan satu aturan tunggal",
            "Meniru proses evolusi seperti mutasi dan seleksi untuk mencari solusi optimal",
            "Menghapus variabel yang tidak relevan",
            "Menebak jawaban secara acak"
          ]
        },
        {
          "id": 22,
          "code": "km-22",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Natural Language Processing digunakan untuk",
          "answer": 3,
          "explain": "Natural Language Processing (NLP) memungkinkan komputer memahami, menafsirkan, dan menghasilkan bahasa manusia, baik lisan maupun tulisan, untuk berbagai aplikasi seperti terjemahan bahasa, analisis sentimen, mesin pencari, dan asisten virtual. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 22)",
          "optionExplain": [
            "Salah: Pengelolaan transaksi keuangan ditangani oleh sistem akuntansi atau TPS, bukan NLP.",
            "Salah: Pengukuran tekanan udara menggunakan sensor perangkat keras fisik, bukan pemrosesan bahasa alami.",
            "Salah: Desain grafis menggunakan perangkat lunak grafis atau CAD, bukan NLP.",
            "Benar: NLP digunakan agar komputer dapat memahami bahasa manusia, mengekstrak makna teks/ucapan, serta melakukan terjemahan."
          ],
          "options": [
            "Mengelola transaksi keuangan",
            "Mengukur tekanan udara",
            "Membuat desain grafis",
            "Memahami bahasa manusia dan melakukan terjemahan"
          ]
        },
        {
          "id": 23,
          "code": "km-23",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Computer vision digunakan untuk",
          "answer": 0,
          "explain": "Computer vision adalah bidang AI yang memungkinkan sistem komputer memproses, menganalisis, dan memahami citra digital maupun video sehingga mampu mengenali objek seperti wajah manusia, rambu lalu lintas, pejalan kaki, serta cacat produk di pabrik. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 23)",
          "optionExplain": [
            "Benar: Computer vision memampukan komputer mengenali dan menafsirkan objek visual seperti wajah, rambu jalan, dan manusia dari gambar atau video.",
            "Salah: Pengeditan audio berkaitan dengan pemrosesan sinyal suara, bukan computer vision.",
            "Salah: Membaca teks keuangan terstruktur lebih dekat ke pemrosesan data atau NLP, bukan fokus utama computer vision.",
            "Salah: Menghapus noise data secara umum adalah tahap data cleansing dalam analisis data, bukan definisi computer vision."
          ],
          "options": [
            "Mengenali objek seperti wajah, rambu jalan, dan manusia",
            "Mengedit audio",
            "Membaca teks keuangan",
            "Menghapus noise data"
          ]
        },
        {
          "id": 24,
          "code": "km-24",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Contoh penggunaan robotik dalam materi adalah",
          "answer": 3,
          "explain": "Dalam materi Laudon Bab 11, robotika (robotics) banyak diterapkan pada tugas fisik yang repetitif, presisi tinggi, atau berbahaya bagi manusia, seperti penyemprotan cat di pabrik mobil, perakitan komponen, pengelasan, penanganan bahan berbahaya, hingga bantuan bedah. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 24)",
          "optionExplain": [
            "Salah: Pembuatan presentasi otomatis merupakan tugas perangkat lunak produktivitas atau AI generatif, bukan robotika fisik.",
            "Salah: Pengelolaan inventori secara manual justru tidak melibatkan robot maupun otomatisasi.",
            "Salah: Penyusunan jadwal rapat biasanya dibantu perangkat lunak kalender atau intelligent agents, bukan robot fisik.",
            "Benar: Penyemprotan cat, perakitan komponen pabrik, dan pekerjaan di lingkungan berbahaya adalah contoh utama penggunaan robotik dalam materi."
          ],
          "options": [
            "Membuat presentasi otomatis",
            "Mengelola inventori secara manual",
            "Menyusun jadwal rapat",
            "Melakukan penyemprotan cat, perakitan, dan operasi berbahaya"
          ]
        },
        {
          "id": 25,
          "code": "km-25",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Intelligent agents mampu",
          "answer": 0,
          "explain": "Intelligent agents adalah program perangkat lunak yang bekerja di latar belakang tanpa intervensi langsung manusia untuk melaksanakan tugas-tugas spesifik dan repetitif atas nama pengguna atau sistem, seperti memfilter e-mail spam, menjadwalkan janji temu, atau mencari harga termurah. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 25)",
          "optionExplain": [
            "Benar: Intelligent agents dirancang untuk menjalankan tugas spesifik dan repetitif secara otomatis tanpa campur tangan manusia, misalnya memfilter spam.",
            "Salah: Intelligent agents bekerja sesuai aturan atau preferensi pengguna untuk membantu produktivitas, bukan menghapus data penting.",
            "Salah: Intelligent agents hanya menangani tugas terbatas tertentu, tidak mengambil alih seluruh operasi perusahaan.",
            "Salah: Keputusan strategis tetap menjadi tanggung jawab manajemen senior karena membutuhkan pertimbangan kompleks dan tidak terstruktur."
          ],
          "options": [
            "Melakukan tugas repetitif tanpa intervensi manusia, seperti memfilter spam",
            "Menghapus data penting",
            "Mengambil alih seluruh operasi perusahaan",
            "Membuat keputusan strategis"
          ]
        },
        {
          "id": 26,
          "code": "km-26",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Enterprise content management system berfungsi untuk",
          "answer": 2,
          "explain": "Enterprise Content Management (ECM) system membantu organisasi menangkap, menyimpan, mengambil, mendistribusikan, dan menjaga berbagai dokumen serta konten semiterstruktur maupun tidak terstruktur seperti memo, e-mail, presentasi, gambar, dan video agar mudah ditemukan dan dikelola. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 26)",
          "optionExplain": [
            "Salah: Layanan iklan digital ditangani oleh platform pemasaran atau ad tech, bukan ECM.",
            "Salah: ECM mengelola siklus hidup dokumen termasuk pengarsipan dan retensi sesuai aturan, bukan sekadar menghapus dokumen lama.",
            "Benar: ECM berfungsi mengelola, menyimpan, mengindeks, dan mendistribusikan dokumen serta konten semiterstruktur dan tidak terstruktur.",
            "Salah: ECM justru mengorganisasi konten secara sistematis menggunakan taksonomi dan metadata, bukan menyimpannya secara acak."
          ],
          "options": [
            "Menyediakan layanan iklan",
            "Menghapus dokumen lama",
            "Mengelola, menyimpan, dan mendistribusikan dokumen serta konten semistruktur",
            "Menyimpan dokumen secara acak"
          ]
        },
        {
          "id": 27,
          "code": "km-27",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Learning Management Systems (LMS) digunakan untuk",
          "answer": 0,
          "explain": "Learning Management Systems (LMS) menyediakan alat bagi organisasi untuk mengelola, menyampaikan, melacak, dan menilai berbagai program pembelajaran, kursus online, serta pelatihan karyawan secara terpusat. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 27)",
          "optionExplain": [
            "Benar: LMS digunakan untuk mengelola, mendistribusikan, dan mengevaluasi program pembelajaran, kursus, serta pelatihan karyawan.",
            "Salah: Pengolahan data keuangan merupakan fungsi sistem akuntansi atau ERP modul keuangan.",
            "Salah: Pengaturan utang perusahaan (accounts payable) dikelola oleh sistem keuangan, bukan LMS.",
            "Salah: Dokumen tata kelola biasanya dikelola melalui sistem manajemen dokumen atau ECM, bukan LMS."
          ],
          "options": [
            "Mengelola pembelajaran, kursus, serta pelatihan karyawan",
            "Mengolah data keuangan",
            "Mengatur utang perusahaan",
            "Membuat dokumen tata kelola"
          ]
        },
        {
          "id": 28,
          "code": "km-28",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Peran knowledge workers termasuk",
          "answer": 2,
          "explain": "Laudon menyebutkan tiga peran utama knowledge workers dalam organisasi: (1) menjaga organisasi tetap mutakhir terhadap perkembangan pengetahuan eksternal, (2) bertindak sebagai konsultan internal di bidang keahliannya, dan (3) bertindak sebagai agen perubahan yang mengevaluasi, menginisiasi, dan mendorong proyek perubahan. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 28)",
          "optionExplain": [
            "Salah: Knowledge workers justru menjadi motor penggerak inovasi dan penciptaan produk atau proses baru.",
            "Salah: Knowledge workers sangat mengandalkan sistem digital khusus seperti KWS untuk menjalankan tugasnya.",
            "Benar: Peran utama knowledge workers mencakup menjadi konsultan internal bagi organisasi dan agen perubahan.",
            "Salah: Knowledge workers justru bertugas mengikuti dan membawa perkembangan teknologi serta ilmu pengetahuan terbaru ke dalam perusahaan."
          ],
          "options": [
            "Mengurangi inovasi",
            "Menolak penggunaan sistem digital",
            "Menjadi konsultan internal dan agen perubahan",
            "Mengabaikan perkembangan teknologi"
          ]
        },
        {
          "id": 29,
          "code": "km-29",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Salah satu keuntungan bisnis dari penggunaan teknik AI adalah",
          "answer": 2,
          "explain": "Keuntungan bisnis utama penggunaan teknik AI meliputi otomatisasi tugas-tugas rutin maupun kompleks, peningkatan akurasi dan kecepatan pengambilan keputusan, serta kemampuan melakukan knowledge discovery untuk menemukan pola tersembunyi dari volume data yang sangat besar. (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 29)",
          "optionExplain": [
            "Salah: AI tidak menyebabkan hilangnya data; sebaliknya, AI memanfaatkan data dalam jumlah besar untuk menghasilkan wawasan.",
            "Salah: Penerapan AI yang baik bertujuan meningkatkan kualitas dan konsistensi keputusan bisnis, bukan menurunkannya.",
            "Benar: Otomatisasi tugas dan penemuan pola dari data berukuran besar merupakan keuntungan bisnis utama dari teknik AI.",
            "Salah: AI tidak menghapus kebutuhan pelatihan karena karyawan tetap perlu dilatih untuk mengoperasikan dan mengawasi sistem AI."
          ],
          "options": [
            "Hilangnya seluruh data",
            "Penurunan kualitas keputusan",
            "Otomatisasi tugas dan penemuan pola dari data besar",
            "Penghapusan pelatihan"
          ]
        },
        {
          "id": 30,
          "code": "km-30",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Contoh teknik AI yang digunakan untuk menemukan pola dan melakukan knowledge discovery adalah",
          "answer": 3,
          "explain": "Dalam kerangka Laudon Bab 11, teknik kecerdasan buatan yang secara khusus digunakan untuk menemukan pola tersembunyi dan melakukan knowledge discovery dari kumpulan data besar adalah neural networks dan data mining (serta machine learning). (Sumber: Latihan Soal K10 - Mengelola Pengetahuan & Kecerdasan Buatan (Study with Edu) No. 30)",
          "optionExplain": [
            "Salah: Spreadsheet adalah alat olah angka dasar yang tidak dirancang untuk penemuan pola otomatis berskala besar.",
            "Salah: Mesin ketik otomatis adalah perangkat pengetikan mekanis/elektronis, bukan teknik kecerdasan buatan.",
            "Salah: Email marketing adalah saluran pemasaran digital, bukan teknik AI untuk knowledge discovery.",
            "Benar: Neural networks dan data mining merupakan teknik AI utama yang digunakan untuk menemukan pola kompleks dan melakukan knowledge discovery."
          ],
          "options": [
            "Spreadsheet",
            "Mesin ketik otomatis",
            "Email marketing",
            "Neural networks dan data mining"
          ]
        },
        {
          "id": 31,
          "code": "km-31",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Semua dari berikut ini adalah merupakan teknik-teknik kecerdasan yang digunakan untuk menangkap pengetahuan tacit, KECUALI:",
          "answer": 3,
          "explain": "Dalam Laudon Bab 11, teknik kecerdasan untuk menangkap pengetahuan tacit meliputi expert systems (termasuk rule-based inference engine), case-based reasoning (CBR), dan fuzzy logic. Sementara itu, algoritma genetika (genetic algorithms) digunakan untuk menemukan solusi optimal atas masalah optimasi yang kompleks, bukan untuk menangkap pengetahuan tacit. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 11)",
          "optionExplain": [
            "Salah: Case-based reasoning (CBR) adalah teknik yang digunakan untuk menangkap pengetahuan tacit dan pengalaman organisasi dalam bentuk basis kasus.",
            "Salah: Expert systems merupakan teknik utama untuk menangkap pengetahuan tacit para pakar manusia ke dalam basis aturan.",
            "Salah: Logika fuzzy digunakan untuk menangkap pengetahuan tacit yang bersifat tidak pasti atau dinyatakan dalam istilah linguistik manusia.",
            "Benar: Algoritma genetika merupakan pengecualian karena berfungsi mencari solusi optimal melalui simulasi evolusi, bukan untuk menangkap pengetahuan tacit.",
            "Salah: Mesin inferensi berbasis aturan adalah komponen inti sistem pakar yang memproses aturan hasil penangkapan pengetahuan tacit."
          ],
          "options": [
            "penalaran berbasis kasus (case-based reasoning)",
            "sistem pakar (expert systems)",
            "logika fuzzy",
            "algoritma genetika",
            "mesin inferensi berbasis aturan (rule-based inference engine)"
          ]
        },
        {
          "id": 32,
          "code": "km-32",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Sebuah strategi untuk mencari basis aturan di dalam sebuah sistem pakar yang dimulai dengan informasi yang dimasukkan oleh pengguna dan mencari basis aturan untuk sampai pada sebuah kesimpulan adalah disebut:",
          "answer": 4,
          "explain": "Forward chaining adalah strategi pencarian pada mesin inferensi sistem pakar yang dimulai dari fakta atau informasi yang dimasukkan oleh pengguna, lalu mencocokkannya dengan basis aturan secara maju hingga sampai pada suatu kesimpulan. Sebaliknya, backward chaining dimulai dari sebuah hipotesis lalu menelusuri mundur apakah fakta mendukungnya. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 11)",
          "optionExplain": [
            "Salah: Backward chaining dimulai dari hipotesis terlebih dahulu, lalu menanyakan fakta kepada pengguna untuk membuktikan atau menolak hipotesis tersebut.",
            "Salah: Data mining adalah proses penemuan pola tersembunyi pada data besar, bukan strategi pencarian aturan pada sistem pakar.",
            "Salah: Deep learning adalah teknik jaringan saraf tiruan berlapis banyak, bukan mekanisme penelusuran basis aturan sistem pakar.",
            "Salah: Supervised learning adalah metode pelatihan machine learning menggunakan data berlabel, bukan strategi inference engine.",
            "Benar: Forward chaining dimulai dari informasi yang dimasukkan pengguna dan menelusuri basis aturan ke depan hingga mencapai kesimpulan."
          ],
          "options": [
            "backward chaining",
            "data mining",
            "deep learning",
            "supervised learning",
            "forward chaining"
          ]
        },
        {
          "id": 33,
          "code": "km-33",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Diperkirakan bahwa berapa persen dari konten bisnis sebuah organisasi adalah merupakan informasi yang semiterstruktur atau tidak terstruktur?",
          "answer": 3,
          "explain": "Menurut Laudon (Bab 11), diperkirakan sekitar 80% dari konten bisnis sebuah organisasi merupakan informasi semiterstruktur atau tidak terstruktur, seperti e-mail, memo, proposal, presentasi, dokumen teks, grafik, dan video. Oleh karena itu, sistem Enterprise Content Management (ECM) sangat penting. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 11)",
          "optionExplain": [
            "Salah: Angka 37% terlalu rendah dibanding estimasi Laudon mengenai proporsi konten tidak terstruktur dan semiterstruktur di perusahaan.",
            "Salah: Angka 55% tidak sesuai dengan angka estimasi standar dalam buku Laudon Bab 11.",
            "Salah: Angka 20% justru mendekati proporsi data terstruktur dalam basis data relasional, bukan konten semiterstruktur/tidak terstruktur.",
            "Benar: Laudon memperkirakan sekitar 80% konten bisnis organisasi berbentuk informasi semiterstruktur atau tidak terstruktur.",
            "Salah: Angka 95% terlalu tinggi dan bukan angka estimasi yang dirujuk dalam Laudon Bab 11."
          ],
          "options": [
            "37%",
            "55%",
            "20%",
            "80%",
            "95%"
          ]
        },
        {
          "id": 34,
          "code": "km-34",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Seorang eksekutif senior yang bertanggung jawab atas program manajemen pengetahuan dari perusahaan adalah disebut sebagai:",
          "answer": 2,
          "explain": "Chief Knowledge Officer (CKO) adalah eksekutif senior yang secara khusus bertanggung jawab merancang, mengarahkan, dan mengelola program manajemen pengetahuan perusahaan agar aset pengetahuan dapat diciptakan, dibagikan, dan dimanfaatkan secara optimal. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 11)",
          "optionExplain": [
            "Salah: Chief Data Officer (CDO) berfokus pada tata kelola, kualitas, dan pemanfaatan aset data perusahaan secara luas.",
            "Salah: Chief Security Officer (CSO) bertanggung jawab atas keamanan sistem informasi dan perlindungan fisik maupun siber perusahaan.",
            "Benar: Chief Knowledge Officer (CKO) adalah eksekutif senior yang memimpin program manajemen pengetahuan organisasi.",
            "Salah: Chief Information Officer (CIO) memimpin keseluruhan strategi dan operasional departemen teknologi informasi perusahaan.",
            "Salah: Chief Privacy Officer (CPO) bertanggung jawab memastikan kepatuhan perusahaan terhadap hukum dan kebijakan privasi data."
          ],
          "options": [
            "chief data officer",
            "chief security officer",
            "chief knowledge officer",
            "chief information officer",
            "chief privacy officer"
          ]
        },
        {
          "id": 35,
          "code": "km-35",
          "type": "pg",
          "bab": "10",
          "points": 1,
          "q": "Rekomendasi-rekomendasi film dari Netflix dan rekomendasi-rekomendasi produk dari Amazon adalah merupakan contoh-contoh kontemporer dari yang manakah dari berikut ini?",
          "answer": 2,
          "explain": "Sistem rekomendasi film Netflix dan rekomendasi produk Amazon menganalisis jutaan data riwayat tontonan, pembelian, serta perilaku pengguna untuk mempelajari pola preferensi secara otomatis. Dalam Laudon Bab 11, keduanya merupakan contoh kontemporer utama dari penerapan machine learning. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 11)",
          "optionExplain": [
            "Salah: Robotika berkaitan dengan mesin fisik yang menjalankan tugas gerak atau manipulasi di dunia nyata, bukan sistem rekomendasi digital.",
            "Salah: Sistem pakar menggunakan aturan IF-THEN statis yang ditulis dari pakar manusia, bukan pembelajaran pola preferensi jutaan pengguna.",
            "Benar: Rekomendasi Netflix dan Amazon adalah contoh kontemporer penerapan machine learning untuk memprediksi preferensi pengguna dari data besar.",
            "Salah: Algoritma genetika digunakan untuk optimasi kombinasi solusi melalui mekanisme evolusi, bukan mesin rekomendasi standar.",
            "Salah: Computer vision berfokus pada pengenalan objek dalam gambar atau video, bukan rekomendasi berdasarkan histori perilaku pengguna."
          ],
          "options": [
            "robotika",
            "sistem pakar",
            "machine learning",
            "algoritma genetika",
            "computer vision"
          ]
        },
        {
          "id": 36,
          "code": "dm-01",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Keputusan tidak terstruktur adalah keputusan yang",
          "answer": 1,
          "explain": "Menurut Laudon Bab 12, keputusan tidak terstruktur (unstructured decisions) adalah keputusan yang mengharuskan pengambil keputusan memberikan penilaian (judgment), evaluasi, dan wawasan (insight) untuk mendefinisikan masalah. Keputusan jenis ini bersifat baru, penting, tidak rutin, serta tidak memiliki prosedur baku yang disepakati untuk menyelesaikannya. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 1)",
          "optionExplain": [
            "Salah: Keputusan tidak terstruktur tetap memerlukan informasi pendukung, baik dari dalam maupun luar organisasi, untuk membantu penilaian manajer.",
            "Benar: Keputusan tidak terstruktur tidak memiliki prosedur tetap sehingga membutuhkan penilaian, evaluasi, dan intuisi manajer dalam memecahkan masalah.",
            "Salah: Sistem otomatis hanya cocok untuk keputusan terstruktur yang aturannya jelas dan berulang, bukan keputusan tidak terstruktur.",
            "Salah: Memiliki prosedur tetap merupakan ciri keputusan terstruktur, bukan keputusan tidak terstruktur."
          ],
          "options": [
            "Sama sekali tidak memerlukan informasi",
            "Membutuhkan penilaian dan intuisi manajer",
            "Dapat diselesaikan oleh sistem otomatis",
            "Selalu memiliki prosedur tetap"
          ]
        },
        {
          "id": 37,
          "code": "dm-02",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Keputusan terstruktur biasanya",
          "answer": 1,
          "explain": "Keputusan terstruktur (structured decisions) bersifat berulang (repetitive) dan rutin, serta memiliki prosedur yang jelas dan baku sehingga tidak perlu diperlakukan sebagai masalah baru setiap kali muncul. Contohnya adalah menentukan kelayakan lembur karyawan atau pengisian ulang stok standar. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 2)",
          "optionExplain": [
            "Salah: Justru keputusan terstruktur paling mudah dibantu bahkan diotomatisasi oleh sistem informasi karena aturannya jelas.",
            "Benar: Keputusan terstruktur memiliki sifat rutin, berulang, dan mengikuti prosedur operasional yang pasti.",
            "Salah: Kreativitas tinggi dibutuhkan pada keputusan tidak terstruktur yang menghadapi masalah baru, bukan keputusan terstruktur.",
            "Salah: Keputusan terstruktur umumnya dibuat oleh manajer operasional atau karyawan garis depan, bukan eksekutif puncak."
          ],
          "options": [
            "Tidak dapat dibantu sistem informasi",
            "Bersifat rutin dan repetitif dengan prosedur jelas",
            "Memerlukan kreativitas tinggi",
            "Hanya dibuat oleh eksekutif puncak"
          ]
        },
        {
          "id": 38,
          "code": "dm-03",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Keputusan semiterstruktur adalah",
          "answer": 2,
          "explain": "Keputusan semiterstruktur (semistructured decisions) adalah keputusan yang hanya sebagian masalahnya memiliki jawaban pasti dari prosedur yang sudah ditetapkan, sedangkan sebagian lainnya tetap membutuhkan penilaian manusia. Biasanya keputusan ini banyak dihadapi oleh manajer tingkat menengah. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 3)",
          "optionExplain": [
            "Salah: Keputusan yang sepenuhnya bergantung pada intuisi dan penilaian tanpa prosedur baku adalah keputusan tidak terstruktur.",
            "Salah: Tidak semua keputusan semiterstruktur harus menggunakan data pasar, misalnya perancangan rencana pemasaran internal atau anggaran departemen.",
            "Benar: Keputusan semiterstruktur menggabungkan sebagian prosedur yang terdefinisi jelas dengan sebagian unsur penilaian manajerial.",
            "Salah: Keputusan tanpa komponen yang pasti sama sekali menggambarkan keputusan tidak terstruktur, bukan semiterstruktur."
          ],
          "options": [
            "Keputusan berdasarkan intuisi saja",
            "Keputusan yang selalu membutuhkan data pasar",
            "Keputusan dengan sebagian langkah yang jelas dan sebagian membutuhkan penilaian",
            "Keputusan tanpa komponen yang pasti"
          ]
        },
        {
          "id": 39,
          "code": "dm-04",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Pada organisasi, manajer tingkat senior cenderung membuat",
          "answer": 1,
          "explain": "Dalam hierarki organisasi, manajemen senior (eksekutif puncak) menghadapi banyak situasi tidak terstruktur yang bersifat strategis dan jangka panjang, seperti menentukan tujuan lima tahun ke depan atau memasuki pasar baru. Masalah ini jarang memiliki rumus baku. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 4)",
          "optionExplain": [
            "Salah: Keputusan transaksi harian ditangani oleh sistem pemrosesan transaksi dan karyawan operasional, bukan manajer senior.",
            "Benar: Manajer senior paling banyak membuat keputusan tidak terstruktur yang menuntut wawasan strategis dan penilaian mendalam.",
            "Salah: Keputusan yang sangat terstruktur umumnya menjadi tanggung jawab tingkat operasional atau sistem otomatis.",
            "Salah: Keputusan rutin harian berada pada level manajemen operasional, bukan eksekutif puncak."
          ],
          "options": [
            "Keputusan transaksi",
            "Keputusan yang sifatnya tidak terstruktur",
            "Keputusan yang sangat terstruktur",
            "Keputusan rutin harian"
          ]
        },
        {
          "id": 40,
          "code": "dm-05",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Tahap intelligence dalam proses pengambilan keputusan mencakup",
          "answer": 0,
          "explain": "Dalam model empat tahap pengambilan keputusan Simon (intelligence, design, choice, implementation), tahap intelligence adalah langkah awal untuk menemukan, mengidentifikasi, dan memahami masalah yang terjadi di organisasi, termasuk penyebab dan dampaknya. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 5)",
          "optionExplain": [
            "Benar: Tahap intelligence berfokus pada penemuan, identifikasi, dan pemahaman masalah yang perlu diselesaikan.",
            "Salah: Penghapusan atau penyaringan alternatif terjadi setelah alternatif dirancang, bukan fokus utama tahap intelligence.",
            "Salah: Penerapan solusi merupakan aktivitas pada tahap implementation.",
            "Salah: Pemilihan solusi terbaik di antara berbagai alternatif dilakukan pada tahap choice."
          ],
          "options": [
            "Mengidentifikasi dan memahami masalah",
            "Penghapusan alternatif solusi",
            "Penerapan solusi",
            "Pemilihan solusi"
          ]
        },
        {
          "id": 41,
          "code": "dm-06",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Tahap design dalam keputusan berfungsi untuk",
          "answer": 0,
          "explain": "Tahap design dalam proses pengambilan keputusan berfokus pada identifikasi, perancangan, dan eksplorasi berbagai kemungkinan alternatif solusi terhadap masalah yang telah didefinisikan pada tahap intelligence. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 6)",
          "optionExplain": [
            "Benar: Tahap design berfungsi untuk menyusun dan mengeksplorasi berbagai alternatif solusi yang dapat mengatasi masalah.",
            "Salah: Memonitor hasil pelaksanaan solusi merupakan bagian dari tahap implementation.",
            "Salah: Tahap design justru bertujuan menemukan sebanyak mungkin pilihan solusi yang layak, bukan mengabaikannya.",
            "Salah: Mengumpulkan laporan keuangan hanyalah salah satu aktivitas pengumpulan data, bukan definisi umum tahap design."
          ],
          "options": [
            "Membangun dan mengeksplorasi alternatif solusi",
            "Memonitor hasil",
            "Mengabaikan pilihan solusi",
            "Mengumpulkan laporan keuangan"
          ]
        },
        {
          "id": 42,
          "code": "dm-07",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Tahap choice adalah tahap ketika",
          "answer": 0,
          "explain": "Tahap choice adalah tahap ketiga dalam proses pengambilan keputusan ketika pengambil keputusan mengevaluasi alternatif yang telah dirancang dan memilih satu alternatif solusi terbaik untuk dijalankan. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 7)",
          "optionExplain": [
            "Benar: Pada tahap choice, pengambil keputusan memilih satu alternatif solusi terbaik di antara berbagai opsi yang tersedia.",
            "Salah: Informasi justru digunakan sebagai dasar pertimbangan memilih alternatif, bukan dihapus.",
            "Salah: Tahap choice bertujuan menyelesaikan masalah dengan memilih solusi, bukan membuat masalah baru.",
            "Salah: Pengujian atau perancangan alternatif dengan simulasi lebih berkaitan dengan tahap design sebelum keputusan akhir dipilih."
          ],
          "options": [
            "Alternatif solusi dipilih",
            "Semua informasi dihapus",
            "Masalah baru dibuat",
            "Solusi diuji dengan simulasi"
          ]
        },
        {
          "id": 43,
          "code": "dm-08",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Pada tahap implementation, organisasi harus",
          "answer": 2,
          "explain": "Tahap implementation adalah tahap terakhir dalam proses pengambilan keputusan, yaitu menjalankan alternatif solusi yang telah dipilih serta terus memantau seberapa efektif solusi tersebut bekerja untuk mengatasi masalah. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 8)",
          "optionExplain": [
            "Salah: Mengulang tahap intelligence hanya dilakukan jika hasil pemantauan menunjukkan solusi gagal, bukan tugas utama tahap implementation.",
            "Salah: Menghentikan seluruh proses bertentangan dengan tujuan penerapan dan evaluasi solusi.",
            "Benar: Pada tahap implementation, organisasi menerapkan solusi terpilih dan memantau keberhasilannya secara berkelanjutan.",
            "Salah: Mengabaikan hasil membuat organisasi tidak mengetahui apakah masalah benar-benar terselesaikan."
          ],
          "options": [
            "Mengulang tahap intelligence",
            "Menghentikan seluruh proses",
            "Melaksanakan solusi dan memantau keberhasilannya",
            "Mengabaikan hasil"
          ]
        },
        {
          "id": 44,
          "code": "dm-09",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Salah satu alasan investasi IT tidak memberikan hasil maksimal adalah",
          "answer": 1,
          "explain": "Laudon menjelaskan tiga alasan utama mengapa investasi TI tidak selalu menghasilkan kualitas keputusan yang optimal: kualitas informasi yang buruk, filter manajemen (management filters) berupa bias kognitif dan perhatian selektif manajer, serta inersia dan politik organisasi. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 9)",
          "optionExplain": [
            "Salah: Masalah utama dalam konteks investasi TI yang sudah dilakukan bukan semata teknologi tidak dipakai, melainkan faktor manusia dan organisasi yang menghambat manfaatnya.",
            "Benar: Bias manajer dan filter informasi membuat manajer sering menolak informasi yang tidak sesuai dengan keyakinan sebelumnya sehingga hasil investasi TI tidak maksimal.",
            "Salah: Organisasi modern justru sering menghadapi limpahan data, bukan ketiadaan data.",
            "Salah: Informasi di dunia nyata jarang sempurna, dan kualitas informasi yang kurang baik justru sering menjadi kendala."
          ],
          "options": [
            "Teknologi tidak digunakan dalam keputusan",
            "Bias manajer dan filter informasi",
            "Tidak ada data yang perlu dianalisis",
            "Informasi selalu sempurna"
          ]
        },
        {
          "id": 45,
          "code": "dm-10",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Organizational inertia dapat diartikan sebagai",
          "answer": 0,
          "explain": "Organizational inertia adalah kecenderungan organisasi dan kelompok birokrasi di dalamnya untuk menolak perubahan, mempertahankan cara kerja lama, dan mempertahankan kepentingan politik internal meskipun bukti informasi menunjukkan perlunya perubahan. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 10)",
          "optionExplain": [
            "Benar: Organizational inertia berarti resistensi atau keengganan organisasi untuk berubah dari kebiasaan dan struktur yang sudah mapan.",
            "Salah: Sistem yang selalu otomatis merujuk pada otomatisasi keputusan, bukan inersia organisasi.",
            "Salah: Dorongan kuat untuk berubah merupakan kebalikan dari makna inertia.",
            "Salah: Kemampuan beradaptasi cepat adalah kelincahan organisasi (agility), bertolak belakang dengan inertia."
          ],
          "options": [
            "Resistensi organisasi terhadap perubahan",
            "Sistem yang selalu otomatis",
            "Dorongan kuat untuk berubah",
            "Kemampuan beradaptasi cepat"
          ]
        },
        {
          "id": 46,
          "code": "dm-11",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "High-velocity automated decision making dicirikan dengan",
          "answer": 3,
          "explain": "High-velocity automated decision making adalah pengambilan keputusan otomatis berkecepatan tinggi yang sepenuhnya dijalankan oleh algoritma komputer tanpa campur tangan manusia secara langsung, misalnya perdagangan saham frekuensi tinggi (high-frequency trading) dan lelang iklan digital. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 11)",
          "optionExplain": [
            "Salah: Keputusan otomatis berkecepatan tinggi berlangsung dalam hitungan milidetik atau detik, bukan berhari-hari.",
            "Salah: Manusia tidak lagi terlibat langsung dalam eksekusi keputusan karena kecepatannya melampaui kemampuan manusia.",
            "Salah: Sistem otomatis berkecepatan tinggi tetap memiliki risiko kesalahan besar jika algoritma gagal, sehingga tetap memerlukan pengaman (safeguards).",
            "Benar: Ciri utama high-velocity automated decision making adalah penggunaan algoritma komputer untuk mengambil keputusan terstruktur secara sangat cepat."
          ],
          "options": [
            "Membutuhkan waktu berhari-hari",
            "Seluruh proses dijalankan oleh manusia",
            "Tidak ada risiko kesalahan",
            "Algoritma komputer membuat keputusan sangat cepat"
          ]
        },
        {
          "id": 47,
          "code": "dm-12",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Business intelligence adalah",
          "answer": 0,
          "explain": "Business intelligence (BI) adalah istilah bagi infrastruktur yang digunakan untuk mengumpulkan, menyimpan, mengintegrasikan, melaporkan, dan menganalisis data yang dihasilkan oleh aktivitas bisnis guna membantu pengambilan keputusan. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 12)",
          "optionExplain": [
            "Benar: Business intelligence merupakan infrastruktur untuk mengumpulkan, menyimpan, dan menganalisis data dari aktivitas bisnis.",
            "Salah: Program penjualan online merupakan bagian dari e-commerce, bukan definisi business intelligence.",
            "Salah: BI bertujuan mengelola dan memanfaatkan data bisnis untuk analisis, bukan sekadar menghapus data lama.",
            "Salah: BI berfungsi mendukung manajer dalam mengambil keputusan, bukan menggantikan seluruh tugas manajemen."
          ],
          "options": [
            "Infrastruktur untuk mengumpulkan, menyimpan, dan menganalisis data bisnis",
            "Program penjualan online",
            "Sistem untuk menghapus data lama",
            "Sistem untuk mengganti tugas manajemen"
          ]
        },
        {
          "id": 48,
          "code": "dm-13",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Business analytics mengacu pada",
          "answer": 2,
          "explain": "Business analytics (BA) merujuk pada kumpulan alat, metode statistik, dan teknik analitik yang digunakan untuk menganalisis, memahami, dan mengekstrak wawasan dari data yang tersedia di dalam infrastruktur BI. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 13)",
          "optionExplain": [
            "Salah: Sistem penggajian adalah sistem pemrosesan transaksi (TPS) pada fungsi sumber daya manusia, bukan business analytics.",
            "Salah: Sistem pembayaran berbasis internet termasuk infrastruktur e-commerce dan transaksi keuangan.",
            "Benar: Business analytics mengacu pada teknik dan perangkat analitik untuk mengolah dan menganalisis data bisnis.",
            "Salah: Pengumpulan data mentah hanyalah tahap awal pengelolaan data, belum mencakup proses analisis."
          ],
          "options": [
            "Sistem penggajian",
            "Sistem pembayaran berbasis internet",
            "Teknik dan alat untuk analisis data",
            "Pengumpulan data mentah saja"
          ]
        },
        {
          "id": 49,
          "code": "dm-14",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Elemen BI environment mencakup",
          "answer": 0,
          "explain": "Menurut Laudon Bab 12, lingkungan Business Intelligence (BI environment) terdiri atas enam elemen utama: data dari lingkungan bisnis, infrastruktur BI, kumpulan alat business analytics, pengguna dan metode manajerial, platform penyampaian (MIS, DSS, ESS), serta antarmuka pengguna (user interface). (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 14)",
          "optionExplain": [
            "Benar: Keenam komponen tersebut secara lengkap membentuk lingkungan BI sesuai kerangka Laudon.",
            "Salah: Cloud gaming tidak termasuk elemen lingkungan BI perusahaan.",
            "Salah: Data warehouse hanyalah bagian dari infrastruktur BI, bukan keseluruhan lingkungan BI.",
            "Salah: Aplikasi e-commerce adalah salah satu sumber data transaksi, bukan seluruh elemen lingkungan BI."
          ],
          "options": [
            "Data bisnis, infrastruktur BI, alat analitik, pengguna manajemen, platform delivery, dan antarmuka pengguna",
            "Media sosial dan cloud gaming",
            "Hanya data warehouse",
            "Aplikasi e-commerce saja"
          ]
        },
        {
          "id": 50,
          "code": "dm-15",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Salah satu kemampuan analitik BI adalah drill-down, yaitu",
          "answer": 0,
          "explain": "Drill-down adalah kemampuan analitik dalam BI yang memungkinkan pengguna berpindah dari ringkasan data tingkat tinggi (agregat) menuju rincian data pada level yang lebih detail, misalnya dari total penjualan nasional ke penjualan per kota lalu per toko. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 15)",
          "optionExplain": [
            "Benar: Drill-down memungkinkan manajer menelusuri data dari tampilan ringkasan ke tingkat yang lebih rinci.",
            "Salah: Transaksi penjualan otomatis merupakan fungsi TPS atau e-commerce, bukan kemampuan drill-down.",
            "Salah: Drill-down tidak menghapus data, melainkan menampilkan detail data yang mendasari suatu ringkasan.",
            "Salah: Mengabaikan detail adalah kebalikan dari tujuan fitur drill-down."
          ],
          "options": [
            "Melihat data pada level yang lebih rinci",
            "Melakukan transaksi penjualan otomatis",
            "Menghapus data yang tidak digunakan",
            "Mengabaikan detail"
          ]
        },
        {
          "id": 51,
          "code": "dm-16",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Contoh production report pada bidang pemasaran adalah",
          "answer": 1,
          "explain": "Production reports adalah laporan standar yang telah didefinisikan sebelumnya berdasarkan kebutuhan spesifik industri atau fungsi bisnis. Pada bidang pemasaran, contoh production report mencakup analisis efektivitas kampanye pemasaran, loyalitas pelanggan, dan market basket analysis. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 16)",
          "optionExplain": [
            "Salah: Laporan gaji bulanan merupakan laporan pada fungsi sumber daya manusia atau keuangan, bukan pemasaran.",
            "Benar: Analisis efektivitas kampanye pemasaran adalah contoh production report BI di bidang pemasaran.",
            "Salah: Laporan arus kas merupakan production report di bidang keuangan dan akuntansi.",
            "Salah: Jumlah stok bahan baku termasuk laporan operasional produksi atau rantai pasok."
          ],
          "options": [
            "Laporan gaji bulanan",
            "Analisis efektivitas kampanye pemasaran",
            "Laporan arus kas",
            "Jumlah stok bahan baku"
          ]
        },
        {
          "id": 52,
          "code": "dm-17",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Predictive analytics digunakan untuk",
          "answer": 1,
          "explain": "Predictive analytics menggunakan analisis statistik, teknik data mining, data historis, dan asumsi tertentu untuk memprediksi tren, perilaku, atau kondisi di masa depan, seperti memperkirakan risiko kredit atau potensi perpindahan pelanggan (churn). (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 17)",
          "optionExplain": [
            "Salah: Predictive analytics justru membutuhkan data historis yang kaya, bukan menghapus data lama.",
            "Benar: Predictive analytics dirancang untuk memprediksi tren dan hasil di masa depan berdasarkan pola data historis.",
            "Salah: Penentuan lokasi fisik lebih erat kaitannya dengan location analytics dan GIS, meskipun prediksi dapat menjadi pelengkap.",
            "Salah: Pengaturan jaringan komputer adalah tugas administrasi infrastruktur TI, bukan fungsi predictive analytics."
          ],
          "options": [
            "Menghapus data lama",
            "Memprediksi tren masa depan berdasarkan data historis",
            "Menentukan lokasi kantor baru",
            "Mengatur jaringan komputer"
          ]
        },
        {
          "id": 53,
          "code": "dm-18",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Big data biasanya digunakan untuk",
          "answer": 1,
          "explain": "Big data analytics memanfaatkan kumpulan data dalam volume sangat besar, beragam, dan berkecepatan tinggi untuk menggali pola perilaku pelanggan, salah satunya guna meningkatkan pengalaman belanja melalui rekomendasi dan personalisasi secara real-time. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 18)",
          "optionExplain": [
            "Salah: Big data justru berfokus pada pengolahan data dalam skala sangat besar, bukan mengurangi jumlah data.",
            "Benar: Salah satu penerapan utama big data analytics di bisnis adalah personalisasi pengalaman pelanggan secara real-time.",
            "Salah: Pemanfaatan big data bertujuan memperluas layanan dan relevansi bagi pelanggan, bukan membatasi akses mereka.",
            "Salah: Big data sangat bergantung pada kanal digital dan justru mendorong pengembangan layanan digital."
          ],
          "options": [
            "Mengurangi jumlah data",
            "Meningkatkan pengalaman belanja dengan personalisasi real-time",
            "Membatasi akses pelanggan",
            "Menghentikan layanan digital"
          ]
        },
        {
          "id": 54,
          "code": "dm-19",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Operational intelligence digunakan untuk",
          "answer": 2,
          "explain": "Operational intelligence (OI) adalah pemantauan dan analisis aktivitas bisnis secara real-time dengan memanfaatkan aliran data langsung dari sensor, perangkat IoT, transaksi, dan operasi harian untuk mendukung keputusan operasional seketika. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 19)",
          "optionExplain": [
            "Salah: Operational intelligence mengotomatisasi pemantauan aktivitas bisnis sehingga mengurangi beban kerja manual.",
            "Salah: OI justru menangkap dan memproses aliran data secara berkelanjutan, bukan menghapusnya.",
            "Benar: Operational intelligence menganalisis data sensor dan aktivitas operasional bisnis secara langsung (real-time).",
            "Salah: Analisis data secara langsung justru meningkatkan ketepatan dan kecepatan respons operasional."
          ],
          "options": [
            "Menambah beban kerja manual",
            "Menghapus aliran data",
            "Menganalisis data sensor dan aktivitas bisnis secara langsung",
            "Mengurangi ketepatan analisis"
          ]
        },
        {
          "id": 55,
          "code": "dm-20",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Location analytics memungkinkan perusahaan",
          "answer": 0,
          "explain": "Location analytics adalah kemampuan memperoleh wawasan bisnis dari komponen lokasi atau geografis dalam data, seperti data GPS ponsel, lokasi sensor, peta digital, dan persebaran pelanggan. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 20)",
          "optionExplain": [
            "Benar: Location analytics menghubungkan data berbasis lokasi dengan data bisnis untuk menghasilkan wawasan strategis dan operasional.",
            "Salah: Location analytics justru memanfaatkan data geografis sebagai inti analisis, bukan mengabaikannya.",
            "Salah: Koordinat atau atribut lokasi merupakan elemen penting agar analisis spasial dapat dilakukan.",
            "Salah: Menghapus lokasi pelanggan akan menghilangkan nilai utama dari location analytics."
          ],
          "options": [
            "Menghubungkan data lokasi untuk memperoleh insight bisnis",
            "Mengabaikan data geografis",
            "Mengirim data tanpa koordinat",
            "Menghapus lokasi pelanggan"
          ]
        },
        {
          "id": 56,
          "code": "dm-21",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "GIS (Geographic Information System) digunakan untuk",
          "answer": 1,
          "explain": "Geographic Information System (GIS) adalah kategori khusus alat location analytics yang membantu pengambil keputusan memvisualisasikan masalah yang berkaitan dengan pemetaan dengan cara menghubungkan data lokasi dan atribut bisnis ke dalam peta digital. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 21)",
          "optionExplain": [
            "Salah: GIS memetakan lokasi secara akurat dan terstruktur, bukan mengacak lokasi data.",
            "Benar: GIS mengaitkan data geografis dan data bisnis ke dalam representasi peta agar pola spasial mudah dianalisis.",
            "Salah: GIS memanfaatkan data dari sensor atau sumber spasial, bukan menghapus sensor lokasi.",
            "Salah: Memblokir akses area tertentu bukan tujuan utama GIS dalam konteks business intelligence."
          ],
          "options": [
            "Mengacak lokasi data",
            "Menghubungkan data geografis ke peta",
            "Menghapus sensor lokasi",
            "Memblokir akses area tertentu"
          ]
        },
        {
          "id": 57,
          "code": "dm-22",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Decision support systems (DSS) dirancang untuk",
          "answer": 1,
          "explain": "Decision Support Systems (DSS) adalah sistem informasi yang dirancang khusus untuk membantu manajer menengah dan analis dalam mengambil keputusan semiterstruktur maupun tidak terstruktur dengan menggunakan model analitik, analisis what-if, dan pengolahan data fleksibel. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 22)",
          "optionExplain": [
            "Salah: Menjalankan operasi mesin pabrik secara langsung merupakan tugas sistem kendali industri atau sistem operasional, bukan DSS.",
            "Benar: DSS mendukung keputusan semiterstruktur melalui berbagai model analitik dan simulasi data.",
            "Salah: Pengelolaan transaksi keuangan rutin ditangani oleh Transaction Processing Systems (TPS).",
            "Salah: DSS merupakan salah satu platform penyampaian di dalam ekosistem BI, bukan pengganti keseluruhan BI."
          ],
          "options": [
            "Menjalankan operasi pabrik",
            "Mendukung keputusan semiterstruktur melalui model analitik",
            "Mengelola transaksi keuangan rutin",
            "Menggantikan keseluruhan kebutuhan BI"
          ]
        },
        {
          "id": 58,
          "code": "dm-23",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Contoh analisis dalam DSS adalah",
          "answer": 0,
          "explain": "DSS memanfaatkan pemodelan matematis dan analitik seperti analisis what-if (menguji dampak perubahan asumsi terhadap hasil) dan sensitivity analysis (menguji seberapa sensitif output terhadap perubahan berulang pada satu atau lebih variabel). (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 23)",
          "optionExplain": [
            "Benar: Analisis what-if dan sensitivity analysis merupakan teknik analitik inti yang biasa digunakan dalam DSS.",
            "Salah: Gameplay simulasi adalah aplikasi hiburan, bukan jenis analisis keputusan dalam DSS bisnis.",
            "Salah: Pengolahan data sensor otomatis lebih mencirikan operational intelligence atau sistem IoT.",
            "Salah: Penyaringan e-mail merupakan fungsi keamanan atau produktivitas komunikasi, bukan analisis DSS."
          ],
          "options": [
            "Analisis “what-if” dan sensitivity analysis",
            "Gameplay simulasi",
            "Pengolahan data sensor otomatis",
            "Penyaringan e-mail"
          ]
        },
        {
          "id": 59,
          "code": "dm-24",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Balanced Scorecard mengukur kinerja dalam dimensi",
          "answer": 2,
          "explain": "Kerangka Balanced Scorecard (BSC) melengkapi pengukuran kinerja keuangan tradisional dengan tiga dimensi lain sehingga mencakup empat dimensi: finansial, proses bisnis internal, pelanggan, serta pembelajaran dan pertumbuhan. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 24)",
          "optionExplain": [
            "Salah: Balanced Scorecard justru dibuat untuk mengatasi keterbatasan pengukuran yang hanya melihat aspek finansial.",
            "Salah: Dimensi BSC tidak terbatas pada pemasaran dan produksi, melainkan mencakup empat perspektif menyeluruh.",
            "Benar: Empat dimensi Balanced Scorecard adalah finansial, proses bisnis, pelanggan, serta pembelajaran dan pertumbuhan.",
            "Salah: Mengukur aspek operasional saja tidak mencerminkan keseimbangan perspektif strategis dalam Balanced Scorecard."
          ],
          "options": [
            "Hanya finansial",
            "Hanya pemasaran dan produksi",
            "Finansial, proses bisnis, pelanggan, pembelajaran dan pertumbuhan",
            "Hanya operasional"
          ]
        },
        {
          "id": 60,
          "code": "dm-25",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Business Performance Management (BPM) bertujuan untuk",
          "answer": 1,
          "explain": "Business Performance Management (BPM) adalah metodologi manajemen yang menerjemahkan strategi perusahaan (seperti diferensiasi, biaya rendah, atau pertumbuhan pasar) secara sistematis menjadi target-target operasional yang terukur melalui KPI. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 25)",
          "optionExplain": [
            "Salah: Penentuan harga barang hanyalah satu keputusan pemasaran, bukan tujuan utama kerangka BPM.",
            "Benar: BPM bertujuan menerjemahkan strategi organisasi menjadi serangkaian target operasional yang dapat dipantau.",
            "Salah: BPM justru bergantung pada indikator kinerja utama (KPI) untuk memantau pencapaian target.",
            "Salah: Menyusun strategi tanpa target bertentangan dengan prinsip BPM yang menekankan pengukuran kinerja."
          ],
          "options": [
            "Menentukan harga barang",
            "Menerjemahkan strategi menjadi target operasional",
            "Menghapus indikator kinerja",
            "Menyusun strategi tanpa target"
          ]
        },
        {
          "id": 61,
          "code": "dm-26",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Executive Support Systems (ESS) membantu",
          "answer": 1,
          "explain": "Executive Support Systems (ESS) dirancang untuk membantu eksekutif tingkat senior memantau informasi kinerja perusahaan yang paling penting melalui portal, dashboard, dan ringkasan data internal maupun eksternal, dengan kemampuan drill-down jika diperlukan. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 26)",
          "optionExplain": [
            "Salah: Penyimpanan dokumen fisik merupakan pekerjaan arsip manual, bukan fungsi ESS.",
            "Benar: ESS menyajikan informasi kinerja penting secara ringkas dan visual untuk membantu pengambilan keputusan eksekutif.",
            "Salah: Pegawai operasional mengelola transaksi menggunakan TPS, bukan ESS.",
            "Salah: ESS mengintegrasikan data secara otomatis dari berbagai sistem internal dan sumber eksternal, bukan pengumpulan manual."
          ],
          "options": [
            "Penyimpanan dokumen fisik",
            "Eksekutif memahami informasi kinerja penting",
            "Pegawai operasional mengelola transaksi",
            "Pengumpulan data manual"
          ]
        },
        {
          "id": 62,
          "code": "dm-27",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Group Decision Support Systems (GDSS) membantu kelompok dengan",
          "answer": 3,
          "explain": "Group Decision Support Systems (GDSS) adalah sistem interaktif berbasis komputer yang memfasilitasi pemecahan masalah tidak terstruktur oleh sekelompok pengambil keputusan melalui fitur pengumpulan, pengurutan, pengeditan, dan pemeringkatan ide secara kolaboratif. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 27)",
          "optionExplain": [
            "Salah: GDSS justru memfasilitasi dan memperkaya diskusi kelompok agar lebih terstruktur dan produktif.",
            "Salah: GDSS membantu menampilkan ide peserta secara terbuka, sering kali secara anonim agar semua ide dinilai objektif, bukan disembunyikan.",
            "Salah: GDSS bertujuan meningkatkan efektivitas kolaborasi dan partisipasi diskusi, bukan menguranginya.",
            "Benar: GDSS menyediakan alat kolaboratif bagi kelompok untuk mengumpulkan, mengurutkan, dan mengedit ide bersama."
          ],
          "options": [
            "Menghapus diskusi kelompok",
            "Menyembunyikan ide peserta",
            "Mengurangi diskusi",
            "Mengumpulkan, mengurutkan, dan mengedit ide secara kolaboratif"
          ]
        },
        {
          "id": 63,
          "code": "dm-28",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Contoh alat dalam GDSS adalah",
          "answer": 1,
          "explain": "GDSS menggunakan perangkat kolaborasi khusus seperti ruang pertemuan elektronik atau ruang kolaborasi virtual yang dilengkapi kuesioner elektronik, alat brainstorming, pengumpulan ide, serta pemungutan suara dan pemeringkatan prioritas. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 28)",
          "optionExplain": [
            "Salah: Mesin cetak manual adalah perangkat mekanis lama yang tidak memiliki fungsi kolaborasi keputusan kelompok.",
            "Benar: Ruang kolaborasi virtual dengan fasilitas pengumpulan dan pengolahan ide merupakan contoh nyata alat GDSS.",
            "Salah: Sistem inventaris berfungsi mencatat dan mengendalikan persediaan barang, bukan diskusi keputusan kelompok.",
            "Salah: Spreadsheet pribadi bersifat individual dan tidak dirancang khusus untuk fasilitasi rapat keputusan kelompok."
          ],
          "options": [
            "Mesin cetak manual",
            "Ruang kolaborasi virtual dengan fasilitas pengumpulan ide",
            "Sistem inventaris",
            "Spreadsheet pribadi"
          ]
        },
        {
          "id": 64,
          "code": "dm-29",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Salah satu faktor penting keberhasilan BI adalah",
          "answer": 1,
          "explain": "Visualisasi data (seperti grafik, peta, dan dashboard interaktif) merupakan komponen antarmuka yang sangat penting bagi keberhasilan BI karena membantu manajer mengenali pola, tren, dan anomali dalam data kompleks secara cepat. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 29)",
          "optionExplain": [
            "Salah: Data historis sangat dibutuhkan oleh BI untuk analisis tren dan prediksi, sehingga tidak boleh dihapus seluruhnya.",
            "Benar: Visualisasi data yang baik mempermudah pengguna menafsirkan data dan mengambil keputusan dengan tepat.",
            "Salah: Antarmuka pengguna yang buruk akan membuat sistem BI sulit dimanfaatkan oleh manajer bisnis.",
            "Salah: BI justru dibangun agar manajemen memperoleh akses informasi yang cepat dan relevan, bukan diblokir."
          ],
          "options": [
            "Menghapus semua data historis",
            "Hadirnya visualisasi data yang memudahkan interpretasi",
            "Mengabaikan antarmuka pengguna",
            "Memblokir akses manajemen"
          ]
        },
        {
          "id": 65,
          "code": "dm-30",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Contoh nyata pemanfaatan IoT untuk keputusan bisnis menurut materi adalah",
          "answer": 3,
          "explain": "Dalam materi Laudon Bab 12 tentang Big Data dan IoT untuk pengambilan keputusan, contoh nyata pemanfaatan IoT adalah pertanian presisi (precision agriculture) yang memakai sensor tanah, cuaca, dan mesin pertanian untuk membantu petani mengoptimalkan penggunaan air, pupuk, dan hasil panen. (Sumber: Latihan Soal K11 - Peningkatan Pengambilan Keputusan (Study with Edu) No. 30)",
          "optionExplain": [
            "Salah: Mesin kasir digital (POS) merupakan perangkat transaksi standar, bukan contoh utama pemanfaatan sensor IoT dalam materi tersebut.",
            "Salah: Pemindaian barcode manual tidak menggunakan jaringan sensor IoT real-time.",
            "Salah: Penghapusan inventori secara berkala bukan contoh pemanfaatan IoT untuk pengambilan keputusan bisnis.",
            "Benar: Sensor pertanian presisi memanfaatkan IoT dan analitik data untuk membantu petani membuat keputusan yang lebih efisien."
          ],
          "options": [
            "Mesin kasir digital",
            "Barcode manual di toko kecil",
            "Penghapusan inventori secara berkala",
            "Sensor pertanian presisi untuk membantu petani meningkatkan efisiensi"
          ]
        },
        {
          "id": 66,
          "code": "dm-31",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Keputusan yang membutuhkan judgment dan insight dari pengambil keputusan disebut keputusan...",
          "answer": 4,
          "explain": "Menurut klasifikasi tipe keputusan Laudon, keputusan tidak terstruktur (unstructured decisions) adalah keputusan yang menuntut penilaian (judgment), evaluasi, dan wawasan (insight) dari pengambil keputusan karena tidak ada prosedur baku yang disepakati. (Sumber: Kuis 4 SI 2025 (Google Form) No. 1)",
          "optionExplain": [
            "Salah: Keputusan semi-terstruktur masih memiliki sebagian prosedur yang jelas, sehingga tidak seluruhnya bergantung pada judgment dan insight.",
            "Salah: Istilah strategis merujuk pada tingkat manajerial atau cakupan waktu, bukan klasifikasi struktur keputusan yang dimaksud definisi tersebut.",
            "Salah: Keputusan terstruktur bersifat rutin dan memiliki prosedur pasti sehingga tidak membutuhkan judgment mendalam.",
            "Salah: Operasional mengacu pada tingkat manajemen pelaksana harian, bukan jenis struktur keputusan yang membutuhkan insight.",
            "Benar: Keputusan tidak terstruktur secara spesifik didefinisikan sebagai keputusan yang membutuhkan judgment, evaluasi, dan insight pengambil keputusan."
          ],
          "options": [
            "Semi-terstruktur",
            "Strategis",
            "Terstruktur",
            "Operasional",
            "Tidak terstruktur"
          ]
        },
        {
          "id": 67,
          "code": "dm-32",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Manajer operasional cenderung membuat keputusan yang...",
          "answer": 3,
          "explain": "Manajer operasional mengawasi aktivitas harian organisasi sehingga sebagian besar keputusan yang dibuatnya bersifat terstruktur, rutin, berulang, dan mengikuti aturan atau prosedur yang teratur. (Sumber: Kuis 4 SI 2025 (Google Form) No. 2)",
          "optionExplain": [
            "Salah: Keputusan yang sepenuhnya strategis merupakan tanggung jawab manajemen senior atau eksekutif puncak.",
            "Salah: Keputusan yang sangat tidak terstruktur umumnya dihadapi oleh manajemen tingkat atas, bukan operasional.",
            "Salah: Inovasi jangka panjang merupakan ranah perencanaan strategis manajemen senior.",
            "Benar: Manajer operasional menangani kegiatan harian yang bersifat lebih rutin, teratur, dan terstruktur.",
            "Salah: Politik organisasi lebih dominan memengaruhi keputusan strategis tingkat atas dibanding keputusan operasional rutin."
          ],
          "options": [
            "sepenuhnya strategis",
            "sangat tidak terstruktur",
            "penuh inovasi jangka panjang",
            "lebih rutin dan teratur",
            "sangat dipengaruhi politik organisasi"
          ]
        },
        {
          "id": 68,
          "code": "dm-33",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Tahap design dalam proses pengambilan keputusan berfokus pada...",
          "answer": 4,
          "explain": "Dalam empat tahap proses pengambilan keputusan (intelligence, design, choice, implementation), tahap design berfokus pada mengidentifikasi, mengembangkan, dan mengevaluasi berbagai alternatif solusi yang mungkin untuk masalah yang telah ditemukan. (Sumber: Kuis 4 SI 2025 (Google Form) No. 3)",
          "optionExplain": [
            "Salah: Memilih satu alternatif terbaik merupakan fokus dari tahap choice.",
            "Salah: Menyusun KPI berkaitan dengan manajemen kinerja (BPM/Balanced Scorecard), bukan definisi umum tahap design.",
            "Salah: Menemukan dan memahami masalah merupakan fokus tahap intelligence.",
            "Salah: Memonitor hasil keputusan dilakukan pada tahap implementation.",
            "Benar: Tahap design berfokus pada merancang dan mengevaluasi berbagai solusi yang mungkin diterapkan."
          ],
          "options": [
            "memilih alternatif",
            "menyusun KPI",
            "menemukan masalah",
            "memonitor hasil keputusan",
            "mengevaluasi solusi yang mungkin"
          ]
        },
        {
          "id": 69,
          "code": "dm-34",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Menurut Mintzberg, peran spokesperson termasuk ke dalam kategori...",
          "answer": 4,
          "explain": "Menurut model perilaku manajer Henry Mintzberg, peran manajerial dibagi menjadi tiga kategori: interpersonal (figurehead, leader, liaison), informasional (nerve center/monitor, disseminator, spokesperson), dan decisional (entrepreneur, disturbance handler, resource allocator, negotiator). Peran spokesperson masuk kategori informasional. (Sumber: Kuis 4 SI 2025 (Google Form) No. 4)",
          "optionExplain": [
            "Salah: Kategori teknis tidak termasuk dalam tiga kategori peran manajerial menurut Mintzberg.",
            "Salah: Operasional merupakan tingkatan manajemen, bukan kategori peran dalam klasifikasi Mintzberg.",
            "Salah: Analitis bukan merupakan salah satu dari tiga kategori peran manajerial Mintzberg.",
            "Salah: Kategori interpersonal mencakup peran figurehead, leader, dan liaison, bukan spokesperson.",
            "Benar: Spokesperson (juru bicara yang menyampaikan informasi organisasi ke pihak luar) termasuk kategori peran informasional."
          ],
          "options": [
            "teknis",
            "operasional",
            "analitis",
            "interpersonal",
            "informasional"
          ]
        },
        {
          "id": 70,
          "code": "dm-35",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Salah satu alasan investasi TI kadang tidak menghasilkan hasil optimal adalah...",
          "answer": 4,
          "explain": "Laudon mengidentifikasi tiga faktor penyebab investasi TI tidak selalu memberikan hasil keputusan yang optimal: kualitas informasi yang buruk, penyaringan manajemen (management filters), serta inersia dan politik organisasi. Penyaringan manajemen terjadi karena bias dan perhatian selektif manajer terhadap informasi. (Sumber: Kuis 4 SI 2025 (Google Form) No. 5)",
          "optionExplain": [
            "Salah: Masalah yang sering terjadi adalah kualitas informasi yang rendah atau tidak akurat, bukan kualitas yang terlalu besar.",
            "Salah: Pada kenyataannya manajer memiliki keterbatasan kognitif dan bias sehingga tidak selalu objektif.",
            "Salah: Kurangnya sensor IoT bersifat kasuistis dan bukan alasan umum mengapa investasi TI secara luas gagal optimal.",
            "Salah: Sistem TI pada dasarnya dapat diprogram sesuai kebutuhan bisnis, sehingga pernyataan ini keliru.",
            "Benar: Adanya penyaringan manajemen (management filters) membuat manajer mengabaikan informasi yang bertentangan dengan anggapan awal mereka."
          ],
          "options": [
            "kualitas informasi terlalu besar",
            "manajer selalu objektif",
            "kurangnya sensor IoT",
            "sistem TI tidak bisa diprogram",
            "adanya penyaringan manajemen"
          ]
        },
        {
          "id": 71,
          "code": "dm-36",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Sistem yang mampu menghasilkan laporan, dashboard, dan drill-down termasuk bagian dari...",
          "answer": 4,
          "explain": "Business Intelligence (BI) mencakup kemampuan analitik utama seperti production reports, parameterized reports, dashboard atau scorecard, ad hoc query, drill-down, serta forecasts dan skenario untuk mendukung pengambilan keputusan. (Sumber: Kuis 4 SI 2025 (Google Form) No. 6)",
          "optionExplain": [
            "Salah: E-commerce berfokus pada transaksi jual beli barang atau jasa secara digital, bukan pelaporan analitik dan drill-down.",
            "Salah: Managerial accounting adalah disiplin akuntansi internal, bukan kategori sistem informasi untuk dashboard dan drill-down secara luas.",
            "Salah: IoT Framework berfokus pada konektivitas dan pengelolaan perangkat sensor, bukan sistem pelaporan BI secara umum.",
            "Salah: Planning System merujuk pada sistem perencanaan spesifik, bukan payung sistem yang menyediakan laporan, dashboard, dan drill-down.",
            "Benar: Kemampuan menghasilkan laporan, dashboard, dan drill-down merupakan fungsi inti dari sistem Business Intelligence."
          ],
          "options": [
            "E-commerce",
            "Managerial Accounting",
            "IoT Framework",
            "Planning System",
            "Business Intelligence"
          ]
        },
        {
          "id": 72,
          "code": "dm-37",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Analisis yang digunakan untuk memprediksi tren masa depan disebut...",
          "answer": 1,
          "explain": "Predictive analytics adalah jenis analitik yang memanfaatkan data historis, statistik, dan teknik data mining untuk memperkirakan tren, pola, serta kejadian di masa depan. (Sumber: Kuis 4 SI 2025 (Google Form) No. 7)",
          "optionExplain": [
            "Salah: Sensitivity analysis digunakan untuk menguji dampak perubahan satu atau beberapa variabel terhadap hasil dalam suatu model, bukan khusus memprediksi tren masa depan.",
            "Benar: Predictive analytics secara khusus digunakan untuk memprediksi tren dan hasil di masa depan.",
            "Salah: Root cause analysis bertujuan mencari akar penyebab suatu masalah yang sudah terjadi.",
            "Salah: OLAP digunakan untuk analisis data multidimensi secara interaktif, bukan istilah khusus untuk prediksi tren masa depan.",
            "Salah: Diagnostics modeling berfokus menjelaskan mengapa suatu kejadian di masa lalu terjadi, bukan memprediksi masa depan."
          ],
          "options": [
            "Sensitivity analysis",
            "Predictive analytics",
            "Root cause analysis",
            "OLAP",
            "Diagnostics modeling"
          ]
        },
        {
          "id": 73,
          "code": "dm-38",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "GIS digunakan dalam konteks bisnis untuk...",
          "answer": 4,
          "explain": "Geographic Information System (GIS) digunakan dalam bisnis untuk memetakan dan memvisualisasikan data berbasis lokasi pada peta digital, misalnya untuk memilih lokasi cabang baru, menganalisis sebaran pelanggan, atau merencanakan rute distribusi. (Sumber: Kuis 4 SI 2025 (Google Form) No. 8)",
          "optionExplain": [
            "Salah: Pengembangan KPI merupakan bagian dari manajemen kinerja seperti Balanced Scorecard dan BPM, bukan fungsi utama GIS.",
            "Salah: Penentuan biaya tetap adalah tugas akuntansi biaya dan keuangan.",
            "Salah: Penghitungan korelasi variabel secara umum dilakukan dengan perangkat lunak statistik, bukan tujuan utama GIS.",
            "Salah: Mining pada data transaksi merupakan fungsi data mining secara umum, tidak spesifik pada pemetaan geografis.",
            "Benar: GIS berfungsi memetakan data bisnis yang memiliki atribut lokasi geografis ke dalam tampilan peta."
          ],
          "options": [
            "mengembangkan KPI",
            "menentukan biaya tetap",
            "menghitung korelasi variabel",
            "melakukan mining pada data transaksi",
            "memetakan data berbasis lokasi"
          ]
        },
        {
          "id": 74,
          "code": "dm-39",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "ESS terutama digunakan oleh...",
          "answer": 1,
          "explain": "Executive Support Systems (ESS) dirancang khusus untuk mendukung eksekutif tingkat atas (senior management) dalam mengambil keputusan strategis yang tidak terstruktur melalui ringkasan kinerja perusahaan dan tren eksternal. (Sumber: Kuis 4 SI 2025 (Google Form) No. 9)",
          "optionExplain": [
            "Salah: Middle manager lebih banyak menggunakan MIS dan DSS untuk pemantauan dan analisis semiterstruktur.",
            "Benar: ESS terutama digunakan oleh eksekutif tingkat atas untuk memantau kinerja strategis perusahaan secara menyeluruh.",
            "Salah: Analis data lebih banyak menggunakan alat analitik mendalam, DSS, atau perangkat data mining.",
            "Salah: Teknisi jaringan bertugas mengelola infrastruktur TI, bukan pengguna utama ESS.",
            "Salah: Karyawan operasional menggunakan Transaction Processing Systems (TPS) untuk aktivitas harian."
          ],
          "options": [
            "middle manager",
            "eksekutif tingkat atas",
            "analis data",
            "teknisi jaringan",
            "karyawan operasional"
          ]
        },
        {
          "id": 75,
          "code": "dm-40",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Balanced Scorecard mengevaluasi kinerja organisasi dari beberapa perspektif, kecuali...",
          "answer": 2,
          "explain": "Balanced Scorecard (BSC) mengevaluasi kinerja organisasi dari empat perspektif utama: Keuangan (financial), Proses Bisnis (business process), Pelanggan (customer), serta Pembelajaran dan Pertumbuhan (learning and growth). Perspektif Lingkungan bukan merupakan bagian dari empat perspektif standar Balanced Scorecard. (Sumber: Kuis 4 SI 2025 (Google Form) No. 10)",
          "optionExplain": [
            "Salah: Proses Bisnis adalah salah satu dari empat perspektif resmi dalam Balanced Scorecard.",
            "Salah: Keuangan adalah salah satu dari empat perspektif resmi dalam Balanced Scorecard.",
            "Benar: Lingkungan bukan termasuk empat perspektif standar Balanced Scorecard, sehingga merupakan jawaban yang tepat untuk soal pengecualian ini.",
            "Salah: Pelanggan adalah salah satu dari empat perspektif resmi dalam Balanced Scorecard.",
            "Salah: Pembelajaran dan Pertumbuhan adalah salah satu dari empat perspektif resmi dalam Balanced Scorecard."
          ],
          "options": [
            "Proses Bisnis",
            "Keuangan",
            "Lingkungan",
            "Pelanggan",
            "Pembelajaran & Pertumbuhan"
          ]
        },
        {
          "id": 76,
          "code": "dm-41",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam konteks BI, drill-down paling tepat digunakan ketika seorang manajer ingin...",
          "answer": 3,
          "explain": "Drill-down adalah kemampuan BI untuk beralih dari data ringkasan tingkat tinggi (agregat) menuju rincian data yang lebih detail agar manajer dapat menemukan penyebab di balik angka ringkasan tersebut. (Sumber: Kuis 4 SI 2025 (Google Form) No. 11)",
          "optionExplain": [
            "Salah: Drill-down justru membuka data lebih rinci, bukan mengurangi volume data dalam laporan.",
            "Salah: Melihat ringkasan data tingkat tinggi adalah tampilan agregat (roll-up), kebalikan dari drill-down.",
            "Salah: Melakukan simulasi skenario merupakan fungsi analisis what-if atau pemodelan skenario, bukan drill-down.",
            "Benar: Drill-down paling tepat dipakai ketika manajer ingin menelusuri detail penyusun dari suatu data agregat.",
            "Salah: Drill-down bekerja berdasarkan data historis atau aktual yang tersimpan, bukan membuat asumsi tanpa data."
          ],
          "options": [
            "mengurangi volume data dalam laporan",
            "melihat ringkasan data tingkat tinggi",
            "melakukan simulasi skenario",
            "menelusuri detail dari data agregat",
            "membuat asumsi baru tanpa data historis"
          ]
        },
        {
          "id": 77,
          "code": "dm-42",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Pada sistem DSS, sensitivity analysis digunakan untuk...",
          "answer": 4,
          "explain": "Pada sistem DSS, sensitivity analysis (analisis sensitivitas) menanyakan pertanyaan what-if secara berulang untuk mengamati seberapa besar perubahan pada output atau hasil ketika satu atau lebih variabel input diubah nilainya. (Sumber: Kuis 4 SI 2025 (Google Form) No. 12)",
          "optionExplain": [
            "Salah: Mengelompokkan data ke dalam cluster merupakan teknik clustering dalam data mining atau machine learning.",
            "Salah: Menggabungkan database berbeda adalah proses integrasi data atau ETL, bukan sensitivity analysis.",
            "Salah: Membangun model prediksi otomatis merupakan fungsi machine learning atau predictive modeling.",
            "Salah: Mencari pola pada data besar adalah fungsi umum data mining dan big data analytics.",
            "Benar: Sensitivity analysis menguji bagaimana perubahan variabel input tertentu memengaruhi perubahan output model keputusan."
          ],
          "options": [
            "mengelompokkan data ke dalam cluster",
            "menggabungkan database berbeda",
            "membangun model prediksi otomatis",
            "mencari pola data besar",
            "menguji perubahan output akibat perubahan variabel tertentu"
          ]
        },
        {
          "id": 78,
          "code": "dm-43",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Data yang berasal dari sensor IoT dan diproses secara real-time umumnya termasuk kategori...",
          "answer": 0,
          "explain": "Data yang dihasilkan secara terus-menerus oleh sensor IoT dan diproses secara real-time memiliki kecepatan aliran sangat tinggi sehingga dikategorikan sebagai high-velocity streaming data. (Sumber: Kuis 4 SI 2025 (Google Form) No. 13)",
          "optionExplain": [
            "Benar: Aliran data real-time dari sensor IoT yang masuk terus-menerus dengan cepat disebut high-velocity streaming data.",
            "Salah: Duplicate transactional data berarti data transaksi yang ganda, bukan karakteristik aliran data sensor real-time.",
            "Salah: Batch data diproses secara berkelompok pada interval waktu tertentu, bukan secara real-time.",
            "Salah: Cold archives adalah data arsip lama yang jarang diakses dan disimpan untuk jangka panjang.",
            "Salah: Static data adalah data tetap yang jarang berubah, bertolak belakang dengan data sensor real-time."
          ],
          "options": [
            "high-velocity streaming data",
            "duplicate transactional data",
            "unstructured batch data",
            "cold archives",
            "static data"
          ]
        },
        {
          "id": 79,
          "code": "dm-44",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam predictive analytics, model biasanya dibangun menggunakan kombinasi...",
          "answer": 1,
          "explain": "Dalam predictive analytics, model prediksi dibangun dengan mengombinasikan analisis statistik, teknik data mining, data historis (variabel historis), serta asumsi tertentu untuk memperkirakan kondisi masa depan. (Sumber: Kuis 4 SI 2025 (Google Form) No. 14)",
          "optionExplain": [
            "Salah: Tanpa data historis, model predictive analytics tidak memiliki dasar empiris untuk mempelajari pola masa lalu.",
            "Benar: Predictive analytics menggabungkan metode statistik, data mining, dan variabel historis untuk menghasilkan prediksi.",
            "Salah: Asumsi acak dan non-statistik tidak menghasilkan model prediksi yang dapat dipertanggungjawabkan secara ilmiah.",
            "Salah: Inspeksi visual berbasis gambar hanyalah satu domain sempit dan bukan fondasi umum predictive analytics bisnis.",
            "Salah: Menggunakan data transaksi terkini saja tidak cukup untuk menangkap pola dan tren jangka panjang."
          ],
          "options": [
            "referensi manual tanpa data historis",
            "statistik, data mining, dan variabel historis",
            "asumsi acak dan non-statistik",
            "inspeksi visual berbasis gambar",
            "hanya data transaksi terkini"
          ]
        },
        {
          "id": 80,
          "code": "dm-45",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Proses mining efektif digunakan ketika perusahaan ingin...",
          "answer": 3,
          "explain": "Process mining adalah teknik analitik yang mengekstrak pengetahuan dari event log sistem informasi (seperti ERP atau CRM) untuk memetakan, memantau, dan menganalisis alur proses bisnis aktual yang benar-benar terjadi, termasuk menemukan hambatan (bottleneck) dan penyimpangan. (Sumber: Kuis 4 SI 2025 (Google Form) No. 15)",
          "optionExplain": [
            "Salah: Memvisualisasikan lokasi pelanggan merupakan fungsi GIS dan location analytics, bukan process mining.",
            "Salah: Menjalankan simulasi pasar lebih terkait dengan pemodelan simulasi atau DSS pemasaran.",
            "Salah: Process mining justru berbasis data log aktual, bukan mendesain KPI tanpa data.",
            "Benar: Process mining efektif digunakan untuk menganalisis alur proses bisnis aktual berdasarkan catatan log sistem.",
            "Salah: Process mining tidak berfungsi menyaring bias manajemen secara otomatis, melainkan mengungkap fakta alur proses."
          ],
          "options": [
            "memvisualisasi lokasi pelanggan",
            "menjalankan simulasi pasar",
            "mendesain KPI baru tanpa data",
            "menganalisis alur proses aktual berdasarkan log sistem",
            "melakukan filter manajemen secara otomatis"
          ]
        },
        {
          "id": 81,
          "code": "dm-46",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Balanced Scorecard secara teknis membantu eksekutif dengan cara...",
          "answer": 2,
          "explain": "Balanced Scorecard adalah kerangka kerja manajemen strategis yang melengkapi ukuran keuangan tradisional dengan dimensi operasional lain, yaitu proses bisnis, pelanggan, serta pembelajaran dan pertumbuhan. Secara teknis, sistem ini menyajikan indikator kinerja utama (KPI) lintas dimensi organisasi agar eksekutif memperoleh pandangan menyeluruh terhadap pencapaian strategi. (Sumber: Kuis 4 SI 2025 (Google Form) No. 16)",
          "optionExplain": [
            "Salah: Analisis regresi mandiri adalah fungsi perangkat statistik atau analitik prediktif, bukan tujuan utama Balanced Scorecard.",
            "Salah: Auto forecasting merupakan fitur peramalan deret waktu, bukan mekanisme inti Balanced Scorecard.",
            "Benar: Balanced Scorecard menyajikan indikator kinerja utama lintas empat dimensi organisasi (keuangan, proses bisnis, pelanggan, dan pembelajaran serta pertumbuhan) bagi eksekutif.",
            "Salah: Pencatatan aktivitas operasional harian adalah peran Transaction Processing System (TPS), bukan Balanced Scorecard.",
            "Salah: Pemrosesan sinyal IoT dalam milidetik dilakukan oleh sistem pemrosesan aliran data (stream processing), bukan Balanced Scorecard."
          ],
          "options": [
            "menjalankan analisis regresi secara mandiri",
            "melakukan auto forecasting",
            "menyajikan indikator kinerja lintas dimensi organisasi",
            "mencatat aktivitas operasional harian",
            "memproses sinyal IoT dalam milidetik"
          ]
        },
        {
          "id": 82,
          "code": "dm-47",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Pada ESS, salah satu fitur penting adalah kemampuan drill-through, yaitu...",
          "answer": 1,
          "explain": "Pada Executive Support System (ESS), kemampuan drill-through atau drill-down memungkinkan eksekutif menelusuri laporan ringkas tingkat atas hingga ke data operasional yang lebih rinci atau data mentah di baliknya untuk menemukan akar penyebab suatu anomali atau tren. (Sumber: Kuis 4 SI 2025 (Google Form) No. 17)",
          "optionExplain": [
            "Salah: Menghapus data yang tidak relevan merupakan bagian dari pembersihan data (data cleansing), bukan drill-through.",
            "Benar: Drill-through memungkinkan eksekutif langsung menelusuri dan mengakses data rinci atau data mentah di balik tampilan laporan ringkas.",
            "Salah: Menggabungkan laporan antar departemen adalah proses konsolidasi atau integrasi data, bukan drill-through.",
            "Salah: Membuat OLAP cube baru adalah tugas perancangan basis data analitik oleh tim TI, bukan fitur drill-through pada ESS.",
            "Salah: Memprediksi KPI secara otomatis adalah fungsi analitik prediktif, bukan drill-through."
          ],
          "options": [
            "menghapus data yang tidak relevan",
            "langsung mengakses data mentah di balik laporan ringkas",
            "menggabungkan laporan antar departemen",
            "membuat OLAP cube baru",
            "memprediksi KPI secara otomatis"
          ]
        },
        {
          "id": 83,
          "code": "dm-48",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Pada big data analytics, salah satu tantangan teknis utama adalah...",
          "answer": 3,
          "explain": "Big data analytics menghadapi tantangan teknis utama yang dikenal dengan karakteristik 3V, yaitu volume data yang sangat besar, kecepatan (velocity) aliran data yang tinggi, serta variasi (variety) format data yang terstruktur, semiterstruktur, dan tidak terstruktur sehingga tidak cukup ditangani oleh basis data relasional konvensional. (Sumber: Kuis 4 SI 2025 (Google Form) No. 18)",
          "optionExplain": [
            "Salah: Big data dapat diintegrasikan dengan platform BI modern melalui data lake, konektor analitik, dan gudang data awan.",
            "Salah: Big data justru diproses secara terdistribusi pada klaster banyak komputer (seperti Hadoop atau Spark), bukan komputer tunggal.",
            "Salah: Ciri utama big data adalah jumlah data yang sangat masif, bukan terlalu sedikit.",
            "Benar: Volume, kecepatan (velocity), dan variasi (variety) yang tinggi merupakan tantangan teknis inti dalam penyimpanan dan pemrosesan big data.",
            "Salah: Sebagian besar big data justru bersifat tidak terstruktur atau semiterstruktur (teks, video, log, sensor), bukan terlalu terstruktur."
          ],
          "options": [
            "tidak dapat diintegrasikan dengan BI",
            "hanya bisa diproses pada komputer tunggal",
            "data terlalu sedikit untuk dianalisis",
            "volume, kecepatan, dan variasi yang tinggi",
            "data terlalu terstruktur"
          ]
        },
        {
          "id": 84,
          "code": "dm-49",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "GDSS dapat meningkatkan kualitas keputusan kelompok karena...",
          "answer": 2,
          "explain": "Group Decision Support System (GDSS) membantu meningkatkan kualitas keputusan kelompok dengan menyediakan mekanisme anonimitas, alat curah pendapat paralel, serta pemeringkatan dan pemungutan suara terstruktur. Anonimitas mengurangi dominasi individu tertentu dan tekanan konformitas sehingga lebih banyak ide objektif dapat muncul. (Sumber: Kuis 4 SI 2025 (Google Form) No. 19)",
          "optionExplain": [
            "Salah: GDSS tidak memaksa keseragaman jawaban, melainkan memfasilitasi diskusi dan evaluasi berbagai alternatif secara terstruktur.",
            "Salah: GDSS hanya mendukung proses kolaborasi kelompok dan tidak menggantikan peran serta tanggung jawab manajer.",
            "Benar: Anonimitas dan alat pengumpulan ide dalam GDSS mendorong partisipasi merata, mengurangi rasa takut mengkritik, dan memperkaya alternatif keputusan.",
            "Salah: GDSS digunakan untuk membuat rapat kelompok lebih efektif, bukan meniadakan kebutuhan rapat sama sekali.",
            "Salah: Implementasi GDSS tetap memerlukan biaya perangkat lunak, perangkat keras, dan fasilitasi, sehingga tidak menghilangkan semua biaya operasional."
          ],
          "options": [
            "memaksa semua peserta memberi jawaban yang sama",
            "menggantikan peran manajer",
            "menyediakan anonimity dan alat pengumpulan ide",
            "meniadakan kebutuhan rapat",
            "menghilangkan semua biaya operasional"
          ]
        },
        {
          "id": 85,
          "code": "dm-50",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Parameterized reports dalam BI terutama digunakan untuk...",
          "answer": 0,
          "explain": "Parameterized reports adalah salah satu kapabilitas analitik BI yang memungkinkan pengguna memasukkan beberapa parameter (seperti wilayah, periode waktu, atau kategori produk) untuk menyaring data dan menghasilkan laporan kustom sesuai kebutuhan analisis mereka. (Sumber: Kuis 4 SI 2025 (Google Form) No. 20)",
          "optionExplain": [
            "Benar: Parameterized reports dirancang agar pengguna dapat memasukkan parameter input tertentu untuk menyaring data dan menghasilkan laporan kustom.",
            "Salah: Pemrosesan data sensor real-time dilakukan oleh sistem stream processing atau IoT analytics, bukan parameterized reports.",
            "Salah: Ekstraksi data spasial dari GIS adalah fungsi perangkat lunak pemetaan atau location analytics.",
            "Salah: Parameterized reports hanya membaca dan menyaring data untuk pelaporan, tidak memodifikasi struktur atau desain basis data.",
            "Salah: Analisis regresi otomatis termasuk kapabilitas predictive analytics atau data mining, bukan parameterized reports."
          ],
          "options": [
            "menghasilkan laporan kustom berdasarkan input pengguna",
            "memproses data sensor secara real time",
            "mengekstrak data dari GIS",
            "memodifikasi desain database",
            "menjalankan analisis regresi otomatis"
          ]
        },
        {
          "id": 86,
          "code": "dm-51",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam implementasi BI enterprise, data latency terutama berpengaruh pada...",
          "answer": 4,
          "explain": "Data latency adalah jeda waktu antara saat suatu peristiwa terjadi di sistem operasional hingga data tersebut diekstrak, ditransformasi, dimuat, dan siap dianalisis di dalam sistem BI. Semakin tinggi latensi data, semakin lambat sistem mengubah data operasional menjadi informasi yang siap dipakai untuk mengambil keputusan. (Sumber: Kuis 4 SI 2025 (Google Form) No. 21)",
          "optionExplain": [
            "Salah: Penyimpanan file presentasi tidak berkaitan dengan jeda pemrosesan data operasional ke lingkungan BI.",
            "Salah: Kemampuan mengedit metadata terkait dengan tata kelola data dan hak akses pengguna, bukan data latency.",
            "Salah: Konsistensi warna dashboard adalah aspek desain antarmuka visual (UI), bukan dampak dari data latency.",
            "Salah: Laporan keuangan tahunan bersifat historis periodik sehingga tidak terlalu sensitif terhadap latensi data harian atau real-time.",
            "Benar: Data latency secara langsung menentukan seberapa cepat data operasional dapat diproses dan tersedia sebagai informasi siap analisis di sistem BI."
          ],
          "options": [
            "penyimpanan file presentasi",
            "kemampuan pengguna mengedit metadata",
            "kemampuan dashboard menampilkan warna yang konsisten",
            "akurasi laporan keuangan tahunan",
            "kecepatan sistem mengubah data operasional menjadi informasi yang siap dianalisis"
          ]
        },
        {
          "id": 87,
          "code": "dm-52",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Ketika sebuah organisasi memakai OLAP cube, salah satu kelebihan teknis utamanya adalah...",
          "answer": 1,
          "explain": "Online Analytical Processing (OLAP) cube menyimpan data dalam struktur multidimensi sehingga pengguna dapat melihat data yang sama dari berbagai sudut pandang dengan cepat melalui operasi seperti slice (memilih satu irisan dimensi), dice (memilih sub-kubus), pivoting (memutar sumbu dimensi), serta drill-down dan roll-up. (Sumber: Kuis 4 SI 2025 (Google Form) No. 22)",
          "optionExplain": [
            "Salah: OLAP cube justru mengintegrasikan data dari banyak tabel fakta dan dimensi, bukan hanya satu tabel.",
            "Benar: Kelebihan teknis utama OLAP cube adalah kemampuannya mendukung analisis multidimensi yang cepat seperti slice, dice, dan pivoting.",
            "Salah: OLAP cube sangat mendukung drill-down dari ringkasan tingkat tinggi ke rincian yang lebih dalam.",
            "Salah: Rotasi dimensi (pivoting) justru merupakan salah satu operasi dasar utama pada OLAP cube.",
            "Salah: Query OLAP bersifat interaktif dan multidimensi pada data yang telah diagregasi sebelumnya, tidak harus dilakukan secara linear."
          ],
          "options": [
            "hanya membaca data dari satu tabel",
            "mendukung analisis multidimensi seperti slice, dice, dan pivoting",
            "tidak bisa digunakan untuk drill-down",
            "data tidak dapat dirotasi",
            "proses query harus dilakukan secara linear"
          ]
        },
        {
          "id": 88,
          "code": "dm-53",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam arsitektur BI, ETL bottleneck biasanya terjadi ketika...",
          "answer": 0,
          "explain": "Dalam arsitektur BI, proses Extract, Transform, Load (ETL) memindahkan dan mengolah data dari berbagai sumber ke data warehouse. ETL bottleneck terjadi ketika volume data atau kompleksitas aturan transformasi melampaui kapasitas pemrosesan pipeline sehingga pembaruan data menjadi lambat dan tertunda. (Sumber: Kuis 4 SI 2025 (Google Form) No. 23)",
          "optionExplain": [
            "Benar: Ketika transformasi data yang kompleks atau volume data melebihi kapasitas pemrosesan pipeline ETL, terjadi hambatan (bottleneck) yang memperlambat ketersediaan data.",
            "Salah: Ketiadaan template laporan adalah masalah pada lapisan penyajian BI, bukan pada proses ETL.",
            "Salah: Jumlah indikator kinerja berkaitan dengan desain dashboard dan manajemen kinerja, bukan penyebab langsung ETL bottleneck.",
            "Salah: Basis data untuk data real-time justru menggunakan arsitektur streaming atau ELT untuk mengurangi hambatan, bukan penyebab standar ETL bottleneck.",
            "Salah: Ketidakpahaman pengguna terhadap dashboard adalah masalah literasi data dan pelatihan, bukan bottleneck teknis ETL."
          ],
          "options": [
            "transformasi data kompleks melebihi kapasitas pemrosesan pipeline",
            "laporan tidak memiliki template",
            "terlalu banyak indikator kinerja",
            "database dibuat hanya untuk data real-time",
            "pengguna tidak memahami dashboard"
          ]
        },
        {
          "id": 89,
          "code": "dm-54",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Model prediksi yang terlalu akurat pada data pelatihan namun buruk pada data baru menunjukkan...",
          "answer": 4,
          "explain": "Overfitting terjadi ketika model prediktif terlalu menyesuaikan diri dengan detail dan derau (noise) pada data pelatihan sehingga menghasilkan akurasi sangat tinggi saat pelatihan, tetapi gagal melakukan generalisasi dan berkinerja buruk ketika diuji pada data baru. (Sumber: Kuis 4 SI 2025 (Google Form) No. 24)",
          "optionExplain": [
            "Salah: KPI drift merujuk pada pergeseran relevansi atau perilaku metrik kinerja dari waktu ke waktu, bukan ketimpangan kinerja model antara data latih dan data baru.",
            "Salah: Robust modeling justru menunjukkan model yang stabil dan bekerja baik pada data baru maupun kondisi yang bervariasi.",
            "Salah: Balanced score alignment merujuk pada keselarasan metrik kinerja strategis, bukan fenomena kesalahan generalisasi model.",
            "Salah: Parameter reduction yang baik umumnya membantu mencegah overfitting dan meningkatkan kemampuan generalisasi model.",
            "Benar: Overfitting ditandai oleh akurasi yang sangat tinggi pada data pelatihan tetapi performa yang buruk pada data baru akibat kegagalan generalisasi."
          ],
          "options": [
            "KPI drift",
            "robust modeling",
            "balanced score alignment",
            "parameter reduction yang baik",
            "overfitting"
          ]
        },
        {
          "id": 90,
          "code": "dm-55",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Ketika perusahaan menggunakan real-time operational intelligence, salah satu tantangan teknis yang sering terjadi adalah...",
          "answer": 3,
          "explain": "Real-time operational intelligence menuntut pemantauan dan analisis peristiwa bisnis segera saat terjadi. Tantangan teknis utamanya adalah menjaga pemrosesan aliran data (streaming) secara konsisten, andal, dan berskala besar dengan latensi yang sangat rendah agar tindakan operasional dapat diambil tepat waktu. (Sumber: Kuis 4 SI 2025 (Google Form) No. 25)",
          "optionExplain": [
            "Salah: Sistem BI modern bekerja dengan data digital, bukan mengubah data kembali menjadi bentuk analog.",
            "Salah: Data operasional tidak harus dihapus setiap 24 jam karena tetap perlu diarsipkan untuk analisis historis dan kepatuhan.",
            "Salah: Proses mining (seperti process mining atau log analytics) justru sangat bergantung pada event log sistem.",
            "Benar: Tantangan teknis utama real-time operational intelligence adalah membangun dan menjaga pemrosesan streaming yang konsisten dengan latensi sangat rendah.",
            "Salah: Hasil analisis dan laporan dari sistem real-time tetap dapat disimpan sebagai snapshot atau data historis."
          ],
          "options": [
            "data sulit diubah menjadi bentuk analog",
            "semua data harus dihapus setiap 24 jam",
            "proses mining tidak memerlukan log",
            "kebutuhan pemrosesan streaming yang konsisten dengan latensi sangat rendah",
            "laporan tidak bisa disimpan"
          ]
        },
        {
          "id": 91,
          "code": "dm-56",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Ketua departemen ingin menentukan jadwal kuliah dan praktikum, namun data kehadiran dosen tahun lalu tidak digunakan dan bentrok jadwal masih sering terjadi. Tahap pengambilan keputusan yang gagal secara teoritis adalah:",
          "answer": 4,
          "explain": "Menurut model empat tahap pengambilan keputusan Herbert Simon (Intelligence, Design, Choice, Implementation), tahap Intelligence adalah tahap menemukan, mengidentifikasi, dan memahami masalah serta mengumpulkan data dan fakta relevan di organisasi. Karena data kehadiran dosen tahun lalu tidak dikumpulkan dan dipakai sejak awal, masalah bentrok jadwal tidak dipahami dengan baik sehingga kegagalan terjadi pada tahap Intelligence. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-1)",
          "optionExplain": [
            "Salah: Tahap Choice adalah memilih satu alternatif terbaik dari beberapa opsi yang sudah dirancang, bukan tahap pengumpulan data awal.",
            "Salah: Tahap Design berfokus pada perancangan berbagai alternatif solusi setelah masalah dan datanya teridentifikasi.",
            "Salah: Tahap Implementation adalah pelaksanaan alternatif yang telah dipilih serta pemantauan hasilnya.",
            "Salah: Feedback adalah umpan balik setelah keputusan dijalankan, bukan kegagalan awal akibat mengabaikan data historis.",
            "Benar: Tahap Intelligence gagal karena pengambil keputusan tidak memanfaatkan data historis kehadiran dosen untuk mengidentifikasi masalah dan pola bentrok sejak awal."
          ],
          "options": [
            "Choice",
            "Design",
            "Implementation",
            "Feedback",
            "Intelligence"
          ]
        },
        {
          "id": 92,
          "code": "dm-57",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Lab penelitian IPB mencatat data IoT suhu ruang kultur dengan baik, tetapi kipas/humidifier dinyalakan manual sehingga sering terlambat. Secara teoritis ini adalah kegagalan pada:",
          "answer": 0,
          "explain": "Pengaturan nyala-mati kipas atau humidifier berdasarkan ambang batas suhu ruang kultur merupakan keputusan terstruktur (structured decision) yang aturannya jelas dan rutin. Karena data sensor IoT sudah tercatat baik tetapi eksekusi masih manual sehingga sering terlambat, kegagalan utamanya terletak pada belum diterapkannya automasi keputusan terstruktur. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-2)",
          "optionExplain": [
            "Benar: Mengaktifkan kipas atau humidifier berdasarkan ambang batas suhu adalah keputusan terstruktur yang seharusnya diotomatisasi agar respons tidak terlambat.",
            "Salah: Keputusan menyalakan kipas berdasarkan ambang suhu bersifat rutin dan terstruktur, bukan keputusan tidak terstruktur yang kompleks.",
            "Salah: Masalah utamanya bukan sekadar aturan yang belum terintegrasi secara konseptual, melainkan proses eksekusi keputusan terstruktur yang masih dilakukan manual tanpa automasi.",
            "Salah: Keterlambatan terjadi karena pengoperasian manual, bukan karena bias manajerial dalam menafsirkan angka suhu.",
            "Salah: Model-driven DSS digunakan untuk keputusan semiterstruktur dengan simulasi atau model matematis kompleks, bukan kendali operasional sederhana berbasis ambang sensor."
          ],
          "options": [
            "Automasi keputusan terstruktur",
            "Kompleksitas keputusan yang tidak terstruktur",
            "Integrasi antara data dan aturan keputusan",
            "Bias manajerial dalam interpretasi data",
            "Penerapan model-driven DSS"
          ]
        },
        {
          "id": 93,
          "code": "dm-58",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dashboard capaian akreditasi fakultas menunjukkan semua indikator hijau, tetapi reviewer memberi catatan serius pada kunjungan lapangan. Ini paling tepat digolongkan sebagai:",
          "answer": 1,
          "explain": "Ketika dashboard menampilkan semua indikator berwarna hijau namun evaluasi lapangan menemukan masalah serius, artinya metrik atau KPI yang dipasang pada dashboard tidak valid atau tidak mampu merepresentasikan kondisi kualitas yang sesungguhnya di lapangan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-3)",
          "optionExplain": [
            "Salah: Dashboard akreditasi memantau capaian aktual menggunakan KPI, bukan menjalankan model prediktif.",
            "Benar: Perbedaan tajam antara status hijau di dashboard dan temuan serius reviewer menunjukkan bahwa indikator atau KPI yang dipilih tidak valid mencerminkan realitas.",
            "Salah: Masalah ini berkaitan dengan relevansi dan validitas ukuran kinerja, bukan struktur teknis OLAP cube.",
            "Salah: Timeliness berkaitan dengan keterlambatan pembaruan data, sedangkan kasus ini menunjukkan indikatornya sendiri tidak menangkap masalah nyata.",
            "Salah: Kasus menekankan bahwa semua indikator tampak hijau namun bertentangan dengan temuan lapangan, yang paling tepat mencerminkan ketidakvalidan indikator terhadap realitas."
          ],
          "options": [
            "Kegagalan model prediktif untuk akreditasi",
            "Ketidakvalidan indikator/KPI terhadap realitas",
            "Desain OLAP cube yang salah",
            "Rendahnya ketepatan waktu informasi (timeliness)",
            "Ketidaklengkapan data yang dilaporkan"
          ]
        },
        {
          "id": 94,
          "code": "dm-59",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Asisten praktikum hanya melaporkan data positif sehingga pimpinan mendapat gambaran keliru. Secara teori fenomena ini disebut:",
          "answer": 1,
          "explain": "Tindakan bawahan atau asisten yang hanya menyampaikan data positif dan menyembunyikan data negatif sehingga pimpinan memperoleh gambaran keliru merupakan contoh selective reporting atau information bias pada sumber pelaporan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-5)",
          "optionExplain": [
            "Salah: Organizational politics merujuk pada perebutan kepentingan atau resistensi kelompok terhadap perubahan organisasi secara lebih luas, bukan istilah paling spesifik untuk penyaringan laporan positif oleh pelapor.",
            "Benar: Selective reporting atau information bias terjadi ketika pelapor memilih hanya menyajikan informasi yang menguntungkan sehingga mendistorsi realitas bagi pengambil keputusan.",
            "Salah: Inconsistent data granularity berkaitan dengan perbedaan tingkat kerincian data antar sumber, bukan penyembunyian data negatif.",
            "Salah: Distorsi di sini berasal dari perilaku manusia saat melapor, bukan akibat model analitik otomatis.",
            "Salah: Management filters dalam teori Laudon merujuk pada bias atau penyaringan mental yang dilakukan oleh manajer penerima informasi sendiri terhadap data yang masuk, bukan penyaringan laporan oleh asisten."
          ],
          "options": [
            "Organizational politics",
            "Selective reporting / information bias",
            "Inconsistent data granularity",
            "Distorsi akibat model-driven reporting",
            "Management filters"
          ]
        },
        {
          "id": 95,
          "code": "dm-60",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Model prediksi keterlambatan wisuda hanya memakai SKS dan IPK sehingga gagal memprediksi mahasiswa aktif organisasi. Masalah model ini adalah:",
          "answer": 3,
          "explain": "Model prediksi keterlambatan wisuda hanya memasukkan variabel SKS dan IPK, padahal keaktifan organisasi merupakan faktor penting yang memengaruhi ketepatan waktu lulus. Kondisi ini disebut masalah variabel penting hilang (omitted variable) sehingga model gagal memprediksi kelompok mahasiswa aktif organisasi. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-6)",
          "optionExplain": [
            "Salah: Data SKS dan IPK bisa saja akurat, namun tetap tidak cukup karena ada faktor penentu lain yang tidak dimasukkan.",
            "Salah: Masalah utamanya bukan kesalahan menyetel parameter algoritma, melainkan absennya fitur atau variabel prediktor yang relevan.",
            "Salah: Aggregation bias terjadi akibat pengelompokan data pada tingkat yang salah, bukan karena hilangnya atribut penting mahasiswa.",
            "Benar: Model gagal karena kehilangan variabel penting (keaktifan organisasi) yang berpengaruh nyata terhadap keterlambatan wisuda.",
            "Salah: Overfitting terjadi ketika model terlalu rumit dan menghafal data latih, sedangkan model ini justru terlalu sederhana karena kekurangan variabel."
          ],
          "options": [
            "Ketidakakuratan data input",
            "Kesalahan parameterisasi model",
            "Aggregation bias dalam dataset",
            "Variabel penting hilang",
            "Overfitting terhadap data historis"
          ]
        },
        {
          "id": 96,
          "code": "dm-61",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Kantin AHN punya catatan transaksi real-time, tetapi pengadaan bahan baku masih salah karena hanya mengandalkan rekap historis tanpa analitik. Kegagalan ini paling tepat disebut:",
          "answer": 4,
          "explain": "Dalam Laudon Bab 12, production reports hanya menyediakan laporan ringkasan operasional rutin atau rekap historis, sedangkan pengadaan bahan baku yang akurat membutuhkan analytic models (seperti peramalan permintaan) untuk mengolah data transaksi menjadi estimasi kebutuhan masa depan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-7)",
          "optionExplain": [
            "Salah: Ketiadaan fitur drill-down hanya membatasi penelusuran detail laporan, bukan penyebab utama ketidakmampuan meramal kebutuhan bahan baku.",
            "Salah: Masalah kantin bukan sekadar tampilan grafik, melainkan tidak adanya pemodelan analitik untuk memprediksi permintaan.",
            "Salah: Kasus secara spesifik menyoroti penggunaan rekap historis tanpa analitik, bukan kesalahan mendefinisikan KPI.",
            "Salah: Tidak ada indikasi inkonsistensi pencatatan antar shift karena data transaksi real-time sudah tersedia dengan baik.",
            "Benar: Mengandalkan rekap historis (production reports) alih-alih analytic models membuat kantin tidak dapat memprediksi kebutuhan pengadaan bahan baku secara akurat."
          ],
          "options": [
            "Tidak tersedianya fitur drill-down",
            "Visualisasi yang tidak memadai",
            "Pemilihan KPI yang keliru",
            "Inkonstistensi data antar shift",
            "Pemakaian production reports bukannya analytic models"
          ]
        },
        {
          "id": 97,
          "code": "dm-62",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Mahasiswa memilih dosen pembimbing berdasar preferensi pribadi meskipun ada data performa dosen di sistem. Secara teori fenomena ini menunjukkan:",
          "answer": 2,
          "explain": "Sistem sebenarnya sudah menyediakan data performa dosen sebagai dukungan keputusan, tetapi mahasiswa mengabaikannya dan memilih murni berdasarkan preferensi pribadi. Secara teori sistem informasi, fenomena ini menunjukkan kegagalan pemanfaatan DSS atau alat pendukung keputusan yang tersedia. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-8)",
          "optionExplain": [
            "Salah: Sistem tidak disebutkan gagal menghasilkan rekomendasi, melainkan datanya tidak dimanfaatkan oleh pengguna.",
            "Salah: Tidak ada bukti bahwa metrik performa dosen tidak akurat; masalahnya adalah pengguna tidak menggunakannya.",
            "Benar: Mengabaikan data objektif yang telah disediakan sistem demi preferensi pribadi merupakan bentuk kegagalan pemanfaatan DSS atau alat pendukung keputusan.",
            "Salah: Pemilihan dosen pembimbing dengan data kinerja yang tersedia lebih tepat bersifat semiterstruktur yang bisa dibantu DSS, bukan murni bergantung intuisi.",
            "Salah: Kasus tidak menyebutkan bahwa mahasiswa gagal memahami antarmuka sistem, melainkan secara sadar memilih berdasarkan preferensi pribadi."
          ],
          "options": [
            "Kegagalan rekomendasi berbasis model",
            "Ketidakakuratan metrik performa dosen",
            "Kegagalan pemanfaatan DSS atau alat pendukung keputusan",
            "Keputusan tak terstruktur yang bergantung intuisi",
            "Antarmuka pengguna yang membingungkan"
          ]
        },
        {
          "id": 98,
          "code": "dm-63",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Seleksi beasiswa memakai IPK dan ranking ekonomi saja sehingga banyak mahasiswa berhak tidak terpilih. Secara teoritis masalah utama adalah:",
          "answer": 4,
          "explain": "Penentuan penerima beasiswa adalah keputusan multikriteria yang kompleks. Jika model seleksi hanya mengandalkan IPK dan peringkat ekonomi saja tanpa mempertimbangkan faktor relevan lain (seperti tanggungan keluarga, prestasi, atau kondisi khusus), model tersebut terlalu disederhanakan (oversimplified criteria) sehingga banyak mahasiswa yang berhak justru tidak terpilih. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-10)",
          "optionExplain": [
            "Salah: Masalah utamanya bukan kesalahan rumus penggabungan peringkat, melainkan terlalu sedikitnya kriteria penilaian yang digunakan.",
            "Salah: Seleksi beasiswa pada kasus ini menggunakan aturan kriteria penilaian, bukan model prediksi statistik.",
            "Salah: Kasus menyoroti sempitnya cakupan kriteria (hanya IPK dan ranking ekonomi), bukan ketidakvalidan data ekonomi.",
            "Salah: Tidak ada keterangan mengenai keterlambatan pengumpulan atau input data survei.",
            "Benar: Penggunaan kriteria yang terlalu sederhana (oversimplified criteria) membuat model penilaian gagal menangkap kelayakan mahasiswa secara menyeluruh."
          ],
          "options": [
            "Aggregation error pada peringkat gabungan",
            "Kegagalan model prediksi penerima manfaat",
            "Masalah validitas data ekonomi",
            "Keterlambatan input data survei",
            "Model penilaian terlalu sederhana / oversimplified criteria"
          ]
        },
        {
          "id": 99,
          "code": "dm-64",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Operator Smart Farming menilai peta NDVI hanya dari warna tanpa melihat nilai indeks numerik sehingga salah keputusan pemupukan. Hal ini merupakan:",
          "answer": 2,
          "explain": "Visualisasi peta warna (seperti peta indeks vegetasi NDVI) memudahkan pengamatan pola secara cepat, tetapi ketergantungan penuh pada interpretasi warna tanpa memeriksa nilai indeks numerik di baliknya dapat menimbulkan kesalahan interpretasi dan keputusan operasional yang keliru. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-11)",
          "optionExplain": [
            "Salah: Data indeks numerik sebenarnya tersedia, sehingga masalahnya bukan rendahnya granularitas data.",
            "Salah: Pipeline transformasi data citra NDVI tidak mengalami kegagalan; operatornya yang hanya melihat warna.",
            "Benar: Mengambil keputusan pemupukan hanya dari persepsi warna peta tanpa memverifikasi angka NDVI adalah kesalahan interpretasi akibat ketergantungan pada visualisasi.",
            "Salah: Kasus ini disebabkan oleh cara operator membaca peta, bukan ketidakstabilan model analitik.",
            "Salah: Masalah terjadi pada tahap interpretasi pengguna akhir, bukan aggregation bias saat pengolahan citra satelit."
          ],
          "options": [
            "Rendahnya granularitas informasi",
            "Kegagalan pipeline transformasi data",
            "Kesalahan interpretasi akibat ketergantungan visualisasi",
            "Instabilitas model terhadap variabilitas lapangan",
            "Aggregation bias pada citra satelit"
          ]
        },
        {
          "id": 100,
          "code": "dm-65",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam proses legislasi, data naskah akademik RUU sering tidak tersedia secara terbuka. Jika DPR mengambil keputusan tanpa akses publik terhadap dokumen tersebut, masalah secara teori adalah:",
          "answer": 1,
          "explain": "Kualitas informasi dalam pengambilan keputusan publik mencakup keterbukaan dan aksesibilitas informasi (information transparency). Tidak tersedianya naskah akademik RUU secara terbuka bagi publik menurunkan transparansi informasi sehingga proses legislasi tidak dapat dikawal dan diuji secara objektif. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-12)",
          "optionExplain": [
            "Salah: Tahap implementation berkaitan dengan pelaksanaan kebijakan setelah disahkan, bukan ketertutupan dokumen saat penyusunan RUU.",
            "Benar: Tidak tersedianya naskah akademik secara terbuka merupakan masalah rendahnya information transparency sebagai komponen kualitas informasi.",
            "Salah: Meskipun berdampak pada masukan publik, akar masalah yang digambarkan adalah ketertutupan akses dokumen (transparansi informasi).",
            "Salah: Kasus ini menyangkut ketertutupan akses dokumen naskah akademik, bukan kesalahan memilih indikator evaluasi.",
            "Salah: Tidak ada persoalan ketidakselarasan model analitik dalam kasus ketiadaan akses publik terhadap dokumen RUU."
          ],
          "options": [
            "Keterlambatan tahapan implementation dalam proses keputusan",
            "Rendahnya information transparency sebagai komponen kualitas informasi",
            "Minimnya feedback dalam siklus keputusan formal",
            "Salahnya pemilihan indikator evaluasi kebijakan",
            "Ketidakselarasan model analitik dengan tahapan legislasi"
          ]
        },
        {
          "id": 101,
          "code": "dm-66",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Jika sebuah komisi DPR menerima data analisis dampak kebijakan dari lembaga riset, namun anggota hanya mengacu pada argumen politik tanpa melihat data, maka fenomena teoritis yang terjadi adalah:",
          "answer": 3,
          "explain": "Dalam kerangka Laudon Bab 12, management filters adalah kecenderungan pengambil keputusan menyerap informasi melalui saringan bias dan preferensi pribadi, lalu menolak atau mengabaikan data objektif yang tidak sesuai dengan pandangan awalnya. Anggota DPR yang mengabaikan analisis riset dan hanya mengikuti argumen politik adalah contoh nyata management filters. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-15)",
          "optionExplain": [
            "Salah: Masalah utamanya bukan struktur keputusan yang rendah, melainkan sikap pengambil keputusan yang sengaja mengabaikan data riset yang sudah tersedia.",
            "Salah: Laporan riset tidak disebutkan memiliki ketidakkonsistenan tingkat kerincian data.",
            "Salah: Organizational inertia merujuk pada kecenderungan organisasi mempertahankan rutinitas lama karena kekuatan birokrasi, bukan penolakan individu terhadap data karena preferensi politik.",
            "Benar: Management filters terjadi ketika pengambil keputusan menyaring dan hanya menerima informasi yang sesuai dengan preferensi atau argumen politiknya sambil mengabaikan data objektif.",
            "Salah: Data analisis dampak kebijakan sudah diserahkan lembaga riset, tetapi tidak digunakan oleh pengambil keputusan."
          ],
          "options": [
            "Low decision structure karena konteksnya kompleks",
            "Inconsistent data granularity pada laporan",
            "Organizational inertia dalam struktur pemerintahan",
            "Management filters-seleksi informasi berdasarkan preferensi",
            "Model incompleteness dari data riset"
          ]
        },
        {
          "id": 102,
          "code": "dm-67",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam rapat dengar pendapat, kementerian memberikan data statistik berbeda dari data versi DPR. Keputusan sulit diambil karena tidak ada standardisasi. Secara teori MIS, ini adalah contoh:",
          "answer": 3,
          "explain": "Salah satu dimensi kualitas informasi dalam MIS adalah data consistency, yaitu keseragaman definisi, standar, dan nilai data di berbagai unit atau sumber. Ketika kementerian dan DPR memiliki angka statistik yang berbeda karena tidak ada standardisasi, terjadi low data consistency yang menghambat pengambilan keputusan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-16)",
          "optionExplain": [
            "Salah: Kasus ini menyangkut perbedaan data statistik dasar antar lembaga, bukan ketidakselarasan model prediksi.",
            "Salah: Masalahnya bukan model keputusan yang terlalu terstruktur, melainkan data yang tidak seragam.",
            "Salah: Lack of sensitivity analysis berkaitan dengan tidak diujinya perubahan variabel terhadap hasil model, bukan perbedaan standar data antar instansi.",
            "Benar: Perbedaan data statistik antara kementerian dan DPR akibat ketiadaan standardisasi adalah contoh langsung dari low data consistency.",
            "Salah: High-velocity decision conflict merujuk pada konflik keputusan otomatis berkecepatan tinggi, bukan perbedaan angka statistik dalam rapat dengar pendapat."
          ],
          "options": [
            "Poor predictive alignment",
            "Overstructured decision model",
            "Lack of sensitivity analysis",
            "Low data consistency",
            "High-velocity decision conflict"
          ]
        },
        {
          "id": 103,
          "code": "dm-68",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Ketika RUU disahkan meski hasil uji publik menunjukkan mayoritas masyarakat tidak setuju, masalah utama dalam konteks decision-making publik adalah:",
          "answer": 4,
          "explain": "Dalam pengambilan keputusan publik yang baik, masukan pemangku kepentingan (stakeholder input) seperti hasil uji publik perlu diintegrasikan ke dalam evaluasi alternatif kebijakan. Pengesahan RUU yang mengabaikan penolakan mayoritas masyarakat menunjukkan minimnya integrasi masukan pemangku kepentingan ke dalam model keputusan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-17)",
          "optionExplain": [
            "Salah: OLAP adalah alat analisis data multidimensi bisnis, tidak relevan dengan pengabaian aspirasi hasil uji publik.",
            "Salah: Hasil uji publik menunjukkan kecenderungan mayoritas yang jelas, bukan kebingungan akibat kelebihan data tak terstruktur.",
            "Salah: Pengesahan RUU terjadi pada tahap penetapan keputusan (choice), bukan tahap monitoring pasca-implementasi.",
            "Salah: Proses legislasi publik bersifat tidak terstruktur atau semiterstruktur, bukan karena aturan terstruktur yang terlalu ketat.",
            "Benar: Mengesahkan RUU tanpa mempertimbangkan hasil uji publik mencerminkan minimnya integrasi stakeholder input ke dalam model pengambilan keputusan."
          ],
          "options": [
            "Penggunaan OLAP yang tidak sesuai konteks",
            "Kelebihan data non-struktural yang membingungkan",
            "Kesalahan pada tahap monitoring proses hukum",
            "Penilaian berbasis structured decision rules terlalu ketat",
            "Minimnya integrasi stakeholder input ke model keputusan"
          ]
        },
        {
          "id": 104,
          "code": "dm-69",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Sistem informasi legislasi Indonesia sering tidak menyediakan metadata lengkap (misalnya versi revisi RUU, catatan perubahan). Kondisi ini akan menurunkan:",
          "answer": 3,
          "explain": "Dalam dimensi kualitas informasi (Laudon Bab 12), completeness (kelengkapan) mengukur apakah seluruh data dan atribut pendukung yang dibutuhkan—termasuk metadata seperti versi revisi dan catatan perubahan—tersedia secara utuh. Ketiadaan metadata lengkap secara langsung menurunkan completeness informasi. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-19)",
          "optionExplain": [
            "Salah: Model stability merujuk pada kekonsistenan kinerja model analitik terhadap perubahan data, bukan kelengkapan metadata dokumen.",
            "Salah: Sensitivity berkaitan dengan seberapa besar keluaran model berubah ketika input diubah, bukan kelengkapan metadata.",
            "Salah: Feedback accuracy menyangkut ketepatan informasi umpan balik pasca-keputusan, bukan kelengkapan atribut dokumen revisi.",
            "Benar: Tidak tersedianya metadata penting seperti versi revisi dan riwayat perubahan menurunkan dimensi completeness dalam kualitas informasi.",
            "Salah: Timeliness berkaitan dengan ketepatan waktu ketersediaan data, sedangkan hilangnya versi dan catatan perubahan adalah masalah kelengkapan."
          ],
          "options": [
            "Model stability dalam evaluasi kebijakan",
            "Sensitivity pada saat proses analitik",
            "Feedback accuracy dari proses legislasi",
            "Completeness dalam kualitas informasi",
            "Timeliness data administratif"
          ]
        },
        {
          "id": 105,
          "code": "dm-70",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Jika dalam proses anggaran DPR menggunakan laporan keuangan tahun-tahun sebelumnya tanpa memperbarui proyeksi ekonomi makro terbaru, maka kegagalan terjadi pada aspek:",
          "answer": 3,
          "explain": "Information timeliness (ketepatan waktu atau kemutakhiran informasi) adalah dimensi kualitas informasi yang memastikan data selalu mutakhir dan tersedia tepat saat dibutuhkan untuk pengambilan keputusan. Menggunakan laporan tahun-tahun sebelumnya tanpa memperbarui proyeksi ekonomi makro terbaru berarti gagal memenuhi aspek information timeliness. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-21)",
          "optionExplain": [
            "Salah: Overaggregation adalah penggabungan data yang terlalu ringkas hingga menghilangkan detail penting, bukan penggunaan data usang.",
            "Salah: Penyusunan anggaran negara bukan keputusan otomatis terstruktur, sehingga bukan masalah decision automation.",
            "Salah: Meskipun simulasi skenario berguna, akar masalah yang disebutkan secara eksplisit adalah pemakaian data lama tanpa pembaruan terbaru.",
            "Benar: Mengandalkan data keuangan masa lalu tanpa proyeksi ekonomi makro terkini merupakan kegagalan pada aspek information timeliness.",
            "Salah: Parameterization berkaitan dengan pengaturan parameter input model, bukan kemutakhiran data dasar."
          ],
          "options": [
            "Overaggregation dalam tabel anggaran",
            "Decision automation yang tidak relevan",
            "Scenario modelling yang tidak dijalankan",
            "Information timeliness dalam data keuangan",
            "Parameterization of decision models"
          ]
        },
        {
          "id": 106,
          "code": "dm-71",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Dalam rapat DPR, dokumen sering dibagikan mendadak menjelang sidang, membuat analisis substantif sulit dilakukan. Masalah ini terkait dengan:",
          "answer": 4,
          "explain": "Pengambilan keputusan berkualitas membutuhkan waktu yang memadai untuk menelaah, memverifikasi, dan menganalisis informasi. Pembagian dokumen secara mendadak menjelang sidang menyebabkan inadequate processing time (waktu pemrosesan yang tidak memadai) sehingga analisis substantif sulit dilakukan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-22)",
          "optionExplain": [
            "Salah: Model-driven conflict terjadi ketika dua pihak memakai model perhitungan berbeda, bukan karena dokumen dibagikan mendadak.",
            "Salah: Organizational resilience merujuk pada kemampuan organisasi pulih dari gangguan, bukan sempitnya waktu membaca dokumen sidang.",
            "Salah: Information overload terjadi ketika volume informasi terlalu besar melampaui kapasitas kognitif, sedangkan di sini masalah utamanya adalah pembagian mendadak menjelang sidang sehingga waktu analisis tidak cukup.",
            "Salah: Low decision structure merujuk pada sifat masalah yang tidak rutin, bukan waktu pemberian dokumen yang terlalu mepet.",
            "Benar: Dokumen yang baru diberikan sesaat sebelum sidang menyebabkan inadequate processing time bagi peserta rapat untuk melakukan analisis substantif."
          ],
          "options": [
            "Model-driven conflict",
            "Organizational resilience yang rendah",
            "Information overload",
            "Low decision structure",
            "Inadequate processing time"
          ]
        },
        {
          "id": 107,
          "code": "dm-72",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Ketika pemerintah menyerahkan data perhitungan subsidi, DPR menggunakan model perhitungan alternatif sehingga terjadi angka berbeda. Secara teori ini disebut:",
          "answer": 3,
          "explain": "Model conflict terjadi ketika berbagai pihak menggunakan model analitik, rumus, atau asumsi perhitungan yang berbeda terhadap persoalan yang sama sehingga menghasilkan angka dan kesimpulan yang saling bertentangan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-23)",
          "optionExplain": [
            "Salah: Scenario divergence merujuk pada perbedaan skenario kondisi masa depan yang diuji, bukan benturan dua model perhitungan berbeda.",
            "Salah: Information asymmetry terjadi ketika satu pihak memiliki informasi yang tidak dimiliki pihak lain, sedangkan di sini datanya diserahkan tetapi model perhitungannya berbeda.",
            "Salah: Overdifferentiation bukan istilah standar teori pengambilan keputusan untuk perbedaan hasil akibat model hitung yang berbeda.",
            "Benar: Penggunaan model perhitungan alternatif oleh DPR terhadap data subsidi pemerintah yang memicu perbedaan angka merupakan contoh model conflict.",
            "Salah: Data redundancy adalah duplikasi penyimpanan data yang sama di beberapa tempat, bukan perbedaan model perhitungan."
          ],
          "options": [
            "Scenario divergence",
            "Information asymmetry",
            "Overdifferentiation",
            "Model conflict",
            "Data redundancy"
          ]
        },
        {
          "id": 108,
          "code": "dm-73",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Sebuah RUU yang sangat teknis disahkan meski sebagian besar anggota DPR tidak memahami dampak detailnya karena kekurangan analisis ahli. Secara teori ini adalah:",
          "answer": 1,
          "explain": "Analytical capacity adalah kemampuan organisasi dan pengambil keputusan—termasuk ketersediaan tenaga ahli dan perangkat analitik—untuk memahami dan mengevaluasi isu kompleks secara mendalam. Pengesahan RUU teknis tanpa pemahaman dampak detail akibat kurangnya analisis ahli menunjukkan low analytical capacity dalam lingkungan pengambil keputusan. (Sumber: Kuis 5 SI 2025 (Google Form) soal ke-24)",
          "optionExplain": [
            "Salah: Masalah utamanya bukan kurangnya variabel dalam sebuah model matematis, melainkan kurangnya kapasitas analisis dan dukungan ahli di pihak pengambil keputusan.",
            "Benar: Kekurangan analisis ahli sehingga anggota DPR tidak memahami dampak teknis RUU mencerminkan low analytical capacity dalam lingkungan pengambil keputusan.",
            "Salah: Kompleksitas teknis RUU memang tinggi, tetapi kegagalan pengesahan tanpa pemahaman dampak disebabkan oleh lemahnya kapasitas analisis pendukung.",
            "Salah: Penyusunan undang-undang bukan keputusan yang diotomatisasi, sehingga tidak terkait dengan decision automation gap.",
            "Salah: Information transformation error adalah kesalahan teknis saat mengubah format data, bukan kurangnya pemahaman substantif akibat minimnya analisis ahli."
          ],
          "options": [
            "Model incompleteness akibat variabel kebijakan kurang",
            "Low analytical capacity dalam lingkungan pengambil keputusan",
            "Unstructured decision scenario karena tingkat kompleksitas tinggi",
            "Decision automation gap",
            "Information transformation error"
          ]
        },
        {
          "id": 109,
          "code": "dm-74",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Seorang manajer yang mewakili perusahaannya di dalam sebuah acara seremonial seperti peresmian dari sebuah pabrik baru adalah sedang menjalankan peran manajerial yang manakah dari berikut ini?",
          "answer": 3,
          "explain": "Dalam model perilaku manajemen Henry Mintzberg (Laudon Bab 12), peran interpersonal terdiri dari figurehead, leader, dan liaison. Seorang manajer menjalankan peran figurehead (tokoh simbolis) ketika mewakili perusahaan dalam kegiatan seremonial seperti peresmian pabrik atau pemberian penghargaan kepada karyawan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 12)",
          "optionExplain": [
            "Salah: Liaison adalah peran interpersonal sebagai penghubung antara berbagai tingkat organisasi atau dengan pihak eksternal, bukan tugas seremonial.",
            "Salah: Entrepreneur adalah peran keputusan untuk memprakarsai perubahan atau proyek baru di organisasi.",
            "Salah: Negotiator adalah peran keputusan saat manajer berunding dengan kelompok lain seperti serikat pekerja atau pemasok.",
            "Benar: Figurehead adalah peran interpersonal ketika manajer bertindak sebagai wakil simbolis perusahaan dalam acara seremonial.",
            "Salah: Disseminator adalah peran informasional untuk menyebarkan informasi penting kepada anggota organisasi."
          ],
          "options": [
            "liaison",
            "entrepreneur",
            "negotiator",
            "figurehead",
            "disseminator"
          ]
        },
        {
          "id": 110,
          "code": "dm-75",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Yang manakah dari berikut ini yang adalah merupakan sebuah peran keputusan (decisional role) dari seorang manajer?",
          "answer": 1,
          "explain": "Menurut klasifikasi peran manajerial Henry Mintzberg (Laudon Bab 12), terdapat tiga kategori peran: interpersonal (figurehead, leader, liaison), informasional (nerve center, disseminator, spokesperson), dan keputusan atau decisional (entrepreneur, disturbance handler, resource allocator, negotiator). Dengan demikian, resource allocator termasuk peran keputusan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 12)",
          "optionExplain": [
            "Salah: Leader termasuk dalam kategori peran interpersonal (memotivasi, membimbing, dan mendukung bawahan).",
            "Benar: Resource allocator adalah salah satu dari empat peran keputusan (decisional roles), yaitu menentukan alokasi sumber daya organisasi.",
            "Salah: Nerve center (monitor) termasuk dalam kategori peran informasional untuk mengumpulkan informasi mutakhir.",
            "Salah: Spokesperson termasuk dalam kategori peran informasional untuk menyampaikan informasi perusahaan ke pihak luar.",
            "Salah: Figurehead termasuk dalam kategori peran interpersonal dalam menjalankan tugas seremonial."
          ],
          "options": [
            "leader",
            "resource allocator",
            "nerve center",
            "spokesperson",
            "figurehead"
          ]
        },
        {
          "id": 111,
          "code": "dm-76",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Semua dari berikut ini adalah merupakan fungsi-fungsi manajerial di dalam model manajemen klasik, KECUALI:",
          "answer": 4,
          "explain": "Model manajemen klasik (classical model of management) dalam Laudon Bab 12 mendeskripsikan lima fungsi formal manajer, yaitu perencanaan (planning), pengorganisasian (organizing), pengoordinasian (coordinating), pengambilan keputusan (deciding), dan pengendalian (controlling). Negosiasi (negotiating) tidak termasuk lima fungsi klasik tersebut, melainkan bagian dari peran keputusan dalam model perilaku Mintzberg. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 12)",
          "optionExplain": [
            "Salah: Pengendalian (controlling) merupakan salah satu dari lima fungsi utama dalam model manajemen klasik.",
            "Salah: Perencanaan (planning) merupakan salah satu dari lima fungsi utama dalam model manajemen klasik.",
            "Salah: Pengoordinasian (coordinating) merupakan salah satu dari lima fungsi utama dalam model manajemen klasik.",
            "Salah: Pengorganisasian (organizing) merupakan salah satu dari lima fungsi utama dalam model manajemen klasik.",
            "Benar: Negosiasi (negotiating) adalah pengecualian karena termasuk peran decisional dalam model perilaku Mintzberg, bukan fungsi dalam model manajemen klasik."
          ],
          "options": [
            "pengendalian (controlling)",
            "perencanaan (planning)",
            "pengoordinasian (coordinating)",
            "pengorganisasian (organizing)",
            "negosiasi (negotiating)"
          ]
        },
        {
          "id": 112,
          "code": "dm-77",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Sebuah analisis yang bekerja mundur dari sebuah hasil yang diinginkan untuk menentukan nilai-nilai input yang dibutuhkan (contohnya, berapa banyak unit yang harus terjual agar mencapai laba sebesar Rp1 miliar) adalah disebut:",
          "answer": 3,
          "explain": "Backward sensitivity analysis (juga dikenal sebagai goal-seeking analysis) bekerja mundur dari suatu target keluaran yang diinginkan untuk menentukan nilai input yang diperlukan guna mencapai target tersebut, misalnya menghitung jumlah unit yang harus terjual agar tercapai laba Rp1 miliar. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 12)",
          "optionExplain": [
            "Salah: Data mining bertujuan menemukan pola dan hubungan tersembunyi dalam kumpulan data besar, bukan menghitung mundur input dari target.",
            "Salah: Drill down adalah proses menelusuri ringkasan data ke tingkat detail yang lebih rendah.",
            "Salah: Parameterized report adalah laporan kustom yang disaring berdasarkan parameter pilihan pengguna.",
            "Benar: Backward sensitivity analysis bekerja mundur dari hasil target yang diinginkan untuk menemukan nilai variabel input yang dibutuhkan.",
            "Salah: What-if analysis bekerja maju dengan mengubah nilai input untuk melihat dampaknya terhadap hasil, kebalikan dari backward sensitivity analysis."
          ],
          "options": [
            "data mining",
            "drill down",
            "parameterized report",
            "backward sensitivity analysis",
            "what-if analysis"
          ]
        },
        {
          "id": 113,
          "code": "dm-78",
          "type": "pg",
          "bab": "11",
          "points": 1,
          "q": "Di dalam lingkungan business intelligence, sistem-sistem MIS, DSS, dan ESS adalah dikelompokkan sebagai bagian dari elemen yang manakah dari berikut ini?",
          "answer": 4,
          "explain": "Dalam diagram lingkungan Business Intelligence Laudon Bab 12 (enam elemen lingkungan BI), sistem MIS, DSS, dan ESS dikelompokkan sebagai bagian dari elemen delivery platform, yaitu platform penyampaian informasi dan hasil analitik kepada berbagai tingkatan manajer dan karyawan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 12)",
          "optionExplain": [
            "Salah: Managerial users and methods mencakup manajer dan metode manajemen strategis seperti Balanced Scorecard atau BPM.",
            "Salah: User interface mencakup alat visualisasi seperti dashboard, scorecard, laporan, dan perangkat seluler.",
            "Salah: Business analytics toolset mencakup perangkat lunak analitik seperti OLAP, data mining, dan model statistik.",
            "Salah: BI infrastructure merujuk pada fondasi basis data, data warehouse, dan data mart tempat data disimpan.",
            "Benar: MIS, DSS, dan ESS merupakan bagian dari delivery platform yang mengirimkan informasi hasil BI kepada para pengambil keputusan."
          ],
          "options": [
            "managerial users and methods",
            "user interface",
            "business analytics toolset",
            "BI infrastructure",
            "delivery platform"
          ]
        }
      ]
    },
    {
      "id": "si-uas-p5",
      "title": "Paket 5 — Bank Soal Asli Latihan (Bab 12 & Bab 14)",
      "subtitle": "75 soal (Building IS & Managing IS Projects — Study with Edu & Laudon Test Bank)",
      "durationSec": 3000,
      "questions": [
        {
          "id": 1,
          "code": "bis-01",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Tujuan utama pembangunan sistem informasi baru adalah",
          "answer": 2,
          "explain": "Menurut Laudon (Bab 13), membangun sistem informasi baru pada hakikatnya adalah bentuk perubahan organisasi terencana. Tujuan utamanya adalah menghasilkan perubahan organisasi yang meningkatkan efisiensi operasional, kualitas keputusan, dan nilai bisnis perusahaan. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 1)",
          "optionExplain": [
            "Salah: Pembangunan sistem informasi justru bertujuan meningkatkan produktivitas, bukan menurunkannya.",
            "Salah: Sistem informasi modern mendorong otomatisasi proses yang tepat, bukan menghapus proses otomatis.",
            "Benar: Tujuan utama pembangunan sistem informasi baru adalah menciptakan perubahan organisasi yang meningkatkan efisiensi dan nilai bisnis.",
            "Salah: Sistem informasi dirancang untuk mengurangi pekerjaan manual yang repetitif, bukan menambah beban kerja manual."
          ],
          "options": [
            "Menurunkan tingkat produktivitas",
            "Menghapus semua proses otomatis",
            "Menghasilkan perubahan organisasi yang meningkatkan efisiensi dan nilai bisnis",
            "Menambah beban kerja manual"
          ]
        },
        {
          "id": 2,
          "code": "bis-02",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Otomasi (automation) dalam perubahan organisasi bertujuan untuk",
          "answer": 2,
          "explain": "Otomasi (automation) adalah bentuk perubahan organisasi berbasis TI yang paling dasar, yaitu menggunakan komputer untuk mempercepat pelaksanaan tugas yang sudah ada, menggantikan pekerjaan manual yang rutin, dan meningkatkan efisiensi tanpa mengubah struktur proses bisnis secara drastis. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 2)",
          "optionExplain": [
            "Salah: Otomasi tidak bertujuan menambah langkah proses, melainkan mempercepat dan mengefisienkan langkah yang ada.",
            "Salah: Otomasi justru memanfaatkan sistem komputer untuk menjalankan tugas, bukan menghapusnya.",
            "Benar: Otomasi bertujuan meningkatkan efisiensi kerja dan menggantikan tugas-tugas manual yang repetitif.",
            "Salah: Otomasi meningkatkan kecepatan dan akurasi pemrosesan transaksi, bukan menguranginya."
          ],
          "options": [
            "Menambah langkah dalam proses bisnis",
            "Menghapus semua sistem komputer",
            "Meningkatkan efisiensi dan menggantikan tugas manual",
            "Mengurangi kecepatan pemrosesan"
          ]
        },
        {
          "id": 3,
          "code": "bis-03",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Rationalization of procedures berarti",
          "answer": 1,
          "explain": "Rationalization of procedures (rasionalisasi prosedur) adalah bentuk perubahan organisasi setingkat lebih dalam daripada otomasi. Pendekatan ini menata ulang dan menstandardisasi prosedur operasi standar (SOP) untuk menghilangkan hambatan (bottleneck) sehingga otomatisasi berjalan jauh lebih efisien. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 3)",
          "optionExplain": [
            "Salah: Rasionalisasi prosedur didasarkan pada analisis proses untuk menghilangkan inefisiensi, bukan menambah langkah tanpa analisis.",
            "Benar: Rationalization of procedures berarti menyusun ulang dan menstandardisasi prosedur operasi agar lebih efisien.",
            "Salah: Prosedur tidak dihapus begitu saja, melainkan disederhanakan dan distandardisasi agar lebih efektif.",
            "Salah: Rasionalisasi prosedur sangat erat kaitannya dengan program perbaikan mutu seperti Total Quality Management (TQM) dan Six Sigma."
          ],
          "options": [
            "Menambahkan langkah tanpa analisis",
            "Menyusun ulang prosedur agar lebih efisien dan standar",
            "Menghapus prosedur yang ada",
            "Mengabaikan perbaikan mutu"
          ]
        },
        {
          "id": 4,
          "code": "bis-04",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Business process redesign dilakukan untuk",
          "answer": 2,
          "explain": "Business process redesign (perancangan ulang proses bisnis) menganalisis, menyederhanakan, dan merancang ulang proses bisnis secara menyeluruh dengan menghapus langkah-langkah yang tidak bernilai tambah, menggabungkan tugas, dan mengurangi pengulangan kerja. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 4)",
          "optionExplain": [
            "Salah: Fokus utamanya adalah merancang ulang alur kerja agar lebih ramping dan efektif, bukan sekadar menghapus semua kegiatan manual.",
            "Salah: Perancangan ulang proses bisnis bertujuan memperbaiki cara kerja organisasi, bukan mengganti seluruh karyawan.",
            "Benar: Business process redesign dilakukan untuk menyederhanakan proses bisnis dan menghapus langkah-langkah yang tidak perlu.",
            "Salah: Perancangan ulang justru mengurangi kompleksitas dan langkah berlebih, bukan memperbanyak proses."
          ],
          "options": [
            "Menghapus semua kegiatan manual",
            "Mengganti seluruh karyawan",
            "Menyederhanakan dan menghapus langkah yang tidak perlu",
            "Memperbanyak proses dalam organisasi"
          ]
        },
        {
          "id": 5,
          "code": "bis-05",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Paradigm shift dalam konteks sistem informasi mengacu pada",
          "answer": 2,
          "explain": "Paradigm shift (pergeseran paradigma) adalah bentuk perubahan organisasi paling radikal dalam spektrum Laudon Bab 13. Perubahan ini melibatkan pemikiran ulang secara mendasar terhadap sifat bisnis, model bisnis, serta cara organisasi beroperasi, dengan potensi imbalan sekaligus risiko kegagalan tertinggi. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 5)",
          "optionExplain": [
            "Salah: Perubahan kecil pada sistem termasuk pemeliharaan rutin atau otomasi dasar, bukan paradigm shift.",
            "Salah: Mengubah warna antarmuka hanyalah penyesuaian estetika visual yang tidak mengubah model bisnis.",
            "Benar: Paradigm shift mengacu pada perubahan mendasar dan besar terhadap model bisnis serta sifat organisasi.",
            "Salah: Penambahan pengguna baru adalah aktivitas administrasi operasional biasa, bukan pergeseran paradigma."
          ],
          "options": [
            "Perubahan kecil pada sistem",
            "Perubahan warna antarmuka sistem",
            "Perubahan besar terhadap model bisnis dan organisasi",
            "Penambahan pengguna baru"
          ]
        },
        {
          "id": 6,
          "code": "bis-06",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Salah satu langkah dalam Business Process Management (BPM) adalah",
          "answer": 1,
          "explain": "Business Process Management (BPM) menyediakan metodologi berkelanjutan untuk mengelola proses bisnis melalui lima langkah: (1) mengidentifikasi proses yang akan diubah, (2) menganalisis proses saat ini, (3) merancang proses baru, (4) mengimplementasikan proses baru, dan (5) melakukan pengukuran berkelanjutan. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 6)",
          "optionExplain": [
            "Salah: Proses bisnis diubah berdasarkan analisis kinerja dan nilai strategis, bukan sekadar karena tidak disukai pengguna.",
            "Benar: Mengidentifikasi dan menganalisis proses yang akan diubah merupakan langkah awal utama dalam siklus BPM.",
            "Salah: Pengukuran berkelanjutan justru merupakan langkah kelima yang wajib ada dalam BPM.",
            "Salah: Evaluasi hasil sangat penting dalam BPM untuk memastikan perbaikan proses benar-benar tercapai dan berkesinambungan."
          ],
          "options": [
            "Menghapus proses yang tidak disukai pengguna",
            "Mengidentifikasi dan menganalisis proses yang akan diubah",
            "Menghindari pengukuran berkelanjutan",
            "Mengabaikan evaluasi hasil"
          ]
        },
        {
          "id": 7,
          "code": "bis-07",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Kegagalan utama reengineering proyek biasanya disebabkan oleh",
          "answer": 2,
          "explain": "Menurut Laudon Bab 13, banyak proyek business process reengineering gagal mencapai target bukan semata karena teknologinya, melainkan karena manajemen perubahan (change management) yang tidak memadai, termasuk resistensi karyawan, kurangnya dukungan manajemen, dan kegagalan menyelaraskan budaya organisasi. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 7)",
          "optionExplain": [
            "Salah: Otomasi bukan penyebab utama kegagalan reengineering; masalah utamanya terletak pada aspek manusia dan organisasi.",
            "Salah: Meskipun anggaran penting, banyak proyek dengan dana besar tetap gagal jika perubahan organisasi tidak dikelola dengan baik.",
            "Benar: Manajemen perubahan yang tidak memadai merupakan penyebab utama tingginya tingkat kegagalan proyek reengineering.",
            "Salah: Jumlah pengguna yang banyak tidak otomatis menyebabkan kegagalan apabila pelatihan dan manajemen perubahan dijalankan dengan baik."
          ],
          "options": [
            "Terlalu banyak automasi",
            "Kurangnya dana proyek",
            "Manajemen perubahan yang tidak memadai",
            "Terlalu banyak pengguna"
          ]
        },
        {
          "id": 8,
          "code": "bis-08",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Kegiatan utama dalam systems development meliputi",
          "answer": 0,
          "explain": "Pengembangan sistem (systems development) mencakup enam aktivitas inti yang saling berkaitan: analisis sistem (systems analysis), desain sistem (systems design), pemrograman (programming), pengujian (testing), konversi (conversion), serta produksi dan pemeliharaan (production and maintenance). (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 8)",
          "optionExplain": [
            "Benar: Enam kegiatan utama pengembangan sistem menurut Laudon adalah analisis, desain, pemrograman, pengujian, konversi, serta produksi dan pemeliharaan.",
            "Salah: Dokumentasi adalah bagian pendukung di setiap tahap, bukan satu-satunya kegiatan pengembangan sistem.",
            "Salah: Desain dan pengujian saja tidak mencakup analisis kebutuhan, pemrograman, konversi, dan pemeliharaan.",
            "Salah: Melakukan implementasi tanpa analisis kebutuhan hampir pasti membuat sistem gagal memenuhi tujuan bisnis."
          ],
          "options": [
            "Analisis, desain, pemrograman, pengujian, konversi, produksi dan pemeliharaan",
            "Dokumentasi saja",
            "Hanya desain dan pengujian",
            "Implementasi tanpa analisis"
          ]
        },
        {
          "id": 9,
          "code": "bis-09",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Tahap systems analysis berfokus pada",
          "answer": 1,
          "explain": "Tahap systems analysis (analisis sistem) berfokus mempelajari masalah bisnis yang ingin diselesaikan, mengidentifikasi akar penyebabnya, menilai kelayakan solusi (teknis, ekonomis, operasional), dan merumuskan kebutuhan informasi (information requirements) bagi sistem baru. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 9)",
          "optionExplain": [
            "Salah: Membuat kode program dilakukan pada tahap programming, bukan pada tahap systems analysis.",
            "Benar: Systems analysis berfokus menganalisis masalah, akar penyebab, kelayakan, serta kebutuhan sistem baru.",
            "Salah: Mendesain antarmuka pengguna termasuk bagian dari tahap systems design.",
            "Salah: Menyusun laporan keuangan adalah tugas bagian akuntansi, bukan fokus utama analisis sistem."
          ],
          "options": [
            "Membuat kode program",
            "Menganalisis masalah, penyebab, dan kebutuhan sistem baru",
            "Mendesain antarmuka pengguna",
            "Menyusun laporan keuangan"
          ]
        },
        {
          "id": 10,
          "code": "bis-10",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Salah satu penyebab utama kegagalan sistem adalah",
          "answer": 1,
          "explain": "Laudon menegaskan bahwa analisis kebutuhan informasi yang tidak tepat atau tidak lengkap (faulty requirements analysis) merupakan salah satu penyebab utama kegagalan pengembangan sistem dan tingginya biaya perbaikan di tahap lanjut. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 10)",
          "optionExplain": [
            "Salah: Pengujian yang menyeluruh justru membantu menemukan cacat lebih awal dan mencegah kegagalan sistem.",
            "Benar: Analisis kebutuhan yang tidak tepat membuat sistem yang dibangun tidak sesuai dengan kebutuhan nyata pengguna dan organisasi.",
            "Salah: Desain yang sederhana dan jelas sering kali lebih mudah digunakan serta dipelihara, bukan penyebab kegagalan.",
            "Salah: Sedikitnya pengguna tidak menyebabkan kegagalan teknis atau bisnis selama sistem memenuhi kebutuhan spesifik mereka."
          ],
          "options": [
            "Terlalu banyak pengujian",
            "Analisis kebutuhan yang tidak tepat",
            "Desain yang sederhana",
            "Terlalu sedikit pengguna"
          ]
        },
        {
          "id": 11,
          "code": "bis-11",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Systems design berfungsi untuk",
          "answer": 0,
          "explain": "Jika analisis sistem menjelaskan apa yang harus dilakukan sistem, maka systems design (desain sistem) menjelaskan bagaimana sistem akan memenuhi kebutuhan tersebut dengan menyusun cetak biru serta spesifikasi teknis dan organisasional (input, output, antarmuka, basis data, pemrosesan, keamanan, dan kontrol). (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 11)",
          "optionExplain": [
            "Benar: Systems design berfungsi menyusun spesifikasi teknis dan logis yang menunjukkan bagaimana sistem baru akan dibangun.",
            "Salah: Menganalisis penyebab masalah merupakan fokus tahap sebelumnya, yaitu systems analysis.",
            "Salah: Penyusunan laporan audit adalah aktivitas evaluasi kepatuhan oleh auditor, bukan fungsi utama desain sistem.",
            "Salah: Estimasi biaya awal proyek dilakukan pada studi kelayakan di tahap analisis sistem."
          ],
          "options": [
            "Mendeskripsikan spesifikasi teknis dari sistem baru",
            "Menganalisis penyebab masalah",
            "Menyusun laporan audit",
            "Menentukan biaya awal proyek"
          ]
        },
        {
          "id": 12,
          "code": "bis-12",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Mengapa keterlibatan pengguna penting dalam desain sistem?",
          "answer": 3,
          "explain": "Keterlibatan pengguna akhir (end users) sangat krusial dalam desain sistem karena pengguna memahami langsung pekerjaan sehari-hari, prioritas bisnis, serta kebutuhan informasi mereka. Keterlibatan ini juga meningkatkan rasa memiliki dan mengurangi resistensi saat sistem diterapkan. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 12)",
          "optionExplain": [
            "Salah: Pengguna memang berperan dalam acceptance testing, tetapi alasan mendasar pelibatan sejak tahap desain adalah pemahaman mereka atas kebutuhan informasi.",
            "Salah: Penulisan kode program merupakan tugas programmer atau tim pengembang, bukan pengguna akhir.",
            "Salah: Pemilihan spesifikasi hardware umumnya ditentukan oleh spesialis TI berdasarkan kebutuhan kapasitas dan kinerja sistem.",
            "Benar: Pengguna perlu dilibatkan karena mereka paling memahami prioritas kerja dan kebutuhan informasi yang harus dipenuhi sistem."
          ],
          "options": [
            "Karena pengguna menjadi penguji sistem",
            "Karena pengguna bertugas menulis kode",
            "Karena pengguna menentukan hardware",
            "Karena pengguna tahu prioritas dan kebutuhan informasinya"
          ]
        },
        {
          "id": 13,
          "code": "bis-13",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Kategori “output” dalam spesifikasi desain sistem mencakup",
          "answer": 3,
          "explain": "Dalam tabel spesifikasi desain sistem Laudon (Tabel 13.1), kategori output mencakup penentuan media keluaran (layar, cetak, file), isi atau konten informasi yang ditampilkan, serta waktu atau jadwal penyajian keluaran (timing). (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 13)",
          "optionExplain": [
            "Salah: Jenis pengguna lebih berkaitan dengan hak akses, pelatihan, atau perancangan antarmuka, bukan definisi kategori output.",
            "Salah: Kapasitas penyimpanan dan volume data termasuk dalam kategori database design.",
            "Salah: Lokasi server berkaitan dengan arsitektur infrastruktur TI, bukan kategori spesifikasi output.",
            "Benar: Kategori output dalam spesifikasi desain sistem mencakup media, isi (content), dan waktu keluaran (timing)."
          ],
          "options": [
            "Jenis pengguna",
            "Kapasitas penyimpanan",
            "Lokasi server",
            "Media, isi, dan waktu keluaran"
          ]
        },
        {
          "id": 14,
          "code": "bis-14",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Programming dalam siklus pengembangan sistem berarti",
          "answer": 0,
          "explain": "Tahap programming dalam siklus pengembangan sistem adalah proses menerjemahkan spesifikasi desain sistem yang telah disetujui menjadi kode perangkat lunak yang dapat dijalankan oleh komputer. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 14)",
          "optionExplain": [
            "Benar: Programming berarti menerjemahkan spesifikasi desain sistem ke dalam kode program perangkat lunak.",
            "Salah: Mengatur pengguna adalah bagian dari manajemen perubahan, pelatihan, atau administrasi sistem.",
            "Salah: Menulis dokumentasi proyek dilakukan lintas tahap pengembangan, bukan definisi inti dari programming.",
            "Salah: Penghentian atau penggantian sistem lama dilakukan pada tahap conversion (cutover)."
          ],
          "options": [
            "Menerjemahkan desain ke dalam kode perangkat lunak",
            "Mengatur pengguna",
            "Menulis dokumentasi proyek",
            "Menghapus sistem lama"
          ]
        },
        {
          "id": 15,
          "code": "bis-15",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Tujuan dari testing adalah",
          "answer": 2,
          "explain": "Testing (pengujian) dilakukan secara menyeluruh untuk memverifikasi apakah sistem menghasilkan keluaran yang benar, bebas dari kesalahan logika atau teknis, serta memenuhi kebutuhan bisnis sebelum dioperasikan secara penuh. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 15)",
          "optionExplain": [
            "Salah: Pengujian bertujuan mendeteksi kesalahan untuk diperbaiki, bukan untuk mengubah seluruh desain sistem.",
            "Salah: Menghapus kesalahan dalam data adalah proses data cleansing, bukan tujuan keseluruhan dari software testing.",
            "Benar: Tujuan utama testing adalah memastikan sistem bekerja sesuai spesifikasi dan menghasilkan hasil yang benar.",
            "Salah: Pengujian mengidentifikasi bug agar kode dapat diperbaiki, bukan untuk menghapus kode."
          ],
          "options": [
            "Mengubah seluruh desain",
            "Menghapus kesalahan dalam data",
            "Memastikan sistem menghasilkan hasil yang benar",
            "Menghapus kode"
          ]
        },
        {
          "id": 16,
          "code": "bis-16",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Acceptance testing dilakukan untuk",
          "answer": 0,
          "explain": "Acceptance testing (pengujian penerimaan) adalah tahap pengujian akhir yang melibatkan pengguna dan manajemen untuk memberikan sertifikasi resmi bahwa sistem telah memenuhi kebutuhan bisnis dan siap digunakan secara operasional. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 16)",
          "optionExplain": [
            "Benar: Acceptance testing memastikan sistem memenuhi kriteria pengguna dan siap digunakan dalam lingkungan operasional.",
            "Salah: Pengujian modul program secara individu disebut unit testing (program testing).",
            "Salah: Menguji struktur dan integrasi basis data merupakan bagian dari unit testing atau system testing.",
            "Salah: Evaluasi kinerja server termasuk pengujian performa atau infrastruktur, bukan definisi khusus acceptance testing."
          ],
          "options": [
            "Memastikan sistem siap digunakan secara operasional",
            "Mengetes modul program individu",
            "Menguji desain database",
            "Mengevaluasi kinerja server"
          ]
        },
        {
          "id": 17,
          "code": "bis-17",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Tahap conversion atau cutover berarti",
          "answer": 0,
          "explain": "Conversion (atau cutover) adalah proses transisi untuk berpindah dari penggunaan sistem lama ke sistem baru, yang dapat dilakukan melalui beberapa strategi seperti parallel strategy, direct cutover, pilot study, atau phased approach. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 17)",
          "optionExplain": [
            "Benar: Tahap conversion atau cutover berarti proses pemindahan operasional dari sistem lama ke sistem baru.",
            "Salah: Pelatihan pengguna justru merupakan bagian penting yang harus diselesaikan sebelum atau selama konversi.",
            "Salah: Data lama umumnya dimigrasikan atau diarsipkan sesuai kebutuhan bisnis dan hukum, bukan langsung dihapus semua.",
            "Salah: Perancangan dan pembangunan database dilakukan pada tahap desain dan pemrograman, bukan definisi cutover."
          ],
          "options": [
            "Memindahkan dari sistem lama ke sistem baru",
            "Menambahkan pengguna baru tanpa pelatihan",
            "Menghapus semua data lama",
            "Membuat ulang database"
          ]
        },
        {
          "id": 18,
          "code": "bis-18",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Strategi konversi “parallel” dilakukan dengan cara",
          "answer": 3,
          "explain": "Dalam strategi konversi parallel (parallel strategy), sistem lama dan sistem baru dijalankan secara bersamaan selama periode waktu tertentu hingga organisasi yakin sistem baru berfungsi dengan benar. Strategi ini paling aman, tetapi biayanya paling tinggi karena membutuhkan sumber daya ganda. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 18)",
          "optionExplain": [
            "Salah: Langsung mengganti sistem lama sepenuhnya pada tanggal tertentu disebut strategi direct cutover.",
            "Salah: Data lama tetap dipertahankan untuk dibandingkan hasilnya dengan sistem baru selama masa paralel.",
            "Salah: Sistem baru justru diuji secara paralel bersama sistem lama sebelum menggantikannya sepenuhnya.",
            "Benar: Strategi konversi parallel menjalankan sistem lama dan sistem baru secara bersamaan untuk sementara waktu hingga sistem baru terverifikasi."
          ],
          "options": [
            "Langsung mengganti sistem lama sepenuhnya",
            "Menghapus data lama lebih dulu",
            "Menggunakan sistem baru tanpa uji coba",
            "Menjalankan sistem lama dan baru secara bersamaan untuk sementara waktu"
          ]
        },
        {
          "id": 19,
          "code": "bis-19",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Tahap production and maintenance dilakukan untuk",
          "answer": 1,
          "explain": "Setelah sistem baru beroperasi (tahap production), sistem terus diaudit dan dievaluasi oleh pengguna serta spesialis teknis. Tahap maintenance (pemeliharaan) mencakup perbaikan kesalahan, penyesuaian terhadap kebutuhan baru, serta peningkatan efisiensi operasional sistem. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 19)",
          "optionExplain": [
            "Salah: Dokumentasi justru harus diperbarui dan dijaga selama tahap pemeliharaan agar perubahan sistem tercatat dengan baik.",
            "Benar: Tahap production and maintenance berfokus mengevaluasi kinerja sistem setelah implementasi dan melakukan perbaikan atau penyempurnaan.",
            "Salah: Sistem informasi terus berkembang mengikuti perubahan bisnis, sehingga hampir selalu memerlukan revisi dan pemeliharaan.",
            "Salah: Tujuannya adalah memastikan sistem mendukung pengguna secara optimal, bukan mengurangi pengguna aktif."
          ],
          "options": [
            "Menghapus dokumentasi",
            "Mengevaluasi sistem setelah implementasi dan melakukan perbaikan",
            "Menyelesaikan proyek tanpa revisi",
            "Mengurangi pengguna aktif"
          ]
        },
        {
          "id": 20,
          "code": "bis-20",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Pendekatan structured methodologies berfokus pada",
          "answer": 2,
          "explain": "Structured methodologies (metodologi terstruktur) bersifat top-down dan bertahap, memisahkan pemodelan data dari pemodelan proses, serta berfokus pada aliran proses bisnis menggunakan alat seperti Data Flow Diagram (DFD) dan Structure Chart. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 20)",
          "optionExplain": [
            "Salah: Metodologi terstruktur justru sangat sistematis dan mengikuti tahapan baku, bukan eksperimen acak.",
            "Salah: Desain berbasis warna berkaitan dengan estetika antarmuka, bukan konsep metodologi terstruktur.",
            "Benar: Pendekatan structured methodologies memisahkan model data dan proses serta melakukannya secara bertahap dan sistematis.",
            "Salah: Metodologi terstruktur mencakup pemodelan proses, aliran data, dan struktur modul program, tidak terbatas pada antarmuka pengguna."
          ],
          "options": [
            "Eksperimen acak tanpa prosedur",
            "Desain berbasis warna",
            "Model data dan proses yang terpisah serta bertahap",
            "Hanya antarmuka pengguna"
          ]
        },
        {
          "id": 21,
          "code": "bis-21",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Data flow diagram (DFD) digunakan untuk",
          "answer": 1,
          "explain": "Data Flow Diagram (DFD) adalah alat utama dalam analisis terstruktur yang menggambarkan secara grafis bagaimana data mengalir masuk, diproses, disimpan, dan keluar dari suatu sistem beserta interaksi dengan entitas eksternal. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 21)",
          "optionExplain": [
            "Salah: Menampilkan data numerik biasanya menggunakan grafik statistik atau tabel laporan, bukan DFD.",
            "Benar: DFD digunakan untuk menggambarkan aliran data, proses transformasi data, penyimpanan data, dan entitas eksternal dalam sistem.",
            "Salah: Posisi fisik perangkat digambarkan dengan diagram jaringan atau topologi fisik, bukan DFD.",
            "Salah: Performa server diukur menggunakan alat pemantauan kinerja sistem (monitoring tools), bukan DFD."
          ],
          "options": [
            "Menampilkan data numerik",
            "Menunjukkan aliran data dan proses dalam sistem",
            "Menggambarkan posisi fisik perangkat",
            "Mengukur performa server"
          ]
        },
        {
          "id": 22,
          "code": "bis-22",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Entity-Relationship Diagram (ERD) digunakan untuk",
          "answer": 0,
          "explain": "Entity-Relationship Diagram (ERD) digunakan dalam pemodelan data untuk menggambarkan entitas-entitas data utama (seperti Pelanggan, Pesanan, Produk), atributnya, serta hubungan (relasi) antar entitas tersebut dalam basis data. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 22)",
          "optionExplain": [
            "Benar: ERD digunakan untuk memodelkan dan menunjukkan hubungan antara entitas-entitas data utama dalam suatu sistem.",
            "Salah: Penghapusan data duplikat dilakukan melalui proses normalisasi atau data cleansing, bukan fungsi utama penggambaran ERD.",
            "Salah: Kecepatan pemrosesan data diukur melalui benchmarking kinerja sistem, bukan dengan ERD.",
            "Salah: Penentuan harga perangkat lunak berkaitan dengan estimasi biaya proyek atau pengadaan, bukan pemodelan data ERD."
          ],
          "options": [
            "Menunjukkan hubungan antara entitas data utama",
            "Menghapus data duplikat",
            "Mengukur kecepatan pemrosesan data",
            "Menentukan harga software"
          ]
        },
        {
          "id": 23,
          "code": "bis-23",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Keuntungan utama object-oriented development adalah",
          "answer": 0,
          "explain": "Object-oriented development (pengembangan berorientasi objek) menggabungkan data dan prosedur ke dalam objek yang mandiri. Keunggulan utamanya adalah sifat reusability (dapat digunakan kembali) melalui kelas dan pewarisan (inheritance), sehingga menghemat waktu dan biaya pengembangan. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 23)",
          "optionExplain": [
            "Benar: Objek dan kelas dapat digunakan kembali pada proyek atau modul lain, sehingga mengurangi waktu dan biaya pengembangan.",
            "Salah: Pengembangan berorientasi objek tetap memerlukan tahap analisis dan desain objek (OOA dan OOD).",
            "Salah: Objek dirancang sebagai komponen terstruktur yang dapat dipakai ulang secara berkelanjutan, bukan semata bersifat sementara.",
            "Salah: Pengujian tetap wajib dilakukan untuk memastikan setiap objek dan interaksi antar objek bekerja dengan benar."
          ],
          "options": [
            "Objek dapat digunakan kembali, mengurangi waktu dan biaya pengembangan",
            "Tidak membutuhkan desain",
            "Semua objek bersifat sementara",
            "Tidak memerlukan pengujian"
          ]
        },
        {
          "id": 24,
          "code": "bis-24",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Pendekatan waterfall model dalam SDLC memiliki kelemahan",
          "answer": 1,
          "explain": "Model waterfall dalam Systems Development Life Cycle (SDLC) tradisional bersifat linier dan kaku karena setiap tahap harus selesai sebelum tahap berikutnya dimulai. Kelemahannya adalah memakan waktu lama, mahal, dan sulit beradaptasi jika kebutuhan bisnis berubah di tengah proyek. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 24)",
          "optionExplain": [
            "Salah: Model waterfall justru menghasilkan dokumentasi yang sangat tebal dan formal pada setiap tahapnya.",
            "Benar: Kelemahan utama waterfall model adalah sifatnya yang kaku, sulit beradaptasi terhadap perubahan kebutuhan, dan memakan waktu lama.",
            "Salah: Pengguna tetap diperlukan pada tahap analisis kebutuhan dan acceptance testing, meski interaksinya lebih terbatas dibanding metode iteratif.",
            "Salah: Waterfall justru dikenal tidak fleksibel terhadap perubahan; fleksibilitas tinggi merupakan ciri metode agile atau prototyping."
          ],
          "options": [
            "Tidak memerlukan dokumentasi",
            "Sulit beradaptasi dan memakan waktu lama",
            "Tidak memerlukan pengguna",
            "Terlalu fleksibel terhadap perubahan"
          ]
        },
        {
          "id": 25,
          "code": "bis-25",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Prototyping digunakan ketika",
          "answer": 3,
          "explain": "Prototyping membangun model awal sistem secara cepat dan berulang bersama pengguna. Pendekatan ini sangat efektif digunakan ketika kebutuhan pengguna atau desain antarmuka belum sepenuhnya jelas sehingga perlu dieksplorasi melalui uji coba langsung. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 25)",
          "optionExplain": [
            "Salah: Prototyping justru sangat bergantung pada partisipasi aktif pengguna untuk memberikan umpan balik berulang.",
            "Salah: Jika seluruh kebutuhan sudah sangat pasti dan stabil sejak awal, pendekatan terstruktur tradisional bisa langsung digunakan.",
            "Salah: Pengujian tetap diperlukan agar prototipe yang disetujui dapat bekerja andal saat menjadi sistem produksi.",
            "Benar: Prototyping paling tepat digunakan ketika kebutuhan sistem belum sepenuhnya jelas dan perlu diklarifikasi melalui iterasi."
          ],
          "options": [
            "Pengguna tidak ingin berpartisipasi",
            "Semua kebutuhan telah pasti",
            "Proyek tidak memerlukan pengujian",
            "Kebutuhan sistem belum sepenuhnya jelas"
          ]
        },
        {
          "id": 26,
          "code": "bis-26",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Salah satu kelemahan prototyping adalah",
          "answer": 3,
          "explain": "Kelemahan prototyping menurut Laudon antara lain kecenderungan melewatkan tahapan penting dalam pengembangan sistem (seperti pengujian menyeluruh dan dokumentasi), serta kurang cocok untuk sistem berskala besar dengan volume data sangat tinggi atau transaksi kompleks. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 26)",
          "optionExplain": [
            "Salah: Prototyping justru unggul karena dapat dibuat dengan cepat untuk segera dievaluasi pengguna.",
            "Salah: Prototipe adalah versi kerja awal yang memang dibuat untuk diuji langsung oleh pengguna.",
            "Salah: Prototipe sangat mudah disesuaikan dan dimodifikasi berulang kali berdasarkan masukan pengguna.",
            "Benar: Prototyping sering mengabaikan langkah-langkah penting seperti dokumentasi dan pengujian mendalam, serta kurang cocok menangani volume data besar."
          ],
          "options": [
            "Terlalu lama dibuat",
            "Tidak bisa diuji",
            "Tidak bisa disesuaikan",
            "Sering melewatkan tahapan penting dan sulit menangani data besar"
          ]
        },
        {
          "id": 27,
          "code": "bis-27",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Outsourcing dalam pembangunan sistem berarti",
          "answer": 0,
          "explain": "Outsourcing dalam pengembangan sistem informasi berarti perusahaan mengontrak pihak eksternal (vendor) yang memiliki keahlian khusus untuk membangun, mengoperasikan, atau memelihara sebagian maupun seluruh sistem informasi perusahaan. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 27)",
          "optionExplain": [
            "Benar: Outsourcing berarti menyerahkan sebagian atau seluruh proses pengembangan maupun operasional sistem kepada pihak eksternal.",
            "Salah: Menghapus sistem lama adalah bagian dari penonaktifan sistem, bukan definisi outsourcing.",
            "Salah: Membeli perangkat keras baru adalah kegiatan pengadaan aset fisik (procurement), bukan outsourcing pengembangan sistem.",
            "Salah: Mengembangkan sistem sendiri dengan tim internal disebut in-house development, kebalikan dari outsourcing."
          ],
          "options": [
            "Menyerahkan sebagian atau seluruh proses pengembangan kepada pihak luar",
            "Menghapus sistem lama",
            "Membeli perangkat keras baru",
            "Mengembangkan sistem sendiri"
          ]
        },
        {
          "id": 28,
          "code": "bis-28",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Keuntungan utama outsourcing adalah",
          "answer": 3,
          "explain": "Outsourcing memberikan keuntungan berupa akses terhadap keahlian teknis yang tidak dimiliki secara internal, fleksibilitas dalam menyesuaikan kapasitas TI, serta penghematan waktu dan sumber daya internal (terutama biaya pada outsourcing offshore). (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 28)",
          "optionExplain": [
            "Salah: Manajemen tetap memegang tanggung jawab atas strategi bisnis, pengawasan kontrak, dan keamanan data meski proyek dialihdayakan.",
            "Salah: Outsourcing justru sering dipilih untuk meningkatkan fleksibilitas TI perusahaan.",
            "Salah: Mengurangi kontrol kualitas merupakan risiko atau kelemahan outsourcing, bukan keuntungannya.",
            "Benar: Keuntungan utama outsourcing adalah memberikan fleksibilitas dan menghemat sumber daya maupun biaya internal."
          ],
          "options": [
            "Menghapus tanggung jawab manajemen",
            "Membatasi fleksibilitas IT",
            "Mengurangi kontrol kualitas",
            "Memberikan fleksibilitas dan menghemat sumber daya internal"
          ]
        },
        {
          "id": 29,
          "code": "bis-29",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Rapid Application Development (RAD) bertujuan untuk",
          "answer": 3,
          "explain": "Rapid Application Development (RAD) adalah pendekatan pengembangan perangkat lunak yang menggunakan alat pemrograman visual, prototyping, dan keterlibatan intensif pengguna untuk membangun sistem yang dapat segera digunakan dalam waktu sangat singkat. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 29)",
          "optionExplain": [
            "Salah: Fokus RAD adalah kecepatan pembangunan aplikasi, bukan keharusan mengganti seluruh proses manual.",
            "Salah: RAD memang menyederhanakan birokrasi dokumentasi, tetapi tujuannya adalah percepatan pengiriman sistem, bukan menghapus seluruh dokumentasi.",
            "Salah: RAD dirancang untuk mempercepat dan mempermudah pengembangan sistem, bukan meningkatkan beban kerja.",
            "Benar: RAD bertujuan menciptakan sistem informasi yang fungsional dan dapat digunakan dalam waktu singkat."
          ],
          "options": [
            "Mengganti semua proses manual",
            "Menghapus seluruh dokumentasi",
            "Meningkatkan beban kerja",
            "Membuat sistem yang dapat digunakan dalam waktu singkat"
          ]
        },
        {
          "id": 30,
          "code": "bis-30",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "DevOps dalam pengembangan sistem berfungsi untuk",
          "answer": 1,
          "explain": "DevOps (Development and Operations) adalah praktik pengembangan perangkat lunak modern yang menekankan kolaborasi erat antara tim pengembang dan tim operasional TI, didukung otomatisasi pengujian serta penerapan berkelanjutan (CI/CD) agar rilis perangkat lunak lebih cepat dan andal. (Sumber: Latihan Soal K12 - Membangun Sistem Informasi (Study with Edu) No. 30)",
          "optionExplain": [
            "Salah: DevOps menyatukan kolaborasi tim internal pengembang dan operasi, bukan mengganti tim proyek dengan vendor.",
            "Benar: DevOps mengintegrasikan pengembangan (Dev) dan operasi (Ops) melalui otomatisasi serta kolaborasi berkelanjutan.",
            "Salah: Memisahkan tim pengembang dan operasional justru masalah klasik yang ingin dihilangkan oleh DevOps.",
            "Salah: DevOps justru memperkuat fase pengujian melalui pengujian otomatis secara terus-menerus (continuous testing)."
          ],
          "options": [
            "Mengganti tim proyek dengan vendor",
            "Mengintegrasikan pengembangan dan operasi melalui otomatisasi dan kolaborasi",
            "Memisahkan tim pengembang dan operasional",
            "Menghapus fase pengujian"
          ]
        },
        {
          "id": 31,
          "code": "bis-31",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Bentuk dari perubahan organisasi yang dimungkinkan oleh TI yang paling umum dan yang membawa risiko serta imbalan yang paling rendah adalah:",
          "answer": 3,
          "explain": "Dalam spektrum perubahan organisasi yang dimungkinkan oleh TI menurut Laudon Bab 13, urutan dari risiko dan imbalan terendah hingga tertinggi adalah: (1) Automation, (2) Rationalization of procedures, (3) Business process redesign (reengineering), dan (4) Paradigm shift. Automation adalah yang paling umum sekaligus memiliki risiko dan imbalan paling rendah. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Paradigm shift berada di ujung tertinggi spektrum dengan risiko dan imbalan paling besar.",
            "Salah: Reengineering (perancangan ulang proses bisnis) membawa risiko dan imbalan yang jauh lebih tinggi daripada otomasi.",
            "Salah: Business process redesign memiliki tingkat risiko dan potensi imbalan menengah hingga tinggi.",
            "Benar: Automation adalah bentuk perubahan organisasi berbasis TI yang paling umum dan memiliki risiko serta imbalan paling rendah.",
            "Salah: Rationalization of procedures berada satu tingkat di atas automation dengan risiko dan imbalan yang lebih besar."
          ],
          "options": [
            "paradigm shift",
            "reengineering",
            "business process redesign",
            "automation",
            "rationalization of procedures"
          ]
        },
        {
          "id": 32,
          "code": "bis-32",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Proses dari pengujian setiap program di dalam sistem secara terpisah adalah disebut sebagai:",
          "answer": 2,
          "explain": "Dalam Laudon Bab 13, pengujian sistem terdiri atas tiga tahap utama: (1) Unit testing (atau program testing) untuk menguji setiap program secara terpisah, (2) System testing untuk menguji keseluruhan sistem secara terpadu, dan (3) Acceptance testing untuk sertifikasi kesiapan operasional oleh pengguna. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Acceptance testing menguji kesiapan keseluruhan sistem secara formal bersama pengguna sebelum dioperasikan.",
            "Salah: Parallel testing bukan istilah tahap pengujian program terpisah; parallel adalah strategi konversi sistem.",
            "Benar: Unit testing adalah proses pengujian setiap program atau modul di dalam sistem secara terpisah.",
            "Salah: Pilot testing atau pilot study adalah strategi konversi dengan menerapkan sistem pada satu area terbatas terlebih dahulu.",
            "Salah: System testing menguji fungsi keseluruhan sistem informasi secara terintegrasi, bukan per program secara terpisah."
          ],
          "options": [
            "acceptance testing",
            "parallel testing",
            "unit testing",
            "pilot testing",
            "system testing"
          ]
        },
        {
          "id": 33,
          "code": "bis-33",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Sebuah perusahaan yang memperkenalkan sistem barunya hanya kepada satu area yang terbatas dari organisasi (contohnya, satu kantor cabang) sebelum memasangnya ke seluruh organisasi adalah sedang menggunakan strategi konversi yang manakah dari berikut ini?",
          "answer": 1,
          "explain": "Strategi pilot study memperkenalkan sistem baru hanya kepada satu area terbatas dari organisasi—seperti satu departemen atau satu kantor cabang—untuk diuji dalam kondisi nyata. Jika berhasil, sistem baru tersebut kemudian dipasang ke seluruh bagian organisasi. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Direct cutover mengganti sistem lama dengan sistem baru secara langsung di seluruh organisasi pada satu tanggal tertentu.",
            "Benar: Pilot study memperkenalkan sistem baru pada satu area terbatas organisasi (seperti satu cabang) sebelum diterapkan menyeluruh.",
            "Salah: Parallel strategy menjalankan sistem lama dan sistem baru secara bersamaan untuk membandingkan hasilnya.",
            "Salah: Phased approach memperkenalkan sistem secara bertahap berdasarkan fungsi atau unit organisasi sedikit demi sedikit, bukan uji coba awal pada satu lokasi percontohan.",
            "Salah: Big bang adalah istilah lain untuk direct cutover yang menerapkan sistem baru secara serentak di seluruh organisasi."
          ],
          "options": [
            "direct cutover",
            "pilot study",
            "parallel strategy",
            "phased approach",
            "big bang"
          ]
        },
        {
          "id": 34,
          "code": "bis-34",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Di dalam spesifikasi-spesifikasi desain sistem, “audit trails” dan “catastrophe plans” adalah termasuk ke dalam kategori yang manakah dari berikut ini?",
          "answer": 4,
          "explain": "Berdasarkan Tabel 13.1 (Design Specifications) pada Laudon edisi 15 Bab 13, kategori Security (keamanan) secara eksplisit mencakup tiga komponen: access controls, catastrophe plans (rencana penanggulangan bencana), dan audit trails (jejak audit). Sementara kategori Controls mencakup input, processing, output, dan procedural controls. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Manual procedures mencakup aktivitas manual, pelaksana, waktu, cara, dan lokasi pelaksanaannya.",
            "Salah: Documentation mencakup dokumentasi operasional, dokumentasi sistem, dan panduan pengguna.",
            "Salah: Processing mencakup perhitungan, modul program, laporan yang dibutuhkan, dan waktu pemrosesan.",
            "Salah: Controls dalam tabel Laudon mencakup input controls, processing controls, output controls, dan procedural controls, bukan audit trails atau catastrophe plans.",
            "Benar: Dalam spesifikasi desain sistem Laudon, kategori security mencakup access controls, catastrophe plans, dan audit trails."
          ],
          "options": [
            "manual procedures",
            "documentation",
            "processing",
            "controls",
            "security"
          ]
        },
        {
          "id": 35,
          "code": "bis-35",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Sebuah teknik yang digunakan untuk mempercepat pembangkitan dari kebutuhan-kebutuhan informasi dan untuk mengembangkan desain sistem awal melalui sesi-sesi kerja bersama antara para pengguna akhir dan para spesialis sistem informasi adalah:",
          "answer": 3,
          "explain": "Joint Application Design (JAD) adalah teknik yang mempertemukan pengguna akhir dan spesialis sistem informasi dalam sesi kerja interaktif bersama untuk mempercepat perumusan kebutuhan informasi dan pengembangan desain awal sistem. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Unit testing adalah tahap pengujian kode program secara terpisah, bukan sesi perumusan desain bersama pengguna.",
            "Salah: RAD adalah pendekatan pengembangan cepat secara menyeluruh yang dapat memanfaatkan JAD sebagai salah satu tekniknya, tetapi definisi sesi kerja bersama secara spesifik merujuk pada JAD.",
            "Salah: Request for Proposal (RFP) adalah dokumen daftar pertanyaan untuk mengevaluasi vendor perangkat lunak.",
            "Benar: Joint Application Design (JAD) mempertemukan pengguna akhir dan spesialis SI dalam sesi kerja interaktif guna mempercepat pengumpulan kebutuhan dan desain awal.",
            "Salah: DevOps adalah praktik kolaborasi tim pengembang dan operasi TI melalui otomatisasi pengiriman perangkat lunak."
          ],
          "options": [
            "unit testing",
            "rapid application development (RAD)",
            "request for proposal (RFP)",
            "joint application design (JAD)",
            "DevOps"
          ]
        },
        {
          "id": 36,
          "code": "bis-36",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Sebuah daftar terperinci dari pertanyaan-pertanyaan yang diserahkan kepada vendor-vendor perangkat lunak untuk mengevaluasi paket-paket aplikasi alternatif adalah disebut sebagai:",
          "answer": 1,
          "explain": "Ketika perusahaan mempertimbangkan pembelian paket perangkat lunak aplikasi (application software package), perusahaan menyusun Request for Proposal (RFP), yaitu daftar pertanyaan dan persyaratan terperinci yang diserahkan kepada para vendor untuk mengevaluasi dan membandingkan paket alternatif. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Data dictionary adalah repositori definisi elemen data dalam sistem, bukan dokumen evaluasi vendor.",
            "Benar: Request for Proposal (RFP) adalah daftar pertanyaan terperinci yang diserahkan kepada vendor perangkat lunak untuk mengevaluasi paket aplikasi alternatif.",
            "Salah: Test plan adalah dokumen rencana dan skenario pengujian perangkat lunak.",
            "Salah: Systems proposal report adalah laporan hasil analisis sistem yang merekomendasikan solusi terbaik bagi manajemen.",
            "Salah: Feasibility study adalah kajian kelayakan teknis, ekonomis, dan operasional sebelum proyek dilanjutkan."
          ],
          "options": [
            "data dictionary",
            "request for proposal (RFP)",
            "test plan",
            "systems proposal report",
            "feasibility study"
          ]
        },
        {
          "id": 37,
          "code": "bis-37",
          "type": "pg",
          "bab": "12",
          "points": 1,
          "q": "Sementara outsourcing domestik adalah terutama didorong oleh kebutuhan perusahaan akan keterampilan-keterampilan dan sumber daya tambahan, outsourcing offshore adalah terutama didorong oleh yang manakah dari berikut ini?",
          "answer": 2,
          "explain": "Menurut Laudon Bab 13, outsourcing domestik umumnya didorong oleh kebutuhan perusahaan akan keterampilan, sumber daya, atau aset TI tambahan yang tidak dimiliki secara internal. Sebaliknya, keputusan outsourcing offshore (lintas negara) jauh lebih banyak didorong oleh faktor penghematan biaya (cost-driven), terutama selisih upah tenaga kerja. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": [
            "Salah: Kebutuhan kustomisasi tinggi justru sering lebih sulit dikoordinasikan melalui outsourcing offshore karena kendala jarak dan komunikasi.",
            "Salah: Regulasi pemerintah lebih sering menjadi tantangan kepatuhan dalam outsourcing offshore, bukan pendorong utamanya.",
            "Benar: Outsourcing offshore terutama didorong oleh penghematan biaya pengembangan dan pemeliharaan sistem.",
            "Salah: Keamanan data justru menjadi salah satu risiko yang harus diwaspadai pada outsourcing offshore.",
            "Salah: Kecepatan internet adalah infrastruktur pendukung yang memungkinkan offshore outsourcing, bukan motif bisnis utamanya."
          ],
          "options": [
            "kebutuhan kustomisasi",
            "regulasi pemerintah",
            "penghematan biaya",
            "keamanan data",
            "kecepatan internet"
          ]
        },
        {
          "id": 38,
          "code": "bis-39",
          "type": "bs",
          "bab": "12",
          "points": 1,
          "q": "Prototipe adalah versi awal sistem yang sudah bisa dipakai, dan prototipe yang disetujui menjadi templat bagi sistem final.",
          "answer": true,
          "explain": "Pernyataan ini benar. Menurut Laudon Bab 13, prototipe adalah versi awal sistem informasi yang sudah dapat berfungsi (working version) sebagai model pendahuluan. Setelah disempurnakan berulang kali dan disetujui pengguna, prototipe tersebut menjadi templat bagi pengembangan sistem final. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": {
            "true": "Benar: Prototipe merupakan versi awal sistem yang sudah bisa dipakai untuk evaluasi pengguna, dan prototipe final yang disetujui dijadikan templat sistem akhir.",
            "false": "Salah: Pernyataan tersebut sesuai dengan definisi dan peran prototyping dalam siklus pengembangan sistem menurut Laudon Bab 13."
          }
        },
        {
          "id": 39,
          "code": "bis-40",
          "type": "bs",
          "bab": "12",
          "points": 1,
          "q": "Pengembangan no-code tidak memiliki kelemahan karena pengguna bisa membuat aplikasi tanpa menulis kode.",
          "answer": false,
          "explain": "Pernyataan ini salah. Meskipun pengembangan no-code memungkinkan pengguna membuat aplikasi cepat tanpa menulis kode secara manual, pendekatan ini tetap memiliki berbagai kelemahan, seperti keterbatasan kustomisasi untuk logika bisnis kompleks, ketergantungan pada vendor (vendor lock-in), kendala skalabilitas, serta risiko keamanan dan tata kelola TI (shadow IT). (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 13)",
          "optionExplain": {
            "true": "Salah: Pengembangan no-code tetap memiliki sejumlah keterbatasan seperti vendor lock-in, kustomisasi terbatas, skalabilitas, dan risiko keamanan.",
            "false": "Benar: Tidak ada metode pengembangan tanpa kelemahan; no-code memiliki keterbatasan pada kompleksitas logika, integrasi, skalabilitas, dan ketergantungan vendor."
          }
        },
        {
          "id": 40,
          "code": "pm-01",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Tujuan utama manajemen proyek dalam pengembangan sistem informasi adalah",
          "answer": 1,
          "explain": "Tujuan utama manajemen proyek dalam pengembangan sistem informasi (Laudon Bab 14) adalah menerapkan pengetahuan, keterampilan, alat, dan teknik untuk mengelola lima variabel utama—ruang lingkup (scope), waktu (time), biaya (cost), kualitas (quality), dan risiko (risk)—agar proyek mencapai sasaran bisnis secara berhasil. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 1)",
          "optionExplain": [
            "Salah: Manajemen proyek berfokus pada pengelolaan sumber daya secara optimal, bukan sekadar mengurangi jumlah staf.",
            "Benar: Manajemen proyek bertujuan mengatur ruang lingkup, waktu, biaya, kualitas, dan risiko agar sistem informasi selesai sesuai sasaran.",
            "Salah: Menghapus sistem lama adalah bagian dari fase konversi bila diperlukan, bukan tujuan utama manajemen proyek.",
            "Salah: Laporan hasil dan pemantauan kemajuan justru merupakan komponen wajib dalam pengendalian proyek."
          ],
          "options": [
            "Mengurangi jumlah staf proyek",
            "Mengatur ruang lingkup, waktu, biaya, kualitas, dan risiko agar proyek berhasil",
            "Mempercepat penghapusan sistem lama",
            "Mengabaikan laporan hasil proyek"
          ]
        },
        {
          "id": 41,
          "code": "pm-02",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Salah satu penyebab utama runaway project adalah",
          "answer": 2,
          "explain": "Runaway project adalah proyek sistem informasi yang lepas kendali karena manajemen proyek yang buruk, ditandai dengan biaya dan jadwal yang melampaui rencana secara signifikan serta sistem akhir yang gagal memenuhi kebutuhan atau spesifikasi bisnis. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 2)",
          "optionExplain": [
            "Salah: Pengujian sejak awal justru membantu mendeteksi cacat lebih cepat dan mencegah pembengkakan biaya.",
            "Salah: Banyaknya pengguna aktif tidak otomatis menyebabkan runaway project apabila ruang lingkup dan kebutuhan dikelola dengan baik.",
            "Benar: Runaway project dicirikan dan dipicu oleh kegagalan pengendalian sehingga biaya dan jadwal melampaui rencana serta sistem tidak memenuhi kebutuhan.",
            "Salah: Waktu pelaksanaan yang singkat saja bukan definisi utama penyebab runaway project tanpa kegagalan pengendalian ruang lingkup, biaya, dan kebutuhan."
          ],
          "options": [
            "Pengujian dilakukan terlalu awal",
            "Terlalu banyak pengguna aktif",
            "Biaya dan jadwal melebihi rencana serta sistem tidak memenuhi kebutuhan",
            "Waktu pelaksanaan terlalu singkat"
          ]
        },
        {
          "id": 42,
          "code": "pm-03",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Lima variabel utama yang memengaruhi keberhasilan proyek TI adalah",
          "answer": 1,
          "explain": "Menurut Laudon Bab 14, manajemen proyek sistem informasi berfokus pada pengelolaan lima variabel utama yang saling terkait, yaitu scope (ruang lingkup), time (waktu), cost (biaya), quality (kualitas), dan risk (risiko). (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 3)",
          "optionExplain": [
            "Salah: People, process, policy, price, dan platform bukan lima variabel utama manajemen proyek dalam Laudon Bab 14.",
            "Benar: Scope, time, cost, quality, dan risk merupakan lima variabel utama yang menentukan keberhasilan manajemen proyek TI.",
            "Salah: Design, team, user, budget, dan data adalah elemen pendukung proyek, bukan lima variabel utama manajemen proyek.",
            "Salah: Planning, organizing, controlling, evaluating, dan closing lebih dekat dengan tahapan atau fungsi manajemen, bukan lima variabel proyek."
          ],
          "options": [
            "People, process, policy, price, platform",
            "Scope, time, cost, quality, risk",
            "Design, team, user, budget, data",
            "Planning, organizing, controlling, evaluating, closing"
          ]
        },
        {
          "id": 43,
          "code": "pm-04",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Tanpa manajemen proyek yang baik, proyek TI cenderung",
          "answer": 1,
          "explain": "Laudon Bab 14 menekankan bahwa tanpa manajemen proyek yang tepat, proyek pengembangan sistem informasi sangat rentan mengalami pembengkakan biaya (cost overruns), keterlambatan jadwal (time slippage), kekurangan teknis, serta kegagalan memberikan manfaat bisnis. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 4)",
          "optionExplain": [
            "Salah: Setiap proyek TI tetap memerlukan evaluasi, terlebih jika tidak dikelola dengan baik.",
            "Benar: Tanpa manajemen proyek yang baik, proyek TI cenderung mengalami cost overruns (pembengkakan biaya) dan time slippage (keterlambatan jadwal).",
            "Salah: Ketepatan waktu dan efisiensi hanya dapat dicapai melalui perencanaan serta pengendalian proyek yang disiplin.",
            "Salah: Sistem yang superior memerlukan pengelolaan ruang lingkup, kualitas, dan risiko yang sistematis."
          ],
          "options": [
            "Tidak memerlukan evaluasi",
            "Mengalami cost overruns dan time slippage",
            "Selesai tepat waktu dan efisien",
            "Menghasilkan sistem yang superior"
          ]
        },
        {
          "id": 44,
          "code": "pm-05",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Dalam hierarki proyek sistem informasi, siapa yang bertanggung jawab atas perencanaan strategis perusahaan?",
          "answer": 0,
          "explain": "Dalam hierarki struktur manajemen proyek sistem informasi di perusahaan besar (Laudon Bab 14), tingkat paling atas adalah corporate strategic planning group yang bertanggung jawab mengembangkan rencana strategis perusahaan secara keseluruhan. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 5)",
          "optionExplain": [
            "Benar: Corporate strategic planning group berada di puncak hierarki dan bertanggung jawab menyusun rencana strategis perusahaan.",
            "Salah: Information systems steering committee berada di bawahnya dan bertugas meninjau serta menyetujui rencana sistem di seluruh divisi.",
            "Salah: Operational management bertanggung jawab atas kegiatan operasional harian, bukan perumusan rencana strategis tingkat korporat.",
            "Salah: Project team berada di tingkat paling bawah untuk melaksanakan pengembangan teknis proyek sistem tertentu."
          ],
          "options": [
            "Corporate strategic planning group",
            "Steering committee",
            "Operational management",
            "Project team"
          ]
        },
        {
          "id": 45,
          "code": "pm-06",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Information systems plan digunakan untuk",
          "answer": 2,
          "explain": "Information systems plan (rencana sistem informasi) adalah peta jalan yang menunjukkan arah pengembangan sistem, rasionalitasnya, kondisi sistem saat ini, perkembangan baru, strategi manajemen, rencana implementasi, dan anggaran guna memastikan proyek yang dipilih memberikan nilai bisnis tertinggi dan selaras dengan rencana bisnis perusahaan. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 6)",
          "optionExplain": [
            "Salah: Menghapus sistem lama hanya satu keputusan teknis minor, bukan tujuan utama information systems plan.",
            "Salah: Urutan kode program diatur dalam desain perangkat lunak oleh tim pengembang, bukan dalam rencana sistem informasi tingkat perusahaan.",
            "Benar: Information systems plan digunakan untuk mengidentifikasi proyek sistem yang memberi nilai bisnis tertinggi dan mendukung tujuan strategis bisnis.",
            "Salah: Pengendalian kinerja hardware adalah tugas operasional infrastruktur TI, bukan fungsi information systems plan."
          ],
          "options": [
            "Menghapus sistem lama",
            "Mengatur urutan kode program",
            "Menentukan proyek sistem yang memberikan nilai bisnis tertinggi dan sejalan dengan rencana bisnis",
            "Mengontrol kinerja hardware"
          ]
        },
        {
          "id": 46,
          "code": "pm-07",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Portfolio analysis digunakan untuk",
          "answer": 1,
          "explain": "Portfolio analysis mengevaluasi seluruh alternatif proyek sistem informasi perusahaan berdasarkan profil risiko dan potensi manfaatnya agar organisasi dapat menyeimbangkan portofolio investasi TI antara proyek aman berisiko rendah dan proyek bernilai tinggi yang lebih berisiko. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 7)",
          "optionExplain": [
            "Salah: Tujuannya adalah menyeimbangkan risiko dan manfaat portofolio, bukan semata-mata mengurangi jumlah proyek.",
            "Benar: Portfolio analysis digunakan untuk mengevaluasi berbagai alternatif proyek sistem berdasarkan tingkat risiko dan manfaat bisnisnya.",
            "Salah: Proyek berisiko tinggi tidak otomatis dihapus jika potensi manfaatnya juga tinggi, melainkan diperiksa dengan hati-hati.",
            "Salah: Portfolio analysis adalah alat seleksi investasi proyek TI, bukan alat restrukturisasi organisasi."
          ],
          "options": [
            "Mengurangi jumlah proyek dalam perusahaan",
            "Mengevaluasi alternatif proyek sistem berdasarkan risiko dan manfaat",
            "Menghapus proyek berisiko tinggi",
            "Mengubah struktur organisasi"
          ]
        },
        {
          "id": 47,
          "code": "pm-08",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Scoring model berfungsi untuk",
          "answer": 1,
          "explain": "Scoring model adalah metode seleksi proyek yang cepat ketika banyak kriteria kualitatif dan kuantitatif harus dipertimbangkan. Setiap kriteria diberi bobot sesuai tingkat kepentingannya, lalu setiap alternatif sistem dinilai untuk memperoleh total skor tertimbang guna menentukan proyek terbaik. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 8)",
          "optionExplain": [
            "Salah: Fungsi utamanya adalah membandingkan dan memilih alternatif terbaik secara objektif berdasarkan bobot kriteria, bukan sekadar menghapus proyek.",
            "Benar: Scoring model memberikan bobot pada berbagai kriteria evaluasi untuk menghitung skor tertimbang dan menentukan alternatif proyek terbaik.",
            "Salah: Penilaian tidak dibatasi hanya pada lokasi, melainkan mencakup beragam kriteria fungsional, teknis, dan bisnis.",
            "Salah: Jumlah anggota tim bukan dasar pengurutan proyek dalam scoring model."
          ],
          "options": [
            "Menghapus proyek dengan nilai rendah",
            "Memberikan bobot pada berbagai kriteria untuk menentukan proyek terbaik",
            "Menilai proyek berdasarkan lokasi",
            "Mengurutkan proyek berdasarkan jumlah anggota tim"
          ]
        },
        {
          "id": 48,
          "code": "pm-09",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Tangible benefits dari sistem informasi adalah",
          "answer": 0,
          "explain": "Tangible benefits (manfaat berwujud) adalah manfaat sistem informasi yang dapat diukur dan diberi nilai moneter secara langsung, seperti pengurangan biaya tenaga kerja, pengurangan ruang penyimpanan, atau peningkatan produktivitas yang terukur secara finansial. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 9)",
          "optionExplain": [
            "Benar: Tangible benefits adalah manfaat yang dapat dikuantifikasi dan dihitung nilainya secara finansial, misalnya penghematan biaya operasional.",
            "Salah: Manfaat yang tidak langsung terlihat dan sulit dikuantifikasi secara langsung umumnya tergolong intangible benefits.",
            "Salah: Manfaat yang tidak dapat langsung diukur secara moneter merupakan definisi intangible benefits, bukan tangible benefits.",
            "Salah: Perhitungan tangible benefits justru sangat memerlukan data biaya dan kinerja finansial yang akurat."
          ],
          "options": [
            "Manfaat yang dapat dihitung secara finansial, seperti penghematan biaya",
            "Manfaat yang tidak langsung terlihat",
            "Manfaat yang tidak dapat diukur",
            "Manfaat yang tidak memerlukan data"
          ]
        },
        {
          "id": 49,
          "code": "pm-10",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Intangible benefits contohnya adalah",
          "answer": 1,
          "explain": "Intangible benefits (manfaat tidak berwujud) adalah manfaat sistem informasi yang tidak dapat langsung dikuantifikasi ke dalam nilai uang saat itu juga, tetapi dapat menghasilkan keuntungan jangka panjang, seperti peningkatan layanan pelanggan, pengambilan keputusan yang lebih baik, dan kepuasan karyawan. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 10)",
          "optionExplain": [
            "Salah: Penghematan listrik dapat diukur langsung dalam satuan biaya rupiah, sehingga termasuk tangible benefit.",
            "Benar: Peningkatan pelayanan pelanggan dan kualitas pengambilan keputusan merupakan contoh klasik intangible benefits.",
            "Salah: Pengurangan jumlah karyawan menghasilkan penghematan gaji yang terukur secara finansial (tangible benefit).",
            "Salah: Penghapusan biaya server dapat dihitung langsung secara moneter sehingga termasuk tangible benefit."
          ],
          "options": [
            "Penghematan listrik",
            "Peningkatan pelayanan pelanggan dan pengambilan keputusan yang lebih baik",
            "Pengurangan jumlah karyawan",
            "Penghapusan biaya server"
          ]
        },
        {
          "id": 50,
          "code": "pm-11",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Salah satu metode evaluasi nilai proyek TI jangka panjang adalah",
          "answer": 0,
          "explain": "Net Present Value (NPV) adalah metode penganggaran modal (capital budgeting) utama untuk mengevaluasi nilai moneter proyek TI jangka panjang dengan memperhitungkan nilai waktu uang (time value of money), yaitu membandingkan nilai kini dari arus kas masuk masa depan terhadap biaya investasi awal. Metode lain seperti IRR juga digunakan dalam penganggaran modal, namun NPV menjadi standar utama untuk menilai nilai bersih proyek jangka panjang. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 11)",
          "optionExplain": [
            "Benar: Net Present Value (NPV) merupakan metode penganggaran modal utama untuk mengevaluasi nilai bersih investasi proyek TI jangka panjang dengan mendiskontokan arus kas masa depan.",
            "Salah: Payback period hanya menghitung waktu balik modal dan mengabaikan nilai waktu uang serta arus kas jangka panjang setelah titik impas.",
            "Salah: Meskipun IRR juga termasuk metode penganggaran modal untuk menghitung tingkat pengembalian internal, NPV adalah metode utama yang secara langsung mengukur nilai moneter bersih proyek jangka panjang.",
            "Salah: Return on assets (ROA) adalah rasio profitabilitas akuntansi perusahaan secara keseluruhan, bukan metode penganggaran modal utama proyek TI."
          ],
          "options": [
            "Net present value (NPV)",
            "Payback period",
            "Internal rate of return (IRR)",
            "Return on assets"
          ]
        },
        {
          "id": 51,
          "code": "pm-12",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Real Options Pricing Model (ROPM) digunakan ketika",
          "answer": 3,
          "explain": "Real Options Pricing Model (ROPM) meminjam konsep opsi keuangan untuk mengevaluasi investasi TI ketika biaya awalnya tinggi dan aliran pendapatan masa depannya sangat tidak pasti. Model ini memberi fleksibilitas bagi manajer untuk berinvestasi bertahap (misalnya proyek percontohan) sebelum berkomitmen penuh. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 12)",
          "optionExplain": [
            "Salah: Jika proyek tidak memiliki risiko atau ketidakpastian, fleksibilitas opsi tidak diperlukan dan model keuangan biasa sudah memadai.",
            "Salah: Jika pendapatan dapat diprediksi dengan pasti, metode NPV standar lebih sederhana dan langsung digunakan.",
            "Salah: Proyek kecil dan sederhana umumnya tidak memerlukan kerumitan perhitungan Real Options Pricing Model.",
            "Benar: ROPM paling tepat digunakan saat proyek TI memiliki biaya awal tinggi dan aliran pendapatan masa depan yang sangat tidak pasti."
          ],
          "options": [
            "Proyek tidak memiliki risiko",
            "Pendapatan proyek dapat diprediksi dengan pasti",
            "Proyek bersifat kecil dan sederhana",
            "Pendapatan masa depan tidak pasti dan biaya awal tinggi"
          ]
        },
        {
          "id": 52,
          "code": "pm-13",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Dimensi utama risiko proyek meliputi",
          "answer": 0,
          "explain": "Menurut Laudon Bab 14, tingkat risiko proyek sistem informasi ditentukan oleh tiga dimensi utama: ukuran proyek (project size), struktur proyek (project structure), dan tingkat pengalaman tim proyek dengan teknologi yang digunakan (experience with technology). (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 13)",
          "optionExplain": [
            "Benar: Ukuran proyek, struktur proyek, dan pengalaman tim dengan teknologi merupakan tiga dimensi utama risiko proyek menurut Laudon Bab 14.",
            "Salah: Jumlah vendor, lokasi, dan bahasa pemrograman bukan tiga dimensi utama risiko proyek dalam kerangka Laudon.",
            "Salah: Jumlah karyawan, data, dan waktu tidak merangkum tiga dimensi konseptual risiko proyek secara tepat.",
            "Salah: Warna sistem adalah detail estetika antarmuka dan bukan dimensi risiko proyek."
          ],
          "options": [
            "Ukuran proyek, struktur proyek, pengalaman dengan teknologi",
            "Jumlah vendor, lokasi, dan bahasa pemrograman",
            "Jumlah karyawan, data, dan waktu",
            "Struktur organisasi, desain, dan warna sistem"
          ]
        },
        {
          "id": 53,
          "code": "pm-14",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Change management penting karena",
          "answer": 3,
          "explain": "Pembangunan sistem informasi baru bukan sekadar perubahan teknis, melainkan perubahan sosioteknis yang sering mengubah alur kerja, perilaku, struktur wewenang, dan distribusi kekuasaan dalam organisasi. Karena itu, change management sangat penting untuk mengelola resistensi dan memastikan adopsi sistem berhasil. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 14)",
          "optionExplain": [
            "Salah: Change management justru memfasilitasi penerapan inovasi agar diterima oleh anggota organisasi, bukan menghambatnya.",
            "Salah: Melalui komunikasi, pelatihan, dan keterlibatan, change management bertujuan menjaga atau meningkatkan motivasi karyawan.",
            "Salah: Manajemen perubahan sangat memengaruhi keberhasilan adopsi dan kinerja nyata sistem setelah diterapkan.",
            "Benar: Sistem baru sering mengubah perilaku kerja, peran, dan keseimbangan kekuasaan sehingga change management penting untuk mengelola dampak dan resistensi."
          ],
          "options": [
            "Menghambat penerapan inovasi",
            "Mengurangi motivasi karyawan",
            "Tidak berpengaruh terhadap kinerja sistem",
            "Sistem baru sering memicu perubahan perilaku dan kekuasaan dalam organisasi"
          ]
        },
        {
          "id": 54,
          "code": "pm-15",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Peran change agent dalam implementasi sistem adalah",
          "answer": 3,
          "explain": "Dalam proses implementasi sistem informasi, change agent (agen perubahan)—sering kali analis sistem atau pemimpin perubahan—bertindak sebagai katalis yang menjembatani tim teknis dengan pengguna serta mendorong pemahaman dan penerimaan perubahan di seluruh organisasi. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 15)",
          "optionExplain": [
            "Salah: Change agent bekerja bersama manajer proyek untuk mengelola sisi manusia dan organisasi, bukan menggantikan manajer proyek.",
            "Salah: Fokus change agent adalah memfasilitasi adaptasi organisasi terhadap sistem baru, bukan menghapus semua pekerjaan manual.",
            "Salah: Peran change agent melampaui pengawasan tim teknis karena ia harus berinteraksi aktif dengan pengguna dan manajemen.",
            "Benar: Change agent berperan sebagai katalis untuk mendorong penerimaan dan keberhasilan adopsi perubahan sistem dalam organisasi."
          ],
          "options": [
            "Mengganti peran manajer proyek",
            "Menghapus semua pekerjaan manual",
            "Mengawasi tim teknis saja",
            "Mendorong penerimaan perubahan dalam organisasi"
          ]
        },
        {
          "id": 55,
          "code": "pm-16",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Tingkat keterlibatan pengguna yang tinggi menyebabkan",
          "answer": 2,
          "explain": "Keterlibatan pengguna (user involvement) sejak tahap awal perancangan hingga implementasi memberi kesempatan bagi pengguna membentuk sistem sesuai kebutuhan nyata mereka. Hasilnya, sistem lebih akurat memenuhi kebutuhan bisnis, menumbuhkan rasa memiliki, dan lebih mudah diterima. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 16)",
          "optionExplain": [
            "Salah: Keterlibatan pengguna justru mengurangi risiko revisi berulang di akhir karena kebutuhan teridentifikasi sejak awal.",
            "Salah: Partisipasi aktif pengguna memperkecil kesenjangan komunikasi antara pengguna dan perancang sistem.",
            "Benar: Keterlibatan pengguna yang tinggi menghasilkan sistem yang lebih sesuai kebutuhan kerja dan menurunkan resistensi sehingga lebih mudah diterima.",
            "Salah: Keterlibatan pengguna justru menurunkan resistensi karena mereka merasa dilibatkan dan memiliki kendali atas perubahan."
          ],
          "options": [
            "Sistem menjadi lebih lambat",
            "Komunikasi menjadi tidak efisien",
            "Sistem lebih sesuai dengan kebutuhan dan lebih mudah diterima",
            "Resistensi terhadap sistem meningkat"
          ]
        },
        {
          "id": 56,
          "code": "pm-17",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Salah satu alat formal untuk mengontrol proyek adalah",
          "answer": 2,
          "explain": "Dalam manajemen proyek sistem informasi (Laudon Bab 14), Gantt chart dan PERT chart merupakan alat perencanaan dan pengendalian formal (formal planning and control tools) yang digunakan untuk menjadwalkan tugas, memantau kemajuan, dan mengontrol ketergantungan antar-aktivitas. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 17)",
          "optionExplain": [
            "Salah: PowerPoint adalah perangkat lunak presentasi, bukan alat pengendalian proyek formal.",
            "Salah: Spreadsheet biasa bukan alat formal khusus untuk memetakan jalur kritis dan ketergantungan jadwal proyek.",
            "Benar: Gantt chart dan PERT chart adalah alat perencanaan dan pengendalian proyek formal yang standar digunakan dalam manajemen proyek TI.",
            "Salah: Notepad hanyalah editor teks sederhana yang tidak memiliki fitur penjadwalan atau pengendalian proyek."
          ],
          "options": [
            "PowerPoint",
            "Spreadsheet biasa",
            "Gantt chart dan PERT chart",
            "Notepad"
          ]
        },
        {
          "id": 57,
          "code": "pm-18",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Fungsi utama PERT chart adalah",
          "answer": 3,
          "explain": "PERT (Program Evaluation and Review Technique) chart menggambarkan tugas-tugas proyek beserta hubungan ketergantungan dan urutan pengerjaannya dalam bentuk diagram jaringan, sehingga manajer dapat mengidentifikasi jalur kritis (critical path) dan aktivitas yang tidak boleh tertunda. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 18)",
          "optionExplain": [
            "Salah: Pengukuran kecepatan jaringan adalah tugas alat pemantauan infrastruktur jaringan, bukan PERT chart.",
            "Salah: Penghitungan anggaran dilakukan dengan alat penganggaran proyek atau spreadsheet keuangan, bukan fungsi utama PERT chart.",
            "Salah: Laporan keuangan disusun melalui sistem akuntansi, bukan PERT chart.",
            "Benar: PERT chart secara grafis menggambarkan urutan dan hubungan ketergantungan antar-tugas proyek untuk membantu penjadwalan dan identifikasi jalur kritis."
          ],
          "options": [
            "Mengukur kecepatan jaringan",
            "Menghitung anggaran",
            "Membuat laporan keuangan",
            "Menggambarkan hubungan dan urutan antar-tugas proyek"
          ]
        },
        {
          "id": 58,
          "code": "pm-19",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Counterimplementation berarti",
          "answer": 2,
          "explain": "Menurut Keen dalam Laudon Bab 14, counterimplementation adalah strategi yang disengaja oleh anggota organisasi untuk menggagalkan, menolak, atau menghambat implementasi sistem informasi baru yang dianggap mengancam kepentingan atau rutinitas mereka. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 19)",
          "optionExplain": [
            "Salah: Strategi mempercepat adopsi sistem merupakan bagian dari change management, kebalikan dari counterimplementation.",
            "Salah: Counterimplementation adalah fenomena perilaku dan politik organisasi, bukan teknik otomatisasi proyek.",
            "Benar: Counterimplementation adalah upaya sadar untuk menolak, menghambat, atau menggagalkan implementasi sistem informasi baru.",
            "Salah: Rencana cadangan saat sistem gagal disebut contingency plan atau disaster recovery plan, bukan counterimplementation."
          ],
          "options": [
            "Strategi untuk mempercepat adopsi sistem",
            "Teknik otomatisasi proyek",
            "Upaya sadar menolak atau menghambat implementasi sistem baru",
            "Rencana cadangan saat sistem gagal"
          ]
        },
        {
          "id": 59,
          "code": "pm-20",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Cara mengatasi resistensi pengguna terhadap sistem baru antara lain",
          "answer": 3,
          "explain": "Untuk mengatasi resistensi pengguna dan counterimplementation, Laudon Bab 14 menyarankan strategi seperti partisipasi dan keterlibatan pengguna sejak awal, pendidikan dan pelatihan yang memadai, dukungan manajemen, pemberian insentif, serta perbaikan antarmuka pengguna. (Sumber: Latihan Soal K14 - Manajemen Proyek & Sistem Global (Study with Edu) No. 20)",
          "optionExplain": [
            "Salah: Mengurangi pelatihan justru memperbesar kebingungan dan memperkuat penolakan pengguna terhadap sistem baru.",
            "Salah: Menghapus hak akses secara sepihak menimbulkan konflik dan tidak menyelesaikan akar resistensi.",
            "Salah: Menghindari komunikasi memperlebar kesenjangan pemahaman antara tim proyek dan pengguna.",
            "Benar: Memberikan pelatihan, insentif yang tepat, serta melibatkan pengguna sejak awal secara efektif mengurangi resistensi dan meningkatkan adopsi sistem."
          ],
          "options": [
            "Mengurangi pelatihan",
            "Menghapus hak akses pengguna",
            "Menghindari komunikasi",
            "Memberi pelatihan, insentif, dan melibatkan pengguna sejak awal"
          ]
        },
        {
          "id": 60,
          "code": "pm-21",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Sebuah proyek sistem informasi yang melampaui jadwal dan anggarannya serta gagal untuk berkinerja sebagaimana yang telah dispesifikasikan adalah merupakan contoh dari yang manakah dari berikut ini?",
          "answer": 3,
          "explain": "Dalam Laudon Bab 14, proyek sistem informasi yang melampaui anggaran dan jadwal yang ditetapkan serta gagal berkinerja sesuai spesifikasi disebut runaway project. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Sociotechnical design adalah pendekatan perancangan sistem yang menyeimbangkan tujuan teknis dan kebutuhan sosial organisasi.",
            "Salah: Change management adalah upaya terencana mengelola dampak organisasional dari penerapan sistem baru.",
            "Salah: Counterimplementation adalah tindakan sadar untuk menghambat atau menggagalkan implementasi sistem baru.",
            "Benar: Runaway project merujuk pada proyek sistem yang melewati jadwal dan anggaran serta gagal memenuhi kinerja yang dispesifikasikan.",
            "Salah: Real option adalah konsep evaluasi investasi bertahap pada proyek dengan ketidakpastian tinggi."
          ],
          "options": [
            "sociotechnical design",
            "change management",
            "counterimplementation",
            "runaway project",
            "real option"
          ]
        },
        {
          "id": 61,
          "code": "pm-22",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Semua dari berikut ini adalah merupakan variabel-variabel utama dari manajemen proyek, KECUALI:",
          "answer": 4,
          "explain": "Lima variabel utama manajemen proyek menurut Laudon Bab 14 adalah scope (ruang lingkup), time (waktu), cost (biaya), quality (kualitas), dan risk (risiko). Ergonomics (ergonomi) adalah studi interaksi manusia dengan mesin di lingkungan kerja, bukan salah satu dari lima variabel utama manajemen proyek. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Cost (biaya) termasuk dalam lima variabel utama manajemen proyek.",
            "Salah: Quality (kualitas) termasuk dalam lima variabel utama manajemen proyek.",
            "Salah: Scope (ruang lingkup) termasuk dalam lima variabel utama manajemen proyek.",
            "Salah: Risk (risiko) termasuk dalam lima variabel utama manajemen proyek.",
            "Benar: Ergonomics adalah pengecualian karena bukan termasuk lima variabel utama manajemen proyek (scope, time, cost, quality, risk)."
          ],
          "options": [
            "Cost.",
            "Quality.",
            "Scope.",
            "Risk.",
            "Ergonomics."
          ]
        },
        {
          "id": 62,
          "code": "pm-23",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Kelompok yang meninjau dan menyetujui rencana-rencana untuk sistem pada semua divisi di dalam sebuah perusahaan besar adalah:",
          "answer": 3,
          "explain": "Dalam struktur manajemen proyek sistem informasi (Laudon Bab 14), information systems steering committee adalah kelompok manajemen senior lintas fungsi yang bertanggung jawab meninjau dan menyetujui rencana sistem di seluruh divisi serta mengoordinasikan integrasi sistem. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Corporate strategic planning group bertugas menyusun rencana strategis perusahaan secara umum, bukan meninjau rencana sistem lintas divisi secara operasional.",
            "Salah: Project management group mengawasi tim-tim proyek secara langsung, berada satu tingkat di bawah steering committee.",
            "Salah: End-user group mewakili pengguna akhir untuk memberikan masukan kebutuhan, bukan menyetujui rencana sistem seluruh divisi.",
            "Benar: Information systems steering committee adalah kelompok senior yang meninjau dan menyetujui rencana sistem pada semua divisi perusahaan besar.",
            "Salah: Project team bertanggung jawab melaksanakan pekerjaan teknis pada satu proyek sistem tertentu."
          ],
          "options": [
            "corporate strategic planning group.",
            "project management group.",
            "end-user group.",
            "information systems steering committee.",
            "project team."
          ]
        },
        {
          "id": 63,
          "code": "pm-24",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Dalam model penilaian (scoring model) pada slide, kriteria \"Inventory check\" diberikan bobot 4 dan Sistem B mendapatkan 81 persen. Skor tertimbang untuk Sistem B pada kriteria tersebut adalah:",
          "answer": 2,
          "explain": "Pada scoring model dalam Laudon Bab 14, skor tertimbang dihitung dengan mengalikan bobot kriteria dengan persentase skor yang diperoleh sistem. Untuk kriteria Inventory check dengan bobot 4 dan skor Sistem B sebesar 81 persen, perhitungannya adalah 4 x 81 = 324. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: 3300 bukan hasil perkalian bobot 4 dengan skor 81.",
            "Salah: 81 adalah skor persentase mentah Sistem B sebelum dikalikan dengan bobot kriteria.",
            "Benar: Skor tertimbang diperoleh dari bobot dikali skor persentase, yaitu 4 x 81 = 324.",
            "Salah: 288 merupakan hasil dari 4 x 72, bukan 4 x 81.",
            "Salah: 85 merupakan hasil penjumlahan 4 + 81, padahal scoring model menggunakan perkalian."
          ],
          "options": [
            "3300",
            "81",
            "324",
            "288",
            "85"
          ]
        },
        {
          "id": 64,
          "code": "pm-25",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Menurut analisis portofolio, proyek-proyek sistem yang memiliki manfaat rendah dan risiko tinggi sebaiknya:",
          "answer": 3,
          "explain": "Dalam matriks portfolio analysis Laudon Bab 14, proyek dengan potensi manfaat tinggi dan risiko rendah sebaiknya segera diidentifikasi dan dikembangkan; manfaat tinggi dan risiko tinggi diperiksa dengan hati-hati; manfaat rendah dan risiko rendah diperlakukan sebagai proyek rutin; sedangkan manfaat rendah dan risiko tinggi sebaiknya dihindari. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Dikembangkan dengan segera berlaku untuk proyek yang memiliki manfaat tinggi dan risiko rendah.",
            "Salah: Diperlakukan sebagai proyek rutin berlaku untuk proyek dengan manfaat rendah dan risiko rendah.",
            "Salah: Alih daya ke luar negeri bukan rekomendasi kuadran analisis portofolio untuk proyek berisiko tinggi dan bermanfaat rendah.",
            "Benar: Menurut analisis portofolio, proyek dengan manfaat rendah dan risiko tinggi tidak sepadan dengan risikonya sehingga sebaiknya dihindari.",
            "Salah: Diperiksa dengan hati-hati berlaku untuk proyek dengan manfaat tinggi dan risiko tinggi."
          ],
          "options": [
            "dikembangkan dengan segera.",
            "diperlakukan sebagai proyek rutin.",
            "dialihdayakan ke luar negeri.",
            "dihindari.",
            "diperiksa dengan hati-hati."
          ]
        },
        {
          "id": 65,
          "code": "pm-26",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Semua dari berikut ini adalah merupakan manfaat-manfaat yang tidak berwujud (intangible) dari sistem informasi, KECUALI:",
          "answer": 3,
          "explain": "Manfaat tidak berwujud (intangible benefits) meliputi peningkatan pengambilan keputusan, pembelajaran organisasi, layanan pelanggan yang lebih baik, dan kepuasan karyawan. Sebaliknya, penghematan ruang dan tenaga kerja klerikal dapat diukur langsung secara finansial sehingga termasuk manfaat berwujud (tangible benefits). (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Pengambilan keputusan yang ditingkatkan termasuk manfaat tidak berwujud (intangible benefit).",
            "Salah: Pembelajaran organisasi yang lebih baik termasuk manfaat tidak berwujud (intangible benefit).",
            "Salah: Layanan pelanggan yang lebih efisien termasuk manfaat tidak berwujud (intangible benefit).",
            "Benar: Penghematan ruang dan tenaga kerja klerikal adalah pengecualian karena dapat langsung dikuantifikasi secara moneter sehingga tergolong tangible benefit.",
            "Salah: Peningkatan kepuasan karyawan termasuk manfaat tidak berwujud (intangible benefit)."
          ],
          "options": [
            "pengambilan keputusan yang ditingkatkan.",
            "pembelajaran organisasi yang lebih baik.",
            "layanan pelanggan yang lebih efisien.",
            "penghematan ruang dan tenaga kerja klerikal.",
            "peningkatan kepuasan karyawan."
          ]
        },
        {
          "id": 66,
          "code": "pm-27",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Sebuah perusahaan berencana menginvestasikan pada proyek TI yang biaya di mukanya tinggi dan aliran pendapatannya di masa depan adalah tidak pasti, dan para manajer ingin \"menguji air\" dengan proyek percontohan kecil terlebih dahulu. Model yang manakah dari berikut ini paling sesuai digunakan?",
          "answer": 2,
          "explain": "Real Options Pricing Model (ROPM) dirancang untuk situasi investasi TI dengan biaya awal tinggi dan ketidakpastian pendapatan masa depan, di mana manajer dapat memulai dengan proyek percontohan kecil (menguji air) untuk memperoleh hak atau opsi memperluas, menunda, atau menghentikan proyek berdasarkan informasi baru. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Scoring model digunakan untuk memberi bobot pada kriteria kualitatif dan kuantitatif guna memilih alternatif, bukan menilai opsi investasi bertahap.",
            "Salah: Net present value mengasumsikan estimasi arus kas yang relatif pasti dan tidak menangkap nilai fleksibilitas manajerial untuk berinvestasi bertahap.",
            "Benar: Real options pricing model paling sesuai untuk mengevaluasi proyek berbiaya awal tinggi dengan pendapatan tidak pasti melalui pendekatan percontohan bertahap.",
            "Salah: Payback method hanya mengukur lamanya waktu balik modal dan mengabaikan ketidakpastian serta nilai opsi strategis.",
            "Salah: Internal rate of return memerlukan proyeksi arus kas yang jelas dan tidak memodelkan nilai fleksibilitas proyek percontohan."
          ],
          "options": [
            "Scoring model",
            "Net present value",
            "Real options pricing model",
            "Payback method",
            "Internal rate of return"
          ]
        },
        {
          "id": 67,
          "code": "pm-28",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Model-model anggaran modal (capital budgeting) mengandalkan pada pengukuran dari yang manakah dari berikut ini?",
          "answer": 4,
          "explain": "Model-model penganggaran modal (capital budgeting models) dalam Laudon Bab 14 mengevaluasi nilai finansial jangka panjang suatu proyek sistem dengan mengukur arus kas keluar (biaya investasi dan operasi) serta arus kas masuk (penghematan dan tambahan pendapatan) yang dihasilkan bagi perusahaan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Tingkat keterlibatan pengguna akhir adalah faktor manajemen perubahan dan implementasi, bukan input model anggaran modal.",
            "Salah: Risiko dan manfaat portofolio proyek dievaluasi menggunakan portfolio analysis, bukan capital budgeting.",
            "Salah: Ukuran dan struktur proyek merupakan dimensi penilaian risiko proyek, bukan dasar perhitungan capital budgeting.",
            "Salah: Jumlah fitur dan bobot kriteria sistem digunakan dalam scoring model.",
            "Benar: Model anggaran modal (seperti NPV, IRR, ROI, dan Payback) mengandalkan pengukuran arus kas keluar dan arus kas masuk perusahaan."
          ],
          "options": [
            "tingkat keterlibatan pengguna akhir",
            "risiko dan manfaat dari portofolio proyek",
            "ukuran dan struktur proyek",
            "jumlah fitur dan bobot kriteria sistem",
            "arus kas keluar dan arus kas masuk perusahaan"
          ]
        },
        {
          "id": 68,
          "code": "pm-29",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Proyek yang manakah dari berikut ini yang PALING KECIL kemungkinannya untuk mengandung tingkat risiko yang tinggi?",
          "answer": 0,
          "explain": "Berdasarkan tiga dimensi risiko proyek (ukuran, struktur, pengalaman teknologi), proyek memiliki tingkat risiko paling rendah apabila kebutuhannya terstruktur dan terdefinisi jelas serta dikerjakan oleh tim yang sudah berpengalaman dengan teknologi yang dipakai. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Benar: Kebutuhan yang terstruktur dan jelas dipadukan dengan tim yang berpengalaman terhadap teknologi menghasilkan tingkat risiko proyek paling rendah.",
            "Salah: Teknologi yang baru bagi tim proyek meningkatkan risiko teknis dan keterlambatan.",
            "Salah: Kebutuhan yang terus berubah menunjukkan struktur proyek rendah sehingga risikonya tinggi.",
            "Salah: Penggabungan sistem pasca-merger melibatkan kompleksitas integrasi dan perubahan organisasi yang sangat berisiko tinggi.",
            "Salah: Proyek berukuran besar yang memengaruhi banyak unit organisasi memiliki risiko kegagalan dan koordinasi yang tinggi."
          ],
          "options": [
            "Proyek dengan kebutuhan yang terstruktur dan terdefinisi, oleh tim yang berpengalaman dengan teknologinya.",
            "Proyek dengan teknologi yang baru bagi tim proyek.",
            "Proyek yang kebutuhannya terus-menerus berubah selama pengembangan.",
            "Proyek penggabungan sistem dari dua perusahaan setelah merger.",
            "Proyek besar yang memengaruhi banyak unit organisasi."
          ]
        },
        {
          "id": 69,
          "code": "pm-30",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Tingkat kegagalan di antara proyek-proyek business process redesign (BPR) dapat mencapai hingga:",
          "answer": 2,
          "explain": "Laudon Bab 14 menyebutkan bahwa proyek business process redesign (BPR) membawa perubahan organisasional yang sangat mendalam dan sering memicu resistensi kuat, sehingga tingkat kegagalannya dalam memberikan manfaat yang dijanjikan dapat mencapai hingga 70 persen. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: 50 persen lebih rendah daripada angka tingkat kegagalan proyek BPR yang dikutip dalam Laudon Bab 14.",
            "Salah: 90 persen melebihi angka yang dilaporkan dalam buku teks Laudon Bab 14.",
            "Benar: Menurut Laudon Bab 14, tingkat kegagalan proyek business process redesign (BPR) dapat mencapai hingga 70 persen.",
            "Salah: 40 persen terlalu rendah dibandingkan temuan tingkat kegagalan BPR dalam Laudon Bab 14.",
            "Salah: 30 persen adalah perkiraan yang terlalu rendah untuk tingkat kegagalan proyek BPR."
          ],
          "options": [
            "50 persen",
            "90 persen",
            "70 persen",
            "40 persen",
            "30 persen"
          ]
        },
        {
          "id": 70,
          "code": "pm-31",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Para karyawan di sebuah perusahaan dengan sengaja meningkatkan tingkat kesalahan input dan mengganggu operasi dari sistem baru karena mereka percaya bahwa perubahan tersebut adalah merugikan bagi kepentingan mereka sendiri. Hal ini adalah merupakan contoh dari:",
          "answer": 1,
          "explain": "Tindakan karyawan yang secara sadar meningkatkan tingkat kesalahan input atau mengganggu jalannya sistem baru karena merasa kepentingannya terancam adalah contoh nyata counterimplementation (sabotase atau penghambatan implementasi secara sengaja). (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Organizational impact analysis adalah kajian untuk memprediksi dampak sistem baru terhadap struktur, sikap, dan pengambilan keputusan organisasi.",
            "Benar: Counterimplementation adalah upaya sadar karyawan untuk menghambat atau menggagalkan implementasi sistem baru, termasuk dengan sengaja menaikkan kesalahan input.",
            "Salah: Change agent adalah pihak yang justru mendorong keberhasilan adopsi perubahan, bukan yang menyabotase sistem.",
            "Salah: User-designer communication gap adalah perbedaan latar belakang dan bahasa antara pengguna dan perancang sistem, bukan sabotase yang disengaja.",
            "Salah: Sociotechnical design adalah metode perancangan yang menyelaraskan aspek teknis dan sosial sistem."
          ],
          "options": [
            "organizational impact analysis.",
            "counterimplementation.",
            "change agent.",
            "user–designer communication gap.",
            "sociotechnical design."
          ]
        },
        {
          "id": 71,
          "code": "pm-32",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Alat yang memberikan representasi visual dari waktu dan durasi tugas-tugas serta kebutuhan sumber daya manusia dari tugas-tugas tersebut adalah:",
          "answer": 2,
          "explain": "Menurut Laudon Bab 14, Gantt chart menampilkan daftar aktivitas proyek beserta representasi visual (batang horizontal) mengenai waktu mulai, durasi setiap tugas, serta kebutuhan sumber daya manusia untuk masing-masing tugas tersebut. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Portfolio analysis memetakan risiko dan manfaat berbagai proyek sistem, bukan jadwal dan durasi tugas.",
            "Salah: Scoring model memberi bobot kriteria untuk memilih alternatif sistem, bukan memvisualisasikan jadwal tugas.",
            "Benar: Gantt chart memberikan representasi visual tentang waktu, durasi setiap tugas, serta kebutuhan sumber daya manusia dalam proyek.",
            "Salah: Information systems plan adalah dokumen peta jalan strategis sistem informasi perusahaan, bukan grafik penjadwalan tugas.",
            "Salah: PERT chart berfokus pada diagram jaringan urutan dan ketergantungan antar-tugas untuk menentukan jalur kritis, bukan grafik batang durasi dan kebutuhan SDM per tugas."
          ],
          "options": [
            "portfolio analysis.",
            "scoring model.",
            "Gantt chart.",
            "information systems plan.",
            "PERT chart."
          ]
        },
        {
          "id": 72,
          "code": "pm-33",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Menghubungkan pekerjaan dari tim implementasi kepada para pengguna di semua tingkatan organisasi adalah merupakan fungsi dari:",
          "answer": 4,
          "explain": "Dalam manajemen risiko proyek Laudon Bab 14, external integration tools berfungsi menghubungkan pekerjaan tim implementasi dengan para pengguna di semua tingkatan organisasi (misalnya melalui perwakilan pengguna dalam tim proyek atau komite pengarah) untuk mengurangi resistensi dan memastikan kesesuaian kebutuhan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Project portfolio management software digunakan untuk mengelola dan menyelaraskan kumpulan proyek TI perusahaan, bukan alat integrasi tim dengan pengguna.",
            "Salah: Information systems steering committee adalah badan manajemen senior yang menyetujui rencana sistem lintas divisi.",
            "Salah: Internal integration tools berfungsi memperkuat koordinasi dan kohesi di dalam tim teknis proyek itu sendiri, bukan menghubungkan tim dengan pengguna.",
            "Salah: Formal planning and control tools (seperti Gantt dan PERT) digunakan untuk menyusun jadwal, anggaran, dan memantau progres proyek.",
            "Benar: External integration tools secara khusus berfungsi menghubungkan pekerjaan tim implementasi kepada para pengguna di seluruh tingkatan organisasi."
          ],
          "options": [
            "project portfolio management software.",
            "information systems steering committee.",
            "internal integration tools.",
            "formal planning and control tools.",
            "external integration tools."
          ]
        },
        {
          "id": 73,
          "code": "pm-34",
          "type": "pg",
          "bab": "14A",
          "points": 1,
          "q": "Pendekatan yang menangani isu-isu manusia dan organisasi dengan menyiapkan set solusi desain teknis dan sosial yang terpisah, kemudian memilih desain akhir yang paling memenuhi kedua tujuan tersebut, disebut:",
          "answer": 4,
          "explain": "Sociotechnical design (desain sosioteknis) menangani isu manusia dan organisasi dengan menyusun dua perangkat solusi desain secara terpisah—satu untuk tujuan teknis dan satu untuk tujuan sosial—lalu membandingkan dan memilih desain akhir yang paling optimal memenuhi kedua tujuan tersebut secara bersamaan. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": [
            "Salah: Business process redesign berfokus pada perancangan ulang alur proses bisnis secara radikal untuk meningkatkan kinerja.",
            "Salah: Ergonomics berfokus pada desain fisik interaksi manusia dengan mesin dan lingkungan kerja.",
            "Salah: Organizational impact analysis hanya menganalisis bagaimana sistem akan memengaruhi struktur dan operasi organisasi, bukan menyusun dua set solusi desain teknis dan sosial.",
            "Salah: Change management adalah kerangka umum pengelolaan perubahan organisasi, bukan metode spesifik penyusunan pasangan solusi desain teknis dan sosial.",
            "Benar: Sociotechnical design menyiapkan set solusi desain teknis dan sosial secara terpisah lalu memilih rancangan akhir yang paling menyeimbangkan keduanya."
          ],
          "options": [
            "business process redesign.",
            "ergonomics.",
            "organizational impact analysis.",
            "change management.",
            "sociotechnical design."
          ]
        },
        {
          "id": 74,
          "code": "pm-36",
          "type": "bs",
          "bab": "14A",
          "points": 1,
          "q": "Model-model keuangan (capital budgeting) telah memperhitungkan dimensi sosial dan organisasi yang dapat memengaruhi biaya dan manfaat dari sistem.",
          "answer": false,
          "explain": "Pernyataan tersebut salah. Menurut Laudon Bab 14, salah satu keterbatasan utama model keuangan atau penganggaran modal (capital budgeting) adalah ketidakmampuannya memperhitungkan dimensi sosial dan organisasional—serta manfaat dan biaya tidak berwujud—yang turut memengaruhi biaya dan manfaat nyata dari suatu sistem informasi. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": {
            "true": "Salah: Model keuangan tradisional (capital budgeting) hanya berfokus pada arus kas yang dapat dikuantifikasi secara moneter dan tidak mencakup dimensi sosial maupun organisasional.",
            "false": "Benar: Laudon Bab 14 menegaskan bahwa model-model keuangan tidak memperhitungkan dimensi sosial dan organisasi yang dapat memengaruhi biaya serta manfaat sistem."
          }
        },
        {
          "id": 75,
          "code": "pm-37",
          "type": "bs",
          "bab": "14A",
          "points": 1,
          "q": "Ergonomi dalam konteks Bab 14 adalah interaksi antara manusia dan mesin di lingkungan kerja.",
          "answer": true,
          "explain": "Pernyataan tersebut benar. Dalam konteks Laudon Bab 14, ergonomi (ergonomics) didefinisikan sebagai interaksi antara manusia dan mesin di lingkungan kerja, termasuk perancangan pekerjaan, masalah kesehatan, serta antarmuka pengguna akhir sistem informasi. (Sumber: Soal Buatan Sendiri - gaya test bank Laudon Bab 14 (diterjemahkan))",
          "optionExplain": {
            "true": "Benar: Ergonomi dalam Laudon Bab 14 merujuk pada interaksi antara manusia dan mesin di lingkungan kerja, termasuk desain tugas dan antarmuka pengguna.",
            "false": "Salah: Definisi tersebut tepat sesuai buku teks Laudon Bab 14 mengenai ergonomi dalam perancangan sistem yang ramah pengguna."
          }
        }
      ]
    }
  ],
  "drills": [
    {
      "id": "Esai 1 (Ch. 9)",
      "level": "Mudah",
      "prompt": "Jelaskan apa yang dimaksud dengan Bullwhip Effect dalam Supply Chain Management, mengapa hal itu merugikan perusahaan, dan bagaimana sistem SCM berbasis Internet (Pull-based) mengatasinya.",
      "answer": "1) Definisi: Bullwhip effect adalah distorsi informasi permintaan produk yang semakin membesar saat berpindah dari pelanggan -> pengecer -> distributor -> produsen -> pemasok.\n2) Dampak: Menyebabkan penumpukan inventori berlebih (safety stock membengkak), biaya gudang tinggi, atau justru kehabisan stok — inefisiensi bisa membuang hingga 25% biaya operasional.\n3) Solusi SCM: Berbagi informasi permintaan aktual secara real-time di seluruh rantai pasok (model Pull-based / demand-driven) sehingga pesanan pelanggan langsung memicu penyesuaian serentak (concurrent) oleh pemasok.",
      "rubric": "Definisi distorsi permintaan (35), dampak biaya/stok (30), solusi Pull-based/real-time SCM (35)."
    },
    {
      "id": "Esai 2 (Ch. 9)",
      "level": "Mudah",
      "prompt": "Bedakan Operational CRM dan Analytical CRM beserta contoh aplikasinya, serta jelaskan hubungan keduanya dengan CLTV dan Churn Rate.",
      "answer": "1) Operational CRM: Aplikasi customer-facing yang berinteraksi langsung dengan pelanggan — contoh: Sales Force Automation (SFA), call center/customer service, marketing automation.\n2) Analytical CRM: Berbasis data warehouse yang diisi data dari Operational CRM & touch points, menggunakan OLAP dan data mining untuk menganalisis perilaku pelanggan.\n3) Hubungan metrik: Analytical CRM menghitung CLTV (Customer Lifetime Value) untuk mengetahui nilai jangka panjang tiap pelanggan dan mendeteksi potensi Churn Rate (persentase pelanggan yang berhenti membeli) agar bisa dipertahankan.",
      "rubric": "Perbedaan Operational vs Analytical (40), contoh modul (30), kaitan CLTV & Churn Rate (30)."
    },
    {
      "id": "Esai 3 (Ch. 10)",
      "level": "Sedang",
      "prompt": "Jelaskan mengapa Digital Markets mampu menekan biaya bagi bisnis dan konsumen (sebutkan minimal 4 konsep: information asymmetry, menu costs, dynamic pricing, disintermediation), dan bedakan ekonomi Digital Goods dari barang fisik.",
      "answer": "1) Digital Markets: (a) Mengurangi information asymmetry karena harga/spesifikasi transparan; (b) Menurunkan menu costs (biaya ubah harga) dan search/transaction costs; (c) Memungkinkan dynamic pricing (harga berubah real-time sesuai permintaan); (d) Memicu disintermediation (menghilangkan distributor/ritel perantara sehingga harga konsumen lebih rendah).\n2) Digital Goods: Biaya memproduksi unit pertama adalah hampir seluruh biaya produk, biaya distribusi/salinan unit berikutnya mendekati nol lewat Internet, sedangkan biaya pemasaran tetap dan harga sangat bervariasi.",
      "rubric": "4 konsep Digital Markets tepat (60), struktur biaya Digital Goods tepat (40)."
    },
    {
      "id": "Esai 4 (Ch. 10)",
      "level": "Sedang",
      "prompt": "Bandingkan 3 mekanisme utama B2B E-Commerce: EDI, Private Industrial Networks, dan Exchanges. Kapan perusahaan sebaiknya menggunakan masing-masing?",
      "answer": "1) EDI (Electronic Data Interchange): Pertukaran komputer-ke-komputer untuk dokumen transaksi standar (PO, invoice) berdasarkan standar industri — cocok untuk transaksi rutin terstruktur dengan mitra tetap.\n2) Private Industrial Networks (Private Exchanges): Portal web aman milik 1 perusahaan besar yang menghubungkan pemasok & mitra strategis — cocok untuk kolaborasi rantai pasok luas (melebihi batas EDI).\n3) Exchanges: Net marketplace milik pihak ketiga independen — cocok untuk spot purchasing (pembelian cepat/mendadak atau mencari harga pasar terbaik dari banyak pemasok).",
      "rubric": "Definisi tepat ketiganya (60), konteks penggunaan/kapan dipakai (40)."
    },
    {
      "id": "Esai 5 (Ch. 11)",
      "level": "Sedang",
      "prompt": "Jelaskan perbedaan cara kerja dan kegunaan bisnis dari Expert Systems, Neural Networks, dan Genetic Algorithms!",
      "answer": "1) Expert Systems: Menangkap tacit knowledge dalam domain sempit & terstruktur berupa aturan IF-THEN (Knowledge Base) + Inference Engine (Forward/Backward chaining). Kegunaan: diagnosis kerusakan mesin, persetujuan kredit.\n2) Neural Networks: Meniru jaringan saraf untuk menemukan pola kompleks di data masif melalui training berulang dengan contoh. Kegunaan: deteksi fraud, klasifikasi medis (CT scan), prediksi keuangan.\n3) Genetic Algorithms: Menggunakan prinsip evolusi (inheritance, mutation, selection) untuk menguji ribuan kandidat solusi cepat. Kegunaan: optimasi ratusan/ribuan variabel seperti penjadwalan, minimasi biaya, desain mesin jet.",
      "rubric": "Cara kerja masing-masing (50), kegunaan/contoh bisnis yang tepat (50)."
    },
    {
      "id": "Esai 6 (Ch. 12)",
      "level": "Mudah",
      "prompt": "Jelaskan 3 tipe keputusan (Structured, Semistructured, Unstructured), hubungkan dengan level manajemen dan sistem pendukungnya (TPS/MIS, DSS, ESS), lalu sebutkan 4 dimensi Balanced Scorecard pada ESS.",
      "answer": "1) Structured: Rutin, berulang, prosedur pasti -> Operational managers (TPS/MIS).\n2) Semistructured: Sebagian prosedur baku, sebagian butuh penilaian -> Middle managers (DSS: what-if, sensitivity, OLAP/pivot table).\n3) Unstructured: Baru, tidak rutin, butuh judgment & insight -> Senior managers (ESS & GDSS).\n4) 4 Dimensi Balanced Scorecard: Financial, Business Process, Customer, dan Learning and Growth (masing-masing diukur lewat KPI).",
      "rubric": "3 tipe + level + sistem (60), 4 dimensi Balanced Scorecard (40)."
    },
    {
      "id": "Esai 7 (Ch. 13)",
      "level": "Sedang",
      "prompt": "Urutkan 4 tingkat perubahan organisasi berbasis TI dari risiko & imbalan terendah ke tertinggi, lalu bandingkan 4 strategi konversi sistem (Parallel, Direct Cutover, Pilot Study, Phased Approach).",
      "answer": "1) 4 Tingkat Perubahan (Risiko & Reward rendah -> tinggi): Automation (otomatisasi tugas manual) -> Rationalization of procedures (rampingkan SOP, TQM/Six Sigma) -> Business Process Redesign / BPR (rancang ulang alur kerja) -> Paradigm Shifts (ubah model bisnis total).\n2) 4 Strategi Konversi:\n- Parallel: Sistem lama & baru jalan bareng (paling aman, tapi paling mahal).\n- Direct Cutover: Langsung ganti total pada tanggal tertentu (paling cepat/murah, tapi risiko tertinggi).\n- Pilot Study: Uji coba di 1 unit/cabang terbatas dulu.\n- Phased Approach: Diterapkan bertahap per modul atau per unit organisasi.",
      "rubric": "Urutan 4 tingkat perubahan (40), definisi + kelebihan/risiko 4 strategi konversi (60)."
    },
    {
      "id": "Esai 8 (Ch. 14)",
      "level": "Sulit",
      "prompt": "Mengapa 30–40% proyek TI menjadi runaway projects? Jelaskan 3 dimensi risiko proyek, apa itu Counterimplementation, dan bagaimana Internal vs External Integration Tools mengatasinya.",
      "answer": "1) Penyebab runaway: Scope creep, estimasi waktu/biaya meleset, kesalahan analisis kebutuhan, dan lemahnya change management.\n2) 3 Dimensi Risiko: (a) Project size (biaya, durasi, jumlah unit); (b) Project structure (kebutuhan tak jelas = risiko tinggi); (c) Experience with technology (teknologi baru/asing = risiko tinggi).\n3) Counterimplementation: Strategi disengaja oleh user untuk menggagalkan sistem (sabotase, error, turnover) karena merasa dirugikan.\n4) Solusi: Internal integration tools (atasi kompleksitas teknis: pemimpin berpengalaman, rapat rutin, pakar luar) & External integration tools (atasi resistensi user: libatkan user, pelatihan, insentif, perbaiki UI).",
      "rubric": "3 dimensi risiko (35), Counterimplementation (25), Internal vs External Integration Tools (40)."
    },
    {
      "id": "Esai 9 (Ch. 14 / Valacich)",
      "level": "Sedang",
      "prompt": "Jelaskan perbedaan fungsi Gantt Chart dan PERT/Network Diagram dalam perencanaan proyek SI, serta jelaskan arti Critical Path dan Slack Time!",
      "answer": "1) Gantt Chart: Grafik batang horizontal yang menunjukkan waktu mulai, durasi, dan jadwal tiap tugas (serta alokasi SDM), mudah dibaca untuk memantau progres terhadap jadwal.\n2) PERT / Network Diagram: Diagram jaringan yang menggambarkan urutan dan ketergantungan (dependencies) antar tugas, dengan estimasi waktu optimistic, pessimistic, dan realistic.\n3) Critical Path: Rangkaian tugas terpanjang yang menentukan waktu terpendek proyek dapat selesai; penundaan di jalur ini langsung menunda seluruh proyek.\n4) Slack Time: Waktu tunda maksimal suatu aktivitas non-kritis tanpa menunda tanggal selesai proyek (pada critical path, slack time = 0).",
      "rubric": "Gantt vs PERT (50), Critical Path & Slack Time (50)."
    },
    {
      "id": "Esai 10 (Ch. 15)",
      "level": "Sulit",
      "prompt": "Jelaskan 4 strategi bisnis global (Domestic Exporter, Multinational, Franchiser, Transnational) beserta pasangan konfigurasi SI dominannya, dan bagaimana strategi Cooptation membantu implementasi sistem global.",
      "answer": "1) 4 Strategi & Konfigurasi SI:\n- Domestic Exporter -> Centralized (pengembangan & operasi terpusat di negara asal).\n- Multinational -> Decentralized (keuangan terpusat, tiap unit asing bangun sistem lokalnya sendiri).\n- Franchiser -> Duplicated (dikembangkan di pusat, lalu diduplikasi & dioperasikan unit otonom di luar negeri).\n- Transnational -> Networked (pengembangan & operasi terkoordinasi global lintas semua unit setara).\n2) Cooptation: Mengatasi resistensi unit lokal dengan melibatkan pihak penentang ke dalam proses desain & implementasi sistem global tanpa melepas kendali arah perubahan, ditambah izin mengembangkan 1 aplikasi transnasional atau membentuk centers of excellence.",
      "rubric": "4 pasangan strategi & konfigurasi tepat (65), penjelasan Cooptation tepat (35)."
    }
  ],
  "simulations": [
    {
      "title": "Paket Studi Kasus UAS 1 — Enterprise, E-Commerce & AI (20 poin/soal, total 100)",
      "tasks": [
        {
          "no": 1,
          "prompt": "Kasus A (Ch. 9 — ERP & SCM): PT Nusantara Kosmetik memiliki 12 pabrik dan ratusan distributor. Setiap divisi memakai spreadsheet terpisah sehingga informasi permintaan sering meleset dan gudang penuh stok lama, namun produk terlaris sering kehabisan stok. (a) Identifikasi 2 fenomena/masalah SCM yang terjadi! (b) Jelaskan solusi ERP & SCM (Pull-based) yang harus diterapkan!",
          "answer": "a) Masalah: (1) Terjadi Bullwhip Effect karena distorsi informasi permintaan antar rantai pasok; (2) Tidak adanya integrasi data (silo spreadsheet) membuat model masih Push-based (build-to-stock) berbasis tebakan sehingga safety stock membengkak dan terjadi stock-out pada produk laris.\nb) Solusi: Implementasi ERP dengan common central database agar data penjualan, produksi, dan keuangan real-time, dipadukan dengan SCM Planning & Execution berbasis Web (Pull-based / demand-driven) agar pesanan aktual pelanggan langsung memicu jadwal produksi dan pemasok secara serentak (concurrent)."
        },
        {
          "no": 2,
          "prompt": "Kasus B (Ch. 9 — CRM): Sebuah bank digital mengalami peningkatan churn rate 18% karena keluhan nasabah di call center tidak terhubung dengan tim sales, sehingga nasabah yang sedang komplain malah ditawari kartu kredit baru. (a) Mengapa masalah ini terjadi? (b) Bagaimana Operational CRM dan Analytical CRM menyelesaikannya?",
          "answer": "a) Penyebab: Bank tidak memiliki single enterprise view of customers; data touch points (call center, sales, marketing) terpisah sehingga pengalaman nasabah buruk dan memicu churn rate.\nb) Solusi: (1) Operational CRM menyatukan data customer service, SFA, dan marketing automation agar seluruh tim melihat riwayat keluhan nasabah secara real-time sebelum melakukan penawaran; (2) Analytical CRM (data warehouse + data mining) menganalisis profil nasabah berisiko churn dan menghitung CLTV agar bank memprioritaskan retensi nasabah bernilai tinggi."
        },
        {
          "no": 3,
          "prompt": "Kasus C (Ch. 10 — E-Commerce): Sebuah penerbit buku tradisional ingin bertransformasi menjual e-book dan langganan kursus video online secara langsung ke pembaca tanpa lewat toko buku fisik. (a) Jelaskan 3 perubahan ekonomi/pasar digital yang akan dialami (gunakan istilah Ch. 10)! (b) Pilih model bisnis dan model pendapatan yang tepat!",
          "answer": "a) Perubahan: (1) Disintermediation — menghilangkan perantara toko buku fisik sehingga margin naik / harga lebih kompetitif; (2) Ekonomi Digital Goods — biaya produksi unit pertama tinggi, tapi biaya distribusi salinan berikutnya mendekati nol; (3) Information density & menu costs rendah memungkinkan dynamic pricing dan personalisasi rekomendasi.\nb) Model Bisnis: Content Provider (penyedia konten digital e-book & video). Model Pendapatan: Kombinasi Subscription (langganan bulanan), Sales (jual satuan e-book), atau Freemium (bab awal gratis, lanjutan berbayar)."
        },
        {
          "no": 4,
          "prompt": "Kasus D (Ch. 11 — KM & AI): Sebuah rumah sakit besar memiliki jutaan arsip rekam medis tak terstruktur, gambar CT scan, serta dokter senior yang segera pensiun. Manajemen juga ingin mengoptimalkan jadwal 40 ruang operasi agar waktu tunggu minimal. Tentukan 3 teknologi KM/AI spesifik untuk masing-masing masalah tersebut!",
          "answer": "1) Arsip rekam medis & CT scan (data masif tak terstruktur): Gunakan Machine Learning / Neural Networks (Computer Vision), seperti kasus Akershus University Hospital (Watson Explorer), untuk mengenali pola anomali medis.\n2) Keahlian dokter senior yang akan pensiun (tacit knowledge): Tangkap lewat Expert Systems (aturan IF-THEN di Knowledge Base) untuk kasus diagnosis terstruktur, serta Communities of Practice (COPs) & ECM untuk dokumentasi.\n3) Optimasi jadwal 40 ruang operasi dengan ratusan variabel: Gunakan Genetic Algorithms (berbasis evolusi: seleksi, mutasi, pewarisan) untuk menemukan jadwal paling optimal."
        },
        {
          "no": 5,
          "prompt": "Kasus E (Ch. 12 — Decision Making): Direksi perusahaan ritel mengeluh laporan bulanan terlalu lambat dan tidak menunjukkan apakah strategi perusahaan tercapai, sementara manajer cabang kesulitan mensimulasikan dampak diskon 15% terhadap laba. (a) Sistem apa yang cocok untuk Direksi dan Manajer Cabang? (b) Jelaskan fitur kunci masing-masing sistem!",
          "answer": "a) Untuk Direksi (keputusan unstructured): Executive Support Systems (ESS). Untuk Manajer Cabang (keputusan semistructured): Decision-Support Systems (DSS).\nb) Fitur kunci: (1) ESS dilengkapi Digital Dashboard, kemampuan Drill-down ke detail cabang, serta kerangka Balanced Scorecard (4 dimensi: Financial, Business Process, Customer, Learning & Growth) dengan KPI yang terukur melalui BPM; (2) DSS dilengkapi model analitik seperti What-if analysis, Sensitivity analysis, dan OLAP / Pivot Table untuk mensimulasikan dampak diskon 15% terhadap profit."
        }
      ]
    },
    {
      "title": "Paket Studi Kasus UAS 2 — Building IS, Proyek & Sistem Global (20 poin/soal, total 100)",
      "tasks": [
        {
          "no": 1,
          "prompt": "Kasus F (Ch. 13 — BPR & Conversion): Sebuah perusahaan logistik masih memakai formulir kertas untuk pencatatan pengiriman dan ingin menggantinya dengan sistem ERP + aplikasi mobile kurir. Manajemen tergoda mematikan sistem lama pada 1 Januari dan langsung memakai sistem baru di 50 cabang. (a) Apa risiko strategi konversi tersebut? (b) Rekomendasikan strategi konversi yang lebih aman beserta alasannya!",
          "answer": "a) Strategi tersebut adalah Direct Cutover — memiliki risiko paling tinggi karena jika terjadi bug atau kegagalan sistem pada 1 Januari, operasional di seluruh 50 cabang langsung lumpuh tanpa cadangan.\nb) Rekomendasi: Gunakan Pilot Study (uji coba di 2–3 cabang terpilih dulu untuk memperbaiki bug dan melatih kurir) dilanjutkan Phased Approach (penerapan bertahap per wilayah/modul), atau Parallel Strategy khusus untuk modul keuangan kritis agar data tetap tervalidasi."
        },
        {
          "no": 2,
          "prompt": "Kasus G (Ch. 13 — Metode Pengembangan): Startup fintech ingin meluncurkan fitur dompet digital baru dalam 3 bulan, namun kebutuhan antarmuka pengguna (UI) masih sering berubah mengikuti masukan pasar. Mengapa Waterfall kurang cocok, dan metode apa yang sebaiknya dipilih?",
          "answer": "1) Mengapa Waterfall kurang cocok: Waterfall bersifat kaku (1 tahap harus selesai tuntas sebelum lanjut), membutuhkan spesifikasi formal lengkap di awal, lambat, dan mahal jika terjadi perubahan kebutuhan di tengah jalan.\n2) Rekomendasi: Gunakan Agile Development (membagi proyek jadi iterasi/sprint pendek agar fitur kerja cepat rilis dan mudah beradaptasi) dipadukan dengan Prototyping (untuk menguji desain UI secara cepat bersama user) serta DevOps (CI/CD & automated testing) agar rilis cepat dan stabil."
        },
        {
          "no": 3,
          "prompt": "Kasus H (Ch. 14 — Risk & Change Management): Proyek migrasi sistem HR di perusahaan multinasional mengalami keterlambatan 8 bulan, biaya membengkak 60%, dan banyak staf HR sengaja tetap mencatat absensi di Excel pribadi sambil menyebarkan keluhan bahwa sistem baru terlalu rumit. (a) Identifikasi 2 konsep Ch. 14 yang terjadi! (b) Berikan 3 langkah manajemen perubahan untuk mengatasinya!",
          "answer": "a) Konsep yang terjadi: (1) Runaway project (melebihi jadwal & anggaran); (2) Counterimplementation (resistensi aktif/sabotase staf yang menolak memakai sistem baru) akibat User-designer communication gap dan kurangnya keterlibatan user.\nb) Solusi Change Management: (1) Terapkan External Integration Tools dengan melibatkan perwakilan staf HR dalam revisi antarmuka (UI) agar lebih ramah pengguna (ergonomics); (2) Sediakan pelatihan intensif (user education & training) dan insentif kolaborasi; (3) Pastikan dukungan penuh manajemen puncak serta peran systems analyst sebagai Change Agent melalui pendekatan Sociotechnical Design."
        },
        {
          "no": 4,
          "prompt": "Kasus I (Ch. 14 — Seleksi Proyek): Komite TI menerima 3 usulan proyek: Proyek X (Manfaat tinggi, Risiko rendah — otomatisasi faktur), Proyek Y (Manfaat rendah, Risiko tinggi — eksperimen teknologi belum teruji untuk divisi kecil), dan Proyek Z (Manfaat tinggi, Risiko tinggi — transformasi AI inti dengan pendapatan belum pasti). Evaluasi ketiganya menggunakan Portfolio Analysis & ROPM!",
          "answer": "1) Proyek X (High Benefit, Low Risk): Prioritas utama — segera identifikasi dan kembangkan karena memberikan tangible benefit cepat dengan risiko minimal.\n2) Proyek Y (Low Benefit, High Risk): HINDARI TOTAL (tolak) karena tidak sepadan antara risiko kegagalan dan manfaatnya.\n3) Proyek Z (High Benefit, High Risk): Periksa dengan sangat hati-hati; gunakan Real Options Pricing Models (ROPM) untuk berinvestasi secara bertahap lewat proyek pilot/prototipe kecil guna menguji risiko sebelum berkomitmen penuh."
        },
        {
          "no": 5,
          "type": "case",
          "prompt": "Kasus J (Ch. 15 — Sistem Global): Perusahaan makanan cepat saji asal Indonesia berekspansi membuka cabang waralaba di 10 negara Asia dan Eropa. Namun, cabang Eropa menolak sistem pusat karena aturan privasi data ketat dan perbedaan bahasa. (a) Strategi global & konfigurasi SI apa yang paling sesuai? (b) Bagaimana cara mengatasi hambatan hukum, teknologi, dan resistensi cabang Eropa?",
          "answer": "a) Strategi global: Franchiser (resep/konsep bisnis dan sistem dikembangkan di kantor pusat Indonesia lalu direplikasi ke luar negeri) dengan konfigurasi SI dominan: Duplicated (dikembangkan di pusat, dioperasikan secara otonom di tiap negara).\nb) Solusi hambatan: (1) Hukum/Transborder Data Flow: Simpan data pribadi pelanggan Eropa secara lokal (peripheral/partially coordinated) dan hanya kirim ringkasan keuangan ke pusat (core systems minimal); (2) Teknologi: Lakukan Software Localization (bahasa & mata uang lokal) serta gunakan VPN untuk konektivitas aman; (3) Resistensi: Terapkan Cooptation dengan melibatkan manajer IT Eropa dalam tim desain standar global dan bangun center of excellence."
        }
      ]
    }
  ],
  "checklist": [
    "Ch. 9 (ERP/SCM/CRM): Memahami cara kerja ERP (common central database), Bullwhip Effect, JIT, Safety Stock, dan perbedaan Push vs Pull SCM.",
    "Ch. 9 (CRM): Membedakan Operational CRM vs Analytical CRM, peran CLTV, Churn Rate, PRM, ERM, dan Social CRM.",
    "Ch. 10 (E-Commerce): Menghafal 8 fitur unik e-commerce, Digital Markets (information asymmetry, menu costs, dynamic pricing, disintermediation), dan ekonomi Digital Goods.",
    "Ch. 10 (Model & B2B/M-Commerce): Membedakan 7 model bisnis, 6 revenue models, EDI vs Private Networks vs Net Marketplaces vs Exchanges (spot purchasing), dan LBS (Geosocial, Geo-ads, Geo-info).",
    "Ch. 11 (KM): Memahami Tacit vs Explicit knowledge, 4 tahap KM Value Chain, COPs, ECM (taxonomy), dan KWS (CAD, VR, AR).",
    "Ch. 11 (AI): Membedakan 7 tipe AI — Expert Systems (Forward vs Backward Chaining), ML (Supervised vs Unsupervised), Neural Networks, Genetic Algorithms, NLP, Computer Vision, Robotics — dan Intelligent Agents.",
    "Ch. 12 (Decision Making): Menghafal 3 tipe keputusan & level manajemen, 4 tahap Simon (Intelligence-Design-Choice-Implementation), 10 peran Mintzberg, dan 3 alasan IT gagal.",
    "Ch. 12 (BI/DSS/ESS): Membedakan BI vs BA, 6 kapabilitas BI, DSS (what-if, sensitivity, OLAP/pivot), ESS (Balanced Scorecard 4 dimensi + KPI, BPM), GIS, dan GDSS.",
    "Ch. 13 (Building IS): Menghafal 4 tingkat perubahan organisasi (Automation -> Paradigm Shifts), 5 langkah BPM, 6 aktivitas SDLC, 3 tahap Testing, dan 4 strategi Conversion (Parallel, Direct, Pilot, Phased).",
    "Ch. 13 (Metodologi): Membedakan Structured (DFD, pisah data-proses) vs Object-Oriented (Object, gabung data-proses), Waterfall, Prototyping, RFP, Outsourcing, Agile, DevOps (CI/CD), Low/No-code, Responsive Web Design.",
    "Ch. 14 (Projects): Menghafal 5 variabel proyek, 4 fase (Initiating–Closing), Project Charter & Workbook, Gantt Chart vs PERT/Network Diagram, Critical Path, Slack Time, dan COCOMO.",
    "Ch. 14 (Risk & Change): Memahami Portfolio Analysis (hindari Low Benefit + High Risk), Scoring Models, Capital Budgeting & ROPM, 3 dimensi risiko, Change Agent, Counterimplementation, Internal/External Integration, Sociotechnical Design.",
    "Ch. 15 (Global Systems): Menghafal 4 Strategi Global & pasangan Konfigurasi SI (Domestic Exporter->Centralized, Multinational->Decentralized, Franchiser->Duplicated, Transnational->Networked).",
    "Ch. 15 (Tantangan Global): Memahami Cultural Particularism, Transborder Data Flow, Core vs Peripheral Systems, Cooptation, dan Software Localization."
  ]
};
