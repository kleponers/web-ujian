# Cheat Sheet UTS Komunikasi Data dan Jaringan Komputer (KDJK - KOM1314 / KOM312)

Rangkuman komprehensif **Materi 1 sampai 7** + **10 Sub-Pokok Bahasan Merah Kontrak Kuliah** + **7 Kisi-Kisi Utama Bu Shelvie** + **Tabel Sakti Hitung Cepat Tanpa Kalkulator**. Disusun dengan definisi presisi, formula matematis, tabel komparasi, dan analisis **jebakan soal** di setiap bab.

---

## PANDUAN RESMI UTS, PETA KONTRAK KULIAH & TABEL SAKTI TANPA KALKULATOR

### 1. Ketentuan Resmi Pelaksanaan UTS KDJK
* **Catatan Terbuka (*Cheat Sheet*):** **1 lembar A4 ditulis tangan bertinta basah** (bukan fotokopi / cetakan printer). Manfaatkan kedua sisi kertas A4 dengan tulisan rapi dan terstruktur.
* **Alat Hitung & Perangkat:** **TIDAK BOLEH menggunakan Kalkulator dan HP!** Semua soal hitungan dirancang menggunakan bilangan berpangkat 2 bulat, logaritma basis 2 standar, atau rasio desibel ($\text{dB}$) kelipatan 10.
* **Tipe Soal Ujian:** Kombinasi **Pilihan Ganda (PG)**, **Menjodohkan (*Matching*)**, **Benar / Salah (BS)**, dan **Essay Singkat**.
* **Durasi Ujian:** **120 Menit**.

### 2. Peta 10 Sub-Pokok Bahasan Merah Kontrak Perkuliahan KOM1314
Berdasarkan dokumen resmi Kontrak Perkuliahan KOM1314, terdapat **10 sub-pokok bahasan prioritas (bertanda merah tebal)** dari Pertemuan 1–7 yang wajib dikuasai 100%:

| Pertemuan | Pokok Bahasan Utama | Sub-Pokok Bahasan Prioritas (Merah Kontrak Kuliah) | Fokus Konsep & Hitungan Utama |
| :---: | :--- | :--- | :--- |
| **1** | Pengantar Jaringan Komunikasi Data | Layanan, Aplikasi, Switching, Evolusi & Multiplexing | Masalah $N(N-1)/2$, Circuit vs Packet Switching, 3 Batas Kontrol ARPANET |
| **2** | Model Referensi Jaringan | **1. Model Referensi OSI** & Arsitektur TCP/IP | 7 Lapisan OSI, PDU tiap lapis (Bit, Frame, Packet, Segment), SDU vs PDU, TCP vs UDP |
| **3** | Transmisi Analog & Digital | **2. Sinyal Analog & Digital**<br>**3. Representasi Informasi Digital** | Amplitudo, Frekuensi, Fasa, Bandwidth, Nyquist ($2W\log_2 M$), Shannon ($W\log_2(1+\text{SNR})$), Sampling & Kuantisasi PCM |
| **4** | Saluran Komunikasi | **4. Pengkodean Saluran (*Line Coding*)**<br>**5. Deteksi dan Koreksi Kesalahan** | NRZ-L, NRZ-I, Bipolar AMI, Manchester, Diff. Manchester; Hamming Distance ($d_{\min}$), Parity, Checksum 1's Complement, CRC Modulo-2 |
| **5** | Transmisi Data Digital | **6. Multiplexing**<br>**7. Circuit Switches** | FDM (Guard band, Grup/Supergrup), WDM, Synchronous vs Statistical TDM, T-1/E-1/SONET; Space-Division (Crossbar, Clos) vs Time-Division (TSI) |
| **6** | Protokol Peer-to-Peer & Data Link | **8. Protokol Peer-to-Peer**<br>**9. Protokol ARQ** & Link Sharing | Layanan Connection-Oriented vs Connectionless; Stop-and-Wait, Go-Back-N ($W_s \le 2^m-1$), Selective Repeat ($W_s \le 2^{m-1}$), Flow Control XON/XOFF |
| **7** | LAN dan Medium Access Control | **10a. LAN Standard dan Bridges**<br>**10b. Protokol Data Link** | ALOHA, CSMA/CD (Frame min 64B), Token Ring, FDDI; LLC 802.2 vs MAC 802.3; Transparent Bridge (Learning, Flooding, Filtering, STP); HDLC & PPP |

### 3. Tabel Sakti Hitung Cepat Tanpa Kalkulator (Wajib Salin ke Lembar A4!)

#### A. Tabel Pangkat 2 ($2^n$) dan Logaritma Basis 2 ($\log_2$)
| $n = \log_2(X)$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ | $16$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$X = 2^n$** | **1** | **2** | **4** | **8** | **16** | **32** | **64** | **128** | **256** | **512** | **1024** | **2048** | **4096** | **65536** |

#### B. Tabel Konversi Cepat SNR Desibel ($\text{dB}$) ke Rasio Linier & Kapasitas Shannon
Rumus: $\text{SNR}_{\text{dB}} = 10 \log_{10}(\text{SNR}_{\text{linier}}) \iff \text{SNR}_{\text{linier}} = 10^{(\text{dB}/10)}$.

| Nilai $\text{SNR (dB)}$ | Rasio Linier ($\text{SNR}$) | Nilai $1 + \text{SNR}$ | Nilai $\log_2(1 + \text{SNR})$ Tanpa Kalkulator |
| :---: | :---: | :---: | :--- |
| **$0\text{ dB}$** | $10^0 = 1$ | $2$ | $\log_2(2) = \mathbf{1\text{ bit/Hz}}$ |
| **$3\text{ dB}$** | $\approx 2$ | $3$ | $\log_2(3) \approx \mathbf{1,58\text{ bit/Hz}}$ |
| **$4,77\text{ dB}$** | $3$ | $4 = 2^2$ | $\log_2(4) = \mathbf{2\text{ bit/Hz}}$ |
| **$8,45\text{ dB}$** | $7$ | $8 = 2^3$ | $\log_2(8) = \mathbf{3\text{ bit/Hz}}$ |
| **$10\text{ dB}$** | $10^1 = 10$ | $11$ | $\log_2(11) \approx \mathbf{3,46\text{ bit/Hz}}$ |
| **$11,76\text{ dB}$** | $15$ | $16 = 2^4$ | $\log_2(16) = \mathbf{4\text{ bit/Hz}}$ |
| **$14,91\text{ dB}$** | $31$ | $32 = 2^5$ | $\log_2(32) = \mathbf{5\text{ bit/Hz}}$ |
| **$18\text{ dB}$** | $63$ | $64 = 2^6$ | $\log_2(64) = \mathbf{6\text{ bit/Hz}}$ |
| **$20\text{ dB}$** | $10^2 = 100$ | $101$ | $\log_2(101) \approx \mathbf{6,66\text{ bit/Hz}}$ |
| **$24\text{ dB}$** | $255$ | $256 = 2^8$ | $\log_2(256) = \mathbf{8\text{ bit/Hz}}$ |
| **$30\text{ dB}$** | $10^3 = 1000$ | $1001 \approx 1024 (2^{10})$ | $\log_2(1001) \approx \mathbf{9,97 \approx 10\text{ bit/Hz}}$ *(Paling sering keluar!)* |
| **$40\text{ dB}$** | $10^4 = 10.000$ | $10.001$ | $\log_2(10001) \approx \mathbf{13,29\text{ bit/Hz}}$ |

#### C. Trik Konversi Karakter ASCII 8-Bit Tanpa Kalkulator
Bobot posisi 8-bit biner: `128 | 64 | 32 | 16 | 8 | 4 | 2 | 1`
* **Huruf Kapital `'A'` s.d. `'Z'` (Desimal 65–90):** 3 bit pertama selalu **`010`** + nomor urut abjad dalam biner 5-bit!
  * `'A'` (abjad ke-1) $= 64 + 1 = 65 \rightarrow$ **`01000001`**
  * `'B'` (abjad ke-2) $= 64 + 2 = 66 \rightarrow$ **`01000010`**
  * `'Y'` (abjad ke-25) $= 64 + 25 = 89 \rightarrow$ **`01011001`** *(Keluar di UTS IPB!)*
  * `'Z'` (abjad ke-26) $= 64 + 26 = 90 \rightarrow$ **`01011010`**
* **Huruf Kecil `'a'` s.d. `'z'` (Desimal 97–122):** 3 bit pertama selalu **`011`** + nomor urut abjad dalam biner 5-bit!
  * `'a'` (abjad ke-1) $= 96 + 1 = 97 \rightarrow$ **`01100001`**
* **Angka `'0'` s.d. `'9'` (Desimal 48–57):** 4 bit pertama selalu **`0011`** + angka biner 4-bit!
  * `'0'` $= 48 \rightarrow$ **`00110000`**, `'1'` $= 49 \rightarrow$ **`00110001`**, `'9'` $= 57 \rightarrow$ **`00111001`**

