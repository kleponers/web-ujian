# Bab 7: Telekomunikasi, Internet, dan Teknologi Nirkabel (Catatan Lengkap)

**Sumber:** Rangkuman Bab 1-7 yang kamu kirim, ditambah penjelasan umum buku teks SIM. Bagian bertanda **(tambahan umum)** tidak ada di rangkumanmu, jadi cocokkan dengan slide dosen sebelum menghafal.

**Fokus hafalan menurut rangkumanmu:** perangkat jaringan, jenis jaringan menurut jangkauan, TCP/IP, DNS, dan pasangan standar nirkabel dengan jangkauannya.

**Daftar isi**

1. Komponen jaringan
2. Teknologi jaringan digital
3. Jenis jaringan menurut jangkauan
4. Internet
5. Layanan Internet untuk bisnis
6. Web
7. Standar dan teknologi nirkabel
8. Karier dan kasus
9. Pembeda istilah yang menjebak
10. Skenario soal tipikal
11. Uji diri (dengan jawaban)

---

## 1. Komponen Jaringan

Jaringan sederhana terdiri dari komputer, perangkat penghubung, media transmisi, dan software pengelola.

| Komponen | Fungsi | Kata kunci soal |
| --- | --- | --- |
| **NIC** (Network Interface Card) | Menghubungkan **tiap komputer** ke jaringan | "kartu", "tiap komputer" |
| **NOS** (Network Operating System) | Software yang **merutekan dan mengelola** komunikasi dan sumber daya jaringan | "software", "mengelola" |
| **Hub** | Mengirim paket ke **semua** perangkat yang terhubung | "ke semua" |
| **Switch** | Lebih cerdas dari hub; meneruskan data **hanya ke tujuan spesifik** | "hanya ke tujuan" |
| **Router** | Merutekan paket **antarjaringan** (misal ke Internet) | "antarjaringan", "ke Internet" |
| **SDN** (Software-Defined Networking) | Kontrol jaringan dikelola oleh **satu program pusat** | "program pusat" |
| **Modem** | Mengubah sinyal **digital menjadi analog** dan sebaliknya | "digital ↔ analog" |

**Soal tipikal kisi-kisi 2023:** fungsi switch atau hub = **mengatur lalu lintas data di jaringan**.

**Cara ingat:** hub = pengeras suara (semua dengar), switch = telepon langsung ke satu orang, router = gerbang antarkota.

**(tambahan umum)**

- Komponen dasar jaringan: client, server, NIC, media koneksi, NOS, hub/switch, router.
- *Wireless access point* menghubungkan perangkat nirkabel ke jaringan kabel.

---

## 2. Teknologi Jaringan Digital

### 2.1 Client/server computing

Menggantikan komputasi mainframe tersentralisasi. Beban kerja dibagi antara client (pengguna) dan server (penyedia layanan).

### 2.2 Packet switching

- Pesan **dipecah menjadi paket bernomor**.
- Paket dikirim lewat **jalur yang berbeda-beda**.
- Di tujuan, paket **disusun ulang**.
- Keuntungan: jalur jaringan dipakai efisien dan tidak ada satu jalur khusus yang dikuasai satu komunikasi.

### 2.3 TCP/IP

| Bagian | Tugas |
| --- | --- |
| **TCP** (Transmission Control Protocol) | Menetapkan koneksi dan **memastikan paket terkirim berurutan** dan lengkap |
| **IP** (Internet Protocol) | Mengurus **pengalamatan dan pengiriman** paket |

- Dikembangkan oleh **DARPA** pada awal 1970-an.
- Standar yang umumnya dipakai untuk **menghubungkan jaringan ke jaringan lain** (kisi-kisi 2023). Pada evolusi infrastruktur, TCP/IP menandai **era enterprise computing**.
- **Protokol** = seperangkat aturan komunikasi antar perangkat.

**Empat layer TCP/IP:**

| Layer | Contoh/fungsi |
| --- | --- |
| **Application** | HTTP dan protokol aplikasi lain |
| **Transport** | TCP |
| **Internet** | IP |
| **Network Interface** | Koneksi fisik dan akses jaringan |

### 2.4 Sinyal analog vs digital

