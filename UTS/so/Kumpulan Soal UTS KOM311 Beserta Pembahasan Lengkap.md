# Jawaban & Pembahasan Lengkap Soal UTS Sistem Operasi (KOM 311 / KOM312 IPB)

Isi: Pembahasan tuntas UTS 2018, UTS 2019, dan UTS 2021 (Bagian A dan B), dilengkapi analisis koreksi kekeliruan umum pada lembar ujian mahasiswa, konvensi hitungan, dan ringkasan cepat untuk dihafal.

---

## Catatan Konvensi Hitungan Penjadwalan:
1. **Waiting Time** = waktu total proses berada di *ready queue* = `Completion Time − Arrival Time − Burst Time`.
2. Jika ada dua proses yang "seri" (sisa waktu eksekusi atau *deadline* sama), proses yang **sedang berjalan tidak di-preempt** (lanjut eksekusi terlebih dahulu). Hasil rata-rata pada soal-soal di bawah tidak berubah walau kondisi seri dipecahkan dengan cara lain.
3. Jika proses baru datang tepat saat proses lain di-*preempt* pada Round Robin (RR), proses baru masuk antrean lebih dulu. (Pada soal-soal di sini hal ini tidak sampai terjadi).

---

# BAGIAN 1. UTS KOM 311 – Ganjil 2018/2019

## A. Pilihan Ganda (Boleh Lebih dari Satu)

### A1. Yang TIDAK termasuk *file management*
> **Jawaban: b (Allocate dan free memori) dan d (Logically attach atau detach devices).**

**Pembahasan:**  
Aktivitas *file management* menurut buku Silberschatz:
- Membuat dan menghapus file
- Membuat dan menghapus direktori
- Primitif untuk memanipulasi file dan direktori
- *Mapping* file ke *secondary storage*
- *Backup* file ke media penyimpanan stabil
- *Opsi b (Allocate/free memori)* $\to$ **Memory Management**.
- *Opsi d (Attach/detach devices)* $\to$ **Device / I/O Management**.

---

### A2. Algoritme yang dapat menyebabkan *starvation*
> **Jawaban: b (SJF) dan d (Priority).**

**Pembahasan:**  
*Starvation* (indefinite blocking) terjadi ketika sebuah proses terus-menerus tidak mendapat alokasi CPU.
- **SJF:** Jika terus-menerus datang proses berdurasi pendek, proses dengan burst panjang tidak pernah kebagian giliran.
- **Priority:** Proses berprioritas rendah bisa menunggu selamanya jika selalu ada proses berprioritas lebih tinggi masuk antrean. Solusinya adalah teknik **aging** (prioritas dinaikkan bertahap seiring lamanya waktu menunggu).
- **FCFS dan Round Robin** bebas dari *starvation*: FCFS memproses adil sesuai urutan kedatangan, RR membagi giliran waktu secara merata.

---

### A3. Yang termasuk kategori *Priority Scheduling*
> **Jawaban Utama: b (Shortest Job First).**

**Pembahasan:**  
SJF secara teoritis adalah kasus khusus dari *Priority Scheduling*: prioritas dihitung sebagai kebalikan dari perkiraan durasi *CPU burst* (burst makin kecil $\to$ prioritas makin tinggi). Pilihan d (*Multilevel-Queue*) juga memakai prioritas antar-antrean (antrean *foreground* lebih tinggi dari *background*), sehingga sebagian dosen menerima pilihan ini. Jika soal hanya meminta satu pilihan, pilih **b**.

---

## B. Uraian

### B1. Layanan Sistem Operasi (15 Poin)

**a) Sisi Pengguna (*user view*), yaitu layanan yang membantu pengguna/program:**
1. **User Interface (UI):** CLI (command line), GUI, atau *batch*.
2. **Program Execution:** Memuat program ke memori, mengeksekusi instruksi, dan mengakhiri eksekusi (normal maupun error).
3. **I/O Operations:** Mengelola akses I/O secara aman tanpa mengizinkan akses langsung mentah (*raw access*) oleh program.
4. **File-System Manipulation:** Membuat, menghapus, membaca, menulis, mencari file/direktori, serta mengatur izin akses.
5. **Communications:** Fasilitas pertukaran informasi antar-proses (satu komputer maupun jaringan) melalui *shared memory* atau *message passing*.
6. **Error Detection:** Mendeteksi dan menangani galat pada CPU, memori, perangkat I/O, maupun program pengguna.

**b) Sisi Sistem (*system view*), yaitu layanan agar sistem sendiri berjalan efisien:**
1. **Resource Allocation:** Membagi CPU, memori, media penyimpanan, dan perangkat I/O ke banyak proses/pengguna secara adil dan efisien.
2. **Accounting (Logging):** Mencatat siapa memakai sumber daya apa dan berapa banyak (untuk statistik maupun audit/penagihan).
3. **Protection and Security:** Mengontrol akses ke sumber daya sistem (*protection*) dan membentengi sistem dari pihak luar (*security*, seperti autentikasi pengguna).

