# Materi 4: Arsitektur Thread dan Konkurensi dalam Sistem Operasi Modern

---

## 1. Fondasi Threading: Konsep Dasar, Motivasi, dan Arsitektur Proses

Dalam evolusi arsitektur sistem komputasi modern, thread telah menjadi abstraksi mendasar untuk mengelola unit eksekusi di dalam sistem operasi. Pergeseran paradigma dari pemrosesan berbasis proses tunggal (*single-threaded process*) menuju pemrosesan multithread (*multithreaded process*) didorong oleh kebutuhan mendesak akan efisiensi alokasi sumber daya dan peningkatan responsivitas aplikasi.

### 1.1 Anatomi Thread vs. Proses

Thread didefinisikan sebagai **unit dasar dari pemanfaatan CPU (*basic unit of CPU utilization*)**. Sebuah thread memiliki komponen eksekusi independen, tetapi secara bersamaan berbagi sumber daya ekosistem proses induknya dengan thread lain:

| Komponen Independen Thread (*Thread-Specific*) | Komponen Dibagikan (*Shared Process Resources*) |
|---|---|
| **CPU Registers** (Konteks eksekusi CPU saat aktif/diinterupsi) | **Code** (Instruksi program biner yang dieksekusi) |
| **Program Counter / PC** (Menunjuk alamat instruksi berikutnya) | **Data** (Variabel global, data statis, dan memori heap teralokasi) |
| **Stack** (Variabel lokal, frame parameter fungsi, return address) | **Files & I/O** (Berkas sistem terbuka dan deskriptor jaringan) |

#### Heavy-Weight Process vs. Light-Weight Thread:
* **Pembuatan Proses (*Heavy-Weight*):** Kernel harus mengalokasikan ruang alamat memori virtual (*virtual memory space*) baru, membangun PCB lengkap, menginisialisasi tabel halaman (*page tables*), dan deskriptor berkas. Alihan konteks proses memerlukan pembersihan *Translation Lookaside Buffer* (TLB).
* **Pembuatan Thread (*Light-Weight*):** Thread baru tidak memerlukan ruang alamat baru; ia cukup mengalokasikan segmen *stack* tersendiri dan register konteks (termasuk PC), sementara ruang alamat memori dan berkas tetap menggunakan milik proses induk. Akibatnya, pembuatan dan pergantian thread (*thread switching*) jauh lebih cepat dan hemat daya komputasi.

### 1.2 Motivasi Arsitektur Server Multithreaded

Aplikasi modern membagi beban kerjanya ke thread-thread khusus: *update display*, *fetch data*, *spell checking*, dan *network request handling*.

Pada arsitektur server (misalnya Web Server):
```text
[Client] ---> (1) Kirim Request ---> [Server] ---> (2) Buat Thread Baru ---> [Thread Worker Melayani Client]
                                        |
                                        +--- (3) Kembali Mendengarkan Permintaan Baru (Non-blocking)
```
1. Client mengirim permintaan (*request*) jaringan ke server.
2. Server membuat thread baru (*create new thread*) khusus untuk melayani client tersebut.
3. Server langsung kembali mendengarkan (*resume listening*) permintaan client lainnya tanpa terhenti (*blocked*).

### 1.3 Empat Manfaat Utama Multithreading

1. **Responsiveness:** Aplikasi tetap responsif terhadap input pengguna (UI) meskipun sebagian proses sedang menunggu I/O atau memproses tugas komputasi berat di latar belakang (*background*).
2. **Resource Sharing:** Thread secara alami berbagi memori kode dan data dari proses induknya tanpa memerlukan overhead mekanisme IPC (*shared memory* atau *message passing*).
3. **Economy:** Alokasi memori dan alihan konteks thread jauh lebih murah (*cheaper*) dibandingkan alih konteks proses.
4. **Scalability:** Mampu memaksimalkan arsitektur *multicore* fisik, di mana thread-thread dapat berjalan sejajar secara simultan di core prosesor yang berbeda.

---

## 2. Pemrograman Multicore: Konkurensi, Paralelisme, dan Hukum Amdahl

### 2.1 Distingsi Konkurensi vs. Paralelisme

* **Konkurensi (*Concurrency*):** Kemampuan sistem untuk mendukung lebih dari satu tugas yang **membuat kemajuan (*making progress*)** dalam rentang waktu tertentu. Pada sistem *single-core*, konkurensi diwujudkan melalui penjadwalan alih tugas bergantian yang cepat (*interleaving*).
* **Paralelisme (*Parallelism*):** Kemampuan sistem untuk mengeksekusi lebih dari satu tugas **secara bersamaan persis (*simultaneously*)** pada instan waktu fisik yang sama. Paralelisme **mensyaratkan perangkat keras multi-core**.