| Analog | Digital |
| --- | --- |
| Gelombang berkelanjutan | Pulsa biner 0 dan 1 |
| Telepon tradisional | Komputer |

Modem menerjemahkan di antara keduanya.

**(tambahan umum)** Topologi jaringan: **star** (semua terhubung ke perangkat pusat), **bus** (satu jalur utama), **ring** (melingkar).

---

## 3. Jenis Jaringan Menurut Jangkauan

| Jenis | Kepanjangan | Jangkauan | Contoh |
| --- | --- | --- | --- |
| **LAN** | Local Area Network | Hingga **500 meter** | Kantor, lantai gedung |
| **CAN** | Campus Area Network | Hingga **1.000 meter** | Kampus |
| **MAN** | Metropolitan Area Network | **Kota** atau wilayah metropolitan | Jaringan kota |
| **WAN** | Wide Area Network | **Regional, transkontinental, global** | **Internet adalah WAN terluas** |

**Tipe LAN:**

- **Client/server:** ada server terpisah.
- **Peer-to-peer:** jaringan kecil, **10 pengguna atau kurang**, tanpa server terpisah.
- **Ethernet** = standar LAN dominan.

**Media transmisi:**

| Media | Ciri |
| --- | --- |
| **Twisted copper wire** | Kabel tembaga berpilin (telepon, LAN lama) |
| **Coaxial cable** | Kabel koaksial (TV kabel) |
| **Fiber-optic** | Cahaya laser, **bandwidth tertinggi** |
| **Wireless** | Gelombang radio, microwave, satelit |

**Bandwidth** adalah **kapasitas saluran** (analogi: **lebar selang air**), **bukan** kecepatan aliran. Diukur dalam bit per detik (bps, Kbps, Mbps, Gbps).

**Pola soal:** "Jaringan yang menghubungkan beberapa gedung di satu kampus" → CAN. "Jaringan terluas di dunia" → Internet (WAN).

---

## 4. Internet

### 4.1 Sejarah dan kepemilikan

- Bermula **awal 1970-an** dari proyek **Departemen Pertahanan AS**.
- **Tidak ada satu pihak yang memiliki** Internet.

### 4.2 Lembaga pengelola

| Lembaga | Peran |
| --- | --- |
| **IAB** (Internet Architecture Board) | Menetapkan **struktur keseluruhan** Internet |
| **ICANN** | Mengelola **sistem nama domain (DNS)** |
| **W3C** (World Wide Web Consortium) | Menetapkan standar **HTML dan pemrograman web** |

### 4.3 Pengalamatan

| Konsep | Arti |
| --- | --- |
| **IP address** | Alamat numerik **unik** tiap perangkat |
| **IPv4** | 32-bit, empat angka dipisah titik; **alamat mulai habis** |
| **IPv6** | 128-bit, jumlah alamat **jauh lebih besar** |
| **Domain name** | Representasi alamat IP dalam **bahasa alami** (mudah diingat) |
| **DNS** | **Sistem server hierarkis** yang mengonversi nama domain ke alamat IP |

**(tambahan umum)** Contoh IPv4: 207.46.250.119. Struktur nama domain: *top-level domain* (.com, .org, .edu, .gov, .id untuk Indonesia), lalu *second-level domain*.

### 4.4 ISP bertingkat

| Tier | Peran |
| --- | --- |
| **Tier 1** | **Backbone global** |
| **Tier 2** | Jaringan **regional** |
| **Tier 3** | Melayani **last mile** ke konsumen |

### 4.5 Jenis koneksi Internet

| Koneksi | Ciri |
| --- | --- |
| **DSL** | Lewat jalur telepon |
| **Kabel koaksial** | Lewat jaringan TV kabel |
| **T1** | Saluran sewa khusus, **1,54 Mbps** |
| **T3** | Saluran sewa khusus, **45 Mbps** |
| **Satelit** | Contoh: **Starlink** |

**(tambahan umum)** Fiber-to-the-home dan *net neutrality* (perlakuan setara terhadap semua lalu lintas data) sering dibahas bersama topik ini. **Internet2** adalah jaringan riset berkecepatan tinggi.

---

## 5. Layanan Internet untuk Bisnis

