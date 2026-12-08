# Materi 2: Arsitektur Jaringan Model Lapisan, OSI, dan Protokol TCP/IP

## 1. Fondasi Arsitektur Jaringan: Konsep Layering, Layanan, dan Protokol

Proses komunikasi secara menyeluruh antar-mesin yang terhubung melalui satu atau beberapa jaringan merupakan sistem terdistribusi dengan tingkat kompleksitas yang sangat tinggi. Tanpa pendekatan struktural yang terorganisasi, pengelolaan transmisi data akan menjadi tidak teratur, sulit diimplementasikan, dan rawan kesalahan.

### Mengapa Pendekatan Pelapisan (*Layering*)?

* **Arsitektur Monolitik (Tanpa Lapis):** Bersifat sangat mahal, kaku terhadap perubahan, serta cepat usang (*obsolete*). Setiap perbaikan kecil pada komponen perangkat keras, media fisik, atau aplikasi pengoperasian akan menuntut perancangan ulang seluruh sistem komunikasi secara menyeluruh dari hilir ke hulu.
* **Arsitektur Pelapisan (*Layered Architecture*):** Membagi fungsi-fungsi komunikasi yang saling berkaitan ke dalam kelompok-kelompok yang terukur dan mudah dikelola (*manageable groups*).

---

### Dekomposisi Fungsi: Hirarki, Layanan, dan Protokol

Dua prinsip operasional mendasar yang mengatur hubungan antar-lapis:

1. **Layanan (*Service*):**
   - Setiap lapis menyediakan layanan komunikasi spesifik untuk lapis yang berada **tepat di atasnya (*layer above*)**.
   - Layanan ini mendefinisikan kemampuan fungsional apa yang dapat dimanfaatkan oleh lapis atas melalui mekanisme pemanggilan layanan (*service calls*) tanpa perlu mengetahui rincian implementasi internal lapis bawah.
2. **Protokol (*Protocol*):**
   - Setiap lapis beroperasi secara internal berdasarkan aturan, konvensi, dan format spesifik yang disepakati bersama antara dua atau lebih entitas yang berkomunikasi pada **lapis yang sejajar (*peer entities*)**.

---

### Definisi Formal dan Elemen Kunci Protokol

Secara formal, **Protokol** didefinisikan sebagai **himpunan aturan (*a set of rules*)** yang mengatur bagaimana dua atau lebih entitas komunikasi saling berinteraksi secara teratur.

Protokol mencakup dua elemen kunci utama:
* **Pesan (*Messages*):** Spesifikasi jenis, struktur, dan format pesan yang dapat dikirim dan diterima antar-entitas komunikasi.
* **Tindakan (*Actions*):** Langkah-langkah prosedural atau respons spesifik yang wajib diambil ketika terjadi suatu peristiwa (*event*) tertentu, seperti saat mengirim atau menerima pesan, maupun saat habisnya batas waktu penantian (*expiry of timers*).

> **Tujuan Utama Protokol:** Menyediakan layanan komunikasi yang konsisten dan dapat diandalkan (*reliable service*) bagi lapis tepat di atasnya.

#### Komponen Utama Arsitektur Jaringan

| Komponen | Definisi & Peran Operasional |
| :--- | :--- |
| **Lapis (*Layer*)** | Kelompok fungsi komunikasi relevan yang dikelola dan diorganisasikan bersama secara modular untuk mengurangi kompleksitas sistem. |
| **Layanan (*Service*)** | Kemampuan komunikasi spesifik yang disediakan oleh suatu lapis untuk dimanfaatkan oleh lapis tepat di atasnya melalui *service calls*. |
| **Protokol (*Protocol*)** | Himpunan aturan dan konvensi yang mengatur format pesan serta tindakan entitas komunikasi saat interaksi berlangsung. |

---

## 2. Anatomi Alur Kerja Web dan Protokol Pendukung (DNS, HTTP, TCP, UDP)

Ketika seorang pengguna mengeklik sebuah tautan URL (*Uniform Resource Locator*) pada peramban web (*browser*), serangkaian peristiwa komunikasi yang terstruktur langsung dipicu di seluruh jaringan Internet.

### Studi Kasus Klik URL & Resolusi Nama oleh DNS

