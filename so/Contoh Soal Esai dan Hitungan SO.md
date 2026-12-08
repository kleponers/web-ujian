# Panduan Soal Esai & Studi Kasus Hitungan UTS Sistem Operasi

Dokumen ini disusun sebagai panduan model jawaban esai dan penurunan hitungan matematis berstandar nilai penuh (A) untuk UTS Sistem Operasi di IPB.

---

## Bagian 1: Rumus Menjawab Soal Esai Teori

### Rumus DJCK (Untuk Soal Definisi, Jelaskan, & Bandingkan)
1. **D — Definisi:** Buka dengan satu kalimat definisi formal (cantumkan istilah bahasa Inggris baku dari buku Silberschatz).
2. **J — Jelaskan / Poin Kunci:** Uraikan menjadi poin-poin terstruktur bernomor atau tabel perbandingan.
3. **C — Contoh Riil:** Sebutkan contoh implementasi di sistem operasi modern (Linux, Windows, macOS, Android, POSIX, Chrome, Firefox).
4. **K — Kesimpulan / Sintesis:** Tutup dengan satu kalimat ringkasan yang menjawab inti pertanyaan.

---

## Bagian 2: 8 Model Soal Esai Khas UTS Beserta Model Jawaban Penuh

### Soal 1: Empat Komponen Sistem Komputer & Peran Ganda OS
**Soal:** Gambarkan struktur 4 komponen sistem komputer. Dari diagram tersebut, jelaskan dua fungsi utama sistem operasi dan mengapa OS disebut sebagai jembatan abstrak perangkat keras.

> **Model Jawaban:**
>
> **Diagram Struktur 4 Komponen:**
> ```text
> +-----------------------------------------------------------+
> |                           Users                           |
> |               User 1       User 2       User N            |
> +-----------------------------------------------------------+
> |                    Application Programs                   |
> |          Compiler    Assembler    Text Editor    DB       |
> +-----------------------------------------------------------+
> |                      Operating System                     |
> +-----------------------------------------------------------+
> |                      Computer Hardware                    |
> |                 CPU        Memory        I/O              |
> +-----------------------------------------------------------+
> ```
>
> **Dua Fungsi Utama Sistem Operasi:**
> 1. **Resource Allocator (Pengalokasi Sumber Daya):**
>    Sistem operasi bertindak sebagai pengelola sumber daya perangkat keras (siklus CPU, alokasi memori fisik, ruang penyimpanan disk, dan antrean I/O). Ketika beberapa program atau pengguna berjalan secara simultan (*concurrently*), OS mengalokasikan sumber daya tersebut secara adil (*fair*), proporsional, dan efisien guna mencegah monopoli dan konflik akses.
> 2. **Control Program (Program Pengontrol):**
>    Sistem operasi mengontrol dan mengawasi eksekusi program pengguna untuk mencegah terjadinya kesalahan fatal (*error prevention*) serta mengisolasi sistem dari upaya akses yang tidak sah atau merusak (*protection and security*).
>
> **Kesimpulan:**
> Sistem operasi disebut sebagai jembatan abstrak karena menyembunyikan instruksi tingkat rendah perangkat keras (*raw hardware instructions*) melalui antarmuka panggilan sistem (*system calls*), sehingga pengembang aplikasi dapat memanfaatkan fungsionalitas CPU, RAM, dan disk tanpa perlu memprogram register hardware secara manual.

---

### Soal 2: Siklus Pembuatan Proses oleh Shell
**Soal:** Jelaskan dan gambarkan alur sekuensial bagaimana program *command shell* membuat dan menjalankan proses baru di UNIX/Linux. Sebutkan seluruh *system call* yang terlibat beserta fungsinya.

