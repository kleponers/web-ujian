# Materi 6 - Sinkronisasi Proses dan Deadlock

*Mata Kuliah: Sistem Operasi (KOM1313 / KOM 311 / KOM312 IPB)*  
*Standar Referensi: Operating System Concepts (Silberschatz, Galvin, Gagne - 10th Edition), Bab 6, 7, dan 8*

---

## 1. Masalah Sinkronisasi dan *Critical Section*

### 1.1 Latar Belakang dan *Race Condition*
Pada sistem *multiprogramming* dan *multithreading*, beberapa proses atau thread sering kali berjalan secara konkuren dan berbagi ruang memori yang sama (misalnya variabel global, struktur data kernel, atau *shared memory*).

> **Definisi *Race Condition*:**  
> Situasi di mana beberapa proses atau thread mengakses dan memanipulasi data bersama secara bersamaan, dan **hasil akhir dari eksekusi tersebut bergantung pada urutan eksekusi instruksi** yang sebenarnya (bergantung pada *scheduling* CPU).

#### Contoh Klasik: Variabel `counter` pada *Producer-Consumer*
Produsen melakukan `counter++` dan Konsumen melakukan `counter--`. Di tingkat bahasa assembly/mesin, operasi tersebut dipecah menjadi tiga instruksi tingkat rendah:

```assembly
; counter++ (Produsen)
register1 = counter      ; 1. Load dari memori ke register
register1 = register1 + 1 ; 2. Modifikasi nilai register
counter = register1      ; 3. Store kembali ke memori

; counter-- (Konsumen)
register2 = counter      ; 1. Load dari memori ke register
register2 = register2 - 1 ; 2. Modifikasi nilai register
counter = register2      ; 3. Store kembali ke memori
```

Jika terjadi *context switch* di tengah-tengah eksekusi (misal nilai awal `counter = 5`):
1. $T_0$: Produsen mengeksekusi `register1 = counter` (`register1 = 5`)
2. $T_1$: Produsen mengeksekusi `register1 = register1 + 1` (`register1 = 6`)
3. **[Context Switch ke Konsumen]**
4. $T_2$: Konsumen mengeksekusi `register2 = counter` (`register2 = 5`)
5. $T_3$: Konsumen mengeksekusi `register2 = register2 - 1` (`register2 = 4`)
6. **[Context Switch ke Produsen]**
7. $T_4$: Produsen mengeksekusi `counter = register1` (`counter = 6`)
8. **[Context Switch ke Konsumen]**
9. $T_5$: Konsumen mengeksekusi `counter = register2` (`counter = 4`)

**Hasil akhir:** Nilai `counter` menjadi 4 (seharusnya 5 jika produsen dan konsumen sama-sama berjalan sekali). Data menjadi inkonsisten akibat *Race Condition*.

---

### 1.2 Struktur *Critical-Section Problem*
Setiap proses memiliki segmen kode yang mengakses sumber daya bersama, yang disebut **Critical Section** (CS). Alur program yang mengakses CS dibagi menjadi 4 bagian:

```c
while (true) {
    /* 1. ENTRY SECTION */
    // Meminta izin untuk masuk ke critical section
    
    /* 2. CRITICAL SECTION */
    // Memanipulasi data/variabel bersama (hanya boleh 1 proses dalam satu waktu)
    
    /* 3. EXIT SECTION */
    // Melepaskan izin dan memberi sinyal bahwa CS telah selesai
    
    /* 4. REMAINDER SECTION */
    // Kode program lainnya yang tidak mengakses sumber daya bersama
}
```

---

### 1.3 Tiga Syarat Mutlak Solusi *Critical Section*
Sebuah solusi untuk *Critical-Section Problem* **wajib** memenuhi ketiga kriteria berikut (sering diuji pada soal esai/konsep UTS IPB):

1. **Mutual Exclusion (Saling Pengecualian):**  
   Jika sebuah proses $P_i$ sedang mengeksekusi *critical section*-nya, maka **tidak ada proses lain** yang diizinkan untuk mengeksekusi *critical section* tersebut secara bersamaan.