```text
Eksekusi Konkuren pada Single-Core (Interleaving):
            --------------------------------------------------> Waktu (Time)
Single Core: | T1 | T2 | T3 | T4 | T1 | T2 | T3 | T4 | T1 | ...

Eksekusi Paralel pada Multi-Core (Simultaneous):
            --------------------------------------------------> Waktu (Time)
Core 1:     |   T1   |   T3   |   T1   |   T3   |   T1   | ...
Core 2:     |   T2   |   T4   |   T2   |   T4   |   T2   | ...
```

### 2.2 Jenis Paralelisme & 5 Tantangan Pemrograman
* **Data Parallelism:** Distribusi subset data yang sama ke beberapa core; operasi komputasi identik dijalankan paralel pada tiap porsi data.
* **Task Parallelism:** Distribusi thread-thread unik ke beberapa core; tiap thread mengeksekusi fungsi/tugas yang berbeda secara independen.

#### Lima Tantangan Pemrograman Multicore:
1. *Dividing activities:* Membagi program menjadi tugas-tugas independen yang modular.
2. *Balance:* Memastikan beban kerja terbagi seimbang di seluruh core.
3. *Data splitting:* Membagi struktur data agar pas diakses thread di core terpisah.
4. *Data dependency:* Mengelola sinkronisasi ketergantungan data agar bebas dari *race condition*.
5. *Testing and debugging:* Menguji jalur eksekusi konkuren yang bersifat non-deterministik.

### 2.3 Analisis Kinerja Matematis: Hukum Amdahl (*Amdahl's Law*)

Hukum Amdahl menghitung batas teoritis peningkatan kecepatan (*speedup*) maksimal dari penambahan core prosesor ($N$) pada program yang memiliki porsi serial ($S$) dan porsi paralel ($1-S$):

$$\text{speedup} \le \frac{1}{S + \frac{1-S}{N}}$$

* $S$: Proporsi program yang wajib dieksekusi secara serial ($0 \le S \le 1$).
* $1-S$: Proporsi program yang dapat diparalelkan.
* $N$: Jumlah core pemroses perangkat keras.

#### Contoh Hitungan Studi Kasus:
Jika aplikasi memiliki porsi paralel 75% ($1-S = 0{,}75$) dan porsi serial 25% ($S = 0{,}25$), speedup pada sistem 2 core ($N = 2$) adalah:
$$\text{speedup} \le \frac{1}{0{,}25 + \frac{0{,}75}{2}} = \frac{1}{0{,}25 + 0{,}375} = \frac{1}{0{,}625} = 1{,}6\times$$

#### Batas Asimtotik ($N \to \infty$):
Jika jumlah core ditambah hingga tak terhingga ($N \to \infty$), suku $\frac{1-S}{N} \to 0$, sehingga:
$$\lim_{N \to \infty} \text{speedup} = \frac{1}{S}$$

* Jika porsi serial $50\%$ ($S = 0{,}50$) $\to$ batas speedup maksimal **hanya $2\times$**, berapapun jumlah core yang ditambah.
* Jika porsi serial $10\%$ ($S = 0{,}10$) $\to$ batas speedup maksimal adalah **$10\times$**.
* Jika porsi serial $5\%$ ($S = 0{,}05$) $\to$ batas speedup maksimal terkunci di **$20\times$**.

> **Kesimpulan Kritis:** Porsi serial ($S$) dari sebuah program merupakan *bottleneck* mutlak. Penambahan ratusan core fisik akan mengalami *diminishing returns* drastis apabila bagian serial program tidak diminimalkan.

---

## 3. Model Threading, Pustaka Thread, dan Implicit Threading (GCD)

### 3.1 User Threads vs. Kernel Threads
* **User Threads:** Dikelola sepenuhnya di tingkat pengguna oleh pustaka thread tanpa campur tangan kernel. Operasi pembuatan dan alihan konteks berlangsung cepat di *user space*.
  * Tiga Pustaka Thread Utama:
    1. **POSIX Pthreads:** Standar API ekstensi untuk UNIX/Linux.
    2. **Windows threads:** Pustaka native sistem operasi Windows.
    3. **Java threads:** API manajemen thread pada Java Virtual Machine (JVM).
* **Kernel Threads:** Dikelola, didukung, dan dijadwalkan langsung oleh kernel sistem operasi. Hampir seluruh OS modern (Linux, Windows, macOS, Android, iOS) mendukung kernel threads secara native.

### 3.2 Implicit Threading dan Apple Grand Central Dispatch (GCD)

