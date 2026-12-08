# Materi 5: Sistem Transmisi Data, Multiplexing, dan Signaling SS7

## 1. Pendahuluan dan Arsitektur Sistem Komunikasi Digital

Infrastruktur telekomunikasi modern sangat bergantung pada arsitektur sistem komunikasi digital yang mampu mentransformasikan, mentransmisikan, dan merekonstruksi informasi secara presisi dan efisien. Peran utama arsitektur ini adalah menjamin keandalan pengiriman data dari sumber (*source*) ke tujuan (*sink*) melalui media transmisi fisik atau saluran (*channel*).

---

### Pipeline Komunikasi Digital (End-to-End Processing)

Sistem komunikasi digital memproses tiga kategori informasi masukan dengan perlakuan berbeda sebelum digabungkan menjadi aliran bit (*bit stream*) terpadu:

```
+-----------------------------------------------------------------------------------+
|                                  PEMANCAR (SOURCE)                                |
|  [Digital Info] ----------------------------------------+                         |
|  [Textual Info] ---> [     Format     ] ----------------+                         |
|  [Analog Info]  ---> [Sample]->[Quantize]->[Encode] -+-> [Pulse Modulate]         |
|                                                      |         |                  |
+------------------------------------------------------|---------|------------------+
                                                       |         v                  |
                                                   Bit Stream [Transmit]            |
                                                                 |                  |
                                                                 v                  |
                                                             [Channel]              |
                                                                 |                  |
+----------------------------------------------------------------|------------------+
|                                  PENERIMA (SINK)               v                  |
|  [Digital Info] <--------------------------------------- [Receive]                |
|  [Textual Info] <--- [     Format     ] <---------------+      |                  |
|  [Analog Info]  <--- [Low-pass Filter] <-- [Decode] -+-- [Demodulate/Detect]      |
+-----------------------------------------------------------------------------------+
```

#### Tahap Pemrosesan pada Sisi Pengirim (*Source*):
1. **Sinyal Analog:** Mengalami konversi Analog-to-Digital (ADC) melalui 3 tahap sekuensial:
   - **Sample:** Pengambilan sampel kontinu dalam interval waktu diskrit ($f_s \ge 2W_s$).
   - **Quantize:** Pemetaan amplitudo kontinu ke tingkat level diskrit.
   - **Encode:** Pengodean level kuantisasi menjadi deretan bit biner (*bit stream*).
2. **Sinyal Tekstual:** Tidak memerlukan sampling/kuantisasi, melainkan diproses oleh blok **Format** yang memetakan karakter diskrit langsung ke vektor kode biner (misal: ASCII).
3. **Sinyal Digital:** Sudah dalam format biner terformat dan langsung dialirkan.
4. **Pulse Modulate & Transmit:** Mengonversi bit biner menjadi bentuk gelombang pulsa (*pulse waveforms*) yang sesuai karakteristik saluran, lalu dipancarkan melintasi *Channel*.

#### Tahap Pemrosesan pada Sisi Penerima (*Sink*):
1. **Receive & Demodulate/Detect:** Menangkap gelombang pulsa terdistorsi dari saluran dan memutuskan nilai bit biner untuk merekonstruksi *bit stream* digital.
2. **Distribusi ke Tujuan:**
   - Data digital langsung diserahkan ke *sink*.
   - Data tekstual diterjemahkan kembali menjadi karakter teks oleh blok **Format**.
   - Data analog diterjemahkan oleh blok **Decode** menjadi sampel bertingkat, lalu dilewatkan ke **Low-pass Filter** untuk merekonstruksi gelombang analog kontinu yang mulus.

---

## 2. Konsep Fundamental dan Taksonomi Multiplexing

Multiplexing adalah teknik transmisi yang memungkinkan pengiriman beberapa sinyal informasi secara simultan melalui satu saluran data tunggal (*single data path* / *shared connection*) guna memaksimalkan efisiensi sumber daya jaringan (*resource sharing*).

### Taksonomi Multiplexing

```
                            +-------------------+
                            |    Multiplexing   |
                            +---------+---------+
                                      |
            +-------------------------+-------------------------+
            |                                                   |
  +---------+---------+                               +---------+---------+
  |  Analog Multiplex |                               | Digital Multiplex |
  +---------+---------+                               +---------+---------+
            |                                                   |
   +--------+--------+                                 +--------+--------+
   |                 |                                 |                 |
+--+--+           +--+--+                           +--+--+           +--+--+
| FDM |           | WDM |                           | TDM |           | ... |
+-----+           +-----+                           +-----+           +-----+
```

