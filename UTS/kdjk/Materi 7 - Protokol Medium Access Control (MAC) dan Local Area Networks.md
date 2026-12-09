# Materi 7: Protokol Medium Access Control (MAC) dan Local Area Networks (LAN)

## 1. Fondasi Broadcast Networks dan Peran Medium Access Control (MAC)

Penggunaan media berbagi (*shared medium*) merupakan skema arsitektural yang paling ekonomis dalam pembangunan jaringan siaran (*broadcast networks*). Dengan memanfaatkan media bersama seperti udara atau kabel fisik, $M$ pengguna dapat saling berkomunikasi secara langsung tanpa memerlukan infrastruktur pensaklaran (*switching*) atau perutean (*routing*) yang kompleks di tingkat perantara.

Lapisan **Data Link Layer** memegang peranan krusial: mengelola transfer frame secara langsung antar-stasiun terhubung (*adjacent nodes*) dan mengoordinasikan hak akses terhadap saluran fisik tanpa mengandalkan router.

---

### Karakteristik Jaringan Siaran Berdasarkan Media

* **Radio / Nirkabel (Telefoni Seluler & Wireless LAN):** Transmisi terbuka melalui gelombang elektromagnetik udara; sangat fleksibel bagi mobilitas pengguna; rentan interferensi dan redaman lingkungan.
* **Tembaga & Optik (Ethernet LAN & Cable Modem):** Transmisi terpandu (*guided media*) via kabel koaksial, *twisted pair*, atau serat optik; isolasi tinggi dari derau luar; bandwidth masif; murah untuk batas lokal terisolasi.

> **Trade-Off Broadcast LAN:**  
> Sangat berkecepatan tinggi (*high-speed*) dan berbiaya murah (*low-cost*) karena tanpa router perantara. Namun, karena berbagi saluran tunggal, jumlah pengguna yang dapat didukung secara efektif menjadi **terbatas (*limited number of users*)**.

---

### Taksonomi Teknik Berbagi Media (*Media Sharing Techniques*)

```
                            Teknik Berbagi Media
                                     │
         ┌───────────────────────────┴───────────────────────────┐
         │                                                       │
Static Channelization                               Dynamic Medium Access Control
 (Partisi Tetap)                                                 │
                                         ┌───────────────────────┴───────────────────────┐
                                         │                                               │
                                     Scheduling                                    Random Access
                                (Giliran/Reservasi)                             (Koordinasi Longgar)
```

1. **Static Channelization (Partisi Tetap):** Saluran dibagi secara permanen untuk pengguna terdedikasi (contoh: frekuensi terpisah uplink/downlink pada satelit dan seluler).
2. **Dynamic Medium Access Control:** Hak akses dialokasikan dinamis sesuai kebutuhan lalu lintas:
   - **Scheduling (Terjadwal):** Transmisi terstruktur tanpa benturan. Meliputi skema **Polling** (komputer induk menginterogasi stasiun via jalur outbound/inbound), **Token Ring** (hak transmisi dipegang token), dan **Reservation** (pemesanan slot jadwal).
   - **Random Access (Akses Acak):** Koordinasi antar-stasiun longgar. Stasiun mentransmisikan data saat siap, menunggu konfirmasi, dan melakukan retransmisi jika terjadi benturan (*collision*). Contoh: **ALOHA** dan **Ethernet (CSMA/CD)**.

---

## 2. Delay-Bandwidth Product, Efisiensi, dan Kinerja Penundaan

### Parameter Normalized Delay-Bandwidth Product ($a$)

Parameter $a$ adalah indikator matematis utama yang menentukan batas atas efisiensi protokol MAC:

$$a = \frac{t_{\text{prop}}}{L/R} = \frac{R \cdot t_{\text{prop}}}{L} = \frac{R \cdot d}{v \cdot L}$$

Di mana:
* $t_{\text{prop}} = \frac{d}{v}$ = Waktu propagasi sinyal menyeberangi media (detik).
* $d$ = Jarak fisik / diameter sistem (meter).
* $v$ = Kecepatan rambat sinyal ($v \approx 2 \times 10^8\text{ m/s}$ pada tembaga/optik; $v \approx 3 \times 10^8\text{ m/s}$ di udara).
* $R$ = Laju transmisi bit saluran (bps).
* $L$ = Panjang frame (bits).
* $X = \frac{L}{R}$ = Waktu transmisi satu frame (detik).
* $R \cdot t_{\text{prop}}$ = Kapasitas saluran dalam satuan bit (*bit in-flight*).

---

### Pengaruh Nilai $a$ terhadap Efisiensi Protokol