2. **Progress (Kemajuan):**  
   Jika tidak ada proses yang sedang berada di *critical section*, dan ada beberapa proses yang ingin masuk ke *critical section*, maka **hanya proses-proses yang tidak berada di *remainder section*** yang boleh berpartisipasi dalam menentukan siapa yang berhak masuk ke *critical section* berikutnya, dan pemilihan ini **tidak boleh ditunda tanpa batas waktu** (*indefinite postponement*).
3. **Bounded Waiting (Batas Menunggu):**  
   Harus ada batasan (*bound*) mengenai berapa kali proses-proses lain diizinkan masuk ke *critical section* setelah suatu proses telah mengajukan permintaan untuk masuk, sebelum permintaan proses tersebut dikabulkan. Hal ini bertujuan untuk **mencegah terjadinya kelaparan eksekusi (*starvation*)**.

---

## 2. Mekanisme Perangkat Keras dan Instruksi Atomik

### 2.1 Menonaktifkan Interupsi (*Disabling Interrupts*)
- Menjamin bahwa saat instruksi sedang berjalan, CPU tidak akan di-*preempt*.
- **Kelemahan Fatal:**
  - Hanya efektif pada sistem prosesor tunggal (*single-core*). Pada arsitektur *multicore*, mematikan interupsi di satu core tidak menghalangi core lain untuk mengakses memori bersama.
  - Mematikan interupsi membuat jam sistem (*timer interrupt*) tidak berfungsi, sehingga proses jahat atau program *loop* tak berhingga dapat melumpuhkan seluruh sistem operasi.

### 2.2 Instruksi Perangkat Keras Atomik (*Atomic Hardware Instructions*)
Instruksi atomik dieksekusi sebagai satu unit yang tidak dapat dipotong (*non-interruptible*).

#### A. `test_and_set()`
Membaca nilai lama dari variabel target dan menetapkan nilai baru menjadi `true` secara atomik:
```c
boolean test_and_set(boolean *target) {
    boolean rv = *target;
    *target = true;
    return rv; // Mengembalikan nilai lama
}
```
*Implementasi Mutual Exclusion sederhana dengan `test_and_set`:*
```c
boolean lock = false;

while (true) {
    while (test_and_set(&lock))
        ; /* Do nothing (busy waiting) */
    
    /* CRITICAL SECTION */
    
    lock = false; /* EXIT SECTION */
    
    /* REMAINDER SECTION */
}
```

#### B. `compare_and_swap()` (CAS)
Memeriksa apakah nilai memori sesuai dengan nilai yang diharapkan (*expected*). Jika ya, ganti dengan nilai baru:
```c
int compare_and_swap(int *value, int expected, int new_value) {
    int temp = *value;
    if (*value == expected)
        *value = new_value;
    return temp;
}
```

---

## 3. Mutex Locks dan Spinlocks

### 3.1 Mutex Lock (*Mutual Exclusion Lock*)
Alat sinkronisasi paling sederhana yang disediakan oleh sistem operasi dan pustaka standar.
- Memiliki variabel boolean `available` yang mengindikasikan apakah kunci sedang bebas.
- Memiliki dua fungsi atomik:
  - `acquire()`: Mengambil kunci (jika belum tersedia, menunggu).
  - `release()`: Melepaskan kunci.

```c
acquire() {
    while (!available)
        ; /* Busy wait */
    available = false;
}

release() {
    available = true;
}
```

### 3.2 Karakteristik *Spinlock*
- Mutex lock yang menggunakan mekanisme *busy waiting* (terus menerus melakukan perulangan/cek kondisi) disebut **spinlock**.
- **Kelebihan:** Tidak memerlukan *context switch*. Sangat menguntungkan pada arsitektur *multiprocessor* jika durasi *critical section* sangat pendek, karena biaya *context switch* jauh lebih mahal daripada beberapa siklus *spinning*.
- **Kekurangan:** Membuang siklus CPU (*wastes CPU cycles*) jika proses harus menunggu lama.

