# Esai Studi Kasus SIM: Contoh Soal dan Cara Menjawab

**Isi:** (A) cara menjawab studi kasus, (B) peta kata kunci kasus → konsep, (C) 9 kasus latihan dengan jawaban model, (D) kerangka jawaban untuk kasus-kasus dari bukumu, (E) kasus latihan mandiri, (F) checklist.

Kasus di bagian C adalah **kasus buatan** yang menggabungkan konsep Bab 1-7 seperti pola soal studi kasus pada umumnya. Jawaban model memakai istilah dari rangkuman Bab 1-7 milikmu; sesuaikan dengan slide dosen.

---

## A. Cara Menjawab Studi Kasus

### Langkah 1: Baca dua kali (sekitar 3 menit)
- Bacaan pertama: pahami ceritanya (siapa, masalahnya apa).
- Bacaan kedua: **garis bawahi kata kunci** yang menunjuk konsep (lihat tabel di bagian B).
- Baca **semua pertanyaan** sebelum menulis. Sering satu fakta di kasus dipakai untuk beberapa pertanyaan.

### Langkah 2: Rumus FKAR untuk setiap pertanyaan
| Huruf | Isi | Contoh kalimat |
|---|---|---|
| **F**akta | Kutip fakta dari kasus | "Pada kasus disebutkan bahwa penjualan dan keuangan memakai field berbeda..." |
| **K**onsep | Sebut istilah dari materi | "Hal ini merupakan *data redundancy and inconsistency*." |
| **A**nalisis | Hubungkan sebab-akibat | "Akibatnya laporan gabungan saling bertentangan sehingga keputusan manajer tidak akurat." |
| **R**ekomendasi | Solusi konkret | "Perusahaan sebaiknya memakai DBMS relasional..." |

### Langkah 3: Struktur jawaban
- Beri **label** a, b, c sesuai soal.
- Satu poin = **istilah + penjelasan satu kalimat + kaitan dengan kasus**.
- Jangan hanya menyalin teori; **setiap konsep harus dikaitkan dengan fakta di kasus**. Inilah beda studi kasus dengan esai teori.
- Tutup dengan **kesimpulan satu kalimat**.

### Langkah 4: Pola pertanyaan yang sering muncul
| Pertanyaan | Yang dijawab |
|---|---|
| "Identifikasi masalah..." | Sebut masalah + konsepnya (bukan hanya cerita ulang) |
| "Analisis menggunakan konsep X" | Pakai **semua bagian** konsep X (misal lima kekuatan Porter satu per satu) |
| "Apa solusi / rekomendasi?" | Teknologi + perubahan organisasi/proses (jangan teknologi saja) |
| "Apa dampaknya?" | Dampak bisnis (biaya, keputusan, pelanggan, risiko hukum) |
| "Menurut Anda..." | Posisi + dua alasan + sisi lawan singkat |

**Prinsip emas:** jawaban terbaik hampir selalu menyebut **teknologi dan perubahan organisasi/manajemen** (aset komplementer, sociotechnical).

---

## B. Peta Kata Kunci di Kasus → Konsep

| Kata kunci di kasus | Konsep yang dipanggil | Bab |
|---|---|---|
| Data sama di banyak file, nilai berbeda, laporan bertentangan | Data redundancy and inconsistency → DBMS | 6 |
| Ubah satu format, banyak program harus diubah | Program-data dependence | 6 |
| Laporan khusus butuh berminggu-minggu | Lack of flexibility | 6 |
| Analisis produk × wilayah × waktu | OLAP, data warehouse | 6 |
| Pola tersembunyi tanpa hipotesis | Data mining (associations, sequences, classification, clustering) | 6 |
| Sistem sempurna tapi staf menolak | Dimensi Organizations, aset komplementer, sociotechnical | 1 |
| Teknologi sama, hasil beda | Aset komplementer | 1 |
| Perusahaan taksi/ritel diganggu pendatang, pembanding harga | Lima kekuatan Porter, switching costs | 3 |
| Pengetahuan di kepala senior, tim tersebar | Tacit vs explicit, KMS, matriks time/space | 2 |
| Pelacakan lokasi, jual data, persetujuan tersembunyi | FIP (notice, choice), opt-in vs opt-out, GDPR | 4 |
| Algoritma bias, tidak jelas siapa bertanggung jawab | Accountability, due process, liability, Kant | 4 |
| Lonjakan beban, bayar sesuai pakai | Rapid elasticity, measured service, cloud | 5 |
| Ponsel pribadi karyawan | BYOD, MDM, remote wipe | 5 |
| Biaya server murah vs mahal | TCO (akuisisi hanya ~20%) | 5 |
| Sensor, tag, pelacakan tanpa line-of-sight | IoT, RFID, WSN | 7 |
| Konektivitas dedikasi, latensi rendah, keamanan SIM | 5G privat | 7 |
| Kantor cabang, kerja dari rumah | LAN/WAN, VPN, VoIP, unified communications | 7 |
| Pemasok perlu akses sebagian sistem | Extranet, SCM | 2 |