Misalkan pengguna mengeklik tautan `http://www.nytimes.com/`:
1. URL memuat nama mesin host (`www.nytimes.com`), namun infrastruktur pengarahan Internet membutuhkan **alamat IP logika 32-bit** untuk menyampaikan paket ke tujuan.
2. Peramban web secara otomatis menggunakan protokol **DNS (*Domain Name System*)** pada *Application Layer* untuk mengirimkan kueri pencarian alamat Internet.
3. Sistem DNS merespons dengan memetakan nama host menjadi alamat IP:

$$\text{Kueri Peramban: } \texttt{www.nytimes.com?} \longrightarrow \mathbf{[Sistem\ DNS]} \longrightarrow \text{Respon IP: } \texttt{64.15.247.200}$$

---

### Hierarki Server DNS (Basis Data Terdistribusi)

DNS bekerja sebagai basis data terdistribusi (*distributed database*) dengan 3 tingkatan server:
1. **Local Name Server:** Menyimpan dan menyelesaikan nama-nama yang sering diakses di lingkup lokal (misalnya departemen universitas atau ISP). Jika tidak dapat menjawab kueri, server ini menghubungi Root Name Server.
2. **Root Name Server:** Terdapat 13 Root Name Server secara global. Server ini menyelesaikan kueri atau merujuk kueri ke Authoritative Name Server.
3. **Authoritative Name Server:** Jalur terakhir (*last resort*). Setiap mesin di Internet wajib mendaftarkan alamat IP resminya pada sekurang-kurangnya **dua Authoritative Name Server**.

---

### Mekanisme Protokol HTTP & Penyiapan Koneksi TCP

Setelah alamat IP (`64.15.247.200`) diperoleh:
* Server HTTP mendengarkan port baku (*well-known port* **80**).
* Klien HTTP pada mesin (IP `128.100.11.13`) menggunakan port sementara (*ephemeral port*, misal port **1127**).

#### Skenario Koneksi TCP (3-Phase Connection):
1. **TCP Connection Request (Klien $\rightarrow$ Server):**  
   `From: 128.100.11.13 Port 1127` $\longrightarrow$ `To: 64.15.247.200 Port 80`
2. **TCP Connection Response (Server $\rightarrow$ Klien):**  
   `From: 64.15.247.200 Port 80` $\longrightarrow$ `To: 128.100.11.13 Port 1127` (dengan flag `ACK` dan penyiapan parameter)
3. **Pertukaran Pesan HTTP:** Klien mengirimkan pesan `GET / HTTP/1.1`, dan server merespons dengan kode status `200 OK` diikuti berkas HTML yang diminta.

---

### Komparasi Layanan Transport: TCP vs. UDP

| Karakteristik | Transmission Control Protocol (TCP) | User Datagram Protocol (UDP) |
| :--- | :--- | :--- |
| **Sifat Koneksi** | **Connection-Oriented:** Wajib melalui 3 fase (Setup $\rightarrow$ SDU Transfer $\rightarrow$ Release). | **Connectionless:** Tanpa *setup*, langsung mengirim datagram secara independen. |
| **Keandalan (*Reliability*)** | **Reliable Byte Stream:** Menggunakan *sequence numbers*, deteksi galat, dan retransmisi paket rusak/hilang. | **Best-Effort:** Cepat dan efisien, tanpa jaminan pengiriman, urutan, atau retransmisi (*not reliable*). |
| **Status Titik Akhir (*State*)** | Menginisialisasi *state information* (ISN, buffer, window size) di kedua titik akhir. | *Stateless* (tanpa penyimpanan informasi status titik akhir). |
| **Identifikasi Koneksi** | Unik ditentukan oleh **4-tuple:** `(send port, send IP, recv port, recv IP)`. | Berdasarkan nomor port untuk membedakan proses lokal. |
| **Contoh Penggunaan** | Web (HTTP), Email (SMTP), Transfer Berkas (FTP). | Kueri cepat DNS (port **53**), streaming real-time, VoIP. |

#### Rangkuman Ketergantungan Protokol:
* **HTTP** dibangun di atas **TCP** (membutuhkan aliran data andal tanpa cacat).
* **DNS** dibangun di atas **UDP** (membutuhkan kueri/respons singkat dan cepat).
* **TCP dan UDP** keduanya dibangun di atas **IP (*Internet Protocol*)** pada Network Layer.

---

## 3. Model Referensi OSI 7 Lapis (*Open Systems Interconnection*)

Model OSI dikembangkan oleh **ISO (*International Organization for Standardization*)** pada tahun 1970-an untuk mengakhiri ketergantungan pada arsitektur tertutup vendor (*proprietary*).