---

## 4. Semaphore: Konsep dan *Tracing*

### 4.1 Definisi dan Operasi Dasar
Semaphore $S$ adalah variabel bertipe *integer* yang selain saat inisialisasi, hanya dapat diakses melalui dua operasi atomik standar: `wait()` (dulu disebut $P$ dari kata Belanda *proberen* / menguji) dan `signal()` (dulu disebut $V$ dari kata Belanda *verhogen* / menaikkan).

```c
wait(S) {
    while (S <= 0)
        ; // Busy wait (pada implementasi dasar)
    S--;
}

signal(S) {
    S++;
}
```

### 4.2 Jenis-Jenis Semaphore
1. **Counting Semaphore:**  
   Nilai integer dapat mencakup rentang yang tidak terbatas ($-\infty$ hingga $+\infty$ atau $0$ hingga $N$). Digunakan untuk mengontrol akses ke sekumpulan sumber daya yang memiliki sejumlah instansi (*instances*). Nilai awal diinisialisasi sebesar jumlah instansi yang tersedia.
2. **Binary Semaphore:**  
   Nilai integer hanya berkisar antara 0 dan 1. Fungsinya identik dengan *Mutex Lock*.

### 4.3 Implementasi Non-Busy Waiting (Blokir Menggunakan *Queue*)
Untuk menghindari pemborosan siklus CPU, sistem operasi modern mengimplementasikan semaphore dengan antrean proses:

```c
typedef struct {
    int value;
    struct process *list; // Queue berisi PCB proses yang menunggu
} semaphore;

void wait(semaphore *S) {
    S->value--;
    if (S->value < 0) {
        // Tambahkan proses ini ke S->list
        sleep(); // Blokir proses dan pindahkan ke waiting state
    }
}

void signal(semaphore *S) {
    S->value++;
    if (S->value <= 0) {
        // Ambil proses P dari S->list
        wakeup(P); // Pindahkan P ke ready queue
    }
}
```

> **Aturan Penafsiran Nilai Semaphore:**  
> - Jika $S.value \ge 0$: Menunjukkan jumlah unit sumber daya yang masih tersedia bebas.
> - Jika $S.value < 0$: Besaran mutlaknya ($|S.value|$) menunjukkan **jumlah proses yang sedang mengantre (*terblokir*)** pada daftar antrean semaphore tersebut.

### 4.4 Panduan *Tracing* Nilai Semaphore pada Ujian
Pada soal UTS, sering diberikan urutan pemanggilan `wait()` dan `signal()` dari beberapa proses. Perhatikan aturan berikut:
1. Inisialisasi: Catat nilai awal $S$.
2. Setiap kali `wait(S)` dipanggil:
   - Nilai $S$ berkurang 1 ($S = S - 1$).
   - Jika setelah dikurangi $S < 0$, proses pemanggil langsung **terblokir** (masuk ke *waiting list*) dan tidak dapat melanjutkan instruksi di bawahnya sampai menerima `signal`.
3. Setiap kali `signal(S)` dipanggil:
   - Nilai $S$ bertambah 1 ($S = S + 1$).
   - Jika setelah ditambah $S \le 0$, berarti ada proses yang sedang terblokir di antrean; bangunkan satu proses (*FIFO*) dan pindahkan ke *ready state*.

---

## 5. Masalah Sinkronisasi Klasik

### 5.1 Masalah *Bounded-Buffer* (*Producer-Consumer*)
- Sumber daya berupa buffer berukuran $N$.
- Memerlukan 3 semaphore:
  - `mutex` (binary semaphore, nilai awal = 1): Menjamin mutual exclusion saat mengakses buffer.
  - `empty` (counting semaphore, nilai awal = $N$): Menghitung jumlah slot kosong.
  - `full` (counting semaphore, nilai awal = 0): Menghitung jumlah slot yang terisi data.