---

## C. Kasus Latihan dan Jawaban Model

### Kasus 1: Nusantara Mart (Basis Data dan BI)

> **Nusantara Mart** memiliki 120 cabang. Divisi penjualan mencatat pelanggan dengan field *Customer_ID*, sementara divisi keuangan mencatat pelanggan yang sama dengan field *Client_Number* yang nilainya berbeda, sehingga laporan gabungan sering saling bertentangan. Ketika perusahaan mengubah format kode pos dari 5 menjadi 9 digit, puluhan program harus ikut dimodifikasi. Manajer meminta laporan khusus penjualan per produk, per wilayah, dan per bulan, tetapi tim TI membutuhkan tiga minggu. Manajemen juga tidak dapat mengetahui siapa yang mengubah data harga. Manajemen ingin menganalisis penjualan secara interaktif dan menemukan pola belanja pelanggan.
>
> **a.** Identifikasi masalah lingkungan file tradisional pada kasus ini.
> **b.** Bagaimana DBMS menyelesaikannya? Rancang tabel relasional sederhana.
> **c.** Infrastruktur dan alat analisis apa yang direkomendasikan?

**Jawaban model:**

**a.** Masalah yang muncul:
| Fakta di kasus | Masalah |
|---|---|
| Customer_ID vs Client_Number berbeda, laporan bertentangan | *Data redundancy and inconsistency* |
| Ubah format kode pos → puluhan program diubah | *Program-data dependence* |
| Laporan khusus butuh tiga minggu | *Lack of flexibility* |
| Tidak tahu siapa mengubah harga | *Poor security* |

**b.** DBMS memusatkan data dalam satu sumber terintegrasi sehingga redundansi dan inkonsistensi turun. Pemisahan *logical view* dan *physical view* menghasilkan **data independence**, sehingga perubahan format tidak merusak program. Query (SQL) dan report generator membuat laporan ad-hoc cepat, dan hak akses terpusat memungkinkan pelacakan siapa yang mengakses data.
Rancangan tabel (primary key ditebalkan, foreign key bertanda FK):
- PELANGGAN (**Customer_ID**, Nama, Alamat)
- PESANAN (**Order_Number**, Order_Date, Customer_ID FK)
- PRODUK (**Part_Number**, Nama, Harga)
- DETAIL_PESANAN (**Order_Number** FK + **Part_Number** FK, Jumlah)
*Referential integrity* mencegah pesanan tanpa pelanggan yang sah (orphan records).

**c.** Rekomendasi: **data warehouse** untuk menyimpan data historis dan terkini dari sistem transaksi (OLTP) yang sudah dibersihkan, plus **data mart** untuk divisi tertentu. **OLAP** memungkinkan analisis multidimensi (produk, wilayah, waktu) secara interaktif, dan **data mining** (misal *associations*) menemukan pola belanja tersembunyi tanpa hipotesis awal. Pemisahan OLTP dan OLAP menjaga transaksi harian tidak terganggu.

---

### Kasus 2: Rumah Sakit Harapan (Dimensi SI dan Aset Komplementer)

> **Rumah Sakit Harapan** membeli sistem rekam medis elektronik yang terbukti bebas bug. Tim TI memilih sistem tanpa berkonsultasi dengan staf. Pelatihan hanya satu jam dan tidak ada insentif. Perawat senior menolak memakainya karena sistem mengubah alur kerja lama mereka dan dianggap mengancam otonomi profesional dalam mencatat observasi pasien. Enam bulan kemudian produktivitas tidak naik.
>
> **a.** Dimensi sistem informasi mana yang menjadi akar masalah?
> **b.** Aset komplementer apa yang kurang?
> **c.** Jelaskan dengan perspektif sociotechnical dan berikan rekomendasi.