---

### B2. *State Diagram*, *Queue Diagram*, dan Keterkaitannya (15 Poin)

**State Diagram Proses (5 State):**
```text
            admitted            scheduler dispatch
   new  ───────────────► ready ─────────────────────► running ──── exit ───► terminated
                          ▲  ▲                            │  │
                          │  └──── interrupt ─────────────┘  │
                          │      (time slice habis)          │
                          │                                  │ I/O atau
                          │  I/O atau event selesai          │ menunggu event
                          └──────────── waiting ◄────────────┘
```

| Transisi | Penyebab |
|---|---|
| new $\to$ ready | Proses selesai dibuat dan diterima (*admitted*) |
| ready $\to$ running | *Scheduler* memilih proses untuk dieksekusi di CPU (*dispatch*) |
| running $\to$ ready | *Interrupt*, misal jatah waktu (*time quantum*) habis atau ada proses berprioritas lebih tinggi |
| running $\to$ waiting | Proses meminta I/O atau menunggu suatu event/sinyal |
| waiting $\to$ ready | I/O selesai atau event yang ditunggu telah terjadi |
| running $\to$ terminated | Proses selesai menjalankan instruksi (*exit*) |

**Queue Diagram (Diagram Antrean):**
```text
                 ┌──────────────┐
  ──────────────►│ ready queue  │──────────► [ CPU ] ──────────────┐
         ▲       └──────────────┘               │  │  │            │
         │                                      │  │  │            │
         │ I/O selesai   ┌──────────────┐  I/O  │  │  │ time slice │
         ├───────────────│  I/O queue   │◄──────┘  │  └───────►────┘ (kembali ke ready queue)
         │               └──────────────┘          │
         │ child selesai ┌──────────────┐ fork     │
         ├───────────────│ wait child   │◄─────────┤
         │               └──────────────┘          │
         │ interrupt     ┌──────────────┐ tunggu   │
         └───────────────│ wait interrupt│◄────────┘
                         └──────────────┘
```

**Keterkaitan Keduanya:**  
Keduanya menggambarkan hal yang sama dari sudut pandang berbeda:
- *State diagram* menjelaskan **status logis** sebuah proses dan **kejadian** yang mengubahnya.
- *Queue diagram* menjelaskan **di mana proses itu berada secara fisik** (antrean mana di memori) di dalam sistem operasi.

| State | Posisi pada Queue Diagram |
|---|---|
| ready | Berada di dalam **ready queue** |
| running | Sedang berada di dalam **CPU core** |
| waiting | Berada di dalam **device queue / I/O queue / waiting queue** |

Setiap panah pada *state diagram* adalah **perpindahan proses antar-antrean** pada *queue diagram* (contoh: running $\to$ waiting = proses keluar dari CPU lalu masuk ke antrean I/O queue).

---

### B3. *System Call* yang Dipakai Shell untuk Membuat Proses Baru (15 Poin)

Empat *system call* utama pada UNIX/Linux: **`fork()`**, **`exec()`**, **`wait()`**, dan **`exit()`**.

```text
  SHELL (parent)
      │  user mengetik: ls
      │
      ├── fork() ──────────────► CHILD (salinan shell, PID baru)
      │                              │
      │                              ├── exec("ls")  → memori child diganti program ls
      │ wait()  (parent menunggu)    │                 (ls berjalan)
      │      ·                       │
      │      ·                       └── exit()  → child selesai, kirim status ke parent
      │      ◄───────────────────────────────────┘
      ▼
  shell menampilkan prompt lagi
```

| System Call | Fungsi Teknis |
|---|---|
| **`fork()`** | Membuat proses baru (*child*) sebagai **salinan identik** dari proses pemanggil (*parent*). Mengembalikan nilai 0 ke *child* dan mengembalikan PID *child* ke *parent*. |
| **`exec()`** | Dipanggil oleh proses *child* untuk **mengganti (*overwrite*)** seluruh isi memorinya dengan program baru yang akan dijalankan (misalnya `/bin/ls`). |
| **`wait()`** | Dipanggil oleh proses *parent* (shell) untuk **menunggu** proses *child* selesai. Jika perintah dijalankan di latar belakang (`&`), shell tidak memanggil wait. |
| **`exit()`** | Mengakhiri proses, mengembalikan status code ke proses *parent*, serta memicu OS untuk merebut kembali seluruh sumber daya proses. |

---

### B4. *Multiprocessing* (Chrome) vs. *Multithreading* (Firefox) (15 Poin)

**Persamaan:**  
Keduanya memungkinkan **banyak aktivitas berjalan bersamaan** (tab, rendering, pengaya), meningkatkan responsivitas antarmuka visual (UI), dapat memanfaatkan CPU multi-core, dan dijadwalkan oleh sistem operasi.