```c
// Kode Produsen
do {
    // ... menghasilkan item ...
    wait(empty); // Tunggu sampai ada slot kosong
    wait(mutex); // Kunci akses ke buffer
    
    // Tambahkan item ke buffer
    
    signal(mutex); // Buka kunci buffer
    signal(full);  // Beritahu konsumen bahwa ada 1 slot terisi
} while (true);

// Kode Konsumen
do {
    wait(full);  // Tunggu sampai ada slot yang terisi
    wait(mutex); // Kunci akses ke buffer
    
    // Ambil item dari buffer
    
    signal(mutex); // Buka kunci buffer
    signal(empty); // Beritahu produsen bahwa ada 1 slot kosong
} while (true);
```
> **Jebakan Ujian:** Jangan pernah menukar urutan `wait(mutex)` dan `wait(empty)`. Jika `wait(mutex)` dijalankan lebih dulu saat buffer penuh, produsen akan memegang kunci buffer sambil menunggu `empty` (yang tidak pernah terjadi karena konsumen terhalang `mutex`), sehingga terjadi **Deadlock**!

### 5.2 Masalah *Dining-Philosophers*
- 5 filsuf duduk di meja bundar, menghabiskan waktu dengan berpikir (*thinking*) dan makan (*eating*).
- Tersedia 5 sumpit (`semaphore chopstick[5] = {1, 1, 1, 1, 1}`).
- Setiap filsuf membutuhkan 2 sumpit (kiri dan kanan) untuk dapat makan.

```c
// Kode Filsuf ke-i (Pendekatan Naif)
do {
    wait(chopstick[i]);
    wait(chopstick[(i + 1) % 5]);
    
    // EAT
    
    signal(chopstick[i]);
    signal(chopstick[(i + 1) % 5]);
    
    // THINK
} while (true);
```
- **Kelemahan:** Jika kelima filsuf lapar pada saat yang sama dan masing-masing mengambil sumpit kirinya secara serentak, maka nilai semua semaphore menjadi 0. Ketika mereka mencoba mengambil sumpit kanan, semuanya akan terblokir selamanya $\to$ **DEADLOCK**.
- **Solusi Pencegahan Deadlock pada Dining Philosophers:**
  1. Batasi maksimal 4 filsuf yang boleh duduk bersamaan di meja yang memiliki 5 kursi.
  2. Gunakan solusi asimetris: Filsuf bernomor ganjil mengambil sumpit kiri terlebih dahulu baru kanan, sedangkan filsuf bernomor genap mengambil sumpit kanan terlebih dahulu baru kiri.
  3. Izinkan filsuf mengambil sumpit hanya jika kedua sumpit (kiri dan kanan) sama-sama tersedia (misalnya diatur dengan *Monitor* atau blok kritis atomik).

---

## 6. Fondasi *Deadlock* dan Karakteristik

### 6.1 Definisi *Deadlock*
> **Deadlock** adalah kondisi di mana sekumpulan proses mengalami *blocking* (terhenti permanen), karena setiap proses sedang memegang sekurang-kurangnya satu sumber daya (*resource*) dan secara bersamaan sedang menunggu sumber daya lain yang sedang dipegang oleh proses lain dalam kumpulan tersebut.

### 6.2 Empat Kondisi Coffman (*Coffman Conditions*)
Deadlock **hanya dapat terjadi jika dan hanya jika KEEMPAT kondisi berikut terpenuhi secara simultan**:

