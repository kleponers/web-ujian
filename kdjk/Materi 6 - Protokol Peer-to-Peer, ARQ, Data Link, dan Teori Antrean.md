# Materi 6: Protokol Peer-to-Peer, ARQ, Data Link, dan Teori Antrean

## 1. Fondasi Protokol Peer-to-Peer dan Model Layanan Jaringan

Arsitektur jaringan komputer modern dibangun di atas prinsip pemisahan fungsi secara berlapis (*layered architecture*). Pemisahan fungsionalitas antara entitas pada lapisan ke-$n$ (*layer-$n$*) sangat krusial untuk mengisolasi kompleksitas transmisi data, memungkinkan interoperabilitas antarperangkat yang heterogen, serta memfasilitasi evolusi independen dari setiap protokol tanpa merusak lapisan di sekitarnya.

---

### Interaksi Entitas Protokol dan Struktur Data

Dalam hierarki arsitektur jaringan berlapis:
* **Service Access Point (SAP):** Titik antarmuka tempat entitas lapisan ke-$(n+1)$ memanggil layanan lapisan ke-$n$.
* **Service Data Unit (SDU):** Unit data murni yang diserahkan dari lapisan ke-$(n+1)$ ke lapisan ke-$n$.
* **Protocol Data Unit (PDU):** Unit data formal yang dipertukarkan antar-entitas peer pada lapisan ke-$n$. PDU dibentuk dari enkapsulasi SDU dengan menambahkan *Header* dan/atau *Trailer*:

$$\text{PDU}_n = \text{Header}_n + \text{SDU}_{n+1} (+ \text{Trailer}_n)$$

```
 Lapisan (n+1)   [ Entitas Lapisan (n+1) ] ───> (Menyerahkan SDU)
                            │
 Lapisan (n)     [ Entitas Lapisan (n)   ] <─── Pertukaran PDU (Header + SDU) ───> [ Entitas Lapisan (n) ]
                            │
 Lapisan (n-1)   [ Layanan Lapisan (n-1) ]
```

---

### Klasifikasi Model Layanan: Connection-Oriented vs. Connectionless

| Parameter Evaluasi | Layanan Berbasis Koneksi (*Connection-Oriented*) | Layanan Tanpa Koneksi (*Connectionless*) |
| :--- | :--- | :--- |
| **Fase Transmisi** | Wajib melalui **3 fase:** Pembentukan (*Setup*), Transfer data (SDU), dan Penutupan (*Disconnect*). | **Tanpa fase setup/disconnect;** pesan/SDU langsung dikirimkan secara mandiri. |
| **Pengalamatan per Pesan** | Alamat lengkap hanya dibutuhkan saat *setup*; paket data selanjutnya cukup menggunakan **pengenal koneksi pendek (*connection identifier*)**. | Setiap pesan wajib membawa informasi pengalamatan sumber dan tujuan secara lengkap (*full addressing*). |
| **Alokasi Sumber Daya** | Parameter dinegosiasikan di awal (ISN, buffer) dan sumber daya **dipesan terlebih dahulu (*reserved*)**. | **Tidak ada reservasi buffer** atau penyiapan status awal di penerima. |
| **Contoh Protokol** | **TCP** (Transport), **PPP** (Data Link). | **UDP** (Transport), **IP** (Network). |

---

### Hop-by-Hop Control vs. End-to-End Control

* **Hop-by-Hop Control (Lapisan Data Link):**  
  Beroperasi di atas tautan fisik langsung (*wire-like*). Frame rusak langsung dideteksi pada saluran fisik tunggal sehingga pemulihan galat berlangsung sangat cepat. Namun, **tidak dapat menjamin kebenaran transmisi jika terjadi kegagalan/kerusakan data pada router perantara (*intermediate nodes*)**.
* **End-to-End Control (Lapisan Transport):**  
  Beroperasi langsung antara sistem sumber dan tujuan. Menjamin integritas data secara mutlak melintasi jaringan mesh heterogen.  
  *Prinsip Desain Internet:* Menempatkan kecerdasan/kontrol di tepi jaringan (*edge*) dan menjaga inti jaringan (*core*) tetap sederhana (*dumb core*), menghasilkan skalabilitas masif.