**Jawaban model:**

**a.** Akar masalah ada pada dimensi **Organizations**: sistem mengubah alur kerja dan budaya profesional perawat, sehingga muncul resistensi. Dimensi **Technology** bukan penyebab karena sistem berjalan sempurna. Dimensi **Management** ikut berperan karena manajemen tidak mengelola perubahan dan tidak melibatkan pengguna.

**b.** Aset komplementer yang kurang:
- *Organizational assets*: proses kerja belum didesain ulang agar selaras dengan sistem baru.
- *Managerial assets*: tidak ada pelatihan memadai, insentif, maupun dukungan manajemen yang mendorong budaya penggunaan sistem.
Teknologi saja tidak cukup; dua organisasi dengan sistem identik bisa berbeda hasil karena aset komplementer ini.

**c.** Perspektif **sociotechnical** menyatakan bahwa sistem sosial dan sistem teknis harus **dioptimalkan bersama**. Rumah sakit hanya mengoptimalkan sisi teknis. Rekomendasi: (1) libatkan perawat senior dalam desain, (2) desain ulang alur kerja, (3) beri pelatihan yang cukup dan insentif, (4) tunjukkan dukungan pimpinan. Hasilnya, sistem digunakan optimal dan investasi menghasilkan nilai.

---

### Kasus 3: RodaKita (Strategi dan Cloud)

> **RodaKita** adalah platform ride-hailing. Banyak startup baru masuk pasar tanpa perlu memiliki armada. Penumpang membandingkan tarif di beberapa aplikasi sebelum memesan, dan taksi konvensional masih bersaing. Setiap jam pulang kerja permintaan melonjak, dan platform cloud RodaKita otomatis menambah kapasitas server, lalu menguranginya setelah permintaan mereda. Pengguna lama enggan berpindah karena riwayat perjalanan dan poin loyalitas mereka tersimpan di aplikasi.
>
> **a.** Analisis lima kekuatan kompetitif Porter.
> **b.** Strategi generik apa yang cocok?
> **c.** Karakteristik cloud apa yang tergambar, dan faktor apa yang membuat pengguna enggan pindah?

**Jawaban model:**

**a.**
| Kekuatan | Fakta kasus |
|---|---|
| Threat of new entrants | Banyak startup masuk tanpa armada sendiri |
| Bargaining power of customers | Penumpang membandingkan tarif dengan mudah |
| Traditional competitors | Taksi konvensional dan aplikasi sejenis bersaing |
| Threat of substitutes | Transportasi lain yang memenuhi kebutuhan serupa |
| Bargaining power of suppliers | Rendah-sedang; pengemudi bisa pindah platform (jika dikaitkan di kasus) |

**b.** Strategi: *product differentiation* (fitur dan layanan unik) dan *customer and supplier intimacy* (personalisasi dan program loyalitas). *Low-cost leadership* sulit karena pesaing mudah meniru tarif.

**c.** Cloud yang tergambar adalah **rapid elasticity**: kapasitas naik dan turun otomatis mengikuti permintaan. Platform seperti ini juga memakai **measured service** (bayar sesuai pemakaian). Faktor yang membuat pengguna enggan berpindah adalah **switching costs** (riwayat dan poin akan hilang). Kombinasi layanan andal dan switching costs memperkuat posisi kompetitif RodaKita.

---

### Kasus 4: CuacaKu (Etika dan Privasi)

> **CuacaKu**, aplikasi prakiraan cuaca, melacak lokasi pengguna secara diam-diam meski aplikasi tidak dibuka, lalu menjual data ke pihak ketiga. Praktik itu hanya "diungkapkan" dalam syarat dan ketentuan 40 halaman. Pengguna di Uni Eropa melihat kotak persetujuan yang sudah tercentang sejak awal. Perusahaan berbasis di Amerika Serikat.
>
> **a.** Prinsip FIP mana yang dilanggar?
> **b.** Nilai praktik persetujuan itu dengan opt-in dan opt-out serta GDPR.
> **c.** Lakukan analisis etika singkat dan sebutkan satu prinsip etika yang relevan.

**Jawaban model:**

