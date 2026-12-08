# MASTER CHEATSHEET UTS SISTEM OPERASI (KOM1313 / KOM311 IPB)
**Ketentuan Ujian:** 1 Lembar A4 Tulis Tangan Tinta Basah (Halaman 1: Muka Depan / Halaman 2: Muka Belakang) • 33 Soal • 100 Menit • Desimal Wajib TITIK (`.`) • Hitungan ≈ 50% Poin

====================================================================================================
HALAMAN 1 (MUKA DEPAN) — MASTER TEORI, KONSEP, ARSITEKTUR & FORMULA (14 MATERI SUPER INTI)
====================================================================================================

---
## 1. ATURAN UJIAN, KONVENSI & RUMUS CPU
* **Aturan Ujian IPB:** 1 Lembar A4 Tulis Tangan Tinta Basah (Muka Depan & Belakang). Waktu 100 Menit, 33 Soal (13 PG, 16 Isian/Cloze, 4 Menjodohkan). Kalkulator konvensional boleh; smartphone/tab dilarang (Sanksi: Nilai MK = **E**).
* **Format Desimal:** Wajib gunakan **TITIK (`.`)**, bukan koma! Contoh: `2.29`, `14.60`, `0.828`.
* **Fungsi C Case-Sensitive:** `pthread_create`, `pthread_join`, `pthread_exit`, `fork`, `execvp`, `wait`, `signal`.
* **Konvensi Penjadwalan:** Jika tiba serentak $t=0$, urutan awal antrean $P_1, P_2, P_3 \dots$. Jika sisa burst/deadline seri, proses yang sedang jalan **tidak dipreempt** (lanjut).
* **Rumus Utama Evaluasi CPU:**
  * $\mathbf{\text{Turnaround Time (TAT)} = \text{CT} - \text{AT} = \text{WT} + \text{BT}}$
  * $\mathbf{\text{Waiting Time (WT)} = \text{TAT} - \text{BT} = \text{CT} - \text{AT} - \text{BT}}$
  * $\mathbf{\text{Response Time (RT)} = T_{\text{first start}} - \text{AT}}$
  * *Shortcut $\text{AT}=0$:* $\mathbf{TAT = CT}$ dan $\mathbf{WT = CT - BT}$. $\text{AWT} = \frac{\sum WT_i}{n}$.
  * **Little's Law:** $\mathbf{L = \lambda \times W} \iff \mathbf{W = \frac{L}{\lambda}}$ ($L$: panjang antrean, $\lambda$: arrival rate, $W$: waiting time).

---
## 2. PENGANTAR SISTEM OPERASI & PERAN GANDA (BAB 1)
* **4 Komponen Komputer:** 1) *Hardware* (CPU, RAM, I/O); 2) *Sistem Operasi*; 3) *Program Aplikasi*; 4) *Pengguna*.
* **2 Peran Utama SO:**
  1. **Resource Allocator:** Mengalokasikan CPU time, memori, disk, dan device I/O secara adil dan efisien ke pengguna/proses yang bersaing.
  2. **Control Program:** Mengawasi eksekusi program pengguna untuk mencegah error dan penyalahgunaan (*improper use*).
* **Definisi Kernel:** Satu program yang berjalan sepanjang waktu di komputer (*running at all times*). Program lain = *system program* atau *application program*.
* **Interrupt vs Trap vs DMA:**
  * *Interrupt:* Dipicu hardware eksternal secara **asinkron** via bus (mis. disk I/O, timer).
  * *Trap/Exception:* Dipicu software secara **sinkron** (div-by-zero, segfault, atau request `syscall`).
  * *DMA (Direct Memory Access):* Device controller transfer blok data langsung ke RAM tanpa campur tangan CPU; hanya membangkitkan **1 interupsi per blok data** (bukan per byte!).

---
## 3. DUAL-MODE, PROTEKSI HARDWARE & STORAGE (BAB 1)
* **Dual-Mode Operation (Mode Bit):**
  * `Mode 0` = **Kernel Mode** (Privileged/Supervisor/System Mode) $\to$ seluruh instruksi diizinkan.
  * `Mode 1` = **User Mode** $\to$ instruksi dibatasi demi proteksi sistem.
* **5 Privileged Instructions (Hanya Boleh di Kernel Mode):**
  1. Mematikan/menyalakan interupsi hardware (*disable/enable interrupts*);
  2. Mengakses port register I/O fisik secara langsung;
  3. Mengubah timer hardware CPU;
  4. Memodifikasi tabel pemetaan halaman MMU / Base-Limit Register;
  5. Mengubah Mode Bit CPU.
  *(Eksekusi di User Mode memicu Trap/Exception $\to$ OS stop paksa proses)*.
* **Proteksi Memori Hardware:** Memakai **Base Register** (alamat fisik awal) dan **Limit Register** (panjang rentang). Valid jika: $\mathbf{\text{Base} \le \text{Alamat} < \text{Base} + \text{Limit}}$.
* **Timer Hardware:** Interupsi berkala (*fixed interval*); mencegah program memonopoli CPU (*infinite loop*).
* **Hirarki Storage (Cepat/Volatile $\to$ Lambat/Non-Volatile):**
  * Register ($<1\text{ ns}$) $\to$ Cache L1/L2/L3 ($1-10\text{ ns}$) $\to$ RAM ($100\text{ ns}$) $\to$ NVM/SSD ($10-100\ \mu\text{s}$) $\to$ HDD ($5-10\text{ ms}$).
  * Volatile: Register, Cache, RAM. Non-volatile: SSD, HDD, Tape.
* **Multiprogramming vs Multitasking:**
  * *Multiprogramming:* Simpan banyak job di RAM agar CPU tidak idle saat job menunggu I/O. (Tujuan: **Max CPU Utilization**).
  * *Multitasking (Time-Sharing):* CPU switch cepat antar-job via time slice/quantum. (Tujuan: **Min Response Time / Interaktif**).

