# Panduan Lengkap Soal Esai Singkat dan Hitungan Tanpa Kalkulator UTS KDJK (KOM1314 / KOM312)
**Program Studi S1 Ilmu Komputer FMIPA IPB**  
*Materi Pertemuan 1–7 & 10 Sub-Pokok Bahasan Merah Kontrak Kuliah: Konsep Jaringan, Model OSI & TCP/IP, Transmisi Analog/Digital, Line Coding & Error Control, Multiplexing & Circuit Switches, ARQ & Data Link, serta LAN & Bridges*

> **⚠️ KETENTUAN RESMI UTS KDJK:**
> 1. **Catatan Terbuka 1 Lembar A4** ditulis tangan tinta basah (bukan fotokopi).
> 2. **TIDAK BOLEH menggunakan Kalkulator dan HP!** (Durasi: **120 Menit**).
> 3. Format Soal: **Pilihan Ganda (PG), Menjodohkan, Benar/Salah (BS), dan Essay Singkat**.
> 4. Kisi-kisi mengacu pada **Kontrak Perkuliahan Sub-Pokok Bahasan**.

---

## 🎯 DAFTAR ISI
1. [Strategi Menjawab Essay Singkat & Trik Hitung Tanpa Kalkulator](#1-strategi-menjawab-essay-singkat--trik-hitung-tanpa-kalkulator)
2. [Panduan Langkah-demi-Langkah 9 Tipe Soal Hitungan](#2-panduan-langkah-demi-langkah-9-tipe-soal-hitungan)
   - [Tipe 1: Kapasitas Saluran (Nyquist vs Shannon)](#tipe-1-kapasitas-saluran-nyquist-vs-shannon)
   - [Tipe 2: Modulo-2 Polynomial CRC Division](#tipe-2-modulo-2-polynomial-crc-division)
   - [Tipe 3: Pengkodean Saluran (Line Coding Graphing)](#tipe-3-pengkodean-saluran-line-coding-graphing)
   - [Tipe 4: Digitalisasi Suara PCM & Tingkat Kuantisasi](#tipe-4-digitalisasi-suara-pcm--tingkat-kuantisasi)
   - [Tipe 5: Checksum Internet PDU (8-bit / 16-bit One's Complement)](#tipe-5-checksum-internet-pdu-8-bit--16-bit-ones-complement)
   - [Tipe 6: Subnetting IP & Hop-by-Hop Router Forwarding](#tipe-6-subnetting-ip--hop-by-hop-router-forwarding)
   - [Tipe 7: Efisiensi Protokol ARQ & Ukuran Jendela](#tipe-7-efisiensi-protokol-arq--ukuran-jendela)
   - [Tipe 8: Efisiensi MAC CSMA/CD & Slot Time Ethernet](#tipe-8-efisiensi-mac-csmacd--slot-time-ethernet)
   - [Tipe 9: Flow Control Buffer Sizing (XON/XOFF)](#tipe-9-flow-control-buffer-sizing-xonxoff)
3. [Bank 18 Contoh Soal Esai Singkat & Hitungan Model UTS IPB (Beserta Solusi Lengkap)](#3-bank-contoh-soal-esai--hitungan-model-uts-ipb)
   - [Soal 1: Kapasitas Saluran Telepon & Batas Shannon (UTS 2018/2019)](#soal-1-kapasitas-saluran-telepon--batas-shannon-uts-20182019)
   - [Soal 2: Verifikasi & Ekstraksi Data CRC g(x) = x + 1 (UTS 2018/2019)](#soal-2-verifikasi--ekstraksi-data-crc-gx--x--1-uts-20182019)
   - [Soal 3: Line Coding Sinyal ASCII "YA" (UTS 2018/2019)](#soal-3-line-coding-sinyal-ascii-ya-uts-20182019)
   - [Soal 4: Kuantisasi PCM Sinyal Suara Manusia (UTS 2017/2018)](#soal-4-kuantisasi-pcm-sinyal-suara-manusia-uts-20172018)
   - [Soal 5: Komputasi 8-bit Internet Checksum (UTS 2017/2018)](#soal-5-komputasi-8-bit-internet-checksum-uts-20172018)
   - [Soal 6: Analisis Switch Forwarding Table & Flooding (UTS 2017/2018)](#soal-6-analisis-switch-forwarding-table--flooding-uts-20172018)
   - [Soal 7: Subnetting Jaringan & Pengalamatan MAC/IP (UTS 2017/2018)](#soal-7-subnetting-jaringan--pengalamatan-macip-uts-20172018)
   - [Soal 8: Verifikasi & Ekstraksi CRC Derajat 3 g(x) = x^3+x^2+1 (UTS 2017/2018)](#soal-8-verifikasi--ekstraksi-crc-derajat-3-uts-20172018)
   - [Soal 9: Komparasi 3 Varian Protokol ARQ & Efisiensi Kanal](#soal-9-komparasi-3-varian-protokol-arq--efisiensi-kanal)
   - [Soal 10: Mekanisme Framing: Bit Stuffing vs Byte Stuffing](#soal-10-mekanisme-framing-bit-stuffing-vs-byte-stuffing)
   - [Soal 11: Siklus Hidup Sesi PPP (LCP, PAP/CHAP, NCP)](#soal-11-siklus-hidup-sesi-ppp-lcp-papchap-ncp)
   - [Soal 12: Connection-Oriented vs Connectionless Data Link](#soal-12-connection-oriented-vs-connectionless-data-link)
   - [Soal 13: CSMA/CD vs Token Passing pada LAN](#soal-13-csmacd-vs-token-passing-pada-lan)
   - [Soal 14: Multiplexing: FDM vs TDM vs Statistical TDM](#soal-14-multiplexing-fdm-vs-tdm-vs-statistical-tdm)
   - [Soal 15: Circuit Switches: Crossbar vs Clos vs Time-Slot Interchange (TSI)](#soal-15-circuit-switches-crossbar-vs-clos-vs-time-slot-interchange-tsi)
   - [Soal 16: Transparent Bridge, Spanning Tree Protocol (STP) & Collision vs Broadcast Domain](#soal-16-transparent-bridge-spanning-tree-protocol-stp--collision-vs-broadcast-domain)
   - [Soal 17: Jarak Hamming Minimum (d_min) untuk Deteksi & Koreksi Galat](#soal-17-jarak-hamming-minimum-d_min-untuk-deteksi--koreksi-galat)
   - [Soal 18: FDDI Dual Counter-Rotating Rings & Modulasi Digital (ASK/FSK/PSK/QAM)](#soal-18-fddi-dual-counter-rotating-rings--modulasi-digital-askfskpskqam)
4. [Jebakan Ujian & Kesalahan Fatal Mahasiswa](#4-jebakan-ujian--kesalahan-fatal-mahasiswa)
5. [Checklist 5 Menit Terakhir Sebelum Kumpul](#5-checklist-5-menit-terakhir-sebelum-kumpul)

---

## 1. Strategi Menjawab Essay Singkat & Trik Hitung Tanpa Kalkulator

Karena format ujian mencakup **Essay Singkat** dan **dilarang menggunakan kalkulator**, jawaban harus padat, langsung menembak **kata kunci teknis**, dan menyertakan langkah hitung yang mudah diperiksa dosen. Gunakan formula **DJCK**:

```
+--------------------------------------------------------------------------+
|                   FORMULA JAWABAN ESSAY SINGKAT: DJCK                    |
+--------------------------------------------------------------------------+
|  D - Definisi Inti    : 1 kalimat batasan formal konsep secara presisi.  |
|  J - Jelaskan Mekanisme: Poin-poin terstruktur / alur lapis protokol.    |
|  C - Contoh Nyata     : Sebutkan protokol, perangkat, atau nama PDU.     |
|  K - Kesimpulan/Rumus : Tuliskan rumus matematis + satuan yang tepat.    |
+--------------------------------------------------------------------------+
```

### Trik Emas Menghitung Cepat Tanpa Kalkulator di Ruang Ujian:
1. **Hafalkan & Tulis Pangkat 2 di Lembar A4:**
   $2^3=8,\ 2^4=16,\ 2^5=32,\ 2^6=64,\ 2^7=128,\ 2^8=256,\ 2^9=512,\ 2^{10}=1024$.
2. **Trik Konversi Cepat SNR ($\text{dB}$) ke $\log_2(1 + \text{SNR})$:**
   - Jika $\text{SNR} = 30\text{ dB} \implies \text{SNR}_{\text{linier}} = 10^{30/10} = 1000$. Karena $1 + 1000 = 1001 \approx 1024 = 2^{10}$, maka $\log_2(1001) \approx \mathbf{9,97 \approx 10}$!
   - Jika $\text{SNR}_{\text{linier}} = 63 \implies \log_2(1 + 63) = \log_2(64) = \mathbf{6}$.
   - Jika $\text{SNR}_{\text{linier}} = 31 \implies \log_2(1 + 31) = \log_2(32) = \mathbf{5}$.
   - Jika $\text{SNR}_{\text{linier}} = 15 \implies \log_2(1 + 15) = \log_2(16) = \mathbf{4}$.
   - Jika $\text{SNR}_{\text{linier}} = 7 \implies \log_2(1 + 7) = \log_2(8) = \mathbf{3}$.
3. **Trik Ubah Semua Angka Besar ke Notasi Eksponen $10^k$ Sebelum Membagi:**
   - Jangan menghitung $2000\text{ m} / 200.000.000\text{ m/s}$ dengan banyak nol! Tulis sebagai $\frac{2 \times 10^3}{2 \times 10^8} = 10^{-5}\text{ s} = 10\ \mu\text{s}$.

### Tabel Kata Perintah Soal & Format Jawaban yang Diharapkan

| Kata Perintah | Ekspektasi Dosen Penguji | Struktur Jawaban Wajib |
| :--- | :--- | :--- |
| **Jelaskan** | Menguraikan prinsip kerja dan alasan di balik mekanisme tersebut. | Paragraf definisi $\rightarrow$ mekanisme/alur kerja $\rightarrow$ dampak sistem. |
| **Bandingkan / Bedakan** | Menjajarkan dua konsep atau lebih dalam dimensi yang sama. | **Wajib gunakan tabel komparasi** dengan kolom: Aspek, Entitas A, Entitas B. |
| **Sebutkan & Terangkan** | Enumerasi poin-poin penting diikuti penjelasan singkat tiap poin. | Bullet points bernomor: Nama Komponen — Penjelasan fungsi teknis. |
| **Gambarkan** | Menyajikan diagram arsitektur, graf sinyal, atau alur pertukaran pesan. | Diagram visual jelas dengan label sumbu waktu/amplitudo atau panah arah interaksi. |
| **Hitunglah** | Komputasi matematis berbasis hukum fisika/komunikasi data. | Diketahui $\rightarrow$ Ditanya $\rightarrow$ Rumus $\rightarrow$ Substitusi Angka $\rightarrow$ Hasil + Satuan. |


---

## 2. Panduan Langkah-demi-Langkah 9 Tipe Soal Hitungan

### Tipe 1: Kapasitas Saluran (Nyquist vs Shannon)

#### Rumus Utama:
1. **Teorema Nyquist (Saluran Tanpa Derau / Noiseless):**
   $$C = 2 \cdot W \cdot \log_2(M) \quad [\text{bps}]$$
   - $W$: Bandwidth saluran (dalam Hertz, Hz).
   - $M$: Jumlah level sinyal diskrit (tegangan).
   - Maksimum laju baud / simbol: $R_s = 2W$ baud.

2. **Teorema Kapasitas Shannon (Saluran Berderau Gaussian Termal / AWGN):**
   $$C = W \cdot \log_2(1 + \text{SNR}) \quad [\text{bps}]$$
   - $\text{SNR}$: Signal-to-Noise Ratio dalam skala linier: $\text{SNR} = \frac{P_{\text{sinyal}}}{P_{\text{derau}}}$.
   - Hubungan dengan rasio desibel (dB):
     $$\text{SNR (dB)} = 10 \cdot \log_{10}(\text{SNR}) \iff \text{SNR} = 10^{\frac{\text{SNR (dB)}}{10}}$$

#### Analisis Kondisi Kritis Transmisi:
- Jika laju bit riil $R \le C$: Komunikasi bebas galat (*error-free communication*) secara teoritis **dapat dicapai** dengan teknik pengkodean saluran (*channel coding*) yang memadai.
- Jika laju bit riil $R > C$: Saluran berada di atas batas kapasitas fisiknya. Bit error rate (BER) akan **melonjak tajam tanpa kendali**, dan informasi tidak mungkin dipulihkan tanpa kesalahan, berapapun kompleksitas teknik koreksi galat yang diterapkan.

---

### Tipe 2: Modulo-2 Polynomial CRC Division

Operasi aritmetika modulo-2 didasarkan pada operasi biner **XOR (Exclusive-OR)** tanpa simpanan (*no carry*) dan tanpa pinjaman (*no borrow*):
- $0 \oplus 0 = 0$
- $0 \oplus 1 = 1$
- $1 \oplus 0 = 1$
- $1 \oplus 1 = 0$

#### Prosedur Pengirim (Transmitter):
1. Polinomial generator $g(x)$ memiliki derajat $r = \deg(g(x))$. Generator biner memiliki panjang $r + 1$ bit.
2. Tambahkan $r$ buah angka nol di belakang deretan data asli $d(x)$: $d(x) \cdot 2^r$.
3. Bagi bit stream tersebut dengan generator biner menggunakan pembagian susun modulo-2.
4. Sisa pembagian (panjang $r$ bit) adalah **Frame Check Sequence (FCS)**.
5. Bit yang ditransmisikan adalah: $T = [\text{Data Asli}] + [\text{FCS}]$.

#### Prosedur Penerima (Receiver):
1. Ambil seluruh bit stream yang diterima $T'$.
2. Bagi $T'$ dengan generator biner yang sama secara modulo-2.
3. Evaluasi Sisa Pembagian (*Remainder*):
   - Jika **Sisa = 0**: Data dianggap **VALID** (tidak terdeteksi galat transmisi).
   - Jika **Sisa $\ne$ 0**: Data **TIDAK VALID / RUSAK** (terjadi bit error selama transmisi, frame dibuang atau diminta kirim ulang).
4. **Ekstraksi Data Asli**: Potong $r$ bit terakhir (FCS) dari frame yang diterima; bit yang tersisa di depan adalah data informasi asli.

---

### Tipe 3: Pengkodean Saluran (Line Coding Graphing)

#### Karakteristik Sinyal Utama:
1. **Polar NRZ-L (Non-Return-to-Zero Level):**
   - Bit `0` direpresentasikan dengan tegangan positif $+V$.
   - Bit `1` direpresentasikan dengan tegangan negatif $-V$.
2. **Polar NRZ-I (Non-Return-to-Zero Invert on ones):**
   - Bit `1`: Terjadi transisi tegangan pada awal interval bit.
   - Bit `0`: Tidak terjadi transisi tegangan (level dipertahankan dari interval sebelumnya).
3. **Bipolar AMI (Alternate Mark Inversion):**
   - Bit `0`: Tegangan nol ($0\text{ V}$).
   - Bit `1`: Tegangan selang-seling antara $+V$ dan $-V$. Sifat: Tidak memiliki komponen DC!
4. **Manchester (IEEE 802.3):**
   - Bit `0`: Transisi dari tegangan TINGGI ke RENDAH di tengah interval bit ($+V \rightarrow -V$).
   - Bit `1`: Transisi dari tegangan RENDAH ke TINGGI di tengah interval bit ($-V \rightarrow +V$).
5. **Differential Manchester:**
   - Selalu terjadi transisi di tengah bit (sebagai sinyal clock/sinkronisasi).
   - Bit `0`: Ada transisi tambahan di awal interval bit.
   - Bit `1`: Tidak ada transisi di awal interval bit.

---

### Tipe 4: Digitalisasi Suara PCM & Tingkat Kuantisasi

1. **Laju Nyquist untuk Sampling Sinyal Analog:**
   Frekuensi sampling minimum agar sinyal pita terbatas $W$ dapat direkonstruksi sempurna tanpa aliasing:
   $$f_s = 2 \cdot W \quad [\text{samples/second atau Hz}]$$
2. **Hubungan Bit Rate, Frekuensi Sampling, dan Bit per Sample:**
   $$R = f_s \cdot n \quad [\text{bps}]$$
   - $n$: Jumlah bit yang digunakan untuk mengkodekan tiap sampel: $n = \frac{R}{f_s}$.
3. **Jumlah Tingkat Kuantisasi ($L$):**
   $$L = 2^n$$
4. **Rasio Sinyal terhadap Derau Kuantisasi (SQNR):**
   $$\text{SQNR} \approx 6{,}02 \cdot n + 1{,}76 \quad [\text{dB}]$$
   Tiap penambahan 1 bit resolusi kuantisasi meningkatkan SQNR sebesar $\approx 6\text{ dB}$.

---

### Tipe 5: Checksum Internet PDU (8-bit / 16-bit One's Complement)

Digunakan pada header IPv4, TCP, dan UDP.

#### Langkah Komputasi Pengirim:
1. Bagi data menjadi kata-kata biner $k$-bit (umumnya 16-bit atau 8-bit untuk soal latihan). Set nilai field checksum sementara menjadi 0.
2. Jumlahkan seluruh kata menggunakan **aritmetika komplemen satu (one's complement addition)**:
   - Jumlahkan semua kata biner secara biasa.
   - Jika terdapat *carry-out* (bit luapan melebihi $k$ bit), putar dan tambahkan bit luapan tersebut ke posisi paling belakang (LSB) — teknik ini dinamakan **end-around carry**.
3. Ambil komplemen satu dari hasil penjumlahan akhir (inversikan seluruh bit: `0` menjadi `1`, `1` menjadi `0`).
4. Nilai inversi inilah yang menjadi **Checksum** dan disisipkan ke dalam field header.

#### Verifikasi di Penerima:
Jumlahkan seluruh kata biner dari frame yang diterima (termasuk nilai checksum yang dikirim).
- Jika hasil penjumlahan akhir menghasilkan deretan bit bernilai satu semua (`11...11` atau `0xFF` / `0xFFFF`), maka data **diterima tanpa galat**.

---

### Tipe 6: Subnetting IP & Hop-by-Hop Router Forwarding

1. **Rumus Subnetting IPv4:**
   - Notasi CIDR: `/p` (panjang prefix netmask).
   - Jumlah bit host: $h = 32 - p$.
   - Jumlah total alamat per subnet: $N_{\text{total}} = 2^h$.
   - Jumlah alamat host yang dapat dialokasikan: $N_{\text{host}} = 2^h - 2$ (dikurangi Network ID dan Broadcast ID).
   - Network ID: Hasil operasi bitwise AND antara alamat IP dengan Subnet Mask.
   - Broadcast ID: Bit-bit host diatur menjadi biner `1` seluruhnya.

2. **Perilaku Pengalamatan Router (Hop-by-Hop Delivery):**
   - **Alamat Logik (IP):** Bersifat *End-to-End*. Alamat IP Sumber (*Source IP*) dan Alamat IP Tujuan (*Destination IP*) **TIDAK PERNAH BERUBAH** dari host pengirim awal hingga host penerima akhir (kecuali ada NAT).
   - **Alamat Fisik (MAC):** Bersifat *Hop-by-Hop* (Local Link). Alamat MAC Sumber (*Source MAC*) dan Alamat MAC Tujuan (*Destination MAC*) **SELALU BERUBAH** di setiap antarmuka router yang dilalui frame data.

---

### Tipe 7: Efisiensi Protokol ARQ & Ukuran Jendela

#### Parameter Kunci Saluran:
- Waktu transmisi frame: $t_{\text{frame}} = \frac{n_f}{R}$ detik.
- Waktu propagasi sinyal: $t_{\text{prop}} = \frac{d}{v}$ detik ($v \approx 2 \times 10^8\text{ m/s}$ pada tembaga/fiber).
- Parameter normalisasi penundaan:
  $$a = \frac{t_{\text{prop}}}{t_{\text{frame}}}$$
- Delay-Bandwidth Product (DBP):
  $$\text{DBP} = t_{\text{prop}} \cdot R \quad [\text{bits}]$$

#### Rumus Efisiensi Transmisi ($\\eta$):
1. **Stop-and-Wait ARQ:**
   $$\eta_{\text{SW}} = \frac{t_{\text{frame}}}{t_{\text{frame}} + 2 \cdot t_{\text{prop}} + t_{\text{proc}}} \approx \frac{1}{1 + 2a}$$
   *(Sangat tidak efisien jika $a \gg 1$ seperti pada tautan satelit atau serat optik berkecepatan tinggi).*

2. **Go-Back-N (GBN) ARQ:**
   $$\eta_{\text{GBN}} = \begin{cases} \dfrac{W_s}{1 + 2a}, & \text{jika } W_s < 1 + 2a \\[8pt] 1, & \text{jika } W_s \ge 1 + 2a \end{cases}$$
   - Batas maksimum ukuran jendela pengirim:
     $$W_s \le 2^m - 1$$
     *(Di mana $m$ adalah panjang nomor urut bit / bit sequence number. Jika dilanggar, penerima tidak dapat membedakan antara frame baru dan duplikasi frame lama).*
   - Ukuran jendela penerima: $W_r = 1$.

3. **Selective Repeat (SR) ARQ:**
   - Jendela penerima $W_r > 1$ (dapat menerima frame di luar urutan dan menyimpannya di buffer).
   - Batas maksimum ukuran jendela untuk mencegah tumpang-tindih (*window overlap*):
     $$W_s + W_r \le 2^m$$
     Jika $W_s = W_r$, maka:
     $$W_s \le 2^{m-1} = \frac{2^m}{2}$$
   - Efisiensi pada kondisi tanpa galat: $\eta_{\text{SR}} = 1$. Jika probabilitas galat frame $P_f$, efisiensi rata-rata $\eta_{\text{SR}} = 1 - P_f$.

---

### Tipe 8: Efisiensi MAC CSMA/CD & Slot Time Ethernet

1. **Efisiensi Saluran CSMA/CD (Formula Pendekatan Bubenik & Tobagi):**
   $$\eta = \frac{1}{1 + 6{,}44 \cdot a}$$
   di mana $a = \frac{t_{\text{prop}}}{t_{\text{trans}}} = \frac{\tau}{t_{\text{frame}}}$.
   - Semakin panjang kabel ($t_{\text{prop}}$ naik) atau semakin cepat transmisi ($t_{\text{trans}}$ turun $\implies a$ naik), maka efisiensi CSMA/CD semakin anjlok.

2. **Syarat Fisik Collision Detection (Slot Time):**
   Sebuah stasiun harus masih mentransmisikan sinyal saat sinyal tabrakan terburuk kembali ke stasiun tersebut:
   $$t_{\text{frame}} \ge 2 \cdot t_{\text{prop}}$$
   $$\frac{L_{\text{min}}}{R} \ge 2 \cdot \frac{d_{\text{max}}}{v} \implies L_{\text{min}} \ge 2 \cdot d_{\text{max}} \cdot \frac{R}{v}$$
   *(Inilah alasan Ethernet Klasik 10 Mbps menetapkan panjang frame minimum 64 byte / 512 bit untuk jangkauan kabel maksimum 2,5 km).*

---

### Tipe 9: Flow Control Buffer Sizing (XON/XOFF)

Pada skema kendali aliran XON/XOFF atau sinyal STOP:
- Waktu yang dibutuhkan sinyal STOP dari penerima untuk sampai dan dihentikan oleh pengirim adalah $2 \cdot t_{\text{prop}} + t_{\text{proc}}$.
- Selama interval tersebut, pengirim terus memompa data ke dalam saluran dengan laju transmisi $R$.
- Oleh karena itu, penerima harus membunyikan sinyal STOP saat sisa kapasitas buffer kosong mencapai ambang batas (*threshold*):
  $$B_{\text{threshold}} \ge 2 \cdot t_{\text{prop}} \cdot R$$
  Jika ambang batas ini terlambat diaktifkan, buffer penerima akan mengalami luapan (*buffer overrun*) dan frame akan hilang.

---

## 3. Bank Contoh Soal Esai & Hitungan Model UTS IPB

---

### Soal 1: Kapasitas Saluran Telepon & Batas Shannon (UTS 2018/2019)
**Pertanyaan:**  
Saluran kabel telepon mempunyai *bandwidth* sebesar 4 kHz dan *Signal to Noise Ratio* (SNR) sebesar 100.000.  
a. Tentukan kapasitas saluran teoritis maksimum!  
b. Jika diinginkan transmisi dengan laju 145 kbps, apakah hal tersebut mungkin dilakukan? Jelaskan konsekuensinya!

**Jawaban Model Ujian:**
- **Langkah a: Menghitung Kapasitas Saluran**
  - Diketahui:
    - Bandwidth $W = 4\text{ kHz} = 4.000\text{ Hz}$
    - Rasio sinyal terhadap derau linier $\text{SNR} = 100.000$
  - Rumus Teorema Shannon:
    $$C = W \cdot \log_2(1 + \text{SNR})$$
  - Substitusi data:
    $$C = 4.000 \cdot \log_2(1 + 100.000) \approx 4.000 \cdot \log_2(100.000)$$
  - Komputasi logaritma basis 2:
    $$\log_2(100.000) = \frac{\log_{10}(100.000)}{\log_{10}(2)} = \frac{5}{0{,}30103} \approx 16{,}6096$$
  - Kapasitas kanal:
    $$C = 4.000 \times 16{,}6096 = 66.438{,}4\text{ bps} \approx 66{,}44\text{ kbps}$$

- **Langkah b: Evaluasi Keinginan Transmisi 145 kbps**
  - **Kesimpulan:** **TIDAK MUNGKIN** dilakukan transmisi data yang andal dan bebas galat pada laju 145 kbps.
  - **Penjelasan Ilmiah:** Batas kapasitas Shannon ($C \approx 66{,}44\text{ kbps}$) adalah batas fisik teoritis mutlak untuk saluran dengan bandwidth dan derau tersebut. Laju transmisi yang diinginkan ($R = 145\text{ kbps}$) jauh melampaui kapasitas kanal ($R > C$). Menurut Teorema Pengkodean Saluran Shannon, jika $R > C$, probabilitas kesalahan transmisi (Bit Error Rate) tidak dapat ditekan mendekati nol dengan teknik modulasi atau koreksi galat apapun. Sinyal akan mengalami interferensi dan derau yang parah sehingga sistem komunikasi menjadi tidak dapat beroperasi secara andal.

---

### Soal 2: Verifikasi & Ekstraksi Data CRC g(x) = x + 1 (UTS 2018/2019)
**Pertanyaan:**  
Data yang diterima adalah bit string: `1101101`. Menggunakan generator polinomial $g(x) = x + 1$.  
a. Tentukan apakah data yang diterima tersebut valid (tidak terjadi galat)? Tunjukkan pembagian modulo-2 secara lengkap!  
b. Jika valid atau setelah dibersihkan, tentukan data asli yang dikirimkan!

**Jawaban Model Ujian:**
- **Representasi Polinomial Generator:**
  $$g(x) = x + 1 \implies 1 \cdot x^1 + 1 \cdot x^0 \implies \text{Bit Pembagi} = 11_2$$
  Derajat polinomial $r = 1$, sehingga panjang bit FCS di ujung belakang frame adalah 1 bit.

- **Pembagian Biner Modulo-2 (XOR):**
  ```
        101111  <-- Hasil Bagi
     ---------
  11 | 1101101  <-- Frame yang diterima
       11
       -- XOR
       000
         00
         --
         011
          11
          --
          001
           00
           --
           010
            11
            --
            011
             11
             --
             001  <-- SISA PEMBAGIAN (REMAINDER) = 1
  ```
- **Kesimpulan Evaluasi:**
  - Sisa pembagian adalah **1** (bukan 0).
  - **Status Frame:** Data yang diterima **TIDAK VALID** (terdeteksi galat transmisi / bit error).
- **Ekstraksi Data Asli:**
  - Format frame CRC adalah $[\text{Data Asli}] + [\text{FCS}]$.
  - Karena derajat generator $r = 1$, maka 1 bit paling belakang adalah FCS (bit ke-7, bernilai `1`).
  - Bit informasi asli yang ditransmisikan adalah 6 bit pertama: **`110110`**.

---

### Soal 3: Line Coding Sinyal ASCII "YA" (UTS 2018/2019)
**Pertanyaan:**  
Gambarkan sinyal transmisi untuk kata **"YA"** menggunakan skema:  
a. Polar NRZ (NRZ-L)  
b. Bipolar AMI  
*(Catatan: Karakter ASCII 'Y' memiliki desimal 89, 'A' memiliki desimal 65. Gunakan representasi 8-bit MSB ke LSB).*

**Jawaban Model Ujian:**
- **Konversi ASCII ke Biner 8-bit:**
  - Karakter 'Y' = 89 desimal:
    $$89 = 64 + 16 + 8 + 1 \implies 01011001_2$$
  - Karakter 'A' = 65 desimal:
    $$65 = 64 + 1 \implies 01000001_2$$
  - Rangkaian bit lengkap yang ditransmisikan (16 bit):
    $$\mathbf{0101100101000001}$$

- **Tabel Pemetaan Level Tegangan:**
  | Bit ke- | Nilai Bit | Polar NRZ-L | Bipolar AMI (Asumsi awal pulsa `1` sebelumnya bernilai $-V$) |
  | :---: | :---: | :---: | :---: |
  | 1 | `0` | $+V$ | $0\text{ V}$ |
  | 2 | `1` | $-V$ | $+V$ (pulsa `1` pertama) |
  | 3 | `0` | $+V$ | $0\text{ V}$ |
  | 4 | `1` | $-V$ | $-V$ (selang-seling) |
  | 5 | `1` | $-V$ | $+V$ (selang-seling) |
  | 6 | `0` | $+V$ | $0\text{ V}$ |
  | 7 | `0` | $+V$ | $0\text{ V}$ |
  | 8 | `1` | $-V$ | $-V$ (selang-seling) |
  | 9 | `0` | $+V$ | $0\text{ V}$ |
  | 10 | `1` | $-V$ | $+V$ (selang-seling) |
  | 11 | `0` | $+V$ | $0\text{ V}$ |
  | 12 | `0` | $+V$ | $0\text{ V}$ |
  | 13 | `0` | $+V$ | $0\text{ V}$ |
  | 14 | `0` | $+V$ | $0\text{ V}$ |
  | 15 | `0` | $+V$ | $0\text{ V}$ |
  | 16 | `1` | $-V$ | $-V$ (selang-seling) |

- **Bentuk Gelombang Transmisi:**
  - **Polar NRZ-L:** Sinyal bernilai $+V$ saat bit `0` dan bernilai $-V$ saat bit `1`.
  - **Bipolar AMI:** Sinyal bernilai $0\text{ V}$ saat bit `0`. Saat bit `1`, level berosilasi selang-seling antara $+V$ dan $-V$. Keunggulan: Tegangan rata-rata jangka panjang bernilai nol (bebas komponen DC).

---

### Soal 4: Kuantisasi PCM Sinyal Suara Manusia (UTS 2017/2018)
**Pertanyaan:**  
Sinyal suara manusia dengan batas frekuensi atas $W = 8\text{ kHz}$ disalurkan melalui modem berkecepatan $R = 64\text{ kbps}$.  
a. Tentukan frekuensi sampling minimum berdasarkan kriteria Nyquist!  
b. Tentukan jumlah bit per sampel ($n$) yang dapat dialokasikan!  
c. Tentukan jumlah tingkat kuantisasi ($L$) yang dihasilkan sistem!

**Jawaban Model Ujian:**
- **a. Frekuensi Sampling Nyquist:**
  $$f_s = 2 \cdot W = 2 \cdot 8.000\text{ Hz} = 16.000\text{ sampel/detik (sps)}$$
- **b. Jumlah Bit per Sampel ($n$):**
  Laju transmisi modem $R = 64\text{ kbps} = 64.000\text{ bps}$.
  $$n = \frac{R}{f_s} = \frac{64.000\text{ bit/detik}}{16.000\text{ sampel/detik}} = 4\text{ bit/sampel}$$
- **c. Jumlah Tingkat Kuantisasi ($L$):**
  $$L = 2^n = 2^4 = 16\text{ level kuantisasi}$$

---

### Soal 5: Komputasi 8-bit Internet Checksum (UTS 2017/2018)
**Pertanyaan:**  
Diberikan sebuah unit data protokol (PDU) dengan field-field bernilai desimal 8-bit berikut:  
- Source Port: 10
- Destination Port: 80
- Length: 34
- Type of Service (TOS): 1
- Protocol: 12
- Data: teks **"Ya"** (ASCII 'Y' = 89, 'a' = 97)

Hitunglah nilai **Checksum 8-bit** menggunakan metode penjumlahan komplemen satu (*one's complement sum*)!

**Jawaban Model Ujian:**
- **Daftar Nilai Biner 8-bit:**
  1. Source Port: $10 = 00001010_2$
  2. Destination Port: $80 = 01010000_2$
  3. Length: $34 = 00100010_2$
  4. TOS: $1 = 00000001_2$
  5. Protocol: $12 = 00001100_2$
  6. Data 'Y': $89 = 01011001_2$
  7. Data 'a': $97 = 01100001_2$

- **Penjumlahan Biner Bertahap:**
  - $10 + 80 = 90$ ($01011010_2$)
  - $90 + 34 = 124$ ($01111100_2$)
  - $124 + 1 = 125$ ($01111101_2$)
  - $125 + 12 = 137$ ($10001001_2$)
  - $137 + 89 = 226$ ($11100010_2$)
  - $226 + 97 = 323$ desimal

- **Penyelesaian End-Around Carry:**
  - $323$ desimal dalam biner 9-bit adalah: $101000011_2$ ($1\text{ bit luapan} + 8\text{ bit LSB}$).
  - Pisahkan bit carry (luapan) dan tambahkan ke LSB:
    $$\text{Carry} = 1$$
    $$\text{8-bit LSB} = 01000011_2$$
    $$\text{Sum} = 01000011_2 + 1_2 = 01000100_2 \quad (68\text{ desimal, } 0x44)$$
- **Komputasi Checksum (Inversi Bit / Bitwise NOT):**
  $$\text{Checksum} = \sim(01000100_2) = 10111011_2$$
  - Dalam format heksadesimal: **`0xBB`**
  - Dalam format desimal: $128 + 32 + 16 + 8 + 2 + 1 = \mathbf{187}$

---

### Soal 6: Analisis Switch Forwarding Table & Flooding (UTS 2017/2018)
**Pertanyaan:**  
Sebuah switch Ethernet 4-port menghubungkan empat host:  
- Port 1: Host A (MAC: `AA:AA:AA:AA:AA:AA`)
- Port 2: Host B (MAC: `BB:BB:BB:BB:BB:BB`)
- Port 3: Host C (MAC: `CC:CC:CC:CC:CC:CC`)
- Port 4: Host D (MAC: `DD:DD:DD:DD:DD:DD`)

Pada saat awal, tabel forwarding switch dalam kondisi kosong (*empty*).  
Uraikan langkah demi langkah kejadian di jaringan jika terjadi urutan peristiwa berikut:  
1. Host A mengirim frame ke Host B.  
2. Host C mengirim frame ke Host A.  
3. Host B mengirim frame ke Host C.

**Jawaban Model Ujian:**
- **Peristiwa 1: Host A $\rightarrow$ Host B**
  - **Learning:** Switch membaca Source MAC `AA` pada Port 1. Switch menambahkan baris baru ke tabel: `MAC AA:AA:AA:AA:AA:AA -> Port 1`.
  - **Forwarding Decision:** Switch memeriksa Destination MAC `BB`. Karena `BB` belum ada dalam tabel (*unknown destination*), switch melakukan **Flooding** (meneruskan salinan frame ke seluruh port aktif kecuali port asal, yaitu ke Port 2, 3, dan 4).
  - Host B menerima frame tersebut, sedangkan Host C dan Host D membuang frame karena MAC tujuan tidak cocok.

- **Peristiwa 2: Host C $\rightarrow$ Host A**
  - **Learning:** Switch membaca Source MAC `CC` pada Port 3. Switch mencatat: `MAC CC:CC:CC:CC:CC:CC -> Port 3`.
  - **Forwarding Decision:** Switch memeriksa Destination MAC `AA`. Karena `AA` sudah tercatat di Port 1, switch melakukan **Selective Forwarding / Filtering** (meneruskan frame HANYA ke Port 1). Port 2 dan Port 4 tidak menerima frame ini (*no flooding*).

- **Peristiwa 3: Host B $\rightarrow$ Host C**
  - **Learning:** Switch membaca Source MAC `BB` pada Port 2. Switch mencatat: `MAC BB:BB:BB:BB:BB:BB -> Port 2`.
  - **Forwarding Decision:** Switch memeriksa Destination MAC `CC`. Karena `CC` sudah tercatat di Port 3, switch langsung melakukan **Selective Forwarding** secara unicast ke Port 3.

---

### Soal 7: Subnetting Jaringan & Pengalamatan MAC/IP (UTS 2017/2018)
**Pertanyaan:**  
Sebuah laboratorium komputer IPB diberikan blok alamat jaringan `192.168.10.0/26`.  
a. Tentukan Subnet Mask dalam notasi desimal bertitik!  
b. Berapa jumlah host maksimum yang dapat terhubung ke subnet tersebut?  
c. Tentukan Network ID, Broadcast ID, dan rentang alamat IP host yang valid!  
d. Jika Host A di subnet ini mengirim paket ke Host X di luar kampus IPB melalui Default Gateway (Router R1), jelaskan bagaimana perubahan alamat MAC dan alamat IP pada paket tersebut!

**Jawaban Model Ujian:**
- **a. Subnet Mask Desimal Bertitik:**
  - Prefix `/26` berarti ada 26 bit biner bernilai `1` diikuti 6 bit bernilai `0`:
    $$11111111.11111111.11111111.11000000_2$$
  - Oktet ke-4: $128 + 64 = 192$.
  - Subnet Mask = **`255.255.255.192`**.
- **b. Jumlah Host Maksimum:**
  - Bit host $h = 32 - 26 = 6$ bit.
  - Jumlah host valid = $2^6 - 2 = 64 - 2 = \mathbf{62\text{ host}}$.
- **c. Rincian Alokasi Alamat:**
  - **Network ID:** `192.168.10.0`
  - **IP Host Pertama:** `192.168.10.1`
  - **IP Host Terakhir:** `192.168.10.62`
  - **Broadcast ID:** `192.168.10.63`
- **d. Dinamika Pengalamatan IP dan MAC saat Menembus Router:**
  - **Alamat IP (Lapisan Jaringan / End-to-End):**
    - Source IP tetap `192.168.10.X` (IP Host A).
    - Destination IP tetap IP publik Host X di internet.
    - Nilai kedua IP ini **tidak mengalami perubahan** di sepanjang perjalanan hop jaringan.
  - **Alamat MAC (Lapisan Data Link / Hop-by-Hop):**
    - Dari Host A ke Router R1: Source MAC adalah MAC antarmuka Host A, Destination MAC adalah **MAC antarmuka Default Gateway (Router R1)**.
    - Setelah Router R1 memproses routing dan meneruskan paket ke hop berikutnya (misal ISP): Frame lama dilepas (*decapsulation*), dan frame baru dibungkus dengan Source MAC berupa **MAC interface keluar Router R1**, sedangkan Destination MAC adalah **MAC router hop berikutnya milik ISP**.

---

### Soal 8: Verifikasi & Ekstraksi CRC Derajat 3 (UTS 2017/2018)
**Pertanyaan:**  
Diberikan polinomial generator $g(x) = x^3 + x^2 + 1$. Bit string yang diterima oleh stasiun tujuan adalah: `110110111`.  
a. Tentukan representasi bit generator dan derajatnya!  
b. Lakukan verifikasi pembagian modulo-2 untuk menentukan apakah frame valid!  
c. Jika frame valid, tuliskan data informasi aslinya!

**Jawaban Model Ujian:**
- **a. Representasi Polinomial Generator:**
  $$g(x) = 1 \cdot x^3 + 1 \cdot x^2 + 0 \cdot x^1 + 1 \cdot x^0 \implies \text{Bit Generator} = \mathbf{1101_2}$$
  Derajat polinomial $r = 3$. Panjang bit FCS adalah 3 bit.

- **b. Pembagian Susun Modulo-2:**
  ```
          100111  <-- Hasil Bagi
       ---------
  1101 | 110110111  <-- Frame yang diterima
         1101
         ---- XOR
         00001011   <-- Geser 4 bit ke kanan
             1101
             ----
             01101
              1101
              ----
              00001 <-- Geser
                1101
                ----
                0000  <-- SISA PEMBAGIAN (REMAINDER) = 0
  ```
- **Kesimpulan Verifikasi:**
  - Sisa pembagian adalah **0**.
  - Frame dinyatakan **VALID** (tidak ada galat bit yang terdeteksi).
- **c. Ekstraksi Data Asli:**
  - Panjang frame = 9 bit. Derajat generator $r = 3$, sehingga 3 bit terakhir (`111`) adalah FCS.
  - Data informasi asli adalah 6 bit pertama: **`110110`**.

---

### Soal 9: Komparasi 3 Varian Protokol ARQ & Efisiensi Kanal
**Pertanyaan:**  
Jelaskan perbedaan mendasar antara tiga varian protokol *Automatic Repeat reQuest* (ARQ): Stop-and-Wait, Go-Back-N, dan Selective Repeat! Sertakan batasan ukuran jendela pengirim ($W_s$) dan penerima ($W_r$), kebutuhan buffer, serta rumus efisiensi kanal masing-masing!

**Jawaban Model Ujian (Tabel Komparasi):**

| Parameter | Stop-and-Wait ARQ | Go-Back-N (GBN) ARQ | Selective Repeat (SR) ARQ |
| :--- | :--- | :--- | :--- |
| **Ukuran Jendela Pengirim ($W_s$)** | $W_s = 1$ | $1 < W_s \le 2^m - 1$ | $1 < W_s \le 2^{m-1}$ (jika $W_s = W_r$) |
| **Ukuran Jendela Penerima ($W_r$)** | $W_r = 1$ | $W_r = 1$ | $W_r = W_s \le 2^{m-1}$ |
| **Kebutuhan Buffer Penerima** | 1 frame saja | 1 frame saja (frame di luar urutan langsung dibuang) | $W_r$ frame (mampu menyimpan frame di luar urutan) |
| **Perilaku saat 1 Frame Rusak/Hilang** | Menunggu timer kedaluwarsa, lalu kirim ulang 1 frame tersebut | Pengirim memutar balik (*go back*) dan **mengirim ulang seluruh $W_s$ frame** sejak frame yang rusak | Pengirim **hanya mengirim ulang frame spesifik** yang rusak (berbasis timer atau NAK) |
| **Formula Efisiensi Normalisasi ($\\eta$)** | $\eta = \frac{1}{1 + 2a}$ | $\eta = \frac{W_s}{1 + 2a} \quad (W_s < 1+2a)$ | $\eta = 1 - P_f$ (mendekati 100% utilitas kanal) |
| **Kompleksitas Implementasi** | Sangat sederhana | Menengah (logika timer tunggal) | Tinggi (timer per frame, reordering buffer di penerima) |

---

### Soal 10: Mekanisme Framing: Bit Stuffing vs Byte Stuffing
**Pertanyaan:**  
Mengapa framing diperlukan pada Lapisan Data Link? Jelaskan perbedaan mekanisme *Bit Stuffing* (HDLC) dan *Byte/Character Stuffing* (PPP)! Berikan contoh bagaimana jika data payload mengandung pola flag delimiter!

**Jawaban Model Ujian:**
- **Tujuan Framing:**  
  Lapisan fisik hanya mengalirkan bit stream tanpa struktur. Framing menambahkan batas awal (*start delimiter*) dan batas akhir (*end delimiter*) agar penerima dapat mengenali awal dan akhir sebuah frame secara presisi, serta melakukan sinkronisasi dan deteksi galat.
- **Bit Stuffing (HDLC / SDLC):**
  - **Flag Pembatas:** Pola 8-bit `01111110` (`0x7E`).
  - **Aturan Pengirim:** Setiap kali pengirim mendeteksi deretan **5 bit biner '1' berturut-turut** di dalam payload data, pengirim secara otomatis menyisipkan (*stuff*) 1 bit `0` di belakangnya.
  - **Aturan Penerima:** Setiap kali penerima mendeteksi 5 bit `1` diikuti bit `0`, bit `0` tersebut dibuang (*destuff*). Jika diikuti bit `1` dan `0`, berarti itu adalah penutup frame.
  - *Contoh:* Data asli `01111110` $\rightarrow$ disisipkan menjadi `011111010`.
- **Byte / Character Stuffing (PPP / Bisync):**
  - **Flag Pembatas:** Karakter flag `0x7E`. Karakter escape: Control Escape `0x7D`.
  - **Aturan Pengirim:** Jika pola `0x7E` muncul dalam payload, ganti dengan 2 byte: `0x7D` diikuti byte asli yang di-XOR dengan `0x20` (yaitu `0x7E ^ 0x20 = 0x5E`). Jika karakter escape `0x7D` muncul dalam payload, ganti dengan `0x7D 0x5D`.
  - *Contoh:* Payload `0x7E` ditransmisikan sebagai sequence 2-byte: `0x7D 0x5E`.

---

### Soal 11: Siklus Hidup Sesi PPP (LCP, PAP/CHAP, NCP)
**Pertanyaan:**  
Jelaskan fase-fase dalam pembentukan sesi protokol Point-to-Point Protocol (PPP) mulai dari fase mati (*Link Dead*) hingga terminasi link! Sebutkan peran LCP, protokol autentikasi, dan NCP!

**Jawaban Model Ujian:**
Siklus hidup PPP terdiri dari 5 fase berurutan:
```
  [ Dead ] 
     | (Deteksi carrier fisik)
     v
[ Establish ] <--> Menjalankan LCP (konfigurasi MTU, kompresi, autentikasi)
     |
     v
[ Authenticate ] <--> PAP (password teks biasa) atau CHAP (challenge-handshake aman)
     |
     v
  [ Network ] <--> Menjalankan NCP (misal IPCP untuk konfigurasi IP address & DNS)
     |
     v
[ Terminate ] <--> Menutup sesi link melalui LCP Terminate Request/Ack
     |
     v
  [ Dead ]
```
1. **Link Dead:** Tautan fisik belum aktif (belum ada sinyal pembawa / carrier).
2. **Link Establish (LCP - Link Control Protocol):** Kedua stasiun bertukar paket LCP Config-Request untuk menegosiasikan parameter link (misal Maximum Receive Unit / MRU, pemilihan skema autentikasi).
3. **Authenticate:** Jika disepakati pada fase LCP, salah satu atau kedua peer melakukan verifikasi identitas menggunakan **PAP** (*Password Authentication Protocol*, 2-way handshake tidak aman) atau **CHAP** (*Challenge Handshake Authentication Protocol*, 3-way handshake dengan enkripsi hash MD5).
4. **Network Phase (NCP - Network Control Protocol):** Mengonfigurasi protokol lapisan jaringan di atasnya. Misalnya **IPCP** (*Internet Protocol Control Protocol*) digunakan untuk menegosiasikan alamat IP dan DNS bagi host pemanggil.
5. **Link Terminate:** Menutup koneksi secara tertib saat pengguna disconnect atau link fisik terputus.

---

### Soal 12: Connection-Oriented vs Connectionless Data Link
**Pertanyaan:**  
Bandingkan layanan *Connection-Oriented* dan *Connectionless* pada Lapisan Data Link! Dalam skenario apa masing-masing layanan lebih optimal digunakan?

**Jawaban Model Ujian:**
- **Tabel Komparasi:**
  | Aspek | Connectionless (Tanpa Koneksi) | Connection-Oriented (Berorientasi Koneksi) |
  | :--- | :--- | :--- |
  | **Fase Operasi** | 1 fase: langsung kirim data frame | 3 fase: Pembentukan koneksi $\rightarrow$ Transfer data $\rightarrow$ Pemutusan koneksi |
  | **Overhead Komunikasi** | Sangat rendah (tidak ada paket kontrol sesi) | Lebih tinggi (membutuhkan paket setup & teardown) |
  | **Penomoran Urutan & ARQ**| Umumnya tidak ada (best effort) | Ada penomoran urut, flow control, dan ARQ retransmission |
  | **Deteksi Kesalahan** | Ada CRC/FCS; frame rusak langsung dibuang | Ada CRC/FCS; frame rusak diminta kirim ulang secara terurut |
  | **Kesesuaian Penggunaan** | Tautan andal (LAN Ethernet, fiber optik) atau aplikasi real-time | Tautan rentan galat (nirkabel satelit/seluler legacy) atau HDLC |

---

### Soal 13: CSMA/CD vs Token Passing pada LAN
**Pertanyaan:**  
Bandingkan metode kendali akses media (*Medium Access Control*) berbasis kompetisi (**CSMA/CD**) dan berbasis giliran/deterministik (**Token Passing / Token Ring**)! Bagaimana performa keduanya saat beban lalu lintas (*traffic load*) jaringan rendah vs tinggi?

**Jawaban Model Ujian:**
- **Prinsip Kerja:**
  - **CSMA/CD (Carrier Sense Multiple Access with Collision Detection):** Stasiun mendengarkan saluran sebelum mengirim (*carrier sense*). Jika saluran sepi, stasiun langsung mentransmisikan data. Jika dua stasiun mengirim bersamaan, terjadi tabrakan (*collision*). Kedua stasiun segera menghentikan transmisi, mengirim sinyal *jam*, dan menunggu jeda acak menggunakan algoritma *Binary Exponential Backoff*.
  - **Token Passing (Token Ring IEEE 802.5):** Sebuah frame kendali khusus bernama *token* beredar mengelilingi cincin logika. Stasiun hanya diizinkan mentransmisikan frame jika ia berhasil menangkap token bebas. Setelah selesai mengirim, stasiun melepaskan token kembali ke cincin. Tabrakan sama sekali **tidak pernah terjadi** (*collision-free*).
- **Analisis Kinerja:**
  - **Beban Lalu Lintas Rendah:**  
    - CSMA/CD sangat unggul: Penundaan (*delay*) mendekati nol karena stasiun dapat langsung mengirim tanpa perlu menunggu giliran token.
    - Token Ring memiliki penundaan overhead karena stasiun harus menunggu tibanya token beredar.
  - **Beban Lalu Lintas Tinggi / Jenuh:**  
    - CSMA/CD mengalami degradasi tajam: Frekuensi tabrakan meningkat drastis, bandwidth terbuang untuk sinyal jam dan proses backoff berulang (efisiensi saluran anjlok mendekati 0%).
    - Token Ring sangat stabil dan deterministik: Setiap stasiun dijamin mendapatkan hak akses secara adil (*fair*) tanpa terjadi tabrakan, dan throughput jaringan tetap maksimal.

---

### Soal 14: Multiplexing: FDM vs TDM vs Statistical TDM
**Pertanyaan:**  
Jelaskan perbedaan antara *Frequency-Division Multiplexing* (FDM), *Synchronous Time-Division Multiplexing* (TDM), dan *Statistical Time-Division Multiplexing* (Stat TDM)! Mengapa Stat TDM lebih efisien dalam komunikasi data komputer?

**Jawaban Model Ujian:**
- **FDM (Frequency-Division Multiplexing):**  
  Membagi spektrum bandwidth saluran menjadi beberapa pita frekuensi terpisah. Setiap pengguna dialokasikan pita frekuensi spesifik secara terus-menerus. Membutuhkan *guard band* (pita pengaman) antar saluran untuk mencegah interferensi crosstalk.
- **Synchronous TDM:**  
  Membagi kapasitas waktu saluran menjadi slot-slot waktu (*time slots*) yang berulang secara periodik dalam satu siklus frame. Tiap sumber data diberikan slot waktu tetap, **terlepas dari apakah sumber tersebut memiliki data untuk dikirim atau sedang diam (*idle*)**.
- **Statistical TDM (Asynchronous TDM):**  
  Mengalokasikan slot waktu secara dinamis **hanya kepada stasiun yang aktif memiliki data**. Header frame menyertakan alamat identitas sumber/tujuan.
- **Alasan Stat TDM Jauh Lebih Efisien untuk Komunikasi Data:**  
  Trafik data komputer bersifat *bursty* (terputus-putus dan sporadis, banyak waktu hening/idle antar transfer). Pada synchronous TDM, slot waktu untuk stasiun yang idle terbuang sia-sia (*wasted slots*). Statistical TDM menghilangkan slot kosong tersebut melalui antrean bersama, sehingga kapasitas saluran yang sama dapat melayani jumlah pengguna aktif yang jauh lebih banyak (*multiplexing gain*).

---

### Soal 15: Circuit Switches: Crossbar vs Clos vs Time-Slot Interchange (TSI)
**Pertanyaan:**  
Jelaskan perbedaan mendasar antara *Space-Division Switching* (Crossbar dan Multistage Clos) dengan *Time-Division Switching* (Time-Slot Interchange / TSI)! Bagaimana sakelar TSI mampu memindahkan panggilan telepon antar saluran tanpa memerlukan titik silang (*crosspoint*) fisik?

**Jawaban Model Ujian (Essay Singkat):**
- **Space-Division Switching:**  
  Menyediakan jalur fisik terpisah di ruang nyata bagi setiap koneksi.
  - *Crossbar Switch:* Memiliki matriks titik silang ($N \times N$). Bersifat *non-blocking*, namun membutuhkan $N^2$ crosspoint sehingga sangat mahal dan tidak terukur (*unscalable*) untuk $N$ besar.
  - *Multistage Clos Switch:* Membagi sakelar menjadi 3 tahap (Input $\rightarrow$ Middle $\rightarrow$ Output) untuk memangkas jumlah crosspoint. Bersifat bebas blocking jika memenuhi kriteria Clos: $m \ge 2n - 1$ (di mana $n$ = input per blok tahap pertama, $m$ = jumlah blok tahap tengah).
- **Time-Division Switching (TSI - Time-Slot Interchange):**  
  Tidak menggunakan titik silang fisik sama sekali. TSI memanfaatkan memori berkecepatan tinggi (**RAM Data Store** dan **Control Store**):
  1. *Tahap Tulis (Write Sequentially):* Sampel data dari slot waktu TDM saluran masuk ditulis ke memori RAM Data Store secara berurutan ($0, 1, 2, \dots, N-1$).
  2. *Tahap Baca (Read Selectively):* Data dibaca keluar dari RAM ke saluran keluaran sesuai dengan alamat yang ditunjuk oleh Control Store.
  3. *Kesimpulan:* Dengan membaca data dari lokasi memori yang berbeda saat slot keluaran tertentu aktif, slot waktu berhasil ditukar (*interchanged*). Tidak ada koneksi fisik kawat yang berpindah, melainkan hanya manipulasi indeks pembacaan memori RAM!

---

### Soal 16: Transparent Bridge, Spanning Tree Protocol (STP) & Collision vs Broadcast Domain
**Pertanyaan:**  
a. Bagaimana Transparent Bridge (Switch Lapis 2) membangun tabel alamatnya secara otomatis (*self-learning*), dan apa yang dilakukannya bila alamat tujuan frame tidak ditemukan di tabel?  
b. Mengapa topologi loop pada Bridge berbahaya, dan bagaimana Spanning Tree Protocol (STP) mengatasinya?  
c. Jelaskan perbedaan pemecahan *Collision Domain* dan *Broadcast Domain* antara Hub, Switch, dan Router!

**Jawaban Model Ujian (Essay Singkat):**
- **a. Mekanisme Self-Learning & Unknown Unicast:**
  - *Learning:* Saat frame tiba pada port $X$, bridge membaca **Source MAC Address** dan mencatat pasangan `(Source MAC, Port X)` ke dalam forwarding table.
  - *Unknown Destination:* Jika **Destination MAC** belum ada di tabel, bridge melakukan **Flooding** (meneruskan frame ke **semua port kecuali port asal** frame tersebut masuk).
- **b. Bahaya Loop & Solusi Spanning Tree Protocol (STP IEEE 802.1D):**
  - *Bahaya Loop:* Topologi fisik redundan yang membentuk sirkuit tertutup akan menyebabkan frame broadcast dan unknown unicast berputar-putar tanpa henti (**Broadcast Storm**), melumpuhkan bandwidth, menggandakan frame, dan merusak kestabilan forwarding table.
  - *Solusi STP:* Bridge bertukar pesan BPDU (*Bridge Protocol Data Unit*) untuk membentuk pohon spanning bebas loop. Bridge memilih satu **Root Bridge** (Bridge ID terkecil), menetapkan **Root Port** dan **Designated Port**, serta menonaktifkan jalur alternatif menjadi **Blocking Port** (jalur cadangan ini otomatis terbuka jika jalur utama putus).
- **c. Tabel Komparasi Domain Jaringan:**
  | Perangkat | Lapisan OSI | Memecah Collision Domain? | Memecah Broadcast Domain? |
  | :--- | :---: | :---: | :---: |
  | **Hub / Repeater** | Lapis 1 (Fisik) | **TIDAK** (Semua port 1 collision domain bersama) | **TIDAK** |
  | **Switch / Bridge** | Lapis 2 (Data Link) | **YA** (Tiap port adalah collision domain tersendiri) | **TIDAK** (1 Broadcast domain bersama) |
  | **Router** | Lapis 3 (Network) | **YA** | **YA** (Menghentikan penyebaran broadcast lokal) |

---

### Soal 17: Jarak Hamming Minimum ($d_{\min}$) untuk Deteksi & Koreksi Galat
**Pertanyaan:**  
Sebuah skema pengkodean kanal dirancang untuk mendeteksi galat transmisi hingga $4\text{ bit}$ dan mampu mengoreksi galat hingga $2\text{ bit}$.  
a. Berapakah nilai jarak Hamming minimum ($d_{\min}$) yang mutlak harus dimiliki oleh himpunan codeword skema tersebut?  
b. Hitung jarak Hamming antara dua codeword: $C_1 = \text{\texttt{10110010}}$ dan $C_2 = \text{\texttt{11010110}}$!

**Jawaban Model Ujian (Hitungan Cepat Tanpa Kalkulator):**
- **a. Menentukan $d_{\min}$:**
  - Syarat mendeteksi $s$ bit galat: $d_{\min} \ge s + 1$. Untuk $s = 4 \implies d_{\min} \ge 4 + 1 = 5$.
  - Syarat mengoreksi $t$ bit galat: $d_{\min} \ge 2t + 1$. Untuk $t = 2 \implies d_{\min} \ge 2(2) + 1 = 5$.
  - *Kesimpulan:* Agar sistem mampu mendeteksi 4 bit galat sekaligus mengoreksi 2 bit galat, jarak Hamming minimumnya adalah **$d_{\min} = 5$**.
- **b. Menghitung Jarak Hamming antara $C_1$ dan $C_2$:**
  Operasi XOR bit demi bit:
  ```
    C1 = 1 0 1 1 0 0 1 0
    C2 = 1 1 0 1 0 1 1 0
  ----------------------- XOR
  Hasil = 0 1 1 0 0 1 0 0
  ```
  Jumlah bit biner `'1'` pada hasil XOR adalah **$3$ bit** (pada posisi ke-2, ke-3, dan ke-6 dari kiri).  
  Maka, jarak Hamming $d(C_1, C_2) = \mathbf{3}$.

---

### Soal 18: FDDI Dual Counter-Rotating Rings & Modulasi Digital (ASK/FSK/PSK/QAM)
**Pertanyaan:**  
a. Mengapa arsitektur FDDI (*Fiber Distributed Data Interface*) menggunakan cincin ganda yang berputar berlawanan arah (*Dual Counter-Rotating Rings*), dan apa yang terjadi jika salah satu kabel serat optik terputus?  
b. Bandingkan parameter gelombang sinus pembawa yang dimodulasi pada teknik ASK, FSK, PSK, dan QAM!

**Jawaban Model Ujian (Essay Singkat):**
- **a. Arsitektur Cincin Ganda FDDI & Self-Healing:**
  - FDDI beroperasi pada kecepatan 100 Mbps dengan dua cincin serat optik: **Primary Ring** (membawa data dan token aktif) dan **Secondary Ring** (jalur cadangan siaga). Sinyal pada kedua cincin merambat dalam arah yang berlawanan (*counter-rotating*).
  - *Jika kabel putus (Kabel Break):* Stasiun-stasiun yang berada persis di kedua sisi kabel yang terputus akan mendeteksi hilangnya sinyal dan secara otomatis mengaktifkan mekanisme **Wrap-Around** (menggabungkan cincin primer dan sekunder menjadi satu cincin tunggal tertutup yang lebih panjang). Jaringan tetap beroperasi normal tanpa downtime (*fault-tolerant*).
- **b. Perbandingan Modulasi Digital:**
  | Teknik Modulasi | Parameter Gelombang Pembawa yang Diubah | Ketahanan terhadap Derau |
  | :--- | :--- | :--- |
  | **ASK (*Amplitude Shift Keying*)** | **Amplitudo** (besar puncak tegangan) diubah sesuai bit; frekuensi dan fasa konstan. | Rendah (sangat rentan atenuasi & derau). |
  | **FSK (*Frequency Shift Keying*)** | **Frekuensi** gelombang diubah ($f_1$ untuk bit 1, $f_0$ untuk bit 0); amplitudo dan fasa konstan. | Sedang (lebih tahan derau dibanding ASK). |
  | **PSK (*Phase Shift Keying*)** | **Fasa** gelombang digeser ($0^\circ, 180^\circ$ pada BPSK; $45^\circ, 135^\circ, \dots$ pada QPSK). | Tinggi (efisien bandwidth & tahan derau). |
  | **QAM (*Quadrature Amplitude Mod.*)** | **Amplitudo DAN Fasa** diubah secara bersamaan dalam diagram konstelasi (misal 16-QAM $= 4$ bit/simbol). | Sangat Tinggi efisiensi spektralnya. |

---

## 4. Jebakan Ujian & Kesalahan Fatal Mahasiswa

Berikut adalah 10 kesalahan paling sering yang membuat mahasiswa kehilangan nilai pada UTS KOM312:

1. **Lupa Mengubah Satuan kHz ke Hz pada Rumus Shannon/Nyquist:**  
   Menulis $W = 4$ alih-alih $W = 4.000\text{ Hz}$. Hasil akhir menjadi ribuan kali lebih kecil dari yang sebenarnya!
2. **Menyamakan SNR dB dengan SNR Linier:**  
   Jika soal menulis $\text{SNR} = 30\text{ dB}$, jangan langsung masukkan 30 ke rumus $\log_2(1 + 30)$! Anda harus mengonversinya dulu ke nilai linier: $\text{SNR} = 10^{30/10} = 1.000$.
3. **Melakukan Operasi Pinjam (*Borrow*) pada Modulo-2:**  
   Modulo-2 adalah murni operasi **XOR**, bukan pengurangan desimal biasa! $0 - 1 = 1$ (tanpa pinjam dari bit sebelah kiri).
4. **Salah Menghitung Panjang FCS saat Pembagian CRC:**  
   Jika polinomial derajat 3 ($x^3 + x^2 + 1$), bit 0 yang ditambahkan pada pengirim adalah **3 bit**, bukan 4 bit! (Generator memiliki 4 bit, derajatnya adalah 3).
5. **Tertukar Batas Window GBN vs Selective Repeat:**  
   - GBN: $W_s \le 2^m - 1$
   - SR: $W_s + W_r \le 2^m \implies W_s \le 2^{m-1}$ (setengah dari total ruang nomor urut).
6. **Lupa End-Around Carry pada Internet Checksum:**  
   Saat penjumlahan menghasilkan bit ke-9 (pada 8-bit checksum), bit ke-9 tersebut harus dicopot dan **ditambahkan kembali ke bit paling belakang (LSB)**, bukan dibuang begitu saja!
7. **Lupa Melakukan Inversi Bit pada Checksum:**  
   Hasil penjumlahan akhir harus di-NOT (inversi `0` $\leftrightarrow$ `1`) sebelum menjadi nilai Checksum akhir.
8. **Menghitung Host Subnet Lupa Dikurangi 2:**  
   Untuk subnet `/26`, jumlah host yang dapat dipakai adalah $2^6 - 2 = 62$, bukan $64$ (karena Network ID dan Broadcast ID tidak boleh dipasang pada perangkat host).
9. **Mengira Alamat IP Berubah saat Melewati Router:**  
   Pada routing IP standar tanpa NAT, **IP Address asal dan tujuan tidak pernah berubah**. Yang berubah di setiap hop adalah **MAC Address**.
10. **Lupa Kriteria Collision Detection CSMA/CD:**  
    Syarat transmisi Ethernet adalah waktu frame harus lebih besar atau sama dengan dua kali waktu propagasi bolak-balik: $t_{\text{frame}} \ge 2 \cdot t_{\text{prop}}$.

---

## 5. Checklist 5 Menit Terakhir Sebelum Kumpul

Sebelum menyerahkan lembar jawaban UTS ke pengawas ujian, pastikan Anda telah mengecek hal-hal berikut:

- [ ] **Identitas Lembar Ujian:** Nama lengkap, NIM, kelas paralel, dan nomor meja sudah terisi jelas dengan tinta basah.
- [ ] **Satuan pada Jawaban Hitungan:** Semua hasil perhitungan mencantumkan satuan yang tepat (misal: $\text{bps}$, $\text{kbps}$, $\text{Hz}$, $\text{kHz}$, $\text{level}$, $\text{meter}$, $\text{detik}$, $\text{byte}$).
- [ ] **Sisa Pembagian CRC:** Sudah menuliskan kesimpulan apakah sisa pembagian adalah $0$ (valid) atau $\ne 0$ (galat), serta bit data asli sudah dipisahkan dari bit FCS.
- [ ] **Diagram Sinyal:** Diagram Line Coding sudah diberi label nama skema, level tegangan sumbu vertikal ($+V, 0, -V$), batas interval bit garis putus-putus, dan nilai bit masing-masing di bagian atas.
- [ ] **Tabel Perbandingan Esai:** Soal perbandingan (seperti GBN vs SR, atau CSMA/CD vs Token Ring) sudah disajikan dalam bentuk tabel komparasi parameter yang rapi.
- [ ] **Subnetting:** Nilai Subnet Mask, Network ID, Host Range, dan Broadcast ID tidak ada yang tertukar.