> **Model Jawaban:**
>
> Ketika pengguna mengetikkan perintah (misal `ls -la`) pada terminal shell, eksekusi dilakukan melalui koordinasi 4 panggilan sistem:
>
> 1. `fork()`: Shell (proses induk) memanggil `fork()` untuk menduplikasi dirinya sendiri. Sistem operasi mengalokasikan PCB baru untuk proses anak (*child process*) yang memiliki salinan identik dari ruang alamat, variabel lingkungan, dan deskriptor berkas milik induk.
> 2. `exec()` (misal `execvp()` / `execve()`): Proses anak yang baru dibentuk memanggil `exec()`. Panggilan ini menimpa (*overwrite*) seluruh segmen memori (text, data, heap, stack) proses anak dengan citra biner dari program baru yang diminta (`/bin/ls`).
> 3. `wait()` (atau `waitpid()`): Sementara anak berjalan, proses shell induk memanggil `wait()`. Panggilan ini menangguhkan (*blocks*) proses induk hingga proses anak selesai dieksekusi, mencegah shell mencetak prompt masukan baru sebelum perintah selesai.
> 4. `exit()`: Ketika perintah anak selesai, proses anak memanggil `exit()`. Sistem operasi membersihkan seluruh memori anak dan mengembalikan status keluar (*exit status code*) kepada proses induk melalui sinyal `SIGCHLD`.
>
> **Bagan Sekuensial Eksekusi:**
> ```text
>        Shell Induk (Parent)                           Proses Anak (Child)
>      +----------------------+
>      | Menunggu input user  |
>      | Membaca perintah 'ls'|
>      | Panggil fork()       | -------------(Duplikasi)-------------> +-----------------------+
>      |                      |                                        | Memulai proses anak   |
>      | Panggil wait()       | <--- (Menunggu anak selesai) ---       | Panggil execvp("ls")  |
>      | [Status: BLOCKED]    |                                        | Eksekusi kode biner ls|
>      |                      |                                        | Selesai & exit(0)     |
>      | [Status: BANGUN]     | <------------- (Kirim exit code) ------+-----------------------+
>      | Cetak prompt input $ |                                               (Terminasi)
>      +----------------------+
> ```

---

### Soal 3: Komparasi Multiprocessing (Chrome) vs. Multithreading (Firefox)
**Soal:** Analisis arsitektur peramban web: bandingkan pendekatan *multiprocessing* (Google Chrome) dengan *multithreading* (Mozilla Firefox). Jelaskan persamaan, perbedaan, keuntungan, kerugian, dan kesimpulan arsitekturalnya!

> **Model Jawaban:**
>
> **1. Persamaan:**
> Keduanya dirancang untuk mencapai konkurensi, memaksimalkan responsivitas antarmuka visual (UI), dan mengisolasi pemrosesan halaman web modern yang kompleks pada komputer multicore.
>
> **2. Perbedaan Fundamental:**
> - **Google Chrome (Multiprocessing):** Setiap tab atau ekstensi dialokasikan ke dalam **proses mandiri terpisah**. Tiap proses memiliki ruang memori virtual, tabel halaman (*page tables*), dan PCB tersendiri.
> - **Mozilla Firefox (Multithreading):** Tab-tab berjalan sebagai **thread-thread** di dalam satu ruang alamat proses tunggal, di mana memori heap dan data dibagi bersama (*shared*).
>
> **3. Tabel Analisis Keuntungan & Kerugian:**
>
> | Parameter Evaluasi | Multiprocessing (Chrome) | Multithreading (Firefox) |
> |---|---|---|
> | **Isolasi Kegagalan (*Fault Tolerance*)** | **Unggul Mutlak.** Jika satu halaman mengalami *crash* atau *memory leak*, hanya tab tersebut yang mati. Tab lain dan jendela utama tetap stabil. | **Rentan.** Kesalahan fatal pada satu thread (seperti *segmentation fault*) dapat meruntuhkan seluruh aplikasi (*entire browser crashes*). |
> | **Konsumsi Memori (RAM)** | **Sangat Boros.** Setiap proses menduplikasi overhead struktur kernel dan pustaka dasar runtime. | **Sangat Hemat.** Seluruh tab berbagi memori kode dan heap secara implisit. |
> | **Overhead Alih Konteks (*Context Switch*)** | Lebih lambat; memerlukan alih konteks proses lengkap dan pembersihan cache TLB. | Sangat cepat; hanya memuat dan menyimpan register CPU dan pointer stack. |
> | **Mekanisme Komunikasi** | Memerlukan mekanisme IPC formal (*Inter-Process Communication* via pipes/sockets) yang memiliki latensi lebih tinggi. | Berbagi data langsung via variabel memori bersama dalam ruang alamat yang sama. |
>
> **Kesimpulan:**
> Google Chrome mengorbankan efisiensi memori (RAM) demi memprioritaskan **keamanan dan stabilitas sistem (isolasi kesalahan)**. Di era memori RAM komputer modern yang melimpah (>8 GB), pendekatan multiprocessing terbukti menjadi standar industri yang lebih disukai pengguna.