Pada arsitektur *multicore* masif, pembuatan thread manual (*explicit threading*) sangat rentan kesalahan (*error-prone*). Sistem modern beralih ke **Implicit Threading**: pengembang cukup mendefinisikan tugas (*tasks*), sedangkan pembuatan thread, penjadwalan, dan penyeimbangan beban di dalam *thread pool* ditangani otomatis oleh kompilator dan pustaka runtime.

Teknologi Implicit Threading unggulan Apple pada macOS dan iOS adalah **Grand Central Dispatch (GCD)**:
* **Sintaksis Block:** GCD mengisolasi unit kerja ke dalam struktur *block* menggunakan tanda `^{ }`:
  ```c
  ^{ printf("I am a block"); }
  ```
* **Dispatch Queue:** Blok tugas dimasukkan ke dalam antrean *dispatch queue* untuk dialokasikan otomatis ke *thread pool* kernel.

#### Tipe Dispatch Queue pada GCD:
1. **Serial Queue (Main Queue):** Blok dieksekusi ketat secara **FIFO (First-In, First-Out)** satu per satu. Setiap proses memiliki satu *main queue* default.
2. **Concurrent Queue:** Blok dikeluarkan secara FIFO, namun beberapa tugas dapat dieksekusi secara **bersamaan (konkuren)** tergantung ketersediaan core.
   * Empat Antrean Sistem Berdasarkan Kelas **Quality of Service (QoS)**:
     * **User-Interactive:** Prioritas tertinggi; untuk UI dan animasi visual guna responsivitas instan.
     * **User-Initiated:** Tugas yang diprakarsai pengguna dan butuh respons cepat (misal: membuka dokumen).
     * **Utility:** Tugas komputasi jangka panjang yang tidak menghalangi aksi pengguna (misal: unduh berkas besar).
     * **Background:** Prioritas terendah; tugas tidak terlihat dan tidak sensitif waktu (misal: indexing, backup otomatis).

---

## 4. Isu-Isu Pengelolaan Thread: Penanganan Sinyal (*Signal Handling*)

Dalam sistem operasi UNIX, **Sinyal (*Signal*)** adalah mekanisme pemberitahuan asinkron kepada proses bahwa suatu kejadian tertentu telah terjadi (pelanggaran memori, pembagian nol, interupsi pengguna).

### 4.1 Siklus Hidup Sinyal
1. **Signal Generation:** Sinyal dihasilkan oleh kejadian hardware (trap) atau software (`kill`).
2. **Signal Delivery:** Kernel mengirimkan sinyal ke proses target.
3. **Signal Handling:** Ditangani oleh:
   * *Default Handler:* Tindakan bawaan kernel (misal: hentikan proses, cetak *core dump*).
   * *User-Defined Handler:* Rutin kustom yang ditulis pengembang untuk menimpa (*override*) aksi default.

### 4.2 Empat Strategi Pengiriman Sinyal pada Aplikasi Multithreaded
Ketika sebuah proses multithread menerima sinyal, kernel dapat memilih:
1. **Kirim sinyal ke thread spesifik tujuan:** Khusus sinyal sinkron (*synchronous*) akibat kesalahan eksekusi langsung thread tersebut (misal: `SIGSEGV` untuk akses memori ilegal atau `SIGFPE` untuk pembagian nol).
2. **Kirim sinyal ke seluruh thread dalam proses:** Digunakan untuk sinyal penghentian proses menyeluruh (misal: `SIGKILL`, `SIGTERM`).
3. **Kirim sinyal ke thread-thread tertentu:** Berdasarkan topeng sinyal (*signal mask*) yang tidak memblokir sinyal terkait.
4. **Tentukan thread khusus (*dedicated thread*) penampung semua sinyal:** Satu thread ditugaskan khusus menerima seluruh sinyal proses, sementara thread lain memblokir sinyal agar penanganan interupsi terprediksi dan aman.

---

## 5. Pemrograman Pthreads (POSIX Threads API)

Pthreads adalah standar IEEE (POSIX 1003.1c) untuk spesifikasi perilaku thread, bukan implementasinya langsung. Di Linux/UNIX, pustaka implementasi umumnya adalah NPTL (*Native POSIX Thread Library*).

### 5.1 Struktur Kode Standar Pthreads (Sering Keluar di Soal Isian Kode)