#### D. Tabel Cepat Subnetting IPv4 (Kelas C `/24` s.d. `/30`)
| Prefix CIDR | Subnet Mask | Bit Host ($h$) | Total IP ($2^h$) | Host Usable ($2^h - 2$) | Jumlah Subnet ($2^{n}$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **`/24`** | `255.255.255.0` | $8$ | $256$ | $254$ | $1$ |
| **`/25`** | `255.255.255.128` | $7$ | $128$ | $126$ | $2$ |
| **`/26`** | `255.255.255.192` | $6$ | $64$ | $62$ | $4$ |
| **`/27`** | `255.255.255.224` | $5$ | $32$ | $30$ | $8$ |
| **`/28`** | `255.255.255.240` | $4$ | $16$ | $14$ | $16$ |
| **`/29`** | `255.255.255.248` | $3$ | $8$ | $6$ | $32$ |
| **`/30`** | `255.255.255.252` | $2$ | $4$ | $2$ | $64$ |

> **Catatan:** Jangan lupa kurangi 2 pada jumlah host usable karena **Alamat Pertama = Network ID** (semua bit host `0`) dan **Alamat Terakhir = Broadcast ID** (semua bit host `1`).

---

## MATERI 1: Arsitektur dan Evolusi Jaringan Komunikasi

### 1. Definisi & Elemen Jaringan
* **Jaringan Komunikasi:** Kesatuan *equipment* (router, switch, multiplexer, hub, modem) dan *facilities* (tembaga, koaksial, serat optik, tiang telepon, saluran pipa/ducts) penyedia layanan transfer informasi.
* **Simbol Awan (*Cloud*):** Menandakan bahwa seluruh kerumitan teknis internal bersifat *virtually invisible* (transparan) bagi pengguna akhir.

### 2. Layanan (*Service*) vs. Aplikasi (*Application*)
| Entitas | Definisi | Contoh Implementasi |
| :--- | :--- | :--- |
| **Layanan (*Service*)** | Kemampuan transfer informasi dasar (*basic information transfer capability*). | *Reliable byte-stream*, *real-time voice signal*, transfer blok datagram. |
| **Aplikasi (*Application*)** | Program/sistem pengguna yang dibangun di atas layanan komunikasi. | Web & E-mail (di atas *reliable stream*), Fax (di atas telepon), SMS (kolaborasi *reliable stream* + teks seluler). |

### 3. 8 Fungsi Esensial Jaringan (*Essential Network Functions*)
1. *Basic user service*
2. *Switching approach*
3. *Terminal*
4. *Information representation*
5. *Transmission system*
6. *Addressing* (identifikasi unik titik koneksi)
7. *Routing* (penentuan rute/jalur terbaik)
8. *Multiplexing* (penggabungan banyak aliran ke saluran bersama)

### 4. Switch vs. Multiplexer & Topologi Hierarkis
* **Switch:** Melayani kelompok pengguna (*cluster*), melakukan **Routing** (pilih port keluar) dan **Forwarding** (pindah data dari port masuk ke port keluar).
* **Multiplexer:** Batang penghubung (*trunk*) antar-switch atau antar-jaringan akses untuk menghemat kabel.
* **Topologi Hierarkis:** *Metropolitan Network* (kumpulan *access subnetworks* $a, b, c, d$) $\subset$ *National Network* (kumpulan *regional subnetworks* $\alpha, \beta, \gamma$).

### 5. Masalah $N^2$ (*The $N^2$ Problem*) & Circuit Switching
* **Koneksi Langsung Tanpa Sakelar (Mesh Penuh):**
  $$\text{Jumlah Koneksi Fisik} = \frac{N(N - 1)}{2}$$
  *Untuk $N = 1000 \rightarrow 499.500$ kabel!* Memicu krisis penumpukan kabel (*Telephone Pole Congestion*).
* **Circuit Switching (1877):** Setiap pengguna cukup memiliki $1$ kabel ke *Central Office* (CO), sehingga total kabel hanya $N$.
* **Strowger Switch (1888 - Almon Strowger):** Sakelar elektromekanis otomatis pertama, digerakkan pulsa dial nomor telepon. Memelopori sistem penomoran desimal.
* **Hierarki Telepon:** *Subscribers* $\rightarrow$ *Local Central Office (CO)* $\rightarrow$ *Tandem Switch* $\rightarrow$ *Toll Switch*.

### 6. Angka & Formula Transmisi Digital Dasar
* **PCM Suara Telepon (DS0):** $8\text{ bit/sampel} \times 8000\text{ sampel/detik} = \mathbf{64\text{ kbps}}$.
* **T-1 Carrier (1961):** TDM 24 kanal suara PCM $= 24 \times 64\text{ kbps} + 8\text{ kbps framing} = \mathbf{1,544\text{ Mbps}}$.
* **WDM Optik (2000-an):** 1 helai serat optik membawa 160 kanal OC-192 ($10\text{ Gbps}$) $= 160 \times 10\text{ Gbps} = \mathbf{1,6\text{ Tbps}}$.

### 7. TDM vs. Statistical Multiplexing
* **Synchronous TDM (Telepon):** *Fixed time slot*. Efisien untuk suara kontinu, namun boros untuk data komputer yang bersifat *bursty* (slot kosong milik pengguna *idle* terbuang percuma).
* **Statistical Multiplexing (Data):** Slot dialokasikan dinamis *on-demand* hanya bagi stasiun yang aktif mengirim. Frame wajib dilengkapi *header* (alamat & kontrol) dan disimpan dalam *buffer store-and-forward*.

### 8. 3 Batas Mekanisme Kontrol ARPANET
| Mekanisme Kontrol | Batas Operasional | Tanggung Jawab Utama |
| :--- | :--- | :--- |
| **Error Control** | **Link-by-link** (*adjacent packet switches*) | Integritas bit antar-sakelar berdampingan. |
| **Congestion Control** | **Source to Destination packet switches** | Membatasi jumlah paket yang sedang *in-transit* di mesh. |
| **Flow Control** | **Host-to-Host (End-to-End)** | Mencegah meluapnya memori *buffer* komputer penerima. |

> **Jebakan:** E-mail bukan layanan (*service*), melainkan aplikasi (*application*) yang dibangun di atas layanan *reliable stream*. Jika ditanya jumlah kabel yang dihemat oleh Central Office dibanding mesh penuh: $\frac{N(N-1)}{2} - N$.

---

## MATERI 2: Model Lapisan, OSI 7 Layer, dan Protokol TCP/IP

### 1. Konsep Layering, Service, dan Protocol
* **Monolitik:** Kaku, mahal, cepat usang (*obsolete*); perubahan kecil menuntut perancangan ulang total.
* **Layanan (*Service*):** Kemampuan yang disediakan lapis-$n$ untuk lapis-$(n+1)$ (interaksi vertikal) melalui *Service Access Point* (**$n$-SAP**).
* **Protokol (*Protocol*):** Aturan interaksi horizontal antar-entitas sejajar (**peer processes**) pada lapis yang sama di mesin berbeda, mencakup spesifikasi **Pesan (*Messages*)** dan **Tindakan (*Actions*)**.

### 2. Model Referensi OSI 7 Lapis (Merah Kontrak Kuliah)
Mnemonik dari Lapis 1 ke 7: *"Please Do Not Throw Sausage Pizza Away"*

| Lapis OSI | Unit Data (PDU) | Fungsi Kunci | Contoh Protokol / Perangkat |
| :---: | :---: | :--- | :--- |
| **7. Application** | Data / Message | Layanan langsung untuk aplikasi pengguna akhir. | HTTP, DNS, SMTP, FTP, Telnet |
| **6. Presentation** | Data Terformat | Translasi format/sintaks, kompresi, enkripsi data. | ASCII, EBCDIC, JPEG, TLS/SSL |
| **5. Session** | Data Sesi | Manajemen dialog (simplex/half/full duplex), sinkronisasi *checkpoint*. | RPC, NetBIOS, SQL Session |
| **4. Transport** | **Segment** (TCP) / **Datagram** (UDP) | Transfer data *end-to-end* antar-proses (port-to-port), segmentasi, flow & error control ujung-ke-ujung. | TCP, UDP, SCTP |
| **3. Network** | **Packet** | Pengalamatan logis (IP), **routing** lintas jaringan (*internetworking*), fragmentasi. | IP, ICMP, ARP, OSPF, BGP, **Router** |
| **2. Data Link** | **Frame** | Pengiriman frame *hop-by-hop* pada link langsung, framing, pengalamatan fisik (MAC), deteksi galat (CRC), kendali akses (MAC). | Ethernet (802.3), Wi-Fi (802.11), PPP, HDLC, **Switch / Bridge** |
| **1. Physical** | **Bit** | Transmisi bit mentah di media fisik, spesifikasi tegangan listrik, optik, mekanis, modulasi & line coding. | Kabel UTP, Coax, Serat Optik, RS-232, **Hub / Repeater** |

### 3. Komparasi Transport: TCP vs. UDP
| Parameter | TCP (*Transmission Control Protocol*) | UDP (*User Datagram Protocol*) |
| :--- | :--- | :--- |
| **Koneksi** | **Connection-Oriented:** 3 fase (*setup* $\rightarrow$ transfer $\rightarrow$ *release*). | **Connectionless:** Tanpa *setup*, kirim instan. |
| **Keandalan** | **Reliable:** Urutan terjamin (*sequence number*), retransmisi galat, *acknowledgment*. | **Best-effort (Unreliable):** Cepat, tanpa jaminan urutan/retransmisi. |
| **Status Titik Akhir** | Menyimpan *state information* (ISN, buffer, window size). | *Stateless* (tanpa penyimpanan informasi status). |
| **Identifikasi** | **4-tuple:** `(Source IP, Source Port, Dest IP, Dest Port)`. | Berdasarkan nomor port proses lokal. |
| **Penggunaan** | Web (HTTP/80, HTTPS/443), E-mail (SMTP/25), Berkas (FTP/20-21), SSH (22). | DNS (UDP/53), DHCP (67/68), SNMP (161), VoIP, Video Streaming. |

### 4. Enkapsulasi, SDU, PDU, dan Primitif Interaksi
* **Hubungan Data:** $\text{PDU}_n = \text{Header}_n + \text{SDU}_n (+ \text{Trailer}_n)$, di mana $\text{SDU}_n = \text{PDU}_{n+1}$.
  *(Catatan: Lapisan yang menambahkan Header sekaligus **Trailer** [FCS/CRC] hanyalah **Data Link Layer**!)*
* **4 Primitif Interaksi Layanan:**
  1. **Request:** Pengguna di A meminta layanan ke penyedia lapis bawah di A.
  2. **Indication:** Penyedia di B memberi tahu pengguna di B bahwa ada kiriman/permintaan masuk.
  3. **Response:** Pengguna di B menerima/membalas ke penyedia di B.
  4. **Confirm:** Penyedia di A memberi konfirmasi ke pengguna di A bahwa permintaan selesai.

### 5. Forwarding IP vs. Pengalamatan MAC (Aturan Emas Hop-by-Hop)
* Saat sebuah paket dikirim dari Host A ke Host B melewati satu atau lebih **Router (Gateway)**:
  * **Alamat IP Sumber & IP Tujuan TIDAK PERNAH BERUBAH** sepanjang perjalanan (tetap IP Host A dan IP Host B, kecuali ada NAT).
  * **Alamat MAC Sumber & MAC Tujuan SELALU BERUBAH di setiap hop router!** Pada saat Host A mengirim ke Router, MAC Tujuan pada frame adalah **MAC interface Router**, bukan MAC Host B.

### 6. Berkeley Sockets API (Alur Pemrograman Jaringan TCP)
* **Server:** `socket()` $\rightarrow$ `bind()` (ikat IP & port) $\rightarrow$ `listen()` (mode pasif antrean koneksi) $\rightarrow$ `accept()` (**blocking** menunggu klien terhubung).
* **Klien:** `socket()` $\rightarrow$ `connect()` (inisiasi *Three-Way Handshake* `SYN`, `SYN-ACK`, `ACK` ke server).
* **Transfer & Tutup:** `read()` / `recv()` (**blocking** jika buffer kosong), `write()` / `send()`, dan `close()`.

> **Jebakan:** Dalam arsitektur TCP/IP (4/5 lapis), fungsi *Session* dan *Presentation* diserap ke dalam **Application Layer**. Jika ditanya di lapis mana **Routing** terjadi $\rightarrow$ **Network Layer**; di mana **Transfer Frame** terjadi $\rightarrow$ **Data Link Layer**.

---

## MATERI 3: Sinyal Analog & Digital, Representasi Informasi, dan Batasan Saluran

### 1. Sinyal Analog vs. Sinyal Digital (Merah Kontrak Kuliah)
* **Sinyal Analog:** Gelombang elektromagnetik yang berubah secara **kontinu** terhadap waktu (memiliki tak hingga nilai amplitudo). Parameter utama gelombang sinus $s(t) = A \sin(2\pi f t + \phi)$:
  1. **Amplitudo ($A$):** Tinggi puncak tegangan sinyal (Volt).
  2. **Frekuensi ($f$):** Jumlah siklus gelombang per detik ($\text{Hz}$). Berbanding terbalik dengan periode: $f = \frac{1}{T}$ atau $T = \frac{1}{f}$.
  3. **Fasa ($\phi$):** Posisi relatif gelombang dalam satu siklus pada $t=0$ (radian atau derajat).
  4. **Panjang Gelombang ($\lambda$):** Jarak yang ditempuh satu siklus gelombang: $\lambda = \frac{v}{f}$ ($v$ = kecepatan rambat).
* **Sinyal Digital:** Deretan pulsa tegangan **diskrit** (misal $+V$ untuk bit 1 dan $-V$ untuk bit 0).
* **Bandwidth ($W$ atau $B$):** Selisih antara frekuensi tertinggi dan frekuensi terendah yang dapat dilewatkan saluran: $B = f_{\max} - f_{\min}\text{ (Hz)}$.

### 2. Modulasi Digital (*Passband Modulation*: Digital-ke-Analog)
Untuk mengirim bit digital melalui saluran *bandpass* (seperti radio, Wi-Fi, atau kabel telepon), bit memodulasi gelombang pembawa (*carrier*):
* **ASK (*Amplitude Shift Keying*):** Mengubah amplitudo gelombang pembawa. Sangat rentan terhadap derau (*noise*) dan atenuasi.
* **FSK (*Frequency Shift Keying*):** Mengubah frekuensi gelombang pembawa ($f_1$ untuk `'1'`, $f_2$ untuk `'0'`). Lebih tahan derau dibanding ASK.
* **PSK (*Phase Shift Keying*):** Mengubah fasa gelombang pembawa:
  - **BPSK (2-PSK):** 2 fasa ($0^\circ$ dan $180^\circ$) $\rightarrow 1\text{ bit/simbol}$.
  - **QPSK (4-PSK):** 4 fasa ($45^\circ, 135^\circ, 225^\circ, 315^\circ$) $\rightarrow 2\text{ bit/simbol}$.
* **QAM (*Quadrature Amplitude Modulation*):** Menggabungkan perubahan **amplitudo dan fasa** sekaligus untuk efisiensi spektral tinggi (contoh: 16-QAM $= 4\text{ bit/simbol}$, 64-QAM $= 6\text{ bit/simbol}$).

### 3. Informasi Blok vs. Aliran & Pemodelan Waktu Transmisi
* **Blok (Penyimpanan - Basis 2):** $1\text{ KB} = 2^{10} = 1024\text{ Byte}$, $1\text{ MB} = 2^{20}\text{ Byte}$, $1\text{ GB} = 2^{30}\text{ Byte}$.
* **Aliran (Transmisi Jaringan - Basis 10):** $1\text{ kbps} = 10^3 = 1000\text{ bps}$, $1\text{ Mbps} = 10^6\text{ bps}$, $1\text{ Gbps} = 10^9\text{ bps}$.
* **Total Waktu Transmisi Frame:**
  $$T_{\text{total}} = t_{\text{prop}} + t_{\text{trans}} = \frac{d}{v} + \frac{L}{R}\text{ (detik)}$$
  * $t_{\text{trans}} = L/R$: Waktu pancar bit ke kabel ($L$ = panjang bit, $R$ = bit rate bps).
  * $t_{\text{prop}} = d/v$: Waktu rambat fisik ujung-ke-ujung ($d$ = jarak meter, $v \approx 2 \times 10^8\text{ m/s}$ di kabel tembaga/serat optik, $3 \times 10^8\text{ m/s}$ di ruang hampa/udara).

### 4. Gangguan Transmisi (*Transmission Impairments*) & Pemulih Sinyal
* **3 Gangguan Utama Saluran:**
  1. **Atenuasi (*Attenuation*):** Pelemahan daya sinyal seiring bertambahnya jarak.
  2. **Distorsi (*Distortion*):** Perubahan bentuk gelombang karena kecepatan rambat frekuensi yang berbeda (*delay distortion*) atau *Inter-Symbol Interference* (ISI).
  3. **Derau (*Noise*):** Sinyal acak yang tidak diinginkan (Thermal/Gaussian noise, Impulse noise, Crosstalk, Intermodulation).
* **Analog Repeater vs. Digital Regenerator:**
  - **Analog Repeater:** Menguatkan sinyal beserta derau secara bersamaan $\rightarrow$ derau terakumulasi di setiap hop (*distance-limited*).
  - **Digital Regenerator:** Membandingkan sinyal dengan ambang batas (*decision threshold*). Derau dibuang, pulsa biner baru dibangkitkan bersih $\rightarrow$ tidak ada akumulasi derau.

### 5. Batasan Nyquist (Saluran Tanpa Derau / *Noiseless Channel*)
* Laju simbol/pulsa maksimum bebas *Inter-Symbol Interference* (ISI):
  $$R_s = 2 W\text{ baud (simbol/detik)}$$
* Dengan pengkodean multitingkat ($M = 2^m$ level tegangan diskrit, di mana $m = \log_2 M\text{ bit/simbol}$):
  $$C_{\text{Nyquist}} = 2 \cdot W \cdot \log_2(M) = 2 \cdot W \cdot m\text{ (bps)}$$

### 6. Teorema Kapasitas Shannon (Saluran Berderau Gaussian / *Noisy Channel*)
* Rasio Sinyal terhadap Derau (*Signal-to-Noise Ratio*):
  $$\text{SNR}_{\text{linier}} = \frac{P_{\text{sinyal}}}{P_{\text{derau}}}, \qquad \text{SNR}_{\text{dB}} = 10 \log_{10}(\text{SNR}_{\text{linier}}) \iff \text{SNR}_{\text{linier}} = 10^{(\text{SNR}_{\text{dB}} / 10)}$$
* **Batas Kapasitas Maksimum Shannon:**
  $$C_{\text{Shannon}} = W \cdot \log_2(1 + \text{SNR}_{\text{linier}})\text{ (bps)}$$
  * Jika laju bit $R \le C$: Transmisi bebas galat secara teoretis **dapat dicapai**.
  * Jika laju bit $R > C$: Transmisi bebas galat **mustahil dicapai** (galat meningkat drastis).
  * *Catatan Gabungan:* Jika soal memberikan $M$ level sekaligus $\text{SNR}$, kapasitas aktual saluran dibatasi oleh nilai terkecil: $C = \min(C_{\text{Nyquist}}, C_{\text{Shannon}})$.

---

## MATERI 4: Digitalisasi PCM, Media Fisik, Line Coding, dan Deteksi/Koreksi Galat

### 1. Digitalisasi Sinyal Analog: Pulse Code Modulation (PCM) (Merah Kontrak Kuliah)
Tiga tahapan mengubah sinyal analog menjadi aliran bit digital: **`Sample` $\rightarrow$ `Quantize` $\rightarrow$ `Encode`**:
1. **Sampling (Teorema Pencuplikan Nyquist):** Frekuensi sampling ($f_s$) minimal harus **2 kali frekuensi maksimum ($f_{\max}$)** sinyal analog agar terhindar dari *aliasing*:
   $$f_s \ge 2 \cdot f_{\max}\text{ (sampel/detik atau Hz)}$$
   *(Contoh: Suara telepon $f_{\max} = 4\text{ kHz} \implies f_s = 2 \times 4000 = 8000\text{ sampel/detik}$, interval antar-sampel $T_s = 1/8000 = 125\ \mu\text{s}$).*
2. **Quantization (Kuantisasi):** Membulatkan nilai amplitudo kontinu hasil cuplikan ke salah satu dari $L$ level diskrit terdekat. Jika menggunakan $n\text{ bit/sampel}$, maka jumlah level kuantisasi:
   $$L = 2^n\text{ level} \iff n = \log_2(L)\text{ bit/sampel}$$
   - Selisih antara nilai asli dan nilai kuantisasi disebut **Quantization Error / Quantization Noise**.
   - **Non-Uniform Quantization (Companding):** Menggunakan kurva logaritmik ($\mu$-law di Amerika/Jepang, $A$-law di Eropa/Indonesia) untuk memperhalus step pada amplitudo suara lemah dan memperlebar step pada suara keras.
3. **Encoding (Pengkodean Biner):** Mengubah setiap level kuantisasi menjadi kata kode biner $n$-bit.
   $$\text{Bit Rate PCM } (R) = f_s \times n = 2 \cdot f_{\max} \cdot \log_2(L)\text{ (bps)}$$

### 2. Media Transmisi Fisik (*Physical Transmission Media*)
| Jenis Media | Karakteristik Fisik & Prinsip Kerja | Keunggulan & Penggunaan Utama |
| :--- | :--- | :--- |
| **Twisted Pair (UTP / STP)** | Sepasang kawat tembaga dipilin (*twisted*) agar interferensi elektromagnetik dari luar saling meniadakan. Konektor **RJ-45 Ethernet menggunakan 4 pin aktif: Pin 1, 2 (TX) dan Pin 3, 6 (RX)**. | Murah, mudah dipasang; standar LAN kabel (Cat5e/Cat6 hingga $1-10\text{ Gbps}$ jarak $\le 100\text{ m}$). |
| **Coaxial Cable** | Konduktor tembaga inti tunggal dikelilingi isolator dielektrik dan pelindung anyaman logam (*braided shield*). | Lebih kebal noise dibanding UTP; digunakan pada TV kabel (CATV) dan Ethernet klasik (10Base2/10Base5). |
| **Multi-Mode Fiber (MMF)** | Serat optik dengan diameter *core* besar ($50$ atau $62,5\ \mu\text{m}$), sumber cahaya **LED**. Cahaya memantul dalam banyak sudut (*multiple paths*). | Mengalami *modal dispersion* (pelebaran pulsa); cocok untuk jarak pendek (antar-lantai gedung / kampus). |
| **Single-Mode Fiber (SMF)** | Serat optik dengan diameter *core* sangat sempit ($8-10\ \mu\text{m}$), sumber cahaya **Laser diode**. Cahaya merambat lurus dalam satu mode tunggal. | Redaman sangat rendah ($0,2\text{ dB/km}$), bebas dispersi modal; tulang punggung (*backbone*) bawah laut & antar-kota puluhan km. |

### 3. Pengkodean Saluran (*Line Coding*) (Merah Kontrak Kuliah)
Mengubah deretan bit `'0'` dan `'1'` menjadi bentuk gelombang tegangan digital (*baseband*). **7 Kriteria Desain:** daya pancar rendah, *bit timing/clock recovery*, efisiensi bandwidth, **eliminasi komponen DC** (mencegah *signal droop* di kopling AC/transformator), deteksi galat, kebal polaritas terbalik, dan biaya rendah.

| Skema Line Coding | Aturan Konversi Bit ke Level Tegangan | Komponen DC | Clock Recovery (Sinkronisasi) | Catatan & Penggunaan |
| :--- | :--- | :---: | :---: | :--- |
| **Unipolar NRZ** | `'1'` $= +V$, `'0'` $= 0\text{V}$ | Ada (Tinggi) | Buruk (hilang di deret `'0'`/`'1'`) | Paling sederhana, tidak dipakai di jaringan jarak jauh. |
| **Polar NRZ-L** | `'0'` $= +V$, `'1'` $= -V$ *(atau sebaliknya: `'1'` $=+V$, `'0'` $=-V$; **wajib tulis asumsi!**)* | Ada | Buruk pada bit kembar panjang | Standar antarmuka serial pendek (RS-232). |
| **Polar NRZ-I** | `'1'` = **Transisi** (balik level tegangan)<br>`'0'` = **Tetap** (tidak ada transisi) | Ada | Baik untuk deret `'1'`, buruk untuk deret `'0'` | Kebal terhadap kabel terbalik (*polarity immune*); dipakai di USB & FDDI (4B/5B). |
| **Bipolar AMI** | `'0'` $= 0\text{V}$<br>`'1'` = Bergantian **$+V$ dan $-V$** | **Nol (Bebas DC)** | Baik untuk `'1'`, hilang di deret `'0'` panjang | Bisa deteksi error (*bipolar violation*); dipakai pada jalur T-1. |
| **Manchester** | Transisi di **tengah setiap bit**:<br>`'0'` = Tinggi ke Rendah ($\uparrow\downarrow$)<br>`'1'` = Rendah ke Tinggi ($\downarrow\uparrow$) *(IEEE 802.3)* | **Nol (Bebas DC)** | **Sangat Baik** (*Self-clocking* di tiap bit) | Dipakai di **Ethernet 10Base-T**. Kelemahan: butuh **2x bandwidth** NRZ ($R_{\text{baud}} = 2R_{\text{bit}}$). |
| **Differential Manchester** | Transisi di **tengah bit** selalu ada (clock).<br>`'0'` = **Ada transisi** di awal bit<br>`'1'` = **Tidak ada transisi** di awal bit | **Nol (Bebas DC)** | **Sangat Baik** + Kebal Polaritas | Dipakai di **Token Ring (IEEE 802.5)**. |

### 4. Deteksi dan Koreksi Kesalahan (*Error Detection & Correction*) (Merah Kontrak Kuliah)

#### A. Jarak Hamming (*Hamming Distance* $d_{\min}$)
* **Hamming Distance $d(v_1, v_2)$:** Jumlah posisi bit yang berbeda antara dua codeword biner (dihitung dari jumlah bit `'1'` pada hasil $v_1 \oplus v_2$).
  * *Contoh:* $d(\text{\texttt{10101}}, \text{\texttt{11110}}) \rightarrow \text{\texttt{10101}} \oplus \text{\texttt{11110}} = \text{\texttt{01011}}$ (ada 3 bit `'1'`) $\implies d = 3$.
* **Syarat Minimum Hamming Distance ($d_{\min}$):**
  - Untuk **MENDETEKSI** hingga $s$ bit error:
    $$d_{\min} \ge s + 1 \iff s_{\max} = d_{\min} - 1$$
  - Untuk **MENGOREKSI** hingga $t$ bit error:
    $$d_{\min} \ge 2t + 1 \iff t_{\max} = \left\lfloor \frac{d_{\min} - 1}{2} \right\rfloor$$
  * *Contoh:* Jika suatu kode memiliki $d_{\min} = 5$, maka kode tersebut mampu **mendeteksi** hingga $5 - 1 = \mathbf{4\text{ bit error}}$, atau **mengoreksi** hingga $(5 - 1)/2 = \mathbf{2\text{ bit error}}$.

#### B. Parity Check (Bit Paritas)
* **Even Parity (Paritas Genap):** Menambahkan 1 bit paritas sehingga total bit `'1'` pada codeword berjumlah **genap** (hasil XOR seluruh bit $= 0$).
* **Odd Parity (Paritas Ganjil):** Menambahkan 1 bit paritas sehingga total bit `'1'` berjumlah **ganjil** (hasil XOR seluruh bit $= 1$).
* *Kelemahan Paritas Tunggal:* Hanya memiliki $d_{\min} = 2$, sehingga hanya mampu mendeteksi **jumlah error bit ganjil** (1, 3, 5 bit). Jika terjadi 2 bit error sekaligus, paritas tetap terlihat benar (gagal mendeteksi).

#### C. Internet Checksum (One's Complement Addition)
Digunakan pada lapisan Network & Transport (IP, TCP, UDP):
1. Bagi data menjadi segmen-segmen $k$-bit (di soal UTS biasanya $8\text{-bit}$, di protokol nyata $16\text{-bit}$).
2. Jumlahkan seluruh segmen secara biner biasa.
3. **Aturan Wrap-Around Carry:** Jika penjumlahan menghasilkan bit *carry-out* ke-$(k+1)$ di sebelah kiri, **copot bit carry tersebut dan tambahkan ke bit paling kanan (LSB)**!
4. Lakukan **One's Complement (Inversi / NOT: `0` $\leftrightarrow$ `1`)** pada hasil akhir untuk memperoleh nilai **Checksum**.
5. Di penerima: Jumlahkan seluruh segmen data + Checksum. Jika hasil akhirnya semua bernilai **`11111111`** (atau setelah di-NOT menjadi `00000000`), maka data **bebas galat**.

#### D. Cyclic Redundancy Check (CRC / Polynomial Coding)
Digunakan pada lapisan Data Link (Ethernet, HDLC, Wi-Fi):
* Generator polinomial $G(x)$ berderajat $r$ direpresentasikan sebagai pembagi biner sepanjang $(r + 1)$ bit (contoh: $G(x) = x^3 + x^2 + 1 = 1\cdot x^3 + 1\cdot x^2 + 0\cdot x^1 + 1\cdot x^0 \rightarrow \text{\texttt{1101}}$, derajat $r = 3$).
* **Di Pengirim:** Tambahkan $r$ buah bit `0` di ujung kanan data $D(x)$, lalu bagi dengan $G(x)$ menggunakan **pembagian susun Modulo-2 (XOR tanpa pinjam/simpan)**. Sisa pembagian sepanjang $r$ bit menjadi **CRC / FCS** yang menggantikan $r$ bit `0` tadi.
* **Di Penerima:** Bagi seluruh codeword yang diterima dengan $G(x)$ secara Modulo-2.
  - Jika **Sisa $= 0$**: Frame **VALID** (ambil data asli dengan membuang $r$ bit terakhir).
  - Jika **Sisa $\ne 0$**: Frame **RUSAK / ERROR** (buang frame dan minta retransmisi).

---

## MATERI 5: Multiplexing, Hierarki Transmisi Digital, Circuit Switches, dan SS7

### 1. Pipeline Sinyal Komunikasi Digital
* **Sinyal Analog:** `Sample` ($f_s \ge 2W_s$) $\rightarrow$ `Quantize` (aproksimasi level) $\rightarrow$ `Encode` (vektor biner) $\rightarrow$ `Pulse Modulate`.
* **Sinyal Tekstual:** `Format` (pemetaan karakter langsung ke biner, misal ASCII, tanpa sampling/kuantisasi).
* **Rekonstruksi Analog di Penerima:** `Decode` $\rightarrow$ `Low-pass Filter` (menyaring frekuensi tinggi untuk memulihkan gelombang kontinu mulus).

### 2. Multiplexing: FDM, WDM, TDM, dan Statistical TDM (Merah Kontrak Kuliah)
| Teknik Multiplexing | Domain Pembagian | Sifat Alokasi | Karakteristik & Penggunaan Utama |
| :--- | :---: | :---: | :--- |
| **FDM (*Frequency-Division*)** | Pita Frekuensi ($\text{Hz}$) | Dedikatif / Tetap | Sinyal analog digeser ke *subcarrier* berbeda. Wajib dipisahkan oleh **Guard Band** untuk mencegah *crosstalk*. Contoh: Radio FM/AM, TV Analog. |
| **WDM (*Wavelength-Division*)** | Panjang Gelombang Cahaya ($\lambda$) | Dedikatif / Tetap | Versi optik dari FDM pada serat optik menggunakan prisma/grating (*Optical MUX/deMUX*). DWDM mampu menggabungkan $>160$ warna cahaya. |
| **Synchronous TDM** | Slot Waktu (*Time Slot*) | Dedikatif / Giliran Tetap | Setiap saluran mendapat jatah slot waktu tetap secara bergiliran (*round-robin*). Jika stasiun *idle*, slot waktu tetap dikirim kosong. Contoh: T-1, E-1, SONET. |
| **Statistical TDM (*Asynchronous*)** | Slot Waktu (*On-Demand*) | Dinamis Sesuai Kebutuhan | Slot waktu hanya diberikan bagi stasiun yang memiliki data. Wajib menyertakan **alamat tujuan/sumber** di tiap slot dan menggunakan *buffer*. |

* **Rumus Lebar Pita Minimum Link FDM dengan Guard Band:**
  Untuk $N$ kanal dengan lebar pita $B_{\text{kanal}}$ dan guard band $B_{\text{guard}}$:
  $$\text{Jumlah Guard Band} = N - 1$$
  $$B_{\text{total}} = (N \times B_{\text{kanal}}) + ((N - 1) \times B_{\text{guard}})$$

### 3. Hierarki Multiplexing Analog (FDM) & Digital (PDH / SONET)
* **Hierarki Analog FDM:**
  - **Group:** $12\text{ kanal suara} \times 4\text{ kHz} = \mathbf{48\text{ kHz}}$ ($60-108\text{ kHz}$).
  - **Supergroup:** $5\text{ Group} = 60\text{ kanal} = \mathbf{240\text{ kHz}}$.
  - **Mastergroup:** $10\text{ Supergroup} = 600\text{ kanal} = \mathbf{2,4\text{ MHz}}$.
* **Hierarki Digital T-Carrier, E-Carrier, dan SONET/SDH:**
  - **DS-0:** $1\text{ kanal suara PCM} = \mathbf{64\text{ kbps}}$.
  - **T-1 (DS-1 Amerika):** $24\text{ kanal DS-0} \times 8\text{ bit} + 1\text{ bit framing} = 193\text{ bit/frame} \times 8000\text{ frame/s} = \mathbf{1,544\text{ Mbps}}$.
  - **E-1 (Eropa/Indonesia):** $32\text{ kanal} \times 64\text{ kbps}$ (30 kanal suara + 2 kanal signaling/framing) $= \mathbf{2,048\text{ Mbps}}$.
  - **SONET / SDH (Optik):** Mengirim $8000\text{ frame/detik}$ ($1\text{ frame per } 125\ \mu\text{s}$).
    - **STS-1 (OC-1):** $\mathbf{51,84\text{ Mbps}}$.
    - **STS-3 (OC-3 / STM-1):** $3 \times 51,84 = \mathbf{155,52\text{ Mbps}}$.
    - **STS-12 (OC-12 / STM-4):** $\mathbf{622,08\text{ Mbps}}$.

### 4. Arsitektur Circuit Switches: Space-Division vs. Time-Division (Merah Kontrak Kuliah)
Sakelar sirkuit (*circuit switch*) menghubungkan saluran masuk (*inlets*) ke saluran keluar (*outlets*) secara fisik maupun waktu:

| Jenis Sakelar Sirkuit | Prinsip Kerja & Struktur | Kelebihan & Keterbatasan |
| :--- | :--- | :--- |
| **Crossbar Switch** (*Space-Division*) | Matriks kisi-kisi $N$ input $\times N$ output dengan sakelar elektronik pada setiap titik potong (*crosspoint*). | **Non-blocking** (selalu bisa terhubung selama output bebas), namun butuh **$N^2$ crosspoints** (terlalu mahal untuk $N$ besar). |
| **Multistage Switch / Clos Network** (*Space-Division*) | Membagi matriks besar menjadi 3 tahap sakelar kecil (*Input stage $\rightarrow$ Middle stage $\rightarrow$ Output stage*). | Mengurangi jumlah crosspoint secara drastis. Berpotensi mengalami *internal blocking* kecuali jumlah matriks tengah memenuhi **Syarat Clos: $m \ge 2n - 1$**. |
| **TSI (*Time-Slot Interchange*)** (*Time-Division*) | Menyimpan slot waktu TDM yang masuk ke dalam RAM (*Data Store*) secara berurutan, lalu membacanya keluar sesuai urutan pada *Control Store*. | Tidak membutuhkan titik silang fisik! Menukar koneksi cukup dengan menukar indeks pembacaan memori slot waktu (*write sequentially, read selectively*). |
| **Kombinasi TST / STS** (*Time-Space-Time*) | Menggabungkan tahap TSI (Time) dan Crossbar (Space) secara bertingkat. | Standar sakelar sentral telepon digital modern berkapasitas puluhan ribu saluran. |

### 5. Arsitektur Signaling System 7 (SS7)
SS7 adalah jaringan paket terpisah yang mengelola panggilan telepon secara **out-of-band signaling** (jalur sinyal kontrol terpisah dari jalur percakapan suara):
* **MTP Level 1, 2, 3:** Setara dengan OSI Layer 1 (Physical), Layer 2 (Data Link), dan Layer 3 (Network).
* **SCCP:** Setara Transport Layer (translasi nomor Global Title / 0800 bebas pulsa).
* **ISUP / TCAP:** Setara Upper Layers (setup panggilan PSTN/ISDN, roaming seluler HLR/VLR).

---

## MATERI 6: Protokol Peer-to-Peer, ARQ, Data Link Control, dan Flow Control

### 1. Layanan Peer-to-Peer: Connection-Oriented vs. Connectionless (Merah Kontrak Kuliah)
| Aspek Perbandingan | Layanan Connection-Oriented | Layanan Connectionless |
| :--- | :--- | :--- |
| **Tahapan Komunikasi** | **3 Fase:** Setup Koneksi $\rightarrow$ Transfer Data $\rightarrow$ Release/Disconnect. | **1 Fase:** Langsung kirim frame/datagram kapan saja tanpa pendahuluan. |
| **Pengalamatan PDU** | Alamat lengkap hanya saat Setup; saat transfer cukup menggunakan **Connection ID** pendek. | **Setiap frame wajib membawa alamat lengkap** sumber dan tujuan. |
| **Urutan & Keandalan** | Menjamin urutan kedatangan (*in-order*), bebas duplikasi, dilengkapi ARQ & Flow Control. | *Best-effort*; setiap frame dirutekan/dikirim independen, urutan bisa berubah. |
| **Contoh Protokol** | TCP (Lapis 4), HDLC ABM, PPP (Lapis 2), Frame Relay, ATM. | UDP (Lapis 4), IP (Lapis 3), Ethernet 802.3 Unnumbered (Lapis 2). |

### 2. 3 Varian Protokol ARQ (*Automatic Repeat Request*) (Merah Kontrak Kuliah)
Seluruh sistem ARQ mengandalkan 4 elemen: **Error Detection (CRC)**, **Positive ACK**, **Negative ACK (NAK)**, dan **Timeout Timer**.

| Parameter Evaluasi | Stop-and-Wait ARQ | Go-Back-N ARQ (GBN) | Selective Repeat ARQ (SR) |
| :--- | :---: | :---: | :---: |
| **Jendela Pengirim ($W_s$)** | $W_s = 1$ | $1 < W_s \le \mathbf{2^m - 1}$ | $1 < W_s \le \mathbf{2^{m-1}}$ |
| **Jendela Penerima ($W_r$)** | $W_r = 1$ | $W_r = 1$ | $W_r = W_s \le \mathbf{2^{m-1}}$ |
| **Perilaku Retransmisi** | Tunggu ACK sebelum kirim frame berikutnya. | Mengulang frame rusak **beserta seluruh frame setelahnya** yang sudah terkirim. | **Hanya mengulang 1 frame spesifik** yang rusak/hilang. |
| **Perilaku Penerima saat Out-of-Order** | Tidak relevan ($W_s=1$). | **Membuang (*discard*)** semua frame di luar urutan dan mengirim ACK kumulatif terakhir. | **Menyimpan (*buffer*)** frame di luar urutan hingga frame yang hilang tiba. |
| **Kebutuhan Buffer Penerima** | Minimal ($1\text{ frame}$). | Minimal ($1\text{ frame}$). | **Besar ($W_r = 2^{m-1}\text{ frame}$)**. |
| **Sensitivitas Jarak ($t_{\text{prop}}$)** | Sangat buruk pada jarak jauh / satelit. | Baik jika $W_s$ cukup besar dan error rendah. | **Paling efisien**, independen dari jarak. |

### 3. Batasan Matematis Ukuran Jendela ($m$ bit Sequence Number)
Ruang nomor urut maksimal adalah $2^m$ (bernomor $0$ s.d. $2^m - 1$):
* **Stop-and-Wait:** Cukup $m = 1\text{ bit}$ (nomor urut `0` dan `1` bergantian) untuk membedakan frame baru dengan frame duplikat apabila ACK hilang.
* **Go-Back-N: $W_s \le 2^m - 1$**  
  *Mengapa tidak boleh $W_s = 2^m$?* Jika $m=2$ ($2^2=4$) dan $W_s=4$, pengirim mengirim frame `0, 1, 2, 3`. Penerima menerima keempatnya dan memajukan $R_{\text{next}}$ kembali ke `0`. Jika semua ACK hilang di jalan, pengirim mengalami *timeout* dan mengirim ulang frame `0` lama. Karena penerima sedang mengharapkan nomor `0` baru, frame `0` lama diterima sebagai data baru (**duplikasi fatal**)!
* **Selective Repeat: $W_s + W_r \le 2^m \implies W_s = W_r \le 2^{m-1}$**  
  Membagi ruang nomor urut tepat menjadi dua agar jendela maju milik penerima tidak pernah bertumpang tindih dengan jendela retransmisi milik pengirim.
  * *Contoh Cepat ($m = 3\text{ bit} \implies 2^3 = 8$):* Maksimum $W_s$ pada **GBN adalah $7$**, sedangkan pada **SR adalah $4$**!

### 4. Rumus Efisiensi Transmisi ARQ ($\eta$)
Didefinisikan parameter normalisasi delay-bandwidth: $a = \frac{t_{\text{prop}}}{t_{\text{frame}}} = \frac{t_{\text{prop}} \cdot R}{n_f}$.
* **Efisiensi Bebas Galat ($P_f = 0$, abaikan overhead header):**
  $$\eta_{\text{SW}} = \frac{1}{1 + 2a}, \qquad \eta_{\text{Sliding Window}} = \min\left(1, \frac{W_s}{1 + 2a}\right)$$
* **Efisiensi Lengkap dengan Probabilitas Galat Frame ($P_f$) dan Overhead ($n_o$):**
  - **Stop-and-Wait:** $\eta_{\text{SW}} = \frac{(1 - P_f)(1 - n_o/n_f)}{1 + n_a/n_f + 2a}$
  - **Go-Back-N:** $\eta_{\text{GBN}} = \frac{1 - P_f}{1 + (W_s - 1)P_f} \left(1 - \frac{n_o}{n_f}\right)$
  - **Selective Repeat:** $\eta_{\text{SR}} = (1 - P_f)\left(1 - \frac{n_o}{n_f}\right)$

### 5. Flow Control: XON/XOFF & Sliding Window
* **XON/XOFF (In-Band Flow Control):** Penerima mengirim karakter kontrol `XOFF` (`Ctrl-S`) saat buffer hampir penuh, dan `XON` (`Ctrl-Q`) saat buffer kembali lega.
  $$\text{Ambang Batas Minimum Sisa Buffer saat XOFF Dikirim} = 2 \cdot t_{\text{prop}} \cdot R\text{ (bit)}$$
  *(Karena selama sinyal XOFF merambat ke pengirim [$t_{\text{prop}}$], data yang sudah terlanjur melayang di kabel sepanjang $2 t_{\text{prop}} R$ masih akan terus masuk ke buffer penerima!)*
* **TCP Advertised Window Flow Control:**
  $$W_A = W_R - (R_{\text{new}} - R_{\text{last}})$$

### 6. Fungsi Adaptasi: 4 Metode Framing Data Link (Merah Kontrak Kuliah)
1. **Character Count:** Field header menyebutkan jumlah karakter dalam frame (berbahaya jika nilai count terkorupsi derau).
2. **Character-Oriented Framing (Byte Stuffing Klasik):** Diawali `DLE STX` dan diakhiri `DLE ETX`. Jika di dalam data terdapat byte `DLE`, pengirim menyisipkan `DLE` ekstra di depannya (`DLE` $\rightarrow$ `DLE DLE`).
3. **Bit-Oriented Framing (Bit Stuffing - HDLC):** Menggunakan flag pembatas awal dan akhir **`01111110` (`0x7E`)**.
   - **Aturan Pengirim:** Setiap kali muncul **5 bit `'1'` berturut-turut** di dalam data payload, pengirim **wajib menyisipkan satu bit `'0'`** (`11111` $\rightarrow$ `111110`).
   - **Aturan Penerima:** Jika melihat `11111` diikuti `0`, buang bit `0` tersebut (*destuffing*). Jika diikuti `10` (`01111110`), itu adalah batas akhir frame.
4. **PPP Byte Stuffing:** Flag `0x7E`, karakter escape `0x7D`. Jika `0x7E` atau `0x7D` muncul di payload, sisipkan `0x7D` lalu byte asli di-XOR dengan `0x20`:
   - `0x7E` di dalam data $\rightarrow$ dikirim sebagai **`0x7D 0x5E`**
   - `0x7D` di dalam data $\rightarrow$ dikirim sebagai **`0x7D 0x5D`**

### 7. Standar Protokol Data Link: HDLC & PPP (Merah Kontrak Kuliah)
* **HDLC (*High-Level Data Link Control*):**
  - Struktur Frame: `Flag (01111110)` | `Address (8b)` | `Control (8/16b)` | `Information (Payload)` | `FCS/CRC (16/32b)` | `Flag (01111110)`.
  - **3 Jenis Frame HDLC (Berdasarkan Bit Pertama Control Field):**
    1. **I-Frame (*Information* - diawali bit `0`):** Membawa data pengguna, nomor urut kirim $N(S)$, dan ACK tumpangan (*piggybacked*) $N(R)$.
    2. **S-Frame (*Supervisory* - diawali bit `10`):** Kendali ARQ & Flow Control tanpa payload data:
       - `RR` (*Receive Ready*): ACK positif + siap terima frame.
       - `RNR` (*Receive Not Ready*): ACK positif + **rem Flow Control** (buffer penuh, tahan pengiriman!).
       - `REJ` (*Reject*): NAK untuk meminta retransmisi mulai frame $N(R)$ (**Go-Back-N**).
       - `SREJ` (*Selective Reject*): NAK untuk meminta retransmisi satu frame $N(R)$ saja (**Selective Repeat**).
    3. **U-Frame (*Unnumbered* - diawali bit `11`):** Manajemen sesi link (`SABM` untuk buka koneksi ABM, `DISC` untuk putus koneksi, `UA` untuk konfirmasi).
* **PPP (*Point-to-Point Protocol*):**
  - Siklus Hidup Sesi: **`Dead` $\rightarrow$ `Establish (LCP)` $\rightarrow$ `Authenticate (PAP/CHAP)` $\rightarrow$ `Network (NCP/IPCP)` $\rightarrow$ `Open` $\rightarrow$ `Terminate`**.
  - **LCP (*Link Control Protocol*):** Membangun, mengonfigurasi, menguji, dan menutup sambungan data link.
  - **PAP vs. CHAP:** PAP mengirim password dalam *plain text* (2-way, tidak aman); CHAP menggunakan skema *3-way challenge-response* dengan hash MD5 (aman dari penyadapan).
  - **NCP (*Network Control Protocol* / IPCP):** Mengonfigurasi protokol Network Layer (alokasi alamat IP dinamis di atas PPP).

---

## MATERI 7: Medium Access Control (MAC), LAN Standard, dan Bridges

### 1. Parameter Normalisasi $a$ & Protokol Random Access
$$a = \frac{t_{\text{prop}}}{t_{\text{trans}}} = \frac{R \cdot d}{v \cdot L}$$

| Protokol MAC | Periode Rawan (*Vulnerable Period*) | Efisiensi / Throughput Maksimum ($S_{\max}$) | Karakteristik Perilaku |
| :--- | :---: | :---: | :--- |
| **Pure ALOHA** | $2 \cdot t_{\text{frame}}$ | $\frac{1}{2e} \approx \mathbf{18,4\%}$ (pada $G = 0,5$) | Kirim kapan saja tanpa dengar saluran. |
| **Slotted ALOHA** | $1 \cdot t_{\text{frame}}$ | $\frac{1}{e} \approx \mathbf{36,8\%}$ (pada $G = 1,0$) | Transmisi hanya boleh dimulai di awal slot waktu diskrit (**2x lebih efisien dari Pure ALOHA**). |
| **1-Persistent CSMA** | $t_{\text{prop}}$ | Tergantung $a$ | Dengar saluran; jika sibuk tunggu sampai idle lalu **langsung kirim ($p=1$)**. |
| **Non-Persistent CSMA** | $t_{\text{prop}}$ | Tinggi pada beban berat | Jika saluran sibuk, **tidak terus mendengar**, melainkan tidur acak dulu baru cek lagi. |
| **$p$-Persistent CSMA** | $t_{\text{prop}}$ | Kompromi optimal | Saat saluran idle, kirim dengan peluang $p$, atau tunda 1 slot dengan peluang $(1-p)$. |
| **CSMA/CD (Ethernet)** | $2 \cdot t_{\text{prop}}$ | $\eta = \mathbf{\frac{1}{1 + 6,44a}}$ | Jika mendeteksi tabrakan saat mengirim, **langsung hentikan transmisi**, kirim *Jam Signal*, dan jalankan **Binary Exponential Backoff**. |

### 2. Syarat Ukuran Frame Minimum CSMA/CD (Ethernet 64 Byte = 512 Bit)
Agar pengirim dapat mendeteksi tabrakan sebelum selesai memancarkan bit terakhir dari framenya, waktu transmisi frame ($t_{\text{frame}} = L/R$) minimal harus sama dengan **waktu rambat bolak-balik terjauh ($2 \cdot t_{\text{prop}}$)**:
$$\frac{L_{\min}}{R} \ge 2 \cdot t_{\text{prop}} \iff L_{\min} \ge 2 \cdot t_{\text{prop}} \cdot R = \frac{2 \cdot d \cdot R}{v}$$
* *Contoh Standar Ethernet 10 Mbps:* Untuk $2 t_{\text{prop}} = 51,2\ \mu\text{s} \implies L_{\min} = 10\text{ Mbps} \times 51,2\ \mu\text{s} = \mathbf{512\text{ bit} = 64\text{ byte}}$.
* *Konsekuensi Rekayasa:* Jika kecepatan jaringan dinaikkan **10 kali lipat** (misal dari $10\text{ Mbps}$ ke $100\text{ Mbps}$), maka kita harus **menaikkan $L_{\min}$ 10 kali lipat** ATAU **memperpendek jarak maksimum kabel $d$ menjadi $1/10$ kali semula** (dari $2500\text{ m}$ menjadi $250\text{ m}$)!

### 3. Standar LAN IEEE 802 & FDDI (Merah Kontrak Kuliah)
* **Pemisahan Sublayer Data Link pada LAN (IEEE 802):**
  1. **LLC (*Logical Link Control* - IEEE 802.2):** Sublapisan atas yang menyediakan antarmuka seragam ke Network Layer (SAP, flow control, error control).
  2. **MAC (*Medium Access Control*):** Sublapisan bawah yang menangani aturan akses media fisik, pengalamatan MAC 48-bit (6 byte: 24-bit OUI pabrik + 24-bit NIC spesifik), dan frame check sequence (CRC-32).
* **Daftar Standar Utama:**
  - **IEEE 802.3 (Ethernet):** Topologi logis Bus / fisik Star (Switch), metode akses **CSMA/CD**.
  - **IEEE 802.5 (Token Ring):** Topologi logis Ring / fisik Star (MAU), metode akses **Token Passing** dengan *Differential Manchester*. Bebas tabrakan (*collision-free*), deterministik pada beban tinggi.
  - **IEEE 802.11 (Wi-Fi Wireless LAN):** Metode akses **CSMA/CA (*Collision Avoidance*)** dengan mekanisme **RTS/CTS** untuk mengatasi masalah *Hidden Terminal*.
  - **FDDI (*Fiber Distributed Data Interface*):** LAN serat optik kecepatan **100 Mbps** berbasis **Token Passing**. Menggunakan **Dual Counter-Rotating Rings** (Primary & Secondary ring berlawanan arah): jika serat optik terputus, stasiun di dekat titik putus otomatis melakukan *wrap-around* (*self-healing*) sehingga cincin tetap utuh!

### 4. Transparent Bridges, Switch Learning & Spanning Tree Protocol (STP) (Merah Kontrak Kuliah)

#### A. Cara Kerja Transparent Bridge / Layer-2 Switch (Tabel Forwarding)
Bridge/Switch bekerja di **Data Link Layer (Lapis 2)** dan membangun tabel MAC secara otomatis (**Self-Learning / Backward Learning**):
1. **Saat Frame Masuk:** Baca **Alamat MAC Sumber (*Source MAC*)** dan catat pasangan `(Source MAC, Port Masuk)` ke dalam tabel forwarding.
2. **Saat Menentukan Port Keluar (Cek *Destination MAC*):**
   - **Kasus 1 (Alamat Tujuan BELUM ADA di tabel):** Lakukan **Flooding** — teruskan frame ke **semua port KECUALI port masuk asal**.
   - **Kasus 2 (Alamat Tujuan ADalah Broadcast `FF:FF:FF:FF:FF:FF`):** Lakukan **Flooding** ke semua port kecuali port asal.
   - **Kasus 3 (Alamat Tujuan SUDAH ADA di tabel & port tujuan $\ne$ port asal):** Lakukan **Forwarding** — kirim frame **hanya ke port tujuan tersebut**.
   - **Kasus 4 (Alamat Tujuan SUDAH ADA di tabel & port tujuan $=$ port asal):** Lakukan **Filtering (Discard)** — buang frame karena pengirim dan penerima berada di segmen fisik yang sama!

#### B. Spanning Tree Protocol (STP - IEEE 802.1D)
* **Masalah Loop pada Bridge:** Jika terdapat jalur redundan (loop tertutup) antar-bridge, frame *unknown unicast* atau *broadcast* akan di-*flooding* berputar-putar selamanya (**Broadcast Storm**), menggandakan frame, dan merusak tabel MAC.
* **Solusi STP:** Bridge saling bertukar pesan **BPDU (*Bridge Protocol Data Unit*)** untuk memangkas topologi fisik ber-loop menjadi **pohon bebas loop (*loop-free spanning tree*)**:
  1. Memilih satu **Root Bridge** (bridge dengan *Bridge ID* terkecil).
  2. Menentukan **Root Port** pada setiap non-root bridge (port dengan jalur *cost* terendah menuju Root Bridge).
  3. Menentukan satu **Designated Port** untuk setiap segmen LAN.
  4. Menonaktifkan seluruh port sisanya ke status **Blocking Port** (tidak meneruskan frame data, namun siap aktif otomatis jika jalur utama putus).

#### C. Perbandingan Perangkat Jaringan: Hub vs. Bridge/Switch vs. Router
| Perangkat | Lapis OSI | Satuan PDU | Memecah Collision Domain? | Memecah Broadcast Domain? | Fungsi Utama |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Repeater / Hub** | **1 (Physical)** | Bit | **TIDAK** (1 Collision Domain bersama) | **TIDAK** (1 Broadcast Domain) | Menguatkan & menyalin bit ke semua port. |
| **Bridge / Switch** | **2 (Data Link)** | Frame | **YA** (Tiap port = 1 Collision Domain) | **TIDAK** (Broadcast diteruskan ke semua port) | *Filtering & Forwarding* berdasarkan **MAC Address**. |
| **Router** | **3 (Network)** | Packet | **YA** | **YA** (Menghentikan broadcast lokal) | *Routing* lintas subnet/jaringan berdasarkan **IP Address**. |

---

## RINGKASAN CEPAT 7 KISI-KISI UTAMA BU SHELVIE

### 1. 3 Varian Protokol ARQ & Ukuran Jendela
* **Stop-and-Wait:** $W_s=1, W_r=1$, sequence number 1-bit (`0` dan `1`), timer per frame.
* **Go-Back-N:** $W_s \le 2^m - 1, W_r=1$. Pipelining pengiriman. Jika 1 frame rusak/hilang, pengirim mengulang frame tersebut dan **seluruh frame setelahnya**. Penerima membuang (*discard*) frame *out-of-order*.
* **Selective Repeat:** $W_s = W_r \le 2^{m-1}$. Pengirim **hanya mengulang frame spesifik** yang rusak/hilang. Penerima wajib memiliki buffer berukuran $W_r$ untuk menampung frame *out-of-order*.

### 2. Cara Menghitung Efisiensi Kanal ARQ & MAC
* Parameter normalisasi: $a = \frac{t_{\text{prop}}}{t_{\text{frame}}} = \frac{R \cdot d}{v \cdot L}$.
* **Stop-and-Wait:** $\eta = \frac{1}{1 + 2a}$.
* **Sliding Window Ideal:** $\eta = \min\left(1, \frac{W_s}{1 + 2a}\right)$.
* **Go-Back-N dengan Error ($P_f$):** $\eta = \frac{1 - P_f}{1 + (W_s - 1)P_f} \left(1 - \frac{n_o}{n_f}\right)$.
* **Selective Repeat:** $\eta = (1 - P_f)\left(1 - \frac{n_o}{n_f}\right)$ *(independen dari jarak $t_{\text{prop}}$!)*.
* **CSMA/CD Ethernet:** $\eta = \frac{1}{1 + 6,44a}$.

### 3. Fungsi Adaptasi: Bit Stuffing vs. Byte Stuffing
* **Tujuan Framing:** Menambahkan delimiter awal dan akhir frame pada aliran bit lapisan fisik.
* **Bit Stuffing (HDLC):** Flag `01111110`. Pengirim menyisipkan bit `'0'` otomatis setelah menemukan **LIMA bit `'1'` berturut-turut** di dalam payload. Penerima membuang bit `'0'` tersebut (*destuffing*).
* **Byte Stuffing (PPP):** Flag `0x7E`, escape `0x7D`. Pola `0x7E` di payload diubah menjadi `0x7D 0x5E` (`0x7E ^ 0x20 = 0x5E`). Pola `0x7D` diubah menjadi `0x7D 0x5D`.

### 4. Flow Control: Buffer XON/XOFF & Sliding Window
* **XON/XOFF:** In-band flow control.
  $$\text{Ambang Batas Minimum Sisa Buffer saat XOFF Dikirim} = 2 \cdot t_{\text{prop}} \cdot R\text{ (bit)}$$
  *(Wajib menyisakan ruang penampung frame in-flight bolak-balik di kabel sebelum transmisi berhenti).*
* **TCP Sliding Window:** Kuota kredit jendela iklan (*Advertised Window*):
  $$W_A = W_R - (R_{\text{new}} - R_{\text{last}})$$

### 5. Addressing: Fisik (MAC) vs. Logik (IP) & Router
* **MAC Address (Lapis 2):** 48-bit (6 byte) heksadesimal, beralamat *flat/hardware*, unik pabrik (IEEE OUI). Hanya berlaku di segmen lokal (*hop-by-hop*). **SELALU BERUBAH di setiap router**.
* **IP Address (Lapis 3):** 32-bit (IPv4) / 128-bit (IPv6) hierarkis (NetID + HostID). Mengatur ruting global ujung-ke-ujung (*end-to-end*). **TIDAK PERNAH BERUBAH dari sumber ke tujuan akhir**.

### 6. Data Link Control: Connection-Oriented vs. Connectionless
* **Connection-Oriented:** Memiliki 3 fase (Setup $\rightarrow$ Transfer $\rightarrow$ Teardown), menggunakan Connection ID pendek, reservasi buffer di awal, dilengkapi nomor urut dan ARQ (contoh: HDLC ABM, PPP, TCP di Lapis 4).
* **Connectionless:** Tanpa fase setup (1 fase langsung kirim), setiap frame membawa alamat lengkap sumber dan tujuan, bersifat *best-effort* (contoh: Ethernet 802.3, IP di Lapis 3, UDP di Lapis 4).

### 7. Manajemen Sesi Link: Siklus PPP & Format Frame HDLC
* **Siklus Hidup PPP:** `Dead` $\rightarrow$ `Establish (LCP)` $\rightarrow$ `Authenticate (PAP/CHAP)` $\rightarrow$ `Network (NCP/IPCP)` $\rightarrow$ `Open (Transfer)` $\rightarrow$ `Terminate`.
  - PAP: 2-way handshake, plain text (tidak aman).
  - CHAP: 3-way challenge-response, hash MD5 (aman).
* **3 Format Frame HDLC:**
  - **I-Frame (bit `0`):** Membawa data pengguna + piggybacked ACK $N(R)$.
  - **S-Frame (bit `10`):** Kendali aliran & ARQ: `RR` (siap), `RNR` (rem buffer), `REJ` (NAK GBN), `SREJ` (NAK SR).
  - **U-Frame (bit `11`):** Manajemen link (`SABM` aktifkan mode ABM, `DISC` putus link, `UA` unnumbered ack).
