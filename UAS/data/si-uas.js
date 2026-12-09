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