---
## 4. STRUKTUR OS, SYSTEM CALLS & KERNEL (BAB 2)
* **Layanan SO:** Sisi User (UI, Execution, I/O, FS, IPC, Error Detection); Sisi Efisiensi (Resource Allocation, Accounting, Security).
* **6 Kategori System Calls:**
  * *Process Control:* `fork`, `exec`, `wait`, `exit`.
  * *File Management:* `open`, `read`, `write`, `close`.
  * *Device Management:* `ioctl`, `read`.
  * *Information Maintenance:* `getpid`, `time`.
  * *Communications:* `pipe`, `shmget`, `socket`.
  * *Protection:* `chmod`, `chown`.
* **Alur Syscall & Transisi Mode Bit:** API `read` $\to$ trap hardware `syscall` $\to$ Mode Bit **1 $\to$ 0** $\to$ kernel cari di Syscall Table & eksekusi rutin $\to$ Mode Bit kembali **0 $\to$ 1** $\to$ return ke user.
* **3 Metode Kirim Parameter:** 1) Register CPU (cepat tapi terbatas), 2) Block/Table di RAM (alamat pointer via register - standar data banyak), 3) System Stack (push user, pop kernel).
* **4 Arsitektur Kernel SO:**
  * *Monolithic (Linux, DOS):* Semua servis di kernel space. Cepat tanpa IPC, tapi bug driver crash seluruh OS.
  * *Microkernel (Mach, QNX):* Hanya IPC dasar, memori, & thread di kernel. Servis lain di user space. Aman & modular, tapi lambat karena overhead IPC.
  * *Layered:* Berlapis 0 (HW) s.d. N (UI). Lapis $M$ hanya panggil $M-1$.
  * *LKM (Loadable Kernel Module):* Inti monolitik modular; driver dimuat/dilepas runtime (`insmod`/`rmmod`) tanpa reboot.
* **Mechanism vs Policy:** Mechanism = alat/cara kerja (timer kuantum); Policy = kebijakan keputusan (kuantum = 10 ms).

---
## 5. KONSEP PROSES, PCB & SCHEDULER (BAB 3)
* **Layout Memori Proses (Bawah ke Atas):**
  * `[0x00000000] TEXT`: Kode instruksi biner (Read-Only).
  * `DATA`: Variabel global & static terinisialisasi non-zero.
  * `BSS`: Variabel global & static tanpa inisialisasi (default 0).
  * `HEAP`: Memori dinamis (`malloc`/`new`), tumbuh ke ATAS ($\uparrow$).
  * `[0xFFFFFFFF] STACK`: Variabel lokal, parameter fungsi, return addr, tumbuh ke BAWAH ($\downarrow$).
* **Proses vs Program:** Program = entitas pasif di disk; Proses = entitas aktif di memori dengan PC, stack, registers.
* **PCB (Process Control Block):** State proses, PID, Program Counter, CPU Registers, Info Scheduling (prioritas), Memory Limits, List File Terbuka.
* **Context Switch:** Menyimpan state proses lama ke PCB-nya & load state proses baru dari PCB-nya. Merupakan **pure overhead**.
* **5 State & Transisi Proses:**
  * New $\to$ Ready $\to$ Running $\to$ Terminated.
  * Running $\xrightarrow{\text{interrupt}}$ Ready; Running $\xrightarrow{\text{wait I/O}}$ Waiting $\xrightarrow{\text{I/O selesai}}$ Ready.
* **3 Jenis Scheduler:**
  * *Long-Term (Job Scheduler):* Memilih job dari disk ke RAM (mengatur *degree of multiprogramming*).
  * *Short-Term (CPU Scheduler):* Memilih proses di ready queue ke CPU (tiap milidetik).
  * *Medium-Term Scheduler:* Menangani **swapping** proses antara RAM dan disk.

---
## 6. OPERASI FORK(), ZOMBIE & ORPHAN (BAB 3)
* **Return Value `fork()`:**
  * Di Proses Anak: return `0`.
  * Di Proses Induk: return `PID anak` ($>0$).
  * Gagal: return `-1`.
* **Rumus Proses `fork()`:** $n$ kali `fork()` beruntun $\to$ Total Proses = $\mathbf{2^n}$; Total Anak = $\mathbf{2^n - 1}$.
* **Copy-on-Write (COW):** Memori dishare awal; duplikasi fisik terjadi hanya saat ada penulisan data. Perubahan di anak **tidak mempengaruhi induk**!
* **`wait(NULL)`:** Induk blocking hingga anak terminasi; membaca status keluar dan membebaskan entri PCB anak dari tabel proses.
* **Zombie vs Orphan:**
  * **Zombie:** Anak sudah `exit`, induk BELUM panggil `wait()`. Entri PCB tertahan di tabel proses (menghabiskan slot PID).
  * **Orphan:** Induk mati lebih dulu sebelum anak selesai. Anak diadopsi oleh **PID 1** (`systemd`/`init`) yang rutin memanggil `wait()`.
* **Browser Tab:** Chrome (multiprocess: aman tapi boros RAM); Firefox klasik (multithread: hemat RAM tapi 1 tab crash meruntuhkan browser).

---
## 7. KOMUNIKASI ANTAR PROSES (IPC) & SINYAL UNIX (BAB 3)
* **2 Model IPC:**
  * *Shared Memory:* Area RAM dibagi bersama; sangat cepat tanpa syscall berulang; sinkronisasi manual oleh programmer.
  * *Message Passing:* Menggunakan syscall `send()` & `receive()`; dikelola kernel; cocok untuk jaringan/terdistribusi.
