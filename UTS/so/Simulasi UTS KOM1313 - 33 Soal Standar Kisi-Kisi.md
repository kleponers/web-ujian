# SIMULASI RESMI UTS KOM1313 – SISTEM OPERASI (33 SOAL KISI-KISI)

*Mata Kuliah: Sistem Operasi (KOM1313 / KOM 311 / KOM312 IPB)*  
*Alokasi Waktu: 100 Menit • Sifat: Open Handwritten Cheatsheet (Letter/A4/F4)*  
*Standar Soal: 33 Soal (Pilihan Ganda, Drag-and-Drop / Menjodohkan, Isian Singkat / Hitungan Cloze)*

---

## PETUNJUK PENGERJAAN UJIAN

1. Ujian terdiri atas **33 butir soal** mencakup Pertemuan 1 s.d. 7 (Bab 1–8 Silberschatz 10th Edition).
2. **Soal hitungan bernilai sekitar separuh total poin**: penjadwalan CPU, RM/EDF, algoritma Banker, overhead thread, Amdahl, *trace* `fork()`, dan *trace semaphore*.
3. Pada soal isian angka pecahan/desimal, **WAJIB MENGGUNAKAN TANDA TITIK (`.`)**, misalnya: `2.29` atau `0.94`.
4. Penulisan fungsi pada isian kode harus tepat (*case-sensitive*), misalnya: `pthread_create`, `pthread_join`, `fork`, `wait`.
5. Kalkulator konvensional diperbolehkan. Dilarang membuka tab lain pada peramban.

---

# BAGIAN I: LEMBAR SOAL UJIAN (33 BUTIR)

### Soal 1 (Pilihan Ganda) – Pertemuan 1
Manakah di antara instruksi-instruksi berikut yang tergolong sebagai *privileged instruction* dan **HANYA** diizinkan untuk dieksekusi saat CPU berada dalam Kernel Mode (*mode bit* = 0)?
- A. Membaca isi register Program Counter (PC)
- B. Mematikan interupsi perangkat keras (*disabling interrupts*)
- C. Membaca waktu pada jam sistem (*read timer*)
- D. Melakukan operasi penambahan aritmatika pada register

---

### Soal 2 (Isian Singkat) – Pertemuan 1
Komponen perangkat keras yang digunakan sistem operasi untuk mencegah program pengguna memonopoli CPU dalam *loop* tak berhingga dengan cara memicu interupsi berkala disebut `...`

---

### Soal 3 (Drag-and-Drop / Menjodohkan) – Pertemuan 1
Pasangkan paradigma eksekusi sistem operasi di Kolom Kiri dengan karakteristik utamanya di Kolom Kanan:

| No | Paradigma Eksekusi | Pilihan Karakteristik Utama |
|:---:|---|---|
| 1 | Multiprogramming (Batch) | `[ Pilihan A / B / C ]` |
| 2 | Multitasking (Time-Sharing) | `[ Pilihan A / B / C ]` |
| 3 | Single-Tasking | `[ Pilihan A / B / C ]` |

*Pilihan Jawaban:*
- **A.** Fokus pada interaktivitas pengguna dengan responsivitas cepat (< 1 detik) melalui pergantian kuantum waktu.
- **B.** Hanya satu proses yang dimuat dan dieksekusi pada satu waktu (misal MS-DOS awal atau sketch Arduino).
- **C.** Fokus pada efisiensi pemanfaatan CPU agar tidak menganggur saat proses menunggu I/O.

---

### Soal 4 (Pilihan Ganda) – Pertemuan 1
Pada arsitektur sistem komputer modern, keuntungan utama dari penggunaan mekanisme *Direct Memory Access* (DMA) untuk perangkat I/O kecepatan tinggi adalah:
- A. Menghilangkan kebutuhan memori utama (RAM) dalam sistem komputasi.
- B. Device controller memindahkan blok data langsung ke RAM tanpa campur tangan CPU dan hanya membangkitkan satu interupsi per blok data.
- C. Membangkitkan satu interupsi perangkat keras untuk setiap byte data yang ditransfer ke memori.
- D. Mengizinkan program pada user mode untuk mengeksekusi instruksi kernel secara langsung.

---