**a.**
- *Notice/Awareness*: praktik pengumpulan data harus diungkapkan **jelas dan dipahami** sebelum pengumpulan, bukan disembunyikan di dokumen panjang. Ini pelanggaran paling jelas.
- *Choice/Consent*: pengguna tidak diberi pilihan nyata atas penggunaan datanya.
- Juga *Enforcement* bila tidak ada mekanisme sanksi yang efektif.

**b.** Kotak yang sudah tercentang adalah **opt-out** (default boleh mengumpulkan sampai pengguna menolak). **GDPR mewajibkan opt-in** (default dilarang mengumpulkan sampai individu menyetujui secara aktif). GDPR berlaku bagi organisasi mana pun yang memproses data warga UE, termasuk perusahaan AS, jadi praktik ini melanggar GDPR dan berisiko denda (hingga 4% pendapatan global menurut rangkuman).

**c.** Analisis lima langkah:
1. Fakta: CuacaKu melacak lokasi diam-diam dan menjual data.
2. Konflik: keuntungan bisnis versus privasi pengguna.
3. Stakeholder: pengguna, perusahaan, pihak ketiga, regulator.
4. Opsi: tetap seperti sekarang, opt-in yang jelas, atau tidak menjual data.
5. Konsekuensi: opt-in menjaga kepercayaan dan kepatuhan; praktik sekarang berisiko sanksi dan reputasi.
**Prinsip:** *Golden Rule* (perusahaan sendiri tidak ingin lokasinya dilacak diam-diam) atau *Kant's Categorical Imperative*. Dimensi moral terkait: *information rights and obligations*.

---

### Kasus 5: Bank Sentosa (Infrastruktur, Cloud, BYOD, TCO)

> **Bank Sentosa** menjaga sistem inti transaksi di infrastruktur miliknya demi kepatuhan dan keamanan, tetapi pada akhir kuartal beban melonjak. Tim pengembang ingin membangun aplikasi sendiri tanpa mengurus server dan sistem operasi. Banyak karyawan memakai ponsel pribadi untuk bekerja, dan beberapa ponsel pernah hilang. Manajer TI hendak membeli server termurah dan hanya membandingkan harga beli.
>
> **a.** Model deployment dan model layanan cloud apa yang tepat?
> **b.** Solusi untuk ponsel pribadi karyawan.
> **c.** Mengapa membandingkan harga beli saja berisiko?

**Jawaban model:**

**a.** *Deployment:* **hybrid cloud**: sistem inti tetap di infrastruktur sendiri (kepatuhan dan keamanan), kapasitas tambahan saat akhir kuartal dari cloud publik. Bank juga dapat mempertimbangkan *industry cloud platform* yang dirancang untuk kepatuhan sektor keuangan. *Layanan:* tim pengembang cocok memakai **PaaS** (contoh Microsoft Azure) karena mendapat tools dan infrastruktur untuk membangun aplikasi sendiri tanpa mengelola server dan OS.

**b.** Praktik ini disebut **BYOD** dan bagian dari *consumerization of IT*. Risikonya kehilangan, pencurian, dan akses tidak sah. Solusi: **Mobile Device Management (MDM)** untuk memantau, mengamankan, memperbarui aplikasi, dan **remote wipe** pada ponsel yang hilang, ditambah kebijakan keamanan yang mencakup perangkat seluler.

**c.** Menurut konsep **TCO**, biaya akuisisi hardware dan software hanya **sekitar 20%** dari TCO. Sisanya instalasi, pelatihan, dukungan, pemeliharaan, **downtime**, serta ruang dan energi. Server termurah bisa lebih mahal dalam jangka panjang bila dukungan buruk atau boros energi. Keputusan harus berdasarkan TCO.

---

### Kasus 6: PT Tambang Karya (IoT dan Nirkabel)

> **PT Tambang Karya** mengoperasikan tambang bawah tanah. Perusahaan ingin: melacak lokasi pekerja dan alat berat tanpa harus dipindai satu per satu; memantau suhu dan kadar gas di ratusan titik; menyediakan konektivitas bawah tanah yang andal dengan latensi rendah untuk kendaraan otomatis; dan menganalisis sebagian data langsung di lokasi.
>
> **a.** Teknologi nirkabel apa yang cocok untuk tiap kebutuhan?
> **b.** Mengapa 5G privat bisa lebih baik dari Wi-Fi?
> **c.** Isu etis apa yang muncul?