### Mnemonik Standar (Lapis 1 ke Lapis 7):
> **"Please Do Not Throw Sausage Pizza Away"**

```
[7. Application Layer]   <--->  End-to-End Protocols   (Away)
[6. Presentation Layer]  <--->  End-to-End Protocols   (Pizza)
[5. Session Layer]       <--->  End-to-End Protocols   (Sausage)
[4. Transport Layer]     <--->  End-to-End Protocols   (Throw)
------------------------------------------------------------------
[3. Network Layer]       <--->  Node-to-Node / Routers (Not)
[2. Data Link Layer]     <--->  Node-to-Node / Links   (Do)
[1. Physical Layer]      <--->  Physical Medium        (Please)
```

---

### Dekomposisi 7 Lapis OSI

| No | Lapis OSI | Unit Data (PDU) | Tanggung Jawab & Fungsi Kunci | Contoh Teknologi / Protokol |
| :---: | :--- | :---: | :--- | :--- |
| **7** | **Application** | Data Aplikasi | Layanan komunikasi langsung untuk aplikasi pengguna akhir. | HTTP, DNS, SMTP, FTP |
| **6** | **Presentation** | Data Terformat | Representasi data independen mesin, translasi sintaks, enkripsi, dan kompresi data. | ASCII, Unicode, JPEG, TLS/SSL (pada konsep) |
| **5** | **Session** | Data Sesi | Manajemen dialog komunikasi (*dialog management*) dan sinkronisasi/pemulihan kesalahan (*checkpoints*). | RPC, SQL session, NetBIOS |
| **4** | **Transport** | Segmen / Datagram | Transfer data *end-to-end* antar-proses pada mesin terpisah, *multiplexing port*, segmentasi & perakitan kembali. | TCP, UDP |
| **3** | **Network** | Paket (*Packet*) | Pengalamatan logis berskala besar (*scalable addressing*), *routing* lintas jaringan heterogen (*internetworking*), dan *congestion control*. | IP (IPv4/IPv6), ICMP, OSPF, BGP |
| **2** | **Data Link** | Bingkai (*Frame*) | Pengiriman frame pada link langsung (*direct connection*), deteksi galat bit (CRC), retransmisi, kontrol akses media (MAC), dan *flow control*. | Ethernet (802.3), Wi-Fi (802.11), PPP |
| **1** | **Physical** | Bit | Transmisi bit mentah melalui media fisik. Mencakup spesifikasi mekanis (kabel, konektor), listrik/optik (tegangan, modulasi, bit time), dan prosedural. | Kabel UTP, Serat Optik, Radio, DSL |

---

### Mengapa Model OSI Digantikan oleh TCP/IP di Industri?

Meskipun model OSI sangat komprehensif secara teoretis, implementasi protokol resminya gagal bersaing di industri:
1. **Komersialisasi TCP/IP yang Pesat:** Protokol TCP/IP telah beroperasi stabil dan tersebar luas mendahului (*preempted*) penyelesaian implementasi standar OSI.
2. **Efisiensi & Kesederhanaan:** TCP/IP lebih pragmatis dan berkinerja tinggi.
3. **Penyatuan Lapis Atas:** Dalam model TCP/IP, fungsi **Session Layer** dan **Presentation Layer** diintegrasikan langsung ke dalam **Application Layer**. Pengembang aplikasi diberi fleksibilitas penuh untuk menangani enkripsi, kompresi, dan sesi langsung di protokol aplikasi (misalnya di dalam HTTP/HTTPS atau SSH).

---

## 4. Dinamika Interaksi Antar-Lapis: PDU, SDU, SAP, dan Mekanisme Operasional

### Entitas Peer, Protokol Lapis-n, dan PDU

* **Proses Peer (*Peer Processes*):** Entitas-entitas pada lapis yang bersesuaian di mesin yang berbeda.
* **Protocol Data Unit ($n$-PDU):** Unit data formal yang dipertukarkan antara entitas peer lapis-$n$ sesuai aturan **Protokol Lapis-$n$**.

$$\mathbf{[Mesin\ A:\ Entitas\ n]} \xleftrightarrow{\quad n\text{-PDU via Protokol Lapis-}n\quad} \mathbf{[Mesin\ B:\ Entitas\ n]}$$

---

### Hubungan SAP, SDU, dan Mekanisme Enkapsulasi