### Soal 5 (Pilihan Ganda) – Pertemuan 1
Hypervisor yang berjalan langsung di atas perangkat keras fisik komputer tanpa melalui sistem operasi perantara (seperti VMware ESXi, Citrix XenServer, atau KVM) dikategorikan sebagai:
- A. Hypervisor Type 1 (Bare-metal)
- B. Hypervisor Type 2 (Hosted)
- C. Paravirtualization Hosted
- D. Emulation Layer

---

### Soal 6 (Pilihan Ganda) – Pertemuan 2
Ketika program pengguna memanggil *system call* melalui pustaka antarmuka pemrograman (API), urutan transisi perangkat keras yang benar adalah:
- A. Mode bit berubah dari 0 ke 1, memicu interrupt handler, lalu kembali ke mode 0.
- B. Mode bit berubah dari 1 ke 0 melalui *trap / software interrupt*, kernel mengeksekusi layanan berhak istimewa, lalu mode bit dikembalikan ke 1 saat kembali ke program pengguna.
- C. Program pengguna mengeksekusi rutin kernel langsung di *user space* tanpa terjadi perubahan mode bit.
- D. Sistem operasi menonaktifkan seluruh interupsi perangkat keras secara permanen hingga program ditutup.

---

### Soal 7 (Drag-and-Drop / Menjodohkan) – Pertemuan 2
Pasangkan metode pengiriman parameter *system call* berikut dengan penjelasannya:

| No | Metode Pengiriman Parameter | Pasangan Karakteristik |
|:---:|---|---|
| 1 | Register CPU | `[ Pilihan A / B / C ]` |
| 2 | Block / Table di Memori RAM | `[ Pilihan A / B / C ]` |
| 3 | System Stack | `[ Pilihan A / B / C ]` |

*Pilihan Jawaban:*
- **A.** Parameter disimpan dalam satu blok memori dan alamat blok dikirim via register; metode standar pada Linux dan Solaris.
- **B.** Parameter di-*push* ke *stack* memori oleh program pengguna dan di-*pop* oleh kernel sistem operasi.
- **C.** Parameter dikirim langsung ke register; paling cepat namun dibatasi oleh jumlah register prosesor.

---

### Soal 8 (Isian Singkat) – Pertemuan 2
Dalam prinsip perancangan sistem operasi, penentuan BAGAIMANA suatu tugas dilakukan disebut *Mechanism*, sedangkan penentuan APA yang harus diputuskan untuk dilakukan disebut `...`

---

### Soal 9 (Pilihan Ganda) – Pertemuan 2
Manakah pernyataan yang paling tepat mengenai kelebihan utama arsitektur *Microkernel* dibandingkan *Monolithic Kernel*?
- A. Panggilan fungsi antar modul berjalan jauh lebih cepat tanpa menimbulkan beban overhead IPC.
- B. Lebih aman dan andal karena jika suatu modul layanan (seperti driver perangkat atau filesystem) mengalami crash, kernel inti tetap berjalan stabil.
- C. Seluruh kode driver dan sistem berkas disatukan ke dalam satu ruang alamat memori kernel tunggal.
- D. Sama sekali tidak memerlukan operasi *context switch* selama eksekusi program.

---

### Soal 10 (Pilihan Ganda) – Pertemuan 3
Dalam tata letak memori proses (*process memory layout*), variabel lokal fungsi dan alamat kembali (*return address*) dialokasikan pada segmen:
- A. Text section
- B. Data section
- C. Heap
- D. Stack

---

### Soal 11 (Pilihan Ganda) – Pertemuan 3
Sebuah proses yang sedang berada dalam status *Running* mengalami peristiwa kehabisan kuantum waktu (*time slice expired*). Proses tersebut akan bertransisi ke status:
- A. Ready
- B. Waiting
- C. Terminated
- D. New

---

### Soal 12 (Isian Singkat / Hitungan) – Pertemuan 3
Perhatikan potongan kode C berikut:
```c
int main() {
    fork();
    fork();
    fork();
    printf("KOM1313\n");
    return 0;
}
```
Berapa total baris teks "KOM1313" yang akan dicetak ke layar konsol? `...`

---

### Soal 13 (Isian Singkat / Analisis) – Pertemuan 3
Berapa jumlah total proses (termasuk proses awal) yang tercipta dari pengeksekusian instruksi:
```c
fork() && fork();
```
Jumlah total proses = `...`

---

