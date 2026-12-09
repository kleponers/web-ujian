# Materi 3: Konsep, Manajemen, dan Komunikasi Proses dalam Sistem Operasi

---

## 1. Pengantar Konsep Proses dan Arsitektur Struktur Memori

Memahami konsep proses merupakan fondasi utama dalam mempelajari arsitektur dan eksekusi program di dalam sistem operasi modern. Pemisahan mendasar antara entitas pasif dan entitas aktif menjadi penentu utama bagaimana memori dialokasikan, dikelola, dan dilindungi oleh kernel sistem operasi.

### 1.1 Diferensiasi Entitas PASIF vs. AKTIF

Sistem operasi membedakan secara tegas antara program yang tersimpan di media penyimpanan sekunder dan proses yang sedang dieksekusi di memori utama:

| Karakteristik | Program | Proses |
|---|---|---|
| **Sifat Entitas** | **Pasif (*Passive Entity*)** | **Aktif (*Active Entity*)** |
| **Lokasi Penyimpanan** | Tersimpan di dalam disk/media penyimpanan (berupa berkas eksekutabel biner). | Dimuat dan berada di dalam memori utama (*main memory* / RAM). |
| **Pola Eksekusi** | Belum memiliki alur eksekusi atau status *run-time*. | Berjalan secara sekuensial (*thread of execution*). |

Sebuah program pasif berubah menjadi proses aktif ketika dimuat (*loaded*) ke dalam RAM melalui perintah baris (CLI) atau klik ikon (GUI). Satu berkas program eksekutabel yang sama dapat menghasilkan **beberapa proses terpisah** jika dijalankan berulang kali atau oleh banyak pengguna (*multiple users*) secara simultan.

### 1.2 Anatomi Layout Memori Proses

Ketika sebuah proses aktif menempati RAM, sistem operasi membagi ruang alamatnya menjadi segmen terstruktur dari alamat rendah (*low memory*) hingga alamat tinggi (*high memory*):

```text
+-----------------------------------+ High Memory
|             argc, argv            | (Argumen baris perintah & variabel lingkungan)
+-----------------------------------+
|               stack               | <-- Tempat: variabel lokal, parameter fungsi, return address
|                 |                 |
|                 v                 | (Tumbuh ke bawah: alamat lebih rendah)
|                                   |
|                 ^                 | (Tumbuh ke atas: alamat lebih tinggi)
|                 |                 |
|               heap                | <-- Tempat: alokasi memori dinamis malloc() / new
+-----------------------------------+
|     uninitialized data (BSS)      | <-- Tempat: int x; (variabel global tanpa inisialisasi)
+-----------------------------------+
|          initialized data         | <-- Tempat: int y = 15; (variabel global dengan nilai awal)
+-----------------------------------+
|                text               | <-- Kode instruksi mesin yang dieksekusi CPU
+-----------------------------------+ Low Memory
```

#### Komponen Utama Layout Memori:
1. **Text Section:** Berisi kode instruksi mesin program yang dieksekusi oleh CPU.
2. **Initialized Data Section:** Menyimpan variabel global dan statis yang telah diberi nilai awal eksplisit.
3. **Uninitialized Data Section (BSS):** Menyimpan variabel global dan statis yang belum diinisialisasi (secara otomatis diisi nilai nol oleh sistem).
4. **Heap:** Area alokasi memori dinamis saat *run time* (fungsi `malloc()` pada C atau `new` pada C++/Java). Tumbuh ke atas menuju alamat memori lebih tinggi.
5. **Stack:** Penyimpanan data sementara pemanggilan fungsi (parameter fungsi, variabel lokal, *return address*). Tumbuh ke bawah menuju alamat memori lebih rendah.
6. **Current Activity:** Diwakili oleh nilai register CPU dan **Program Counter (PC)** yang menunjuk instruksi berikutnya.