* **Service Access Point ($n$-SAP):** Titik antarmuka tempat lapis-$n$ menyediakan layanannya kepada lapis-$(n+1)$.
* **Service Data Unit ($n$-SDU):** Data aktual yang diserahkan dari lapis-$(n+1)$ ke lapis-$n$ melalui $n$-SAP.
* **Enkapsulasi (*Encapsulation*):** Lapis-$n$ menerima $n$-SDU dan membungkusnya menjadi $n$-PDU dengan menambahkan informasi kontrol berupa **Header ($H_n$)**. Pada Data Link Layer, ditambahkan pula **Trailer ($T$)** berupa bit CRC untuk deteksi galat.

```
[ Application Layer ]
  └── APP DATA

[ Transport Layer ]
  └── TH + (APP DATA)                     <-- Segmen / Datagram (TCP/UDP Header ditambahkan)

[ Network Layer ]
  └── NH + (TH + APP DATA)                <-- Paket (IP Header ditambahkan)

[ Data Link Layer ]
  └── DH + (NH + TH + APP DATA) + CRC     <-- Frame (Header Link & Trailer CRC ditambahkan)

[ Physical Layer ]
  └── 10101100101011...                   <-- Aliran bit fisik dipancarkan ke medium
```

---

### Analisis Evaluatif Overhead Header

Proses penambahan header pada setiap lapis menimbulkan *overhead* transmisi:

$$\text{Efisiensi Transmisi} = \frac{\text{Ukuran Payload (Data Asli)}}{\text{Ukuran Payload} + \text{Ukuran Total Header Kumulatif}}$$

* **Paket Berukuran Sangat Kecil:** Jika aplikasi hanya mengirim 10 byte data, total header (IP 20B + TCP 20B + Ethernet 18B = 58B) mendominasi paket. Rasio *overhead* sangat tinggi $\rightarrow$ efisiensi jaringan rendah.
* **Paket Berukuran Besar:** Rasio *overhead* mengecil sehingga efisiensi transmisi meningkat pesat. Namun jika ukuran melampaui **Maximum Transmission Unit (MTU)** lapis bawah, data wajib dipotong melalui proses **segmentasi**.

---

### 4 Primitif Interaksi Antar-Lapis

Interaksi antara pengguna layanan (*Layer-$N+1$ User*) dan penyedia layanan (*Layer-$N$ Provider*) berlangsung melalui 4 primitif:
1. **Request:** Diterbitkan oleh User di Sistem A untuk meminta pemanggilan layanan ke Provider Sistem A.
2. **Indication:** Diterbitkan oleh Provider di Sistem B untuk memberi tahu User di Sistem B tentang adanya permintaan.
3. **Response:** Diterbitkan oleh User di Sistem B sebagai jawaban balik atas sinyal *Indication*.
4. **Confirm:** Diterbitkan oleh Provider di Sistem A kepada User di Sistem A untuk mengonfirmasi bahwa layanan yang diminta telah selesai dieksekusi.

---

### Segmentasi, Reassembly, dan Multiplexing

* **Segmentasi & Reassembly:** Jika ukuran $n$-SDU terlalu besar untuk ditangani oleh lapis bawahnya, entitas pengirim akan memotong $n$-SDU menjadi beberapa PDU yang lebih kecil (*segmentation*). Di sisi penerima, entitas peer menyusun kembali potongan-potongan tersebut menjadi $n$-SDU utuh (*reassembly*).
* **Multipleksing (*Multiplexing*):** Penggunaan bersama satu layanan lapis-$n$ oleh banyak entitas lapis-$(n+1)$. Agar data tidak tertukar, setiap PDU wajib menyertakan **Multiplexing Tag/ID** (misalnya nomor Port pada TCP/UDP atau Protocol Field pada IP).

---

## 5. Implementasi TCP/IP, Pengalamatan IP, dan Pemrograman Berkeley Sockets

### Konsep Internetworking dan Pengalamatan IP

Internet dirancang sebagai **"jaringan dari jaringan" (*network of networks*)** yang menghubungkan berbagai teknologi jaringan fisik heterogen (misalnya Ethernet LAN dan ATM) melalui protokol pengikat tunggal: **Internet Protocol (IP)**.

* **Format Alamat IP:** Alamat logika 32-bit yang ditulis dalam format desimal bertitik (*dotted-decimal*): `int1.int2.int3.int4`.
* **Struktur Alamat:**
  * `netid`: Mengidentifikasi jaringan spesifik dan menjadi dasar keputusan ruting global.
  * `hostid`: Mengidentifikasi host/mesin spesifik di dalam jaringan tersebut.