### Soal 14 (Isian Singkat / Nilai) – Pertemuan 3
Diberikan variabel global `int val = 10;`. Induk memanggil `fork()`. Pada proses anak (`pid == 0`), variabel dimodifikasi menjadi `val += 15;`, lalu anak keluar (`exit`). Induk memanggil `wait(NULL)` lalu mencetak `printf("%d", val);`.  
Berapakah nilai `val` yang dicetak oleh proses induk? `...`

---

### Soal 15 (Drag-and-Drop / Menjodohkan) – Pertemuan 3
Pasangkan kondisi siklus hidup proses berikut dengan istilah teknis yang sesuai:

| No | Kondisi Siklus Hidup Proses | Istilah Teknis |
|:---:|---|---|
| 1 | Proses anak telah selesai (`exit`), namun induk belum memanggil `wait()` | `[ Pilihan A / B / C ]` |
| 2 | Proses anak yang proses induknya telah berhenti duluan sebelum anak selesai | `[ Pilihan A / B / C ]` |
| 3 | Proses sistem dengan PID 1 yang mengadopsi anak terlantar di Linux | `[ Pilihan A / B / C ]` |

*Pilihan Jawaban:*
- **A.** Orphan Process
- **B.** Zombie Process
- **C.** Init / systemd (PID 1)

---

### Soal 16 (Pilihan Ganda) – Pertemuan 3
Pernyataan yang **TIDAK BENAR** mengenai *Ordinary Pipes* (pipa anonim) pada sistem UNIX adalah:
- A. Bersifat searah (*unidirectional*) dari ujung tulis (*write-end*) ke ujung baca (*read-end*).
- B. Hanya dapat digunakan oleh proses yang memiliki hubungan keluarga (*parent-child*).
- C. Menggunakan `fd[0]` untuk membaca dan `fd[1]` untuk menulis data.
- D. Dapat diakses secara bersamaan oleh proses independen di dua komputer berbeda lewat jaringan.

---

### Soal 17 (Pilihan Ganda) – Pertemuan 4
Dalam proses multithreaded, manakah komponen berikut yang bersifat **PRIVAT** untuk setiap thread (tidak dibagikan ke thread lain)?
- A. Segmen Data (variabel global)
- B. Segmen Heap
- C. Program Counter (PC) dan Register CPU
- D. Berkas-berkas yang sedang dibuka oleh proses

---

### Soal 18 (Isian Singkat / Kode) – Pertemuan 4
Fungsi pustaka Pthreads yang digunakan oleh proses induk untuk menunggu hingga sebuah thread tertentu selesai mengeksekusi tugasnya adalah `...`

---

### Soal 19 (Isian Singkat / Hitungan) – Pertemuan 4
Sebuah aplikasi memiliki porsi serial sebesar 25% ($S = 0.25$). Berdasarkan Hukum Amdahl, berapakah *speedup* yang diperoleh jika aplikasi dijalankan pada sistem dengan **4 core CPU**?  
*(Gunakan tanda titik untuk desimal, bulatkan 2 angka di belakang titik, misal: 2.29)*.  
Jawaban = `...`

---

### Soal 20 (Isian Singkat / Hitungan) – Pertemuan 4
Sebuah pekerjaan membutuhkan waktu serial $W = 120\text{ ms}$. Pekerjaan dibagi rata ke $n = 4$ thread yang dibuat secara **PARALEL (bersamaan)** dengan overhead pembuatan $o = 5\text{ ms}$ per thread.  
Berapakah waktu total penyelesaian dalam milidetik? `...`

---

### Soal 21 (Isian Singkat / Hitungan) – Pertemuan 4
Jika pekerjaan yang sama ($W = 120\text{ ms}$, $n = 4$ thread, overhead $o = 5\text{ ms}$ per thread) dibuat secara **SERIAL (satu per satu)**, berapakah waktu total penyelesaian dalam milidetik? `...`

---

### Soal 22 (Isian Singkat / Hitungan) – Pertemuan 5
Tiga proses tiba di waktu 0 dengan *burst time*: $P_1 = 24$, $P_2 = 3$, $P_3 = 3$.  
Dengan algoritma FCFS urutan $P_1, P_2, P_3$, berapakah rata-rata waktu tunggu (*average waiting time*) dalam milidetik? `...`

---

