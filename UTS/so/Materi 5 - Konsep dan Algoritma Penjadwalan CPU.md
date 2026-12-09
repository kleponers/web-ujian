# Materi 5: Konsep dan Algoritma Penjadwalan CPU

---

## 1. Pendahuluan dan Konsep Dasar Penjadwalan CPU

Dalam sistem operasi modern, manajemen sumber daya pemrosesan merupakan fondasi krusial untuk memastikan seluruh komponen komputasi bekerja secara efisien. Penjadwalan CPU (*CPU scheduling*) bertindak sebagai mekanisme inti yang mengatur urutan dan alokasi waktu eksekusi proses-proses di dalam sistem multiprogramming.

### 1.1 Tujuan Multiprogramming dan Siklus Burst CPU–I/O

Tujuan utama dari penerapan multiprogramming adalah untuk memperoleh **utilisasi CPU maksimum (*Maximum CPU Utilization*)**. Dengan menjaga agar CPU selalu memiliki proses aktif untuk dieksekusi, efisiensi pemrosesan sistem dapat ditingkatkan secara optimal.

Secara fundamental, eksekusi suatu proses terdiri atas siklus berulang antara eksekusi CPU (**CPU burst**) dan tenggat waktu tunggu masukan/keluaran (**I/O wait / burst**):

```text
          Siklus Eksekusi Proses:
          +-------------------+
---> ---> |     CPU burst     | (load, store, add, read from file)
          +-------------------+
                    |
                    v
          +-------------------+
          |     I/O burst     | (wait for I/O)
          +-------------------+
                    |
                    v
          +-------------------+
          |     CPU burst     | (store, increment, index, write to file)
          +-------------------+
                    |
                    v
          +-------------------+
          |     I/O burst     | (wait for I/O)
          +-------------------+
                    |
                    v
                   ...
```

Eksekusi proses senantiasa dimulai dengan CPU burst, diikuti oleh I/O burst, dan berulang terus-menerus hingga proses selesai.

### 1.2 Karakteristik Distribusi CPU Burst
Berdasarkan analisis histogram frekuensi durasi CPU burst:
1. **Dominasi Short Bursts (Burst Pendek):** Sistem mengalami frekuensi *short bursts* (durasi singkat) dalam jumlah yang sangat besar (*large number*). Sebagian besar proses interaktif hanya membutuhkan waktu CPU yang pendek.
2. **Keberadaan Longer Bursts (Burst Panjang) yang Sedikit:** Terdapat frekuensi *longer bursts* (durasi panjang) dalam jumlah yang jauh lebih sedikit (*small number*), biasanya berupa komputasi intensif (*CPU-bound*).

---

## 2. Arsitektur Penjadwal CPU, Preemption, dan Dispatcher

### 2.1 CPU Scheduler & 4 Kondisi Keputusan Penjadwalan

**CPU Scheduler** bertugas memilih proses dari antrean siap (**Ready Queue**) dan mengalokasikan satu inti CPU (*CPU core*) kepada proses terpilih tersebut. Keputusan penjadwalan CPU dapat terjadi dalam empat kondisi transisi status:
1. Ketika suatu proses beralih dari status berjalan ke status menunggu (*Running $\to$ Waiting state*, misal: meminta I/O).
2. Ketika suatu proses beralih dari status berjalan ke status siap (*Running $\to$ Ready state*, misal: jatah waktu habis atau terjadi interupsi).
3. Ketika suatu proses beralih dari status menunggu ke status siap (*Waiting $\to$ Ready state*, misal: I/O selesai).
4. Ketika suatu proses dihentikan atau diakhiri (*Terminates* / exit).

### 2.2 Klasifikasi Skema Penjadwalan: Nonpreemptive vs. Preemptive

| Dimensi Perbandingan | Penjadwalan Nonpreemptive (*Cooperative*) | Penjadwalan Preemptive |
|---|---|---|
| **Kondisi Pemicu** | Terjadi **hanya pada Kondisi 1 dan 4**. Setelah CPU dialokasikan, proses terus memegang CPU sampai melepaskannya secara sukarela. | Terjadi pada **Kondisi 2 dan 3** (di samping 1 dan 4). Sistem operasi berhak memotong eksekusi proses yang sedang berjalan. |
| **Hak Kontrol CPU** | Proses memegang kendali penuh atas CPU hingga selesai (*terminates*) atau meminta I/O (*waiting*). | Sistem operasi dapat mengambil alih alokasi CPU kapan saja demi memprioritaskan proses lain. |
| **Adopsi pada OS Modern** | Sangat jarang digunakan pada OS umum modern. | **Diadopsi secara universal** oleh OS modern (Windows, macOS, Linux, UNIX). |
| **Risiko Teknis** | Tidak fleksibel; proses yang mengalami *infinite loop* dapat memonopoli seluruh sistem. | Berisiko memicu **Race Condition** apabila proses yang dipotong (*preempted*) sedang memperbarui data bersama (*shared data*). |