| No | Kondisi | Penjelasan Konseptual | Cara Pencegahan (*Prevention*) |
|---|---|---|---|
| 1 | **Mutual Exclusion** | Minimal ada satu sumber daya yang bersifat *non-shareable* (hanya boleh digunakan oleh 1 proses pada satu waktu). | Tidak dapat dicegah untuk sumber daya yang memang fisik seperti printer. Jadikan sumber daya *shareable* (misal: read-only file). |
| 2 | **Hold and Wait** | Sebuah proses sedang memegang (*holding*) minimal satu sumber daya, dan secara bersamaan sedang menunggu (*waiting*) sumber daya tambahan yang dipegang proses lain. | Wajibkan setiap proses untuk meminta dan dialokasikan **seluruh** sumber dayanya sebelum mulai dieksekusi, atau proses hanya boleh meminta sumber daya saat ia tidak sedang memegang sumber daya lain. |
| 3 | **No Preemption** | Sumber daya tidak dapat dirampas (*preempt*) secara paksa dari proses yang sedang memegangnya. Sumber daya hanya dapat dilepaskan secara sukarela setelah proses selesai. | Jika sebuah proses memegang sumber daya dan meminta sumber daya lain yang tidak bisa langsung dialokasikan, maka **seluruh sumber daya yang sedang dipegangnya harus dilepaskan (*preempted*) secara otomatis**. |
| 4 | **Circular Wait** | Terdapat sekumpulan proses $\{P_0, P_1, \dots, P_n\}$ sedemikian rupa sehingga $P_0$ menunggu $R$ yang dipegang $P_1$, $P_1$ menunggu $R$ yang dipegang $P_2$, ..., dan $P_n$ menunggu $R$ yang dipegang $P_0$. | Terapkan penomoran numerik (*linear ordering*) $F: R \to \mathbb{N}$ pada seluruh tipe sumber daya. Wajibkan proses untuk meminta sumber daya hanya dalam **urutan bernomor menaik** ($F(R_j) > F(R_i)$). |

---

## 7. *Resource-Allocation Graph* (RAG)

### 7.1 Komponen Graf Alokasi Sumber Daya
Graf berarah $G = (V, E)$ terdiri atas:
- **Himpunan Simpul ($V$):**
  - Proses ($P = \{P_1, P_2, \dots, P_n\}$): Digambarkan sebagai **lingkaran**.
  - Tipe Sumber Daya ($R = \{R_1, R_2, \dots, R_m\}$): Digambarkan sebagai **persegi panjang** dengan titik-titik (*dots*) di dalamnya yang mewakili jumlah instansi (*instances*).
- **Himpunan Sisi ($E$):**
  - **Request Edge ($P_i \to R_j$):** Tanda panah dari proses ke sumber daya. Artinya proses $P_i$ sedang meminta satu instansi dari tipe sumber daya $R_j$ (proses sedang menunggu).
  - **Assignment Edge ($R_j \to P_i$):** Tanda panah dari titik instansi sumber daya ke proses. Artinya satu instansi sumber daya $R_j$ telah dialokasikan dan sedang dipegang oleh proses $P_i$.

```
[Request Edge]      (P1) --------> [R1 ( • )]
[Assignment Edge]   [R2 ( • )] ---> (P2)
```

### 7.2 Analisis Siklus (*Cycle*) pada RAG
Perhatikan aturan mutlak penentuan deadlock melalui graf:
1. **Jika graf TIDAK MEMILIKI SIKLUS (no cycle):**  
   $\to$ **Sistem PASTI TIDAK berada dalam kondisi deadlock.**
2. **Jika graf MEMILIKI SIKLUS (contains a cycle):**
   - **Kasus Single-Instance Resource:** (Setiap kotak $R$ hanya memiliki 1 titik)  
     $\to$ Adanya siklus merupakan syarat perlu dan cukup, sehingga **PASTI TERJADI DEADLOCK**.
   - **Kasus Multi-Instance Resource:** (Ada kotak $R$ yang memiliki 2 titik atau lebih)  
     $\to$ Adanya siklus **BELUM TENTU DEADLOCK**. Sistem mungkin masih selamat (*safe*) jika ada proses di luar siklus yang sedang memegang instansi dari sumber daya yang sama, lalu selesai dan melepaskan sumber dayanya.

---

## 8. Algoritma Banker (*Deadlock Avoidance*)

*Deadlock Avoidance* bekerja dengan cara memastikan bahwa sistem **selalu berada dalam *Safe State***. Sistem menolak atau menunda permintaan sumber daya jika alokasi tersebut menyebabkan sistem bertransisi ke *Unsafe State*.

