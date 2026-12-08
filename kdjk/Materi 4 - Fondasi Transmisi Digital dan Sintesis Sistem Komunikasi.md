# Materi 4: Fondasi Transmisi Digital dan Sintesis Sistem Komunikasi

## 1. Representasi Digital Informasi dan Pemrosesan Data

Transmisi digital merupakan fondasi utama dari arsitektur jaringan komunikasi modern yang memungkinkan penyedia layanan mendukung berbagai aplikasi terpadu secara efisien, mulai dari surat elektronik (*email*), komunikasi suara interaktif (*telepon*), hingga penyiaran konten visual berkualitas tinggi (*TV*). Berbeda dengan sistem analog tradisional yang rentan terhadap distorsi bertahap, representasi data digital menyatukan seluruh ragam informasi ke dalam format terstandar. Penyatuan format ini menyederhanakan mekanisme pemrosesan, penyimpanan, dan pengiriman data di sepanjang infrastruktur jaringan telekomunikasi global.

---

### Struktur Informasi Digital: Lapangan $n$-bit

* **Bit (*Binary Digit*):** Elemen terkecil bernilai diskrit 0 atau 1.
* **Lapangan (*Field*) $n$-bit:** Sekelompok $n$ bit yang mampu merepresentasikan sebanyak $2^n$ kemungkinan nilai unik ($0, 1, \dots, 2^n - 1$).
  - **Byte / Octet ($n = 8$):** Standar pengelompokan 8 bit ($2^8 = 256$ nilai).
  - **Computer Word ($n = 16, 32, \text{ atau } 64$):** Manipulasi data tingkat register CPU.
  - **Kandungan Informasi (*Information Content*):** Jumlah bit yang dibutuhkan berbanding lurus dengan kandungan informasi yang dibawanya.

---

### Perbandingan Fundamental: Informasi Blok vs. Informasi Aliran

| Dimensi | Informasi Blok (*Block Information*) | Informasi Aliran (*Stream Information*) |
| :--- | :--- | :--- |
| **Karakteristik** | Tercipta dan ditransmisikan sebagai satu kesatuan unit tunggal (*single block*). | Dihasilkan dan ditransmisikan secara berkesinambungan (*continuously*). |
| **Ukuran Utama** | Dinyatakan dalam total **Bit atau Byte per blok (Basis 2):**<br>• $1\text{ Kbyte} = 2^{10}\text{ bytes} = 1024\text{ bytes}$<br>• $1\text{ Mbyte} = 2^{20}\text{ bytes}$<br>• $1\text{ Gbyte} = 2^{30}\text{ bytes}$ | Dinyatakan dalam **Laju Bit per detik / Bit Rate (Basis 10):**<br>• $1\text{ kbps} = 10^3\text{ bps} = 1000\text{ bps}$<br>• $1\text{ Mbps} = 10^6\text{ bps}$<br>• $1\text{ Gbps} = 10^9\text{ bps}$ |
| **Contoh Aplikasi** | Pesan teks, berkas data, citra JPEG, berkas video MPEG. | Komunikasi suara *real-time* (telepon), siaran *streaming video*. |

---

### Pemodelan Waktu Transmisi dan 3 Strategi Rekayasa

Total waktu pengiriman pesan digital satu arah:

$$\text{Time} = t_{\text{prop}} + \frac{L}{R} = \frac{d}{c} + \frac{L}{R}\text{ detik}$$

Di mana:
* $L$ = Jumlah bit pesan.
* $R$ = Kecepatan transmisi sistem digital (*bps*).
* $t_{\text{prop}} = \frac{d}{c}$ = Waktu propagasi sinyal.
* $d$ = Jarak saluran (meter).
* $c$ = Kecepatan impuls sinyal di media ($\text{m/s}$).

#### 3 Strategi Optimasi Rekayasa:
1. **Penerapan Kompresi Data:** Mengurangi $L$ agar waktu pancar $\frac{L}{R}$ mengecil.
2. **Peningkatan Kecepatan Pemancar/Modem:** Memperbesar $R$ untuk throughput lebih tinggi.
3. **Penyediaan Server Terdekat (CDN):** Memperpendek jarak $d$ guna meminimalkan $t_{\text{prop}}$.

---

### Evaluasi Kompresi Data dan Format Citra RGB

$$\text{Compression Ratio} = \frac{\text{Jumlah Bit Berkas Asli}}{\text{Jumlah Bit Berkas Terkompresi}}$$

* **Lossless (Tanpa Hilang):** Data asli dipulihkan sempurna tanpa cacat (contoh: `.zip`, `compress`, `GIF`, faks CCITT Group 3).
* **Lossy (Ber-Sisi Hilang):** Data asli dipulihkan secara pendekatan/kompromi terhadap kualitas (contoh: `JPEG`, `MP3`, `MPEG`).

#### Pemodelan Citra Berwarna:
$$\text{Total Bits} = 3 \times H \times W \times B = 3HWB\text{ bit}$$