---

### Soal 4: Analisis Bahaya Race Condition pada Data Bersama
**Soal:** Jelaskan apa yang dimaksud dengan *Race Condition*. Berikan contoh riil tingkat instruksi register prosesor pada skenario Producer-Consumer dengan variabel bersama `counter = 5` yang menyebabkan inkonsistensi data.

> **Model Jawaban:**
>
> **Definisi:**
> **Race Condition** adalah situasi di mana beberapa proses atau thread mengakses dan memanipulasi data bersama (*shared data*) secara konkuren, di mana hasil akhir eksekusi bergantung pada urutan waktu yang tidak pasti dari instruksi-instruksi yang dieksekusi.
>
> **Contoh Penurunan Instruksi Mesin:**
> Tinjau variabel bersama `counter` dengan nilai awal $5$.
> - Producer menambahkan counter: `counter = counter + 1`
> - Consumer mengurangkan counter: `counter = counter - 1`
>
> Pada tingkat arsitektur CPU, operasi tingkat tinggi tersebut dipecah menjadi 3 instruksi mesin atomik:
>
> *Instruksi Producer:*
> 1. `register1 = counter`
> 2. `register1 = register1 + 1`
> 3. `counter = register1`
>
> *Instruksi Consumer:*
> 1. `register2 = counter`
> 2. `register2 = register2 - 1`
> 3. `counter = register2`
>
> **Skenario Interleaving Eksekusi:**
> Jika sistem operasi berbasis preemptive melakukan alih konteks di tengah eksekusi:
> * $T_0$: Producer mengeksekusi `register1 = counter` $\to$ `register1 = 5`
> * $T_1$: Producer mengeksekusi `register1 = register1 + 1` $\to$ `register1 = 6`
> * *(Terjadi Preemption / Context Switch ke Consumer)*
> * $T_2$: Consumer mengeksekusi `register2 = counter` $\to$ `register2 = 5`
> * $T_3$: Consumer mengeksekusi `register2 = register2 - 1` $\to$ `register2 = 4`
> * *(Terjadi Preemption / Context Switch kembali ke Producer)*
> * $T_4$: Producer mengeksekusi `counter = register1` $\to$ `counter = 6`
> * *(Context Switch kembali ke Consumer)*
> * $T_5$: Consumer mengeksekusi `counter = register2` $\to$ `counter = 4`
>
> **Hasil Akhir & Analisis:**
> Nilai akhir variabel `counter` menjadi **4** (atau **6** jika $T_4$ dan $T_5$ dibalik), padahal nilai yang benar setelah satu penambahan dan satu pengurangan adalah tetap **5**. Inkonsistensi data ini membuktikan bahwa akses ke *critical section* wajib dilindungi oleh mekanisme saling mengeluarkan (**Mutual Exclusion**).

---

### Soal 5: Analisis Hukum Amdahl & Batas Asimtotik
**Soal:** Sebuah aplikasi memiliki komponen komputasi serial sebesar 20% dan komponen paralel sebesar 80%. (a) Hitung peningkatan kecepatan (*speedup*) jika aplikasi dijalankan pada sistem 4 core dan 8 core. (b) Hitung batas maksimum peningkatan kecepatan teoritis jika jumlah core ditambah hingga tak berhingga ($N \to \infty$). Jelaskan implikasi hukum ini bagi perancang perangkat lunak!

