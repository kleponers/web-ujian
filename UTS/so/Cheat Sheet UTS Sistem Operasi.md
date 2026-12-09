# Master Cheat Sheet UTS Sistem Operasi (KOM1313 / KOM311 IPB)

> **PETUNJUK CETAK / TULIS TANGAN:**  
> Diktat ini disusun padat sebagai acuan penulisan ***open cheatsheet* Letter, A4, atau F4 dengan tinta basah** sesuai ketentuan resmi UTS KOM1313 Sistem Operasi 2026. Fokus pada **prosedur, rumus hitungan, kata kunci, dan tabel logika**.

---

## 0. ATURAN RESMI UJIAN & KONVENSI HITUNGAN (KOM1313 2026)

* **Format Ujian:** 33 Soal (Pilihan Ganda, Drag-and-Drop, Isian Singkat/Cloze), Waktu 100 Menit.
* **Format Jawaban:**
  * Tanda desimal pada hitungan **WAJIB TITIK (`.`)**, misal: `2.29`, bukan koma.
  * Penulisan fungsi pada isian kode harus tepat (*case-sensitive*), misal: `pthread_create`, `fork`, `wait`, `signal`.
* **Konvensi Penjadwalan CPU:**
  * Semua proses tiba pada **waktu 0**. Antrean awal mengikuti urutan nomor: $P_1, P_2, P_3, \dots$
  * **SJF:** Bersifat **Non-preemptive** (pilih *burst time* terkecil). Jika seri, ikuti antrean awal.
  * **Round Robin (RR):** Proses yang *quantum*-nya habis **langsung masuk ke belakang antrean**.
  * **Waiting Time:** $\text{WT} = \text{Completion Time} - \text{Arrival Time} - \text{Burst Time}$.
* **Konvensi Penjadwalan Real-Time (RM & EDF):**
  * $p$ = periode, $t$ = waktu eksekusi. *Deadline* = akhir periode ($d = p$). Tiba pada waktu 0.
  * **Rate-Monotonic (RM):** Prioritas statis ($p$ lebih kecil = prioritas lebih tinggi). Preemptive. Proses yang lewat *deadline* **tetap dijalankan sampai selesai**. Tabel RM diisi sampai **instansi pertama $P_2$ selesai**, lalu tulis waktu $P_2$ lewat deadline dan waktu selesai.
  * **Earliest-Deadline-First (EDF):** Prioritas dinamis (*deadline* terdekat = prioritas tertinggi). Jika deadline seri, **proses yang sedang berjalan dilanjutkan**. Jika CPU menganggur, tulis **`___`**. Tabel EDF diisi sampai pola berulang pada **$\text{KPK}(p_1, p_2)$** (*hyperperiod*).
* **Konvensi Overhead Pembuatan Thread:**
  * Beban $T$ dibagi ke $n$ thread, overhead pembuatan per thread = $o$.
  * **Paralel (Bersamaan):** $\mathbf{\text{Waktu Total} = \frac{T}{n} + o}$
  * **Serial (Satu per satu):** $\mathbf{\text{Waktu Total} = \frac{T}{n} + (n \times o)}$

---

## 1. PENGANTAR SISTEM OPERASI & MEKANISME PROTEKSI

| Konsep Kunci | Definisi & Karakteristik Penting |
|---|---|
| **Definisi SO** | Program perantara pengguna dan perangkat keras; bertindak sebagai ***Resource Allocator*** (pengatur sumber daya yang adil & efisien) dan ***Control Program*** (pencegah error & penggunaan tak wajar). |
| **Dual-Mode Operation** | Proteksi hardware menggunakan **Mode Bit**: `0` = Kernel/Privileged/System Mode, `1` = User Mode. |
| **Privileged Instructions** | Instruksi khusus yang **hanya boleh dieksekusi di Kernel Mode** (misal: I/O langsung, mematikan interupsi, manajemen timer, manipulasi tabel halaman memori). Jika dieksekusi di User Mode $\to$ memicu **Trap/Exception**. |
| **Timer Hardware** | Menjamin OS tetap memegang kendali CPU dan mencegah program terjebak *infinite loop*. Menghasilkan interupsi berkala untuk mengembalikan kendali ke kernel (*preemption*). |
| **Multiprogramming** | Menyimpan beberapa job/proses di memori utama (RAM) secara simultan sehingga CPU selalu memiliki pekerjaan saat job lain menunggu I/O. **Tujuan: Memaksimalkan utilisasi CPU.** |
| **Multitasking (Time-Sharing)** | Perluasan multiprogramming di mana CPU berpindah-pindah antar-proses dengan frekuensi sangat tinggi (kuantum waktu) sehingga pengguna dapat berinteraksi secara responsif (*interactive*). |
| **Boot Loader / Bootstrap** | Program awal di ROM/EEPROM (BIOS/UEFI) yang bertugas menginisialisasi perangkat keras, menemukan lokasi kernel di disk, memuatnya ke RAM, dan melompat ke alamat awal eksekusi kernel. |
| **Hypervisor (VMM)** | **Type 1 (Bare-Metal):** Berjalan langsung di atas hardware fisik (misal: VMware ESXi, Xen, KVM). Lebih cepat & efisien.<br>**Type 2 (Hosted):** Berjalan di atas sistem operasi host sebagai aplikasi biasa (misal: VirtualBox, VMware Workstation). |

