# Jawaban Lengkap UTS KOM312 – Komunikasi Data dan Jaringan Komputer

Berisi pembahasan dari dua soal UTS: **Semester Genap 2018/2019** dan **Semester Genap 2017/2018**.

Tanda yang dipakai:
- ✅ = jawaban sudah dicocokkan dengan kunci yang tertulis di file soal 2019.
- ⚠️ = jawaban hasil analisis sendiri, tidak ada kuncinya di file, atau soalnya ambigu. Cek lagi ke dosen atau catatan kuliah kalau ada kesempatan.

---

# Ringkasan Rumus dan Konsep Penting

| Topik | Rumus / Aturan |
|---|---|
| Nyquist (kanal **tanpa noise**) | Bit rate maksimum = 2 · B · log₂(L), dengan B = bandwidth (Hz), L = jumlah level sinyal |
| Shannon (kanal **ada noise**) | C = B · log₂(1 + SNR), dengan SNR berupa rasio (bukan dB) |
| Sampling (PCM) | Sampling rate ≥ 2 × bandwidth. Bit rate = sampling rate × bit per sampel. Jumlah level kuantisasi = 2^(bit per sampel) |
| Tahap analog → digital | Sample → Quantize → Encode |
| CRC / polynomial coding | Kirim: tambahkan (n−k) nol, bagi dengan G(x) (aritmetika XOR), sisa jadi bit CRC. Terima: bagi codeword dengan G(x). Sisa 0 = valid |
| Checksum | Jumlahkan semua word, carry dibungkus (wrap-around) ke bawah, lalu ambil komplemen 1 |
| Polar NRZ-L | 1 = +V, 0 = −V (konvensi, bisa dibalik) |
| NRZ-I (NRZI) | Bit 1 = ada transisi level, bit 0 = tidak ada transisi |
| Bipolar AMI | 0 = level nol, 1 = bergantian +V dan −V |
| Stop-and-Wait ARQ | Kirim 1 frame, tunggu ACK. Timeout = kirim ulang |
| Selective Repeat ARQ | Kirim beruntun, hanya frame yang error/hilang yang dikirim ulang (receiver kirim NACK) |

---

# BAGIAN I – UTS Semester Genap 2018/2019

## A. Pilihan Ganda

