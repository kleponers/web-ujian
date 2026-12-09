# Materi 3: Fundamental Transmisi Digital dan Batasan Fisik Saluran

## 1. Fondasi Representasi Informasi Digital dan Pemodelan Waktu Transmisi

Transmisi digital merupakan tulang punggung arsitektur jaringan telekomunikasi modern yang dirancang untuk mengintegrasikan berbagai layanan komunikasi—seperti surat elektronik (*e-mail*), telepon, dan siaran televisi—ke dalam satu infrastruktur terpadu yang efisien. Strategi konversi seluruh bentuk informasi audio, visual, maupun teks ke dalam bentuk diskrit (biner) memungkinkan sistem jaringan mengolah, menyalurkan, dan memulihkan data dengan tingkat keandalan yang sangat tinggi.

---

### Hierarki Bit dan Representasi Informasi

Satuan paling dasar dari informasi digital adalah **bit** (bernilai 0 atau 1). Penggabungan $n$ bit menghasilkan sebanyak $2^n$ kemungkinan kombinasi diskrit yang berbeda:

$$\text{Jumlah Kemungkinan Kombinasi} = 2^n$$

* **Byte atau Octet ($n = 8$):** Mengatur 8 bit menjadi satu kesatuan diskrit $\rightarrow 2^8 = 256$ nilai kombinasi.
* **Word Komputer ($n = 16, 32, \text{ atau } 64$):** Digunakan dalam manipulasi data tingkat arsitektur CPU.
* **Field $n$-bit pada Header:** Pengalamatan dan kontrol protokol paket data.
* **Sampel Suara $n$-bit:** Representasi nilai amplitudo sinyal analog terkuantisasi.

---

### Perbandingan Informasi Blok (*Block*) vs. Aliran (*Stream*)

| Parameter | Informasi Blok (*Block Information*) | Informasi Aliran (*Stream Information*) |
| :--- | :--- | :--- |
| **Karakteristik** | Dibangkitkan dan ditransmisikan sebagai satu kesatuan utuh terpisah. | Dihasilkan dan ditransmisikan secara kontinu berkesinambungan secara *real-time*. |
| **Contoh Data** | Berkas teks, data biner, citra JPEG, berkas MPEG. | Sinyal suara telepon interaktif, *live video streaming*. |
| **Satuan Ukuran** | **Bytes absolut (Basis 2):**<br>• $1\text{ kbyte} = 2^{10}\text{ bytes} = 1024\text{ bytes}$<br>• $1\text{ Mbyte} = 2^{20}\text{ bytes}$<br>• $1\text{ Gbyte} = 2^{30}\text{ bytes}$ | **Bit Rate / Kecepatan Transfer (Basis 10):**<br>• $1\text{ kbps} = 10^3\text{ bps} = 1000\text{ bps}$<br>• $1\text{ Mbps} = 10^6\text{ bps}$<br>• $1\text{ Gbps} = 10^9\text{ bps}$ |

> ⚠️ **Jebakan Ujian Klasik:**  
> Penyimpanan memori blok menggunakan basis biner ($2^{10} = 1024$), sedangkan laju transmisi jaringan menggunakan basis desimal ($10^3 = 1000$).

---

### Analisis Kompresi Data

* **Kompresi Tanpa Rugi (*Lossless*):** Pemulihan data menghasilkan rekonstruksi yang identik tepat dengan data asli tanpa kehilangan bit sedikit pun.  
  *Contoh:* algoritma `.zip`, `compress`, citra `GIF`, serta faks CCITT Group 3.
* **Kompresi Berpengurangan Data (*Lossy*):** Rekonstruksi data berupa aproksimasi sinyal asli; terjadi *trade-off* antara pengurangan bit terhadap penurunan kualitas persepsi.  
  *Contoh:* citra `JPEG`, video `MPEG`, audio `MP3`.

$$\text{Rasio Kompresi} = \frac{\text{Jumlah Bit File Asli}}{\text{Jumlah Bit File Terkompresi}}$$