---

## 2. LAYANAN & STRUKTUR SISTEM OPERASI

### A. Mekanisme & Kategori System Call
* **Definisi:** Antarmuka terprogram antara aplikasi pengguna dan layanan yang disediakan kernel.
* **Perpindahan Mode Saat System Call:**
  1. Aplikasi memanggil fungsi API / pustaka (misal `read()` di C).
  2. Pustaka menjalankan instruksi khusus (misal `syscall` / `int 0x80`) $\to$ memicu *trap*.
  3. Hardware mengubah Mode Bit dari `1` (User) ke `0` (Kernel) dan melompat ke *System Call Handler*.
  4. Kernel mengeksekusi instruksi berhak istimewa di tabel *system call table*.
  5. Setelah selesai, Mode Bit dikembalikan ke `1` (User) dan kembali ke aplikasi.
* **3 Metode Pengiriman Parameter (*Parameter Passing*):**
  1. **Lewat Register CPU:** Paling cepat, tetapi kapasitas parameter sangat terbatas.
  2. **Lewat Tabel / Blok Memori:** Parameter disimpan dalam satu blok di RAM, alamat blok diteruskan ke CPU melalui satu register (paling umum untuk data besar).
  3. **Lewat System Stack:** Parameter di-*push* ke stack sistem operasi dan di-*pop* oleh kernel.

### B. Evaluasi Struktur Arsitektur Kernel
1. **Monolithic:** Semua layanan (driver, scheduler, filesystem, memory) berada dalam satu ruang alamat kernel tunggal. **Kelebihan:** Sangat cepat (komunikasi fungsi langsung). **Kekurangan:** Sulit didebug, satu bug driver dapat membuat seluruh sistem *crash*. (Contoh: Linux, MS-DOS).
2. **Layered:** Sistem dibagi menjadi lapisan terurut ($N_0$ hardware hingga $N_m$ UI). Lapisan $N$ hanya boleh memanggil lapisan $N-1$. **Kelebihan:** Modular, mudah verifikasi. **Kekurangan:** Overhead traversal antar-lapisan tinggi.
3. **Microkernel:** Memindahkan sebanyak mungkin layanan keluar dari kernel ke *user space* (sebagai server/daemon). Kernel hanya berisi: IPC minimum, manajemen memori dasar, dan penjadwalan. **Kelebihan:** Sangat aman, stabil, mudah diperluas (*extensible*). **Kekurangan:** Kinerja lambat karena overhead pesan IPC (*context switch* bolak-balik). (Contoh: Mach, QNX).
4. **Loadable Kernel Modules (LKM):** Menggunakan kernel monolitik inti, tetapi modul baru (driver, fs) dapat dimuat dan dilepas secara dinamis saat sistem berjalan (*runtime*) tanpa perlu *reboot*. (Standar Linux modern).
5. **Policy vs. Mechanism:**
   * **Mechanism (Bagaimana caranya):** Menentukan alat/sarana (misal: timer hardware untuk menghentikan proses).
   * **Policy (Apa yang harus dilakukan):** Menentukan keputusan/kebijakan (misal: berapa lama kuantum waktu diberikan pada proses). *Pemisahan keduanya penting demi fleksibilitas.*

---

## 3. PROSES & KOMUNIKASI ANTAR-PROSES (IPC)