* **Domain Frekuensi / Panjang Gelombang (FDM & WDM):** Seluruh sinyal dikirim **bersamaan secara kontinu pada waktu yang sama ($t$)**, namun masing-masing menempati pita frekuensi ($f$) atau panjang gelombang optik ($\lambda$) yang terpisah tanpa tumpang tindih.
* **Domain Waktu (TDM):** Seluruh lebar pita frekuensi dialokasikan penuh untuk satu sinyal, namun **penggunaan saluran dibagi ke dalam slot waktu (*time slots*) digital yang bergantian**.

---

## 3. Frequency-Division Multiplexing (FDM) dan Hierarki Telekomunikasi

### Prinsip Kerja FDM
* **Syarat Mutlak:** Lebar pita total media ($B_{\text{link}}$) harus lebih besar daripada jumlah lebar pita seluruh saluran yang digabungkan.
* **Mekanisme:** Setiap sinyal masukan $m_i(t)$ dimodulasi oleh *subcarrier* pada frekuensi $f_i \rightarrow s_i(t)$, dijumlahkan $(\sum)$ menjadi sinyal baseband komposit $m_b(t)$, lalu dimodulasi pemancar utama pada frekuensi pembawa $f_c$ menjadi sinyal FDM $s(t)$.
* **Pita Pelindung (*Guard Bands*):** Celah frekuensi kosong di antara sub-saluran untuk mencegah *overlap* dan mereduksi *crosstalk* antar-kanal.

---

### Hierarki Telekomunikasi Analog (FDM Building Blocks)

Dalam jaringan telepon analog, kanal suara standar memiliki lebar pita $4\text{ kHz}$ per kanal:

| Tingkat Hierarki | Jumlah Kanal Suara | Lebar Pita Total | Alokasi Rentang Frekuensi |
| :--- | :---: | :---: | :---: |
| **Grup (*Group*)** | 12 kanal | $12 \times 4\text{ kHz} = \mathbf{48\text{ kHz}}$ | $60 - 108\text{ kHz}$ |
| **Supergrup (*Supergroup*)** | 60 kanal (5 grup) | $5 \times 48\text{ kHz} = \mathbf{240\text{ kHz}}$ | $312 - 552\text{ kHz}$ |
| **Mastergrup (*Mastergroup*)** | 600 kanal (10 supergrup) | $10 \times 240\text{ kHz} = \mathbf{2400\text{ kHz} (2,4\text{ MHz})}$ | $564 - 3084\text{ kHz}$ |

---

### Studi Kasus Perhitungan FDM

#### Contoh 1: Tanpa Guard Band
3 kanal suara (@ $4\text{ kHz}$) di-multiplex ke link $12\text{ kHz}$ (rentang $20 - 32\text{ kHz}$):
* Kanal 1: $20 - 24\text{ kHz}$
* Kanal 2: $24 - 28\text{ kHz}$
* Kanal 3: $28 - 32\text{ kHz}$

#### Contoh 2: Perhitungan Bandwidth Minimum dengan Guard Band
5 kanal komunikasi (@ $100\text{ kHz}$) digabungkan dengan guard band $10\text{ kHz}$ di antara tiap kanal.  
Jumlah guard band: $G = N - 1 = 5 - 1 = 4\text{ buah}$.

$$B_{\text{link}} = (N \times B_{\text{kanal}}) + (G \times B_{\text{guard}}) = (5 \times 100\text{ kHz}) + (4 \times 10\text{ kHz}) = 500 + 40 = \mathbf{540\text{ kHz}}$$

---

## 4. Wavelength Division Multiplexing (WDM): Multiplexing Optik

WDM adalah penerapan FDM pada spektrum optik serat optik (*optical fiber*). Beberapa berkas laser dengan panjang gelombang cahaya ($\lambda$) berbeda digabungkan oleh **Optical MUX** ke dalam satu helai serat optik, lalu dipisahkan oleh **Optical deMUX** di penerima.