> **Catatan Sinkronisasi:** Untuk mencegah inkonsistensi data akibat preemption pada data bersama, sistem operasi membutuhkan mekanisme koordinasi khusus seperti *mutex locks* atau *semaphores*.

### 2.3 Pengoperasian Dispatcher & Dispatch Latency

Jika CPU Scheduler mengambil keputusan logis memilih proses, maka **Dispatcher** adalah modul eksekutor yang memberikan kontrol fisik CPU kepada proses tersebut:
1. Melakukan pemindahan konteks (**Switching context**).
2. Beralih ke mode pengguna (**Switching to user mode**).
3. Melompat ke lokasi instruksi yang tepat pada program pengguna untuk melanjutkan kembali eksekusi (**Jumping to restart location**).

> **Dispatch Latency:** Total waktu yang dibutuhkan oleh dispatcher untuk menghentikan satu proses (simpan status ke $PCB_0$), memulihkan status proses baru dari $PCB_1$, dan memulai eksekusinya. Latensi ini adalah murni beban *overhead* sistem.

---

## 3. Kriteria Penjadwalan dan Sasaran Optimasi

Untuk mengukur efektivitas berbagai algoritma penjadwalan secara objektif, digunakan lima metrik kriteria kuantitatif:

| Kriteria Penjadwalan | Definisi Operasional | Target Optimasi |
|---|---|---|
| **CPU Utilization** | Persentase tingkat penggunaan CPU untuk menjaga agar CPU tetap sibuk bekerja semaksimal mungkin. | **Maksimalkan ($\uparrow$)** |
| **Throughput** | Jumlah proses yang berhasil menyelesaikan eksekusinya per satu satuan waktu. | **Maksimalkan ($\uparrow$)** |
| **Turnaround Time** | Total durasi waktu yang dibutuhkan mulai dari saat proses diserahkan (*submitted*) hingga selesai sempurna (*completed*). | **Minimalkan ($\downarrow$)** |
| **Waiting Time** | Total akumulasi waktu yang dihabiskan oleh suatu proses di dalam antrean siap (*ready queue*) selama menunggu alokasi CPU. | **Minimalkan ($\downarrow$)** |
| **Response Time** | Waktu yang dibutuhkan dari saat permintaan diserahkan hingga respon/tanggapan pertama mulai dihasilkan. | **Minimalkan ($\downarrow$)** |

---

## 4. Analisis Algoritma Penjadwalan CPU

### 4.1 First-Come, First-Served (FCFS)

Algoritma nonpreemptive paling sederhana di mana proses yang pertama kali meminta CPU akan mendapatkan alokasi CPU terlebih dahulu sesuai urutan kedatangannya (*FIFO*).

#### Studi Kasus Urutan Kedatangan (Durasi Burst dalam milidetik/ms):
Data proses: $P_1 = 24\text{ ms}$, $P_2 = 3\text{ ms}$, $P_3 = 3\text{ ms}$. Seluruh proses tiba pada waktu $t = 0\text{ ms}$.

* **Kasus 1 (Urutan Kedatangan: $P_1, P_2, P_3$):**
  ```text
  +-----------------------------------+-------+-------+
  |                P1                 |  P2   |  P3   |
  +-----------------------------------+-------+-------+
  0                                  24      27      30
  ```
  * Waktu Tunggu (*Waiting Time*): $P_1 = 0\text{ ms}$, $P_2 = 24\text{ ms}$, $P_3 = 27\text{ ms}$
  * **Average Waiting Time (AWT):**
    $$\text{AWT} = \frac{0 + 24 + 27}{3} = \mathbf{17\text{ ms}}$$

* **Kasus 2 (Urutan Kedatangan: $P_2, P_3, P_1$):**
  ```text
  +-------+-------+-----------------------------------+
  |  P2   |  P3   |                P1                 |
  +-------+-------+-----------------------------------+
  0       3       6                                  30
  ```
  * Waktu Tunggu (*Waiting Time*): $P_2 = 0\text{ ms}$, $P_3 = 3\text{ ms}$, $P_1 = 6\text{ ms}$
  * **Average Waiting Time (AWT):**
    $$\text{AWT} = \frac{0 + 3 + 6}{3} = \mathbf{3\text{ ms}}$$