---

## 2. Analisis Mendalam Protokol ARQ (*Automatic Repeat Request*)

Protokol ARQ menjamin aliran data diterima secara tepat, bebas galat bit, dan tanpa duplikasi melintasi saluran yang tidak andal.

### 4 Elemen Dasar Sistem ARQ:
1. **Kode Pendeteksi Galat:** Cyclic Redundancy Check (CRC).
2. **Sinyal ACK (*Positive Acknowledgment*):** Konfirmasi penerimaan frame benar.
3. **Sinyal NAK (*Negative Acknowledgment*):** Notifikasi frame rusak atau di luar urutan.
4. **Mekanisme Tenggat Waktu (*Timeout*):** Pewaktu (*timer*) pemancar yang memicu retransmisi otomatis jika ACK tidak kunjung tiba.

---

### Stop-and-Wait ARQ

Pemancar mengirim 1 frame, menyalakan timer, dan menghentikan pengiriman hingga menerima ACK sebelum mengirim frame berikutnya.

#### Urgensi Penomoran Urut 1-Bit ($S_{\text{last}}$ dan $R_{\text{next}}$):
Header frame memuat nomor urut pengirim ($S_{\text{last}} \in \{0, 1\}$) dan ACK memuat nomor urut yang diharapkan penerima ($R_{\text{next}} \in \{0, 1\}$).  
*Jika tanpa nomor urut pada ACK:* Keterlambatan ACK (premature timeout) dapat menyebabkan pemancar salah menafsirkan ACK frame lama sebagai konfirmasi frame baru! Penomoran 1-bit terbukti secara matematis sudah cukup untuk Stop-and-Wait.

#### Formula Total Waktu ($t_0$) & Efisiensi:
$$t_0 = t_f + 2 t_{\text{prop}} + 2 t_{\text{proc}} + t_a$$

$$\eta_{SW} = (1 - P_f) \cdot \frac{1 - \frac{n_o}{n_f}}{1 + \frac{n_a}{n_f} + \frac{2(t_{\text{prop}}+t_{\text{proc}})R}{n_f}}$$

Jika *Delay-Bandwidth Product* ($2 t_{\text{prop}} R$) besar atau BER tinggi ($P_f \to 1$), efisiensi Stop-and-Wait anjlok mendekati $0\%$.

---

### Go-Back-N ARQ (GBN)

Menggunakan teknik *pipelining* dengan jendela pemancar (*send window*) sebesar $W_s$ frame.

#### Batasan Ukuran Jendela: $W_s \le 2^m - 1$
Dengan nomor urut $m$-bit ($0$ hingga $2^m - 1$):
* ⚠️ **Bukti Skenario Kegagalan jika $W_s = 2^m$:**  
  Misal $m=2$ bit (nomor urut $\{0, 1, 2, 3\}$). Jika $W_s = 4$:
  1. Pemancar mengirim frame 0, 1, 2, 3.
  2. Penerima menerima seluruh frame dengan benar, memajukan $R_{\text{next}}$ dari 0 kembali ke 0 (karena berputar $0 \to 1 \to 2 \to 3 \to 0$), lalu mengirim ACK.
  3. Seluruh ACK hilang di jaringan.
  4. Pemancar timeout untuk frame 0 dan mengirim ulang frame 0 lama.
  5. Penerima menerima frame 0. Karena saat ini $R_{\text{next}} = 0$, **penerima tidak dapat membedakan apakah frame 0 ini adalah data baru pada putaran berikutnya atau retransmisi frame 0 lama!** Data lama diterima ganda sebagai data baru.  
  *Maka, batas mutlak adalah $W_s \le 2^m - 1$.*

#### Perilaku Penerima:
Penerima hanya menerima frame yang berurutan sempurna ($S_{\text{last}} = R_{\text{next}}$). Frame yang tiba di luar urutan (*out-of-sequence*) langsung **dibuang**.

#### Formula Efisiensi Go-Back-N:
$$\eta_{GBN} = \frac{1 - P_f}{1 + (W_s - 1) P_f} \left(1 - \frac{n_o}{n_f}\right)$$

---