```c
#include <stdio.h>
#include <stdlib.h>

int x;                  /* Uninitialized data section (BSS) */
int y = 15;             /* Initialized data section */

int main(int argc, char *argv[]) /* Stack (frame untuk argc & argv) */
{
    int *values;        /* Stack (variabel lokal pointer) */
    int i;              /* Stack (variabel lokal) */

    values = (int *)malloc(sizeof(int) * 5); /* Heap (alokasi memori dinamis) */
    for (i = 0; i < 5; i++)
        values[i] = i;

    return 0;
}
```

> **Insight Arsitektural:** Desain pertumbuhan **Stack ke bawah** dan **Heap ke atas** secara berlawanan arah memaksimalkan efisiensi pemanfaatan ruang kosong di antara keduanya. Program bebas memanfaatkan kedalaman rekursi (stack) atau memori dinamis (heap) tanpa dibatasi oleh pembatas kaku di awal.

---

## 2. Status Proses, Transisi, dan Process Control Block (PCB)

### 2.1 Siklus Hidup dan 5 Status Proses (*Process States*)

1. **New:** Proses sedang dibuat oleh sistem operasi.
2. **Ready:** Proses siap dieksekusi dan menunggu dialokasikan giliran CPU oleh penjadwal.
3. **Running:** Instruksi-instruksi proses sedang aktif dieksekusi oleh core CPU.
4. **Waiting / Blocked:** Proses menunggu suatu kejadian terjadi (I/O selesai, penerimaan sinyal).
5. **Terminated:** Proses telah selesai menjalankan instruksinya atau dihentikan secara paksa.

```text
                    +-------+
                    |  new  |
                    +-------+
                        |
                        | admitted
                        v
     +------------> +-------+ ready <------------+
     |              +-------+                    |
     |                  |                        |
     |                  | scheduler dispatch     | I/O or event completion
     |                  v                        |
     | interrupt   +---------+                   |
     +------------ | running |                   |
                   +---------+                   |
                        |                        |
                        | I/O or event wait      |
                        v                        |
                   +---------+                   |
                   | waiting | ------------------+
                   +---------+
                        |
                        | exit
                        v
                  +------------+
                  | terminated |
                  +------------+
```

#### Pemicu Transisi Antarstatus:
* **New $\to$ Ready (*admitted*):** Proses selesai dibentuk dan diizinkan masuk ke antrean *Ready*.
* **Ready $\to$ Running (*scheduler dispatch*):** Penjadwal memilih proses untuk dieksekusi di CPU.
* **Running $\to$ Waiting (*I/O or event wait*):** Proses meminta operasi I/O atau menunggu suatu event.
* **Waiting $\to$ Ready (*I/O or event completion*):** Operasi I/O selesai atau sinyal diterima.
* **Running $\to$ Ready (*interrupt*):** Jatah waktu CPU (*quantum*) habis atau terjadi interupsi prioritas.
* **Running $\to$ Terminated (*exit*):** Proses menyelesaikan eksekusi atau terjadi penghentian paksa.

### 2.2 Komponen Process Control Block (PCB / Task Control Block)

PCB adalah struktur data kernel representasi lengkap sebuah proses di memori sistem operasi:
* **Process State:** Status proses saat ini (*new, ready, running, waiting, terminated*).
* **Process Identifier (PID):** Nomor unik pengenal proses.
* **Program Counter (PC):** Alamat instruksi biner berikutnya yang akan dieksekusi.
* **CPU Registers:** Nilai register akumulator, register indeks, *stack pointer*, dan *condition code* saat proses diinterupsi.
* **CPU Scheduling Information:** Prioritas proses, penunjuk antrean penjadwalan.
* **Memory-Management Information:** Tabel halaman (*page table*), tabel segmen, batas memori.
* **Accounting Information:** Jumlah waktu CPU yang dipakai, limit waktu eksekusi.
* **I/O Status Information:** Perangkat I/O yang dialokasikan, daftar berkas terbuka (*list of open files*).