* **Pipes UNIX:**
  * *Ordinary Pipe (Anonymous):* Unidireksional, wajib relasi parent-child; `fd[0]` = READ, `fd[1]` = WRITE.
  * *Named Pipe (FIFO):* Bidireksional, antar proses independen tanpa relasi keluarga, eksis di filesystem.
* **Daftar Nomor Sinyal UNIX Penting:**
  * `SIGINT` (2): Interupsi keyboard terminal (Ctrl+C).
  * `SIGFPE` (8): Floating-point error (pembagian nol).
  * `SIGKILL` (9): **Terminasi paksa langsung, TIDAK BISA DITANGKAP/DIABAIKAN**.
  * `SIGSEGV` (11): Segmentation fault (akses memori ilegal).
  * `SIGALRM` (14): Timer alarm clock dari kernel habis.
  * `SIGTERM` (15): Permintaan terminasi sopan (bisa ditangkap/diabaikan).
  * `SIGCHLD` (17): Notifikasi ke induk bahwa status anak berubah/selesai.

---
## 8. THREAD, PTHREADS & HUKUM AMDAHL (BAB 4)
* **Private vs Shared Thread:**
  * *Private:* Thread ID (TID), Program Counter (PC), Register, Stack lokal.
  * *Shared:* Code (Text), Data, Heap, File Terbuka, Sinyal.
* **Model Multithreading:** Many-to-One (1 blocking call blokir semua); One-to-One (paralel sejati multi-core, overhead OS); Many-to-Many (fleksibel).
* **Template POSIX Pthreads C:**
  ```c
  #include <pthread.h>
  pthread_t tid; pthread_attr_t attr;
  pthread_attr_init(&attr);
  pthread_create(&tid, &attr, runner, (void*)param);
  pthread_join(tid, NULL); // tunggu thread selesai
  pthread_exit(0);
  ```
* **Hukum Amdahl & Speedup:**
  $$\text{Speedup} \le \frac{1}{S + \frac{1 - S}{N}} \quad \xrightarrow{N \to \infty} \quad \text{Speedup}_{\text{maks}} = \frac{1}{S}$$
  * $S=10\% (0.1) \implies N=2: 1.82\times, N=4: 3.08\times, N=8: 4.71\times, N=\infty: 10\times$.
  * $S=20\% (0.2) \implies N=2: 1.67\times, N=4: 2.50\times, N=8: 3.33\times, N=\infty: 5\times$.
  * $S=25\% (0.25) \implies N=2: 1.60\times, N=4: 2.29\times, N=8: 2.91\times, N=\infty: 4\times$.
  * $S=50\% (0.5) \implies N=2: 1.33\times, N=4: 1.60\times, N=8: 1.78\times, N=\infty: 2\times$.
* **Overhead Thread:** Multi-core paralel $\mathbf{\frac{T}{n} + o}$; Single-core serial $\mathbf{\frac{T}{n} + (n \times o)}$.

---
## 9. PENJADWALAN CPU KLASIK & PREDIKSI BURST (BAB 5)
* **Kriteria:** Max CPU Util & Throughput; Min Turnaround, Waiting, & Response Time.
* **Ringkasan Algoritma Penjadwalan:**
  * **FCFS:** Nonpreemptive, rentan *Convoy Effect* (proses pendek antre di belakang proses CPU-bound besar), AWT tinggi.
  * **SJF:** Nonpreemptive, terbukti matematis menghasilkan **AWT paling minimum**. Kendala: burst masa depan sulit diprediksi pasti.
  * **SRTF:** Preemptive SJF, preempt jika ada proses baru dengan sisa burst lebih kecil.
  * **Priority:** Preemptive/Nonpreemptive. Rentan *Starvation*. Solusi: **Aging** (prioritas naik bertahap seiring lamanya menunggu).
  * **Round Robin (RR):** Preemptive dengan kuantum waktu $q$. Jika $q$ terlalu besar $\to$ FCFS; jika $q$ terlalu kecil $\to$ overhead context switch membengkak. Aturan: ~80% burst harus $\le q$.
  * **MLQ / MLFQ:** MLQ antrean statis terpisah; MLFQ dinamis (bisa naik/turun queue berdasarkan riwayat burst).
* **Prediksi CPU Burst Eksponensial:** $\mathbf{\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n}$ ($\alpha = 0.5$ seimbang antara burst terkini $t_n$ dan histori $\tau_n$).

---
## 10. REAL-TIME SCHEDULING: RM VS EDF (BAB 5)
* **Parameter:** Periode $p$, Burst $t$, Deadline $d=p$. Default serentak $t=0$.
* **Utilisasi Total:** $\mathbf{U = \sum \frac{t_i}{p_i} \le 1.0}$ (Syarat mutlak kelayakan sistem).
* **Rate-Monotonic (RM - Statis):**
  * Periode $p$ lebih pendek $\implies$ prioritas lebih tinggi ($p_1 < p_2 \implies P_1 > P_2$).
  * Batas Teoretis: $\mathbf{U \le m(2^{1/m} - 1)}$ ($m=1 \to 100\%$, $m=2 \to \mathbf{82.84\%}$, $m \to \infty \to \mathbf{69.31\%}$).
  * *Aturan Ujian:* Tiap kelipatan $p_1$, $P_1$ datang mempreempt $P_2$. Jika $P_2$ miss deadline, **tetap jalankan sampai tuntas**; catat waktu miss & selesai!
* **Earliest-Deadline-First (EDF - Dinamis):**
  * Deadline absolut ($d$) terdekat diprioritaskan. Batas Teoretis: $\mathbf{U \le 1.0\ (100\%)}$.
  * *Aturan Ujian:* Jika $d$ seri, **lanjutkan proses berjalan**. Saat idle isi `___`. Buat tabel s.d. Hyperperiod = $\mathbf{\text{KPK}(p_1, p_2)}$.