### Selective Repeat ARQ (SR)

Hanya mengirim ulang frame spesifik yang rusak atau hilang.

#### Mekanisme Buffer Penerima:
Penerima mengalokasikan jendela penerima $W_r > 1$. Frame yang tiba di luar urutan (*out-of-sequence*) tetap diterima dan disimpan dalam buffer penerima. Jendela bergeser maju saat frame terdepan yang dinantikan ($R_{\text{next}}$) tiba.

#### Batasan Ukuran Jendela: $W_s + W_r \le 2^m$
Secara praktis dialokasikan:
$$W_s = W_r = 2^{m-1}$$

#### Formula Efisiensi Selective Repeat:
$$\eta_{SR} = (1 - P_f) \left(1 - \frac{n_o}{n_f}\right)$$

> **Keunggulan Mutlak:** Efisiensi Selective Repeat **sepenuhnya independen dari *Delay-Bandwidth Product* ($t_{\text{prop}}$)** dan ukuran jendela $W_s$.

---

### Tabel Perbandingan Komparatif 3 Protokol ARQ

| Parameter Evaluasi | Stop-and-Wait ARQ | Go-Back-N ARQ | Selective Repeat ARQ |
| :--- | :---: | :---: | :---: |
| **Ukuran Jendela Pemancar ($W_s$)** | $W_s = 1$ | $1 < W_s \le 2^m - 1$ | $1 < W_s \le 2^{m-1}$ |
| **Ukuran Jendela Penerima ($W_r$)** | $W_r = 1$ | $W_r = 1$ | $W_r = W_s \le 2^{m-1}$ |
| **Perilaku Retransmisi** | Hanya 1 frame yang ditunggu. | Mengulang frame rusak **beserta seluruh frame sesudahnya**. | **Hanya mengulang frame spesifik** yang hilang/rusak. |
| **Kebutuhan Buffer Penerima** | Minimal (1 frame). | Minimal (1 frame). | **Besar ($W_r$ frame)** untuk menampung *out-of-sequence*. |
| **Kinerja pada BER Rendah ($P_f \to 0$)** | Rendah jika $2 t_{\text{prop}} R$ besar. | Sangat Tinggi ($\approx 100\%$). | Sangat Tinggi ($\approx 100\%$). |
| **Kinerja pada BER Tinggi ($P_f \to 1$)** | Sangat Buruk. | Sangat Buruk (anjlok mendekati SW). | **Unggul** (tetap proporsional $1 - P_f$). |
| **Contoh Penggunaan Riil** | TFTP, Xmodem. | HDLC, Modem V.42. | **TCP** (Transport), SSCOP (ATM). |

---

## 3. Kontrol Aliran (*Flow Control*) dan Pemulihan Waktu (*Timing Recovery*)

### Skema XON/XOFF (In-Band Control)
Pemancar mengirim data sampai menerima karakter `XOFF`, dan melanjutkan kembali saat menerima `XON`.

#### Derivasi Ambang Batas Buffer XOFF:
Sinyal `XOFF` harus dikirim saat sisa buffer penerima masih sanggup menampung data yang sedang dalam perjalanan (*in-flight data*) di saluran pada kedua arah:
1. Data yang sudah meluncur sebelum `XOFF` dipicu ($t_{\text{prop}} R\text{ bit}$).
2. Data yang terus dikirim pemancar selama `XOFF` merambat balik ($t_{\text{prop}} R\text{ bit}$).

$$\text{Ambang Batas Minimum Sisa Buffer} = 2 t_{\text{prop}} R\text{ (bit)}$$

---

### Pemulihan Waktu (*Timing Recovery*) untuk Layanan Real-Time
Aplikasi suara/video mengalami variasi waktu kedatangan paket (*jitter*).

1. **Playout Buffer:** Penerima menunda pemutaran paket pertama sejauh waktu penundaan maksimum jaringan ($t_{\text{max}}$). Paket berikutnya ditampung di buffer dan diputar kembali secara seragam (*uniform playout*) berdasarkan *timestamps*.
2. **Clock Recovery & Common Clock:** Menyesuaikan frekuensi detak jam lokal penerima ($f_r$) dengan pemancar atau menggunakan jam bersama (SONET/GPS): $\Delta f = f_n - \left(\frac{M}{N}\right)f_n \implies f_r = f_n - \Delta f$.
3. **Real-Time Protocol (RTP / RFC 1889):** Membawa *Payload Type*, *Sequence Numbers*, dan *Timestamps*.