> **Model Jawaban:**
>
> Rumus Hukum Amdahl:
> $$\text{speedup} \le \frac{1}{S + \frac{1-S}{N}}$$
> Diketahui: Porsi Serial $S = 0{,}20$, Porsi Paralel $1 - S = 0{,}80$.
>
> **(a) Perhitungan Speedup:**
> * Untuk $N = 4$ core:
>   $$\text{speedup} \le \frac{1}{0{,}20 + \frac{0{,}80}{4}} = \frac{1}{0{,}20 + 0{,}20} = \frac{1}{0{,}40} = \mathbf{2{,}5\times}$$
> * Untuk $N = 8$ core:
>   $$\text{speedup} \le \frac{1}{0{,}20 + \frac{0{,}80}{8}} = \frac{1}{0{,}20 + 0{,}10} = \frac{1}{0{,}30} \approx \mathbf{3{,}33\times}$$
>
> **(b) Batas Asimtotik ($N \to \infty$):**
> $$\lim_{N \to \infty} \text{speedup} = \frac{1}{S} = \frac{1}{0{,}20} = \mathbf{5\times}$$
>
> **Implikasi bagi Perancang Perangkat Lunak:**
> Penambahan jumlah prosesor perangkat keras memiliki batas hasil yang menurun (*diminishing returns*). Berapapun banyaknya core yang ditambahkan (bahkan jika dipasang 1.000 core), aplikasi dengan porsi serial 20% **tidak akan pernah bisa berjalan lebih cepat dari 5 kali lipat**. Kunci utama peningkatan performa komputasi terletak pada rekayasa algoritma untuk memperkecil porsi serial ($S$).

---

## Bagian 3: Panduan & Langkah Penyelesaian Soal Hitungan Penjadwalan

### Checklist Menghitung Gantt Chart Penjadwalan CPU
1. **Periksa Waktu Kedatangan (*Arrival Time*):**
   - Jika semua proses tiba di $t=0$, urutan awal siap ditentukan oleh aturan algoritma atau urutan penulisan soal.
   - Jika proses tiba pada waktu berbeda ($t > 0$), buat catatan proses mana saja yang telah berada di *Ready Queue* pada setiap titik waktu $t$.
2. **Hitung Metrik Evaluasi Waktu:**
   - **Waktu Selesai ($C_i$ / Completion Time):** Waktu tepat saat proses menyelesaikan seluruh burst-nya di Gantt chart.
   - **Turnaround Time ($TAT$):** Durasi sejak proses tiba hingga tuntas:
     $$TAT_i = C_i - A_i$$
   - **Waiting Time ($WT$):** Waktu tunggu di antrean siap:
     $$WT_i = TAT_i - BT_i \quad \text{atau} \quad WT_i = \sum \text{interval di luar eksekusi}$$
   - **Average Waiting Time (AWT):**
     $$\text{AWT} = \frac{\sum_{i=1}^n WT_i}{n}$$

---

### Kasus Hitungan Real-Time Scheduling: Rate Monotonic (RMS) vs. Earliest Deadline First (EDF)

Diberikan dua tugas periodik:
- $T_1$: Periode $p_1 = 50$, Burst $t_1 = 25$
- $T_2$: Periode $p_2 = 75$, Burst $t_2 = 30$

#### 1. Uji Kelayakan Utilisasi CPU
$$U = \frac{t_1}{p_1} + \frac{t_2}{p_2} = \frac{25}{50} + \frac{30}{75} = 0{,}50 + 0{,}40 = \mathbf{0{,}90\text{ (90\%)}}$$

#### 2. Evaluasi Rate-Monotonic Scheduling (RMS)
- Aturan RMS: Prioritas statis berdasarkan periode terkecil $\implies p_1 (50) < p_2 (75) \implies \text{Prioritas } T_1 > T_2$.
- Uji Batas Teoretis ($n=2$):
  $$U_{\text{bound}} = 2(2^{1/2} - 1) = 2(1{,}414 - 1) = 0{,}828\text{ (82{,}8\%)}$$
  Karena $U = 90\% > 82{,}8\%$, RMS **tidak dijamin sukses**.
- Gantt Chart:
  - $0 \to 25$: $T_1$ jalan sampai selesai.
  - $25 \to 50$: $T_2$ jalan (baru berjalan 25 ms, sisa 5 ms).
  - $t=50$: $T_1$ periode 2 tiba. Karena prioritas $T_1 > T_2$, **$T_1$ memotong $T_2$**.
  - $50 \to 75$: $T_1$ jalan sampai selesai di $t=75$.
  - **$t=75$:** Deadline periode 1 $T_2$ tercapai! Namun $T_2$ baru menerima 25 ms dari kebutuhan 30 ms.
  - **Kesimpulan:** $T_2$ mengalami **Deadline Miss** pada $t=75$. RMS gagal!

