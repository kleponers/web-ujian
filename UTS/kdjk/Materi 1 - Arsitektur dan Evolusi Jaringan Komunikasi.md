# Materi 1: Arsitektur dan Evolusi Jaringan Komunikasi

## 1. Pendahuluan dan Konsep Dasar Jaringan Komunikasi

Jaringan komunikasi merupakan tulang punggung utama pertukaran informasi global sekaligus infrastruktur strategis yang melandasi peradaban modern. Keberadaan jaringan ini memungkinkan interaksi, transmisi data, dan integrasi sistem secara terdistribusi di berbagai belahan dunia. Memahami arsitektur dan prinsip operasional jaringan komunikasi menjadi fundamen penting dalam mengevaluasi bagaimana informasi dialirkan, dikelola, dan dimanfaatkan oleh berbagai aplikasi modern saat ini.

### Definisi dan Elemen Kunci Jaringan Komunikasi

Secara mendasar, **Jaringan Komunikasi (*Communication Network*)** didefinisikan sebagai kesatuan peralatan (*hardware* dan *software*) serta fasilitas fisik yang bekerja sama untuk menyediakan layanan transfer informasi antar-pengguna di lokasi yang berbeda.

Dalam praktiknya, komputasi jaringan sering kali diwakili oleh simbol **awan (*cloud*)** karena seluruh kerumitan proses teknis di dalamnya bersifat tidak terlihat (*virtually invisible*) bagi pengguna akhir.

Ekosistem jaringan komunikasi dibangun di atas dua komponen utama:
1. **Peralatan (*Equipment*):** Perangkat keras dan perangkat lunak yang memproses serta mengarahkan lalu lintas data, meliputi router, server, switch, multiplexer, hub, dan modem.
2. **Fasilitas (*Facilities*):** Media transmisi fisik dan infrastruktur pendukung penggelaran jaringan, meliputi kabel tembaga (*copper wires*), kabel koaksial (*coaxial cables*), serat optik (*optical fiber*), saluran pipa/saluran kabel (*ducts, conduits*), serta tiang telepon (*telephone poles*).

---

### Hubungan Antara Layanan (*Services*) dan Aplikasi (*Applications*)

Dalam analisis arsitektur jaringan, terdapat perbedaan mendasar antara Layanan dan Aplikasi:

1. **Layanan (*Service*):** Merupakan kemampuan dasar transfer informasi (*basic information transfer capability*) yang disediakan oleh jaringan.
   - *Contoh:* Transfer blok informasi individu di Internet, transfer aliran bita yang andal (*reliable stream of bytes*), serta transfer sinyal suara secara seketika (*real-time transfer of a voice signal*).
2. **Aplikasi (*Application*):** Merupakan sistem atau program pengguna yang dibangun di atas layanan komunikasi tersebut.
   - *Contoh:* Surat elektronik (*E-mail*) dan penjelajahan Web dibangun di atas layanan *reliable stream service*, sedangkan mesin Fax dan modem dibangun di atas layanan telepon dasar.

> **Catatan Integrasi Modern:**  
> Aplikasi modern kerap mengolaborasikan beberapa jaringan sekaligus. Contoh nyata: **SMS (*Short Message Service*)**, yang memanfaatkan kombinasi antara layanan *Internet reliable stream service* dan sistem pesan teks telepon seluler.

#### Klasifikasi Ekosistem Aplikasi

| Kategori Aplikasi | Deskripsi Fungsi dan Contoh Implementasi Praktis |
| :--- | :--- |
| **Web Browsing** | Penarikan dan pengambilan informasi dari web server (*retrieval of information from web servers*). |
| **Peer-to-Peer (P2P)** | Pertukaran berkas terdistribusi antar-pengguna (Napster, Gnutella, Kazaa) dan komputasi kolektif seperti *Searching for ExtraTerrestrial Intelligence* (SETI). |
| **Streaming Audio & Video** | Pengiriman aliran data media audio dan video secara berkelanjutan dengan toleransi penundaan tertentu. |
| **Network Games** | Permainan interaktif berbasis jaringan yang membutuhkan interaksi dan komunikasi antar-pemain secara seketika. |
| **On-line Purchasing** | Transaksi perdagangan dan aktivitas pembelian barang/jasa secara daring yang aman. |
| **Text Messaging (SMS)** | Layanan pertukaran pesan teks pendek pada perangkat seluler dan PDA. |
| **Voice-over-Internet (VoIP)** | Transmisi komunikasi suara interaktif berbasis paket protokol IP. |

---

## 2. Fungsi Esensial dan Arsitektur Jaringan Komunikasi

