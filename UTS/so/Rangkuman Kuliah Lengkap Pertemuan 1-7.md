# RANGKUMAN LENGKAP UTS KOM1313 – SISTEM OPERASI

**Pertemuan 1–7** • Silberschatz, Galvin, Gagne – *Operating System Concepts*, 10th Ed.  
Sumber: Slide Resmi Pertemuan 1–7 (Bab 1–8), Kontrak Perkuliahan, Kisi-kisi UTS (11 Okt 2026), dan Buku Acuan.  
*(Bagian bertanda **[buku]** adalah pelengkap dari buku teks standar untuk memperkuat pemahaman konsep).*

---

## PETA UJIAN (DARI KISI-KISI RESMI)

- **Jumlah & Tipe Soal:** 33 soal (Pilihan Ganda, *Drag-and-Drop*, dan Isian Singkat/*Cloze*). Waktu pengerjaan: **100 menit**.
- ***Open Cheatsheet*:** Kertas ukuran Letter / A4 / F4 yang **ditulis tangan dengan tinta basah**. Format di luar itu dilarang keras.
- **Peralatan:** Kalkulator konvensional diperbolehkan. Dilarang menggunakan *smartphone*/tablet, membuka tab/aplikasi lain pada *browser*, dan berdiskusi. Pelanggaran berakibat sanksi nilai akhir Mata Kuliah = **E**.
- **Bobot Hitungan:** Soal hitungan dan *trace* mencakup sekitar **separuh total poin**: penjadwalan CPU, RM/EDF, algoritma Banker, *overhead thread*, Amdahl, *trace* `fork()`, dan *trace semaphore*.
- **Alokasi Waktu Pengerjaan:** Konsep ≈ 1 menit/soal; analisis 2–3 menit; soal *cloze* penjadwalan 10–15 menit masing-masing.
- **Format Jawaban:** Tanda desimal wajib menggunakan **titik (`.`)** pada soal *cloze*; teliti penulisan nama fungsi pada isian kode (misalnya `pthread_create`, `fork`, `wait`).

| Pertemuan | Bab Buku | Topik Utama | Kemampuan yang Diuji |
|:---:|:---:|---|---|
| **1** | Bab 1 | Pengantar SO | Peran SO, proteksi (*dual-mode*, *timer*, *privileged instruction*), DMA, VMM |
| **2** | Bab 2 | Layanan & Struktur SO | Skenario $\to$ layanan; evaluasi desain SO (struktur kernel, *policy vs mechanism*) |
| **3** | Bab 3 | Proses | *State* proses, *trace* `fork()`, *zombie/orphan*, analisis IPC (*shared memory*, *pipe*) |
| **4** | Bab 4 | *Thread* & Konkurensi | *Cloze* Pthreads, *speedup*, Amdahl, *overhead thread* (paralel vs serial) |
| **5** | Bab 5 | Penjadwalan CPU | FCFS/SJF/RR, waktu tunggu & rata-rata, pengaruh *quantum*, Little's formula |
| **6** | Bab 5 (lanjutan) | Penjadwalan *Real-Time* | *Timeline* 2 proses periodik RM & EDF, batas utilisasi, *deadline miss* |
| **7** | Bab 6, 7, 8 | Sinkronisasi & *Deadlock* | *Trace semaphore*, 4 kondisi Coffman, RAG, kode CS, Banker/*safe state* |

---

# Pertemuan 1 – Pengantar Sistem Operasi (Bab 1)

## 1.1 Definisi dan Peran SO
- **4 Komponen Komputer:** Hardware (CPU, memori, I/O), Sistem Operasi, Program Aplikasi, Pengguna.
- **Peran SO:**
  - ***Resource Allocator:*** Mengalokasikan CPU, memori, penyimpanan, dan I/O secara adil dan efisien.
  - ***Control Program:*** Mengawasi eksekusi program pengguna untuk mencegah error dan penyalahgunaan sistem.
- **Sudut Pandang:** Pengguna menginginkan kenyamanan, kemudahan, dan kinerja tinggi; Mainframe berfokus memaksimalkan utilitas bersama; Mobile berfokus pada baterai dan *usability*; Embedded hampir tanpa UI dan berjalan tanpa intervensi.
- **Kernel:** "Satu program yang berjalan sepanjang waktu di komputer". Selain kernel terdapat ***system program*** (ikut distribusi SO tapi di luar kernel) dan ***application program***. SO modern juga memuat ***middleware*** (*framework database*, multimedia, grafis).

## 1.2 Organisasi Sistem Komputer
- CPU dan *device controller* terhubung lewat *bus* ke memori bersama. Bersaing memperebutkan siklus memori.
- Setiap *device controller* mengurus tipe perangkat tertentu, memiliki *local buffer*, dan dikendalikan oleh ***device driver*** di SO.
- CPU memindahkan data antara memori utama dan *local buffer*. Controller memberi tahu CPU dengan ***interrupt***.

### Mekanisme Interupsi
- Interupsi memindahkan kendali CPU ke ***Interrupt Service Routine* (ISR)** melalui ***Interrupt Vector*** (tabel alamat ISR).
- SO menyimpan *state* CPU (register + *Program Counter*).
- ***Trap / Exception:*** Interupsi yang dibangkitkan oleh **software** (akibat error pembagian nol, akses memori ilegal, atau permintaan *system call*).
- **Struktur I/O:**
  - *Sinkron:* Kendali kembali ke program setelah I/O selesai (CPU menunggu dengan instruksi *wait*).
  - *Asinkron:* Kendali kembali tanpa menunggu I/O selesai; menggunakan ***device-status table***.
- **Direct Memory Access (DMA):** Untuk perangkat I/O kecepatan tinggi; controller memindahkan satu blok data langsung ke RAM tanpa campur tangan CPU. Hanya menghasilkan **satu interupsi per blok data** (bukan per byte).

## 1.3 Struktur Penyimpanan
- **Hierarki Memori:** Register & Cache (tercepat, termahal, kecil, *volatile*) $\to$ Main Memory / DRAM (dapat diakses langsung CPU, *volatile*) $\to$ Secondary Storage (*nonvolatile*, HDD dengan *platter/track/sector*, NVM/SSD lebih cepat) $\to$ Tertiary (optik, pita).
- **Caching:** Menyalin data ke penyimpanan yang lebih cepat. Isu desain: ukuran cache dan *replacement policy*.
- **Konsistensi Data:** *Multiprocessor* membutuhkan *cache coherency* di hardware.
- **Satuan:** 1 byte = 8 bit; 1 word = ukuran unit data *native* (64-bit = 8 byte). KB = $1024$ B, MB = $1024^2$ B, GB = $1024^3$ B, TB = $1024^4$ B. Jaringan diukur dalam bit per detik (bps).
- **Arsitektur von Neumann:** Instruksi program dan data berada di memori utama yang sama (*fetch–decode–execute*).

## 1.4 Arsitektur Sistem Komputer
- **Multiprocessor:** Keuntungan: (1) Throughput meningkat, (2) Economy of scale, (3) Reliabilitas meningkat (*graceful degradation / fault tolerance*).
- **Asymmetric vs Symmetric (SMP):** Asymmetric = prosesor master mengatur tugas slave; Symmetric = tiap prosesor menjalankan tugas setara.
- **Clustered Systems:** Beberapa mesin independen terhubung lewat SAN (*Storage Area Network*) untuk *high availability*. Menggunakan DLM (*Distributed Lock Manager*) untuk menghindari konflik operasi.

## 1.5 Operasi Sistem Operasi & Proteksi
- **Bootstrap Program / Boot Loader:** Kode di ROM/EEPROM (BIOS/UEFI) yang menginisialisasi hardware, mencari lokasi kernel di disk, memuatnya ke RAM, dan melompat ke alamat awal eksekusi kernel. Selanjutnya kernel menjalankan *system daemon*.
- **Multiprogramming vs Multitasking:**
  - *Multiprogramming (Batch):* Menyimpan beberapa proses di RAM agar CPU selalu sibuk saat proses lain menunggu I/O (**Tujuan: Efisiensi CPU**).
  - *Multitasking (Time-Sharing):* CPU beralih antar-proses sangat sering (kuantum waktu) sehingga pengguna dapat berinteraksi secara aktif (**Tujuan: Interaktivitas & Response Time < 1 detik**).
- **Dual-Mode Operation:** Menggunakan **Mode Bit** hardware:
  - `0` = Kernel Mode / Privileged Mode / System Mode.
  - `1` = User Mode.
- **Privileged Instructions:** Instruksi yang hanya boleh dijalankan di Kernel Mode (mengatur timer, mematikan interupsi, manajemen I/O langsung, manipulasi tabel memori). Percobaan di User Mode memicu *trap/exception*.
- **Hardware Timer:** Mencegah program mengalami *infinite loop* atau memonopoli CPU. Menghitung mundur dan memicu interupsi saat mencapai nol untuk mengembalikan kendali CPU ke kernel.

## 1.6 Manajemen Sumber Daya & Virtualisasi
- **I/O Subsystem:** *Buffering* (menyimpan data sementara saat transfer), *Caching* (menyimpan data di media cepat), *Spooling* (menumpuk output pekerjaan untuk perangkat antrean seperti printer).
- **Virtualisasi:** VMM (*Virtual Machine Monitor*) / Hypervisor:
  - **Type 1 (Bare-Metal):** Berjalan langsung di atas hardware fisik tanpa OS host (VMware ESXi, Xen, KVM). Paling cepat dan efisien.
  - **Type 2 (Hosted):** Berjalan sebagai aplikasi di atas OS host (VirtualBox, VMware Workstation).
- **Cloud Computing:** SaaS (aplikasi langsung), PaaS (platform/lingkungan runtime), IaaS (infrastruktur server, storage, jaringan).

---

# Pertemuan 2 – Layanan dan Struktur SO (Bab 2)

## 2.1 Layanan Sistem Operasi
- **Layanan untuk Pengguna:** User Interface (CLI, GUI, Touchscreen), Program Execution, I/O Operations, File-System Manipulation, Communications, Error Detection.
- **Layanan untuk Efisiensi Sistem:** Resource Allocation, Logging / Accounting, Protection & Security.

## 2.2 System Call dan Transisi Mode
- *System call* adalah antarmuka pemrograman ke layanan kernel (C/C++). Program aplikasi biasanya memanggil pustaka API tingkat tinggi (Win32, POSIX, Java API) demi portabilitas.
- **Alur Transisi Mode:** Program di User Mode (mode bit 1) memanggil API $\to$ Pustaka membangkitkan *trap* hardware $\to$ Mode bit berubah menjadi 0 (Kernel Mode) $\to$ Kernel mengeksekusi rutin sesuai nomor di *System Call Table* $\to$ Nilai status dikembalikan $\to$ Mode bit dikembalikan ke 1 (User Mode).
- **3 Metode Passing Parameter:**
  1. *Register CPU:* Sangat cepat, kapasitas terbatas.
  2. *Block / Table di Memori:* Parameter disimpan di RAM, alamat blok dikirim via 1 register. (Dipakai Linux dan Solaris).
  3. *System Stack:* Parameter di-*push* oleh program dan di-*pop* oleh kernel.

## 2.3 Linker, Loader, dan DLL
- Source code $\to$ *Compiler* $\to$ *Relocatable Object File* $\to$ *Linker* (menggabungkan modul dan pustaka) $\to$ *Executable Binary* $\to$ *Loader* (memuat biner ke RAM, relokasi alamat).
- **Dynamically Linked Libraries (DLL):** Pustaka dimuat hanya saat dibutuhkan saat runtime dan dapat digunakan bersama (*shared*) oleh banyak proses di memori.

## 2.4 Prinsip Desain SO: Policy vs Mechanism
- **Mechanism (Bagaimana caranya):** Menentukan alat atau sarana untuk melakukan sesuatu (misal: hardware timer untuk interupsi, struktur data antrean).
- **Policy (Apa yang diputuskan):** Menentukan keputusan yang akan diambil (misal: berapa lama kuantum waktu diberikan pada proses tertentu).
- *Pemisahan keduanya memberikan fleksibilitas maksimal ketika kebijakan perlu diubah tanpa mengubah perangkat keras dasar.*

## 2.5 Struktur Arsitektur Kernel
1. **Monolithic (Linux, UNIX asli):** Seluruh subsistem kernel berada di ruang alamat yang sama. Cepat karena minim overhead IPC, tetapi rapuh (bug pada satu driver dapat membuat seluruh sistem crash).
2. **Layered:** Lapisan 0 (hardware) hingga lapisan N (UI). Lapisan $N$ hanya dapat memanggil lapisan $N-1$. Modular, tetapi overhead traversal tinggi.
3. **Microkernel (Mach, QNX):** Memindahkan sebanyak mungkin komponen ke *user space* sebagai daemon independen. Kernel inti hanya menangani IPC minimal, memori dasar, dan penjadwalan. Sangat aman dan andal, tetapi lambat karena overhead IPC bolak-balik.
4. **Loadable Kernel Modules (LKM):** Kernel monolitik inti dengan kemampuan memuat/melepas modul driver atau filesystem secara dinamis saat sistem berjalan tanpa perlu reboot. (Standar Linux modern).
5. **Hybrid:** Menggabungkan beberapa pendekatan (Windows, macOS Darwin).

---

# Pertemuan 3 – Proses (Bab 3)

## 3.1 Konsep dan Layout Memori Proses
- Program = entitas pasif (berkas di disk); Proses = entitas aktif yang sedang dieksekusi di RAM.
- **Struktur Memori Proses:**
  - `Text Section`: Kode instruksi biner program (read-only).
  - `Data Section`: Variabel global dan statis yang diinisialisasi.
  - `BSS Section`: Variabel global tanpa inisialisasi awal (diisi nol otomatis).
  - `Heap`: Alokasi memori dinamis (`malloc`/`new`), tumbuh ke arah **atas**.
  - `Stack`: Data aktivasi fungsi (variabel lokal, parameter, return address), tumbuh ke arah **bawah**.
- **Diagram 5 State Proses:**
  - `New` $\to$ (*admitted*) $\to$ `Ready`
  - `Ready` $\to$ (*scheduler dispatch*) $\to$ `Running`
  - `Running` $\to$ (*interrupt / quantum habis*) $\to$ `Ready`
  - `Running` $\to$ (*I/O or event wait*) $\to$ `Waiting`
  - `Waiting` $\to$ (*I/O or event completion*) $\to$ `Ready`
  - `Running` $\to$ (*exit*) $\to$ `Terminated`
  - *(Ingat: Tidak ada transisi langsung dari Waiting ke Running, dan tidak ada dari Ready ke Waiting).*
- **Context Switch:** Menyimpan state PCB proses lama dan memuat PCB proses baru. Merupakan **murni beban komputasi (*pure overhead*)**.

## 3.2 Operasi Proses & Penelusuran Kode `fork()`
- Panggilan sistem `fork()` membuat proses anak yang merupakan duplikat dari induk:
  - Return value pada **Anak:** `0`.
  - Return value pada **Induk:** PID anak ($> 0$).
  - Return value jika **Gagal:** $-1$.
- **Isolasi Memori:** Anak dan induk memiliki ruang alamat memori fisik terpisah (*Copy-on-Write*). Modifikasi variabel di anak **TIDAK MENGUBAH** variabel di induk!
- **Panggilan `fork()` Berulang:**
  - $n$ panggilan `fork()` berurutan tanpa percabangan menghasilkan $\mathbf{2^n}$ proses total ($\mathbf{2^n - 1}$ proses anak).
  - Kasus logika `if (fork() == 0) fork();` $\to$ total **3 proses** (induk tidak mengeksekusi fork kedua).
  - Kasus logika `fork() && fork();` $\to$ total **3 proses** (fork kedua hanya dieksekusi di induk karena return child = 0/false).
  - Kasus logika `fork() || fork();` $\to$ total **3 proses** (fork kedua hanya dieksekusi di anak karena return child = 0/false).
- **Penggantian Ruang Memori `exec()`:** Jika pemanggilan keluarga `exec()` berhasil, seluruh ruang kode dan data proses digantikan oleh biner baru; instruksi di bawah baris `exec()` **tidak akan pernah dijalankan**.
- **Zombie vs Orphan:**
  - *Zombie:* Anak telah selesai (`exit`), namun induk belum memanggil `wait()`. Entri PCB anak tertahan di tabel proses.
  - *Orphan:* Induk telah mati/selesai sebelum anak selesai. Anak diadopsi oleh proses `init` / `systemd` (**PID 1**).

## 3.3 Komunikasi Antar-Proses (IPC)
- **Shared Memory:** Cepat, pertukaran data langsung di RAM, namun proses harus mengelola sinkronisasi sendiri (*raw pointer*).
- **Message Passing:** Dikelola oleh kernel (`send()` / `receive()`).
  - *Direct:* Menyebutkan nama proses eksplisit (`send(P, msg)`).
  - *Indirect:* Melalui kotak surat / port (`send(A, msg)`).
  - *Blocking (Sinkron) vs Non-blocking (Asinkron):* Jika send dan receive sama-sama blocking disebut **Rendezvous**.
- **Saluran Pipa (Pipes):**
  - *Ordinary Pipe:* Searah (**unidirectional**), wajib memiliki relasi **parent-child**, `fd[0]` = read end, `fd[1]` = write end. Musnah saat proses selesai.
  - *Named Pipe (FIFO):* Dua arah (**bidirectional**), tidak butuh relasi keluarga, muncul sebagai berkas persisten di filesystem.

---

# Pertemuan 4 – Thread dan Konkurensi (Bab 4)

## 4.1 Anatomi Thread vs Proses
- **Thread** = unit dasar pemanfaatan CPU.
- **Thread Private:** Thread ID, Program Counter (PC), Register CPU, dan Stack (variabel lokal).
- **Thread Shared (bersama dalam proses):** Code section, Data section, Heap, dan berkas/I/O terbuka.
- **4 Manfaat Multithreading:** Responsiveness, Resource Sharing, Economy (overhead pembuatan thread jauh lebih ringan daripada proses), Scalability (memanfaatkan multicore).
- **Data Parallelism vs Task Parallelism:**
  - *Data Parallelism:* Membagi data yang sama ke banyak core; operasi yang dijalankan sama.
  - *Task Parallelism:* Membagi thread-thread dengan operasi/fungsi yang berbeda ke banyak core.

## 4.2 Hukum Amdahl & Overhead Pembuatan Thread
- **Hukum Amdahl:**
  $$\mathbf{\text{Speedup} \le \frac{1}{S + \frac{1 - S}{N}}}$$
  - $S$ = porsi serial aplikasi ($0 \le S \le 1$).
  - $N$ = jumlah inti pemroses (*cores*).
  - Batas Asimtotik ($N \to \infty$): $\text{Speedup}_{\text{maks}} = \frac{1}{S}$.
  - Mencari jumlah core: $\mathbf{N = \frac{1 - S}{\frac{1}{\text{Speedup}} - S}}$.
- **Konvensi Hitungan Overhead Thread (Sesuai Kisi-Kisi):** Beban kerja $W$ dibagi rata ke $n$ thread, overhead pembuatan per thread = $o$:
  - *Pembuatan Paralel (bersamaan):* $\mathbf{\text{Waktu Total} = \frac{W}{n} + o}$
  - *Pembuatan Serial (satu per satu):* $\mathbf{\text{Waktu Total} = \frac{W}{n} + (n \times o)}$

## 4.3 Pustaka Pthreads (Wajib Dihafal untuk Isian Kode)
```c
#include <pthread.h>
pthread_t tid;            // Deklarasi ID thread
pthread_attr_t attr;      // Variabel atribut
pthread_attr_init(&attr); // Inisialisasi atribut default
pthread_create(&tid, &attr, runner_func, arg_param); // Buat thread
pthread_join(tid, NULL);  // Induk menunggu thread selesai
pthread_exit(0);          // Keluar dari runner thread
```

## 4.4 Implicit Threading & Grand Central Dispatch (GCD)
- **Thread Pool:** Membuat sejumlah thread di awal dan menunggu pekerjaan. Mencegah overhead pembuatan berulang dan membatasi jumlah thread aktif.
- **Apple Grand Central Dispatch (GCD):** Menggunakan sintaksis block `^{ }`. Tugas dimasukkan ke antrean (*dispatch queue*):
  - *Serial Queue:* Tugas dieksekusi satu per satu (FIFO).
  - *Concurrent Queue:* Beberapa tugas dieksekusi serentak.
  - 4 Kelas QoS: `USER_INTERACTIVE` (UI/animasi), `USER_INITIATED` (klik dokumen), `UTILITY` (komputasi lama), `BACKGROUND` (indexing/backup).

---

# Pertemuan 5 – Penjadwalan CPU (Bab 5)

## 5.1 Siklus CPU-I/O & Kriteria Optimasi
- **CPU–I/O Burst Cycle:** Eksekusi proses bergantian antara CPU burst dan I/O wait. Histogram menunjukkan mayoritas burst berdurasi pendek.
- **Preemptive vs Non-preemptive:** Preemptive = CPU dapat direbut paksa oleh kernel saat proses di status Running (karena timer interrupt/prioritas lebih tinggi).
- **Dispatcher Latency:** Waktu yang terbuang untuk context switch, transisi ke user mode, dan melompat ke PC program baru.
- **5 Kriteria Penjadwalan:**
  - CPU Utilization ($\uparrow$), Throughput ($\uparrow$), Turnaround Time ($\downarrow$), Waiting Time ($\downarrow$), Response Time ($\downarrow$).
  - $\text{Turnaround Time} = \text{Completion Time} - \text{Arrival Time}$.
  - $\text{Waiting Time} = \text{Turnaround Time} - \text{Burst Time} = \text{Completion} - \text{Arrival} - \text{Burst}$.

## 5.2 Algoritma Penjadwalan Dasar
1. **FCFS (First-Come, First-Served):** Non-preemptive. Rentan terhadap ***Convoy Effect*** (proses burst pendek tertahan di belakang proses raksasa).
2. **SJF (Shortest-Job-First) Non-preemptive:**
   - Menghasilkan **Average Waiting Time paling minimum** (optimal).
   - Membutuhkan estimasi burst berikutnya menggunakan *Exponential Averaging*:
     $$\mathbf{\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n} \quad (\text{umumnya } \alpha = 0.5)$$
3. **Round Robin (RR):** Preemptive dengan *time quantum* $q$:
   - Jika proses belum selesai saat $q$ habis $\to$ masuk ke **belakang antrean ready**.
   - $q$ sangat besar $\to$ setara dengan **FCFS**.
   - $q$ sangat kecil $\to$ kinerja hancur akibat **overhead context switch berlebih**. Aturan praktis: 80% CPU burst harus lebih pendek dari $q$.
4. **Priority Scheduling:** Angka kecil = prioritas tinggi. Rentan ***Starvation*** $\to$ diatasi dengan teknik ***Aging*** (menaikkan prioritas proses secara bertahap seiring bertambahnya waktu tunggu).
5. **Multilevel Feedback Queue (MLFQ):** Proses dapat berpindah antrean secara dinamis berdasarkan karakteristik burst-nya (memisahkan CPU-bound ke prioritas rendah dan I/O-bound ke prioritas tinggi).

## 5.3 Little's Formula & Multiprocessor
- **Little's Formula:** $\mathbf{n = \lambda \times W}$ ($n$ = rata-rata panjang antrean, $\lambda$ = laju kedatangan, $W$ = rata-rata waktu tunggu). Berlaku untuk sistem antrean apa pun.
- **Processor Affinity:** Soft affinity (usaha mempertahankan tanpa jaminan) vs Hard affinity (mengunci proses ke core tertentu via system call). Load balancing dapat merusak cache locality.

---

# Pertemuan 6 – Penjadwalan Real-Time (Bab 5, Lanjutan)

## 6.1 Karakteristik Sistem Real-Time
- Soft Real-Time (prioritas tinggi tapi tanpa jaminan absolut) vs Hard Real-Time (wajib selesai sebelum *deadline*).
- Setiap proses periodik memiliki: Periode $p$, Waktu eksekusi $t$, Deadline $d = p$ (akhir periode).
- **Total Utilisasi CPU ($U$):**
  $$\mathbf{U = \sum_{i=1}^n \frac{t_i}{p_i} = \frac{t_1}{p_1} + \frac{t_2}{p_2} + \dots + \frac{t_n}{p_n}}$$

## 6.2 Rate-Monotonic Scheduling (RMS)
- **Prinsip Prioritas:** Statis; **periode lebih pendek ($p$ lebih kecil) $\to$ prioritas lebih tinggi**.
- **Batas Utilisasi Liu & Layland:** $\mathbf{U \le n(2^{1/n} - 1)}$.
  - Untuk $n = 2$ proses: $U_{\text{bound}} = 2(2^{1/2} - 1) \approx \mathbf{0.8284\text{ (82.84\%)}}$.
  - Jika $U > 0.8284$, RM tidak menjamin sukses (sering terjadi *deadline miss* pada $P_2$).
- **Aturan Ujian KOM1313:**
  - Preemptive. Proses yang melewati deadline **tetap dijalankan sampai selesai**.
  - Tabel RM diisi sampai **instansi pertama $P_2$ selesai**, lalu catat waktu saat $P_2$ lewat deadline dan waktu selesai.

## 6.3 Earliest-Deadline-First Scheduling (EDF)
- **Prinsip Prioritas:** Dinamis; proses dengan **deadline absolut terdekat** ($k \cdot p$) dijalankan lebih dulu.
- **Batas Utilisasi:** Optimal teoritis hingga **$U \le 1.0$ (100%)** tanpa deadline miss.
- **Aturan Ujian KOM1313:**
  - Jika deadline sama persis (seri), **proses yang sedang berjalan dilanjutkan**.
  - Jika tidak ada proses yang siap di CPU, pilih **`___`** (idle).
  - Tabel EDF diisi sampai pola berulang pada **$\text{KPK}(p_1, p_2)$** (*hyperperiod*).

---

# Pertemuan 7 – Sinkronisasi dan Deadlock (Bab 6, 7, 8)

## 7.1 Race Condition & 3 Syarat Critical Section
- **Race Condition:** Situasi di mana beberapa proses memanipulasi data bersama secara bersamaan dan hasil akhirnya bergantung pada urutan eksekusi acak instruksi mesin.
- **3 Syarat Mutlak Solusi Critical Section (CS):**
  1. **Mutual Exclusion:** Jika proses $P_i$ berada di CS, tidak ada proses lain yang boleh berada di CS.
  2. **Progress:** Jika CS kosong dan ada proses ingin masuk, hanya proses yang tidak di *remainder* yang berhak memilih siapa yang masuk; pemilihan tidak boleh ditunda tanpa batas.
  3. **Bounded Waiting:** Ada batasan berapa kali proses lain diizinkan masuk CS setelah suatu proses meminta masuk, sebelum permintaan itu dikabulkan (mencegah *starvation*).

## 7.2 Perangkat Keras Atomik & Spinlock
- `test_and_set(&lock)` dan `compare_and_swap(&val, expected, new)` dieksekusi secara atomik di hardware.
- **Spinlock:** Mutex lock berbasis *busy waiting*.
  - *Kelebihan:* Tidak membutuhkan context switch. Sangat efisien di sistem multiprosesor jika durasi CS sangat singkat.
  - *Kekurangan:* Membuang siklus CPU jika durasi tunggu lama.

## 7.3 Semaphore: Konsep & Penelusuran (Tracing)
- Semaphore $S$ adalah variabel integer atomik:
  - `wait(S)` / $P(S)$: $S = S - 1$. Jika $S < 0 \to$ proses terblokir ke antrean.
  - `signal(S)` / $V(S)$: $S = S + 1$. Jika $S \le 0 \to$ bangunkan 1 proses dari antrean (*wakeup*).
- **Aturan Nilai Semaphore:** Jika bernilai negatif ($-k$), besaran mutlak $|S| = k$ menunjukkan **jumlah proses yang sedang mengantre terblokir**.
- **Bounded-Buffer (Producer-Consumer):**
  - Semaphore: `mutex = 1`, `empty = n`, `full = 0`.
  - *Produsen:* `wait(empty); wait(mutex); ... signal(mutex); signal(full);`
  - *Konsumen:* `wait(full); wait(mutex); ... signal(mutex); signal(empty);`
  - *(Jebakan: Jika `wait(mutex)` ditaruh sebelum `wait(empty)`, saat buffer penuh akan terjadi **Deadlock**!).*

## 7.4 Masalah Klasik Sinkronisasi Lainnya
- **Readers-Writers:** Pembaca boleh banyak secara bersamaan; Penulis harus eksklusif. Reader pertama mengunci `rw_mutex`, reader terakhir melepas `rw_mutex`.
- **Dining Philosophers:** 5 filsuf, 5 sumpit. Solusi naif mengambil sumpit kiri lalu kanan serentak akan menimbulkan **Deadlock**. Solusi: batasi maksimal 4 orang di meja, solusi asimetris (filsuf ganjil ambil kiri dulu, genap kanan dulu), atau menggunakan monitor.
- **Priority Inversion:** Proses prioritas rendah memegang lock yang dibutuhkan proses prioritas tinggi $\to$ diselesaikan dengan ***Priority-Inheritance Protocol*** (proses pemegang lock sementara mewarisi prioritas tertinggi yang menunggu).

## 7.5 Deadlock: Empat Kondisi Coffman
Deadlock **hanya terjadi jika KEEMPAT kondisi berikut terpenuhi bersamaan**:
1. **Mutual Exclusion:** Sumber daya bersifat non-shareable.
2. **Hold and Wait:** Proses memegang minimal 1 sumber daya sambil menunggu sumber daya lain. *(Cegah: alokasikan semua di awal).*
3. **No Preemption:** Sumber daya tidak dapat dirampas paksa. *(Cegah: lepas paksa resource yang dipegang jika permintaan baru tertunda).*
4. **Circular Wait:** Terdapat rantai melingkar saling menunggu. *(Cegah: terapkan penomoran linear menaik $F(R)$ pada seluruh resource).*

## 7.6 Resource-Allocation Graph (RAG)
- Simpul proses (lingkaran), simpul sumber daya (kotak dengan titik instansi).
- *Request Edge* ($P_i \to R_j$); *Assignment Edge* ($R_j \to P_i$).
- **Hukum Graf:**
  - Tanpa siklus $\to$ **PASTI TIDAK DEADLOCK**.
  - Ada siklus + Single-Instance $\to$ **PASTI DEADLOCK**.
  - Ada siklus + Multi-Instance $\to$ **BELUM TENTU DEADLOCK** (evaluasi apakah proses di luar siklus dapat melepas sumber daya).

## 7.7 Algoritma Banker (Deadlock Avoidance)
- Struktur data: $n$ proses, $m$ sumber daya.
- **Rumus Matriks Sisa Kebutuhan:**
  $$\mathbf{Need}[i][j] = \mathbf{Max}[i][j] - \mathbf{Allocation}[i][j]$$
- **Langkah Safety Algorithm:**
  1. Inisialisasi: $\text{Work} = \text{Available}$; seluruh $\text{Finish}[i] = \text{false}$.
  2. Cari $P_i$ yang belum selesai ($\text{Finish}[i] == \text{false}$) dan permintaannya mencukupi: $\mathbf{Need}_i \le \mathbf{Work}$. (Jika tidak ada, lompat ke 4).
  3. $P_i$ selesai dan mengembalikan alokasi:
     $$\mathbf{Work = Work + Allocation}_i, \quad \text{Finish}[i] = \text{true}$$
     Ulangi mencari proses lain ke langkah 2.
  4. Jika semua $\text{Finish} == \text{true} \to$ **SAFE STATE** (tulis *Safe Sequence* $\langle P_{s_1}, P_{s_2}, \dots \rangle$). Jika ada yang false $\to$ **UNSAFE STATE** (potensi deadlock).
- **Resource-Request Algorithm:** Permintaan `Request_i` diuji: $\text{Request} \le \text{Need}$ dan $\text{Request} \le \text{Available}$. Lakukan alokasi semu dan jalankan Safety Algorithm. Jika safe $\to$ setujui; jika unsafe $\to$ proses harus menunggu.

---

# DRAF CHEATSHEET SATU HALAMAN (TULIS TANGAN TINTA BASAH)

Salin rangkuman padat berikut ke kertas Letter/A4/F4 dengan susunan 2 kolom:

| Topik | Intisari Cheatsheet yang Siap Disalin |
|---|---|
| **Penjadwalan CPU** | $\text{Turnaround} = \text{Selesai} - \text{Tiba}$. $\text{Waiting} = \text{Turnaround} - \text{Burst}$ (Jika tiba 0: $\text{RR Waiting} = \text{Selesai} - \text{Burst}$). FCFS urut nomor; SJF non-preemptive burst terkecil; RR habis quantum $\to$ belakang antrean. Rata-rata = $\Sigma / n$. $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$. Little's formula: $n = \lambda W$. RR waktu tunggu $\le (n-1)q$. |
| **Real-Time RM / EDF** | Deadline = akhir periode ($k \cdot p$). RM: periode pendek = prioritas tinggi, statis, preemptive, lewat deadline tetap lanjut. EDF: deadline terdekat, dinamis, seri $\to$ lanjut yang jalan, CPU kosong tulis `___`. $U = \Sigma (t/p)$. Batas RM $n=2 \to 0.8284$; EDF $\le 1.0$. RM tabel sampai $P_{2_1}$ selesai; EDF sampai $\text{KPK}(p_1, p_2)$. |
| **Thread & Amdahl** | $\text{Speedup} \le \frac{1}{S + (1-S)/N}$; $N \to \infty \implies 1/S$ ($S = \text{serial}$). Overhead thread: Paralel = $W/n + o$; Serial = $W/n + n \cdot o$. Pthreads: `pthread_attr_init`, `pthread_create(&tid, &attr, fn, arg)`, `pthread_join(tid, NULL)`, `pthread_exit(0)`. Model: M:1 (satu blok semua), 1:1 (Linux/Windows), M:M. |
| **Proses & IPC** | State: New $\to$ Ready $\leftrightarrow$ Running $\to$ Terminated; Running $\to$ Waiting $\to$ Ready. `fork()`: 0 = child, pid = parent, $-1$ gagal; $n$ fork $\to 2^n$ proses. Exec sukses $\to$ baris sesudahnya musnah. Zombie = anak selesai, induk belum `wait()`. Orphan = induk selesai duluan (diadopsi PID 1). Ordinary pipe: 1 arah + parent-child, `fd[0]` read, `fd[1]` write; Named pipe: 2 arah. |
| **Sinkronisasi** | CS 3 syarat: Mutual Exclusion, Progress, Bounded Waiting. Semaphore: `wait` $S$-- (negatif blok); `signal` $S$++ (bangunkan jika $\le 0$). Nilai negatif $|S| =$ antrean. Bounded buffer: `empty=n`, `full=0`, `mutex=1` (`wait(empty)` sebelum `wait(mutex)`). Reader pertama kunci `rw_mutex`, terakhir lepas. Spinlock = busy waiting. Peterson: flag + turn. Priority inversion $\to$ priority inheritance. |
| **Deadlock & Banker** | 4 kondisi Coffman: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait (semua wajib ada). Prevention: batalkan 1 kondisi (urutkan nomor resource). RAG: tanpa siklus aman; siklus 1-instance pasti deadlock; multi-instance belum tentu. Banker: $\text{Need} = \text{Max} - \text{Alloc}$. Safety: cari $\text{Need} \le \text{Work} \implies \text{Work} += \text{Alloc}$. Request: $\le \text{Need}, \le \text{Available}$, alokasi semu, cek safe. Deteksi pakai Request. |
| **Konsep Dasar SO** | Dual-mode: mode bit 0=kernel, 1=user; privileged instruction hanya di kernel mode; syscall memicu trap $\to$ kernel mode. Hardware timer mencegah proses menguasai CPU. Multiprogramming (efisiensi CPU) vs Multitasking (interaktif). DMA: 1 interupsi per blok. Hypervisor: Type 1 bare-metal, Type 2 hosted. Passing param: register / block memori (Linux) / stack. Policy=apa, Mechanism=bagaimana. Monolitik cepat; Microkernel andal/aman tapi overhead IPC; LKM fleksibel. |
