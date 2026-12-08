# Catatan UAS Sistem Operasi — Bab 9, 10, dan 11 (Silberschatz OSC 10th Ed.)

> **Cakupan Materi:** Pekan 8 (Bab 9: *Main Memory*), Pekan 9 (Bab 10: *Virtual Memory*), dan Pekan 10 (Bab 11: *Mass-Storage Structure*).  
> **Sumber Utama:** Abraham Silberschatz, Peter B. Galvin, Greg Gagne — *Operating System Concepts, 10th Edition*.

---

## Daftar Isi
1. [Bab 9 — Main Memory (Pekan 8)](#bab-9--main-memory-pekan-8)
2. [Bab 10 — Virtual Memory (Pekan 9)](#bab-10--virtual-memory-pekan-9)
3. [Bab 11 — Mass-Storage Structure (Pekan 10)](#bab-11--mass-storage-structure-pekan-10)
4. [Rumus Wajib Hafal & Jebakan Ujian Bab 9–11](#rumus-wajib-hafal--jebakan-ujian-bab-911)

---

# Bab 9 — Main Memory (Pekan 8)

## 9.1 Dasar Perangkat Keras & Proteksi Memori
- **Memori utama (RAM)** dan **register CPU** adalah satu-satunya penyimpanan serbaguna yang dapat diakses langsung oleh CPU.
- Register diakses dalam $\le 1$ siklus clock CPU, sedangkan akses RAM melalui *memory bus* memakan banyak siklus (*memory stall*), sehingga ditambahkan **CPU Cache** di antara keduanya.
- **Proteksi Memori dengan Base & Limit Register:**
  - Setiap proses harus memiliki ruang memori terpisah agar tidak merusak OS maupun proses lain.
  - **Base Register:** menyimpan alamat fisik legal **terkecil** milik proses.
  - **Limit Register:** menyimpan **ukuran (rentang)** ruang alamat proses.
  - Rentang alamat legal: $\text{base} \le \text{address} < \text{base} + \text{limit}$.
  - *Contoh Silberschatz:* Jika $\text{base} = 300040$ dan $\text{limit} = 120900$, maka proses boleh mengakses alamat `300040` hingga `420939` (inklusif).
  - Setiap alamat yang dihasilkan di *user mode* diperiksa oleh **hardware**. Jika di luar rentang $\rightarrow$ **trap ke OS** (*fatal addressing error*).
  - Base & limit register hanya dapat diisi oleh OS menggunakan **privileged instruction** (*kernel mode*).

## 9.2 Address Binding
Alamat program mengalami transformasi bertahap: **Symbolic address** (variabel `count` di *source code*) $\xrightarrow{\text{compiler}}$ **Relocatable address** (mis. "14 byte dari awal modul") $\xrightarrow{\text{linker/loader}}$ **Absolute address** (mis. `74014`).

Pengikatan (*binding*) instruksi & data ke alamat memori dapat terjadi pada 3 waktu:
1. **Compile Time:** Lokasi proses di memori sudah diketahui saat kompilasi $\rightarrow$ menghasilkan *absolute code*. Jika alamat awal berubah, kode **harus dikompilasi ulang**.
2. **Load Time:** Lokasi belum diketahui saat kompilasi $\rightarrow$ compiler menghasilkan *relocatable code*, binding ditunda sampai program dimuat (*load*). Jika alamat awal berubah, cukup **reload** tanpa kompilasi ulang.
3. **Execution Time (Run Time):** Proses dapat berpindah segmen memori saat sedang berjalan $\rightarrow$ binding ditunda hingga eksekusi. **Wajib ada dukungan hardware khusus (MMU)**. Metode inilah yang dipakai mayoritas OS modern.

## 9.3 Logical vs Physical Address & MMU
- **Logical Address (Virtual Address):** alamat yang dihasilkan oleh CPU (rentang $0$ s.d. $\text{max}$). Program pengguna hanya melihat alamat logis.
- **Physical Address:** alamat aktual yang dilihat oleh unit memori / dimuat ke *Memory-Address Register* (rentang $R$ s.d. $R + \text{max}$).
- Pada *compile-time* dan *load-time binding*, alamat logis = alamat fisik. Pada *execution-time binding*, alamat logis $\ne$ alamat fisik.
- **MMU (Memory-Management Unit):** perangkat keras yang memetakan alamat logis ke alamat fisik saat *run time*.
  - Skema sederhana menggunakan **Relocation Register** (generalisasi base register) + **Limit Register**:
    1. Cek apakah $\text{logical address} < \text{limit register}$. Jika tidak $\rightarrow$ *trap: addressing error*.
    2. Jika ya $\rightarrow$ $\text{physical address} = \text{logical address} + \text{relocation register}$.
  - *Contoh:* Relocation register = `14000`, logical address = `346` $\rightarrow$ physical address = `14346`.

## 9.4 Dynamic Loading vs Dynamic Linking (Shared Libraries)
| Aspek | Dynamic Loading | Dynamic Linking / Shared Libraries (DLL) |
| :--- | :--- | :--- |
| **Cara Kerja** | Rutin disimpan di disk dalam format *relocatable* dan baru **dimuat ke RAM saat dipanggil**. | **Linking** library sistem ditunda hingga *execution time* (saat program berjalan). |
| **Keunggulan** | Menghemat RAM, sangat bagus untuk kode besar yang jarang dieksekusi (mis. *error handling*). | Menghemat ukuran *executable* & RAM (**1 salinan** library seperti `libc` di-share banyak proses), update/bug-fix otomatis (pakai info versi). |
| **Dukungan OS** | **Tidak memerlukan dukungan khusus OS** (tanggung jawab programmer/library). | **Memerlukan dukungan OS** karena memori antarproses terproteksi; hanya OS yang boleh mengizinkan berbagi ruang memori. |

## 9.5 Contiguous Memory Allocation & Fragmentation
Pada alokasi kontigu (*variable-partition scheme*), setiap proses menempati 1 blok memori fisik yang berurutan. Ruang kosong yang tersisa disebut **hole**. Jika ada proses masuk berukuran $n$, OS mencari hole yang cukup besar (jika berlebih, hole dipecah; saat proses selesai, hole yang bersebelahan digabung/*merged*).

### Strategi Pemilihan Hole (*Dynamic Storage-Allocation Problem*)
1. **First-Fit:** Alokasikan hole **pertama** yang cukup besar. Pencarian langsung berhenti begitu ketemu $\rightarrow$ **umumnya paling cepat**.
2. **Best-Fit:** Alokasikan hole **terkecil** yang cukup besar. Harus memindai seluruh daftar (kecuali terurut berdasarkan ukuran) $\rightarrow$ menghasilkan sisa hole terkecil (sering terlalu kecil untuk dipakai).
3. **Worst-Fit:** Alokasikan hole **terbesar**. Harus memindai seluruh daftar $\rightarrow$ menghasilkan sisa hole terbesar.
- *Hasil Simulasi:* First-Fit dan Best-Fit lebih unggul dari Worst-Fit dalam waktu maupun utilisasi ruang; First-Fit umumnya lebih cepat daripada Best-Fit.

### Fragmentasi & Compaction
- **External Fragmentation:** Total memori kosong sebenarnya cukup untuk memenuhi permintaan, tetapi **terpecah-pecah menjadi hole kecil yang tidak kontigu** (terjadi pada First-Fit & Best-Fit).
  - **50-Percent Rule** (analisis statistik First-Fit): Untuk setiap $N$ blok teralokasi, rata-rata $0.5N$ blok hilang akibat fragmentasi $\rightarrow$ **$\frac{1}{3}$ memori tidak dapat digunakan!**
- **Internal Fragmentation:** Memori dialokasikan dalam satuan blok tetap yang sedikit lebih besar dari permintaan; **ruang sisa di dalam blok/partisi yang sudah dialokasikan** tidak terpakai (mis. hole 18.464 B, proses minta 18.462 B $\rightarrow$ sisa 2 B jadi *internal fragmentation*).
- **Solusi External Fragmentation:**
  1. **Compaction:** Menggeser semua proses ke satu ujung memori sehingga semua hole bergabung menjadi 1 blok besar. **Syarat mutlak:** hanya bisa dilakukan jika relokasi bersifat **dinamis (*execution-time*)** — tidak bisa jika *static* (*compile/load time*). Kelemahan: **mahal (overhead tinggi)**.
  2. **Paging:** Mengizinkan ruang alamat fisik proses bersifat **non-kontigu**.

## 9.6 Paging
Paging memecah memori fisik menjadi blok berukuran tetap bernama **frame**, dan memori logis menjadi blok berukuran sama bernama **page** (ukuran selalu **pangkat 2**, biasanya 4 KB – 1 GB).
- **Kelebihan:** **Menghilangkan external fragmentation** sepenuhnya (semua frame kosong dapat dipakai).
- **Kekurangan:** Masih ada **internal fragmentation** pada page terakhir proses. Rata-rata = **$\frac{1}{2}$ page per proses**; *worst case* = $n$ page + 1 byte (hampir 1 frame penuh terbuang).
- **Struktur Alamat Logis:** Jika ukuran ruang alamat logis = $2^m$ byte dan ukuran page = $2^n$ byte:
  - $m - n$ bit teratas = **Page Number ($p$)** $\rightarrow$ indeks ke **Page Table**.
  - $n$ bit terbawah = **Page Offset ($d$)** $\rightarrow$ perpindahan byte di dalam page/frame (tidak berubah saat translasi).
- **Langkah Translasi MMU:**
  1. Ekstrak $p$ dan gunakan sebagai indeks ke *page table*.
  2. Ambil **Frame Number ($f$)** dari entri page table tersebut.
  3. Ganti $p$ dengan $f$, gabungkan dengan $d$ $\rightarrow$ $\text{Physical Address} = (f \times \text{Page Size}) + d$.
- **Frame Table vs Page Table:**
  - **Page Table:** struktur data **per-proses** (pointer disimpan di PCB).
  - **Frame Table:** satu struktur data **system-wide** milik OS yang mencatat status setiap frame fisik (kosong/terpakai, milik proses & page mana).

### Dukungan Hardware: PTBR, TLB, dan ASID
- **Dedicated Registers:** Page table disimpan di register cepat $\rightarrow$ hanya layak jika page table kecil (~256 entri), memperlambat *context switch*.
- **PTBR (Page-Table Base Register):** Page table disimpan di **main memory**, PTBR menunjuk alamat awalnya (ganti proses cukup ubah 1 register). Masalah: setiap akses data butuh **2 akses memori** (1 ke page table + 1 ke data aktual $\rightarrow$ lambat 2$\times$).
- **TLB (Translation Look-Aside Buffer):** Cache hardware asosiatif berkecepatan sangat tinggi (32–1.024 entri) yang menyimpan pasangan `(page number, frame number)`. Pencarian dilakukan **paralel** terhadap semua key sekaligus.
  - **TLB Hit:** $p$ ditemukan di TLB $\rightarrow$ langsung dapat $f$ tanpa akses page table di RAM.
  - **TLB Miss:** $p$ tidak ada di TLB $\rightarrow$ akses page table di RAM untuk dapat $f$, lalu masukkan `(p, f)` ke TLB (jika penuh, ganti pakai LRU / round-robin / random; entri kernel penting bisa di-*wired down*).
- **ASID (Address-Space Identifier):** ID unik proses yang disimpan di tiap entri TLB.
  - **Fungsi:** Memberi proteksi antar-ruang alamat DAN memungkinkan TLB menyimpan entri beberapa proses sekaligus. Jika ASID tidak cocok $\rightarrow$ dianggap *TLB miss*.
  - **Jika TLB tidak mendukung ASID:** TLB **wajib di-flush (dikosongkan)** setiap *context switch*.

### Rumus Effective Access Time (EAT) dengan TLB
Misalkan $\alpha$ = **hit ratio** TLB ($0 \le \alpha \le 1$) dan $ma$ = *memory access time*:
1. **Model Silberschatz 10th Ed.** (waktu lookup TLB menyatu dalam *pipeline* CPU $\approx 0$):
   $$\text{EAT} = \alpha \cdot ma + (1 - \alpha) \cdot (2 \cdot ma)$$
   - *Contoh Buku ($ma = 10\text{ ns}$):*
     - $\alpha = 80\%$: $\text{EAT} = 0.80(10) + 0.20(20) = \mathbf{12\text{ ns}}$ (perlambatan 20%).
     - $\alpha = 99\%$: $\text{EAT} = 0.99(10) + 0.01(20) = \mathbf{10.1\text{ ns}}$ (perlambatan 1%).
2. **Model Umum (jika waktu lookup TLB $\epsilon$ diketahui di soal, mis. Latihan 9.25):**
   $$\text{EAT} = \alpha (\epsilon + ma) + (1 - \alpha) (\epsilon + 2 \cdot ma)$$
   - *Contoh Latihan 9.25 ($\epsilon = 2\text{ ns},\ ma = 50\text{ ns},\ \alpha = 0.75$):*
     $$\text{EAT} = 0.75(2 + 50) + 0.25(2 + 100) = 39 + 25.5 = \mathbf{64.5\text{ ns}}$$

### Proteksi & Shared Pages
- **Protection Bits** di setiap entri page table: *read-only*, *read-write*, *execute-only*. Menulis ke *read-only page* $\rightarrow$ *hardware trap*.
- **Valid-Invalid Bit:** `v` (valid) = page berada dalam ruang alamat logis proses; `i` (invalid) = page ilegal $\rightarrow$ trap ke OS. Alternatif untuk menghemat ukuran page table: gunakan **PTLR (Page-Table Length Register)**.
- **Shared Pages:** Beberapa proses dapat memetakan page table mereka ke frame fisik yang sama **asalkan kodenya bersifat *reentrant*** (tidak memodifikasi diri sendiri / *read-only*), contohnya `libc`.
  - *Contoh Buku:* 40 proses memakai `libc` (2 MB). Tanpa sharing = 80 MB; dengan *shared pages* = cukup **2 MB** di RAM (data & register tetap pribadi per proses).

## 9.7 Struktur Page Table
Untuk ruang alamat besar ($2^{32}$ s.d. $2^{64}$), page table linear terlalu besar (mis. 32-bit + page 4 KB $\rightarrow$ $2^{20}$ entri $\times 4\text{ B} = 4\text{ MB}$ per proses). Solusinya:

1. **Hierarchical / Multi-Level Paging (*Forward-Mapped*):**
   - Page table itu sendiri di-page-kan.
   - *Contoh 32-bit (2-level), page 4 KB:* $p_1$ (10 bit, *outer page table*) | $p_2$ (10 bit, *inner page table*) | $d$ (12 bit, *offset*).
   - *Keterbatasan 64-bit:* Membutuhkan terlalu banyak level (bisa sampai 7 level pada 64-bit penuh $\rightarrow$ akses memori sangat lambat). Oleh karena itu, arsitektur modern seperti **x86-64** dan **ARMv8** hanya menggunakan **48-bit virtual address** dengan **4-level paging**.
2. **Hashed Page Table:**
   - Umum untuk ruang alamat $> 32$-bit. Nomor page virtual di-*hash* ke *hash table*; tabrakan (*collision*) ditangani dengan *linked list* berisi 3 field: `(virtual page number, mapped frame number, pointer next)`.
   - Variasi untuk 64-bit: **Clustered Page Table** — 1 entri memetakan beberapa page sekaligus (mis. 16 page), sangat efisien untuk *sparse address space*.
3. **Inverted Page Table (IPT):**
   - Hanya ada **1 page table global** untuk seluruh sistem, dengan **1 entri per frame memori fisik** (bukan per page logis).
   - Tiap entri menyimpan pasangan `<pid / ASID, page-number>`. Jika cocok di indeks ke-$i$, maka alamat fisiknya adalah `<i, offset>`.
   - **Kelebihan:** Menghemat RAM secara drastis.
   - **Kekurangan:** (a) Pencarian lambat karena diurutkan berdasarkan alamat fisik $\rightarrow$ dibantu *hash table* & TLB; (b) **Sulit mengimplementasikan shared memory**, karena 1 frame fisik hanya memiliki 1 entri virtual dalam satu waktu.

## 9.8 Swapping
- **Standard Swapping:** Memindahkan **seluruh proses** antara RAM dan *backing store* (disk) untuk meningkatkan *degree of multiprogramming*. Jarang dipakai di OS modern karena waktu pindah terlalu lambat.
- **Swapping with Paging:** Memindahkan hanya **sebagian page** (*page out* ke backing store, *page in* ke RAM). Dipakai Linux & Windows.
- **Swapping pada Mobile Systems (iOS & Android):** **Tidak mendukung swapping dalam bentuk apa pun**, karena: (1) kapasitas *flash memory* terbatas, (2) jumlah siklus tulis (*write cycles*) flash terbatas sebelum rusak, (3) *throughput* antara RAM dan flash lambat.
  - **iOS:** Meminta aplikasi melepas memori secara sukarela saat RAM menipis; membuang data *read-only* (kode) agar bisa dimuat ulang dari flash nanti, **tidak pernah membuang data termodifikasi (stack)**; jika aplikasi gagal melepas memori $\rightarrow$ di-terminate OS.
  - **Android:** Serupa, dapat men-terminate proses saat RAM kurang, namun sebelumnya **menyimpan *application state* ke flash** agar bisa cepat dibuka kembali (*restart*).

---

# Bab 10 — Virtual Memory (Pekan 9)

## 10.1 Konsep Virtual Memory & Demand Paging
- **Virtual Memory** memisahkan memori logis dari memori fisik sehingga program **tidak perlu seluruhnya berada di RAM** untuk dieksekusi (ukuran program boleh jauh lebih besar dari RAM fisik).
- **Sparse Address Space:** Ruang alamat virtual memiliki *hole* besar di antara *heap* (tumbuh ke atas) dan *stack* (tumbuh ke bawah); frame fisik baru dialokasikan saat heap/stack tumbuh atau *shared library* di-link.
- **Demand Paging:** Page hanya dimuat ke RAM **saat diminta/diakses** selama eksekusi (*pure demand paging* = proses mulai tanpa 1 pun page di RAM).
- **Valid-Invalid Bit pada Demand Paging:**
  - `v` (*valid*): page legal **dan** sedang berada di RAM.
  - `i` (*invalid*): page ilegal **atau** legal tetapi sedang berada di *secondary storage* (backing store).

### 6 Langkah Penanganan Page Fault (Gambar 10.5 Silberschatz)
Ketika CPU mengakses page bertanda `i`, hardware memicu **trap (page fault)** ke OS:
1. Periksa **tabel internal** (biasanya di PCB) apakah akses tersebut legal (*valid*) atau ilegal (*invalid*).
2. Jika **ilegal**, hentikan (*terminate*) proses. Jika legal tapi belum ada di RAM, lakukan *page in*.
3. Cari **free frame** dari *free-frame list* (biasanya dibersihkan dengan teknik **zero-fill-on-demand** demi keamanan).
4. Jadwalkan operasi baca **secondary storage** untuk memuat page yang diminta ke frame kosong tersebut.
5. Setelah pembacaan selesai, perbarui tabel internal proses dan **page table** (ubah bit menjadi `v` dan catat nomor frame).
6. **Restart instruksi** yang tadi terhenti akibat trap sehingga proses berjalan seolah page selalu ada di RAM.

### Rumus Effective Access Time (EAT) Demand Paging
Misalkan $p$ = probabilitas *page fault* ($0 \le p \le 1$) dan $ma$ = *memory access time*:
$$\text{EAT} = (1 - p) \cdot ma + p \cdot \text{page fault time}$$
- 3 komponen utama *page-fault service time*: (1) melayani interrupt page fault, (2) membaca page dari disk (dominan!), (3) me-restart proses.
- *Contoh Silberschatz:* $ma = 200\text{ ns}$, rata-rata *page fault time* (HDD) = $8\text{ ms} = 8.000.000\text{ ns}$ (seek 5 ms + latency 3 ms + transfer 0,05 ms):
  $$\text{EAT} = (1 - p)(200) + p(8.000.000) = 200 + 7.999.800 \cdot p$$
  - Jika $p = 0.001$ (1 dari 1.000 akses): $\text{EAT} = 8.200\text{ ns} = 8.2\ \mu\text{s}$ (**melambat 40$\times$!**).
  - Agar degradasi performa $< 10\%$ ($\text{EAT} < 220\text{ ns}$): $20 > 7.999.800 \cdot p \implies p < 0.0000025$ (kurang dari 1 page fault per 399.990 akses!).
- *Varian dengan Dirty/Modify Bit (seperti Latihan 10.21):* Jika victim *dirty* dengan probabilitas $d$:
  $$\text{page fault time} = (1 - d) \cdot t_{\text{clean}} + d \cdot t_{\text{dirty}}$$

## 10.2 Copy-on-Write (COW)
- Mempercepat pembuatan proses lewat `fork()`. Parent dan child awalnya **berbagi page fisik yang sama** yang ditandai *copy-on-write*.
- Jika salah satu proses **menulis (memodifikasi)** page tersebut, barulah OS mengambil free frame dan membuat salinan khusus untuk proses yang menulis. Page *read-only* (kode) tidak perlu ditandai COW karena selalu bisa di-share.
- Sangat efisien karena child sering langsung memanggil `exec()`.
- **Bandingkan dengan `vfork()`:** Parent ditangguhkan (*suspended*), child langsung memakai ruang alamat parent **tanpa COW** (perubahan oleh child terlihat oleh parent). Hanya aman jika child langsung memanggil `exec()`.

## 10.3 Page Replacement
Jika terjadi *page fault* dan **tidak ada free frame**, OS memilih satu **victim frame** untuk diganti.
- **Modify Bit (Dirty Bit):** Di-set `1` oleh hardware saat ada byte di page yang ditulis.
  - Jika `modify bit = 1`: victim **harus ditulis ulang (page-out)** ke swap space sebelum diganti (2 transfer disk).
  - Jika `modify bit = 0` (*clean* / *read-only*): victim **langsung ditimpa** tanpa write-out $\rightarrow$ **menghemat 50% waktu I/O**.

### Perbandingan Algoritma Page Replacement
> **Reference String Standar Silberschatz (3 Frames):**  
> `7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1` (20 referensi)

| Algoritma | Aturan Pemilihan Victim | Page Faults (Contoh Buku) | Bebas Belady's Anomaly? | Catatan Penting |
| :--- | :--- | :---: | :---: | :--- |
| **FIFO** | Ganti page yang **paling lama berada di memori** (paling dulu masuk). | **15** | **TIDAK** | Mudah diimplementasi (queue), tapi bisa membuang page yang masih sering dipakai. |
| **Optimal (OPT / MIN)** | Ganti page yang **paling lama tidak akan digunakan di masa depan**. | **9** | **YA** (Stack Alg.) | Page fault minimum teoritis; **tidak bisa diimplementasikan nyata** (butuh tahu masa depan), hanya untuk *benchmark*. |
| **LRU** (*Least Recently Used*) | Ganti page yang **paling lama tidak digunakan di masa lalu**. | **12** | **YA** (Stack Alg.) | Aproksimasi terbaik dari OPT; butuh dukungan hardware khusus. |

- **Belady's Anomaly:** Fenomena pada algoritma tertentu (seperti **FIFO**) di mana **menambah jumlah frame justru meningkatkan jumlah page fault**.
  - *Contoh Klasik Buku:* Reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`:
    - Dengan **3 frames** $\rightarrow$ **9 page faults**.
    - Dengan **4 frames** $\rightarrow$ **10 page faults**!
  - **Stack Algorithm** (OPT dan LRU) dijamin **bebas Belady's Anomaly** karena himpunan page pada $n$ frame selalu merupakan subset dari himpunan page pada $n+1$ frame.

### Implementasi LRU
1. **Counters:** Setiap entri page table punya field *time-of-use* + CPU punya *logical clock* yang naik tiap referensi memori. Saat ganti, cari nilai terkecil (butuh *search* & tulis ke page table tiap akses memori, rawan *clock overflow*).
2. **Stack:** Simpan nomor page dalam *doubly linked list*. Page yang diakses dipindah ke **top (MRU)**; victim selalu ada di **bottom/tail (LRU)**. Tanpa *search*, tetapi tiap update mengubah maksimal **6 pointer**.

### LRU-Approximation Algorithms (Menggunakan Reference Bit)
Hardware men-set **reference bit = 1** tiap kali page dibaca/ditulis; OS meresetnya ke 0 secara berkala.
1. **Additional-Reference-Bits:** Setiap page punya *8-bit shift register*. Tiap interval timer (mis. 100 ms), OS menggeser *reference bit* ke MSB (bit paling kiri) dan menggeser bit lain ke kanan. Nilai *unsigned integer* **terkecil** = LRU (mis. `00000000` belum dipakai 8 periode; `11000100` lebih baru dari `01110111`).
2. **Second-Chance (Clock Algorithm):** Berbasis FIFO dalam *circular queue* dengan jarum penunjuk (*clock hand*).
   - Jika `ref = 0` $\rightarrow$ **ganti page ini**.
   - Jika `ref = 1` $\rightarrow$ beri **kesempatan kedua** (reset `ref = 0`, geser jarum ke page berikutnya).
   - *Worst case:* Jika semua bit = 1, jarum berputar penuh mereset semua bit lalu memilih page pertama $\rightarrow$ **merosot menjadi FIFO**.
3. **Enhanced Second-Chance:** Memakai pasangan terurut **`(reference bit, modify bit)`** untuk meminimalkan I/O write-out:
   - Kelas 1: **`(0, 0)`** — Tidak baru dipakai, *clean* $\rightarrow$ **terbaik untuk diganti**.
   - Kelas 2: **`(0, 1)`** — Tidak baru dipakai, *dirty* $\rightarrow$ perlu ditulis ke disk sebelum diganti.
   - Kelas 3: **`(1, 0)`** — Baru dipakai, *clean* $\rightarrow$ kemungkinan besar segera dipakai lagi.
   - Kelas 4: **`(1, 1)`** — Baru dipakai, *dirty* $\rightarrow$ **terburuk untuk diganti**.
   - Pilih page pertama yang ditemukan pada **kelas non-kosong terendah** (mungkin butuh beberapa putaran scan).

### Counting-Based Page Replacement (Jarang Dipakai)
- **LFU (Least Frequently Used):** Ganti page dengan *reference count* terkecil. *Kelemahan:* page yang dipakai intensif di awal tetapi tak pernah dipakai lagi tetap bertahan di RAM (solusi: geser kanan 1 bit berkala / *exponential decay*).
- **MFU (Most Frequently Used):** Ganti page dengan *count* terbesar (asumsi: page ber-count kecil baru saja masuk dan belum sempat dipakai).

## 10.4 Allocation of Frames
- **Batas Minimum Frame:** Ditentukan oleh **arsitektur set instruksi CPU** (harus cukup menampung semua page yang direferensikan dalam 1 instruksi agar bisa di-restart saat page fault, mis. *indirect addressing* butuh minimal 3 frame). **Batas Maksimum:** jumlah RAM fisik.
- **Algoritma Alokasi ($m$ frame untuk $n$ proses):**
  1. **Equal Allocation:** Setiap proses mendapat $\lfloor m / n \rfloor$ frame.
  2. **Proportional Allocation:** Sesuai ukuran memori virtual proses $s_i$, dengan $S = \sum s_i$:
     $$a_i = \frac{s_i}{S} \times m$$
     *Contoh Buku:* $m = 62$, $s_1 = 10$ (student), $s_2 = 127$ (database), $S = 137 \implies a_1 = \frac{10}{137} \times 62 \approx \mathbf{4}$, $a_2 = \frac{127}{137} \times 62 \approx \mathbf{57}$.
- **Global vs Local Replacement:**
  - **Global:** Proses boleh merebut frame dari proses lain. **Throughput sistem lebih tinggi** (paling umum dipakai), tetapi performa 1 proses tidak konsisten karena dipengaruhi proses lain.
  - **Local:** Proses hanya boleh mengganti frame miliknya sendiri. Performa lebih stabil & membatasi penyebaran thrashing, namun tidak bisa memanfaatkan frame menganggur milik proses lain.
- **Reclaiming Pages:** Kernel *reaper* (mis. `kswapd` di Linux) aktif merebut page saat memori bebas turun di bawah **minimum threshold**, dan berhenti saat kembali mencapai **maximum threshold**. Jika kondisi kritis di Linux $\rightarrow$ **OOM (Out-of-Memory) Killer** menghentikan proses dengan *OOM score* tertinggi.
- **Major vs Minor Page Fault:**
  - **Major (Hard) Page Fault:** Page tidak ada di RAM $\rightarrow$ wajib baca dari disk (lambat).
  - **Minor (Soft) Page Fault:** Page sebenarnya sudah ada di RAM (mis. *shared library* atau masih di *free-frame list* sebelum di-zero-out), cukup perbarui page table (jauh lebih cepat).

## 10.5 Thrashing
- **Definisi:** Kondisi saat proses menghabiskan **lebih banyak waktu untuk paging daripada eksekusi** karena jumlah frame yang dimilikinya kurang dari kebutuhan *working set*-nya.
- **Penyebab:** CPU utilization turun karena proses antre di *paging device* $\rightarrow$ scheduler mengira CPU kurang kerja dan **menaikkan degree of multiprogramming** $\rightarrow$ proses baru mencuri frame proses lain $\rightarrow$ page fault makin meledak $\rightarrow$ **CPU utilization anjlok drastis**.
- **Solusi Pencegahan (berbasis Locality Model):**
  1. **Working-Set Model ($\Delta$):**
     - **Working Set $WS(t)$:** himpunan page unik yang direferensikan dalam jendela $\Delta$ referensi terakhir (*working-set window*).
     - Jika $\Delta$ terlalu kecil $\rightarrow$ tidak mencakup seluruh *locality*; jika $\Delta$ terlalu besar $\rightarrow$ menumpuk beberapa *locality*.
     - Total kebutuhan frame: $D = \sum WSS_i$.
     - Jika **$D > m$** (total permintaan > frame tersedia) $\rightarrow$ **Thrashing pasti terjadi!** OS harus memilih proses untuk di-*suspend* (*swap out*).
  2. **Page-Fault Frequency (PFF):** Pendekatan langsung menggunakan *upper bound* dan *lower bound* pada tingkat *page fault*:
     - Jika PFR $>$ *upper bound* $\rightarrow$ **tambah frame** ke proses.
     - Jika PFR $<$ *lower bound* $\rightarrow$ **kurangi frame** dari proses.

## 10.6 Memory Compression & Kernel Memory Allocation
- **Memory Compression:** Alternatif swapping (sangat penting di **iOS & Android**, juga dipakai **macOS** dengan *WKdm* dan **Windows 10** dengan *Xpress*). Beberapa *modified frame* (mis. 3 frame) dikompres dan disimpan ke dalam **1 compressed frame** di RAM, membebaskan frame sisanya tanpa menulis ke disk. Jika diakses lagi $\rightarrow$ page fault $\rightarrow$ dekompresi.
- **Mengapa Kernel Memory Dialokasikan Terpisah?**
  1. Kernel sering meminta struktur data kecil ($<$ 1 page) dan biasanya tidak di-page out $\rightarrow$ harus meminimalkan fragmentasi.
  2. Beberapa perangkat hardware (DMA) berinteraksi langsung dengan memori fisik $\rightarrow$ membutuhkan halaman yang **fisik kontigu**.
- **2 Strategi Alokasi Memori Kernel:**
  1. **Buddy System:**
     - Alokasi dari segmen fisik kontigu menggunakan **power-of-2 allocator** (4 KB, 8 KB, 16 KB, dst.). Permintaan dibulatkan ke pangkat 2 terdekat di atasnya.
     - *Contoh Buku:* Segmen 256 KB, kernel minta 21 KB $\rightarrow$ belah 128 KB $\rightarrow$ 64 KB $\rightarrow$ **32 KB** dialokasikan.
     - **Kelebihan:** Penggabungan kembali blok kosong yang bersebelahan (**coalescing**) sangat cepat.
     - **Kekurangan:** **Internal fragmentation tinggi** (bisa mendekati 50%, mis. minta 33 KB $\rightarrow$ dapat 64 KB).
  2. **Slab Allocator:**
     - **Slab** = 1+ halaman fisik kontigu. **Cache** = 1+ slab, **1 cache khusus untuk setiap tipe objek kernel** (mis. `task_struct`, *file objects*, *semaphores*).
     - Status slab: **Full** (semua terpakai), **Empty** (semua kosong), **Partial** (sebagian terpakai). Urutan prioritas alokasi: **Partial $\rightarrow$ Empty $\rightarrow$ buat slab baru**.
     - **Kelebihan:** (1) **Tidak ada fragmentasi** (ukuran pas dengan objek), (2) **sangat cepat** karena objek sudah *pre-allocated*.
     - *Implementasi Linux:* `SLAB` $\rightarrow$ `SLOB` (*embedded*, *first-fit* pada 3 list) $\rightarrow$ **`SLUB`** (default sejak Linux 2.6.24, overhead lebih rendah & skalabel untuk multi-CPU).

## 10.7 Pertimbangan Lain (Other Considerations)
- **Prepaging:** Memuat sebagian/seluruh page yang diprediksi dibutuhkan (mis. *working set* saat proses di-resume) sekaligus untuk menghindari badai page fault di awal. Menguntungkan jika biaya $s \cdot \alpha$ page fault yang dihemat $>$ biaya memuat $s \cdot (1 - \alpha)$ page yang tak terpakai.
- **Page Size (Trade-Off):**
  - **Page kecil:** mengurangi *internal fragmentation*, resolusi *locality* lebih presisi (total I/O lebih sedikit).
  - **Page besar:** memperkecil ukuran *page table*, mengurangi jumlah *page fault*, dan I/O disk lebih efisien (karena *seek* + *latency* jauh mendominasi *transfer time*). Tren modern: makin besar (4 KB, 8 KB, *huge pages* 2 MB / 1 GB).
- **TLB Reach:** Total memori yang dapat diakses langsung melalui TLB:
  $$\text{TLB Reach} = \text{Jumlah Entri TLB} \times \text{Page Size}$$
  Ideal: seluruh *working set* muat dalam *TLB reach*. Cara memperbesar: tambah entri TLB (mahal & boros daya) atau **perbesar ukuran page / gunakan *multiple page sizes*** (*huge pages* di Linux, *contiguous bit* di ARMv8).
- **Inverted Page Tables pada Demand Paging:** Karena IPT hanya mencatat page yang sedang ada di RAM, saat *page fault* OS tidak tahu lokasi page di disk $\rightarrow$ wajib menyimpan **external page table** per proses (bisa di-page out ke disk, tetapi berisiko memicu *nested page fault* saat lookup!).
- **Program Structure (Pengaruh pada Page Fault):**
  - *Contoh Klasik Silberschatz:* Array `int data[128][128]` disimpan **row-major** (baris demi baris) dengan page size = 128 words (1 baris = 1 page), frame tersedia $< 128$:
    - **Kolom dulu (`for j` di luar, `for i` di dalam):** melompati baris tiap iterasi $\rightarrow$ $128 \times 128 = \mathbf{16.384\text{ page faults}}$!
    - **Baris dulu (`for i` di luar, `for j` di dalam):** menyelesaikan 1 page penuh sebelum pindah $\rightarrow$ hanya $\mathbf{128\text{ page faults}}$!
  - **Stack** memiliki *locality* sangat baik; **hash table** memiliki *locality* buruk.

---

# Bab 11 — Mass-Storage Structure (Pekan 10)

## 11.1 Struktur Hard Disk Drive (HDD)
- **Komponen Fisik:**
  - **Platter:** piringan melingkar berlapis magnetik (2 permukaan), diputar oleh **spindle** (umumnya 5.400, 7.200, 10.000, atau 15.000 RPM).
  - **Read-Write Head:** melayang sangat tipis (skala mikron) di atas tiap permukaan platter, terpasang pada **disk arm** yang bergerak serentak. Jika head menyentuh permukaan platter $\rightarrow$ **Head Crash** (kerusakan permanen).
  - **Track:** lintasan melingkar konsentris pada permukaan platter.
  - **Sector:** sub-bagian terkecil dari track (unit transfer terkecil, umumnya **512 B** atau **4 KB**).
  - **Cylinder:** kumpulan seluruh track pada posisi arm yang sama di semua permukaan platter.
- **Metrik Kinerja HDD:**
  - **Seek Time:** waktu menggerakkan disk arm ke *cylinder* tujuan.
  - **Rotational Latency:** waktu menunggu platter berputar hingga *sector* tujuan tepat di bawah head.
    $$\text{Average Rotational Latency} = \frac{1}{2} \times \frac{60}{\text{RPM}}\text{ detik}$$
  - **Positioning Time (Random-Access Time):** $\text{Seek Time} + \text{Rotational Latency}$.
  - **Transfer Time:** waktu mengalirkan data antara drive dan komputer $= \frac{\text{Ukuran Data}}{\text{Transfer Rate}}$.
- **Address Mapping:** OS memandang disk sebagai array 1 dimensi dari **Logical Block Address (LBA)**, dipetakan internal oleh *device controller*.
- **CAV vs CLV:** HDD menggunakan **CAV (Constant Angular Velocity)** — kecepatan putar (RPM) konstan, kerapatan bit berkurang dari dalam ke luar. CD/DVD menggunakan **CLV (Constant Linear Velocity)** — kerapatan bit seragam, kecepatan putar berubah.

## 11.2 Nonvolatile Memory (NVM / SSD)
- Berbasis elektronik (**NAND flash** + controller), tanpa komponen mekanis $\rightarrow$ **tidak ada seek time & rotational latency**, hemat daya, tahan guncangan, **IOPS acak jauh lebih tinggi** (ratusan ribu IOPS vs ratusan IOPS pada HDD). Antarmuka tercepat: **NVMe** (langsung ke bus PCIe).
- **Karakteristik Kunci NAND Flash:**
  - **Page vs Block:** Dibaca dan ditulis dalam satuan **page**, tetapi **tidak dapat ditimpa langsung (*no overwrite*)** — sel harus dihapus (**erase**) terlebih dahulu dalam satuan **block** (terdiri dari banyak page).
  - Urutan kecepatan: **Read (tercepat) $>$ Write $\gg$ Erase (paling lambat)**.
  - Sel NAND aus setelah $\sim 100.000$ siklus *program-erase* $\rightarrow$ umur SSD diukur dalam **DWPD (Drive Writes Per Day)**.
- **Algoritma Controller SSD:**
  - **FTL (Flash Translation Layer):** memetakan LBA ke *physical page* yang valid, dan menandai versi lama sebagai *invalid*.
  - **Garbage Collection (GC):** menyalin *valid pages* dari suatu block ke lokasi baru, lalu menghapus (*erase*) block lama agar bebas kembali. Menyebabkan **Write Amplification** (1 *write* aplikasi memicu beberapa *read/write/erase* internal, menurunkan performa tulis).
  - **Over-Provisioning:** menyisihkan sebagian kapasitas (sering **~20%**) sebagai area cadangan agar GC dan penulisan tetap cepat.
  - **Wear Leveling:** meratakan siklus *erase* ke seluruh block fisik agar tidak ada block yang cepat rusak duluan.
  - **TRIM:** mekanisme bagi file system untuk memberi tahu SSD ketika file dihapus, sehingga controller dapat langsung menandai block/page tersebut *invalid* dan menghapusnya lebih awal (meningkatkan umur & kecepatan SSD).
- **NVM Scheduling:** Tidak memerlukan algoritma pengurangan gerak head; umumnya memakai **FCFS sederhana** (mis. Linux **NOOP** yang menggabungkan request bersebelahan).

## 11.3 Disk Scheduling (HDD) — Contoh Hitung Silberschatz!
> **Soal Standar Buku Silberschatz (Silinder `0` s.d. `199`):**  
> Antrean request (*queue*): `98, 183, 37, 122, 14, 124, 65, 67`  
> Posisi awal head: **`53`**

1. **FCFS (First-Come, First-Served):**
   - Dilayani sesuai urutan datang: `53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67`.
   - Total *head movement*:
     $$|98-53| + |183-98| + |37-183| + |122-37| + |14-122| + |124-14| + |65-124| + |67-65|$$
     $$= 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = \mathbf{640\text{ silinder}}$$
   - *Karakteristik:* Adil (*fair*), bebas *starvation*, tapi gerak head liar (*wild swing*) $\rightarrow$ lambat.

2. **SSTF (Shortest Seek Time First):**
   - Selalu pilih request yang **jaraknya paling dekat** dengan posisi head saat ini.
   - Urutan: `53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183`.
   - Total *head movement*:
     $$|65-53| + |67-65| + |37-67| + |14-37| + |98-14| + |122-98| + |124-122| + |183-124|$$
     $$= 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = \mathbf{236\text{ silinder}}$$
   - *Karakteristik:* Jauh lebih cepat dari FCFS, tapi **rentan starvation** (memihak silinder tengah, mengabaikan ujung).

3. **SCAN (Elevator Algorithm):**
   - Head bergerak ke satu ujung disk (sampai menyentuh ujung `0` atau `199`), melayani semua request di jalan, lalu berbalik arah.
   - *Asumsi arah awal menuju `0` (seperti Gambar 11.7 buku):*
     `53 → 37 → 14 → 0 → 65 → 67 → 98 → 122 → 124 → 183`.
   - Total *head movement*: $(53 - 0) + (183 - 0) = 53 + 183 = \mathbf{236\text{ silinder}}$.
   - *(Catatan: jika arah awal menuju `199`, urutannya `53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 37 → 14` = $(199-53)+(199-14) = 331$ silinder).*

4. **C-SCAN (Circular SCAN):**
   - Menyediakan **waktu tunggu lebih seragam (*uniform wait time*)**. Head bergerak satu arah hingga ujung disk, lalu **langsung kembali ke ujung awal tanpa melayani request di perjalanan balik**.
   - *Asumsi arah awal menuju `199` (Gambar 11.8 buku):*
     `53 → 65 → 67 → 98 → 122 → 124 → 183 → 199 → 0 → 14 → 37`.
   - Total *head movement*:
     - **Konvensi umum (lompatan `199 → 0` dihitung):** $(199 - 53) + (199 - 0) + (37 - 0) = 146 + 199 + 37 = \mathbf{382\text{ silinder}}$.
     - *(Jika lompatan balik diabaikan oleh soal tertentu: $146 + 37 = 183$ silinder).*

5. **LOOK (Varian Praktis SCAN):**
   - Sama seperti SCAN, tetapi head **tidak perlu menyentuh ujung fisik `0`/`199`** — langsung berbalik setelah melayani request terjauh pada arah tersebut.
   - *Arah awal menuju `0`:* `53 → 37 → 14 → 65 → 67 → 98 → 122 → 124 → 183`.
   - Total *head movement*: $(53 - 14) + (183 - 14) = 39 + 169 = \mathbf{208\text{ silinder}}$.

6. **C-LOOK (Varian Praktis C-SCAN):**
   - Sama seperti C-SCAN, tetapi langsung melompat dari request terjauh ke request terendah tanpa menyentuh `199` maupun `0`.
   - *Arah awal menuju `199`:* `53 → 65 → 67 → 98 → 122 → 124 → 183 → 14 → 37`.
   - Total *head movement*:
     - **Lompatan dihitung:** $(183 - 53) + (183 - 14) + (37 - 14) = 130 + 169 + 23 = \mathbf{322\text{ silinder}}$.
     - *(Lompatan diabaikan: $130 + 23 = 153$ silinder).*

> **Linux I/O Schedulers:** **Deadline** (4 antrean: 2 read, 2 write — C-SCAN + pencegahan starvation batas umur 500 ms), **CFQ** (*Completely Fair Queuing*), dan **NOOP** (FCFS + merge, optimal untuk SSD/NVM).

## 11.4 Error Detection, Correction (ECC), & Bad Blocks
- **Parity Bit:** Dihitung dengan **XOR**; mendeteksi semua *single-bit error*, tapi bisa gagal mendeteksi *double-bit error*.
- **Checksum & CRC (Cyclic Redundancy Check):** Mendeteksi *multi-bit error* (CRC umum di jaringan).
- **ECC (Error-Correcting Code):** Tidak hanya mendeteksi, tetapi juga **memperbaiki** error (per-sector di HDD, per-page di SSD).
  - Error yang bisa diperbaiki = **recoverable soft error**.
  - Error yang terlalu parah untuk diperbaiki = **unrecoverable hard error** (data hilang).
- **Bad Block Recovery:**
  - **Sector Sparing (Forwarding):** Controller memetakan ulang sektor rusak ke *spare sector* (sebaiknya di cylinder yang sama agar tidak merusak optimasi disk scheduling).
  - **Sector Slipping:** Menggeser pemetaan seluruh sektor dari sektor rusak hingga *spare sector* sebanyak 1 posisi agar urutan tetap berdekatan.

## 11.5 Storage Attachment
| Jenis | Mekanisme & Protokol | Karakteristik Utama |
| :--- | :--- | :--- |
| **Host-Attached Storage** | Port I/O lokal: **SATA, SAS, NVMe (PCIe), USB, Thunderbolt, Fibre Channel**. | Akses langsung level blok oleh 1 host; performa tinggi & latensi rendah. |
| **NAS (Network-Attached Storage)** | Diakses lewat **LAN/WAN** via RPC: **NFS** (Linux/UNIX), **CIFS/SMB** (Windows) untuk file system; atau **iSCSI** untuk level blok via IP. | Mudah berbagi file di LAN, tetapi **berbagi bandwidth dengan jaringan data utama** (latensi naik saat beban tinggi). |
| **SAN (Storage-Area Network)** | **Jaringan privat khusus** (Fibre Channel, InfiniBand, iSCSI) menghubungkan server & *storage array*. | Terpisah dari LAN klien $\rightarrow$ fleksibel (alokasi kapasitas dinamis antar-server), performa tinggi, mahal. |
| **Cloud Storage** | Diakses lewat **Internet/WAN** berbasis **API** (mis. Amazon S3, Dropbox, OneDrive, iCloud). | Menggunakan API (bukan NFS/CIFS) agar tahan terhadap latensi tinggi dan putusnya koneksi WAN. |

## 11.6 RAID Structure (*Redundant Arrays of Independent Disks*)
RAID menggabungkan banyak drive untuk meningkatkan **Reliability** (via *redundancy*: mirroring/parity) dan **Performance** (via *parallelism*: *bit-level* atau *block-level striping*).
- **MTBF Array (tanpa redundansi):** Jika 1 disk punya $\text{MTBF} = 100.000$ jam, maka array 100 disk punya $\text{MTBF} = \frac{100.000}{100} = 1.000$ jam ($\approx 41.66$ hari).
- **MTTDL (Mean Time to Data Loss) Mirrored (RAID 1):**
  $$\text{MTTDL} = \frac{\text{MTBF}^2}{2 \times \text{MTTR}}$$
  *Contoh Buku:* $\text{MTBF} = 100.000\text{ jam},\ \text{MTTR} = 10\text{ jam} \implies \text{MTTDL} = \frac{100.000^2}{2 \times 10} = 500 \times 10^6\text{ jam} \approx 57.000\text{ tahun}$.

### Ringkasan Level RAID (Silberschatz)
| Level | Mekanisme Utama | Min. Disk | Kapasitas Efektif ($N$ disk) | Toleransi Gagal | Kelebihan & Kekurangan |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **RAID 0** | Block-level **striping**, tanpa redundansi | 2 | $N$ (100%) | **0 disk** | Performa tertinggi, tapi 1 disk mati = semua data hilang. |
| **RAID 1** | **Mirroring** (duplikasi 100%) | 2 | $N / 2$ (50%) | **1 disk** per pasang | Reliabilitas tinggi, **rebuild paling cepat** (cukup copy), overhead ruang besar (50%). |
| **RAID 4** | Block striping + **1 dedicated parity disk** (XOR/ECC) | 3 | $N - 1$ | **1 disk** | Hemat ruang dibanding RAID 1, tapi **bottleneck** pada parity disk untuk *small write* (**read-modify-write** = 4 akses disk: baca data lama, baca parity lama, tulis data baru, tulis parity baru). |
| **RAID 5** | Block striping + **distributed parity** | 3 | $N - 1$ | **1 disk** | Parity disebar ke semua disk (hilangkan bottleneck RAID 4). Paling populer untuk data moderat; rebuild cukup lama. |
| **RAID 6** | **P + Q redundancy** (2 blok parity independen: XOR + *Galois field*) | 4 | $N - 2$ | **2 disk** bersamaan | Tahan kegagalan ganda (cocok untuk array besar); overhead tulis lebih tinggi dari RAID 5. |
| **RAID 0+1** | **Stripe dulu, lalu di-mirror** (*Mirror of Stripes*) | 4 | $N / 2$ (50%) | 1 disk (rusak 1 disk = **seluruh stripe** tak bisa diakses) | Performa + reliabilitas tinggi, tapi jika 1 disk gagal, seluruh stripe-nya mati $\rightarrow$ menjadi RAID 0 tunggal. |
| **RAID 1+0 (RAID 10)** | **Mirror berpasangan dulu, lalu di-stripe** (*Stripe of Mirrors*) | 4 | $N / 2$ (50%) | $\ge 1$ disk (asal bukan pasangan mirror yang sama) | **Lebih andal dari RAID 0+1!** Jika 1 disk mati, hanya disk itu yang nonaktif; pasangan mirror-nya & seluruh disk lain tetap jalan. |

- **Catatan Tambahan RAID:**
  - **Hot Spare:** Disk cadangan siaga yang otomatis dipakai untuk *rebuild* saat ada disk yang rusak.
  - **Kelemahan RAID:** Hanya melindungi dari kegagalan media fisik, **tidak** melindungi dari *torn writes*, bug software/controller, atau korupsi struktur file system $\rightarrow$ diatasi oleh **ZFS / BTRFS** yang menyimpan *checksum* data & metadata di dalam *pointer*-nya.

---

# Rumus Wajib Hafal & Jebakan Ujian Bab 9–11

## A. Daftar Rumus Wajib Hafal
| Topik | Rumus | Keterangan |
| :--- | :--- | :--- |
| **Proteksi Base–Limit** | $\text{base} \le \text{addr} < \text{base} + \text{limit}$ | Alamat legal di user mode. |
| **Bit Alamat Paging** | $\text{Logical} = m\text{ bit},\ \text{Page} = 2^n \implies p = m-n\text{ bit},\ d = n\text{ bit}$ | $\text{Physical Addr} = f \times \text{Page Size} + d$. |
| **Jumlah Entri Page Table** | Konvensional $= \dfrac{\text{Logical Space}}{\text{Page Size}}$ ; Inverted $= \dfrac{\text{Physical Memory}}{\text{Page Size}}$ | IPT jumlah entrinya bergantung pada **RAM fisik**, bukan ruang virtual! |
| **EAT Paging + TLB (Pipeline)** | $\text{EAT} = \alpha \cdot ma + (1 - \alpha)(2 \cdot ma)$ | Jika lookup TLB $\epsilon = 0$. |
| **EAT Paging + TLB (Umum)** | $\text{EAT} = \alpha (\epsilon + ma) + (1 - \alpha)(\epsilon + 2 \cdot ma)$ | Jika lookup TLB $\epsilon > 0$ diketahui di soal. |
| **EAT Demand Paging** | $\text{EAT} = (1 - p)\cdot ma + p \cdot t_{\text{page fault}}$ | Jika ada dirty ratio $d$: $t_{\text{pf}} = (1-d)t_{\text{clean}} + d \cdot t_{\text{dirty}}$. |
| **Proportional Allocation** | $a_i = \dfrac{s_i}{\sum s_j} \times m$ | $m$ = total frame tersedia. |
| **Syarat Thrashing (WS)** | $D = \sum WSS_i > m \implies \text{Thrashing}$ | Solusi: suspend/swap-out proses. |
| **TLB Reach** | $\text{TLB Reach} = \text{Jumlah Entri TLB} \times \text{Page Size}$ | Diperbesar via *huge pages* / tambah entri. |
| **HDD Rotational Latency** | $\text{Avg. Rotational Latency} = \dfrac{1}{2} \times \dfrac{60}{\text{RPM}}\text{ detik}$ | $\text{Positioning Time} = \text{Seek} + \text{Rot. Latency}$. |
| **MTBF & MTTDL RAID** | $\text{MTBF}_{\text{array}} = \dfrac{\text{MTBF}}{N}$ ; $\text{MTTDL}_{\text{RAID 1}} = \dfrac{\text{MTBF}^2}{2 \cdot \text{MTTR}}$ | Untuk kegagalan independen. |

---

## B. Jebakan Ujian Klasik (Wajib Waspada!)
1. **TLB Hit dengan Page Fault — MUNGKINKAH?**
   - **TIDAK MUNGKIN!** Entri di TLB hanya berisi terjemahan untuk page yang **valid dan sedang berada di RAM**. Jika terjadi *TLB hit*, maka *page fault* tidak mungkin terjadi. (Yang mungkin hanya: *TLB hit + no fault*, *TLB miss + no fault*, dan *TLB miss + page fault*).
2. **Valid-Invalid Bit di Bab 9 vs Bab 10:**
   - Di **Bab 9 (Paging biasa)**: `i` pasti berarti **alamat ilegal** (di luar ruang alamat proses).
   - Di **Bab 10 (Demand Paging)**: `i` punya **2 kemungkinan** — ilegal, ATAU legal tetapi sedang berada di **backing store (disk)** (sehingga OS wajib mengecek tabel internal di PCB dulu sebelum men-terminate proses!).
3. **Belady's Anomaly:**
   - **Hanya terjadi pada FIFO** (dan algoritma non-stack). **OPT dan LRU TIDAK PERNAH** mengalami Belady's Anomaly karena keduanya adalah *stack algorithm*.
4. **Dynamic Loading vs Dynamic Linking (Soal Dukungan OS):**
   - *Dynamic Loading* **tidak butuh dukungan khusus OS**; *Dynamic Linking / Shared Libraries* **butuh dukungan OS**.
5. **Fragmentasi (Internal vs External) di Berbagai Skema:**
   - *Contiguous Allocation (Variable Partition):* **External fragmentation** (50-percent rule).
   - *Paging:* **TIDAK ADA external fragmentation**, hanya **internal fragmentation** (rata-rata $\frac{1}{2}$ page).
   - *Buddy System:* **Internal fragmentation tinggi** (bisa hampir 50%).
   - *Slab Allocator:* **TIDAK ADA fragmentasi**.
6. **RAID 0+1 vs RAID 1+0 (RAID 10):**
   - Jangan terbalik! **RAID 0+1** = *stripe* dulu baru *mirror* (1 disk rusak $\rightarrow$ 1 stripe penuh mati). **RAID 1+0** = *mirror* dulu baru *stripe* (1 disk rusak $\rightarrow$ hanya disk itu yang mati, **lebih andal**).
7. **SCAN vs LOOK & C-SCAN vs C-LOOK:**
   - Pada **SCAN / C-SCAN**, head **wajib menyentuh ujung disk (`0` atau `199`)** sebelum berbalik/melompat! Pada **LOOK / C-LOOK**, head langsung berbalik/melompat di **request terjauh** (tidak menyentuh `0`/`199`).
   - Pada **C-SCAN / C-LOOK**, perhatikan apakah soal menghitung jarak lompatan balik (`199 → 0`) sebagai *head movement* — tuliskan langkah perhitungannya secara eksplisit agar aman!
8. **Inverted Page Table & Shared Memory:**
   - IPT menghemat RAM, tetapi **tidak mudah mendukung shared memory** (1 frame fisik = 1 entri `<pid, page>`) dan saat dipakai di *demand paging* tetap butuh **external page table** per proses.
9. **Program Structure (Row-Major vs Column-Major):**
   - Bahasa C/C++/Java menyimpan array 2D secara **row-major** (baris berurutan di memori). Selalu iterasi **baris di luar (`i`), kolom di dalam (`j`)** agar *page fault* minimal (128 vs 16.384 pada contoh $128 \times 128$).
10. **Mobile OS & Swapping:**
    - iOS dan Android **tidak melakukan swapping ke flash** karena batas siklus tulis & *throughput* rendah; sebagai gantinya mereka memakai **memory compression** dan *reclaiming* / terminasi aplikasi.