---

## 4. Karakteristik Operasional Transmission Control Protocol (TCP)

TCP mengombinasikan variasi Selective Repeat ARQ dengan kontrol aliran berbasis jendela teradvertensi (*advertised window*).

### Karakteristik Utama TCP:
* **Byte-Stream:** Memandang data sebagai aliran byte tanpa batasan pesan.
* **Penomoran 32-Bit:** Nomor urut merepresentasikan indeks byte pertama pada payload segmen.
* **Initial Sequence Number (ISN):** Dinegosiasikan secara acak saat *three-way handshake* untuk menghindari tumpang tindih dengan segmen lama di jaringan.

---

### Siklus Hidup Koneksi TCP

1. **Three-Way Handshake (Pembentukan Koneksi):**
   - Langkah 1: Klien $\longrightarrow$ Server: `SYN=1, Seq=x`
   - Langkah 2: Server $\longrightarrow$ Klien: `SYN=1, ACK=1, Seq=y, Ack=x+1`
   - Langkah 3: Klien $\longrightarrow$ Server: `ACK=1, Seq=x+1, Ack=y+1`
2. **Transfer Data & Penutupan Rapi (*Graceful Close*):**
   - Inisiasi tutup: `FIN=1, ACK=1`
   - Jawaban penerima: `ACK=1, Ack=Seq_terakhir+1`

---

### TCP Flow Control & Jendela Teradvertensi

Penerima mengiklankan sisa buffernya melalui *Window Size* ($W_A$) pada header ACK:

$$W_A = W_R - (R_{\text{new}} - R_{\text{last}})$$

Pemancar dibatasi untuk mengirim data tak terkonfirmasi maksimum sebanyak $W_A$:

$$(S_{\text{recent}} - S_{\text{last}}) \le W_A$$

---

### Estimasi RTT Adaptif (Jacobson's Algorithm)

1. **Estimasi RTT Rata-rata ($t_{\text{RTT}}$):**
   $$t_{\text{RTT(baru)}} = \alpha t_{\text{RTT(lama)}} + (1 - \alpha) \tau_n \qquad (\alpha = 7/8)$$
2. **Estimasi Deviasi RTT ($d_{\text{RTT}}$):**
   $$d_{\text{RTT(baru)}} = \beta d_{\text{RTT(lama)}} + (1 - \beta) |\tau_n - t_{\text{RTT}}|$$
3. **Timeout Retransmisi ($t_{\text{out}}$):**
   $$t_{\text{out}} = t_{\text{RTT}} + 4 d_{\text{RTT}}$$

---

## 5. Teknik Framing dan Protokol Kontrol Data Link (PPP & HDLC)

### 4 Metode Framing Utama

| Metode Framing | Mekanisme Delineasi | Karakteristik / Teknik Pelindung |
| :--- | :--- | :--- |
| **Character Counts** | Header memuat jumlah total byte dalam frame. | Rawan; jika angka pencacah korup, seluruh sinkronisasi frame berikutnya putus. |
| **Character-Oriented** | Pola byte kontrol khusus: `STX` (0x02) & `ETX` (0x03). | **Byte Stuffing:** Menyisipkan karakter escape `DLE` (0x10) di depan setiap kemunculan `DLE` di dalam payload. |
| **Bit-Oriented** | Pembatas flag bit khusus `01111110` (`0x7E`). | **Bit Stuffing:** Menyisipkan satu bit **0** secara otomatis setelah mendeteksi **lima bit 1 berurutan** di dalam payload. |
| **PPP Byte Stuffing** | Flag `0x7E`, escape byte `0x7D`. | Setiap kemunculan `0x7E` atau `0x7D` di-XOR dengan `0x20`:<br>• `0x7E` $\rightarrow$ `0x7D 0x5E`<br>• `0x7D` $\rightarrow$ `0x7D 0x5D` |
| **Generic Framing (GFP)** | Menggunakan PLI + cHEC (CRC-16). | Untuk saluran optik sinkron (SONET). Dilengkapi **Payload Scrambling** guna mencegah deretan bit 0/1 panjang yang merusak sinkronisasi detak fisik. |