Kompleksitas proses komunikasi data lintas jarak jauh menuntut adanya pembagian kerja yang terstruktur ke dalam area-area fungsional terpisah yang disebut **lapisan (*layers*)**. Arsitektur jaringan itu sendiri merupakan **rencana induk (*plan*)** yang menentukan secara spesifik bagaimana jaringan dibangun dan dioperasikan.

### 8 Fungsi Esensial Jaringan (*Essential Network Functions*)

Untuk menjalankan operasi transfer informasi secara sempurna, setiap jaringan komunikasi harus memenuhi 8 fungsi fundamental:
1. **Basic user service:** Layanan utama atau kombinasi layanan dasar yang disediakan oleh jaringan kepada pengguna akhir.
2. **Switching approach:** Metode atau mekanisme yang digunakan untuk memindahkan aliran informasi antar-saluran komunikasi di dalam jaringan.
3. **Terminal:** Sistem ujung (*end system*) atau perangkat terminal yang terhubung secara langsung ke jaringan.
4. **Information representation:** Format atau struktur representasi data/informasi yang ditangani dan ditransmisikan oleh jaringan.
5. **Transmission system:** Sarana fisik dan teknis untuk memancarkan serta mentransmisikan informasi melintasi medium fisik.
6. **Addressing:** Mekanisme identifikasi berbasis aturan untuk menentukan titik-titik koneksi secara unik di dalam jaringan.
7. **Routing:** Metode analitis untuk menentukan rute atau jalur terbaik yang harus dilalui data saat melintasi jaringan.
8. **Multiplexing:** Teknik penggabungan beberapa aliran informasi independen agar dapat ditransmisikan secara bersamaan melintasi saluran koneksi terbagi (*shared connection lines*).

---

### Peran Switch vs. Multiplexer

* **Switch:**
  - Berfungsi menyediakan akses jaringan bagi sekelompok pengguna (*cluster of users*).
  - Melakukan 2 operasi utama:
    1. **Routing:** Menentukan titik keluar (*exit point*) terbaik bagi data.
    2. **Forwarding:** Memindahkan informasi secara fisik dari saluran masukan ke saluran keluaran.
* **Multiplexer:**
  - Berfungsi sebagai batang penghubung utama (*trunk*) yang menghubungkan antar-switch atau menyambungkan dua jaringan akses (*access networks*) guna meningkatkan efisiensi pemanfaatan saluran.

---

### Topologi Jaringan Hierarkis

* **Metropolitan Network:** Terdiri dari kumpulan sub-jaringan akses (*access subnetworks*, misalnya $a, b, c, d$) yang melayani area perkotaan.
* **National Network:** Terdiri dari beberapa sub-jaringan regional (*regional subnetworks*, misalnya $\alpha, \beta, \gamma$).
* *Hubungan:* Sebuah Metropolitan Network (misal: Metro A) menjadi bagian integral di dalam sub-jaringan regional tertentu (misal: regional $\alpha$).

---

## 3. Evolusi Jaringan Telegraf dan Telepon: Pembentukan Circuit Switching

### Jaringan Telegraf dan Operasi Store-and-Forward
* Telegraf merupakan bentuk awal jaringan digital yang menerapkan konsep **Message Switching**.
* Pada simpul jaringan (*network nodes*), diterapkan mekanisme **Store-and-Forward**:
  1. Pesan yang tiba dari suatu saluran didekode oleh operator.
  2. Langkah rute berikutnya (*next-hop*) ditentukan berdasarkan alamat tujuan (*destination address*).
  3. Pesan dibawa secara manual (*by hand*) ke saluran keluar yang sesuai dan disimpan (*stored*) hingga operator siap memancarkannya kembali (*next transmission*).

### Penemuan Telepon dan Mekanisme Signaling Awal
* **1875:** Alexander Graham Bell menemukan bahwa sinyal suara dapat ditransmisikan langsung dengan mengubah tekanan suara menjadi sinyal listrik analog, dan dipulihkan kembali oleh pengeras suara (*loudspeaker*). Hak paten diraih tahun 1876, dan Bell Telephone Company berdiri tahun 1877.
* **Signaling Awal:** Pertukaran sinyal kendali untuk memberi peringatan panggilan masuk (*flashing light*, *ringing devices*) dan informasi identitas pihak yang dipanggil (*called party information*) disampaikan secara lisan ke operator manusia.

---

### Masalah Skalabilitas Fisik (*The $N^2$ Problem*)

Jika $N$ pengguna ingin saling terhubung langsung tanpa sakelar terpusat (*mesh penuh*), jumlah saluran koneksi fisik yang dibutuhkan dirumuskan sebagai:

$$\text{Jumlah Koneksi} = \frac{N(N - 1)}{2}$$

* **Analisis Dampak:**
  - Untuk $N = 1000$ pengguna $\rightarrow \frac{1000 \times 999}{2} = 499.500$ koneksi fisik!
  - Sangat tidak efisien dan boros karena saluran tidak digunakan terus-menerus (*not always on*).
  - Terjadi penumpukan kabel yang sangat parah pada tiang-tiang telepon (*Telephone Pole Congestion*).