#### 3. Evaluasi Earliest-Deadline-First (EDF)
- Aturan EDF: Prioritas dinamis berdasarkan deadline absolut terdekat.
- Batas Kelayakan EDF: $U \le 1{,}0$ (100%). Karena $U = 90\% \le 100\%$, EDF **pasti berhasil**!
- Gantt Chart:
  - $0 \to 25$: Deadline $T_1 = 50$, $T_2 = 75 \implies T_1$ jalan sampai selesai di 25.
  - $25 \to 50$: $T_2$ jalan (deadline 75).
  - $t=50$: $T_1$ periode 2 tiba dengan **Deadline = 100**. Deadline aktif $T_2$ adalah **75**. Karena $75 < 100$, deadline $T_2$ lebih dekat $\implies$ **$T_2$ TIDAK dipotong dan lanjut jalan $50 \to 55$ (selesai)!**
  - $55 \to 80$: $T_1$ periode 2 (deadline 100) jalan sampai selesai di 80.
  - Semua deadline terpenuhi dengan sempurna!

---

## Bagian 4: Model Hitungan Tambahan Sesuai Kisi-Kisi UTS KOM1313 2026

### Soal 6: Hitungan Algoritma Banker (Deadlock Avoidance)

**Skenario Soal:**  
Diketahui sistem dengan 5 proses ($P_0, P_1, P_2, P_3, P_4$) dan 3 tipe sumber daya ($A, B, C$). Total instansi sumber daya yang dimiliki sistem adalah $A=10, B=5, C=7$.

Tabel alokasi saat ini ($T_0$):

| Proses | Allocation ($A, B, C$) | Max ($A, B, C$) | Available ($A, B, C$) |
|:---:|:---:|:---:|:---:|
| $P_0$ | 0 1 0 | 7 5 3 | **3 3 2** |
| $P_1$ | 2 0 0 | 3 2 2 | |
| $P_2$ | 3 0 2 | 9 0 2 | |
| $P_3$ | 2 1 1 | 2 2 2 | |
| $P_4$ | 0 0 2 | 4 3 3 | |

**Pertanyaan:**
1. Hitung matriks $\text{Need}$.
2. Buktikan apakah sistem berada dalam *Safe State* dan tentukan urutan prosesnya (*Safe Sequence*).
3. Jika proses $P_1$ mengajukan permintaan $\text{Request}_1 = (1, 0, 2)$, apakah permintaan tersebut dapat langsung dikabulkan?

**Model Jawaban & Langkah Pengerjaan:**

#### 1. Menghitung Matriks Need ($\text{Need} = \text{Max} - \text{Allocation}$)
* $\text{Need}(P_0) = (7, 5, 3) - (0, 1, 0) = \mathbf{(7, 4, 3)}$
* $\text{Need}(P_1) = (3, 2, 2) - (2, 0, 0) = \mathbf{(1, 2, 2)}$
* $\text{Need}(P_2) = (9, 0, 2) - (3, 0, 2) = \mathbf{(6, 0, 0)}$
* $\text{Need}(P_3) = (2, 2, 2) - (2, 1, 1) = \mathbf{(0, 1, 1)}$
* $\text{Need}(P_4) = (4, 3, 3) - (0, 0, 2) = \mathbf{(4, 3, 1)}$

#### 2. Menjalankan Safety Algorithm
* **Inisialisasi:** $\text{Work} = (3, 3, 2)$, seluruh $\text{Finish}[i] = \text{false}$.
* Cek $P_0$: $\text{Need}(P_0) = (7, 4, 3) \le (3, 3, 2)$? **SALAH** (lewatkan dulu).
* Cek $P_1$: $\text{Need}(P_1) = (1, 2, 2) \le (3, 3, 2)$? **BENAR**.
  * $P_1$ dieksekusi: $\text{Work} = (3, 3, 2) + (2, 0, 0) = \mathbf{(5, 3, 2)}$, $\text{Finish}[P_1] = \text{true}$.
* Cek $P_2$: $\text{Need}(P_2) = (6, 0, 0) \le (5, 3, 2)$? **SALAH** (lewatkan).
* Cek $P_3$: $\text{Need}(P_3) = (0, 1, 1) \le (5, 3, 2)$? **BENAR**.
  * $P_3$ dieksekusi: $\text{Work} = (5, 3, 2) + (2, 1, 1) = \mathbf{(7, 4, 3)}$, $\text{Finish}[P_3] = \text{true}$.