| Kondisi Parameter $a$ | Makna Fisik | Dampak terhadap Efisiensi MAC |
| :---: | :--- | :--- |
| **$a \ll 1$** | Waktu transmisi frame ($L/R$) jauh lebih dominan dibanding waktu propagasi ($t_{\text{prop}}$). | Efisiensi protokol MAC **sangat tinggi mendekati 100%**. |
| **$a \ge 1$** | Saluran "panjang dan/atau lebar" (*long and/or fat pipes*); sinyal butuh waktu lama merambat. | Efisiensi protokol **merosot drastis** karena sebagian besar waktu terbuang hanya untuk propagasi sinyal. |

#### Formulasi Efisiensi Teoritis:
* **Model Dua-Stasiun:** $\text{Efficiency} = \frac{1}{1 + 2a}$
* **CSMA/CD (Ethernet):** $\text{Efficiency} = \frac{1}{1 + 6,44a}$
* **Token Ring:** $\text{Efficiency} = \frac{1}{1 + a'}$ *(dengan $a' = \text{latensi ring in bits} / L$)*

---

### Variasi Nilai $a$ Berdasarkan Jangkauan Geografis ($L = 1500\text{ bytes} = 12.000\text{ bits}$)

| Jarak ($d$) | 10 Mbps | 100 Mbps | 1 Gbps | Skala Jaringan |
| :---: | :---: | :---: | :---: | :--- |
| **1 m** | $3,33 \times 10^{-2}$ | $3,33 \times 10^{-1}$ | $3,33 \times 10^0$ | Desk Area Network |
| **100 m** | $3,33 \times 10^0$ | $3,33 \times 10^1$ | $3,33 \times 10^2$ | **LAN** |
| **10 km** | $3,33 \times 10^2$ | $3,33 \times 10^3$ | $3,33 \times 10^4$ | MAN |
| **1000 km** | $3,33 \times 10^4$ | $3,33 \times 10^5$ | $3,33 \times 10^6$ | **WAN** |

> ⚠️ **Mengapa CSMA/CD Tidak Digunakan di WAN?**  
> Pada WAN, nilai $a$ melonjak hingga $10^4 - 10^6$. Waktu propagasi bolak-balik ($2 t_{\text{prop}}$) menjadi jutaan kali lebih lama dibanding waktu pengiriman frame. Mekanisme deteksi benturan menjadi tidak berguna karena saluran sudah selesai mentransmisi sebelum tabrakan terdeteksi.

---

### Metrik Kinerja Penundaan (*Delay Performance*)

* **Frame Transfer Delay ($E[T]$):** Waktu sejak bit pertama tiba di MAC pengirim hingga bit terakhir diterima MAC tujuan.
* **Throughput ($R_{\text{eff}}$):** Laju data aktual yang berhasil dipindahkan.
* **Beban Sistem ($\rho$):** $\rho = \lambda \cdot X$, dengan $\lambda$ adalah laju kedatangan frame.
  - Saat beban rendah ($\rho \to 0$): $E[T]/X \approx 1$.
  - Saat beban mendekati kapasitas jenuh ($\rho \to \rho_{\text{max}}$): Penundaan transfer **melonjak eksponensial**.
  - Jika nilai $a$ membesar menjadi $a'$, titik jenuh bergeser ke kiri ($\rho'_{\text{max}} < \rho_{\text{max}}$).

---

## 3. Protokol Random Access (ALOHA, CSMA, CSMA/CD)

### Pure ALOHA vs. Slotted ALOHA

```
Pure ALOHA Vulnerable Period (Total = 2X):
t0 - X              t0              t0 + X
|───────────────────|───────────────────|

Slotted ALOHA Vulnerable Period (Total = X):
kX                  (k+1)X
|───────────────────|
```

* **Pure ALOHA:**
  - Stasiun mengirim frame seketika saat data ada. Jika tabrakan $\rightarrow$ tunggu timeout $\rightarrow$ random backoff ($B$).
  - **Vulnerable Period:** $2X$ detik.
  - Probabilitas Sukses: $P_{\text{success}} = e^{-2G}$.
  - Throughput: $S = G \cdot e^{-2G}$.
  - **Throughput Maksimum:** $S_{\text{max}} = \frac{1}{2e} \approx \mathbf{0,184\ (18,4\%)}$ pada $G = 0,5$.
* **Slotted ALOHA:**
  - Waktu dibagi menjadi slot diskrit $X$ detik; stasiun hanya boleh mengirim di awal slot.
  - **Vulnerable Period:** $X$ detik.
  - Probabilitas Sukses: $P_{\text{success}} = e^{-G}$.
  - Throughput: $S = G \cdot e^{-G}$.
  - **Throughput Maksimum:** $S_{\text{max}} = \frac{1}{e} \approx \mathbf{0,368\ (36,8\%)}$ pada $G = 1,0$ *(dua kali lipat Pure ALOHA!)*.