#### Pemodelan Matematis Citra Berwarna (RGB)
Citra berwarna dipisahkan menjadi 3 komponen warna: Merah (*Red*), Hijau (*Green*), dan Biru (*Blue* / RGB). Untuk citra berukuran tinggi $H$ dan lebar $W$ piksel, dengan alokasi $B$ bits/piksel per komponen:

$$\text{Total Bits} = 3 \times H \times W \times B = 3HWB\text{ bits}$$

**Contoh Hitungan:**  
Foto berwarna berukuran $8 \times 10\text{ inci}$ dengan resolusi $400 \times 400\text{ piksel/inci}^2$ dan kedalaman warna 8 bit/piksel per warna ($1\text{ byte/piksel}$):
1. $\text{Total Piksel} = (400 \times 400) \times (8 \times 10) = 160.000 \times 80 = 12,8\text{ juta piksel}$ ($12,8\text{ MP}$).
2. $\text{Total Byte} = 12,8\text{ MP} \times 3\text{ bytes/piksel} = 38,4\text{ Megabytes}$.

---

### Pemodelan Matematis Total Waktu Transmisi

Waktu total satu arah (*one-way latency*) untuk mengirimkan pesan digital:

$$\text{Total Waktu} = t_{\text{prop}} + t_{\text{trans}} = \frac{d}{c} + \frac{L}{R}\text{ detik}$$

Di mana:
* $L$ = Jumlah bit dalam pesan (bits).
* $R$ = Kecepatan transmisi sistem digital (*bandwidth rate* dalam bps).
* $\frac{L}{R}$ = Waktu pemancaran (*transmission delay*).
* $t_{\text{prop}} = \frac{d}{c}$ = Waktu propagasi sinyal melintasi media fisik.
* $d$ = Jarak fisik media transmisi (meter).
* $c$ = Kecepatan rambat sinyal di media ($\approx 2 \times 10^8\text{ m/s}$ pada tembaga/optik, atau $3 \times 10^8\text{ m/s}$ di udara).

#### 3 Tuas Rekayasa (*Engineering Levers*) Optimasi:
1. **Mereduksi $L$:** Kompresi data untuk memperkecil muatan bit.
2. **Meningkatkan $R$:** Menggunakan pemancar/modem dengan laju transmisi lebih tinggi.
3. **Mereduksi $d$:** Menempatkan server lebih dekat ke pengguna (*Content Delivery Network* / CDN).

---

## 2. Digitalisasi Sinyal Analog dan Streaming (Suara & Video)

### Prinsip Sampling Nyquist & Kuantisasi

1. **Pencacahan Waktu (*Sampling*):** Berdasarkan **Kriteria Nyquist**, untuk merekonstruksi sinyal analog dengan lebar pita $W_s\text{ Hz}$ tanpa distorsi, laju sampling minimum adalah:
   $$\text{Laju Sampling Minimum } (f_s) = 2 \times W_s\text{ sampel/detik}$$
2. **Kuantisasi Amplitudo:** Memetakan sampel kontinu ke tingkat amplitudo diskrit terdekat dengan selisih antar tingkat $\Delta$. Ketidaktepatan aproksimasi memicu galat kuantisasi (*quantization error/noise*).

$$\text{Bit Rate Total } (R_s) = (\text{Jumlah bit/sampel}) \times (\text{Jumlah sampel/detik})\text{ bps}$$

---

### Analisis Digitalisasi Suara & Audio

* **Suara Telepon (*Voice*):**  
  Lebar pita dibatasi $W_s = 4\text{ kHz}$.  
  Laju sampling minimum $= 2 \times 4000 = 8000\text{ sampel/detik}$.  
  Resolusi kuantisasi $= 8\text{ bit/sampel}$ ($2^8 = 256$ tingkat).
  $$R_s = 8\text{ bit/sampel} \times 8000\text{ sampel/detik} = 64\text{ kbps (Kanal PCM / DS0)}$$
  *(Pada seluler modern dikompresi menjadi $8 - 12\text{ kbps}$).*