---
## 11. SINKRONISASI & CRITICAL SECTION (BAB 6)
* **Race Condition:** Hasil akhir bergantung urutan acak akses data bersama. Solusi: Mutual Exclusion.
* **3 Syarat Mutlak Critical Section (CS):**
  1. **Mutual Exclusion:** Maksimal 1 proses di CS pada satu waktu.
  2. **Progress:** Jika CS kosong, proses yang ingin masuk bebas memilih tanpa tunda tak hingga.
  3. **Bounded Waiting:** Ada batas antrean agar tidak terjadi *starvation*.
* **Peterson's Solution (2 Proses):**
  ```c
  boolean flag[2]; int turn;
  flag[i] = true; turn = j;
  while (flag[j] && turn == j); // busy wait
  /* CRITICAL SECTION */
  flag[i] = false; // exit section
  ```
  *Bukti:* ME terjamin (mustahil `turn==0 && turn==1` serentak); Progress via `turn`; Bounded Waiting maks 1 giliran.
* **Hardware Atomik & Mutex:**
  * `test_and_set(&lock)`: Kembalikan nilai lama, set lock = true.
  * `compare_and_swap(&v, exp, new)`: Set $v = \text{new}$ jika $v == \text{exp}$.
  * **Spinlock:** Busy-wait hemat di multi-core jika durasi CS sangat pendek.

---
## 12. SEMAPHORE & MASALAH KLASIK (BAB 7)
* **Semaphore ($S$):** Integer atomik:
  * $\mathbf{wait(S)}$: $S--$; jika $S < 0 \to$ proses sleep (antre).
  * $\mathbf{signal(S)}$: $S++$; jika $S \le 0 \to$ bangunkan 1 proses.
  * *Arti Nilai:* $S \ge 0 \to$ sisa resource; $S < 0 \to$ ada $|S|$ proses terblokir antre.
* **Bounded-Buffer ($N$ slot):** `mutex=1, empty=N, full=0`.
  * *Produsen:* `wait(empty); wait(mutex); ... signal(mutex); signal(full);`
  * *Konsumen:* `wait(full); wait(mutex); ... signal(mutex); signal(empty);`
  * *Jebakan:* Tukar `wait(mutex)` sebelum `wait(empty)` $\to$ **DEADLOCK** saat buffer penuh!
* **Readers-Writers:** `rw_mutex=1, mutex=1, read_count=0`. Reader ke-1 lock `rw_mutex`, terakhir unlock. Writer eksklusif $\to$ rentan **Starvation** jika reader terus datang.
* **Dining Philosophers:** 5 filosof & 5 sumpit. Deadlock jika serentak ambil kiri. Solusi: maks 4 duduk, ambil 2 sumpit atomik, atau asimetris (ganjil ambil kiri dulu, genap kanan dulu).

---
## 13. DEADLOCK COFFMAN & GRAF RAG (BAB 8)
* **4 Kondisi Coffman & Pencegahannya (Prevention):**
  1. *Mutual Exclusion:* Buat resource shareable (mis. file read-only).
  2. *Hold and Wait:* Minta semua resource di awal / saat pegang 0.
  3. *No Preemption:* Lepas paksa resource jika request baru tertunda.
  4. *Circular Wait:* Penomoran linear strictly increasing $F(R)$.
* **Resource Allocation Graph (RAG):**
  * Simpul: Proses ($P_i$, lingkaran) & Resource ($R_j$, kotak instansi).
  * Tepi: Request ($P_i \to R_j$) & Assignment ($R_j \to P_i$).
  * **3 Hukum Evaluasi Siklus RAG:**
    1) **Tanpa siklus** $\implies$ **PASTI AMAN (NO DEADLOCK)**.
    2) **Ada siklus + Single Instance** $\implies$ **PASTI DEADLOCK**.
    3) **Ada siklus + Multi Instance** $\implies$ **MUNGKIN DEADLOCK** (uji reduksi graf).

---
## 14. BANKER, SAFE STATE & JEBAKAN (BAB 8)
* **Matriks Need:** $\mathbf{\text{Need}[i][j] = \text{Max}[i][j] - \text{Allocation}[i][j]}$.
* **Algoritma Safety:** Inisialisasi $\text{Work} = \text{Available}$; $\text{Finish}[i] = \text{false}$.
  1. Cari $P_i$: $\mathbf{\text{Finish}[i] == \text{false} \land \text{Need}_i \le \text{Work}}$.
  2. Jika ketemu: $\mathbf{\text{Work} += \text{Allocation}_i}$, set $\text{Finish}[i] = \text{true}$, catat ke $\langle P \dots \rangle$.
  3. Semua $\text{Finish} == \text{true} \implies$ **SAFE STATE**; Macet $\implies$ **UNSAFE STATE**.
* **Resource-Request ($P_i$ minta Req):** Cek $\text{Req} \le \text{Need}$ dan $\text{Req} \le \text{Available}$. Alokasi semu $\to$ uji Safety. Safe: **Setujui**; Unsafe: **Tolak & Rollback**.
* **Jebakan Penting Ujian:**
  * *Unsafe $\ne$ Deadlock:* Unsafe berpotensi deadlock jika proses minta resource maksimumnya serentak, tapi belum tentu langsung deadlock.
  * *Safe Sequence tidak unik:* Bisa $>1$ urutan jika $\ge 2$ proses sama-sama memenuhi syarat.
  * *Priority Inversion:* Prioritas tinggi terhambat prioritas rendah. Solusi: **Priority Inheritance Protocol**.

====================================================================================================
HALAMAN 2 (MUKA BELAKANG) — BANK 31 CONTOH SOAL HITUNGAN, TRACING KODE & PEMBAHASAN STEP-BY-STEP
====================================================================================================