Pada kernel Linux, PCB didefinisikan dalam struktur C `struct task_struct`:
```c
pid_t pid;                  /* Process identifier unik */
long state;                 /* Status proses */
unsigned int time_slice;    /* Informasi alokasi penjadwalan CPU */
struct task_struct *parent; /* Pointer ke proses induk (parent) */
struct list_head children;  /* Daftar proses anak (children) */
struct files_struct *files; /* Daftar berkas terbuka */
struct mm_struct *mm;       /* Ruang alamat memori (address space) */
```

### 2.3 Perluasan PCB untuk Multi-Threading
Pada arsitektur modern, sebuah proses dapat memiliki beberapa **Thread** (alur eksekusi). Untuk setiap thread, kernel mempertahankan program counter, register CPU, dan stack pointer tersendiri, sementara ruang memori (*address space*) dan daftar berkas terbuka tetap dipakai bersama (*shared*) di tingkat proses.

---

## 3. Penjadwalan Proses dan Context Switch

### 3.1 Ready Queue
Antrean penjadwalan di RAM yang menampung seluruh proses berstatus *Ready* yang menunggu alokasi core CPU.

### 3.2 Analisis Alihan Konteks (*Context Switch*)

Ketika CPU beralih dari Proses A ke Proses B:
1. Status Proses A disimpan ke dalam PCB A (register, program counter, status eksekusi).
2. Status Proses B dimuat dari PCB B ke register CPU.
3. CPU mulai mengeksekusi instruksi Proses B.

```text
  Proses A (Running)            Kernel / CPU            Proses B (Ready)
---------+------------         --------------          ---------+------------
         |                           |                          |
         | --- Interupsi / Exit ---> |                          |
         |                           | Simpan status A ke PCB A |
         |                           | Memuat status B dari PCB B|
         |                           | ------------------------>| (Running)
         |                           |                          |
```

> **Hukum Utama Context Switch:** Durasi context switch adalah **murni overhead komputasi**. Selama proses context switch berlangsung, sistem operasi sama sekali **tidak melakukan pekerjaan komputasi yang berguna (*no useful work*)** bagi pengguna.

Faktor yang memengaruhi durasi context switch:
* **Kompleksitas OS & PCB:** Semakin banyak struktur data yang harus disalin, semakin lambat.
* **Dukungan Hardware:** Arsitektur prosesor dengan *multiple sets of registers* (seperti SPARC) memungkinkan CPU berganti konteks secara instan hanya dengan memindahkan penunjuk set register aktif tanpa menyalin isi register ke RAM.

### 3.3 Studi Kasus: Multitasking pada Sistem Seluler (iOS vs. Android)
* **iOS (Versi Awal):** Hanya mengizinkan 1 proses aktif di *foreground*. Eksekusi di *background* dibatasi sangat ketat hanya untuk tugas audio playback, notifikasi, atau tugas singkat (*short task*) demi menghemat baterai dan RAM.
* **Android:** Mendukung pemrosesan *background* yang lebih luas melalui komponen **Service**. Service berjalan di latar belakang tanpa antarmuka pengguna (UI) dan tetap dapat berjalan meskipun proses antarmuka utamanya disuspensi (*suspended*).

---

## 4. Operasi Proses, Sinkronisasi, dan IPC

### 4.1 Pembuatan Proses (*Process Creation*)
* Proses induk (*parent process*) membuat proses baru (*child process*) membentuk **Process Tree** (pohon proses).
* Pada UNIX/Linux: Dibuat melalui system call `fork()`.
* **Variasi Pembagian Sumber Daya (*Resource Sharing*):**
  1. Induk dan anak berbagi seluruh sumber daya.
  2. Anak berbagi sebagian sumber daya induk.
  3. Induk dan anak tidak berbagi sumber daya (anak diberi alokasi baru oleh OS).
* **Opsi Eksekusi:**
  1. Induk dan anak berjalan konkuren (*concurrently*).
  2. Induk menunggu (*waits*) hingga anak selesai dieksekusi via `wait()`.