| Layanan | Penjelasan |
| --- | --- |
| **Email** | Protokol: **SMTP** (mengirim), **POP3** dan **IMAP** (menerima/mengakses) |
| **Instant messaging (IM)** | Chat real time; versi perusahaan: **Teams, Slack** |
| **VoIP** | Panggilan suara **didigitalkan menjadi paket** lewat jaringan IP; **menurunkan biaya jangka panjang** |
| **Unified communications** | Menyatukan **suara, data, IM, email, dan konferensi** |
| **VPN** (Virtual Private Network) | Jaringan privat **terenkripsi** dalam jaringan publik (**tunneling**); jauh lebih murah dari jaringan privat khusus |

**Isu etis:** pemantauan aktivitas online karyawan dan privasi (nyambung ke Bab 4: dilema pemantauan karyawan dan prinsip FIP).

**(tambahan umum)** Layanan lain: FTP (transfer file), *telnet*, *videoconferencing* dan *telepresence* (lihat Zoom fatigue pada Bab 2).

---

## 6. Web

### 6.1 Konsep dasar

| Istilah | Arti |
| --- | --- |
| **Web page** | Halaman berformat **HTML** dengan **hyperlink** |
| **Website** | Kumpulan halaman web tertaut ke satu **homepage** |
| **HTTP** | Protokol **transfer** halaman web |
| **URL** | Alamat lengkap: **protokol, domain, path, nama file** |
| **Web server** | Software penyaji halaman: **Microsoft IIS dan Apache** |