### Soal 23 (Isian Singkat / Hitungan) – Pertemuan 5
Menggunakan data proses yang sama ($P_1 = 24, P_2 = 3, P_3 = 3$ tiba di $t=0$), jika dijadwalkan dengan **SJF Non-preemptive** (eksekusi $P_2 \to P_3 \to P_1$), berapakah rata-rata waktu tunggu dalam milidetik? `...`

---

### Soal 24 (Isian Singkat / Hitungan) – Pertemuan 5
Permintaan transaksi web tiba dengan laju rata-rata $\lambda = 7$ permintaan per detik. Rata-rata jumlah permintaan yang sedang mengantre di sistem adalah $n = 14$ permintaan. Berdasarkan *Little's Formula* ($n = \lambda \times W$), berapakah rata-rata waktu tunggu $W$ dalam detik? `...`

---

### Soal 25 (Pilihan Ganda) – Pertemuan 5
Jika nilai *time quantum* ($q$) pada penjadwalan Round Robin disetel sangat besar melampaui *burst time* terpanjang dari seluruh proses yang ada di sistem, maka perilakunya akan setara dengan algoritma:
- A. Shortest Job First (SJF)
- B. First-Come, First-Served (FCFS)
- C. Earliest Deadline First (EDF)
- D. Rate-Monotonic Scheduling (RMS)

---

### Soal 26 (Isian Singkat / Hitungan) – Pertemuan 6
Dua proses periodik memiliki $p_1 = 50, t_1 = 25$ dan $p_2 = 80, t_2 = 35$.  
Berapakah total utilisasi CPU ($U$) dari kedua proses tersebut dalam bentuk desimal?  
*(Tulis menggunakan titik desimal, bulatkan 2 angka di belakang titik, misal: 0.94)*.  
Jawaban = `...`

---

### Soal 27 (Isian Singkat / Hitungan) – Pertemuan 6
Pada penjadwalan Rate-Monotonic (RM) dengan $p_1 = 50, t_1 = 25$ (prioritas tinggi) dan $p_2 = 80, t_2 = 35$ (prioritas rendah), kedua proses tiba di $t=0$. $P_1$ berjalan di $[0, 25]$, $P_2$ berjalan di $[25, 50]$ lalu dipotong oleh $P_1$ di $t=50$. $P_1$ berjalan di $[50, 75]$.  
Pada waktu $t$ berapakah instansi pertama $P_2$ akhirnya selesai dieksekusi? `...`

---

### Soal 28 (Isian Singkat / Hitungan) – Pertemuan 6
Dua proses memiliki periode $p_1 = 50$ dan $p_2 = 80$. Sesuai konvensi ujian, tabel penjadwalan Earliest-Deadline-First (EDF) diisi sampai pola berulang pada KPK kedua periode sebesar `...`

---

### Soal 29 (Pilihan Ganda) – Pertemuan 7
Syarat solusi *critical section* yang menjamin bahwa permintaan suatu proses untuk masuk ke *critical section* tidak boleh ditunda tanpa batas waktu (mencegah terjadinya *starvation*) adalah:
- A. Mutual Exclusion
- B. Progress
- C. Bounded Waiting
- D. Atomic Execution

---

### Soal 30 (Isian Singkat / Tracing) – Pertemuan 7
Sebuah counting semaphore diinisialisasi dengan nilai $S = 2$. Empat proses memanggil `wait(S)` berturut-turut, lalu satu proses memanggil `signal(S)`.  
Berapakah nilai akhir integer variabel semaphore $S$ tersebut? `...`

---

### Soal 31 (Drag-and-Drop / Menjodohkan) – Pertemuan 7
Pasangkan 4 kondisi Coffman penyebab deadlock dengan strategi pencegahannya (*prevention*):

| No | Kondisi Coffman | Strategi Pencegahan (*Deadlock Prevention*) |
|:---:|---|---|
| 1 | Hold and Wait | `[ Pilihan A / B / C / D ]` |
| 2 | Circular Wait | `[ Pilihan A / B / C / D ]` |
| 3 | No Preemption | `[ Pilihan A / B / C / D ]` |
| 4 | Mutual Exclusion | `[ Pilihan A / B / C / D ]` |

*Pilihan Jawaban:*
- **A.** Menerapkan penomoran linear menaik $F(R)$ pada seluruh tipe sumber daya (paling umum dipakai).
- **B.** Melepaskan secara paksa seluruh sumber daya yang dipegang jika permintaan baru tertunda.
- **C.** Mewajibkan proses meminta seluruh sumber daya sekaligus sebelum mulai eksekusi.
- **D.** Menyediakan sumber daya yang bersifat *shareable* (misal berkas *read-only*).