| No | Jawaban | Penjelasan |
|---|---|---|
| 1 | **C. Network Layer** ✅ | *Routing* (menentukan jalur paket) dilakukan oleh layer 3. |
| 2 | **C. Network Layer** ✅ | Unit data di layer 3 adalah *packet*. |
| 3 | **C. Network Layer** ✅ | *Forwarding* (meneruskan paket ke interface keluar) adalah fungsi router di layer 3. |
| 4 | **C. *Connection-oriented*** ✅ | TCP membangun koneksi dulu (3-way handshake), reliable, dan punya flow control. Pilihan A, B, D, E adalah ciri UDP. |
| 5 | **C. 1-2, 3-6** | Pada UTP Cat 5/6 untuk Ethernet 10/100 Mbps, hanya 4 kabel yang dipakai: pin 1-2 (transmit) dan 3-6 (receive). |
| 6 | **A. TIA/EIA** | Standar kabel T568A/T568B dikeluarkan oleh TIA/EIA. IEEE mengeluarkan standar 802.x, bukan standar urutan kabel. |
| 7 | **C. INTERNET** | Mesh, star, ring, bus adalah topologi. Internet adalah jaringan dari jaringan, bukan topologi. |
| 8 | **C. INTERNET** | Soal sama persis dengan nomor 7. |
| 9 | **C. Sample → Quantize → Encode** | Urutan digitalisasi sinyal analog (PCM). |
| 10 | **C. Memperpendek periode samplingnya** | Periode sampling pendek berarti sampling rate naik, sehingga sinyal digital lebih mirip aslinya. Pilihan A dan E justru menurunkan kualitas. |
| 11 | **A. Memeriksa apakah *codewords* yang diterima merupakan kelipatan dari generator polynomial** | Pada polynomial coding (CRC), codeword valid habis dibagi G(x) (sisa 0). |
| 12 | **D. Kemungkinan terjadinya kesalahan meningkat drastis** | Kapasitas Shannon: C = 4000 · log₂(1 + 100000) = 4000 × 16,61 ≈ **66.438 bps ≈ 66,4 kbps**. Bitrate yang diminta (145.000 bps) jauh di atas kapasitas, sehingga error meningkat drastis. |
| 13 | **E. Digital-Division Multivision** ⚠️ | Tipe multiplexing yang benar: FDM, WDM, TDM (dan CDM). "Digital-Division Multivision" jelas karangan. Catatan: "Amplitudo-Division Multiplexing" (D) juga bukan tipe standar, jadi soal ini agak ambigu. Jawaban yang paling mungkin dimaksud adalah E. |
| 14 | **A. Transmitter mengirimkan beberapa frame dan menunggu acknowledgment** | Salah, karena pada Stop-and-Wait transmitter hanya mengirim **satu** frame lalu menunggu ACK (jawaban E yang benar). |
| 15 | **C. Sebuah metode untuk menghindari *collision* …** | CSMA/**CA** = *Collision Avoidance* (dipakai di WiFi 802.11). CSMA/**CD** = *Collision Detection* (pilihan B, Ethernet kabel). |

## B. Menjodohkan

| No | Jawaban | Penjelasan |
|---|---|---|
| 1 | **O. ATM** ⚠️ | ATM memakai *virtual circuit*. |
| 2 | **B. Ethernet** ⚠️ | Ethernet (LAN bus/shared medium) adalah jaringan *broadcast*. |
| 3 | **P. PSTN** ⚠️ | Jaringan telepon (PSTN) memakai *circuit switching*. |
| 4 | **G. IP** ⚠️ | IP mengirim paket secara *datagram* (packet switching tanpa koneksi). |
| 5 | **E. CSMA/CD** ⚠️ | Maksud soalnya *half-duplex* (dua arah bergantian), tapi kata "half-duplex" tidak ada di pilihan. Pilihan terdekat adalah CSMA/CD, karena Ethernet half-duplex memakai CSMA/CD. Karena F sudah dipakai di nomor 10, E paling masuk akal. |
| 6 | **D. Segment** ⚠️ | PDU layer 4 (Transport) = *segment*. |
| 7 | **C. Frame** ⚠️ | PDU layer 2 (Data Link) = *frame*. |
| 8 | **U. NACK** ⚠️ | CRC invalid, receiver membalas *Negative Acknowledgment*. |
| 9 | **M. Selective Repeat ARQ** ✅ | Frame dikirim beruntun, ada NACK, hanya frame yang error (frame 3) yang dikirim ulang. |
| 10 | **F. Stop-N-Wait ARQ** ✅ | Satu frame, tunggu ACK. Frame 1 hilang lalu dikirim ulang setelah timeout. |
| 11 | **A. Noiseless** ✅ | Rumus Nyquist untuk kanal tanpa noise. |
| 12 | **R. CSMA/CA** ✅ | Random access protocol pada 802.11 (WiFi). |
| 13 | **H. DNS** ✅ | Menerjemahkan nama domain ke alamat IP. |
| 14 | **T. NRZI** ✅ | NRZ-Inverted: bit dikodekan lewat ada/tidaknya perubahan polaritas. |
| 15 | **K. Frekuensi** ✅ | Frekuensi = kecepatan perubahan gelombang terhadap waktu (siklus per detik, Hz). |

## C. Essay

### Soal 1. Tujuh lapisan model OSI (dari atas ke bawah)

| Layer | Nama | Fungsi utama | PDU |
|---|---|---|---|
| 7 | **Application** | Antarmuka aplikasi ke jaringan (HTTP, FTP, SMTP, DNS) | Data / message |
| 6 | **Presentation** | Format data, penerjemahan, enkripsi, dan kompresi | Data |
| 5 | **Session** | Membuka, mengatur, dan menutup sesi komunikasi, sinkronisasi dialog | Data |
| 4 | **Transport** | Pengiriman *end-to-end* antar proses, segmentasi, flow control, error control (TCP/UDP) | Segment |
| 3 | **Network** | Pengalamatan logis (IP) dan *routing* antar jaringan | Packet |
| 2 | **Data Link** | Pengiriman antar node bertetangga, pengalamatan fisik (MAC), framing, deteksi error (CRC), akses medium | Frame |
| 1 | **Physical** | Transmisi bit mentah lewat media (kabel, sinyal listrik/optik/radio), konektor, voltase | Bit |

### Soal 2. Kanal 10 kHz, 16 level

**a. Tujuan *multilevel signaling***

Supaya satu elemen sinyal (pulsa) bisa membawa **lebih dari 1 bit**. Dengan begitu bit rate naik tanpa harus menaikkan bandwidth atau signaling rate. Dengan L level, tiap pulsa membawa log₂(L) bit.

**b. Bit rate menurut Nyquist**

Diketahui: B = 10 kHz = 10.000 Hz, L = 16.

```
Bit rate = 2 · B · log₂(L)
         = 2 × 10.000 × log₂(16)
         = 2 × 10.000 × 4
         = 80.000 bps
```

**Bit rate = 80 kbps**

### Soal 3. Data diterima 1101101, generator x + 1

Generator x + 1 → bit **11**. Derajatnya 1, jadi CRC-nya **1 bit** (n − k = 1). Panjang data n = 7.

**a. Cek validitas: bagi 1101101 dengan 11 (aritmetika modulo-2 / XOR)**

| Langkah | Proses |
|---|---|
| 1 | Ambil `11` → `11` XOR `11` = `00`, hasil bagi 1 |
| 2 | Sisa `0`, turunkan bit ke-3 (0) → `00`, hasil bagi 0 |
| 3 | Sisa `0`, turunkan bit ke-4 (1) → `01`, hasil bagi 0 |
| 4 | Sisa `1`, turunkan bit ke-5 (1) → `11` XOR `11` = `00`, hasil bagi 1 |
| 5 | Sisa `0`, turunkan bit ke-6 (0) → `00`, hasil bagi 0 |
| 6 | Sisa `0`, turunkan bit ke-7 (1) → `01`, hasil bagi 0 |
| **Hasil** | Hasil bagi = `100100`, **sisa = 1** |

Verifikasi: `100100` × `11` = `1101100`, ditambah sisa `1` → `1101101` ✔.

Cara cepat: pembagian dengan x + 1 sama dengan cek paritas. Jumlah bit 1 pada 1101101 ada 5 (ganjil), sehingga sisa = 1.

**Kesimpulan: sisa ≠ 0, data TIDAK valid (terjadi error).** Generator x + 1 mendeteksi error pada jumlah bit yang ganjil.

**b. Deretan bit informasi aslinya**

Karena panjang CRC = 1 bit, bit informasi adalah 6 bit pertama, dan bit terakhir adalah bit CRC:

```
Data diterima : 110110 | 1
                 info    CRC
Bit informasi : 110110
```

Karena data **tidak valid**, `110110` tidak bisa dipercaya dan frame seharusnya ditolak/diminta kirim ulang. CRC dengan x + 1 hanya mendeteksi error, tidak bisa mengoreksi.

(Sebagai pembanding, bila informasi asli benar-benar `110110`, jumlah bit 1 = 4 (genap), sehingga bit CRC = 0 dan frame yang benar adalah `1101100`.)

> **Catatan tentang coretan di file asli:** tulisan biru di file soal (g(x) = x + 1, i(x) = x⁶ + x⁵ + x³ + x² + 1, n − k = 1, k = 7, x^(n−k)·i(x) = x⁷ + x⁶ + x⁴ + x³ + x) memperlakukan `1101101` sebagai **bit informasi** yang akan dikirim (sisi pengirim). Kalau soalnya diartikan begitu: x·i(x) = `11011010`, sisa bagi dengan `11` adalah 1 (jumlah bit 1 = 5, ganjil), sehingga codeword yang dikirim = `11011011`. Versi di atas mengikuti bunyi soalnya, yaitu data **diterima** lalu diperiksa. ⚠️

---

# BAGIAN II – UTS Semester Genap 2017/2018

## A. Menjodohkan

Soal nomor 1–15 sama persis dengan Bagian B (Menjodohkan) pada UTS 2019. Jawabannya:

| No | Jawaban | No | Jawaban |
|---|---|---|---|
| 1 | O. ATM | 9 | M. Selective Repeat ARQ |
| 2 | B. Ethernet | 10 | F. Stop-N-Wait ARQ |
| 3 | P. PSTN | 11 | A. Noiseless |
| 4 | G. IP | 12 | R. CSMA/CA |
| 5 | E. CSMA/CD ⚠️ | 13 | H. DNS |
| 6 | D. Segment | 14 | T. NRZI |
| 7 | C. Frame | 15 | K. Frekuensi |
| 8 | U. NACK | | |

Alasan tiap jawaban ada di pembahasan Bagian I.B.

## B. Essay

### Soal 1. Tujuh lapisan model OSI

Jawaban sama dengan Soal 1 pada UTS 2019 (lihat tabel 7 layer di Bagian I.C).

### Soal 2. Line coding untuk data "YA"

**Langkah 1: ubah ke ASCII 8-bit**

A = 65, jadi Y = 65 + 24 = **89**.

| Huruf | Desimal | Biner 8-bit |
|---|---|---|
| Y | 89 = 64 + 16 + 8 + 1 | `01011001` |
| A | 65 = 64 + 1 | `01000001` |

Urutan bit yang dikirim: `01011001 01000001`

**a. POLAR NRZ (NRZ-L)** — konvensi: bit 1 = +V, bit 0 = −V

| Bit | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Level | − | + | − | + | + | − | − | + | − | + | − | − | − | − | − | + |

Baris atas = level +V, baris bawah = level −V. Delapan bit pertama = huruf Y, delapan bit berikutnya = huruf A.

```
 0   1   0   1   1   0   0   1   0   1   0   0   0   0   0   1
   |---|   |-------|       |---|   |---|                   |---
___|   |___|       |_______|   |___|   |___________________|
```

Catatan: kalau dosen memakai konvensi sebaliknya (1 = −V), gambarnya tinggal dibalik.

**b. BIPOLAR (AMI)** — bit 0 = level 0, bit 1 = bergantian +V / −V (anggap pulsa 1 pertama positif)

Ada 6 bit 1 (4 pada Y, 2 pada A), sehingga polaritasnya: +, −, +, −, +, −.

| Bit | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Level | 0 | + | 0 | − | + | 0 | 0 | − | 0 | + | 0 | 0 | 0 | 0 | 0 | − |

Baris atas = +V, baris tengah = 0, baris bawah = −V.

```
 0   1   0   1   1   0   0   1   0   1   0   0   0   0   0   1
   |---|       |---|               |---|
---|   |---|   |   |-------|   |---|   |-------------------|
           |---|           |---|                           |---
```

> Tips menggambar di kertas: gambar level 0 sebagai garis tengah, lalu tiap bit 1 jadi "kotak" ke atas atau ke bawah secara bergantian (+, −, +, −, +, −).

### Soal 3. Berapa level kuantisasi?

Diketahui: bandwidth sinyal suara = 8 kHz, kecepatan modem = 64 kbps.

1. Sampling rate (Nyquist) = 2 × 8 kHz = **16.000 sampel/detik**
2. Bit per sampel = 64.000 ÷ 16.000 = **4 bit**
3. Level kuantisasi = 2⁴ = **16 level**

**Jawaban: 16 level kuantisasi.**

### Soal 4. Partial Sum, Sum, dan Checksum

Format PDU: Port Asal (16 bit), Port Tujuan (16 bit), Len (8 bit), TOS (8 bit), Checksum (8 bit), Protokol (8 bit), DATA.

Isi: Port Asal = 10, Port Tujuan = 80, Len = 34, TOS = 1, Checksum = ??, Protokol = 12, DATA = "Ya".

Karena field Checksum hanya **8 bit**, penjumlahan dilakukan per **byte (word 8 bit)**. Saat menghitung, field Checksum diisi 0.

**Langkah 1: konversi PDU ke biner**

ASCII: Y = 89, a = 97.

| Field | Desimal | Biner |
|---|---|---|
| Port Asal (16 bit) | 10 | `00000000 00001010` |
| Port Tujuan (16 bit) | 80 | `00000000 01010000` |
| Len (8 bit) | 34 | `00100010` |
| TOS (8 bit) | 1 | `00000001` |
| Checksum (8 bit) | 0 (sementara) | `00000000` |
| Protokol (8 bit) | 12 | `00001100` |
| DATA "Y" | 89 | `01011001` |
| DATA "a" | 97 | `01100001` |

**Langkah 2: penjumlahan per byte**

Byte yang dijumlahkan: 0, 10, 0, 80, 34, 1, 0, 12, 89, 97.

| Langkah | Penjumlahan | Hasil (desimal) | Biner |
|---|---|---|---|
| Port Asal | 0 + 10 | 10 | `00001010` |
| Port Tujuan | + 0 + 80 | 90 | `01011010` |
| Len | + 34 | 124 | `01111100` |
| TOS | + 1 | 125 | `01111101` |
| Checksum (0) | + 0 | 125 | `01111101` |
| Protokol | + 12 | 137 | `10001001` |
| DATA "Y" | + 89 | 226 | `11100010` |
| DATA "a" | + 97 | **323** | `1 01000011` (9 bit, ada carry) |

**Partial Sum = 323 = `1 0100 0011`** (melebihi 8 bit).

**Wrap-around:** carry `1` ditambahkan ke 8 bit sisanya:

```
  01000011   (67)
+        1   (carry)
= 01000100   (68)
```

**SUM = 68 = `01000100`**

**Langkah 3: Checksum = komplemen 1 dari SUM**

```
SUM       = 01000100
Checksum  = 10111011   (= 187)
```

**Checksum = `10111011` (desimal 187)**

**Verifikasi di sisi penerima:** SUM + Checksum = 68 + 187 = 255 = `11111111`, jika semuanya 1 berarti tidak ada error ✔.

**PDU lengkap setelah checksum diisi:**

`00000000 00001010 | 00000000 01010000 | 00100010 | 00000001 | 10111011 | 00001100 | 01011001 01100001`

> Kalau dosen memakai word 16 bit (Port Asal, Port Tujuan, [Len+TOS], [Checksum+Protokol], DATA), totalnya 10 + 80 + 8705 + 12 + 22881 = 31688 (tanpa carry), dan checksum 16 bit = 65535 − 31688 = 33847. Namun field Checksum pada soal berukuran 8 bit, jadi cara 8 bit di atas yang lebih sesuai. ⚠️

### Soal 5. Data diterima 110110111, generator x³ + x² + 1

Generator x³ + x² + 1 → bit **1101** (derajat 3, jadi CRC = 3 bit). Panjang data n = 9, sehingga bit informasi k = 6.

**a. Cek validitas: bagi 110110111 dengan 1101 (XOR)**

| Langkah | Proses |
|---|---|
| 1 | `1101` XOR `1101` = `0000`, hasil bagi 1 |
| 2 | Turunkan bit ke-5 (1) → `0001`, hasil bagi 0 (sisa `001`) |
| 3 | Turunkan bit ke-6 (0) → `0010`, hasil bagi 0 (sisa `010`) |
| 4 | Turunkan bit ke-7 (1) → `0101`, hasil bagi 0 (sisa `101`) |
| 5 | Turunkan bit ke-8 (1) → `1011`, hasil bagi 1: `1011` XOR `1101` = `0110` (sisa `110`) |
| 6 | Turunkan bit ke-9 (1) → `1101`, hasil bagi 1: `1101` XOR `1101` = `0000` |
| **Hasil** | Hasil bagi = `100011`, **sisa = 000** |

Verifikasi: (x⁵ + x + 1)(x³ + x² + 1) = x⁸ + x⁷ + x⁵ + x⁴ + x² + x + 1 → `110110111` ✔.

**Kesimpulan: sisa = 0, data diterima VALID (tidak terdeteksi error).**

**b. Bit informasi aslinya**

Hapus 3 bit CRC di bagian paling belakang:

```
Data diterima : 110110 | 111
                 info     CRC
Bit informasi : 110110
```

**Bit informasi asli = `110110`**

Verifikasi sisi pengirim: `110110` + `000` = `110110000` dibagi `1101` → sisa `111`, sama dengan 3 bit CRC yang diterima ✔.

---

## Daftar Jawaban yang Perlu Dicek Ulang (⚠️)

1. **Pilihan ganda 2019 no. 13:** D dan E sama-sama bukan tipe multiplexing. Pilihan yang paling mungkin adalah E.
2. **Menjodohkan no. 5 (2018 dan 2019):** "half-duplex" tidak ada di pilihan. CSMA/CD adalah tebakan terbaik.
3. **Menjodohkan no. 1–4, 6–8:** tidak ada kunci di file, tapi ini konsep standar sehingga cukup yakin.
4. **Essay 2019 no. 3:** soal bisa dibaca "periksa data diterima" (jawaban di atas) atau "hitung CRC untuk data yang akan dikirim" (sesuai coretan biru). Dua-duanya sudah dibahas.
5. **Essay 2018 no. 4:** memakai word 8 bit. Kalau di kuliah memakai word 16 bit, pakai angka alternatif yang ada di catatan.
6. **Gambar line coding:** konvensi polaritas (1 = +V atau −V, pulsa AMI pertama + atau −) harus disesuaikan dengan yang diajarkan di kelas.