**Perbedaan Komparatif:**

| Aspek | Multiprocess (Google Chrome) | Multithread (Mozilla Firefox) |
|---|---|---|
| **Ruang Memori** | Tiap tab = proses mandiri dengan *address space* virtual terpisah | Seluruh thread berbagi *address space* yang sama (code, data, heap) |
| **Komunikasi** | Harus melalui mekanisme **IPC** formal (pipe, message passing, socket) | Langsung membaca/menulis variabel memori bersama |
| **Biaya Alih Konteks** | Lebih berat (*heavy-weight*), butuh alih tabel halaman memori | Sangat ringan (*light-weight*), hanya alih register CPU & stack |
| **Konsumsi Memori** | **Boros**, menduplikasi struktur dasar proses per tab | **Hemat**, hanya mengalokasikan stack per thread |
| **Isolasi Kerusakan** | **Kuat**: satu tab mengalami *crash* tidak mematikan browser utama | **Lemah**: satu thread mengalami *crash* bisa meruntuhkan seluruh browser |
| **Keamanan** | Lebih baik (ada fitur *sandbox* per proses) | Lebih rentan terhadap pembacaan memori ilegal |
| **Sinkronisasi** | Minim masalah *race condition* | Rawan *race condition*, wajib menggunakan *mutex/lock* |

**Kesimpulan:**  
Untuk peramban web modern, **multiprocess (Chrome) lebih unggul** karena konten halaman web berasal dari internet yang tidak terpercaya sehingga isolasi kesalahan (*fault tolerance*) dan keamanan adalah prioritas mutlak, meskipun harus dibayar dengan pemakaian memori RAM yang lebih boros.

---

### B5. Hitungan Penjadwalan: SRTF dan Round Robin (16 Poin)

| Proses | Arrival Time | Burst Time |
|---|---|---|
| P1 | 0 | 27 |
| P2 | 2 | 6 |
| P3 | 5 | 3 |
| P4 | 9 | 14 |
| P5 | 14 | 11 |

Total Burst Time = $27 + 6 + 3 + 14 + 11 = \mathbf{61}$. Eksekusi selesai di $t = 61$.

#### 1. SRTF (*Shortest Remaining Time First*, Preemptive)
- $t=0$: P1 jalan.
- $t=2$: P2 tiba (burst 6). Sisa P1 = 25. Karena $6 < 25$, P1 di-*preempt*, P2 jalan.
- $t=5$: P3 tiba (burst 3). Sisa P2 = 3. Kondisi seri (3 vs 3) $\to$ P2 lanjut jalan sampai selesai di $t=8$.
- $t=8$: Sisa: P3 (3), P1 (25). P3 jalan sampai $t=11$. (Di $t=9$ P4 tiba dengan burst 14; tidak memotong karena $14 >$ sisa P3).
- $t=11$: Sisa: P4 (14), P1 (25). P4 jalan. (Di $t=14$ P5 tiba dengan burst 11; sisa P4 = 11. Kondisi seri $\to$ P4 lanjut hingga tuntas di $t=25$).
- $t=25$: Sisa: P5 (11), P1 (25). P5 jalan hingga selesai di $t=36$.
- $t=36$: P1 melanjutkan sisa 25 hingga tuntas di $t=61$.

**Bagan Gantt SRTF:**
```text
| P1 | P2 | P3 | P4 | P5 | P1 |
0    2    8    11   25   36   61
```

| Proses | Completion | Waiting Time = Completion − Arrival − Burst |
|---|---|---|
| P1 | 61 | $61 - 0 - 27 = \mathbf{34}$ |
| P2 | 8 | $8 - 2 - 6 = \mathbf{0}$ |
| P3 | 11 | $11 - 5 - 3 = \mathbf{3}$ |
| P4 | 25 | $25 - 9 - 14 = \mathbf{2}$ |
| P5 | 36 | $36 - 14 - 11 = \mathbf{11}$ |

$$\text{Average Waiting Time (SRTF)} = \frac{34 + 0 + 3 + 2 + 11}{5} = \frac{50}{5} = \mathbf{10{,}0\text{ ms}}$$

---

#### 2. Round Robin (q = 6)
```text
| P1 | P2 | P3 | P1 | P4 | P5 | P1 | P4 | P5 | P1 | P4 | P1 |
0    6    12   15   21   27   33   39   45   50   56   58   61
```

| Proses | Completion | Waiting Time |
|---|---|---|
| P1 | 61 | $61 - 0 - 27 = \mathbf{34}$ |
| P2 | 12 | $12 - 2 - 6 = \mathbf{4}$ |
| P3 | 15 | $15 - 5 - 3 = \mathbf{7}$ |
| P4 | 58 | $58 - 9 - 14 = \mathbf{35}$ |
| P5 | 50 | $50 - 14 - 11 = \mathbf{25}$ |