### A. Anatomi Memori Proses & Diagram 5 State
```
+-----------------------------------+ Alamat Memori Tinggi (0xFFFFFFFF)
|               STACK               | Variabel lokal, parameter fungsi, return address (tumbuh ke BAWAH)
|                 |                 |
|                 v                 |
|                                   |
|                 ^                 |
|                 |                 |
|               HEAP                | Memori dinamis (malloc/new) (tumbuh ke ATAS)
|-----------------------------------|
|          BSS (Uninitialized Data) | Variabel global/statis tanpa nilai awal (diisi nol otomatis)
|-----------------------------------|
|     DATA (Initialized Data)       | Variabel global dan statis yang diinisialisasi nilai eksplisit
|-----------------------------------|
|               TEXT                | Kode instruksi biner program (bersifat read-only)
+-----------------------------------+ Alamat Memori Rendah (0x00000000)
```
* **Diagram 5 State:**
  * `New` $\to$ (*admitted*) $\to$ `Ready`
  * `Ready` $\to$ (*scheduler dispatch*) $\to$ `Running`
  * `Running` $\to$ (*interrupt / quantum habis*) $\to$ `Ready`
  * `Running` $\to$ (*I/O or event wait*) $\to$ `Waiting`
  * `Waiting` $\to$ (*I/O or event completion*) $\to$ `Ready`
  * `Running` $\to$ (*exit*) $\to$ `Terminated`
* **PCB (Process Control Block):** Menyimpan PID, State proses, Program Counter (PC), Register CPU, Info Scheduling, Memory Limits, dan List I/O / File Terbuka.
* **Context Switch:** Murni beban sistem (*pure overhead*); CPU tidak melakukan pekerjaan komputasi pengguna selama penyimpanan PCB lama dan pemuatan PCB baru.

### B. Aturan Menelusuri Program `fork()`
1. `pid == 0`: Berjalan di **Anak (Child)**.
2. `pid > 0`: Berjalan di **Induk (Parent)**; nilainya adalah PID anak.
3. `wait(NULL)`: Induk berhenti sampai anaknya selesai.
4. **Isolasi Memori:** Variabel bersifat terpisah (*Copy-on-Write*). Anak mengubah variabel **TIDAK mengubah** variabel induk.
5. Pemanggilan $n$ kali berturut-turut: Total proses = $\mathbf{2^n}$; Total anak = $\mathbf{2^n - 1}$.
6. **Zombie vs. Orphan:**
   * **Zombie:** Anak sudah selesai (`exit`), induk **belum panggil `wait()`**. PCB anak masih tertahan di tabel proses.
   * **Orphan:** Induk mati duluan sebelum memanggil `wait()`. Anak diadopsi oleh `init` / `systemd` (**PID 1**).
7. **Pipes:**
   * **Ordinary Pipe:** Unidirectional, wajib relasi parent-child, file descriptor: `fd[0]` = READ, `fd[1]` = WRITE.
   * **Named Pipe (FIFO):** Bidirectional, proses independen tanpa relasi keluarga, muncul di filesystem.

---

## 4. THREAD & KONKURENSI

* **Thread Private:** Thread ID, Program Counter (PC), Register Set, Stack (variabel lokal).
* **Thread Shared (bersama seluruh thread dalam proses):** Code Section, Data Section, Heap, File/I/O terbuka.
* **4 Manfaat Multithreading:** Responsiveness, Resource Sharing, Economy, Scalability.
* **Concurrency vs. Parallelism:**
  * **Concurrency:** Sistem mendukung banyak tugas membuat progres bersamaan (pada 1 core via *time-slicing*).
  * **Parallelism:** Sistem dapat mengeksekusi banyak tugas secara simultan pada saat yang sama persis (butuh $>1$ core).
  * **Data Parallelism:** Data yang sama dipotong dan didistribusikan ke banyak core (operasi sama).
  * **Task Parallelism:** Tugas/fungsi unik yang berbeda-beda didistribusikan ke banyak core.

### A. Template Kode Pthreads (Wajib Dihafal)
```c
#include <pthread.h>
pthread_t tid;            // Deklarasi ID thread
pthread_attr_t attr;      // Variabel atribut
pthread_attr_init(&attr); // Inisialisasi atribut default

// Pembuatan thread:
pthread_create(&tid, &attr, runner_func, arg_param);

// Sinkronisasi (induk menunggu thread selesai):
pthread_join(tid, NULL);

// Terminasi di dalam fungsi runner:
pthread_exit(0);
```

### B. Rumus Hukum Amdahl & Overhead Thread
* **Hukum Amdahl:**
  $$\mathbf{\text{Speedup} \le \frac{1}{S + \frac{1 - S}{N}}}$$
  * $S$ = porsi serial (desimal $0..1$), $N$ = jumlah core CPU.
  * Batas Asimtotik ($N \to \infty$): $\text{Speedup}_{\text{maks}} = \frac{1}{S}$.
* **Overhead Thread:** Beban kerja serial $T$ dibagi rata ke $n$ thread, overhead per thread = $o$:
  * **Paralel:** $\mathbf{\text{Total} = \frac{T}{n} + o}$
  * **Serial:** $\mathbf{\text{Total} = \frac{T}{n} + n \times o}$