**Jawaban model:**

**a.**
| Kebutuhan | Teknologi |
|---|---|
| Melacak pekerja dan alat tanpa pemindaian satu per satu | **RFID** (tag mikrocip, terbaca tanpa line-of-sight) |
| Memantau suhu dan gas di ratusan titik | **WSN** (ratusan hingga ribuan node nirkabel) |
| Konektivitas andal, latensi rendah, kendaraan otomatis | **5G** (privat) atau Wi-Fi bawah tanah |
| Analisis di lokasi | **Edge computing** (proses dekat sumber, latensi rendah) |
| Data sensor dikirim untuk dianalisis | **IoT** |

**b.** **5G privat** didedikasikan untuk satu organisasi, memiliki **latensi lebih rendah, kapasitas lebih besar, dan keamanan berbasis SIM** dibanding Wi-Fi (contoh Cleveland Clinic). Cocok untuk lingkungan kritis seperti tambang.

**c.** Pelacakan pekerja memunculkan dilema **privasi vs keselamatan dan efisiensi**. Terkait FIP: pekerja harus mendapat *notice/awareness* dan data harus dijaga (*security*). Dimensi moral: *information rights and obligations*. Rekomendasi: kebijakan transparan, batasi data pada kebutuhan keselamatan.

---

### Kasus 7: LogistikPrima (Jaringan dan Kolaborasi)

> **LogistikPrima** memiliki kantor pusat, lima kantor cabang di kota berbeda, dan gudang. Biaya telepon antarkantor tinggi. Staf penjualan sering bekerja dari rumah dan butuh akses aman ke sistem internal. Pemasok perlu memeriksa jadwal pesanan tanpa melihat data internal lain. Kantor pusat membeli perangkat yang hanya meneruskan data ke komputer tujuan.
>
> **a.** Jenis jaringan apa yang dipakai di tiap lokasi dan antar kota?
> **b.** Teknologi apa untuk telepon, kerja dari rumah, dan akses pemasok?
> **c.** Perangkat apa yang dibeli kantor pusat?

**Jawaban model:**

**a.** Di tiap kantor atau gedung: **LAN** (hingga 500 m). Jika beberapa gedung dalam satu kompleks: **CAN**. Antar kota: **MAN** untuk dalam satu kota atau **WAN** untuk antarkota, dan **Internet adalah WAN terluas**.

**b.**
- *Telepon:* **VoIP** (suara didigitalkan menjadi paket lewat jaringan IP) menurunkan biaya jangka panjang; **unified communications** menyatukan suara, data, IM, email, dan konferensi.
- *Kerja dari rumah:* **VPN** (jaringan privat terenkripsi dengan tunneling), jauh lebih murah dari jaringan privat khusus.
- *Pemasok:* **extranet**, bagian sistem yang hanya dapat diakses pemasok terotorisasi, mendukung integrasi **SCM**. Karyawan memakai **intranet**.

**c.** **Switch**: meneruskan data hanya ke tujuan spesifik (hub mengirim ke semua). Untuk menghubungkan ke Internet atau antarjaringan dibutuhkan **router**.

---

### Kasus 8: TalentKu (Etika AI)

> **TalentKu** memakai AI untuk menyaring kandidat kerja. AI dilatih dari data historis promosi yang mencerminkan bias gender, sehingga lebih sedikit kandidat perempuan lolos. Manajemen berdalih "kami hanya mengikuti data". Kandidat yang ditolak tidak mendapat alasan dan tidak ada jalur banding. Tidak jelas pihak mana yang bertanggung jawab: tim data, vendor, atau HR.
>
> **a.** Prinsip etika mana yang paling tepat untuk menyatakan praktik ini salah?
> **b.** Terapkan konsep responsibility, accountability, liability, dan due process.
> **c.** Dimensi moral apa dan apa rekomendasinya?

**Jawaban model:**

**a.** **Kant's Categorical Imperative**: jika suatu tindakan salah bila dilakukan oleh semua orang, ia juga salah bila dilakukan oleh satu pihak. Diskriminasi gender tidak dapat dibenarkan secara universal. Dalih "mengikuti data" tidak sah karena data historis sendiri bias.