$$\text{Average Waiting Time (RR q=6)} = \frac{34 + 4 + 7 + 35 + 25}{5} = \frac{105}{5} = \mathbf{21{,}0\text{ ms}}$$

---

#### 3. Round Robin (q = 10)
```text
| P1 | P2 | P3 | P4 | P1 | P5 | P4 | P1 | P5 |
0    10   16   19   29   39   49   53   60   61
```

| Proses | Completion | Waiting Time |
|---|---|---|
| P1 | 60 | $60 - 0 - 27 = \mathbf{33}$ |
| P2 | 16 | $16 - 2 - 6 = \mathbf{8}$ |
| P3 | 19 | $19 - 5 - 3 = \mathbf{11}$ |
| P4 | 53 | $53 - 9 - 14 = \mathbf{30}$ |
| P5 | 61 | $61 - 14 - 11 = \mathbf{36}$ |

$$\text{Average Waiting Time (RR q=10)} = \frac{33 + 8 + 11 + 30 + 36}{5} = \frac{118}{5} = \mathbf{23{,}6\text{ ms}}$$

**Perbandingan Rataan:** $\text{SRTF (10,0)} < \text{RR q=6 (21,0)} < \text{RR q=10 (23,6)}$.

---

### B6. Penjadwalan Real-Time: $p_1=50, t_1=25$; $p_2=75, t_2=30$ (15 Poin)

**Utilisasi CPU:**
$$U = \frac{t_1}{p_1} + \frac{t_2}{p_2} = \frac{25}{50} + \frac{30}{75} = 0{,}5 + 0{,}4 = \mathbf{0{,}9\text{ (90\%)}}$$

#### a) Rate-Monotonic (RM)
- Aturan RM: Periode lebih pendek $\to$ prioritas lebih tinggi $\implies \text{Prioritas } P_1 > P_2$ ($50 < 75$).
- Batas aman RM ($n=2$): $2(2^{1/2} - 1) \approx \mathbf{0{,}828\text{ (82{,}8\%)}}$.
- Karena $0{,}9 > 0{,}828$, kelayakan tidak dijamin dan harus dicek lewat Gantt chart.

**Bagan Gantt Rate-Monotonic:**
```text
| P1 (25) | P2 (25)  | P1 (25) | P2 (5)  | P2' (20) | P1 (25) | P2' (10) | idle |
0         25         50        75        80         100       125        135    150
                                ▲ P2 melewati deadline di t=75
```
- $0 \to 25$: $P_1$ selesai (deadline 50 ✔).
- $25 \to 50$: $P_2$ jalan 25 dari 30 (sisa 5).
- $t=50$: $P_1$ periode ke-2 datang, prioritas lebih tinggi $\to$ memotong $P_2$. $P_1$ jalan $50 \to 75$.
- **$t=75$:** Deadline pertama $P_2$ tercapai, namun $P_2$ baru menerima 25 dari 30 ms (sisa 5 ms). $P_2$ baru selesai di $t=80$.
- **Kesimpulan:** **Kedua proses TIDAK dapat dijadwalkan dengan RM** ($P_2$ mengalami *Deadline Miss*).

#### b) Earliest-Deadline-First (EDF)
- Aturan EDF: Prioritas dinamis berdasarkan **deadline absolut terdekat**.
- Karena $U = 0{,}9 \le 1{,}0$ (100%), secara teoritis EDF **pasti berhasil**.
- Hyperperiod = $\text{KPK}(50, 75) = 150$.

**Bagan Gantt EDF:**
```text
| P1 (25) | P2 (30)  | P1' (25) | P2' (30)  | P1'' (25) | idle |
0         25         55         80          110         135    150
```
- $0 \to 25$: $P_1$ ($d=50$) vs $P_2$ ($d=75$) $\to P_1$ jalan.
- $25 \to 55$: $P_2$ ($d=75$) jalan. Pada $t=50$, $P_1$ periode 2 tiba ($d=100$), namun $d=75$ lebih dekat $\to P_2$ lanjut jalan sampai tuntas di 55 ✔.
- $55 \to 80$: $P_1'$ ($d=100$) jalan, selesai di 80 $\le 100$ ✔.
- $80 \to 110$: $P_2'$ ($d=150$) jalan, selesai di 110 $\le 150$ ✔. (Pada $t=100$, $P_1''$ datang dengan $d=150$, kondisi seri $\to P_2'$ lanjut).
- $110 \to 135$: $P_1''$ ($d=150$) jalan, selesai di 135 $\le 150$ ✔.
- $135 \to 150$: CPU *idle* selama 15 ms, lalu pola berulang.
- **Kesimpulan:** Dengan EDF **seluruh deadline terpenuhi sempurna**.

---

# BAGIAN 2. UTS Sistem Operasi (10 Oktober 2019)

## Isian Singkat