---

## 5. PENJADWALAN CPU & REAL-TIME (RM vs. EDF)

### A. Evaluasi Algoritma CPU
* **Kriteria Optimasi:** Max Utilisasi CPU, Max Throughput, Min Turnaround Time, Min Waiting Time, Min Response Time.
* **FCFS:** Non-preemptive, sederhana, rentan ***Convoy Effect*** (proses burst pendek tertahan di belakang proses raksasa).
* **SJF Non-preemptive:** Terbukti matematis menghasilkan **Average Waiting Time paling minimum**. Kelemahan: durasi burst berikutnya sulit diketahui pasti. Prediksi menggunakan *Exponential Averaging*:
  $$\mathbf{\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n} \quad (\text{umumnya } \alpha = 0.5)$$
* **Round Robin (RR):** Preemptive dengan *time quantum* $q$:
  * $q$ terlalu besar $\to$ terdegradasi menjadi **FCFS**.
  * $q$ terlalu kecil $\to$ kinerja anjlok akibat **overhead context switch berlebihan**. (Aturan praktis: 80% CPU burst harus lebih pendek dari $q$).

### B. Prosedur Hitungan Penjadwalan Real-Time
* Utilisasi Total: $\mathbf{U = \sum \frac{t_i}{p_i} = \frac{t_1}{p_1} + \frac{t_2}{p_2}}$. Periode lebih pendek = frekuensi lebih tinggi.

#### 1. Rate-Monotonic (RM)
* Prioritas Statis: Jika $p_1 < p_2$, maka **Prioritas $P_1 > P_2$**.
* Batas Teoretis (Liu & Layland): $U \le 2(2^{1/2} - 1) \approx \mathbf{0.828\text{ (82.8\%)}}$.
* **Aturan Ujian KOM1313:**
  1. Mulai $t=0$, jalankan proses berprioritas tertinggi ($P_1$).
  2. Saat $P_1$ selesai, lanjutkan proses yang tersisa ($P_2$).
  3. Setiap kelipatan $p_1$, $P_1$ baru tiba dan **langsung mem-preempt $P_2$**.
  4. Bila $P_2$ melewati deadlinenya ($d_2 = p_2$), **tetap jalankan sampai selesai**.
  5. Catat: Waktu $P_2$ lewat deadline dan Waktu $P_2$ selesai instansi pertama.

#### 2. Earliest-Deadline-First (EDF)
* Prioritas Dinamis: Proses dengan **deadline absolut terdekat** dieksekusi lebih dulu.
* Batas Teoretis: Terjadwal sempurna selama $\mathbf{U \le 1.0\text{ (100\%)}}$.
* **Aturan Ujian KOM1313:**
  1. Tentukan deadline instansi yang aktif: $d(P_1) = k \cdot p_1$, $d(P_2) = m \cdot p_2$.
  2. Pilih proses dengan deadline terkecil. Jika deadline sama seri, **lanjutkan proses yang sedang berjalan**.
  3. Jika tidak ada proses siap, isi baris tabel dengan proses **`___`** (idle).
  4. Lanjutkan tabel sampai waktu $\mathbf{\text{KPK}(p_1, p_2)}$ (pola berulang).

---

## 6. SINKRONISASI PROSES & CRITICAL SECTION

* **Race Condition:** Hasil eksekusi bergantung pada urutan jalannya instruksi bersama secara acak.
* **3 Syarat Solusi Critical Section (Wajib):**
  1. **Mutual Exclusion:** Hanya 1 proses di CS pada satu waktu.
  2. **Progress:** Jika CS kosong, hanya proses yang ingin masuk dan tidak di *remainder* yang memilih siapa yang masuk; tidak boleh tertunda selamanya.
  3. **Bounded Waiting:** Ada batasan antrean agar tidak terjadi *starvation*.
* **Mekanisme Hardware:** `test_and_set(&lock)` dan `compare_and_swap(&val, exp, new)` dieksekusi secara atomik.
* **Mutex Lock & Spinlock:** Menggunakan variabel boolean `available`. `acquire()` dan `release()`. Spinlock efisien di multiprocessor jika durasi CS sangat singkat (*no context switch overhead*).
* **Semaphore ($S$):** Variabel integer atomik:
  * `wait(S)` / $P(S)$: $S = S - 1$. Jika $S < 0 \to$ proses **terblokir** ke waiting queue.
  * `signal(S)` / $V(S)$: $S = S + 1$. Jika $S \le 0 \to$ bangunkan 1 proses dari queue (*wakeup*).
  * **Arti Nilai Semaphore:** Jika $S \ge 0$, ada $S$ unit bebas. Jika $S < 0$, ada $|S|$ proses terblokir di antrean.