* **Hirarki Penamaan Identitas:** Contoh `leongarcia@comm.utoronto.ca`:
  * `comm.utoronto.ca`: **Domain Name** (organisasi/unit administratif).
  * `comm`: **Host Name** (nama spesifik mesin server).
  * `leongarcia`: **User Name** (nama pengguna akun).

---

### Mekanisme Paket Forwarding (Studi Kasus Link Ethernet & PPP)

⚠️ **Konsep Krusial / Jebakan Ujian:**  
Ketika sebuah paket dikirim dari Host A ke Host B yang berada di luar jaringan lokal, **Alamat IP Tujuan tetap IP Host B**, tetapi **Alamat MAC Tujuan pada frame Data Link adalah Alamat MAC Router (Gateway)**, bukan MAC Host B!

#### Langkah Pengiriman:
1. Server membentuk paket IP: `IP Sumber: (1,1)`, `IP Tujuan: (2,2)`.
2. Tabel rute lokal Server membaca bahwa alamat `(2,2)` berada di luar subnet lokal $\rightarrow$ paket harus dilewatkan ke Router.
3. Server mengenkapsulasi paket IP ke dalam **Frame Ethernet** dengan:
   - `MAC Sumber`: MAC Server ($s$).
   - `MAC Tujuan`: **MAC Router ($r$)** (bukan MAC host tujuan!).
4. NIC Router menangkap frame, memeriksa `Protocol Type Field`, dan menyerahkan muatan paket ke lapis IP Router.
5. Lapis IP Router memeriksa `IP Tujuan (2,2)`. Tabel rute router menunjukkan bahwa subnet `(2,2)` terhubung via saluran titik-ke-titik (*Point-to-Point / PPP*).
6. Router meneruskan paket IP tersebut melintasi link PPP langsung ke host tujuan.

---

### Pemrograman Antarmuka Berkeley Sockets API

Berkeley Sockets adalah API standar sistem operasi yang memungkinkan aplikasi berkomunikasi melalui tumpukan protokol TCP/IP.

#### Alur Komunikasi Klien-Server Berbasis TCP

```
     SERVER SIDE                                     CLIENT SIDE
    -------------                                   -------------
      socket()                                        socket()
         │                                               │
       bind()                                            │
         │                                               │
      listen()                                           │
         │                                               │
      accept() <──── (Blocking Menunggu Koneksi)         │
         │                                               │
         │ <═══════════ Three-Way Handshake ═══════════ connect()
         │                                               │
      read()   <──── (Blocking Menunggu Data) ═════════ write() [Kirim Data]
         │                                               │
      write()  [Kirim Balasan] ═══════════════════════> read()
```

#### Tabel Rujukan Fungsi Berkeley Sockets API

| Panggilan Fungsi | Parameter Masukan / Keluaran Utama | Peran Operasional dalam Komunikasi |
| :--- | :--- | :--- |
| `socket()` | Tipe domain (AF_INET), tipe tipe socket (SOCK_STREAM/DGRAM), protokol $\rightarrow$ Mengembalikan *socket descriptor*. | Membuat titik akhir (*endpoint*) komunikasi baru. |
| `bind()` | Socket descriptor, pointer ke struktur alamat lokal (`sockaddr_in`), panjang alamat. | Mengaitkan socket dengan alamat IP lokal dan nomor port spesifik di server. |
| `listen()` | Socket descriptor, ukuran antrean (*backlog queue*). | Mengubah socket menjadi mode pasif untuk mendengarkan permintaan koneksi masuk. |
| `accept()` | Socket descriptor $\rightarrow$ Menghasilkan *connected socket descriptor* baru. | Menerima koneksi masuk dari klien; **bersifat blocking** hingga ada klien yang menghubungi. |
| `connect()` | Socket descriptor, pointer ke struktur alamat server tujuan. | Memulai negosiasi pembentukan koneksi TCP dari sisi klien ke server. |
| `read()` | Socket descriptor, pointer ke buffer memori, jumlah byte maksimum $\rightarrow$ Return: jumlah byte terbaca. | Membaca data dari socket; **bersifat blocking** jika belum ada data yang tiba di buffer. |
| `write()` | Socket descriptor, pointer ke data buffer, jumlah byte yang dikirim. | Mengirimkan aliran byte data melalui socket yang telah terhubung. |