1. Sumber daya hardware utama: **CPU, Memori (RAM), dan Perangkat I/O**.
2. Sistem operasi mengabstraksi sumber daya menjadi:
   - CPU $\to$ **Proses (dan Thread)**
   - Memori $\to$ ***Address Space* (Ruang Alamat Virtual)**
   - Disk/Storage/I/O $\to$ ***File***
3. State suatu proses: **new, ready, running, waiting, terminated**.
4. Bagian yang di-*share* antar-thread: **code (text section), data section (variabel global), dan heap** (serta berkas terbuka).
5. Bagian yang *private* tiap thread: **registers (termasuk program counter) dan stack**.
6. Dua model komunikasi antar-proses (IPC): ***shared memory* dan *message passing***.
7. Contoh penjadwalan *preemptive*: **Round Robin (RR)** dan **Shortest Remaining Time First (SRTF)** *(atau Preemptive Priority)*.

---

## Uraian

### U1. Diagram 4 Komponen Sistem Komputer & Dua Fungsi Utama OS (15 Poin)
```text
   ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
   │ user 1 │ │ user 2 │ │ user 3 │ │ user n │          ← 1. USERS
   └───┬────┘ └───┬────┘ └───┬────┘ └───┬────┘
       │          │          │          │
   ┌───▼──────────▼──────────▼──────────▼───┐
   │  compiler  │ web browser │  database   │ game │     ← 2. APPLICATION PROGRAMS
   └───────────────────┬─────────────────────┘
                       │
   ┌───────────────────▼─────────────────────┐
   │            OPERATING SYSTEM             │            ← 3. OPERATING SYSTEM
   └───────────────────┬─────────────────────┘
                       │
   ┌───────────────────▼─────────────────────┐
   │   COMPUTER HARDWARE                     │            ← 4. HARDWARE
   │   (CPU, memori, perangkat I/O)          │
   └─────────────────────────────────────────┘
```
**Dua Fungsi Utama OS:**
1. **Resource Allocator (Pengelola Sumber Daya):** Membagi sumber daya fisik (CPU, RAM, I/O, disk) kepada banyak proses dan pengguna secara adil dan efisien serta menyelesaikan konflik perebutan sumber daya.
2. **Control Program (Pengendali Program):** Mengontrol eksekusi program pengguna dan operasi perangkat I/O guna mencegah kesalahan (*prevent errors*) dan penyalahgunaan sistem (*protection*).

---

### U2. Pembuatan Proses Baru oleh Shell
Proses dilakukan via 4 system call: `fork()` untuk membuat proses anak salinan induk, `exec()` untuk menimpa memori anak dengan program biner yang diminta, `wait()` untuk menahan induk hingga anak selesai, dan `exit()` untuk mengakhiri anak.

---

### U3. Hitungan FCFS, SJF, RR (q=10) (15 Poin)
Data proses ($t_{\text{arrival}} = 0$): $P_1=10, P_2=29, P_3=3, P_4=7, P_5=12$. Total burst = 61.

#### FCFS:
```text
| P1 | P2 | P3 | P4 | P5 |
0    10   39   42   49   61
```
$WT(P_1)=0, WT(P_2)=10, WT(P_3)=39, WT(P_4)=42, WT(P_5)=49$.
$$\text{Average Waiting Time (FCFS)} = \frac{0 + 10 + 39 + 42 + 49}{5} = \frac{140}{5} = \mathbf{28{,}0\text{ ms}}$$

#### SJF Nonpreemptive ($P_3 \to P_4 \to P_1 \to P_5 \to P_2$):
```text
| P3 | P4 | P1 | P5 | P2 |
0    3    10   20   32   61
```
$WT(P_3)=0, WT(P_4)=3, WT(P_1)=10, WT(P_5)=20, WT(P_2)=32$.
$$\text{Average Waiting Time (SJF)} = \frac{0 + 3 + 10 + 20 + 32}{5} = \frac{65}{5} = \mathbf{13{,}0\text{ ms}}$$

#### Round Robin (q = 10):
```text
| P1 | P2 | P3 | P4 | P5 | P2 | P5 | P2 |
0    10   20   23   30   40   50   52   61
```
$WT(P_1)=0, WT(P_2)=32, WT(P_3)=20, WT(P_4)=23, WT(P_5)=40$.
$$\text{Average Waiting Time (RR q=10)} = \frac{0 + 32 + 20 + 23 + 40}{5} = \frac{115}{5} = \mathbf{23{,}0\text{ ms}}$$

---

### U4. Real-Time: $p_1=40, t_1=20$; $p_2=60, t_2=25$ (15 Poin)
Utilisasi: $U = \frac{20}{40} + \frac{25}{60} = 0{,}5 + 0{,}4167 = \mathbf{0{,}9167\text{ (91{,}7\%)}}$. Hyperperiod = $\text{KPK}(40, 60) = \mathbf{120}$.