---

### Point-to-Point Protocol (PPP)

* **3 Komponen:** Framing mirip HDLC, **Link Control Protocol (LCP)** untuk negosiasi link, dan keluarga **Network Control Protocol (NCP)** (seperti IPCP).
* **Format Frame:**
  $$\text{[Flag: 0x7E]} \mid \text{[Addr: 0xFF]} \mid \text{[Ctrl: 0x03]} \mid \text{[Protocol: 1-2B]} \mid \text{[Payload]} \mid \text{[FCS: CRC-16/32]} \mid \text{[Flag: 0x7E]}$$
* **Siklus Hidup:** Dead $\rightarrow$ Establish (LCP) $\rightarrow$ Authenticate (PAP/CHAP) $\rightarrow$ Network (NCP) $\rightarrow$ Open $\rightarrow$ Terminate.
* **Autentikasi:** **PAP** mengirim ID & password secara teks polos terbuka (*plain text* / rawan); **CHAP** menggunakan *challenge-handshake* berbasis kunci rahasia (*shared secret* / aman).

---

### High-Level Data Link Control (HDLC)

* **Mode Operasi:**
  - **NRM (*Normal Response Mode*):** Tautan multidrop tak seimbang; stasiun sekunder hanya memancarkan jika di-polling stasiun primer.
  - **ABM (*Asynchronous Balanced Mode*):** Tautan *point-to-point full-duplex*; kedua stasiun berkedudukan setara (*combined*).
* **Klasifikasi Frame HDLC (Berdasarkan Control Field):**
  1. **Information Frame (I-Frame):** Bit awal `0` $\rightarrow$ membawa data, $N(S)$, bit P/F, dan $N(R)$ (piggybacked ACK).
  2. **Supervisory Frame (S-Frame):** Bit awal `10` $\rightarrow$ kontrol aliran dan kesalahan:
     - `RR` (SS=00): *Receive Ready* (ACK $N(R)-1$).
     - `REJ` (SS=01): *Reject* (NAK, minta retransmisi mulai dari frame $N(R)$ pada GBN).
     - `RNR` (SS=10): *Receive Not Ready* (minta pengirim menghentikan transmisi).
     - `SREJ` (SS=11): *Selective Reject* (minta retransmisi frame $N(R)$ saja).
  3. **Unnumbered Frame (U-Frame):** Bit awal `11` $\rightarrow$ manajemen tautan (SABM, UA, DISC, UI, FRMR).

---

## 6. Multiplexing Statistik dan Pemodelan Antrean (*Queueing Theory*)

### Distribusi Ukuran Paket Internet Riil (Data CAIDA)
* **$\sim 40\%$ paket berukuran 40 byte:** Segmen kontrol TCP murni tanpa muatan (ACK, SYN, FIN).
* **$\sim 15\%$ paket berukuran 1500 byte:** Saturasi batas MTU Ethernet selama transfer data masif (*bulk transfer*).
* **$\sim 15\%$ paket berukuran 552/576 byte:** Implementasi TCP lama tanpa *Path MTU Discovery*.
* Ukuran paket rata-rata $\bar{L} \approx 413\text{ byte}$ dengan deviasi standar $509\text{ byte}$.

Total delay transmisi: $T = W + X$, dengan $X = \frac{L}{R}$.

---

### Model Antrean $M/M/1/K$ (Buffer Terbatas $K$)

Intensitas beban (*offered load*): $\rho = \frac{\lambda}{\mu}$.

Probabilitas paket dibuang (*packet loss*):
$$P_{\text{loss}} = \frac{(1 - \rho)\rho^K}{1 - \rho^{K+1}}$$

Rata-rata paket dalam sistem:
$$E[N] = \frac{\rho}{1 - \rho} - \frac{(K + 1)\rho^{K+1}}{1 - \rho^{K+1}}$$