#### Fenomena Convoy Effect pada FCFS:
**Convoy Effect** terjadi ketika proses-proses berdurasi pendek (*short processes / I/O-bound*) harus mengantre di belakang satu proses berdurasi panjang (*long process / CPU-bound*):
1. Proses CPU-bound memegang CPU dalam waktu lama. Proses I/O-bound selesai melakukan I/O dan kembali ke *ready queue* menunggu giliran CPU. Perangkat I/O menjadi menganggur (*idle*).
2. Ketika proses CPU-bound akhirnya melepaskan CPU untuk menunggu I/O, seluruh proses I/O-bound mengeksekusi burst pendeknya secara cepat dan segera kembali ke antrean I/O.
3. Akibatnya, CPU kini menjadi *idle* menunggu proses CPU-bound menyelesaikan I/O-nya.
4. Perputaran ini secara berulang menurunkan utilisasi CPU dan perangkat I/O secara drastis.

---

### 4.2 Shortest-Job-First (SJF) & Shortest-Remaining-Time-First (SRTF)

Algoritma SJF mengasosiasikan setiap proses dengan panjang CPU burst berikutnya. Proses dengan durasi CPU burst berikutnya paling pendek akan dieksekusi terlebih dahulu. Jika terdapat durasi yang sama, FCFS digunakan sebagai pemutus seri.
* **Optimalitas:** SJF terbukti secara teoritis bersifat optimal karena memberikan **rata-rata waktu tunggu minimal (*minimum average waiting time*)** untuk sekumpulan proses yang diberikan.
* **Varian Preemptive:** Dikenal sebagai **Shortest-Remaining-Time-First (SRTF)**. Jika proses baru tiba dengan sisa burst lebih pendek dari sisa waktu proses yang sedang berjalan, CPU langsung dialihkan ke proses baru tersebut.

#### Studi Kasus SJF (Nonpreemptive):
Data proses tiba pada $t = 0\text{ ms}$:
* $P_1 = 6\text{ ms}$
* $P_2 = 8\text{ ms}$
* $P_3 = 7\text{ ms}$
* $P_4 = 3\text{ ms}$

Urutan eksekusi SJF: $P_4 (3\text{ ms}) \to P_1 (6\text{ ms}) \to P_3 (7\text{ ms}) \to P_2 (8\text{ ms})$.

```text
+-------+---------------+-------------------+-----------------------+
|  P4   |      P1       |        P3         |          P2           |
+-------+---------------+-------------------+-----------------------+
0       3               9                  16                      24
```
* Waktu Tunggu (*Waiting Time*): $P_4 = 0\text{ ms}$, $P_1 = 3\text{ ms}$, $P_3 = 9\text{ ms}$, $P_2 = 16\text{ ms}$.
* **Average Waiting Time (AWT):**
  $$\text{AWT} = \frac{0 + 3 + 9 + 16}{4} = \mathbf{7\text{ ms}}$$

#### Teknik Prediksi Durasi CPU Burst: Exponential Averaging
Panjang CPU burst berikutnya tidak dapat diketahui secara pasti di awal, sehingga sistem operasi memprediksinya menggunakan rata-rata eksponensial historis:

$$\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n$$

* $t_n$: Durasi aktual CPU burst ke-$n$.
* $\tau_{n+1}$: Nilai prediksi CPU burst berikutnya (ke-$n+1$).
* $\tau_n$: Nilai prediksi CPU burst ke-$n$.
* $\alpha$: Konstanta pembobot ($0 \le \alpha \le 1$). Umumnya diatur pada nilai **$\alpha = \frac{1}{2}$**.

> **Interpretasi Bobot:** Nilai $\alpha = 1/2$ memberikan bobot seimbang (50% – 50%) antara riwayat burst aktual paling mutakhir ($t_n$) dengan akumulasi prediksi masa lalu ($\tau_n$), sehingga prediksi bersifat adaptif terhadap perubahan perilaku proses.

---

## 5. Penjadwalan Multiprocessor dan Processor Affinity

Pada arsitektur sistem dengan banyak core atau prosesor (*multiprocessor*), penjadwalan harus menangani koordinasi beban kerja paralel (*load balancing*) sekaligus mengelola efisiensi memori cache lokal.

### 5.1 Processor Affinity
Suatu thread memiliki **Processor Affinity** ketika akses memorinya telah tersimpan di dalam memori cache lokal dari prosesor tempat thread tersebut dieksekusi. Mempertahankan thread pada prosesor yang sama meminimalkan latensi akses memori utama (RAM).