#### Rate-Monotonic (Prioritas $P_1 > P_2$ karena $40 < 60$):
```text
| P1 (20) | P2 (20) | P1 (20) | P2 (5) | P2' (15) | P1 (20) | P2' (10) | idle |
0         20        40        60       65         80        100        110    120
                                ▲ P2 melewati deadline di t=60
```
**Kesimpulan:** Pada $t=60$, deadline periode pertama $P_2$ tercapai, namun $P_2$ baru menerima 20 ms dari total 25 ms. **RM gagal**.

#### Earliest-Deadline-First:
```text
| P1 (20) | P2 (25) | P1' (20) | P2' (25) | P1'' (20) | idle |
0         20        45         65         90          110    120
```
- $0 \to 20$: $P_1$ ($d=40$) jalan.
- $20 \to 45$: $P_2$ ($d=60$) jalan. Di $t=40$ $P_1'$ tiba ($d=80$), namun $d=60$ lebih dekat $\to P_2$ tuntas di 45 $\le 60$ ✔.
- $45 \to 65$: $P_1'$ ($d=80$) tuntas di 65 $\le 80$ ✔.
- $65 \to 90$: $P_2'$ ($d=120$) tuntas di 90 $\le 120$ ✔.
- $90 \to 110$: $P_1''$ ($d=120$) tuntas di 110 $\le 120$ ✔.
- $110 \to 120$: CPU *idle* selama 10 ms.
- **Kesimpulan:** Dengan EDF **seluruh deadline terpenuhi**.

---

# BAGIAN 3. UTS SO 2021

## Bagian A: Pilihan Ganda

| No | Jawaban | Penjelasan Singkat |
|---|---|---|
| 1 | **allocate dan free memori** | Termasuk manajemen memori, bukan manajemen berkas. |
| 2 | **Interrupt dan trap keduanya dibangkitkan oleh hardware** | Salah. Trap dibangkitkan oleh software (error atau syscall). |
| 3 | **system calls** | Jalur pemrograman langsung meminta layanan kernel. |
| 4 | **bootstrap program** | Program awal di firmware ROM yang memuat kernel ke RAM. |
| 5 | **Protection** | Fungsi mengontrol akses ke system resources. |
| 6 | **ready** | Antrean penampung proses yang siap jalan di CPU. |
| 7 | **text section** | Segmen memori penyimpanan kode instruksi program. |
| 8 | **variabel global** | Variabel global disimpan di data section/BSS, bukan stack. |
| 9 | **jumlah proses di dalam memory** | Definisi resmi *degree of multiprogramming*. |
| 10 | **proses pengirim terus mengirimkan pesan tanpa menunggu (lanjut jalan)** | Non-blocking send tidak memblokir pengirim. |
| 11 | **send message** dan **receive message** | Dua operasi primitif komunikasi pesan IPC. |
| 12 | **User-level thread lebih cepat dibuat dan lebih mudah dikelola dibanding kernel-level thread** | Karena berjalan di user space tanpa trap ke kernel. |
| 13 | **Pada SCS thread library menjadwalkan kernel thread yang akan ditangani oleh CPU** | Salah. Pada SCS, *kernel* yang menjadwalkan kernel thread ke CPU. |
| 14 | **register** dan **stack** | Dua komponen memori independen (private) tiap thread. |
| 15 | **beralih status ke waiting** dan **selesai** | Kondisi terjadinya keputusan penjadwalan nonpreemptive. |
| 16 | **Shortest job first** dan **Priority** | Algoritma yang dapat menyebabkan starvation. |
| 17 | **Shortest job first** | Memberikan rata-rata waktu tunggu paling minimal. |
| 18 | **Multiple-Level Queues Scheduling** | Di antara pilihan yang ada, MLQ tanpa feedback bisa nonpreemptive. |
| 19 | **Proses dengan periode yang lebih pendek memiliki prioritas yang lebih tinggi** | Prinsip dasar Rate-Monotonic. |
| 20 | **Sebuah task harus dilayani sesuai periode deadlinenya** | Syarat mutlak sistem operasi Real-Time. |

---

## Bagian B: Isian dan Uraian

### B1. Hitungan Waktu Tunggu FCFS, SJF, RR (q=8)
Data proses ($t_{\text{arrival}} = 0$): $P_1=5, P_2=11, P_3=7, P_4=4, P_5=9$. Total burst = 36.

#### FCFS:
```text
| P1 | P2 | P3 | P4 | P5 |
0    5    16   23   27   36
```
$WT: P_1=0, P_2=5, P_3=16, P_4=23, P_5=27$.  
$$\text{Average Waiting Time} = \frac{71}{5} = \mathbf{14{,}2\text{ ms}}$$