**b.**
| Konsep | Penerapan |
|---|---|
| **Responsibility** | Perusahaan harus menerima konsekuensi keputusan memakai AI ini |
| **Accountability** | Tidak ada mekanisme jelas yang menentukan siapa yang bertindak (tim data, vendor, HR) |
| **Liability** | Kandidat yang dirugikan dapat menuntut ganti rugi, perusahaan berisiko hukum |
| **Due process** | Kandidat berhak tahu alasan dan dapat banding; di kasus tidak ada |

**c.** Dimensi moral: **accountability and control** dan **system quality** (kualitas data pelatihan); juga dampak sosial berupa *algorithmic bias*. Rekomendasi: audit algoritma, perbaiki data pelatihan (data quality), tetapkan penanggung jawab yang jelas (data governance), tinjauan manusia pada keputusan akhir, dan sediakan jalur banding. Regulasi seperti **EU AI Act** mengatur AI berdampingan dengan GDPR.

---

### Kasus 9: Konsultan Nusa (Struktur, KM, Kolaborasi)

> **Konsultan Nusa** membentuk tim proyek jangka pendek yang fleksibel untuk tiap klien. Keahlian terbaik ada di kepala konsultan senior dan tidak pernah didokumentasikan. Anggota tim tersebar di empat kota dengan jam kerja berbeda. Rapat video yang berlebihan membuat banyak anggota kelelahan.
>
> **a.** Struktur organisasi menurut Mintzberg?
> **b.** Bagaimana mengelola pengetahuan senior?
> **c.** Tool dan praktik kolaborasi apa yang tepat?

**Jawaban model:**

**a.** **Adhocracy**: tim task-force jangka pendek yang fleksibel (contoh firma konsultan). Jika organisasi sangat bergantung pada keahlian profesional dengan otoritas terdesentralisasi, bisa juga mirip **professional bureaucracy**, tetapi ciri tim sementara lebih sesuai adhocracy.

**b.** Pengetahuan senior adalah **tacit knowledge** (tidak terdokumentasi). Perlu diubah menjadi **explicit knowledge** lewat **Knowledge Management Systems**: *enterprise-wide KM systems* (wiki internal, repositori, LMS) dengan *taxonomy* agar setiap objek pengetahuan ditag dan mudah ditemukan; dukungan budaya berbagi seperti pada kasus Sanofi Pasteur.

**c.** Tim bekerja di **waktu berbeda dan tempat berbeda**, sehingga masuk kuadran **communication and coordination** (email, wiki, workflow). Rapat sinkron memakai **virtual meeting systems** (Zoom). Untuk kerja bersama dokumen: **cloud collaboration** (Google Drive) atau **collaboration platforms** (Teams + SharePoint). Mengatasi **Zoom fatigue**: hari bebas rapat, tools asinkron, kamera opsional.

---

## D. Kerangka Jawaban untuk Kasus dari Bukumu

Kasus berikut disebut di rangkumanmu. Detailnya terbatas pada yang ada di rangkuman; lengkapi dengan slide dosen.