### 4.2 Penghentian Proses (*Process Termination*)
* Proses memanggil `exit()` saat instruksi selesai.
* Nilai status dikembalikan ke induk yang menunggu lewat `wait()`.
* Seluruh memori, buffer, dan file terbuka dideallokasi oleh OS.

### 4.3 Analisis Bahaya *Race Condition*

**Race Condition** terjadi ketika beberapa proses mengakses dan memanipulasi data bersama (*shared data*) secara konkuren, di mana hasil akhir bergantung pada urutan instruksi yang dieksekusi.

Tinjau variabel bersama `counter = 5`:
* **Producer:** `counter = counter + 1`
  1. `register1 = counter`
  2. `register1 = register1 + 1`
  3. `counter = register1`
* **Consumer:** `counter = counter - 1`
  1. `register2 = counter`
  2. `register2 = register2 - 1`
  3. `counter = register2`

Jika terjadi penumpukan eksekusi (*interleaving*):
* **S0:** Producer $\to$ `register1 = counter` {`register1 = 5`}
* **S1:** Producer $\to$ `register1 = register1 + 1` {`register1 = 6`}
* **S2:** Consumer $\to$ `register2 = counter` {`register2 = 5`}
* **S3:** Consumer $\to$ `register2 = register2 - 1` {`register2 = 4`}
* **S4:** Producer $\to$ `counter = register1` {`counter = 6`}
* **S5:** Consumer $\to$ `counter = register2` {`counter = 4`}

**Hasil Akhir:** Nilai `counter` menjadi **4** (atau **6** jika S4 dan S5 bertukar), padahal nilai yang benar seharusnya tetap **5**. Fenomena ini menegaskan mutlaknya mekanisme sinkronisasi (*Mutual Exclusion*).

### 4.4 Pola Sinkronisasi Komunikasi Pesan (Message-Passing IPC)

1. **Blocking (Sinkron):**
   * *Blocking Send:* Pengirim diblokir (*halted*) hingga pesan diterima oleh penerima atau kotak surat (*mailbox*).
   * *Blocking Receive:* Penerima diblokir hingga ada pesan yang tersedia untuk diambil.
2. **Non-blocking (Asinkron):**
   * *Non-blocking Send:* Pengirim melepaskan pesan dan langsung melanjutkan eksekusi tugasnya.
   * *Non-blocking Receive:* Penerima mengambil pesan valid jika ada, atau menerima pesan kosong (*null message*) tanpa diblokir.
3. **Rendezvous:**
   Kondisi saat **Blocking Send** bertemu dengan **Blocking Receive**. Pengirim dan penerima berada pada titik temu waktu yang sama persis untuk melakukan pertukaran data secara aman.

> **Trade-Off Desain:** Model blocking memudahkan kepastian alur logika, namun rentan menimbulkan *deadlock*. Model non-blocking menawarkan daya tanggap (*responsiveness*) tinggi, namun memerlukan logika penanganan galat (*error handling*) yang lebih kompleks di tingkat aplikasi.

---

### 4.5 Menelusuri Eksekusi dan Keluaran Program `fork()`

Mekanisme `fork()` adalah salah satu materi hitungan dan analisis kode yang paling sering keluar di UTS Sistem Operasi IPB.

#### A. Nilai Kembalian (*Return Value*) `fork()`:
- Pada proses **Induk (Parent):** `fork()` mengembalikan nilai PID dari proses anak yang baru saja dibuat ($> 0$).
- Pada proses **Anak (Child):** `fork()` mengembalikan nilai `0`.
- Jika gagal (misal memori penuh): `fork()` mengembalikan nilai negatif ($-1$).

```c
pid_t pid = fork();

if (pid < 0) {
    // Terjadi error saat pembuatan proses
    fprintf(stderr, "Fork Failed\n");
} else if (pid == 0) {
    // Kode ini HANYA dijalankan oleh proses ANAK
    printf("Child Process, PID anak = 0\n");
} else {
    // Kode ini HANYA dijalankan oleh proses INDUK
    wait(NULL); // Induk menunggu anak selesai
    printf("Parent Process, PID anak = %d\n", pid);
}
```