* Cek $P_4$: $\text{Need}(P_4) = (4, 3, 1) \le (7, 4, 3)$? **BENAR**.
  * $P_4$ dieksekusi: $\text{Work} = (7, 4, 3) + (0, 0, 2) = \mathbf{(7, 4, 5)}$, $\text{Finish}[P_4] = \text{true}$.
* Evaluasi ulang proses yang belum selesai:
  * Cek $P_0$: $\text{Need}(P_0) = (7, 4, 3) \le (7, 4, 5)$? **BENAR**.
    * $P_0$ dieksekusi: $\text{Work} = (7, 4, 3) + (0, 1, 0) = \mathbf{(7, 5, 5)}$, $\text{Finish}[P_0] = \text{true}$.
  * Cek $P_2$: $\text{Need}(P_2) = (6, 0, 0) \le (7, 5, 5)$? **BENAR**.
    * $P_2$ dieksekusi: $\text{Work} = (7, 5, 5) + (3, 0, 2) = \mathbf{(10, 5, 7)}$, $\text{Finish}[P_2] = \text{true}$.
* **Kesimpulan:** Seluruh proses selesai ($\text{Finish} = \text{true}$). Sistem berada dalam **SAFE STATE** dengan Safe Sequence:  
  $$\mathbf{\langle P_1, P_3, P_4, P_0, P_2 \rangle}$$

#### 3. Evaluasi Permintaan $P_1$: $\text{Request}_1 = (1, 0, 2)$
1. Uji batas kebutuhan: $\text{Request}_1 (1, 0, 2) \le \text{Need}_1 (1, 2, 2)$ $\to$ **Valid**.
2. Uji ketersediaan: $\text{Request}_1 (1, 0, 2) \le \text{Available} (3, 3, 2)$ $\to$ **Tersedia**.
3. Simulasi alokasi semu:
   * $\text{Available}' = (3, 3, 2) - (1, 0, 2) = \mathbf{(2, 3, 0)}$
   * $\text{Allocation}_1' = (2, 0, 0) + (1, 0, 2) = \mathbf{(3, 0, 2)}$
   * $\text{Need}_1' = (1, 2, 2) - (1, 0, 2) = \mathbf{(0, 2, 0)}$
4. Uji Safety Algorithm:
   * Dengan $\text{Work} = (2, 3, 0)$, kita periksa $P_1$: $\text{Need}_1' = (0, 2, 0) \le (2, 3, 0)$ $\to$ **BENAR**!
   * $P_1$ selesai: $\text{Work} = (2, 3, 0) + (3, 0, 2) = (5, 3, 2)$. Keadaan kembali identik dengan langkah 2 di atas.
   * Karena masih menghasilkan *Safe Sequence* ($\langle P_1, P_3, P_4, P_0, P_2 \rangle$), maka **Permintaan $P_1$ DAPAT LANGSUNG DIKABULKAN**.

---

### Soal 7: Menelusuri Eksekusi dan Keluaran Kode `fork()`

**Potongan Kode:**
```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    int x = 10;
    pid_t pid = fork();

    if (pid == 0) {
        x += 5;
        printf("ANAK: x = %d\n", x);
    } else if (pid > 0) {
        wait(NULL);
        x -= 3;
        printf("INDUK: x = %d\n", x);
    }
    return 0;
}
```

**Pertanyaan:**
1. Apa keluaran persis dari program di atas?
2. Mengapa nilai `x` pada proses induk tidak terpengaruh oleh penambahan yang dilakukan di proses anak?

**Model Jawaban:**
1. **Keluaran Program:**
   ```
   ANAK: x = 15
   INDUK: x = 7
   ```
   *(Urutan dijamin pasti karena induk memanggil `wait(NULL)`, sehingga baris ANAK selesai terlebih dahulu sebelum baris INDUK).*
2. **Penjelasan Konseptual:**
   Meskipun fungsi `fork()` menduplikasi ruang memori proses induk untuk anak, sistem operasi menerapkan isolasi ruang alamat (*address space isolation*) menggunakan mekanisme *Copy-on-Write*. Variabel `x` di dalam proses anak berada pada halaman memori fisik yang berbeda dari variabel `x` milik induk. Oleh karena itu, operasi `x += 5` hanya mengubah memori lokal proses anak, sedangkan nilai awal `x` pada induk tetap 10, yang kemudian dikurangi 3 menjadi 7.