*Foto $8 \times 10\text{ inci}$ @ $400 \times 400\text{ piksel/inci}^2$ dengan $B = 8\text{ bit/piksel/warna}$ ($3\text{ byte/piksel}$):*
* $\text{Total Piksel} = 400 \times 400 \times 8 \times 10 = 12,8\text{ juta piksel}$ ($12,8\text{ MP}$).
* $\text{Ukuran Berkas Mentah} = 12,8\text{ MP} \times 3\text{ byte/piksel} = 38,4\text{ Megabytes}$.

---

### Parameter Digitalisasi Suara & Video

* **Teorema Sampling Nyquist:** $\text{Minimum Sampling Rate} = 2 \times W_s\text{ sampel/detik}$.
* **Suara Telepon Standar:** $W_s = 4\text{ kHz} \rightarrow 8000\text{ sampel/s} \times 8\text{ bit/sampel} = 64\text{ kbps}$ (seluler dikompresi ke $8 - 12\text{ kbps}$).
* **Audio CD:** $W_s = 22\text{ kHz} \rightarrow 44.000\text{ sampel/s} \times 16\text{ bit/sampel} = 704\text{ kbps/saluran}$ (MP3 terkompresi ke $\approx 50\text{ kbps/saluran}$).
* **Video Digital:** $\text{Bit Rate} = M \times (W \times H) \times F$.
  - QCIF ($176 \times 144$ @ 30 fps) $\rightarrow$ Mentah: $2 - 36\text{ Mbps}$, H.261: $64 - 1544\text{ kbps}$.
  - Broadcast TV ($720 \times 480$ @ 30 fps) $\rightarrow$ Mentah: $249\text{ Mbps}$, MPEG-2: $2 - 6\text{ Mbps}$.
  - HDTV ($1920 \times 1080$ @ 30 fps) $\rightarrow$ Mentah: $1,6\text{ Gbps}$, MPEG-2: $19 - 38\text{ Mbps}$.

---

## 2. Arsitektur Sistem Transmisi dan Penurunan Kualitas Sinyal

Sistem transmisi terdiri atas **Pemancar (*Transmitter*)**, **Saluran Komunikasi (*Channel*)**, dan **Penerima (*Receiver*)**.

### Gangguan Transmisi (*Transmission Impairments*)
* **Atenuasi (*Attenuation*):** Penurunan daya sinyal seiring jarak (dinyatakan dalam dB).
* **Distorsi (*Distortion*):** Perubahan bentuk gelombang akibat karakteristik dispersi media.
* **Kebisingan (*Noise*):**
  - *Thermal Noise:* Agitasi termal elektron konduktor.
  - *Impulse Noise:* Semburan derau mendadak dan tak terduga.
  - *Crosstalk:* Gandengan sinyal antar-kabel bersebelahan.
  - *Intermodulation Noise:* Pembentukan harmonik frekuensi liar akibat media non-linear.

---

### Analog Repeaters vs. Digital Regenerators

```
[Sinyal Asli] ---> [Medium Redam + Noise] ---> [Analog Repeater] ---> [Sinyal + NOISE LEBIH BESAR]
                                                    (Derau diakumulasikan secara bertingkat)

[Sinyal Asli] ---> [Medium Redam + Noise] ---> [Digital Regenerator] ---> [Sinyal BARU BERSIH 100%]
                                                    (Derau di bawah threshold x0 DIBUANG)
```

* **Analog Repeaters:** Memperkuat gelombang secara linier tanpa sanggup memisahkan derau dari sinyal $\rightarrow$ derau menumpuk $\rightarrow$ *distance-limited*.
* **Digital Regenerators:** Membandingkan sinyal terhadap ambang batas keputusan (*decision threshold* $x_0$). Derau di bawah ambang dibuang, lalu pulsa digital baru dibangkitkan kembali $\rightarrow$ *Bit Error Rate* direset di setiap hop.

---

## 3. Batas Fundamental Transmisi: Nyquist, Noise Gaussian, dan Kapasitas Shannon

### Laju Pulsa Nyquist & Signaling Multilevel ($M$-Level)

Pada saluran *ideal low-pass* dengan bandwidth $W_c\text{ Hz}$, batas laju pulsa bebas interferensi antarsimbol (*zero ISI*) adalah:

$$\text{Laju Pulsa Maksimum} = 2 W_c\text{ pulsa/detik (2 pulsa/Hz)}$$

Dengan sinyal multitingkat $M = 2^m$ level ($m = \log_2 M\text{ bit/pulsa}$):

$$\text{Bit Rate} = 2 m W_c = 2 W_c \log_2 M\text{ bps}$$

---

### Analisis Matematis Probabilitas Ekor Derau Gaussian (*Tail Probability*)

Kebisingan termal elektron memiliki Fungsi Kerapatan Probabilitas (*Probability Density Function / PDF*) Gaussian:

$$p(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{x^2}{2\sigma^2}}$$

Dengan varians $\sigma^2$ sebagai daya derau rata-rata (*average noise power*).