* **Audio CD Kualitas Tinggi:**  
  Lebar pita $W_s = 22\text{ kHz}$, laju sampling $= 44.000\text{ sampel/detik}$.  
  Resolusi kuantisasi $= 16\text{ bit/sampel}$ ($2^{16} = 65.536$ tingkat).
  $$R_s = 16 \times 44.000 = 704\text{ kbps per saluran audio}$$
  *(Stereo 2 saluran $= 1,411\text{ Mbps}$. Dengan MP3 dikompresi menjadi $\approx 50\text{ kbps per kanal}$).*

---

### Formulasi Laju Data Video Digital

$$\text{Bit Rate Video} = M\text{ (bits/piksel)} \times (W \times H)\text{ piksel/bingkai} \times F\text{ bingkai/detik}$$

* **QCIF Videoconferencing (H.261):** $176 \times 144$ piksel @ 30 fps $\rightarrow$ Asli: $2 - 36\text{ Mbps}$, Terkompresi: $64 - 1544\text{ kbps}$.
* **Broadcast TV Standar (MPEG-2):** $720 \times 480$ piksel @ 30 fps $\rightarrow$ Asli: $249\text{ Mbps}$, Terkompresi: $2 - 6\text{ Mbps}$.
* **High-Definition TV / HDTV (MPEG-2):** $1920 \times 1080$ piksel @ 30 fps $\rightarrow$ Asli: $1,6\text{ Gbps}$, Terkompresi: $19 - 38\text{ Mbps}$.

---

## 3. Sistem Transmisi: Analog vs. Digital dan Analisis Gangguan Sinyal

### 3 Komponen Utama Sistem Transmisi
1. **Pemancar (*Transmitter*):** Mengonversi data ke sinyal fisik dan menginjeksikan energi ke medium.
2. **Saluran Komunikasi (*Communication Channel*):** Medium fisik (tembaga, koaksial, serat optik, radio).
3. **Penerima (*Receiver*):** Menangkap energi sinyal dan mengonversi kembali ke bentuk asli.

---

### Kategori Gangguan Transmisi (*Transmission Impairments*)

* **Redaman (*Attenuation*):** Penurunan daya sinyal seiring pertambahan jarak melintasi medium (dinyatakan dalam decibel / dB).
* **Distorsi (*Distortion*):** Perubahan bentuk gelombang karena komponen frekuensi berbeda merambat dengan kecepatan berbeda.
* **Derau (*Noise*):**
  * *Thermal Noise:* Agitasi termal acak dari elektron di dalam konduktor (tak terhindarkan).
  * *Impulse Noise:* Lonjakan mendadak dan acak (misal sambaran petir, lonjakan listrik).
  * *Crosstalk:* Gandengan induktif/sinyal dari kabel saluran tetangga yang berdekatan.
  * *Intermodulation Noise:* Pembentukan frekuensi baru akibat ketidaklinearan saluran.

---

### Perbandingan Jarak Jauh: Analog Repeaters vs. Digital Regenerators

| Karakteristik | Pengulang Analog (*Analog Repeaters*) | Penggenerasi Ulang Digital (*Digital Regenerators*) |
| :--- | :--- | :--- |
| **Metode Pemulihan** | Mengamplifikasi seluruh spektrum gelombang secara kontinu. | Menganalisis gelombang pada ambang keputusan (*decision threshold* $x_0$) secara diskrit. |
| **Penanganan Derau** | **Tidak bisa membedakan sinyal dan derau.** Derau dan distorsi ikut diamplifikasi. | Derau di bawah ambang $x_0$ **secara fisik dibuang (*discarded*)**. Pulsa biner bersih dibangkitkan ulang. |
| **Akumulasi Derau** | Derau terakumulasi linier di setiap hop $\rightarrow$ SNR memburuk drastis seiring jarak. | **Akumulasi derau terputus.** Bit Error Rate (BER) direset di setiap simpul regenerator. |
| **Skalabilitas Jarak** | Sangat terbatas oleh jarak (*distance-limited*). | Mampu menempuh jarak sangat jauh tanpa penurunan kualitas data. |
| **Analogi** | Menggandakan kaset pita berulang kali (*hiss* bertambah). | Menyalin berkas MP3/digital (salinan ke-1000 identik sempurna). |

---