### 8.1 Notasi dan Struktur Data ($n$ proses, $m$ tipe sumber daya)
1. **Available[$m$]:** Vektor panjang $m$. Jika $\text{Available}[j] = k$, ada $k$ instansi sumber daya $R_j$ yang saat ini bebas.
2. **Max[$n \times m$]:** Matriks $n \times m$. $\text{Max}[i][j] = k$ artinya proses $P_i$ membutuhkan maksimal $k$ instansi dari $R_j$ selama masa hidupnya.
3. **Allocation[$n \times m$]:** Matriks $n \times m$. $\text{Allocation}[i][j] = k$ artinya proses $P_i$ saat ini sedang memegang $k$ instansi dari $R_j$.
4. **Need[$n \times m$]:** Matriks sisa kebutuhan yang dihitung dengan rumus:
   $$\mathbf{Need}[i][j] = \mathbf{Max}[i][j] - \mathbf{Allocation}[i][j]$$

---

### 8.2 Algoritma Keselamatan (*Safety Algorithm*)
Digunakan untuk menguji apakah sistem berada dalam kondisi selamat (*safe state*).

#### Langkah-Langkah Algoritma:
1. Inisialisasi vektor kerja dan status selesai:
   $$\text{Work} = \text{Available}$$
   $$\text{Finish}[i] = \text{false}, \quad \text{untuk seluruh } i = 0, 1, \dots, n-1$$
2. Cari indeks $i$ sedemikian rupa sehingga:
   $$\text{Finish}[i] == \text{false} \quad \text{DAN} \quad \text{Need}_i \le \text{Work}$$
   *(Jika tidak ada indeks $i$ yang memenuhi, langsung lompat ke Langkah 4).*
3. Jika ditemukan proses yang memenuhi:
   $$\text{Work} = \text{Work} + \text{Allocation}_i$$
   $$\text{Finish}[i] = \text{true}$$
   *(Ulangi kembali mencari proses lain dari Langkah 2).*
4. **Evaluasi Akhir:**  
   - Jika $\text{Finish}[i] == \text{true}$ untuk seluruh $i$, maka **Sistem berada dalam Safe State**, dengan urutan eksekusi aman (*safe sequence*) $\langle P_{s_1}, P_{s_2}, \dots, P_{s_n} \rangle$.
   - Jika ada minimal satu $\text{Finish}[i] == \text{false}$, maka sistem berada dalam **Unsafe State** (berpotensi mengalami deadlock).

---

### 8.3 Algoritma Permintaan Sumber Daya (*Resource-Request Algorithm*)
Ketika proses $P_i$ mengajukan permintaan tambahan $\text{Request}_i$:
1. Jika $\text{Request}_i \le \text{Need}_i$, lanjut ke langkah 2. Jika tidak, bangkitkan error (*melebihi klaim maksimum*).
2. Jika $\text{Request}_i \le \text{Available}$, lanjut ke langkah 3. Jika tidak, proses $P_i$ harus menunggu karena sumber daya belum mencukupi.
3. Buat alokasi pura-pura (*pretend allocation*):
   $$\text{Available} = \text{Available} - \text{Request}_i$$
   $$\text{Allocation}_i = \text{Allocation}_i + \text{Request}_i$$
   $$\text{Need}_i = \text{Need}_i - \text{Request}_i$$
4. Jalankan *Safety Algorithm* pada kondisi baru ini:
   - Jika hasilnya **Safe State** $\to$ Permintaan **diberikan**.
   - Jika hasilnya **Unsafe State** $\to$ Permintaan **ditolak/ditunda**, kembalikan keadaan data lama, dan $P_i$ harus menunggu.

---

### 8.4 Contoh Hitungan Standar Algoritma Banker
Diketahui 5 proses ($P_0, P_1, P_2, P_3, P_4$) dan 3 tipe sumber daya ($A, B, C$) dengan total instansi $A=10, B=5, C=7$.