* **Bounded-Buffer:** Buffer ukuran $N$. Semaphore: `mutex = 1`, `empty = N`, `full = 0`.  
  *Producer:* `wait(empty); wait(mutex); ... signal(mutex); signal(full);`  
  *Consumer:* `wait(full); wait(mutex); ... signal(mutex); signal(empty);`  
  *(Jebakan: Jangan pernah menukar wait(mutex) sebelum wait(empty/full) $\to$ Deadlock!)*
* **Dining Philosophers:** 5 orang, 5 sumpit. Ambil kiri dan kanan. Deadlock jika semua ambil kiri serentak. Solusi: batasi 4 orang duduk, atau solus asimetris (ganjil ambil kiri dulu, genap ambil kanan dulu).

---

## 7. DEADLOCK & PROSEDUR ALGORITMA BANKER

### A. Empat Syarat Keharusan Deadlock (Coffman Conditions)
Deadlock **hanya terjadi jika ke-4 kondisi berikut terpenuhi bersamaan**:
1. **Mutual Exclusion:** Sumber daya non-shareable.
2. **Hold and Wait:** Proses memegang minimal 1 sumber daya sambil menunggu sumber daya lain. *(Cegah: alokasikan semua sumber daya di awal).*
3. **No Preemption:** Sumber daya tidak dapat dirampas paksa. *(Cegah: lepas paksa resource lama jika permintaan baru tertunda).*
4. **Circular Wait:** Rantai melingkar saling menunggu. *(Cegah: terapkan penomoran linear menaik $F(R)$ untuk seluruh resource).*

### B. Resource Allocation Graph (RAG)
* **Lingkaran:** Proses ($P$). **Kotak ber-titik:** Tipe Resource ($R$) dan jumlah instansinya.
* **Request Edge ($P_i \to R_j$):** Proses menunggu resource.
* **Assignment Edge ($R_j \to P_i$):** Resource sedang dipegang proses.
* **Hukum Graf:**
  * **Tidak ada siklus $\to$ PASTI TIDAK DEADLOCK.**
  * **Ada siklus + Single Instance $\to$ PASTI DEADLOCK.**
  * **Ada siklus + Multi Instance $\to$ MUNGKIN DEADLOCK (evaluasi apakah ada proses luar siklus yang bisa melepas resource).**

### C. Prosedur Hitungan Algoritma Banker (Safety Algorithm)
Struktur data: $n$ proses, $m$ sumber daya.
1. **Hitung Matriks Need:**
   $$\mathbf{Need}[i][j] = \mathbf{Max}[i][j] - \mathbf{Allocation}[i][j]$$
2. **Inisialisasi:**  
   $\text{Work} = \text{Available}$  
   $\text{Finish}[i] = \text{false}$ (untuk semua $i = 0, \dots, n-1$).
3. **Pencarian Proses:**  
   Cari indeks $i$ sedemikian rupa sehingga:
   $$\text{Finish}[i] == \text{false} \quad \text{DAN} \quad \mathbf{Need}_i \le \mathbf{Work}$$
4. **Jika ketemu $P_i$:**  
   * $P_i$ dianggap selesai mengeksekusi dan mengembalikan seluruh sumber dayanya:
     $$\mathbf{Work = Work + Allocation}_i$$
     $$\text{Finish}[i] = \text{true}$$
   * Catat $P_i$ ke dalam deret urutan aman (*Safe Sequence*).
   * Ulangi kembali ke langkah 3 untuk proses berikutnya.
5. **Evaluasi Akhir:**  
   * Jika semua $\text{Finish}[i] == \text{true} \to$ **SAFE STATE**, tuliskan deret aman: $\mathbf{\langle P_{s_1}, P_{s_2}, \dots, P_{s_n} \rangle}$.
   * Jika ada proses yang tertinggal dan tidak ada lagi yang bisa dieksekusi $\to$ **UNSAFE STATE** (potensi deadlock).

*Prosedur Resource-Request:* Jika $P_i$ meminta `Request`: Cek apakah $\text{Request} \le \text{Need}$ dan $\text{Request} \le \text{Available}$. Jika ya, lakukan simulasi alokasi semu: $\text{Available} -= \text{Request}$, $\text{Allocation} += \text{Request}$, $\text{Need} -= \text{Request}$. Jalankan *Safety Algorithm*. Jika aman $\to$ setujui; jika unsafe $\to$ proses harus menunggu.