---
### SOAL 1: FCFS VS SJF VS SRTF (WAKTU TIBA BERBEDA)
* **❓ Pertanyaan Soal:** Gambarkan Gantt Chart & hitung Average Waiting Time (AWT) untuk FCFS, SJF Non-Preemptive, dan SRTF!
**Data:** $P_1(A=0, B=8)$, $P_2(A=1, B=4)$, $P_3(A=2, B=9)$, $P_4(A=3, B=5)$.
* **A. FCFS:** $P_1[0-8] \to P_2[8-12] \to P_3[12-21] \to P_4[21-26]$. $\text{WT}: P_1=0; P_2=7; P_3=10; P_4=18 \implies \mathbf{\text{AWT} = 35/4 = 8.75\text{ ms}}$.
* **B. SJF Non-Preemptive:** $P_1[0-8] \to P_2[8-12] \to P_4[12-17] \to P_3[17-26]$. $\text{WT}: P_1=0; P_2=7; P_4=9; P_3=15 \implies \mathbf{\text{AWT} = 31/4 = 7.75\text{ ms}}$.
* **C. SRTF Preemptive:** $P_2[1-5] \to P_4[5-10] \to P_1[10-17] \to P_3[17-26]$. $\text{WT}: P_1=9; P_2=0; P_4=2; P_3=15 \implies \mathbf{\text{AWT} = 26/4 = 6.50\text{ ms}}$.

---
### SOAL 2: ROUND ROBIN ($q=4$) DENGAN TRACKING READY QUEUE
* **❓ Pertanyaan Soal:** Telusuri isi Ready Queue pada tiap pergantian kuantum waktu $q=4$, lalu hitung nilai AWT dan ATAT!
**Data:** $P_1(24), P_2(3), P_3(3)$ di $t=0$. Antrean: $P_1, P_2, P_3$.
* Timeline: $P_1[0,4] \to P_2[4,7] \to P_3[7,10] \to P_1[10,30]$.
* $\text{WT}: P_1=6, P_2=4, P_3=7 \implies \mathbf{\text{AWT} = 17/3 \approx 5.67\text{ ms}}$. $\mathbf{\text{ATAT} = 47/3 \approx 15.67\text{ ms}}$.

---
### SOAL 3: PREDIKSI BURST EKSPONENSIAL ($\tau$)
* **❓ Pertanyaan Soal:** Hitung estimasi burst $\tau_1, \tau_2, \tau_3$ jika $\tau_0=10\text{ ms}, \alpha=0.5$, serta hitung $\tau_1$ jika $\alpha=0.8$!
$\mathbf{\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n}$. $\tau_0 = 10, \alpha = 0.5$. $t_0=6, t_1=4, t_2=12$.
* $\tau_1 = 0.5(6) + 0.5(10) = \mathbf{8.0}$; $\tau_2 = 0.5(4) + 0.5(8.0) = \mathbf{6.0}$; $\tau_3 = 0.5(12) + 0.5(6.0) = \mathbf{9.0\text{ ms}}$.

---
### SOAL 4: HUKUM AMDAHL & OVERHEAD THREAD
* **❓ Pertanyaan Soal:** (a) Hitung speedup Amdahl porsi serial 25% pada 4 core & $\infty$ core. (b) Hitung waktu eksekusi paralel vs serial jika $W=120, n=4, o=5$!
* **Amdahl:** $S = 0.25, N = 4 \implies \text{Speedup} \le \frac{1}{0.25 + 0.75/4} = \frac{1}{0.4375} \approx \mathbf{2.29\times}$. Limit $N \to \infty: \mathbf{4.0\times}$.
* **Overhead ($W=120, n=4, o=5$):** Paralel $= \frac{120}{4} + 5 = \mathbf{35\text{ ms}}$; Serial $= \frac{120}{4} + (4 \times 5) = \mathbf{50\text{ ms}}$.

---
### SOAL 5: LITTLE'S FORMULA ($L = \lambda W$)
* **❓ Pertanyaan Soal:** Gunakan Hukum Little $L = \lambda \times W$ untuk menghitung waktu tunggu $W$ dan kapasitas antrean $L$!
* $\lambda = 7$ req/s, $L = 14$ req $\implies \mathbf{W = \frac{14}{7} = 2.0\text{ detik}}$.

---
### SOAL 6: PREEMPTIVE PRIORITY SCHEDULING
* **❓ Pertanyaan Soal:** Gambarkan alur saat $P_1$ dipreempt proses berprioritas lebih tinggi, lalu hitung nilai AWT!
$P_1(A=0, B=10, Prio=3)$, $P_2(A=2, B=4, Prio=1)$, $P_3(A=4, B=2, Prio=2)$. Angka kecil = prioritas tinggi.
* $t=2: P_2$ preempt $P_1 \to P_2[2-6] \to P_3[6-8] \to P_1[8-16]$. $\text{WT}: P_2=0, P_3=2, P_1=8 \implies \mathbf{\text{AWT} = 10/3 \approx 3.33\text{ ms}}$.

---
### SOAL 7: TRACING MLFQ (DEMOSI & AGING)
* **❓ Pertanyaan Soal:** Telusuri perpindahan level antrean proses CPU-bound (burst 30 ms) dan jelaskan cara mencegah starvation di $Q_2$!
Antrean: $Q_0(q=8) \to Q_1(q=16) \to Q_2(\text{FCFS})$. $P_1(B=30)$.
* $Q_0: 8\text{ ms} \implies$ demosi ke $Q_1$ (sisa 22). $Q_1: 16\text{ ms} \implies$ demosi ke $Q_2$ (sisa 6). $Q_2$: 6 ms selesai via FCFS.