Ambang keputusan deteksi bit adalah $x_0 = \frac{\Delta}{2}$, di mana $\Delta$ adalah jarak antar-level amplitudo.  
Probabilitas terjadinya kesalahan bit (*error probability*) dihitung dari integrasi ekor kurva Gaussian:

$$\text{Pr}[X(t) > x_0] = \int_{x_0}^{\infty} \frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{x^2}{2\sigma^2}} dx$$

> **Kompromi Multilevel vs. Noise:**  
> Jika level $M$ dinaikkan pada daya pancar konstan, jarak antar-level $\Delta$ menyempit. Akibatnya nilai ambang $x_0$ mengecil, sehingga derau termal $\sigma$ sangat mudah melompati batas ambang dan melipatgandakan *Bit Error Rate* (BER).

---

### Teorema Kapasitas Kanal Shannon

$$C = W_c \log_2 (1 + \text{SNR})\text{ bps} \qquad\text{dengan}\quad \text{SNR (dB)} = 10 \log_{10}(\text{SNR})$$

* Jika laju data $R < C$: Komunikasi yang andal secara arbitrari (*arbitrarily reliable communications*) dengan BER mendekati nol dapat diwujudkan melalui pengkodean yang memadai.
* Jika laju data $R > C$: Transmisi bebas galat secara matematis **mustahil dicapai**.

**Contoh Kasus Saluran Telepon:**  
$W_c = 3400\text{ Hz}$, $\text{SNR} = 10.000$ ($40\text{ dB}$):

$$C = 3400 \times \log_2(10001) = 3400 \times \frac{\log_{10}(10001)}{\log_{10}(2)} \approx 3400 \times 13,2877 \approx 45.200\text{ bps}$$

---

## 4. Pengodean Saluran (*Line Coding*) dan Media Transmisi

### 7 Kriteria Pemilihan Skema Line Coding
1. **Daya Transmisi (*Transmitted Power*):** Efisiensi daya untuk mencapai target SNR.
2. **Ekstraksi Waktu Bit (*Bit Timing*):** Transisi pulsa yang memadai untuk pemulihan detak (*clock recovery*) penerima.
3. **Efisiensi Bandwidth:** Memaksimalkan laju bit tanpa transisi spektrum frekuensi berlebih.
4. **Eliminasi Komponen DC (*Low Frequency Content*):** Meniadakan arus searah (DC) guna mencegah penurunan tegangan (*signal droop*) pada saluran yang terpasang kopling AC/transformator.
5. **Deteksi Kesalahan (*Error Detection*):** Kemampuan bawaan mendeteksi pergeseran bit di lapisan fisik.
6. **Inversi Polaritas (*Polarity Immunity*):** Kekebalan sistem terhadap pembalikan kutub kabel instalasi.
7. **Kompleksitas & Biaya:** Kemudahan pembuatan sirkuit logika silikon berkecepatan tinggi yang ekonomis.

---

### Karakteristik Media Transmisi Khusus
* **WLAN (IEEE 802.11):** Menggunakan pita ISM bebas lisensi ($902-928\text{ MHz}$, $2,400-2,4835\text{ GHz}$, $5,725-5,850\text{ GHz}$), laju $11 - 54\text{ Mbps}$.
* **Sistem Point-to-Multipoint:** Antena direksional gelombang mikro untuk *backbone* internet perdesaan.
* **Satelit Geostasioner:** Orbit **36.000 km** di atas khatulistiwa, berfungsi sebagai stasiun relai frekuensi *uplink* dan *downlink*.

---

## 5. Sintesis Keseluruhan: 5 Poin Kunci Rekayasa Jaringan (*Key Takeaways*)

1. **Efisiensi Representasi dan Kompresi:** Kompresi data (*lossless* maupun *lossy*) mereduksi panjang pesan $L$, secara langsung mempercepat total waktu transmisi $\frac{L}{R}$ dan menghemat kapasitas saluran.
2. **Keunggulan Sifat Regeneratif Digital:** Regenerator digital memulihkan bit asli secara diskrit di setiap hop tanpa mengakumulasi derau, memungkinkan komunikasi bebas galat menempuh jarak yang sangat jauh.
3. **Kompromi Signaling Multilevel vs. Noise:** Menaikkan tingkat sinyal ($M = 2^m$) melipatgandakan laju bit ($2mW_c\text{ bps}$), namun mempersempit jarak level $\Delta$ sehingga sangat rentan terhadap derau termal Gaussian $p(x) = \frac{1}{\sqrt{2\pi}\sigma} e^{-x^2/2\sigma^2}$ dan menaikkan BER jika daya tidak ditingkatkan.
4. **Batas Kapasitas Mutlak Shannon:** $C = W_c \log_2(1 + \text{SNR})$ adalah batas atas teoritis absolut; transmisi bebas galat mustahil dicapai jika $R > C$.
5. **Eliminasi Komponen DC pada Line Coding:** Skema pengodean saluran wajib mengeliminasi komponen frekuensi rendah/DC guna mencegah *signal droop* pada saluran ber-transformator, sembari menyediakan transisi gelombang yang cukup untuk pemulihan jam (*clock recovery*).