> ⚠️ Pada beban $\rho \ge 0,7$, penundaan antrean dan probabilitas kehilangan paket melonjak secara eksponensial!

---

### Model Antrean $M/M/1$ vs. $M/D/1$ (Buffer Tak Terbatas)

* **Model $M/M/1$ (Layanan Eksponensial):**
  $$E[T]_{M/M/1} = \frac{1}{\mu(1 - \rho)}$$
* **Model $M/D/1$ (Layanan Deterministik / Ukuran Paket Tetap):**
  $$E[T]_{M/D/1} = \frac{1}{\mu} \left[ 1 + \frac{\rho}{2(1 - \rho)} \right]$$

> **Keunggulan Ukuran Paket Konstan ($M/D/1$):** Komponen waktu tunggu antrean terpangkas tepat menjadi separuhnya ($\frac{\rho}{2\mu(1-\rho)}$) dibanding ukuran paket variabel ($M/M/1$).

---

### Efek Skala (*Effect of Scale*) & Goodput

* **Efek Skala:** Menggabungkan aliran trafik ke dalam 1 saluran berkapasitas besar menurunkan rata-rata waktu tunda secara drastis pada nilai beban $\rho$ yang sama.  
  *(Contoh: Sistem 100 kbps vs 10 Mbps sama-sama pada $\rho = 0,75$ menurunkan delay dari $0,4\text{ detik}$ menjadi $0,004\text{ detik}$—100 kali lebih cepat!).*
* **Goodput:**
  $$\text{Goodput Maksimum} = \left(1 - \frac{40}{L}\right) R\text{ bps}$$
  Jika ukuran paket $L$ kecil mendekati 40 byte, *overhead* header TCP/IP mendominasi dan menurunkan goodput aplikasi secara drastis.

---

## 7. Derivasi Matematis Efisiensi Protokol ARQ

### 1. Stop-and-Wait ARQ
Waktu transmisi awal $t_0$, probabilitas galat frame $P_f$, selang timeout $t_{\text{out}} = t_0$.

Peluang sukses pada transmisi ke-$i$: $P[\text{sukses}] = (1 - P_f) P_f^{i-1}$.

$$E[t_{\text{total}}] = t_0 + \sum_{i=1}^{\infty} (i - 1) t_{\text{out}} (1 - P_f) P_f^{i-1} = t_0 + \frac{t_0 P_f}{1 - P_f} = \frac{t_0}{1 - P_f}$$

$$\eta_{SW} = \frac{n_f - n_o}{E[t_{\text{total}}] R} = (1 - P_f) \cdot \frac{1 - \frac{n_o}{n_f}}{1 + \frac{n_a}{n_f} + \frac{2(t_{\text{prop}}+t_{\text{proc}})R}{n_f}}$$

---

### 2. Go-Back-N ARQ
Jika transmisi awal berhasil (peluang $1 - P_f$), waktu yang dibutuhkan adalah $t_f$. Jika gagal (peluang $P_f$), pemancar mengulang $W_s$ frame dengan ekspektasi waktu pengulangan $\frac{W_s t_f}{1 - P_f}$.

$$E[t_{\text{total}}] = (1 - P_f) t_f + P_f \left( t_f + \frac{W_s t_f}{1 - P_f} \right) = t_f \left[ \frac{1 + (W_s - 1) P_f}{1 - P_f} \right]$$

$$\eta_{GBN} = \frac{t_f \left(1 - \frac{n_o}{n_f}\right)}{E[t_{\text{total}}]} = \frac{1 - P_f}{1 + (W_s - 1) P_f} \left(1 - \frac{n_o}{n_f}\right)$$

---

### 3. Selective Repeat ARQ
Hanya frame rusak yang diulang secara mandiri. Jumlah transmisi rata-rata per frame adalah $\sum_{i=1}^{\infty} i (1 - P_f) P_f^{i-1} = \frac{1}{1 - P_f}$.

$$E[t_{\text{total}}] = \frac{t_f}{1 - P_f}$$

$$\eta_{SR} = \frac{t_f \left(1 - \frac{n_o}{n_f}\right)}{\frac{t_f}{1 - P_f}} = (1 - P_f) \left(1 - \frac{n_o}{n_f}\right)$$