| Kasus | Masalah | Solusi/teknologi | Konsep yang dikaitkan |
|---|---|---|---|
| **Sanofi Pasteur** (Bab 2) | Proses top-down kaku, tenaga kerja tersebar, tacit knowledge terisolasi | Strategi berbagi pengetahuan, redesain proses, ubah budaya, **Microsoft Yammer** | Tacit → explicit, KMS, aset komplementer |
| **Charlotte Hornets** (Bab 5-6) | Data penggemar terisolasi, teknologi usang | **SAP HANA, data warehouse, FanTracker** | Data warehouse, BI, kualitas data |
| **PeroxyChem** (Bab 4-5) | Kehilangan infrastruktur TI karena divestasi; waktu, dana, staf terbatas | **IBM-managed cloud**, **SAP**, outsourcing | Service platform, cloud, outsourcing |
| **NFL dan AWS** (Bab 2, 7) | Butuh data performa dan pencegahan cedera | **RFID**, sensor IoT, *Digital Athlete* | IoT, RFID, keputusan strategi dan kesehatan |
| **Dundee Precious Metals** (Bab 7) | Konektivitas dan pelacakan di tambang bawah tanah | **Wi-Fi bawah tanah dan RFID** | Jaringan nirkabel, IoT, keselamatan |
| **Spotify** (Bab 3) | Persaingan streaming; podcast >$1 miliar gagal karena formula sukses berbeda | **AI DJ, Discover Weekly**, hiper-personalisasi | Keunggulan kompetitif lewat AI, tantangan strategi, product differentiation |
| **PepsiCo Doritos Silent** (Bab 3) | Suara kunyahan mengganggu mikrofon gamer | AI/ML menghilangkan suara kunyahan | Product differentiation |
| **Meta** (Bab 4) | Cambridge Analytica (2018), denda FTC $5 miliar (2019), denda GDPR €1,2 miliar (2023) | Kepatuhan privasi | Information rights, FIP, GDPR, liabilitas |
| **QRyde** (Bab 5) | Kebutuhan infrastruktur skalabel | Migrasi ke **Oracle Cloud** | Cloud, scalability, TCO |
| **CloudCall** (Bab 5) | Kebutuhan keterampilan cloud | Pelatihan **AWS** | Karier, aset manusia |
| **RFDS** (Bab 6) | Pengelolaan data | **Oracle Autonomous Database** | DBMS, cloud database |
| **Clearview AI** (Bab 6) | Database wajah, risiko privasi dan bias akurasi | Database wajah berbasis AI | Privasi, bias, etika |
| **Unilever** (Bab 6) | Transparansi rantai pasok minyak sawit | **Blockchain** (Green Token) | Blockchain, rantai pasok |
| **Keurig** (Bab 6) | Data tidak konsisten | **Master data management** | Kualitas data, data governance |
| **Crayola** (Bab 3) | Pasar krayon tradisional | Transformasi ke alat kreatif digital (iMarker, Color Studio HD) | Disruptive technology, model bisnis baru |

**Template jawaban untuk kasus bukumu:** (1) ringkas masalah dengan 2 fakta, (2) sebut konsep Bab yang cocok, (3) jelaskan solusi dan mengapa solusi itu efektif, (4) tutup dengan pelajaran manajerial (misal "teknologi harus dibarengi perubahan proses dan budaya").

---

## E. Kasus Latihan Mandiri (Coba Jawab Sendiri)

**Kasus A (Bab 2 dan 6):** Sebuah produsen memiliki sistem terpisah untuk penjualan, akuntansi, dan produksi. Pesanan besar tertunda berhari-hari karena persetujuan kredit dilakukan manual. Manajer pabrik meminta laporan ringkasan penjualan aktual vs rencana per wilayah, sedangkan direktur ingin dashboard satu layar dengan data pesaing. Jawab: (a) proses bisnis dan bagaimana TI mengubahnya, (b) sistem enterprise yang cocok, (c) sistem untuk manajer pabrik dan direktur, (d) masalah basis data yang mungkin terjadi.

**Kasus B (Bab 3 dan 4):** Sebuah platform e-commerce dikritik karena memakai cookies pihak ketiga untuk melacak pengguna lintas situs, tetapi pengguna merasa nyaman dengan iklan relevan. Jawab: (a) FIP dan opt-in vs opt-out, (b) analisis etika dengan dua prinsip yang berbeda, (c) strategi kompetitif apa yang bisa dipakai tanpa melanggar privasi.

**Kasus C (Bab 5 dan 7):** Sebuah sekolah ingin memindahkan sistem ke cloud, menyediakan Wi-Fi di seluruh kampus, dan mengizinkan siswa membawa tablet pribadi. Jawab: (a) model cloud, (b) jenis jaringan dan perangkat, (c) risiko BYOD dan solusi MDM, (d) pertimbangan TCO.

**Kasus D (Bab 1):** Dua perusahaan ritel membeli sistem analitik identik; hanya satu yang berhasil. Jawab dengan aset komplementer, tiga dimensi SI, dan perspektif sociotechnical.

---

## F. Checklist Sebelum Mengumpulkan

1. Semua bagian soal (a, b, c, ...) terjawab dan berlabel.
2. Setiap konsep **dikaitkan dengan fakta di kasus** (bukan hanya definisi).
3. Ada istilah materi dalam bahasa Inggris dan Indonesia.
4. Ada **teknologi dan perubahan organisasi/manajemen** dalam rekomendasi.
5. Ada **kesimpulan** satu kalimat.
6. Jika waktu habis: tulis konsep kunci per bagian dalam poin bernomor, lengkapi nanti.
7. Jangan membuat asumsi baru yang bertentangan dengan fakta di kasus.