---
### SOAL 8: RESPONSE TIME VS TAT VS WT
* **❓ Pertanyaan Soal:** Bandingkan Average Response Time (ART) antara Round Robin ($q=4$) dan FCFS untuk membuktikan keunggulan responsivitas!
$P_1(24), P_2(3), P_3(3)$ di $t=0$. RR ($q=4$) ART = $(0+4+7)/3 = \mathbf{3.67\text{ ms}}$ vs FCFS ART = $(0+24+27)/3 = \mathbf{17\text{ ms}}$.

---
### SOAL 9: TRACING TRANSISI 5 STATE PROSES
* **❓ Pertanyaan Soal:** Sebutkan urutan transisi status proses (5-State Model) mulai dari penciptaan oleh `fork()` hingga selesai!
1) `fork()` $\to$ **New**; 2) Admit $\to$ **Ready**; 3) Dispatch $\to$ **Running**; 4) `read()` I/O $\to$ **Waiting**; 5) I/O selesai $\to$ **Ready**; 6) `exit()` $\to$ **Terminated**.

---
### SOAL 10: PERILAKU BLOCKING & EOF ORDINARY PIPE
* **❓ Pertanyaan Soal:** Apa respon operasi `read(fd[0])` jika pipa kosong saat write-end masih terbuka vs saat write-end telah di-`close()`?
* Pipa kosong dibaca $\implies$ proses **Blocking (Waiting)**.
* Seluruh ujung tulis ditutup $\implies$ `read()` return **0 (EOF)** tanpa blocking.

---
### SOAL 11: PENJADWALAN RATE-MONOTONIC (RM) — KASUS RESMI UTS
* **❓ Pertanyaan Soal:** Hitung utilisasi $U$, tentukan prioritas RMS, serta cari waktu titik terjadinya *deadline miss* dan waktu selesai!
$P_1(p_1=50, t_1=25)$, $P_2(p_2=80, t_2=35)$. $U = 25/50 + 35/80 = \mathbf{0.9375 \approx 0.94} > 82.84\%$.
* Prioritas: $P_1 > P_2$. $[0,25]: P_1$ selesai; $[25,50]: P_2$ jalan 25 ms; $t=50: P_1$ preempt $P_2$; $[50,75]: P_1$ selesai; $[75,85]: P_2$ lanjut sisa 10 ms.
* **Hasil:** Waktu Deadline Miss $P_2$ = **t = 80**; Waktu Selesai $P_2$ = **t = 85** *(tetap dijalankan sampai selesai)*.

---
### SOAL 12: PENJADWALAN EARLIEST-DEADLINE-FIRST (EDF) — KASUS RESMI UTS
* **❓ Pertanyaan Soal:** Mengapa taskset $P_1(50,25), P_2(80,35)$ lolos dijadwalkan dengan EDF tanpa miss? Tunjukkan alur eksekusinya!
$P_1(50, 25), P_2(80, 35)$. $\text{KPK}(50,80) = \mathbf{400}$. $U = 93.75\% \le 100\%$ (Sukses 100%).
* $t=0: d_1(50) < d_2(80) \implies P_1[0,25]$. $P_2[25,50]$ (sisa 10).
* $t=50: P_1$ tiba ($d_1=100$). $d_2(80) < d_1(100) \implies \mathbf{P_2\text{ lanjut!}}$ $[50,60]: P_2$ selesai (Aman!). $[60,85]: P_1$ selesai.

---
### SOAL 13: TRACING KODE FORK() LENGKAP
* **❓ Pertanyaan Soal:** Hitung jumlah proses pada pemanggilan `fork()` berantai, operator logika (`&&`, `||`), serta isolasi memori COW!
* 3x `fork()` $\to 2^3 = \mathbf{8\text{ proses}}$, 7 anak.
* `fork() && fork();` $\to$ **3 proses**. `fork() || fork();` $\to$ **3 proses**.
* Variabel anak `val += 15` tidak merubah induk $\to$ cetak tetap **10** (Copy-on-Write).

---
### SOAL 14: ISIAN KODE PTHREADS POSIX
* **❓ Pertanyaan Soal:** Lengkapi urutan pemanggilan API POSIX Pthreads untuk membuat, menjalankan, dan menyinkronkan thread!
`pthread_t tid;` $\to$ `pthread_attr_init(&attr);` $\to$ `pthread_create(&tid, &attr, runner, (void*)param);` $\to$ `pthread_join(tid, NULL);` $\to$ `pthread_exit(0);`.

---
### SOAL 15: FORK() DALAM LOOP BERSARANG
* **❓ Pertanyaan Soal:** Berapa kali string dicetak jika `printf` ditaruh di luar loop vs di dalam loop `for(int i=0; i<3; i++) fork();`?
`for (int i=0; i<3; i++) fork();` $\implies$ $2^3 = \mathbf{8\text{ proses}}$. Cetak di luar loop = 8 baris; di dalam loop = $2+4+8 = \mathbf{14\text{ baris}}$.

---
### SOAL 16: EFISIENSI & DIMINISHING RETURNS AMDAHL ($S = 0.20$)
* **❓ Pertanyaan Soal:** Tunjukkan fenomena *diminishing returns* dan hitung penurunan efisiensi prosesor multicore saat core ditambah!
$N=1 \to 1.0\times (100\%)$; $N=2 \to 1.67\times (83.5\%)$; $N=4 \to 2.50\times (62.5\%)$; $N=8 \to 3.33\times (41.6\%)$; $N \to \infty \to \mathbf{5.0\times}$.