**Keadaan Awal pada Waktu $T_0$:**

| Proses | Allocation ($A, B, C$) | Max ($A, B, C$) | Available ($A, B, C$) |
|---|---|---|---|
| $P_0$ | 0 1 0 | 7 5 3 | **3 3 2** |
| $P_1$ | 2 0 0 | 3 2 2 | |
| $P_2$ | 3 0 2 | 9 0 2 | |
| $P_3$ | 2 1 1 | 2 2 2 | |
| $P_4$ | 0 0 2 | 4 3 3 | |
| **Total Dialokasikan** | **7 2 5** | | |

*(Catatan: Available = Total Instansi − Total Dialokasikan = $(10-7, 5-2, 7-5) = (3, 3, 2)$).*

#### Langkah 1: Hitung Matriks Need ($\text{Need} = \text{Max} - \text{Allocation}$)
- $\text{Need}(P_0) = (7, 5, 3) - (0, 1, 0) = \mathbf{(7, 4, 3)}$
- $\text{Need}(P_1) = (3, 2, 2) - (2, 0, 0) = \mathbf{(1, 2, 2)}$
- $\text{Need}(P_2) = (9, 0, 2) - (3, 0, 2) = \mathbf{(6, 0, 0)}$
- $\text{Need}(P_3) = (2, 2, 2) - (2, 1, 1) = \mathbf{(0, 1, 1)}$
- $\text{Need}(P_4) = (4, 3, 3) - (0, 0, 2) = \mathbf{(4, 3, 1)}$

#### Langkah 2: Jalankan Safety Algorithm
- Inisialisasi: $\text{Work} = (3, 3, 2)$, semua $\text{Finish} = \text{false}$.
- **Cek $P_0$:** $\text{Need}(P_0) = (7, 4, 3) \le (3, 3, 2)$? **TIDAK**. Lewati.
- **Cek $P_1$:** $\text{Need}(P_1) = (1, 2, 2) \le (3, 3, 2)$? **YA**.
  - $P_1$ selesai: $\text{Work} = (3, 3, 2) + (2, 0, 0) = \mathbf{(5, 3, 2)}$. $\text{Finish}[P_1] = \text{true}$.
- **Cek $P_3$:** $\text{Need}(P_3) = (0, 1, 1) \le (5, 3, 2)$? **YA**.
  - $P_3$ selesai: $\text{Work} = (5, 3, 2) + (2, 1, 1) = \mathbf{(7, 4, 3)}$. $\text{Finish}[P_3] = \text{true}$.
- **Cek $P_4$:** $\text{Need}(P_4) = (4, 3, 1) \le (7, 4, 3)$? **YA**.
  - $P_4$ selesai: $\text{Work} = (7, 4, 3) + (0, 0, 2) = \mathbf{(7, 4, 5)}$. $\text{Finish}[P_4] = \text{true}$.
- **Cek $P_0$:** $\text{Need}(P_0) = (7, 4, 3) \le (7, 4, 5)$? **YA**.
  - $P_0$ selesai: $\text{Work} = (7, 4, 3) + (0, 1, 0) = \mathbf{(7, 5, 5)}$. $\text{Finish}[P_0] = \text{true}$.
- **Cek $P_2$:** $\text{Need}(P_2) = (6, 0, 0) \le (7, 5, 5)$? **YA**.
  - $P_2$ selesai: $\text{Work} = (7, 5, 5) + (3, 0, 2) = \mathbf{(10, 5, 7)}$. $\text{Finish}[P_2] = \text{true}$.

**Kesimpulan:** Seluruh proses memiliki $\text{Finish} = \text{true}$. Sistem berada dalam **SAFE STATE** dengan Safe Sequence:  
$$\mathbf{\langle P_1, P_3, P_4, P_0, P_2 \rangle}$$
*(Urutan alternatif aman lainnya yang juga valid: $\langle P_1, P_3, P_0, P_2, P_4 \rangle$ atau $\langle P_3, P_1, P_4, P_0, P_2 \rangle$).*