> **Tabel Jebakan Logika `fork()` Ujian IPB:**
> - `fork(); fork(); fork();` $\to$ **8 proses** ($2^3$).
> - `if (fork() == 0) fork();` $\to$ **3 proses** (hanya anak yang mengeksekusi fork kedua).
> - `fork() && fork();` $\to$ **3 proses** (pada anak, return fork pertama adalah `0` / false, sehingga operasi `&&` langsung berhenti / short-circuit; fork kedua hanya dijalankan di induk!).
> - `fork() || fork();` $\to$ **3 proses** (pada induk, return fork pertama adalah PID anak / true, sehingga operasi `||` langsung berhenti / short-circuit; fork kedua hanya dijalankan di anak!).

---

### Soal 8: Menelusuri Nilai dan Antrean Semaphore

**Skenario:**  
Sebuah counting semaphore $S$ diinisialisasi dengan nilai $S = 2$. Tiga proses ($P_1, P_2, P_3$) mengeksekusi operasi berikut secara berurutan:
1. $T_1$: $P_1$ mengeksekusi `wait(S)`
2. $T_2$: $P_2$ mengeksekusi `wait(S)`
3. $T_3$: $P_3$ mengeksekusi `wait(S)`
4. $T_4$: $P_1$ mengeksekusi `signal(S)`

**Pertanyaan:**  
Tuliskan nilai $S$ dan status proses yang berjalan/terblokir pada setiap langkah waktu!

**Model Jawaban:**

| Waktu | Operasi | Nilai $S$ | Status Proses | Antrean Semaphore (*Waiting List*) |
|:---:|:---:|:---:|---|:---:|
| $T_0$ | Inisialisasi | $2$ | Semua proses belum memanggil semaphore | Kosong |
| $T_1$ | $P_1$ memanggil `wait(S)` | $1$ | $P_1$ berhasil lewat dan masuk Critical Section | Kosong |
| $T_2$ | $P_2$ memanggil `wait(S)` | $0$ | $P_2$ berhasil lewat dan masuk Critical Section | Kosong |
| $T_3$ | $P_3$ memanggil `wait(S)` | $-1$ | $S < 0 \implies P_3$ **terblokir** (*blocked/waiting*) | $[P_3]$ |
| $T_4$ | $P_1$ memanggil `signal(S)` | $0$ | $S \le 0 \implies P_3$ **dibangunkan** (*unblocked*) ke Ready | Kosong |

> **Catatan Ujian:** Ketika nilai semaphore bernilai negatif ($-k$), besaran mutlaknya selalu menunjukkan bahwa ada tepat $k$ proses yang sedang antre terblokir di memori kernel.

---

### Soal 9: Hitungan Overhead Pembuatan Thread (Paralel vs Serial)

**Skenario Soal:**  
Sebuah tugas pemrosesan matriks membutuhkan waktu total $T = 200\text{ ms}$ jika dijalankan secara serial pada single-core. Untuk mempercepat komputasi, tugas tersebut dibagi rata ke dalam $n = 5$ thread pada sistem multi-core. Diketahui bahwa pembuatan setiap thread memerlukan *overhead* sebesar $o = 4\text{ ms}$.

**Pertanyaan:**
1. Hitung waktu total penyelesaian jika thread dibuat secara **paralel (bersamaan)**!
2. Hitung waktu total penyelesaian jika thread dibuat secara **serial (satu per satu)**!
3. Berapa *speedup* yang diperoleh pada masing-masing kasus dibandingkan eksekusi sekuensial? (Gunakan titik untuk desimal).

**Model Jawaban:**
* Waktu pemrosesan murni per thread: $\frac{T}{n} = \frac{200\text{ ms}}{5} = 40\text{ ms}$.

#### 1. Thread Dibuat Secara Paralel:
$$\text{Waktu Total}_{\text{paralel}} = \frac{T}{n} + o = 40 + 4 = \mathbf{44\text{ ms}}$$
$$\text{Speedup}_{\text{paralel}} = \frac{200}{44} \approx \mathbf{4.55\times}$$