---

### Lahirnya Circuit Switching dan Automasi Strowger

* **1877 (Patchcord Panel Switch):** Menandai lahirnya **Circuit Switching**. Setiap pelanggan cukup memiliki 1 saluran ke Kantor Pusat (*Central Office / CO*). Operator menyambungkan sirkuit tertutup secara manual *on-demand*.
* **1888 (Strowger Switch):** Ditemukan oleh Almon Strowger. Sakelar otomatis elektromekanis yang digerakkan oleh pulsa arus listrik dari putaran nomor telepon pemanggil (*user dialing*). Menggerakkan lengan kontak (*wiper*) satu posisi per pulsa, memelopori **sistem penomoran telepon desimal**.

#### Struktur Hierarki Jaringan Telepon
1. **Subscribers:** Telepon pelanggan terhubung ke *Local Central Office (CO)*.
2. **Tandem Switch:** Menghubungkan beberapa CO dalam satu wilayah metropolitan.
3. **Toll Switch:** Mengelola lalu lintas jarak jauh (*long-distance trunks* antar-wilayah).

---

## 4. Digitalisasi Jaringan Telepon dan Kapasitas Transmisi

### Analisis Kuantitatif Digitalisasi Suara & TDM

Sinyal suara analog dikonversi menjadi digital menggunakan **Pulse Code Modulation (PCM)**:

$$\text{Kapasitas PCM (DS0)} = 8\text{ bits/sample} \times 8000\text{ samples/detik} = 64\text{ kbps}$$

Untuk menggabungkan banyak kanal suara, digunakan **Time Division Multiplexing (TDM)**:
* **Standar T-1 Carrier (1961):** Menggabungkan 24 kanal suara PCM secara simultan:
  $$\text{Kapasitas T-1} = 24 \times 64\text{ kbps} = 1,544\text{ Mbps}$$
* **Digital Switching (1980-an):** Mengalihkan sinyal TDM langsung secara digital tanpa kembali ke analog.
* **Optical & Mobile (1990-an):** Sistem seluler digital dan transmisi optik digital digelar secara massal.

---

### Evaluasi Laju Pertumbuhan Kapasitas Transmisi

| Era / Teknologi | Periode | Laju Kecepatan Data | Keterangan |
| :--- | :---: | :---: | :--- |
| **Kode Morse** | 1850-an | $\approx 10^0\text{ bps}$ ($1\text{ bps}$) | Transmisi manual telegraf |
| **Kode Baudot** | 1880-an | $\approx 10^2\text{ bps}$ ($100\text{ bps}$) | Pita kertas berlubang & mesin telegraf otomatis |
| **T-1 Carrier** | 1961 | $1,544 \times 10^6\text{ bps}$ ($1,544\text{ Mbps}$) | TDM 24 kanal suara PCM |
| **SONET Optical** | 1980-1990-an | $10^8 - 10^{10}\text{ bps}$ ($100\text{ Mbps} - 10\text{ Gbps}$) | Transmisi serat optik antarkota |
| **WDM Optical** | 2000-an | $1,6 \times 10^{12}\text{ bps}$ ($1,6\text{ Tbps}$) | 160 kanal OC-192 ($10\text{ Gbps}$) dalam 1 serat optik |

$$\text{Kapasitas Total WDM} = 160 \times (10 \times 10^9\text{ bps}) = 1,6\text{ Tbps}$$

---

### 4 Elemen Arsitektur Jaringan Telepon Modern
1. **Transmisi & Switching Digital:** Standar PCM suara dan TDM.
2. **Circuit Switching:** Pemesanan jalur *end-to-end* secara eksklusif (*setup* $\rightarrow$ transmisi $\rightarrow$ *tear-down*).
3. **Jaringan Hierarkis:** Sistem penomoran desimal terstruktur untuk skalabilitas ruting.
4. **Jaringan Signaling (*Signaling Network*):** Jaringan internal terpisah yang menjadi pusat kecerdasan (*intelligence inside the network*), memisahkan jalur kendali (*control plane*) dari jalur data (*data plane*).

---

## 5. Kebangkitan Jaringan Komputer, Akses Medium, dan Protokol

### Kronologi Singkat
* **1950-an:** Adaptasi telegraf untuk transmisi data komputer mula-mula.
* **1960-an:** *Dumb Terminals* berbagi akses ke satu *Host Computer* via *Time-Sharing* (contoh: reservasi penerbangan SABRE). Jaringan berskala nasional memakai **Topologi Pohon (*Tree Topology*)** dengan ruting sederhana (hanya menuju/dari host).
* **1970-an:** Jaringan antarkomputer (*Computer-to-Computer*), lahirnya ARPANET, TCP/IP, dan Ethernet LAN.
* **1980-an - 1990-an:** Komersialisasi Internet (Email, Web, P2P), volume trafik data Internet resmi melampaui suara.