---
### SOAL 17: REAL-TIME RMS 3 PROSES PERIODIK
* **❓ Pertanyaan Soal:** Ujilah apakah taskset 3 proses berikut dijamin pasti dapat dijadwalkan dengan RMS tanpa *deadline miss*!
$P_1(20,5), P_2(50,10), P_3(100,20) \implies U = 5/20 + 10/50 + 20/100 = \mathbf{0.65\text{ (65\%)}}$.
Batas RMS $3(2^{1/3}-1) \approx \mathbf{0.7798\text{ (77.98\%)}}$. Karena $0.65 \le 0.7798 \implies$ **dijamin 100% sukses tanpa miss!**

---
### SOAL 18: RUMUS MINIMUM RESOURCE CEGAH DEADLOCK
* **❓ Pertanyaan Soal:** Berapa unit sumber daya minimum yang harus disediakan sistem agar 3 proses yang butuh 4 unit tidak deadlock?
$$\mathbf{R_{\min} = N \times (M - 1) + 1}$$
Kasus: 3 proses butuh 4 tape drives: $R_{\min} = 3 \times (4 - 1) + 1 = \mathbf{10\text{ unit}}$.

---
### SOAL 19: SOLUSI ASIMETRIS DINING PHILOSOPHERS
* **❓ Pertanyaan Soal:** Bagaimana strategi asimetris (filsuf ganjil vs genap) memecahkan kebuntuan *Circular Wait* pada Dining Philosophers?
Filosof ganjil ambil sumpit kiri dulu; filosof genap ambil kanan dulu. Terbukti memecah kondisi **Circular Wait**.

---
### SOAL 20: KODE MUTEX COMPARE-AND-SWAP (CAS)
* **❓ Pertanyaan Soal:** Tuliskan implementasi kode spinlock mutual exclusion menggunakan instruksi atomik hardware `compare_and_swap`!
`while (compare_and_swap(&lock, 0, 1) != 0);` $\to$ `/* CS */` $\to$ `lock = 0;`.

---
### SOAL 21: TRACING NILAI INTEGER SEMAPHORE ($S$)
* **❓ Pertanyaan Soal:** Telusuri nilai counter semaphore $S$ (awal $S=2$) setelah 4 kali `wait(S)` dan 1 kali `signal(S)`, serta hitung proses terblokir!
Awal $S=2$. 4x `wait(S)`, 1x `signal(S)` $\implies S = 2 - 4 + 1 = \mathbf{-1}$. Ada $|-1| = \mathbf{1\text{ proses}}$ antre terblokir.

---
### SOAL 22: ALGORITMA BANKER LENGKAP (5 PROSES)
* **❓ Pertanyaan Soal:** Buktikan apakah sistem berada dalam Safe State dan tentukan urutan eksekusi prosesnya (*Safe Sequence*)!
$\text{Avail} = [3,3,2]$. Need: $P_0[7,4,3], P_1\mathbf{[1,2,2]}, P_2[6,0,0], P_3\mathbf{[0,1,1]}, P_4[4,3,1]$.
* Tracing Work: $[3,3,2] \xrightarrow{P_1} [5,3,2] \xrightarrow{P_3} [7,4,3] \xrightarrow{P_4} [7,4,5] \xrightarrow{P_0} [7,5,5] \xrightarrow{P_2} [10,5,7]$.
* **Safe Sequence:** $\mathbf{\langle P_1, P_3, P_4, P_0, P_2 \rangle}$.

---
### SOAL 23: PERMINTAAN RESOURCE BARU BANKER
* **❓ Pertanyaan Soal:** Jika proses $P_1$ meminta tambahan $\text{Req}_1 = [1, 0, 2]$, apakah permintaan dapat langsung dikabulkan saat itu juga?
$P_1$ minta $\text{Req}_1 = [1,0,2] \le \text{Need}_1[1,2,2]$ dan $\le \text{Avail}[3,3,2]$. Alokasi semu menghasilkan state tetap safe $\implies$ **DISETUJUI SEGERA**.

---
### SOAL 24: ANALISIS GRAF RAG (SINGLE VS MULTI)
* **❓ Pertanyaan Soal:** Apakah keberadaan sebuah siklus (*cycle*) pada graf RAG selalu memastikan terjadinya deadlock? Jelaskan!
* Single-instance + siklus $\implies$ **PASTI DEADLOCK**.
* Multi-instance + siklus tapi ada instance bebas di luar siklus $\implies$ **TIDAK DEADLOCK**.

---
### SOAL 25: JEBAKAN BOUNDED BUFFER & SINYAL UNIX
* **❓ Pertanyaan Soal:** Apa akibat fatal menukar urutan `wait(mutex)` sebelum `wait(empty)`? Serta sebutkan nomor sinyal SIGKILL & SIGTERM!
* Tukar `wait(mutex)` sebelum `wait(empty)` saat buffer penuh $\implies$ **DEADLOCK!**
* Sinyal: `2=SIGINT`, `8=SIGFPE`, `9=SIGKILL` (uncatchable), `11=SIGSEGV`, `15=SIGTERM`, `17=SIGCHLD`.

---
### SOAL 26: PEMBUKTIAN 3 SYARAT SOLUSI PETERSON
* **❓ Pertanyaan Soal:** Tunjukkan pembuktian bahwa Solusi Peterson memenuhi 3 syarat: Mutual Exclusion, Progress, & Bounded Waiting!
1) Mutual Exclusion: mustahil `turn == 0 && turn == 1`; 2) Progress: `turn` pilih salah satu; 3) Bounded Waiting: antre maks 1 putaran.

---
### SOAL 27: READERS-WRITERS STARVATION
* **❓ Pertanyaan Soal:** Mengapa proses Writer dapat mengalami kelaparan (*starvation*) pada masalah Readers-Writers varian Reader-Preference?
Pada Reader-Preference, jika pembaca terus berdatangan tanpa henti, penulis mengalami **Starvation** (tertunda permanen).