#### 2. Thread Dibuat Secara Serial:
$$\text{Waktu Total}_{\text{serial}} = \frac{T}{n} + (n \times o) = 40 + (5 \times 4) = 40 + 20 = \mathbf{60\text{ ms}}$$
$$\text{Speedup}_{\text{serial}} = \frac{200}{60} \approx \mathbf{3.33\times}$$

---

### Soal 10: Evaluasi Desain Sistem Operasi

**Skenario Pertanyaan:**
1. Mengapa sistem operasi modern (seperti Linux dan Windows) lebih memilih model thread **One-to-One** daripada **Many-to-One**?
2. Dalam perancangan algoritma Round Robin, faktor apa yang menjadi pertimbangan utama dalam memilih besaran *time quantum* ($q$)?

**Model Jawaban:**
1. **Evaluasi Model Thread:**
   * Pada model *Many-to-One*, banyak user thread dipetakan ke 1 kernel thread. Jika satu user thread memanggil *blocking system call* (misal membaca disk), **seluruh proses akan terblokir**. Selain itu, model ini tidak dapat memanfaatkan arsitektur *multicore* secara paralel.
   * Model *One-to-One* memetakan setiap user thread langsung ke 1 kernel thread independen. Jika satu thread terblokir, thread lain tetap dapat berjalan bebas, dan thread-thread tersebut dapat dieksekusi secara simultan pada banyak core CPU fisik.
2. **Evaluasi Time Quantum ($q$) pada Round Robin:**
   * Jika $q$ **terlalu besar**, algoritma RR terdegradasi menjadi **FCFS**, di mana proses pendek akan menderita waktu tunggu lama akibat *Convoy Effect*.
   * Jika $q$ **terlalu kecil**, terjadi terlalu banyak pergantian proses (*context switches*), di mana overhead penyimpanan dan pemuatan register membuang mayoritas kapasitas komputasi CPU.
   * **Rekomendasi Desain:** Besaran $q$ harus diatur sedemikian rupa sehingga **sekitar 80% dari CPU bursts** dalam sistem dapat selesai dalam satu kuantum waktu tunggal.

---

### Soal 11: Little's Formula & Priority Inversion

**Skenario Pertanyaan:**
1. Dalam suatu sistem server web, permintaan pengguna tiba dengan laju rata-rata $\lambda = 7$ permintaan per detik. Pengukuran antrean menunjukkan rata-rata panjang antrean di memori adalah $n = 14$ permintaan. Menggunakan **Little's Formula**, berapakah rata-rata waktu tunggu ($W$) satu permintaan di sistem tersebut?
2. Jelaskan fenomena **Priority Inversion** pada sistem operasi, dan bagaimana mekanisme **Priority-Inheritance Protocol** dapat menyelesaikannya!

**Model Jawaban:**
1. **Perhitungan Little's Formula:**
   $$\mathbf{n = \lambda \times W}$$
   $$\implies W = \frac{n}{\lambda} = \frac{14}{7} = \mathbf{2\text{ detik}}.$$
   *(Little's formula berlaku universal untuk sembarang algoritma penjadwalan dan distribusi kedatangan).*
2. **Analisis Priority Inversion & Solusinya:**
   * **Fenomena Priority Inversion:**  
     Terjadi ketika proses berprioritas tinggi ($P_H$) tertunda karena membutuhkan kunci sumber daya (*lock*) yang sedang dipegang oleh proses berprioritas rendah ($P_L$). Keadaan bertambah parah jika ada proses berprioritas menengah ($P_M$) yang tidak membutuhkan lock tersebut tetapi mem-preempt $P_L$ dari CPU. Akibatnya, $P_H$ secara tidak langsung tertahan oleh $P_M$, membalik prinsip prioritas sistem.
   * **Solusi: Priority-Inheritance Protocol:**  
     Ketika $P_H$ mencoba mengakses lock yang sedang dipegang oleh $P_L$, sistem operasi secara otomatis menaikkan prioritas $P_L$ untuk sementara waktu menyamai prioritas $P_H$. Dengan prioritas tinggi ini, $P_L$ tidak dapat di-preempt oleh $P_M$, sehingga $P_L$ dapat menyelesaikan *critical section*-nya dengan cepat dan melepaskan lock. Segera setelah lock dilepaskan, prioritas $P_L$ dikembalikan ke asalnya, dan $P_H$ dapat langsung memperoleh lock dan melanjutkan eksekusi.