### 5.2 Dilema Load Balancing vs. Cache Invalidation
Jika suatu thread dipindahkan dari satu prosesor ke prosesor lain demi meratakan beban kerja:
1. Terjadi **Cache Invalidation** (seluruh data thread di cache prosesor lama menjadi tidak berguna).
2. Terjadi **Cold Cache Fetches** pada prosesor baru (CPU baru harus mengambil ulang seluruh data dari memori utama).
3. Hal ini memicu lonjakan arus lalu lintas pada bus memori (*memory bus traffic*) dan meningkatkan latensi akses memori yang menurunkan *throughput* total sistem.

### 5.3 Pendekatan Processor Affinity:
* **Soft Affinity:** Sistem operasi berusaha sedapat mungkin mempertahankan thread pada prosesor yang sama, namun **tanpa jaminan pasti**. Thread tetap dapat dipindahkan jika terjadi ketimpangan beban kerja yang signifikan.
* **Hard Affinity:** Sistem operasi menyediakan panggilan sistem (*system call*, misalnya `sched_setaffinity()`) yang memungkinkan proses secara tegas mengunci dirinya pada himpunan prosesor tertentu (*set of processors*).

---

## 6. Penjadwalan Real-Time (Pertemuan 6: RM vs. EDF)

Dalam sistem *real-time*, kebenaran komputasi tidak hanya bergantung pada hasil logis, tetapi juga pada **waktu penyelesaian komputasi sebelum tenggat waktu (*deadline*)**.

### 6.1 Karakteristik Proses Periodik
Setiap proses periodik memiliki:
- **Periode ($p$):** Rentang waktu berulang kemunculan proses.
- **Waktu Eksekusi / Burst Time ($t$):** Durasi CPU burst yang dibutuhkan setiap instansi proses ($t \le p$).
- **Deadline ($d$):** Pada sistem standar ujian IPB, tenggat waktu penyelesaian instansi adalah **akhir periodenya** ($d = p$).
- **Utilisasi CPU ($U$):**
  $$U = \sum_{i=1}^{n} \frac{t_i}{p_i} = \frac{t_1}{p_1} + \frac{t_2}{p_2} + \dots + \frac{t_n}{p_n}$$

---

### 6.2 Rate-Monotonic Scheduling (RMS)
Algoritme penjadwalan prioritas statis (*static-priority*) yang bersifat preemptive:
- **Aturan Prioritas:** Periode lebih pendek ($p$ lebih kecil) $\to$ **Prioritas lebih tinggi**.
- **Batas Utilisasi Liu & Layland (*Utilization Bound*):**
  $$U \le n(2^{1/n} - 1)$$
  - Untuk $n = 2$ proses: $U_{\text{bound}} = 2(2^{1/2} - 1) = 2(1{,}4142 - 1) \approx \mathbf{0{,}828\text{ (82{,}8\%)}}$.
  - Untuk $n \to \infty$: $U_{\text{bound}} \to \ln(2) \approx \mathbf{0{,}693\text{ (69{,}3\%)}}$.
- **Karakteristik & Ketentuan Ujian IPB:**
  - Jika $U \le n(2^{1/n} - 1)$, dijamin pasti terjadwal tanpa *deadline miss*.
  - Jika $n(2^{1/n} - 1) < U \le 1{,}0$, penjadwalan **belum tentu berhasil** (sering terjadi *deadline miss* pada proses berprioritas rendah/periode panjang).
  - Pada ujian, proses yang melewati deadline **tetap dijalankan sampai selesai**.
  - Tabel RM diisi sampai **instansi pertama $P_2$ selesai**, lalu catat waktu saat $P_2$ melewati deadline dan waktu saat $P_2$ selesai.

---

### 6.3 Earliest-Deadline-First Scheduling (EDF)
Algoritme penjadwalan prioritas dinamis (*dynamic-priority*) yang bersifat preemptive:
- **Aturan Prioritas:** *Deadline* absolut terdekat dijalankan lebih dulu.
- **Batas Utilisasi:** Teoretis optimal hingga **$U \le 1{,}0$ (100%)** tanpa mengalami *deadline miss*.
- **Ketentuan Ujian IPB:**
  - Jika dua proses memiliki deadline yang sama persis (seri), **proses yang sedang berjalan dilanjutkan** (*not preempted*).
  - Jika CPU menganggur (*tidak ada proses yang siap*), tuliskan `___`.
  - Tabel EDF diisi sampai pola berulang, yaitu pada **KPK kedua periode** ($\text{KPK}(p_1, p_2)$ / *hyperperiod*).