---

### Soal 32 (Pilihan Ganda) – Pertemuan 7
Sebuah *Resource Allocation Graph* (RAG) memiliki satu siklus (*cycle*). Jika setiap kotak tipe sumber daya di dalam graf tersebut **HANYA memiliki 1 instansi (*single-instance resource*)**, maka kesimpulan kondisi sistem adalah:
- A. Sistem dipastikan aman dan tidak mengalami deadlock.
- B. Sistem PASTI berada dalam kondisi deadlock.
- C. Sistem mungkin deadlock, bergantung pada waktu eksekusi proses.
- D. Sistem dapat pulih otomatis tanpa intervensi kernel.

---

### Soal 33 (Pilihan Ganda) – Pertemuan 7
Pada penyelesaian masalah *Bounded-Buffer* (*Producer-Consumer*), jika pemrogram menukar urutan kode produsen menjadi `wait(mutex)` terlebih dahulu baru kemudian `wait(empty)`, bahaya yang akan terjadi saat buffer dalam keadaan penuh adalah:
- A. Terjadi *race condition* yang merusak struktur data buffer.
- B. Produsen memegang kunci mutex sambil tertidur menunggu slot kosong, sehingga konsumen terhalang masuk dan terjadi **Deadlock**.
- C. Konsumen akan langsung mematikan proses produsen secara paksa.
- D. Kinerja sistem meningkat karena kunci mutex diperoleh lebih awal.

---

# BAGIAN II: KUNCI JAWABAN & PEMBAHASAN LENGKAP