---

### Variasi Carrier Sensing Multiple Access (CSMA)

Mendengarkan saluran (*carrier sensing*) sebelum memancarkan frame menekan periode rentan menjadi sebesar waktu propagasi ($t_{\text{prop}}$).

1. **1-Persistent CSMA:** Jika saluran sibuk, terus dengarkan hingga idle, lalu seketika kirim dengan probabilitas $p=1$ (*paling agresif/greedy*). Penundaan rendah di beban ringan, namun tabrakan tinggi di beban berat.
2. **Non-Persistent CSMA:** Jika saluran sibuk, tidak ditunggui; stasiun langsung backoff acak lalu sensing ulang (*paling pasif*). Efisiensi tinggi di beban berat.
3. **p-Persistent CSMA:** Saat saluran idle, kirim dengan probabilitas $p$, atau tunda satu mini-slot dengan probabilitas $1-p$.
* *Jika $a > 1$:* Kinerja seluruh CSMA anjlok lebih buruk daripada ALOHA karena informasi status saluran sudah kedaluwarsa akibat latensi rambat.

---

### CSMA with Collision Detection (CSMA/CD) pada Ethernet

CSMA/CD mendengarkan saluran **selama proses transmisi berlangsung**. Jika benturan terdeteksi, transmisi segera dihentikan (*abort*), sinyal jam dipancarkan, dan waktu terbuang ditekan dari $X$ menjadi hanya durasi reaksi benturan ($2 t_{\text{prop}}$).

#### Kronologi Reaksi Benturan CSMA/CD:
* $t = 0$: Stasiun A mulai mentransmisikan frame.
* $t = t_{\text{prop}} - \delta$: Stasiun B mentransmisi (sebelum sinyal A sampai di B; $\delta > 0$ sangat kecil).
* $t = t_{\text{prop}}$: Stasiun B mendeteksi benturan dan langsung abort.
* $t = 2 t_{\text{prop}} - \delta$: Sinyal benturan dari B tiba di Stasiun A $\rightarrow$ A mendeteksi tabrakan.
* **Kesimpulan:** Diperlukan waktu maksimum **$2 t_{\text{prop}}$** untuk memastikan saluran berhasil dikuasai (*captured*).

---

#### Penurunan Matematika Resolusi Kontensi CSMA/CD:
Dengan $n$ stasiun sibuk dan peluang transmisi $p$ pada slot kontensi berukuran $2 t_{\text{prop}}$:

$$P_{\text{success}}(p) = n \cdot p \cdot (1-p)^{n-1}$$

Turunan pertama $\frac{d P_{\text{success}}}{d p} = 0 \implies p^* = \frac{1}{n}$.

$$\lim_{n \to \infty} P_{\text{success}}^{\text{max}} = \lim_{n \to \infty} \left(1 - \frac{1}{n}\right)^{n-1} = \frac{1}{e} \approx 0,368$$

Rata-rata slot kontensi yang dibutuhkan hingga berhasil: $\frac{1}{P_{\text{success}}^{\text{max}}} = e \approx 2,718\text{ slot}$.

$$\text{Rata-rata Durasi Periode Kontensi} = 2 e \cdot t_{\text{prop}} \approx 5,44 \cdot t_{\text{prop}}\text{ detik}$$

Throughput Maksimum CSMA/CD:

$$\rho_{\text{max}} = \frac{X}{X + t_{\text{prop}} + 2 e t_{\text{prop}}} = \frac{1}{1 + (2e + 1)a} = \mathbf{\frac{1}{1 + 6,44a}}$$

---

### Mengapa Ukuran Frame Minimum Ethernet Adalah 64 Byte? (⚠️ Jebakan Utama Ujian)

Pada Ethernet 10 Mbps klasik:
* Waktu bolak-balik terburuk (*round-trip propagation* + repeater): $2 t_{\text{prop}} = 51,2\ \mu\text{s}$.
* **Slot Time:** $51,2\ \mu\text{s} \times 10\text{ Mbps} = 512\text{ bit} = \mathbf{64\text{ byte}}$.
* **Alasan Fisik:** Waktu pemancaran frame ($X$) **wajib lebih besar atau sama dengan waktu propagasi bolak-balik ($2 t_{\text{prop}}$)**. Jika ukuran frame lebih kecil dari 64 byte, pengirim sudah selesai mentransmisikan seluruh frame sebelum sinyal benturan dari ujung jaringan ($2,5\text{ km}$) kembali ke pengirim. Akibatnya, pengirim mengira frame terkirim sukses padahal frame hancur di tengah jalan!
* **Truncated Binary Exponential Backoff:** Setelah benturan ke-$n$, interval backoff dipilih acak dari $\{0, 1, \dots, 2^k - 1\}$ dengan $k = \min(n, 10)$, maksimal 16 percobaan.