---
### SOAL 28: KEUNIKAN SAFE SEQUENCE BANKER
* **❓ Pertanyaan Soal:** Apakah Safe Sequence pada Algoritma Banker selalu bersifat tunggal/unik? Berikan alasan & contohnya!
Apakah Safe Sequence selalu unik? **TIDAK UNIK.** Jika ada $\ge 2$ proses memenuhi $\text{Need} \le \text{Work}$, urutan bisa $\langle P_1, P_3 \dots \rangle$ atau $\langle P_3, P_1 \dots \rangle$.

---
### SOAL 29: UNSAFE STATE VS DEADLOCK
* **❓ Pertanyaan Soal:** Apakah kondisi *Unsafe State* selalu identik dengan *Deadlock*? Jelaskan hubungan himpunan keduanya!
Apakah Unsafe State = Deadlock? **BUKAN.** Unsafe state berpotensi deadlock jika proses minta resource maksimum, tapi belum tentu deadlock saat itu juga.

---
### SOAL 30: ALGORITMA REDUKSI GRAF RAG
* **❓ Pertanyaan Soal:** Tuliskan 3 langkah algoritma reduksi graf RAG untuk menentukan apakah sistem berada dalam kondisi deadlock!
Cari proses yang request-nya bisa dipenuhi $\to$ hapus simpul dan kembalikan resource-nya. Jika graf terhapus bersih $\implies$ **TIDAK DEADLOCK**. Jika tersisa $\implies$ **DEADLOCK** pada proses sisa.

---
### SOAL 31: KOMPARASI FCFS VS SJF VS RR (q=2, AT=0)
* **❓ Pertanyaan Soal:** Bandingkan FCFS, SJF Non-Preemptive, dan RR ($q=2$) untuk data proses: $P_1(4), P_2(6), P_3(3), P_4(5)$ dengan semua $\text{AT}=0$. Buat Gantt chart, hitung AWT masing-masing, tentukan algoritma dengan AWT terkecil, serta tuliskan istilah & rumus penjadwalan CPU!

#### 1. FCFS (First-Come, First-Served)
* **Gantt Chart:** `| P1 (4) | P2 (6) | P3 (3) | P4 (5) |` (waktu: 0 -> 4 -> 10 -> 13 -> 18)
* Karena semua $\text{AT}=0 \implies \text{TAT} = \text{CT}$ dan $\text{WT} = \text{CT} - \text{BT}$
* **Turnaround Time (TAT):** $P_1=4, P_2=10, P_3=13, P_4=18$
* **Waiting Time (WT):** $P_1=4-4=0; P_2=10-6=4; P_3=13-3=10; P_4=18-5=13$
* **Average WT:** $\frac{0 + 4 + 10 + 13}{4} = \frac{27}{4} = \mathbf{6.75}$

#### 2. SJF Non-Preemptive (Shortest Job First)
* Urutan Burst Terkecil: $P_3(3) \to P_1(4) \to P_4(5) \to P_2(6)$
* **Gantt Chart:** `| P3 (3) | P1 (4) | P4 (5) | P2 (6) |` (waktu: 0 -> 3 -> 7 -> 12 -> 18)
* **Turnaround Time (TAT):** $P_1=7, P_2=18, P_3=3, P_4=12$
* **Waiting Time (WT):** $P_1=7-4=3; P_2=18-6=12; P_3=3-3=0; P_4=12-5=7$
* **Average WT:** $\frac{3 + 12 + 0 + 7}{4} = \frac{22}{4} = \mathbf{5.50}$

#### 3. Round Robin (q = 2)
* **Gantt Chart:** `| P1 (2) | P2 (2) | P3 (2) | P4 (2) | P1 (2) | P2 (2) | P3 (1) | P4 (2) | P2 (2) | P4 (1) |` (waktu: 0 -> 2 -> 4 -> 6 -> 8 -> 10 -> 12 -> 13 -> 15 -> 17 -> 18)
* **Completion Time (CT):** $P_1=10, P_3=13, P_2=17, P_4=18$
* **Turnaround Time (TAT):** $P_1=10, P_2=17, P_3=13, P_4=18$
* **Waiting Time (WT):** $P_1=10-4=6; P_2=17-6=11; P_3=13-3=10; P_4=18-5=13$
* **Average WT:** $\frac{6 + 11 + 10 + 13}{4} = \frac{40}{4} = \mathbf{10.0}$

#### Perbandingan Average Waiting Time
| Algoritma | Average WT | Keterangan |
| :--- | :--- | :--- |
| **SJF (Non-Preemptive)** | **5.50** | **Terkecil (Paling Optimal)** |
| **FCFS** | **6.75** | Menengah |
| **RR ($q=2$)** | **10.0** | Terbesar (karena quantum kecil & banyak context switch) |

> **Kesimpulan:** Algoritma dengan Average Waiting Time terkecil adalah **SJF Non-Preemptive (5.5 unit waktu)**.

#### Istilah & Rumus CPU Scheduling
* $\text{AT}$ (Arrival Time): Waktu saat proses tiba di ready queue.
* $\text{BT}$ (Burst Time): Total waktu CPU yang diperlukan proses untuk selesai.
* $\text{CT}$ (Completion Time): Titik waktu proses selesai secara tuntas.
* $\text{TAT} = \text{CT} - \text{AT}$ (Turnaround Time): Durasi dari tiba hingga selesai.
* $\text{WT} = \text{TAT} - \text{BT}$ (Waiting Time): Total durasi mengantre di ready queue.
* $\text{RT} = T_{\text{first start}} - \text{AT}$ (Response Time): Waktu dari kedatangan hingga CPU pertama kali mengeksekusi.
* $\text{Average WT} = \frac{\sum WT_i}{n}$.
* **Shortcut jika semua $\text{AT}=0$:** $\text{TAT} = \text{CT}$ dan $\text{WT} = \text{CT} - \text{BT}$.

