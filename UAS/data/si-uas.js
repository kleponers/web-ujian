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
          "explain": "Ciri utama ERP (Ch. 9) adalah suite modul terintegrasi yang menggunakan satu common central database sehingga data real-time lintas fungsi."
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
          "explain": "Disintermediation (Ch. 10) adalah penghapusan lapisan perantara dalam rantai distribusi sehingga produsen menjual langsung ke konsumen."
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
          "explain": "Critical path (Ch. 14 / Valacich Ch. 3) adalah jalur terpanjang dengan slack = 0; keterlambatan pada aktivitas di jalur ini menunda seluruh proyek."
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
          "explain": "ERP adalah suite modul software terintegrasi dengan satu database pusat bersama sehingga data dari satu proses langsung tersedia untuk proses lain."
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
          "explain": "Bullwhip effect terjadi akibat distorsi informasi permintaan sepanjang rantai pasok, yang dapat ditekan dengan berbagi data permintaan real-time via SCM."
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
          "explain": "Pull-based model (demand-driven) dipicu oleh pesanan nyata pelanggan, berbeda dari Push-based model (build-to-stock) yang berbasis ramalan/tebakan."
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
          "explain": "Analytical CRM memanfaatkan data warehouse (OLAP, data mining) untuk menganalisis data pelanggan dan menghitung CLTV. Operational CRM fokus pada aplikasi customer-facing."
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
          "explain": "Disintermediation adalah penghapusan organisasi/lapisan perantara dalam saluran distribusi sehingga menekan harga ke konsumen."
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
          "explain": "Pada digital goods, biaya memproduksi unit pertama mendominasi hampir seluruh biaya, biaya pengiriman lewat Internet sangat rendah (~0), sedangkan biaya pemasaran tetap."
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
          "explain": "Market creator membangun lingkungan digital tempat pembeli dan penjual dapat bertemu, menampilkan produk, dan menetapkan harga."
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
          "explain": "Exchanges adalah Net marketplace pihak ketiga independen yang menghubungkan ribuan pemasok dan pembeli untuk spot purchasing."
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
          "explain": "Geo-advertising memberi tahu toko/promo terdekat; Geosocial memberi tahu lokasi teman; Geo-information memberi tahu informasi properti/tempat yang dilewati."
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
          "explain": "Tacit knowledge berada di pikiran manusia dan belum terdokumentasi, sedangkan Explicit knowledge sudah terdokumentasi (laporan, SOP, manual)."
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
          "explain": "Backward chaining dimulai dari hipotesis lalu mencari fakta pendukung di knowledge base. Forward chaining dimulai dari fakta/data menuju kesimpulan."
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
          "explain": "Genetic algorithms meniru proses evolusi (pewarisan, mutasi, seleksi) untuk mengevaluasi ribuan kandidat solusi secara cepat pada masalah optimasi."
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
          "explain": "Knowledge Work Systems (KWS) adalah sistem khusus bagi knowledge workers (insinyur, arsitek, ilmuwan) untuk menciptakan pengetahuan dan desain baru."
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
          "explain": "4 tahap pengambilan keputusan: 1) Intelligence (identifikasi masalah), 2) Design (rancang alternatif), 3) Choice (pilih solusi), 4) Implementation (jalankan & pantau)."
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
          "explain": "Informational roles mencakup Nerve center, Disseminator, dan Spokesperson. Interpersonal = Figurehead/Leader/Liaison; Decisional = Entrepreneur/Disturbance handler/Resource allocator/Negotiator."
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
          "explain": "Balanced scorecard mengukur hasil pada 4 dimensi (Financial, Business Process, Customer, Learning & Growth) menggunakan KPI."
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
          "explain": "Urutan dari risiko & reward terendah ke tertinggi: Automation -> Rationalization -> Business Process Redesign -> Paradigm Shifts."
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
          "explain": "Parallel strategy menjalankan sistem lama dan baru bersamaan — paling aman, tetapi paling mahal karena butuh sumber daya ganda."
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
          "explain": "Structured bersifat process-oriented dan memisahkan data dari proses (DFD, Structure Chart), sedangkan OOD menggabungkan data + proses dalam Object (reusable via Class & Inheritance)."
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
          "explain": "Proyek dengan manfaat rendah dan risiko tinggi (low benefit, high risk) harus dihindari sepenuhnya."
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
          "explain": "PERT / Network diagram menggambarkan keterkaitan dan ketergantungan antar tugas serta critical path. Gantt chart menampilkan durasi dan jadwal tiap tugas sebagai batang horizontal."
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
          "explain": "Pasangan dominan Ch. 15: Domestic Exporter -> Centralized; Multinational -> Decentralized; Franchiser -> Duplicated; Transnational -> Networked."
        },
        {
          "id": 26,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Tacit knowledge adalah pengetahuan yang sudah terdokumentasi rapi dalam manual, buku panduan, atau database formal.",
          "answer": false,
          "explain": "Salah. Yang terdokumentasi formal adalah explicit knowledge; tacit knowledge bersifat informal dan berada di dalam pikiran/pengalaman karyawan (Ch. 11)."
        },
        {
          "id": 27,
          "type": "bs",
          "bab": "8",
          "points": 2,
          "q": "Churn rate adalah metrik CRM yang mengukur persentase pelanggan baru yang berhasil diakuisisi dalam satu kuartal.",
          "answer": false,
          "explain": "Salah. Churn rate adalah jumlah/persentase pelanggan yang BERHENTI menggunakan atau membeli produk/jasa perusahaan."
        },
        {
          "id": 28,
          "type": "bs",
          "bab": "9",
          "points": 2,
          "q": "Pasar digital (digital markets) cenderung meningkatkan information asymmetry karena penjual lebih mudah menyembunyikan harga.",
          "answer": false,
          "explain": "Salah. Digital markets justru MENGURANGI information asymmetry serta meningkatkan transparansi harga dan biaya."
        },
        {
          "id": 29,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Sekitar 80% konten bisnis di dalam sebuah organisasi berbentuk semiterstruktur atau tidak terstruktur (mis. email, memo, video).",
          "answer": true,
          "explain": "Benar. Mayoritas (80%) konten bisnis perusahaan tidak terstruktur atau semiterstruktur."
        },
        {
          "id": 30,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Business Intelligence (BI) mengacu pada alat dan teknik analisis seperti OLAP dan data mining, sedangkan Business Analytics (BA) mengacu pada infrastruktur penyimpanan seperti data warehouse.",
          "answer": false,
          "explain": "Salah (terbalik). BI = infrastruktur mengumpulkan & menyimpan data (DB, data warehouse, data mart); BA = alat & teknik analisis datanya (OLAP, statistik, data mining)."
        },
        {
          "id": 31,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Manajer senior (senior managers) paling banyak menghadapi keputusan bertipe unstructured yang membutuhkan penilaian dan wawasan.",
          "answer": true,
          "explain": "Benar. Senior managers = unstructured; Middle managers = semistructured; Operational managers = structured."
        },
        {
          "id": 32,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Kesalahan pada tahap analisis kebutuhan informasi (faulty requirements analysis) merupakan penyebab utama kegagalan sistem dan membengkaknya biaya pengembangan.",
          "answer": true,
          "explain": "Benar. Makin lambat kesalahan kebutuhan ditemukan dalam SDLC, makin mahal biaya perbaikannya."
        },
        {
          "id": 33,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Prototyping sangat ideal digunakan untuk membangun sistem berskala sangat besar dengan jutaan data tanpa perlu pengujian dan dokumentasi lanjutan.",
          "answer": false,
          "explain": "Salah. Kelemahan prototyping justru bisa melewatkan langkah dokumentasi/pengujian penuh dan tidak selalu mampu menampung volume data atau jumlah user yang sangat besar."
        },
        {
          "id": 34,
          "type": "bs",
          "bab": "14A",
          "points": 2,
          "q": "Counterimplementation adalah strategi yang disengaja oleh pengguna untuk menghambat atau menggagalkan implementasi sistem informasi baru.",
          "answer": true,
          "explain": "Benar. Contohnya meliputi peningkatan tingkat kesalahan secara sengaja, sabotase, gangguan kerja, dan turnover."
        },
        {
          "id": 35,
          "type": "bs",
          "bab": "14B",
          "points": 2,
          "q": "Untuk mengurangi agency cost dan biaya koordinasi di perusahaan global, strategi terbaik adalah membagikan sebanyak mungkin aplikasi lokal agar semua sistem menjadi sistem global terpusat.",
          "answer": false,
          "explain": "Salah. Strategi yang bijak adalah hanya membagikan sedikit CORE SYSTEMS yang benar-benar vital secara global, sementara sistem periferal dibiarkan lokal."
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
          "explain": "Strategi Franchiser (Ch. 15) merancang produk/sistem di negara asal lalu mereplikasinya ke unit-unit di berbagai negara."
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
          "explain": "Safety stock berfungsi sebagai penyangga (buffer) terhadap ketidakpastian atau kekakuan rantai pasok."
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
          "explain": "EDI (Electronic Data Interchange) adalah pertukaran komputer-ke-komputer untuk dokumen transaksi bisnis standar."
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
          "explain": "Communities of Practice (COPs) memfasilitasi pembelajaran informal, newsletter online, dan berbagi pengalaman antarpegawai."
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
          "explain": "What-if analysis menguji dampak perubahan asumsi/variabel input terhadap hasil akhir."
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
          "explain": "RFP (Request for Proposal) digunakan untuk membandingkan dan mengevaluasi vendor paket software secara objektif."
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
          "explain": "Urutan pengujian: Unit testing (per modul) -> System testing (keseluruhan sistem) -> Acceptance testing (kesiapan produksi oleh user)."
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
          "explain": "Slack time adalah kelonggaran waktu tunda suatu aktivitas non-kritis tanpa memengaruhi jadwal akhir proyek (aktivitas di critical path memiliki slack time = 0)."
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
          "explain": "Cooptation merangkul oposisi agar ikut merancang perubahan sehingga mereka merasa memiliki dan mendukung sistem global."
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
          "explain": "Software localization mengubah bahasa dan antarmuka pengguna (UI) software agar sesuai dengan pasar/negara setempat."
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
          "explain": "Urutan 4 tahap Simon (Ch. 12): Intelligence (identifikasi masalah) -> Design (rancang alternatif) -> Choice (pilih alternatif) -> Implementation."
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
          "explain": "Parallel strategy (Ch. 13) menjalankan sistem lama dan baru secara bersamaan — paling aman meski biaya operasional gandanya lebih tinggi."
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
          "explain": "Avon menerapkan JDA Manufacturing & Intelligent Fulfillment untuk mengendalikan rantai pasok, inventori, dan estimasi kebutuhan masa depan."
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
          "explain": "Enterprise software berisi ribuan best practices; perusahaan memilih fungsi yang dibutuhkan, memetakan proses, dan memakai configuration tables."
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
          "explain": "ERM fokus pada pengelolaan kinerja, target, kompensasi, dan pelatihan karyawan; PRM fokus pada mitra/distributor."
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
          "explain": "Information density meningkatkan jumlah dan kualitas informasi bagi semua peserta pasar -> transparansi harga/biaya meningkat dan memicu price discrimination."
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
          "explain": "Menu costs adalah biaya penjual untuk mengubah harga; di pasar digital menu costs sangat rendah sehingga memungkinkan dynamic pricing."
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
          "explain": "Private industrial network (private exchange) dimiliki oleh satu perusahaan besar untuk berkoordinasi dengan pemasok dan mitranya secara aman."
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
          "explain": "Dalam ECM, masalah kuncinya adalah mengembangkan taxonomy (skema klasifikasi yang tepat) untuk menandai dan mengorganisasi konten."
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
          "explain": "Intelligent agents bekerja tanpa intervensi langsung untuk tugas berulang/terprediksi (filter junk email, cari tiket termurah, chatbot, agent-based modeling P&G)."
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
          "explain": "Akershus University Hospital melatih Watson Explorer (Machine Learning) dan sistem analisis CT scan untuk membantu keputusan perawatan pasien."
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
          "explain": "Management filters adalah perhatian selektif dan bias kognitif manajer yang menolak informasi yang tidak sesuai prakonsepsi mereka."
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
          "explain": "GIS (Geographic Information Systems) adalah alat utama Location Analytics yang memetakan data terkait lokasi ke peta geografis."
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
          "explain": "Backward sensitivity analysis (goal-seeking) menentukan target output dulu lalu mencari nilai variabel input yang diperlukan."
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
          "explain": "DevOps membangun prinsip Agile sebagai strategi organisasi dengan mengotomatisasi dan menjembatani jarak antara Development dan Operations (CI/CD, IaC)."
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
          "explain": "Pilot study memperkenalkan sistem baru pada satu area terbatas (mis. satu departemen atau satu cabang) terlebih dahulu."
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
          "explain": "ROPM memberi manajemen fleksibilitas (hak, bukan kewajiban) untuk menunda, memperluas, atau membatalkan investasi TI setelah uji coba tahap awal."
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
          "explain": "Sociotechnical design memastikan aspek manusia/organisasi dan aspek teknis sama-sama terpenuhi secara optimal."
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
          "explain": "Transborder data flow adalah perpindahan informasi melintasi batas internasional yang sering dibatasi oleh undang-undang privasi dan regulasi komersial."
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
          "explain": "Multinational secara dominan memakai konfigurasi Decentralized (tiap unit asing merancang sistem dan solusinya sendiri)."
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "8",
          "points": 2,
          "q": "Supply Chain Planning Systems bertugas mengelola aliran fisik produk melalui gudang dan pusat distribusi.",
          "answer": false,
          "explain": "Salah. Mengelola aliran fisik produk di gudang & pusat distribusi adalah tugas Supply Chain EXECUTION Systems; Planning untuk demand planning & optimasi."
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "9",
          "points": 2,
          "q": "Long tail marketing memanfaatkan biaya distribusi dan jangkauan internet yang murah untuk menjual produk ceruk (niche) yang kurang laku di toko fisik.",
          "answer": true,
          "explain": "Benar. Internet memungkinkan perusahaan menjangkau audiens besar secara murah untuk produk-produk niche."
        },
        {
          "id": 23,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Dalam Machine Learning, Unsupervised Learning melatih sistem menggunakan dataset yang sudah diberi label jawaban benar oleh pakar manusia.",
          "answer": false,
          "explain": "Salah. Melatih dengan data berlabel (output diketahui) adalah SUPERVISED learning; Unsupervised learning mencari pola sendiri tanpa label."
        },
        {
          "id": 24,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "High-velocity automated decision making memungkinkan algoritma komputer mengeksekusi keputusan yang sangat terstruktur dalam hitungan milidetik tanpa campur tangan manusia.",
          "answer": true,
          "explain": "Benar. Contohnya program high-speed trading (30 ms), yang tetap memerlukan safeguards/pengaman agar tidak menimbulkan kerugian besar."
        },
        {
          "id": 25,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Joint Application Design (JAD) digunakan untuk mempercepat pengumpulan kebutuhan informasi dan penyusunan desain awal secara kolaboratif bersama pengguna.",
          "answer": true,
          "explain": "Benar. JAD mempertemukan pengguna akhir dan spesialis SI dalam sesi intensif untuk mempercepat requirements & desain awal."
        },
        {
          "id": 26,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Pada proyek offshore outsourcing, biaya kontrak awal selalu mencerminkan total biaya sebenarnya tanpa ada hidden costs.",
          "answer": false,
          "explain": "Salah. Offshore outsourcing memiliki berbagai hidden costs seperti biaya seleksi vendor, transisi, perbedaan budaya, dan pengelolaan kontrak."
        },
        {
          "id": 27,
          "type": "bs",
          "bab": "14A",
          "points": 2,
          "q": "Semakin terstruktur dan jelas kebutuhan suatu proyek SI (high project structure), semakin RENDAH tingkat risikonya.",
          "answer": true,
          "explain": "Benar. Kebutuhan yang jelas dan stabil menurunkan risiko kegagalan proyek."
        },
        {
          "id": 28,
          "type": "bs",
          "bab": "14B",
          "points": 2,
          "q": "Strategi global Transnational menggunakan konfigurasi sistem Networked di mana pengembangan dan operasi dilakukan secara terkoordinasi lintas semua unit global.",
          "answer": true,
          "explain": "Benar. Transnational tidak berpusat pada satu negara asal tunggal dan memakai konfigurasi Networked."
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
          "explain": "Cross-selling memasarkan produk komplementer kepada pelanggan yang sudah ada."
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
          "explain": "Knowledge base menyimpan aturan pakar, sedangkan Inference engine adalah strategi penelusurannya (forward/backward chaining)."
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
          "explain": "Drill down memungkinkan manajer menelusuri angka ringkasan hingga ke level transaksi atau wilayah lebih rinci."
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
          "explain": "Responsive web design menyesuaikan tampilan halaman secara otomatis mengikuti perangkat pengguna."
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
          "explain": "Project Charter (Valacich Ch. 3) adalah dokumen resmi inisiasi proyek yang disepakati stakeholder."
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
          "explain": "COCOMO (Constructive Cost Model) mengestimasi biaya dan usaha pengembangan perangkat lunak."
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
          "explain": "Domestic Exporter mengembangkan dan mengoperasikan sistem sepenuhnya secara terpusat (Centralized) di negara asal."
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