---

### Kurva Ringkasan Throughput Protokol Random Access

```
  Throughput Maksimum (ρmax)
  1.0 +───\─────────────────────────────────────────────────── CSMA/CD
      │    \
  0.8 │     \..───'''''───.._                         Non-Persistent CSMA
      │                      ''───.._
  0.6 │                              ''───.._         1-Persistent CSMA
      │                                      ''───.._
  0.4 │────────────────────────────────────────────── Slotted ALOHA (0.368)
      │
  0.2 │────────────────────────────────────────────── Pure ALOHA (0.184)
      │
  0.0 +────+──────────────────────────────────+─────────────> Parameter a
          0.01                               1.0
```

---

## 4. Mekanisme Scheduling: Reservasi, Polling, dan Token-Passing

Protokol Scheduling mengeliminasi benturan data secara mutlak untuk menjamin QoS dan keadilan akses.

### Sistem Reservasi (*Reservation Systems*)
Membagi waktu ke dalam interval reservasi (mini-slot) dan interval transmisi frame:
* **Centralized** (Pengontrol menerbitkan izin via FDD/TDD) vs. **Distributed** (algoritma terdesentralisasi).
* **Single-frame** vs. **Multiple-frame**.
* **TDMA Reservation** (bebas benturan) vs. **Random Access Reservation** (Slotted ALOHA pada mini-slot).

---

### Sistem Polling dan Token Ring

* **Polling System:** Komputer induk menginterogasi stasiun secara berurutan (*Poll*) lewat jalur outbound, stasiun merespons dengan data lewat jalur inbound.
* **Token Ring:** Frame kontrol kecil (*token*) berputar melintasi ring. Stasiun yang memegang token memiliki hak eksklusif memancarkan frame.
  - *Multi-token operation:* Token bebas dilepaskan segera setelah bit terakhir frame data terkirim.
  - *Single-token operation:* Token bebas baru dilepas setelah *busy token* diterima kembali oleh pengirim.
  - *Single-frame operation:* Token bebas baru dilepas setelah seluruh bit frame data diterima kembali pengirim (menambahkan *trailer* sebesar latensi ring).

---

## 5. Panduan Rekayasa dan Matriks Pemilihan Protokol MAC

| Protokol MAC | Efisiensi Beban Rendah | Efisiensi Beban Tinggi | Kompleksitas | Jenis Lalu Lintas yang Sesuai | Sensitivitas terhadap Parameter $a$ |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Pure ALOHA** | Rendah ($< 18,4\%$) | Sangat Rendah ($\to 0$) | Sangat Rendah | Data *bursty* pendek | Rendah (Maks 18,4%) |
| **Slotted ALOHA** | Sedang ($< 36,8\%$) | Sangat Rendah ($\to 0$) | Rendah | Data *bursty* pendek | Rendah (Maks 36,8%) |
| **CSMA/CD** | **Sangat Tinggi ($\approx 100\%$)** | Sedang | Sedang | Data *bursty* / Unduhan web | **Sangat Tinggi (Anjlok saat $a \to 1$)** |
| **Polling** | Rendah (Overhead sinyal) | **Sangat Tinggi** | Tinggi | Voice streams & data terstruktur | Rendah (Sangat stabil) |
| **Token Ring** | Rendah (Tunggu token) | **Sangat Tinggi** | Tinggi | Voice streams & data terstruktur | Sedang (Tergantung latensi ring $a'$) |
| **Reservation** | Sedang | **Sangat Tinggi** | Tinggi | Aliran kontinu & multi-layanan | Sedang / Tinggi |

---

### 3 Aturan Keputusan Rekayasa (*Decision Rules*)

1. **Gunakan Static Channelization (FDD/TDD):** Jika melayani pengguna terdedikasi dengan beban kontinu konstan (telefoni seluler & satelit).
2. **Gunakan Dynamic Random Access (CSMA/CD):** Untuk LAN kabel/nirkabel dengan beban data *bursty*, dengan **syarat mutlak nilai $a \ll 1$**.
3. **Gunakan Dynamic Scheduling (Polling, Token Ring, Reservasi):** Jika jaringan melayani trafik sensitif penundaan (*voice streams*), memerlukan keadilan mutlak (*fairness*), beban kerja terus-menerus tinggi, atau memiliki latensi propagasi besar di mana Random Access gagal.