## 4. Batasan Fundamental Transmisi: Teori Nyquist dan Teorema Shannon

Saluran fisik nyata dibatasi oleh dua batas fundamental: **lebar pita (*bandwidth*)** dan **derau termal (*noise*)**.

### Teori Nyquist (Saluran Tanpa Derau)

Jika pulsa dipancarkan melintasi saluran low-pass dengan lebar pita $W_c\text{ Hz}$, pembatasan spektrum menyebabkan pulsa melebar (*spreading*) dan memicu **Inter-Symbol Interference (ISI)** jika dipancarkan terlalu rapat.

Laju pemancaran pulsa maksimum Nyquist tanpa ISI:

$$\text{Laju Pulsa Maksimum} = 2 W_c\text{ pulsa/detik (baud)}$$

#### Pengkodean Multitingkat ($M$-Level):
Jika digunakan $M = 2^m$ tingkat amplitudo, di mana setiap pulsa membawa $m = \log_2 M\text{ bit}$:

$$\text{Bit Rate Maksimum Nyquist} = 2 W_c \log_2 M\text{ bps}$$

* *Contoh 4-Level ($M=4, m=2\text{ bit/pulsa}$):*  
  Level amplitudo $\{-1, -1/3, +1/3, +1\}$ memetakan pasangan bit $\{00, 01, 10, 11\}$.  
  Urutan biner `11 10 01` dipancarkan sebagai pulsa bernilai $+1, +1/3, -1/3$.

---

### Signal-to-Noise Ratio (SNR) dan Derau Gaussian

Amplitudo derau termal mengikuti kurva Gaussian dengan varians $\sigma^2$ (daya derau rata-rata).

$$\text{SNR} = \frac{P_{\text{signal}}}{\sigma^2} \qquad\Longleftrightarrow\qquad \text{SNR (dB)} = 10 \log_{10} (\text{SNR})$$

Jika level $M$ diperbanyak pada daya yang sama, jarak antar-tingkat amplitudo semakin sempit. Jika jarak antar-level mendekati amplitudo derau $\sigma$, penerima akan salah membaca simbol $\rightarrow$ memicu lonjakan galat bit (*Bit Error Rate* / BER).

---

### Teorema Kapasitas Saluran Shannon (Saluran Berderau Gaussian)

Claude Shannon merumuskan batas teoretis mutlak laju transmisi bebas galat melintasi saluran berderau:

$$C = W_c \log_2 (1 + \text{SNR})\text{ bps}$$

* **Kondisi Andal ($R < C$):** Transmisi dengan BER mendekati nol dapat diwujudkan dengan pengkodean yang tepat.
* **Kondisi Tidak Andal ($R > C$):** Transmisi bebas galat secara matematis mustahil dicapai.

#### Contoh Hitungan Kapasitas Shannon:
Saluran telepon standar dengan $W_c = 3400\text{ Hz}$ dan $\text{SNR} = 10.000$ ($40\text{ dB}$):

$$C = 3400 \times \log_2 (1 + 10000) = 3400 \times \frac{\log_{10}(10001)}{\log_{10}(2)} \approx 3400 \times 13,288 \approx 45.200\text{ bps}$$

---

### Benchmark Media Transmisi Modern

| Media Transmisi | Lebar Pita Saluran | Laju Bit Khas | Karakteristik Kunci |
| :--- | :---: | :---: | :--- |
| **Saluran Telepon Kawat** | $3 - 4\text{ kHz}$ | $33,6 - 56\text{ kbps}$ | Saluran analog terbatasi filter sentral telepon |
| **Twisted Pair Tembaga** | $1\text{ MHz}$ | $1 - 6\text{ Mbps}$ | Saluran tembaga lokal |
| **Ethernet UTP (Cat5/6)** | - | $10\text{ Mbps}, 100\text{ Mbps}, 1\text{ Gbps}$ | Jarak maksimum 100 meter |
| **Kabel Koaksial CATV** | $500\text{ MHz}$ | $30\text{ Mbps / saluran}$ | Kanal TV kabel terbagi (*shared*) |
| **ADSL Twisted Pair** | - | $64 - 640\text{ kbps (up)}, 1,5 - 6\text{ Mbps (down)}$ | Asimetris, frekuensi di atas pita suara |
| **Wi-Fi 2,4 GHz (802.11b)** | Spektrum ISM | $2 - 11\text{ Mbps}$ | Saluran nirkabel pita 2,4 GHz |
| **Wi-Fi 5 GHz (802.11a/g/n)** | $300\text{ MHz}$ | $54\text{ Mbps / saluran}$ | Saluran nirkabel interferensi rendah |
| **Serat Optik Tunggal** | TeraHertz | $2,5 - 10\text{ Gbps (hingga 40 Gbps)}$ | 1 panjang gelombang cahaya |
| **Serat Optik WDM** | TeraHertz | $> 1600\text{ Gbps } (1,6\text{ Tbps})$ | Ratusan panjang gelombang simultan |