| No | Kunci Jawaban | Topik & Penjelasan Analitis |
|:---:|:---:|---|
| **1** | **B** | **Privileged Instruction:** Instruksi mematikan interupsi (*disabling interrupts*) hanya boleh dijalankan di Kernel Mode demi mencegah program user membajak kendali CPU. |
| **2** | **timer** | **Hardware Timer:** Mengirim interupsi berkala agar CPU scheduler dapat merebut kendali dari proses yang mengalami infinite loop. |
| **3** | **1-C, 2-A, 3-B** | Multiprogramming berorientasi efisiensi utilisasi CPU; Multitasking berorientasi responsivitas interaktif; Single-tasking hanya menjalankan 1 proses sekali waktu. |
| **4** | **B** | **Direct Memory Access (DMA):** Mengalihkan beban transfer data dari CPU ke device controller; hanya menghasilkan 1 interupsi per blok data selesai. |
| **5** | **A** | **Hypervisor Type 1 (Bare-metal):** Berjalan langsung di atas fisik hardware tanpa perantara OS host (contoh: ESXi, Xen, KVM). |
| **6** | **B** | **Transisi Mode System Call:** User mode (1) $\to$ instruksi trap $\to$ Kernel mode (0) $\to$ eksekusi tabel syscall $\to$ kembalikan mode bit ke 1. |
| **7** | **1-C, 2-A, 3-B** | Register CPU (cepat, terbatas); Block di memori (fleksibel, standar Linux/Solaris); System Stack (push/pop). |
| **8** | **policy** | **Policy vs Mechanism:** Mechanism = *bagaimana cara*, Policy = *apa yang diputuskan*. |
| **9** | **B** | **Microkernel:** Isolasi kesalahan tinggi; kegagalan crash driver user space tidak menjatuhkan kernel inti. |
| **10** | **D** | **Stack:** Segmen memori untuk alokasi otomatis parameter fungsi, variabel lokal, dan return address (tumbuh ke bawah). |
| **11** | **A** | **State Transition:** Saat kuantum habis, proses Running dipotong dan dipindahkan kembali ke status **Ready**. |
| **12** | **8** | **Hitungan `fork()`:** $n=3$ pemanggilan tanpa if $\implies 2^n = 2^3 = \mathbf{8}$ proses total. Setiap proses mencetak 1 baris. |
| **13** | **3** | **Logika `fork() && fork()`:** Anak pada fork pertama menerima return `0` (false), sehingga short-circuit (tidak mengeksekusi fork kedua). Induk menerima PID (>0 / true), sehingga mengeksekusi fork kedua. Total = 1 induk + 1 anak pertama + 1 anak dari fork kedua = **3 proses**. |
| **14** | **10** | **Isolasi Memori (`Copy-on-Write`):** Ruang memori proses anak terpisah dari induk. Perubahan `val` di anak tidak mengubah nilai `val = 10` di proses induk. |
| **15** | **1-B, 2-A, 3-C** | Zombie = anak selesai, induk belum wait; Orphan = induk mati duluan sebelum anak; Init/systemd (PID 1) = pengadopsi anak terlantar. |
| **16** | **D** | **Ordinary Pipe:** Bersifat lokal satu mesin, unidirectional, dan mensyaratkan relasi parent-child. Yang bisa lintas jaringan adalah Windows Named Pipe. |
| **17** | **C** | **Thread Private:** Program Counter, Register Set, dan Stack adalah privat per thread. Segmen Data, Heap, dan File bersifat bersama. |
| **18** | **pthread_join** | **Pthreads API:** Fungsi `pthread_join(tid, NULL)` digunakan untuk sinkronisasi menunggu thread selesai. |
| **19** | **2.29** | **Hukum Amdahl:** $\text{Speedup} \le \frac{1}{0.25 + 0.75/4} = \frac{1}{0.25 + 0.1875} = \frac{1}{0.4375} \approx \mathbf{2.29\times}$. |
| **20** | **35** | **Overhead Paralel:** $\text{Total} = \frac{W}{n} + o = \frac{120}{4} + 5 = 30 + 5 = \mathbf{35\text{ ms}}$. |
| **21** | **50** | **Overhead Serial:** $\text{Total} = \frac{W}{n} + (n \times o) = \frac{120}{4} + (4 \times 5) = 30 + 20 = \mathbf{50\text{ ms}}$. |
| **22** | **17** | **Waiting Time FCFS:** $P_1=0, P_2=24, P_3=27$. Rata-rata = $(0 + 24 + 27)/3 = 51/3 = \mathbf{17\text{ ms}}$. |
| **23** | **3** | **Waiting Time SJF:** Urutan $P_2 \to P_3 \to P_1$. $P_2=0, P_3=3, P_1=6$. Rata-rata = $(0 + 3 + 6)/3 = 9/3 = \mathbf{3\text{ ms}}$. |
| **24** | **2** | **Little's Formula:** $n = \lambda \times W \implies W = \frac{n}{\lambda} = \frac{14}{7} = \mathbf{2\text{ detik}}$. |
| **25** | **B** | **Kuantum Round Robin:** Jika $q \to \infty$, tidak ada proses yang dipreempt $\implies$ setara **FCFS**. |
| **26** | **0.94** | **Utilisasi Real-Time:** $U = \frac{25}{50} + \frac{35}{80} = 0.5 + 0.4375 = 0.9375 \approx \mathbf{0.94}$. |
| **27** | **85** | **Timeline RM:** $P_2$ butuh 35 ms. Jalan di $[25,50]$ (25 ms, sisa 10). $P_1$ jalan $[50,75]$. $P_2$ lanjut $[75,85]$ (selesai di **85**, lewat deadline 80). |
| **28** | **400** | **Hyperperiod EDF:** $\text{KPK}(50, 80) = \mathbf{400}$. Pola kedatangan berulang setiap 400 satuan waktu. |
| **29** | **C** | **Bounded Waiting:** Menjamin batas antrean sehingga permohonan masuk CS tidak tertunda selamanya (mencegah starvation). |
| **30** | **-1** | **Tracing Semaphore:** Nilai awal = 2. 4 kali wait $\to 2 - 4 = -2$. 1 kali signal $\to -2 + 1 = \mathbf{-1}$. Ada 1 proses terblokir. |
| **31** | **1-C, 2-A, 3-B, 4-D** | Hold & Wait (minta di awal); Circular Wait (nomor linear menaik); No Preemption (lepas paksa); Mutual Exclusion (jadikan shareable). |
| **32** | **B** | **Analisis RAG:** Pada sistem single-instance resource, keberadaan siklus merupakan syarat perlu dan cukup terjadinya **Deadlock**. |
| **33** | **B** | **Jebakan Bounded-Buffer:** Menukar `wait(mutex)` sebelum `wait(empty)` saat buffer penuh menyebabkan produsen memegang lock sambil tidur $\implies$ **Deadlock**. |