#### SJF Nonpreemptive ($P_4=4 \to P_1=5 \to P_3=7 \to P_5=9 \to P_2=11$):
```text
| P4 | P1 | P3 | P5 | P2 |
0    4    9    16   25   36
```
$WT: P_4=0, P_1=4, P_3=9, P_5=16, P_2=25$.  
$$\text{Average Waiting Time} = \frac{54}{5} = \mathbf{10{,}8\text{ ms}}$$

#### Round Robin (q = 8):
```text
| P1 | P2 | P3 | P4 | P5 | P2 | P5 |
0    5    13   20   24   32   35   36
```
- $P_1 (5)$ selesai di 5 $\to WT = 0$
- $P_2$ jalan 8 (sisa 3); $P_3 (7)$ selesai di 20 $\to WT = 20 - 7 = \mathbf{13}$
- $P_4 (4)$ selesai di 24 $\to WT = 24 - 4 = \mathbf{20}$
- $P_5$ jalan 8 (sisa 1); $P_2$ selesai di 35 $\to WT = 35 - 11 = \mathbf{24}$
- $P_5$ selesai di 36 $\to WT = 36 - 9 = \mathbf{27}$
$$\text{Average Waiting Time} = \frac{0 + 24 + 13 + 20 + 27}{5} = \frac{84}{5} = \mathbf{16{,}8\text{ ms}}$$

**Urutan Kinerja:** $\text{SJF (10,8)} < \text{FCFS (14,2)} < \text{RR (16,8)}$.

---

### B2. Pasangkan Istilah dan Definisi

| Definisi | Istilah yang Tepat | Catatan Pembeda |
|---|---|---|
| CPU berpindah antar-proses dengan cepat sehingga user dapat menjalankan semua proses secara interaktif. | **multitasking** | Perluasan multiprogramming dengan pergantian cepat (*time-sharing*). |
| Perpindahan pada CPU dari satu proses ke proses yang lain. | **context switch** | Menyimpan state PCB lama dan memuat PCB baru (murni *overhead*). |
| Program yang sedang berjalan. | **proses** | Entitas aktif di RAM. |
| Lebih dari satu proses dimuat ke RAM sehingga CPU selalu memiliki proses untuk dijalankan. | **multiprogramming** | Tujuannya memaksimalkan pemanfaatan CPU. |
| Antarmuka pemrograman ke layanan yang disediakan oleh SO. | **API** *(Application Programming Interface)* | *Bukan Shell!* Shell adalah command interpreter pengguna, bukan API. |

---

### B3. Real-Time: $p_1=50, t_1=30$; $p_2=75, t_2=25$
Utilisasi: $U = \frac{30}{50} + \frac{25}{75} = 0{,}6 + 0{,}3333 = \mathbf{0{,}933\text{ (93{,}3\%)}}$. Hyperperiod = $\text{KPK}(50,75) = \mathbf{150}$.

#### Rate Monotonic (Prioritas $P_1 > P_2$ karena $50 < 75$):

| t_awal | Proses | Keterangan |
|---|---|---|
| 0 | P1 | Selesai di 30 (deadline 50 ✔) |
| 30 | P2 | Jalan 20 dari 25, sisa 5 |
| 50 | P1 | P1 periode ke-2 datang dan memotong P2; selesai di 80 |
| 80 | P2 | Sisa 5, selesai di 85. **Lewat deadline (t=75)** |
| 85 | P2 (periode 2) | Jalan 15, dipotong di $t=100$ oleh P1 |
| 100 | P1 | Selesai di 130 |
| 130 | P2 (periode 2) | Sisa 10, selesai di 140 |
| 140 | idle | Sampai 150 lalu berulang |

```text
| P1 (30) | P2 (20) | P1 (30) | P2 (5) | P2' (15) | P1 (30) | P2' (10) | idle |
0         30        50        80       85         100       130        140    150
                              ▲ P2 selesai di 85, deadline-nya t=75 terlewat
```
**Kesimpulan:** **RM gagal**. $P_2$ melewati deadline karena $P_1$ berprioritas tinggi memotong eksekusi di $t=50$.

#### Earliest Deadline First (EDF):
Deadline $P_1$: 50, 100, 150. Deadline $P_2$: 75, 150.

| t_awal | Proses | Keterangan |
|---|---|---|
| 0 | P1 | $d=50$ vs $d=75 \implies P_1$ selesai di 30 ✔ |
| 30 | P2 | $d=75$. Di $t=50$, $P_1'$ datang ($d=100$), namun $d=75$ lebih dekat $\to P_2$ tuntas di 55 ✔ |
| 55 | P1 (periode 2) | $d=100 \implies$ selesai di 85 ✔ |
| 85 | P2 (periode 2) | $d=150$. Di $t=100$ $P_1''$ datang ($d=150$), seri $\to P_2'$ tuntas di 110 ✔ |
| 110 | P1 (periode 3) | $d=150 \implies$ selesai di 140 ✔ |
| 140 | idle | Sampai 150 lalu berulang |