#### B. Rumus Jumlah Proses dari Pemanggilan Berulang:
Jika fungsi `fork()` dipanggil sebanyak $n$ kali secara berurutan tanpa pengkondisian (`if`):
- **Jumlah total proses yang tercipta** (termasuk proses awal): 
  $$\mathbf{N_{\text{total}} = 2^n}$$
- **Jumlah proses anak yang dibuat:** 
  $$\mathbf{N_{\text{anak}} = 2^n - 1}$$
- *Contoh:* Jika ada 3 pemanggilan `fork(); fork(); fork();`, maka total proses = $2^3 = 8$ proses (1 proses induk awal + 7 proses anak).

#### C. Isolasi Ruang Alamat (*Copy-on-Write* & Variabel Terpisah):
Proses anak adalah duplikat dari proses induk, namun **memiliki ruang alamat memori sendiri**. Setiap variabel (baik global maupun lokal) diduplikasi. Perubahan nilai variabel di dalam proses anak **TIDAK AKAN memengaruhi** nilai variabel di proses induk!

```c
int val = 5;

int main() {
    pid_t pid = fork();
    if (pid == 0) {
        val += 15; // Mengubah val di ruang memori anak
        return 0;
    } else if (pid > 0) {
        wait(NULL);
        printf("PARENT: val = %d\n", val); // Output PARENT: val = 5 (TIDAK BERUBAH!)
    }
}
```

---

### 4.6 Proses *Zombie* vs *Orphan*

| Karakteristik | Proses *Zombie* | Proses *Orphan* (Yatim Piatu) |
|---|---|---|
| **Penyebab** | Proses anak telah selesai mengeksekusi instruksinya (`exit()`), tetapi proses induk **belum memanggil `wait()`**. | Proses induk telah berhenti/selesai (`exit()`) **sebelum** proses anaknya selesai dieksekusi. |
| **Status di Sistem** | Berada dalam *process table* (PCB masih ada) untuk menyimpan kode status terminasi, meskipun sudah tidak menggunakan memori/CPU lagi. | Proses anak masih aktif berjalan di memori tanpa memiliki induk langsung. |
| **Solusi Sistem** | Induk harus memanggil `wait()` agar entri PCB anak dibebaskan. Jika induk mati tanpa pernah memanggil `wait()`, proses zombie akan diadopsi oleh `init`. | Diadopsi secara otomatis oleh proses `init` (atau `systemd` dengan **PID = 1**), yang secara periodik memanggil `wait()` untuk membersihkan anak tersebut saat selesai. |

---

### 4.7 Saluran Pipa (*Pipes*) sebagai Mekanisme IPC

1. **Ordinary Pipes (Pipa Anonim / Tradisional):**
   - Bersifat searah (**unidirectional**): data hanya mengalir dari ujung tulis (*write end*) ke ujung baca (*read end*).
   - Membutuhkan relasi keluarga: hanya dapat digunakan untuk komunikasi antara proses yang memiliki hubungan kekerabatan induk-anak (**parent-child relationship**).
   - Dibuat dengan pemanggilan sistem `pipe(int fd[2])`:
     - `fd[0]` adalah *read end* (untuk membaca data).
     - `fd[1]` adalah *write end* (untuk menulis data).
   - Masa hidup pipa terbatas: langsung musnah segera setelah proses-proses yang memakainya selesai.
2. **Named Pipes (FIFOs):**
   - Bersifat dua arah (**bidirectional**).
   - Tidak memerlukan relasi induk-anak; dua proses independen yang tidak saling berhubungan dapat berkomunikasi lewat named pipe.
   - Bersifat persisten: muncul sebagai berkas khusus (*special file*) di sistem berkas dan tetap ada meskipun proses telah selesai (harus dihapus eksplisit).