---

### TDM vs. Statistical Multiplexing

* **TDM (Telepon / Sirkuit):** Mengalokasikan slot waktu tetap (*fixed slot assignment*). Efisien untuk suara kontinu, namun **sangat boros untuk data komputer yang bersifat sporadis/berkelompok (*bursty traffic*)** karena slot tetap kosong saat terminal idle.
* **Statistical Multiplexing (Jaringan Data):** Slot diberikan secara dinamis sesuai kebutuhan terminal aktif. Frame dilengkapi *Header* (alamat asal/tujuan & kendali) dan disimpan sementara (*buffered store-and-forward*) di multiplexer sampai saluran bebas.

---

### Error Control Protocol & Protokol Komunikasi

* **Error Control:** Pengirim menyematkan kode **Cyclic Redundancy Check (CRC)** di akhir frame. Penerima memverifikasi CRC dan mengirimkan sinyal kendali balik berupa **ACK** (*Acknowledgment*) atau **NAK** (*Negative Acknowledgment*) untuk memicu retransmisi.
* **Definisi Protokol:** Sekumpulan aturan pasti (*set of rules*) yang mengatur format dan urutan pesan yang dipertukarkan serta aksi yang diambil pada transmisi.
  - *Contoh Utama:* IP (pengalamatan & ruting), TCP (*reliable stream*), HTTP (web), SMTP (email).

---

## 6. Packet Switching, ARPANET, LAN, dan Konvergensi Digital

### Mengapa Packet Switching?
Pada *Message Switching* telegraf, pesan yang sangat panjang memonopoli saluran dan menyebabkan **penundaan (*delay*) ekstrem** bagi pesan-pesan interaktif yang pendek.  
**Packet Switching** memecahkan masalah ini dengan memecah pesan panjang menjadi paket-paket berukuran maksimum tertentu (*maximum length*) yang ditransmisikan secara independen melalui mekanisme *store-and-forward*.

---

### Mekanisme Operasional & 3 Batas Kontrol ARPANET

#### Alur Operasi ARPANET
1. Host sumber menghasilkan pesan.
2. *Source packet switch* memecah pesan menjadi paket-paket kecil.
3. Paket dialirkan secara independen melintasi simpul-simpul *packet switches* (mesh).
4. *Destination packet switch* menerima dan merakit kembali (*reassembles*) paket menjadi pesan utuh.
5. Pesan utuh diserahkan ke Host tujuan.

#### 3 Mekanisme Kontrol ARPANET (⚠️ Poin Krusial Ujian)

| Mekanisme Kontrol | Batas Operasional | Fungsi Utama |
| :--- | :--- | :--- |
| **Error Control** | **Link-by-link** (*adjacent packet switches*) | Memastikan keabsahan data fisik antar-sakelar yang berdampingan langsung. |
| **Congestion Control** | **Source to Destination switches** | Membatasi jumlah paket yang sedang beredar (*in-transit*) agar tidak memacetkan jaringan mesh. |
| **Flow Control** | **Host-to-Host (End-to-End)** | Mengatur laju transmisi agar memori penyangga (*buffer*) di komputer penerima tidak meluap (*overflow*). |

---

### Ethernet Local Area Network (LAN)
* **Media:** Kabel koaksial berkecepatan tinggi dengan laju galat (*error rate*) rendah.
* **Koneksi:** Setiap *workstation* memiliki **Network Interface Card (NIC)** dengan alamat unik global (*globally unique address* / MAC).
* **Transmisi:** Bersifat siaran (*broadcast*).
* **Medium Access Control (MAC):** Menggunakan logika deteksi benturan sinyal (*collisions*). Jika benturan terdeteksi saat transmisi, stasiun membatalkan pengiriman (*abort*) dan menjadwalkan ulang secara acak (*reschedule*).

---

### Sintesis Konvergensi Media Digital
Transformasi akhir arsitektur jaringan ditandai oleh digitalisasi total seluruh jenis media:
* **Suara:** PCM dan jaringan seluler digital.
* **Musik:** Pita kaset $\rightarrow$ CD optik & file MP3.
* **Fotografi:** Film kimiawi $\rightarrow$ sensor digital / kamera digital.
* **Video:** Kaset VCR $\rightarrow$ DVD, siaran TV analog $\rightarrow$ DTV (*Digital TV*).

Konvergensi ini menyatukan semua jenis media ke dalam satu format digital bit yang dapat ditransmisikan secara fleksibel, efisien, dan berskala global melintasi jaringan *packet switching*.