### Evolusi Kapasitas WDM
1. **Sistem OC-48 Dasar:** 16 kanal @ $2,5\text{ Gbps} = \mathbf{40\text{ Gbps}}$.
2. **Bell Labs (1997):** 100 berkas cahaya @ $10\text{ Gbps} = 1000\text{ Gbps} = \mathbf{1\text{ Tbps}}$.
3. **Sistem Komersial Modern:** 160 kanal optik @ $10\text{ Gbps} = \mathbf{1,6\text{ Tbps}}$.
4. **Eksperimen Alcatel:** 256 kanal optik @ $39,8\text{ Gbps} = 10.188,8\text{ Gbps} \approx \mathbf{10,1\text{ Tbps}}$ menempuh jarak serat optik $> 100\text{ km}$ tanpa penguatan elektrik.

---

## 5. Time-Division Multiplexing (TDM) dan Mekanisme Framing

TDM mengalokasikan seluruh lebar pita saluran secara bergantian berdasarkan pembagian slot waktu (*time slots*).

* **Syarat Mutlak:** Laju data media komunikasi harus melebihi gabungan seluruh laju data pengirim.
* **Synchronous TDM:** Alokasi slot waktu dalam setiap frame bersifat **pre-deterministik dan dedikatif**. Slot waktu tetap dikirim meskipun terminal sedang tidak mengirimkan data (*idle*). Pada Data Link Layer, konsep ini diterapkan sebagai **TDMA (*Time Division Multiple Access*)**.
* **Mekanisme Framing & Sinkronisasi:** TDM tidak memiliki karakter pemisah antar-frame. Oleh karena itu, pada setiap frame disisipkan satu bit tambahan bernama **Framing Bit** dengan pola bit berulang (*framing pattern*) agar penerima dapat mengunci sinkronisasi batas frame.

---

## 6. Arsitektur Signaling System 7 (SS7) dalam Telekomunikasi

SS7 adalah jaringan peralihan paket (*packet-switched*) terpisah yang bertugas mengontrol pembentukan (*setup*), pemeliharaan (*management*), dan pemutusan (*release*) panggilan telepon secara **out-of-band signaling** (jalur kendali terpisah dari jalur suara/data). Digunakan pada PSTN, GSM, dan *Intelligent Network* (IN).

### Pemetaan Arsitektur SS7 terhadap Model Referensi OSI

```
+------------------------------------+------------------------------------+
|             Model OSI              |           Arsitektur SS7           |
+------------------------------------+------------------------------------+
| Application Layer                  |                                    |
| Presentation Layer                 |       ISUP  /  TUP  /  TCAP        |
| Session Layer                      |                                    |
+------------------------------------+------------------------------------+
| Transport Layer                    | SCCP (Signaling Connection Control)|
+------------------------------------+------------------------------------+
| Network Layer                      | MTP Level 3 (Network Routing)      |
+------------------------------------+------------------------------------+
| Data Link Layer                    | MTP Level 2 (Link Signaling Units) |
+------------------------------------+------------------------------------+
| Physical Layer                     | MTP Level 1 (Physical Interface)   |
+------------------------------------+------------------------------------+
```

#### Rincian Fungsi Lapisan SS7

| Lapisan SS7 | Padanan OSI | Peran Operasional & Standar Kecepatan |
| :--- | :--- | :--- |
| **MTP Level 1** | **Physical Layer** | Pengodean bit penyinyalan dan antarmuka fisik digital.<br>• **E-1:** $2,048\text{ Mbps}$ (32 kanal @ $64\text{ kbps}$)<br>• **T-1:** $1,544\text{ Mbps}$ (24 kanal @ $64\text{ kbps}$)<br>• **V-35 / DS-0:** $64\text{ kbps}$<br>• **DS-0A:** $56\text{ kbps}$ |
| **MTP Level 2** | **Data Link Layer** | Menjamin transfer data signaling bebas galat pada tautan tunggal (*point-to-point*), framing *Signal Units*, deteksi & retransmisi error. |
| **MTP Level 3** | **Network Layer** | Pengalamatan SS7, ruting paket signaling antar-node pertukaran, dan *congestion control*. |
| **SCCP** | **Transport Layer** | Menyediakan transfer data *connection-oriented* dan *connectionless*, serta penerjemahan alamat global (*Global Title Translation* / GTT). |
| **ISUP / TUP / TCAP** | **Session, Presentation, Application** | • **ISUP (*ISDN User Part*):** Prosedur setup, management, release trunk suara/data pada ISDN & PSTN.<br>• **TUP (*Telephone User Part*):** Penyinyalan panggilan telepon analog konvensional.<br>• **TCAP (*Transaction Capabilities Part*):** Transaksi non-koneksi dengan basis data terdistribusi (*roamer GSM*, HLR/VLR, *caller ID*, *Intelligent Network*). |