```text
| P1 (30) | P2 (25) | P1' (30) | P2' (25) | P1'' (30) | idle |
0         30        55         85         110         140    150
```
**Utilisasi CPU:** **93,3%**. Dengan EDF seluruh deadline terpenuhi sempurna!

---

### B4. Diagram State Proses Lengkap
```text
          admitted                   scheduler dispatch
   new ─────────────► ready ◄──────────────────────────► running ─────────────► terminated
                       ▲        interrupt (time slice habis)   │      exit
                       │                                       │
                       │    I/O atau event selesai             │ minta I/O / tunggu event
                       └──────────── waiting ◄─────────────────┘
```
*Catatan:* Proses berstatus *Waiting* **tidak boleh langsung melompat ke Running**; ia wajib kembali ke antrean *Ready* untuk menunggu giliran penjadwalan.

---

### B5. Singkatan Algoritme Penjadwalan

| Deskripsi | Jawaban Singkatan |
|---|---|
| Proses yang melebihi jatah waktu kembali ke antrian ready | **RR** (*Round Robin*) |
| Proses dengan sisa CPU burst terkecil dilayani dahulu | **SRTF** (*Shortest Remaining Time First*) |
| Proses yang pertama datang dilayani dahulu | **FCFS** (*First Come First Served*) |
| Proses dengan deadline terdekat berprioritas tertinggi | **EDF** (*Earliest Deadline First*) |
| Proses dengan CPU burst terkecil dilayani dahulu | **SJF** (*Shortest Job First*) |

---

# RINGKASAN CEPAT UNTUK DIHAFAL

## Rumus Penjadwalan:
- $\text{Turnaround Time} = \text{Completion Time} - \text{Arrival Time}$
- $\text{Waiting Time} = \text{Turnaround Time} - \text{Burst Time} = \text{Completion Time} - \text{Arrival Time} - \text{Burst Time}$
- Jika semua kedatangan $t=0 \implies \text{Waiting Time} = \text{Completion Time} - \text{Burst Time}$.
- $\text{Average Waiting Time (AWT)} = \frac{\sum \text{Waiting Time}}{n}$.

## Cara Cepat Menyusun Gantt Chart:
- **FCFS:** Urut kedatangan murni, tidak pernah dipotong (*nonpreemptive*).
- **SJF:** Urut burst terkecil di antara yang sudah tiba di *ready queue*, tidak dipotong (*nonpreemptive*).
- **SRTF:** Versi preemptive dari SJF; evaluasi ulang sisa burst setiap ada proses baru tiba.
- **RR:** Antrean melingkar dengan kuantum $q$; proses yang belum selesai dimasukkan kembali ke bagian belakang antrean.
- **Priority:** Prioritas tertinggi dilayani dahulu; rawan *starvation*, diatasi dengan teknik *aging*.

## Real-Time Scheduling:
- $\text{Utilisasi CPU } U = \sum \frac{t_i}{p_i}$.
- **Rate-Monotonic (RM):** Prioritas statis, periode pendek = prioritas tinggi. Batas aman: $U \le n(2^{1/n} - 1)$ ($\approx 0{,}828$ untuk $n=2$).
- **Earliest-Deadline-First (EDF):** Prioritas dinamis, deadline absolut terdekat didahulukan. Berhasil selama $U \le 1{,}0$ (100%).
- **Hyperperiod:** Kelipatan persekutuan terkecil (KPK) dari seluruh periode; pola eksekusi berulang setiap hyperperiod.
- **Cara deteksi Deadline Miss pada RM:** Periksa apakah proses berprioritas rendah sudah menyelesaikan seluruh burst-nya saat waktu mencapai akhir periodenya (*deadline*).

## Konsep Kunci Sering Keluar:
- **Segmen Memori Proses:** text (kode biner), data (variabel global terinisialisasi), BSS (variabel global tak terinisialisasi), heap (alokasi memori dinamis run-time `malloc`/`new`), stack (variabel lokal, parameter fungsi, return address).
- **5 State Proses:** new, ready, running, waiting, terminated.
- **Thread:** Berbagi (code, data, heap, files); Privat (register, program counter, stack).
- **IPC:** Shared memory (cepat, tanpa kernel) vs Message passing (aman via kernel: `send()` dan `receive()`).
- **Interrupt vs Trap:** Interrupt dipicu hardware fisik; Trap/Exception dipicu software (kesalahan komputasi atau system call).
- **Pembuatan Proses oleh Shell:** `fork()` $\to$ `exec()` $\to$ `wait()` $\to$ `exit()`.
- **Penjadwalan Nonpreemptive:** Terjadi hanya saat *running $\to$ waiting* atau *running $\to$ terminated*.
- **Penyebab Starvation:** SJF, SRTF, dan Priority Scheduling.
- **Rataan Waiting Time Paling Minimal:** Shortest Job First (SJF/SRTF).