```c
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

int sum = 0; // Data bersama (global variable)

// Fungsi runner yang akan dieksekusi oleh thread
void *runner(void *param) {
    int i, upper = atoi(param);
    sum = 0;
    for (i = 1; i <= upper; i++)
        sum += i;
    pthread_exit(0); // Thread selesai dan keluar
}

int main(int argc, char *argv[]) {
    pthread_t tid;       // Identifier thread
    pthread_attr_t attr;  // Atribut thread

    // 1. Inisialisasi atribut thread dengan nilai default
    pthread_attr_init(&attr);

    // 2. Buat thread baru
    // Parameter: (&tid, &attr, fungsi_runner, argumen_fungsi)
    pthread_create(&tid, &attr, runner, argv[1]);

    // 3. Induk menunggu hingga thread selesai (sinkronisasi)
    pthread_join(tid, NULL);

    printf("sum = %d\n", sum);
    return 0;
}
```

> **Kata Kunci Pthreads untuk Isian Kode UTS:**
> - `pthread_t` : Tipe data penampung ID thread.
> - `pthread_attr_init(&attr)` : Menyetel atribut default thread.
> - `pthread_create(...)` : Membuat dan meluncurkan thread baru.
> - `pthread_join(tid, NULL)` : Menunggu thread tertentu selesai (*joinable thread*).
> - `pthread_exit(0)` : Mengakhiri eksekusi thread.

---

## 6. Analisis Performa: Hukum Amdahl & Overhead Thread

### 6.1 Hukum Amdahl (*Amdahl's Law*)
Hukum Amdahl merumuskan batas atas peningkatan kecepatan (*speedup*) maksimal yang bisa diperoleh dari suatu program saat dijalankan pada sistem dengan $N$ inti pemrosesan (*core*):

$$\text{Speedup} \le \frac{1}{S + \frac{1 - S}{N}}$$

Di mana:
- $S$ = Porsi serial dari aplikasi (bagian yang tidak dapat diparalelkan, dinyatakan dalam desimal antara 0 sampai 1).
- $(1 - S)$ = Porsi paralel dari aplikasi (bagian yang dapat dibagi ke banyak inti).
- $N$ = Jumlah inti pemroses (*processing cores*).

#### Batas Asimtotik ($N \to \infty$):
Jika jumlah core ditambah hingga tak berhingga ($N \to \infty$), maka suku $\frac{1-S}{N} \to 0$. Batas kecepatan maksimal murni dibatasi oleh porsi serialnya:
$$\text{Speedup}_{\text{maks}} = \frac{1}{S}$$

*Contoh Soal UTS:*  
Jika sebuah aplikasi memiliki porsi serial 25% ($S = 0{,}25$), berapa speedup maksimal jika dijalankan pada:
1. $N = 4$ core?  
   $$\text{Speedup} = \frac{1}{0{,}25 + \frac{0{,}75}{4}} = \frac{1}{0{,}25 + 0{,}1875} = \frac{1}{0{,}4375} \approx \mathbf{2{,}286\times}$$
2. Inti pemroses tak berhingga ($N = \infty$)?  
   $$\text{Speedup}_{\text{maks}} = \frac{1}{0{,}25} = \mathbf{4\times}$$

---

### 6.2 Konvensi Perhitungan Overhead Pembuatan Thread (Sesuai Kisi-Kisi UTS)

Bila suatu beban komputasi dengan waktu serial $T$ dibagi rata ke $n$ thread, maka:
- Waktu kerja per thread = $\frac{T}{n}$.
- Setiap thread memerlukan waktu *overhead* pembuatan sebesar $o$.

Waktu total penyelesaian bergantung pada bagaimana thread dibuat oleh sistem operasi:

#### Kasus 1: Thread Dibuat Secara Paralel (Bersamaan)
Seluruh thread dibuat serentak sehingga *overhead* pembuatan hanya dihitung **satu kali** (berjalan tumpang tindih):
$$\mathbf{\text{Waktu Total}} = \frac{T}{n} + o = \text{Waktu per thread} + o$$

#### Kasus 2: Thread Dibuat Secara Serial (Satu per Satu)
Setiap thread dibuat bergantian satu per satu sebelum pekerjaan dimulai, sehingga *overhead* pembuatan terakumulasi sebanyak $n$ kali:
$$\mathbf{\text{Waktu Total}} = \frac{T}{n} + (n \times o) = \text{Waktu per thread} + n \times o$$

*Contoh Hitungan UTS:*  
Suatu pekerjaan membutuhkan waktu 120 ms secara serial ($T = 120\text{ ms}$). Pekerjaan dibagi ke $n = 4$ thread, dengan overhead pembuatan $o = 5\text{ ms}$ per thread.
- Jika thread dibuat secara **paralel**:  
  $$\text{Waktu Total} = \frac{120}{4} + 5 = 30 + 5 = \mathbf{35\text{ ms}}$$
- Jika thread dibuat secara **serial**:  
  $$\text{Waktu Total} = \frac{120}{4} + (4 \times 5) = 30 + 20 = \mathbf{50\text{ ms}}$$