**Contoh URL:** `http://www.contoh.com/buku/index.html` → protokol = http, domain = [www.contoh.com](http://www.contoh.com), path = /buku/, file = index.html.

### 6.2 Deep web dan dark web

| Istilah | Arti |
| --- | --- |
| **Deep web** | Halaman **proprietary** (di balik login, tidak diindeks mesin pencari umum) |
| **Dark web** | **Sengaja disembunyikan**, sering dipakai untuk aktivitas ilegal |

### 6.3 Mesin pencari

- **Google** (PageRank, **1998**) menguasai **lebih dari 90%** pencarian.
- **SEM** (Search Engine Marketing): iklan **sponsored links**, dibayar **per klik**.
- **SEO** (Search Engine Optimization): meningkatkan **peringkat organik** (tanpa bayar iklan).

| Jenis pencarian | Ciri |
| --- | --- |
| **Semantic search** | Memahami **makna** kueri lewat NLP |
| **Predictive search** | **Menebak maksud** saat mengetik |
| **Visual search** | Memakai **gambar** |
| **Voice search** | Memakai **suara** |

### 6.4 Perkembangan web

- **Blog dan RSS**, **wiki**, **social networks**.
- Masa depan web: **Internet2, metaverse, Web3, IoT**.
- **Web3:** terdesentralisasi, berbasis **blockchain** (nyambung ke Bab 6).
- **Kasus AI dan pencarian:** *generative AI* bersifat generatif dan **tidak transparan**; risikonya **halusinasi, bias, dan hilangnya traffic penerbit**.

**(tambahan umum)** *Web 2.0*: web interaktif dan sosial (blog, wiki, jejaring sosial). *Web 3.0* sering dikaitkan dengan web semantik.

---

## 7. Standar dan Teknologi Nirkabel

### 7.1 Tabel standar (hafalkan pasangan standar dan jangkauan)

| Teknologi | Standar IEEE | Jangkauan dan ciri |
| --- | --- | --- |
| **Bluetooth (PAN)** | **802.15** | Jarak dekat, sekitar **10 meter**, hingga **7 perangkat** |
| **Wi-Fi (WLAN)** | **802.11** | Dari 802.11b hingga **Wi-Fi 6 (802.11ax)**; akses lewat **access point** dan **hotspot** |
| **WiMax** | **802.16** | Hingga **31 mil**, mengatasi keterbatasan jangkauan Wi-Fi |

**Cara ingat angka:** Bluetooth 15 (jarak 10 m), Wi-Fi 11, WiMax 16.

### 7.2 Generasi seluler

| Generasi | Kecepatan dan ciri |
| --- | --- |
| **3G** | **144 Kbps sampai 2 Mbps**; sudah **dihentikan** operator besar AS |
| **4G** | Hingga **100 Mbps** unduh |
| **5G** | **Rentang gigabit**, latensi rendah, mendukung **kendaraan otonom, smart city, IoT** |
| **6G** | R&D sejak **2020**, target latensi **1 mikrodetik**, belum muncul sebelum **2030** |

### 7.3 Teknologi nirkabel jarak dekat dan sensor

| Teknologi | Penjelasan | Contoh |
| --- | --- | --- |
| **RFID** | **Tag mikrocip** mengirim sinyal radio ke **reader**, **tanpa line-of-sight** | **Walmart**, **NFL Next Gen Stats** |
| **NFC** | Jarak **beberapa sentimeter** | Pembayaran **tap-and-go** |
| **WSN** (Wireless Sensor Networks) | **Ratusan hingga ribuan node** nirkabel yang memantau lingkungan fisik | Pemantauan lingkungan |
| **IoT** | Mesin dan sensor **mengirim data lewat Internet** untuk dianalisis | Sensor industri |

**Pembeda RFID vs barcode (tambahan umum):** barcode butuh dipindai langsung (line-of-sight); RFID tidak.

### 7.4 5G privat

Contoh: **Cleveland Clinic**. Keunggulan dibanding Wi-Fi: **dedikasi untuk satu organisasi, latensi lebih rendah, kapasitas lebih besar, dan keamanan berbasis SIM**.

### 7.5 Hubungan dengan bab lain

- **Edge computing** (Bab 5): latensi rendah butuh 5G dan pemrosesan dekat sumber.
- **RFID NFL** menyambung dengan kasus NFL di Bab 2 (Next Gen Stats, IoT).
- **BYOD dan keamanan nirkabel** menyambung dengan kebijakan keamanan perangkat seluler.

---

## 8. Karier dan Kasus

### 8.1 Karier: Network Specialist

- Gaji entry sekitar **49.560 sampai 80.600 dolar**; senior **80.600 sampai 130.830 dolar**.
- Butuh sertifikasi **CompTIA, Microsoft, atau Cisco**.

### 8.2 Kasus

| Kasus | Teknologi | Pelajaran |
| --- | --- | --- |
| **NFL dan AWS** | **RFID**, *Digital Athlete* | Data sensor atlet untuk strategi dan pencegahan cedera |
| **Dundee Precious Metals** | **Wi-Fi bawah tanah** dan **RFID** | Konektivitas di tambang untuk melacak pekerja dan peralatan |
| Kasus AI dan pencarian | Generative AI | Risiko halusinasi, bias, hilangnya traffic penerbit |

---

## 9. Pembeda Istilah yang Menjebak (Bab 7)

| Pasangan | Pembedanya |
| --- | --- |
| **Hub vs switch vs router** | Hub kirim ke **semua**, switch ke **tujuan spesifik**, router **antarjaringan** |
| **LAN vs CAN vs MAN vs WAN** | **500 m**, **1.000 m**, **kota**, **regional atau global** |
| **TCP vs IP** | TCP = **koneksi dan urutan paket**; IP = **pengalamatan dan pengiriman** |
| **IPv4 vs IPv6** | **32-bit** (mulai habis) vs **128-bit** |
| **Domain name vs IP address vs DNS** | Nama mudah diingat; alamat numerik; sistem yang **menerjemahkan** keduanya |
| **IAB vs ICANN vs W3C** | Struktur Internet; **DNS**; **standar HTML dan web** |
| **Analog vs digital** | Gelombang berkelanjutan vs pulsa biner 0 dan 1 |
| **Bandwidth vs kecepatan** | Bandwidth = **kapasitas**, bukan kecepatan |
| **SEM vs SEO** | SEM = **iklan berbayar per klik**; SEO = **peringkat organik** |
| **Deep web vs dark web** | Deep = **proprietary**; dark = **sengaja disembunyikan** |
| **Semantic vs predictive vs visual vs voice search** | **Makna kueri** vs **tebak maksud** vs **gambar** vs **suara** |
| **Bluetooth vs Wi-Fi vs WiMax** | **802.15 (\~10 m)** vs **802.11** vs **802.16 (hingga 31 mil)** |
| **RFID vs NFC** | RFID = tag dan reader tanpa line-of-sight; NFC = **beberapa cm**, pembayaran |
| **3G vs 4G vs 5G vs 6G** | Hingga 2 Mbps; hingga 100 Mbps; gigabit; target 1 mikrodetik |
| **LAN client/server vs peer-to-peer** | Ada server; ≤10 pengguna tanpa server |
| **VPN vs jaringan privat khusus** | VPN terenkripsi di jaringan publik, **jauh lebih murah** |
| **Intranet vs extranet (Bab 2)** | Karyawan internal vs mitra terotorisasi |
| **Packet switching vs sirkuit khusus** | Paket lewat jalur berbeda, disusun ulang di tujuan |

---

## 10. Skenario Soal Tipikal

| Skenario | Jawaban |
| --- | --- |
| Perangkat yang hanya mengirim data ke komputer tujuan, bukan ke semua | **Switch** |
| Perangkat yang menghubungkan jaringan kantor ke Internet | **Router** |
| Jaringan beberapa gedung dalam satu kampus | **CAN** |
| Jaringan yang menghubungkan kota-kota antarbenua | **WAN** |
| Protokol yang memastikan paket sampai berurutan | **TCP** |
| Sistem yang mengubah `www.contoh.com` menjadi angka | **DNS** |
| Lembaga pengelola sistem nama domain | **ICANN** |
| Alamat 128-bit | **IPv6** |
| Karyawan di rumah mengakses jaringan kantor lewat terowongan terenkripsi | **VPN** |
| Panggilan suara dikirim sebagai paket data lewat Internet | **VoIP** |
| Menyatukan suara, data, email, IM, konferensi | **Unified communications** |
| Iklan sponsored links berbayar per klik | **SEM** |
| Memperbaiki halaman agar naik peringkat organik | **SEO** |
| Pencarian yang memahami makna kueri lewat NLP | **Semantic search** |
| Perangkat nirkabel jarak \~10 meter, hingga 7 perangkat | **Bluetooth (802.15)** |
| Jaringan nirkabel hingga 31 mil | **WiMax (802.16)** |
| Teknologi tap-and-go pada pembayaran | **NFC** |
| Tag mikrocip yang terbaca tanpa line-of-sight | **RFID** |
| Ribuan node nirkabel memantau lingkungan fisik | **WSN** |
| Rumah sakit butuh jaringan nirkabel dedikasi, latensi rendah, keamanan berbasis SIM | **5G privat** |
| Kendaraan otonom dan smart city butuh latensi rendah | **5G** |

---

## 11. Uji Diri (Jawaban di Bawah)

1. Apa beda hub dan switch?
2. Sebutkan jangkauan LAN dan CAN.
3. Apa tugas TCP dan IP?
4. Siapa yang mengelola DNS?
5. Berapa bit IPv4 dan IPv6?
6. Pasangkan: Bluetooth, Wi-Fi, WiMax dengan standar IEEE-nya.
7. Apa beda SEM dan SEO?
8. Apa beda deep web dan dark web?
9. Sebutkan tiga keunggulan 5G privat dibanding Wi-Fi.
10. Apa itu bandwidth dan apa analogi yang dipakai?
11. Sebutkan kecepatan T1 dan T3.
12. Apa risiko generative AI pada pencarian web?

**Jawaban:**

1. Hub mengirim ke semua perangkat; switch hanya ke tujuan spesifik.
2. LAN hingga 500 m; CAN hingga 1.000 m.
3. TCP menetapkan koneksi dan memastikan paket berurutan; IP mengurus pengalamatan dan pengiriman.
4. ICANN.
5. IPv4 32-bit; IPv6 128-bit.
6. Bluetooth 802.15; Wi-Fi 802.11; WiMax 802.16.
7. SEM iklan berbayar per klik; SEO meningkatkan peringkat organik.
8. Deep web = halaman proprietary; dark web = sengaja disembunyikan, sering untuk aktivitas ilegal.
9. Latensi lebih rendah, kapasitas lebih besar, keamanan berbasis SIM (dan dedikasi untuk satu organisasi).
10. Kapasitas saluran; lebar selang air (bukan kecepatan aliran).
11. T1 1,54 Mbps; T3 45 Mbps.
12. Halusinasi, bias, dan hilangnya traffic penerbit (serta kurang transparan).