---

## 5. Pengkodean Saluran (*Line Coding*), Nirkabel, dan Deteksi Kesalahan

### 7 Kriteria Pemilihan Kode Saluran (*Line Coding*)

Untuk memetakan bit biner ke dalam pulsa tegangan fisik, dipertimbangkan 7 kriteria:
1. **Daya Terpancar (*Transmitted Power*):** Efisiensi konsumsi daya untuk target SNR tertentu.
2. **Pemulihan Pewaktuan Bit (*Bit Timing Recovery*):** Ketersediaan transisi tegangan yang memadai untuk sinkronisasi *clock* di penerima.
3. **Efisiensi Lebar Pita (*Bandwidth Efficiency*):** Menekan spektrum frekuensi agar tidak membuang bandwidth saluran.
4. **Eliminasi Komponen DC (*DC Elimination*):** Menghilangkan arus searah (DC) pada saluran terkopling transformator/kapasitor guna mencegah penurunan tegangan (*voltage droop*).
5. **Kemampuan Deteksi Kesalahan:** Redundansi bawaan pada kode untuk deteksi dini galat di lapis fisik.
6. **Kekebalan Polaritas (*Polarity Concerns*):** Sistem tidak terpengaruh jika kabel terpasang terbalik secara fisik.
7. **Kompleksitas & Biaya Implementasi:** Kemudahan fabrikasi sirkuit terpadu (IC) berkecepatan tinggi.

---

### Media Transmisi Lanjutan & Jalur Nirkabel

* **Wireless LAN (IEEE 802.11):** Beroperasi pada pita ISM (*Industrial, Scientific, and Medical*) tanpa lisensi:
  - $902 - 928\text{ MHz}$
  - $2,400 - 2,4835\text{ GHz}$
  - $5,725 - 5,850\text{ GHz}$
* **Sistem Gelombang Mikro (*Microwave*) Point-to-Multipoint:** Menggunakan antena terarah untuk *backbone* internet area pedesaan.
* **Satelit Geostasioner:** Mengorbit pada ketinggian **36.000 km** di atas garis khatulistiwa. Memiliki frekuensi *uplink* (bumi $\rightarrow$ satelit) dan *downlink* (satelit $\rightarrow$ bumi).

---

### Dasar Kontrol Kesalahan: Persamaan Cek Paritas (*Parity Check*)

Menambahkan bit paritas redundan ke blok data biner.  
Contoh: Blok data 4-bit $\mathbf{d} = (d_1, d_2, d_3, d_4)$ diperluas menjadi kata kode (*codeword*) 7-bit $\mathbf{c} = (d_1, d_2, d_3, d_4, p_1, p_2, p_3)$ menggunakan penjumlahan modulo-2 ($\oplus$ / operasi XOR):

$$p_1 = d_1 \oplus d_2 \oplus d_3$$

$$p_2 = d_2 \oplus d_3 \oplus d_4$$

$$p_3 = d_1 \oplus d_2 \oplus d_4$$

* Di sisi penerima, sistem menghitung ulang sindrom paritas (*parity sum checks*).
* Jika terjadi pembalikan bit tunggal akibat derau, sindrom tidak bernilai nol, sehingga posisi galat dapat dideteksi dan dikoreksi secara pasti.
