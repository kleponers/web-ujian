# Catatan Lengkap UAS Sistem Operasi — Bab 13, 14, 16, dan 17
**Referensi Utama:** Silberschatz, Galvin, & Gagne — *Operating System Concepts (10th Edition)*
**Cakupan Materi:**
- **Pekan 11:** Bab 13 — File-System Interface
- **Pekan 12:** Bab 14 — File-System Implementation
- **Pekan 13:** Bab 16 — Security & Bab 17 — Protection

---

## 1. Bab 13 — File-System Interface (Pekan 11)

File system adalah bagian sistem operasi yang paling terlihat oleh pengguna. Ia mengabstraksi sifat fisik media penyimpanan (*HDD, SSD/NVM, tape, optical*) menjadi unit penyimpanan logis bernama **file**, dan mengorganisasikannya lewat **directory structure**.

### 1.1 Konsep File & Atribut File
- **File:** Kumpulan informasi terkait yang diberi nama dan disimpan di penyimpanan sekunder (umumnya *nonvolatile*). Dari sudut pandang user, file adalah unit alokasi terkecil di penyimpanan sekunder.
- **Atribut File (Metadata):**
  1. **Name:** Satu-satunya informasi dalam bentuk *human-readable*.
  2. **Identifier:** Tag unik (biasanya angka, misal *inode number*) untuk mengenali file secara internal di file system.
  3. **Type:** Jenis file (jika OS mendukung tipe file).
  4. **Location:** Pointer ke perangkat dan lokasi file di perangkat tersebut.
  5. **Size:** Ukuran file saat ini (byte/word/block) dan kemungkinan ukuran maksimum.
  6. **Protection:** Informasi kontrol akses (siapa boleh *read, write, execute*, dll.).
  7. **Timestamps & User Identification:** Waktu pembuatan, modifikasi terakhir, akses terakhir, serta pemilik (*owner*).
  8. **Extended Attributes (modern):** Encoding karakter, *checksum* keamanan, dsb.

### 1.2 Operasi Dasar File & Open-File Table
**7 Operasi Dasar (Minimal) pada File:**
1. **Create:** Cari ruang kosong di file system, lalu buat entri baru di direktori.
2. **Open:** Cari nama file di direktori, cek hak akses, salin metadata ke memori, kembalikan *file handle / file descriptor*.
3. **Write:** Tulis data menggunakan handle + *write pointer* (maju otomatis pada akses sekuensial).
4. **Read:** Baca data ke memori menggunakan handle + *read pointer*. (Umumnya read & write berbagi satu *current-file-position pointer* per proses).
5. **Repositioning (File Seek):** Pindahkan *current-file-position pointer* ke posisi tertentu **tanpa melakukan I/O disk nyata**.
6. **Delete:** Cari entri direktori, bebaskan ruang disk, hapus/tandai kosong entri direktori. *(Jika ada hard link, isi file baru dihapus saat link terakhir dihapus).*
7. **Truncate:** Hapus isi file (ukuran di-reset ke 0 dan blok data dibebaskan), tetapi **pertahankan atribut & entri direktorinya**.

> **Catatan:** `create()` dan `delete()` bekerja pada file yang **tertutup**; operasi lain umumnya mewajibkan `open()` terlebih dahulu agar OS tidak berulang kali mencari direktori.

#### Struktur Open-File Table (Dua Level)
Saat beberapa proses membuka file yang sama secara bersamaan, OS memakai dua tabel di memori:

| Tabel | Cakupan | Isi Utama | Nama Indeks |
|---|---|---|---|
| **Per-Process Open-File Table** | Khusus 1 proses | • *Current-file-position pointer* (offset unik per proses)<br>• *Access rights / mode* (read-only, read-write, append)<br>• Pointer ke entri di *system-wide table*<br>• Info accounting | **File Descriptor** (UNIX/Linux)<br>**File Handle** (Windows) |
| **System-Wide Open-File Table** | Global (seluruh OS) | • Salinan FCB / metadata independen-proses (lokasi blok di disk, ukuran file, tanggal akses)<br>• **File-open count** (jumlah proses yang sedang membuka file) | Ditunjuk oleh tabel per-proses |

- Saat `close()` dipanggil: entri di *per-process table* dihapus dan **file-open count** di *system-wide table* dikurangi 1. Jika count mencapai **0**, metadata yang berubah ditulis balik ke disk dan entri di *system-wide table* dihapus.

### 1.3 File Locking
Digunakan untuk mencegah konflik saat banyak proses mengakses file yang sama (mirip *reader–writer locks*).
- **Tipe Lock:**
  - **Shared Lock (Reader Lock):** Banyak proses dapat memegang lock ini secara bersamaan untuk membaca.
  - **Exclusive Lock (Writer Lock):** Hanya **satu** proses yang boleh memegang lock ini pada satu waktu (untuk menulis).
- **Mekanisme Penegakan Lock:**
  - **Mandatory Locking (contoh: Windows):** OS **memaksa** aturan lock. Jika Proses A memegang *exclusive lock*, OS akan memblokir Proses B meskipun Proses B tidak mengecek lock.
  - **Advisory Locking (contoh: UNIX/Linux):** OS **tidak memblokir** akses. Programmer wajib secara eksplisit mengecek dan mengambil lock di kode aplikasinya.

### 1.4 File Types & File Structure
- **Cara OS Mengenali Tipe File:**
  - **Ekstensi nama file** (`.exe`, `.c`, `.docx`) — di Windows/aplikasi sebagai penentu atau *hint*.
  - **Creator Attribute** (macOS) — OS menyimpan nama aplikasi pembuat file saat `create()`.
  - **Magic Number** (UNIX/Linux) — beberapa byte khusus di awal file biner (atau `#!` di awal skrip teks) untuk menandai format file; ekstensi di UNIX hanyalah *hint* bagi user.
- **File Structure:**
  - Jika OS mendukung banyak struktur file internal → OS menjadi besar, kaku, dan menyulitkan format baru (misal file terenkripsi).
  - **UNIX & Windows** mengambil pendekatan minimal: menganggap setiap file hanyalah **stream of 8-bit bytes** (tetapi tetap wajib memahami minimal 1 struktur: *executable file* untuk loader).
- **Internal File Structure & Fragmentasi:**
  - Disk I/O selalu dilakukan dalam satuan **blok fisik** (kelipatan sektor, misal 512 B atau 4 KB).
  - *Logical records* dikemas (*packing*) ke dalam *physical blocks*.
  - Karena alokasi selalu dalam satuan blok utuh, sisa ruang pada blok terakhir file yang tidak terpakai disebut **Internal Fragmentation**. Semakin besar ukuran blok, semakin besar internal fragmentation.
  - *Contoh:* Blok 512 B, ukuran file 1.949 B → butuh $\lceil 1949 / 512 \rceil = 4$ blok (2.048 B) → terbuang $2048 - 1949 = 99\text{ byte}$.

### 1.5 Access Methods
1. **Sequential Access:**
   - Model *magnetic tape*. Data diproses berurutan (`read_next()`, `write_next()`, `rewind/reset`). Umum dipakai editor dan compiler.
2. **Direct Access (Relative Access):**
   - Model *disk*. File dipandang sebagai urutan bernomor dari blok/record berukuran tetap. Operasi memakai nomor blok relatif: `read(n)`, `write(n)`, atau `position_file(n)`.
   - Jika panjang record logis = $L$ dan penomoran mulai dari $0$, maka record ke-$N$ berada di offset byte:
     $$\text{Offset} = L \times N$$
   - Cocok untuk database / sistem reservasi.
   - **Simulasi:** Sequential access **mudah** disimulasikan di atas Direct Access (cukup simpan variabel posisi `cp`, increment tiap baca/tulis). Sebaliknya, Direct Access di atas Sequential Access **sangat tidak efisien**.
3. **Indexed Access:**
   - Dibangun di atas Direct Access. File memiliki **index** berisi *key* dan pointer ke blok data → pencarian pakai *binary search* di index, lalu akses langsung ke blok data.
   - Untuk file sangat besar: digunakan **multilevel index** (master/primary index → secondary index → data block), contohnya **IBM ISAM** (maksimal 2 kali direct-access read untuk menemukan blok data).

### 1.6 Directory Structure
Direktori adalah *symbol table* yang memetakan nama file ke FCB/inode-nya. Operasi direktori: *search, create, delete, list, rename, traverse*.

| Struktur Direktori | Cara Kerja | Kelebihan | Kekurangan / Masalah |
|---|---|---|---|
| **Single-Level** | Semua file dalam 1 direktori yang sama | Sangat sederhana | **Name collision** (nama harus unik global), sulit mengelompokkan file |
| **Two-Level** | **MFD** (Master File Directory) menunjuk ke **UFD** (User File Directory) tiap user | Mengatasi *name collision* antar user, isolasi user | Sulit berbagi file antar user; butuh **search path** (misal `PATH`) untuk mengakses file sistem bersama |
| **Tree-Structured** | Pohon dengan kedalaman bebas (root + subdirektori); mengenal *current directory*, **absolute path** (`/a/b/c`), dan **relative path** (`b/c`) | Pengelompokan fleksibel, paling umum dipakai | Tidak bisa berbagi file/subdirektori secara langsung di dua lokasi berbeda. Kebijakan hapus direktori tak kosong: tolak jika tak kosong vs hapus rekursif (`rm -r`, berbahaya jika salah ketik) |
| **Acyclic-Graph** | Graf tanpa siklus; file/direktori dapat berada di ≥2 direktori sekaligus (sharing nyata, bukan copy) | Mendukung *sharing* file & subdirektori secara langsung | **Aliasing** (1 file punya banyak path → rawan terbaca ganda saat traversal/backup); masalah **penghapusan** (dangling pointer) |
| **General Graph** | Mengizinkan **siklus (cycle)** lewat link bebas | Paling fleksibel | Traversal bisa **infinite loop**; *reference count* bisa tidak pernah 0 pada siklus terisolasi → butuh **Garbage Collection** (2-pass *mark-and-sweep*) yang sangat lambat di disk |

#### Hard Link vs Symbolic (Soft) Link pada Acyclic-Graph
- **Symbolic Link (Soft Link):** Entri direktori khusus berisi *path name* menuju file asli.
  - Menghapus link tidak menghapus file asli.
  - Jika file asli dihapus, link menjadi **dangling pointer** (rusak / gagal di-resolve saat diakses).
- **Hard Link (Nonsymbolic Link):** Beberapa entri direktori menunjuk langsung ke **inode yang sama**.
  - Memakai **reference count** (link count) di dalam inode. File & blok datanya baru dihapus saat `reference count == 0`.
  - Tidak ada *dangling pointer*. Untuk mencegah siklus (*cycle*), UNIX melarang hard link ke direktori oleh user biasa.

### 1.7 File Protection (Bab 13)
- **Reliability** (perlindungan dari kerusakan fisik/bug via backup) vs **Protection** (kontrol akses dari pengguna tak berwenang).
- **Operasi yang dikontrol:** *Read, Write, Execute, Append, Delete, List, Attribute change*.
- **Access Control List (ACL):** Daftar `<user, hak akses>` di tiap file/direktori. Sangat fleksibel (*fine-grained*), tetapi panjangnya bervariasi sehingga menyulitkan manajemen ukuran entri direktori.
- **Skema Ringkas UNIX (9-bit `rwx`):**
  - 3 kelompok: **Owner (u)**, **Group (g)**, **Universe/Other (o)**. Masing-masing 3 bit: `r` (4), `w` (2), `x` (1).
  - *Arti bit pada Direktori (sering jadi jebakan ujian!):*
    - `r` = boleh melihat daftar isi direktori (`ls`).
    - `w` = boleh membuat/menghapus/rename file di dalam direktori.
    - `x` = boleh masuk (`cd`) dan melewati (*traverse*) direktori tersebut.
- **Kombinasi UNIX + ACL:** Banyak OS modern (Solaris, Linux, Windows NTFS) menggabungkan keduanya (`setfacl`/`getfacl`, tanda `+` di ujung izin seperti `-rw-r--r--+`). Jika terjadi konflik antara grup dan ACL spesifik, **ACL menang** (*specificity has priority*).

### 1.8 Memory-Mapped Files
- Memetakan blok file di disk langsung ke halaman (*page*) di **virtual address space** proses (`mmap()` di POSIX; `CreateFile` → `CreateFileMapping` → `MapViewOfFile` di Windows).
- **Mekanisme:** Akses awal memicu *page fault* (demand paging) yang memuat blok file ke frame fisik. Akses selanjutnya menjadi akses memori biasa tanpa overhead system call `read()`/`write()`.
- **Penulisan:** Tidak selalu *synchronous* ke disk; umumnya ditulis balik (*flushed*) saat file ditutup (atau ke swap saat tekanan memori tinggi).
- **Shared Memory:** Beberapa proses memetakan file yang sama ke halaman fisik yang sama (mendukung *copy-on-write* untuk berbagi read-only sampai ada modifikasi).

---

## 2. Bab 14 — File-System Implementation (Pekan 12)

### 2.1 Layered File-System Structure
Dari lapisan teratas ke terbawah:
1. **Application Programs:** Memanggil system call (`open`, `read`, `write`).
2. **Logical File System:** Mengelola **metadata** (struktur direktori, **FCB / inode**, proteksi/izin akses). Menerjemahkan nama simbolik file menjadi FCB.
3. **File-Organization Module:** Memetakan **logical block** file ($0 \dots N$) menjadi **physical block** di disk. Juga memuat **Free-Space Manager** yang melacak blok kosong.
4. **Basic File System (Block I/O Subsystem di Linux):** Mengirim perintah generik ke device driver menggunakan *logical block address* (LBA), mengatur I/O scheduling, serta mengelola **memory buffers & caches**.
5. **I/O Control:** Berisi **device drivers** (penerjemah perintah blok ke instruksi hardware controller) dan **interrupt handlers**.
6. **Devices:** Perangkat fisik (HDD, SSD/NVM).

> **Trade-off Layering:** Mengurangi duplikasi kode (I/O control & basic FS bisa dipakai bersama oleh banyak file system), tetapi menambah overhead performa antar lapisan.

### 2.2 On-Disk Structures vs In-Memory Structures

| Lokasi | Struktur | Fungsi & Nama di OS Populer |
|---|---|---|
| **On-Disk** *(persisten)* | **Boot Control Block** *(per volume)* | Info untuk mem-boot OS dari volume (blok pertama volume). UFS: *boot block*; NTFS: *partition boot sector*. |
| **On-Disk** | **Volume Control Block** *(per volume)* | Detail volume: jumlah blok, ukuran blok, jumlah & pointer blok kosong, jumlah & pointer FCB kosong. UFS: **Superblock**; NTFS: **Master File Table (MFT)**. |
| **On-Disk** | **Directory Structure** *(per FS)* | Memetakan nama file ke nomor FCB/inode. |
| **On-Disk** | **Per-File FCB** | Metadata lengkap 1 file (izin, owner, ukuran, timestamp, pointer ke data block). UNIX: **Inode**; NTFS: baris di MFT. |
| **In-Memory** *(dimuat saat mount, dibuang saat dismount)* | **Mount Table** | Info tiap volume yang sedang di-mount. |
| **In-Memory** | **Directory-Structure Cache** | Cache direktori yang baru diakses untuk mempercepat lookup. |
| **In-Memory** | **System-Wide Open-File Table** | Salinan FCB tiap file yang terbuka + *open count*. |
| **In-Memory** | **Per-Process Open-File Table** | Pointer ke system-wide table, *current offset*, *access mode*. |
| **In-Memory** | **Buffers** | Menahan blok file system saat sedang dibaca/ditulis. |

### 2.3 Virtual File System (VFS)
- Lapisan abstraksi berorientasi objek di kernel yang memisahkan **antarmuka generik file system** (system call `open`, `read`, `write`) dari **implementasi spesifik** berbagai file system lokal (ext4, UFS, NTFS, FAT32) maupun jaringan (NFS) atau *user-level* (**FUSE**).
- Menyediakan struktur generik (misal *vnode/inode*, *dentry*, *superblock*, *file object*) sehingga aplikasi dapat mengakses file secara seragam tanpa peduli di file system apa file tersebut berada.

### 2.4 Directory Implementation
1. **Linear List:** Daftar linear `[nama file, pointer ke FCB/data]`.
   - *Kelebihan:* Mudah diprogram.
   - *Kekurangan:* Pencarian lambat — **linear search $O(n)$** (termasuk saat `create` untuk cek duplikasi nama).
   - *Optimasi:* Software cache direktori, *sorted list* (binary search, tapi insert/delete mahal karena geser data), atau *balanced tree* (B-tree).
2. **Hash Table:** Tetap menyimpan entri di linear list, ditambah hash table yang memetakan *hash(nama_file)* ke entri tersebut.
   - *Kelebihan:* Pencarian sangat cepat **$O(1)$**.
   - *Kekurangan:* Ukuran tabel umumnya tetap (*fixed size*) dan fungsi hash bergantung pada ukuran tabel; perlu penanganan **collision** (*linear probing* atau *chained-overflow hash table*).

### 2.5 Allocation Methods (SANGAT SERING KELUAR DI UAS!)

#### A. Contiguous Allocation
- Setiap file menempati sekumpulan blok yang **berurutan secara fisik** di disk.
- Entri direktori cukup menyimpan: `(start_block, length)`.
- **Akses:** Sangat cepat untuk sequential maupun direct! Blok ke-$i$ langsung diakses di $b + i$ (1 akses disk).
- **Kelemahan:**
  1. Masalah alokasi lubang bebas (*first-fit, best-fit, worst-fit*).
  2. **External fragmentation** → butuh *compaction/defragmentation* yang mahal.
  3. Sulit menentukan ukuran awal file dan sulit menumbuhkan file jika blok sebelahnya terpakai (bisa memicu *internal fragmentation* jika *over-allocate*).
- **Modifikasi Modern — Extents:** Alokasi berupa potongan blok kontigu (*extent*). Jika penuh, tambahkan extent baru yang ditautkan (dipakai oleh Veritas, ext4).

#### B. Linked Allocation
- Setiap file adalah **linked list** dari blok disk yang boleh tersebar di mana saja.
- Direktori menyimpan pointer ke blok awal (*start*) dan akhir (*end*). Setiap blok menyimpan pointer ke blok berikutnya (misal 4 byte dari blok 512 byte → sisa data efektif 508 byte, overhead $4/512 = 0,78\%$).
- **Kelebihan:** **Tidak ada external fragmentation**, file bisa tumbuh bebas tanpa deklarasi ukuran awal.
- **Kelemahan:**
  1. **Direct/Random access sangat buruk:** mencari blok ke-$i$ butuh menelusuri $i$ blok dari awal.
  2. Overhead ruang untuk pointer (diatasi dengan **Clusters** — mengelompokkan beberapa blok jadi 1 unit alokasi, tapi meningkatkan *internal fragmentation*).
  3. **Reliabilitas rendah:** jika 1 pointer rusak, seluruh sisa file hilang (atau nyambung ke file lain/free list).

#### C. File-Allocation Table (FAT) — Variasi Linked Allocation
- Semua pointer *linked list* dipindahkan dari dalam blok data ke **satu tabel terpusat** di awal volume (1 entri per blok disk).
- Nilai entri FAT: `0` = blok kosong; `nomor_blok` = blok berikutnya; `EOF` = akhir file.
- **Kelebihan:** Menggabungkan manajemen *free-space* langsung di FAT; **memperbaiki random access** karena penelusuran rantai dilakukan di FAT (sangat cepat jika FAT di-cache di RAM).
- **Kelemahan:** Jika FAT tidak di-cache, terjadi banyak *disk-head seek* bolak-balik ke awal volume.

#### D. Indexed Allocation
- Mengumpulkan semua pointer blok milik 1 file ke dalam satu **Index Block** (array alamat blok). Entri ke-$i$ menunjuk ke blok data ke-$i$ (mirip *page table*).
- **Kelebihan:** Mendukung **direct access** tanpa *external fragmentation*.
- **Kelemahan:** Overhead 1 index block penuh meskipun file hanya berukuran 1–2 blok; jika file sangat besar, 1 index block tidak cukup.

**3 Skema Menangani File Besar pada Indexed Allocation:**
1. **Linked Scheme:** Beberapa index block saling dihubungkan (*chained*), pointer terakhir menunjuk ke index block berikutnya.
2. **Multilevel Index:** Index tingkat 1 menunjuk ke index tingkat 2, dst., lalu ke blok data.
   - *Contoh:* Blok = 4 KB ($4096\text{ B}$), pointer = 4 B → $P = 4096 / 4 = 1024$ pointer/blok.
   - 2-level index menampung $1024 \times 1024 = 1.048.576$ blok data $= 1.048.576 \times 4\text{ KB} = 4\text{ GB}$.
3. **Combined Scheme (UNIX Inode) — WAJIB KUASAI HITUNGANNYA!**
   - Inode menyimpan **15 pointer**:
     - **12 Direct pointers** → langsung ke blok data.
     - **1 Single Indirect pointer** → ke 1 index block → ke blok data.
     - **1 Double Indirect pointer** → ke 1 index block L1 → ke $P$ index block L2 → ke blok data.
     - **1 Triple Indirect pointer** → ke 1 index block L1 → ke $P$ L2 → ke $P^2$ L3 → ke blok data.

#### Rumus & Contoh Hitung Kapasitas Maksimum UNIX Inode
Misalkan:
- Ukuran blok disk = $B$ byte
- Ukuran 1 pointer alamat blok = $p$ byte
- Jumlah pointer per index block = $P = \lfloor B / p \rfloor$

$$\text{Total Blok Maksimum} = 12 + P + P^2 + P^3$$
$$\text{Ukuran File Maksimum} = \left(12 + P + P^2 + P^3\right) \times B$$

**Contoh Perhitungan (Standar Buku OSC: $B = 4\text{ KB} = 4096\text{ B}$, $p = 4\text{ B}$):**
- $P = 4096 / 4 = 1024 = 2^{10}$ pointer per blok.
- **Direct (12):** $12 \times 4\text{ KB} = 48\text{ KB}$
- **Single Indirect:** $2^{10} \times 4\text{ KB} = 4\text{ MB}$
- **Double Indirect:** $(2^{10})^2 \times 4\text{ KB} = 2^{20} \times 4\text{ KB} = 4\text{ GB}$
- **Triple Indirect:** $(2^{10})^3 \times 4\text{ KB} = 2^{30} \times 4\text{ KB} = 4\text{ TB}$
- **Total Kapasitas Maksimum:** $48\text{ KB} + 4\text{ MB} + 4\text{ GB} + 4\text{ TB} \approx \mathbf{4,004\text{ TB}}$ *(Catatan: jika pointer file OS hanya 32-bit, ukuran file tetap terbatasi oleh $2^{32} = 4\text{ GB}$; makanya sistem modern memakai 64-bit file pointer).*

**Latihan Hitung Cepat (Exercise 14.1 — Jumlah Disk I/O Modifikasi 1 Blok pada File 100 Blok):**
*Asumsi: FCB & index block sudah di RAM; pada contiguous tidak ada ruang di awal, ada ruang di akhir; blok baru sudah di RAM.*

| Operasi | Contiguous | Linked | Indexed (1-level) |
|---|---|---|---|
| **Tambah di awal** | 201 (geser 100 blok: 100R+100W, lalu 1W baru) | 1 (tulis blok baru menunjuk ke blok 1) | 1 (tulis blok baru, update array di RAM) |
| **Tambah di tengah (posisi 50)** | 101 (geser 50 blok akhir: 50R+50W, lalu 1W) | 52 (baca 50 blok untuk cari ptr + 1W baru + 1W update blok ke-50) | 1 |
| **Tambah di akhir** | 1 (tulis di posisi 101) | 2 (1W blok baru + 1W update blok 100; asumsi *tail ptr* ada di FCB; jika perlu baca blok 100 dulu = 3) | 1 |
| **Hapus di awal** | 198 (geser 99 blok ke kiri: 99R+99W) | 1 (baca blok 1 untuk dapat ptr ke blok 2; *atau 0 jika ptr sudah di RAM*) | 0 (cukup hapus entry di RAM) |
| **Hapus di tengah (blok 51)** | 98 (geser 49 blok akhir: 49R+49W) | 52 (baca 51 blok + 1W update blok ke-50) | 0 |
| **Hapus di akhir** | 0 (kurangi length di FCB) | 100 (baca 99 blok ke blok 99 + 1W set EOF) | 0 |

### 2.6 Free-Space Management
1. **Bit Vector (Bitmap):**
   - 1 bit per blok disk (`1` = free, `0` = allocated).
   - Sangat efisien untuk mencari blok kosong pertama atau $n$ blok berurutan memakai instruksi manipulasi bit CPU:
     $$\text{Nomor Blok} = (\text{bits per word}) \times (\text{jumlah word bernilai 0}) + \text{offset bit 1 pertama}$$
   - **Kelemahan:** Ukuran bitmap besar di RAM untuk disk raksasa.
   - *Contoh:* Disk 1 TB ($2^{40}\text{ B}$), blok 4 KB ($2^{12}\text{ B}$) → jumlah blok $= 2^{28}$ blok → ukuran bitmap $= 2^{28}\text{ bit} = 2^{25}\text{ byte} = \mathbf{32\text{ MiB}}$.
2. **Linked List:**
   - Semua blok kosong dirangkai dalam linked list; pointer ke blok kosong pertama disimpan di lokasi khusus & di-cache di RAM.
   - Tidak perlu ruang ekstra, tapi lambat untuk traversal (namun biasanya OS hanya perlu mengambil blok pertama).
3. **Grouping:**
   - Modifikasi linked list: blok kosong pertama menyimpan alamat **$n$ blok kosong** ($n-1$ blok benar-benar bebas, blok ke-$n$ berisi alamat $n$ blok kosong berikutnya). Menemukan banyak blok kosong jauh lebih cepat.
4. **Counting:**
   - Menyimpan pasangan `(alamat_awal_blok_kosong, count_n_blok_berurutan)`. Sangat ringkas jika banyak blok berurutan yang bebas (cocok untuk contiguous/clustering), sering disimpan dalam *balanced tree*.
5. **Teknik Modern:**
   - **Space Maps (ZFS):** Membagi volume menjadi *metaslabs*, mencatat alokasi/dealokasi sebagai *log* berformat *counting*, lalu me-replay ke *balanced tree* di RAM saat dipakai.
   - **TRIM (ATA) / Unallocate (NVMe):** Memberi tahu SSD/NVM bahwa blok sudah bebas agar *garbage collection* & *erase* bisa dilakukan lebih awal sehingga menghindari **write cliff** (penurunan drastis kecepatan tulis saat SSD penuh).

### 2.7 Efficiency & Performance
- **Efisiensi:** Prealokasi inode tersebar di disk (menempatkan data dekat inode untuk kurangi *seek time*), ukuran cluster dinamis (BSD), trade-off mencatat *last access date* (tiap `read` memicu `write` ke metadata!), ukuran pointer 32-bit vs 64-bit vs 128-bit (ZFS).
- **Caching:**
  - **Buffer Cache:** Cache berbasis blok fisik disk untuk `read()`/`write()`.
  - **Page Cache:** Cache berbasis halaman virtual memory (dipakai *unified virtual memory* di Linux, Windows, Solaris).
  - **Unified Buffer Cache:** Menggabungkan keduanya agar `read()`/`write()` dan `mmap()` memakai **satu page cache yang sama**. Tanpa ini terjadi **Double Caching** (data tersimpan 2 kali di RAM, boros memori & CPU, dan rawan inkonsistensi!).
- **Synchronous vs Asynchronous Writes:**
  - **Synchronous Write:** Tidak dibuffer, data wajib sampai ke disk sebelum *return* ke pemanggil (dipakai untuk metadata & transaksi database agar konsisten).
  - **Asynchronous Write:** Data ditulis ke cache lalu langsung *return*; OS menulis ke disk belakangan secara terjadwal (default mayoritas write → membuat write kecil sering lebih cepat daripada read!).
- **Optimasi Sequential Access di Cache:** LRU buruk untuk pembacaan sekuensial (halaman yang baru dipakai justru tidak akan dipakai lagi). Solusinya: **Free-behind** (segera buang halaman sebelumnya begitu halaman berikutnya diminta) dan **Read-ahead** (baca & cache beberapa halaman berikutnya sekaligus).

### 2.8 Recovery
1. **Consistency Checking (misal `fsck` di UNIX):**
   - Mendeteksi & memperbaiki inkonsistensi metadata setelah crash (dipicu jika *status bit / dirty bit* masih aktif saat boot).
   - **Kelemahan:** Sangat lambat (berjam-jam untuk kapasitas TB), sering butuh intervensi manusia, dan kerusakan entri direktori pada *indexed allocation* bisa fatal (tak dapat direkonstruksi).
2. **Log-Structured / Journaling File Systems (NTFS, ext3, ext4, UFS, Veritas):**
   - Semua perubahan metadata ditulis **berurutan (sequential)** ke sebuah **log / journal (circular buffer)** sebagai satu **transaksi**.
   - Begitu tertulis di log → transaksi dianggap **committed** dan system call langsung kembali ke proses.
   - Entri log kemudian di-**replay** secara asinkron ke struktur file system asli.
   - **Saat Crash:** Transaksi yang sudah *committed* tapi belum selesai di-replay → **dijalankan ulang (redo)**; transaksi yang *aborted* (belum commit) → **dibatalkan (undo)**.
   - **Bonus Performa:** Mengubah *synchronous random writes* (mahal) menjadi *synchronous sequential writes* ke log (jauh lebih cepat pada HDD).
3. **Copy-on-Write / Never-Overwrite (WAFL & ZFS):**
   - Blok lama tidak pernah ditimpa; perubahan ditulis ke blok baru lalu pointer diperbarui secara atomik. Memungkinkan **snapshot** (read-only), **clones** (read-write), dan *replication* yang sangat efisien. ZFS juga menambahkan **checksum** pada seluruh data & metadata sehingga tidak butuh consistency checker.
4. **Backup & Restore:**
   - **Full Backup:** Salin seluruh file.
   - **Incremental Backup:** Hanya salin file yang berubah sejak backup terakhir (backup cepat & hemat media, tetapi restore harus urut dari Full + semua Incremental).
   - **Differential-style:** Salin semua file yang berubah sejak Full backup terakhir (restore cukup Full + backup terakhir, tapi ukuran backup harian makin besar).

---

## 3. Bab 16 — Security (Pekan 13)

### 3.1 The Security Problem
- **Perbedaan Protection vs Security:**
  - **Protection:** Masalah **internal** — mekanisme kontrol akses proses/user terhadap resource di dalam sistem komputer.
  - **Security:** Mencakup sistem **sekaligus lingkungan eksternalnya** (manusia, fisik, jaringan) — tingkat keyakinan bahwa integritas sistem dan data terjaga.
- **Threat** (potensi pelanggaran/kerentanan) vs **Attack** (upaya nyata menembus keamanan).
- **Jenis Pelanggaran Keamanan (CIA + 2):**
  1. **Breach of Confidentiality:** Pembacaan/pencurian data tanpa izin.
  2. **Breach of Integrity:** Modifikasi data tanpa izin.
  3. **Breach of Availability:** Penghancuran data / perusakan layanan (misal *website defacement*).
  4. **Theft of Service:** Penggunaan resource tanpa izin (misal *crypto mining*, *spam daemon*).
  5. **Denial of Service (DoS):** Menghalangi pengguna sah menggunakan sistem.
- **Teknik Serangan Umum:** *Masquerading* (menyamar → melanggar *authentication*), *Replay Attack* (mengulang transmisi sah), *Message Modification*, *Man-in-the-Middle (MitM)* & *Session Hijacking*, **Privilege Escalation** (mendapat hak lebih tinggi dari seharusnya).
- **4 Level Keamanan (+ Faktor Manusia):**
  1. **Physical:** Keamanan ruang server, akses gedung, kunci perangkat.
  2. **Network:** Keamanan transmisi data, jaringan kabel/WiFi/Internet.
  3. **Operating System:** *Continuous patching* dan *hardening* untuk memperkecil **attack surface**.
  4. **Application:** Keamanan aplikasi pihak ketiga.
  5. **Human Factor:** *Social engineering* dan *phishing*.
  > *Prinsip:* **"Security is only as strong as its weakest link."**

### 3.2 Program Threats
1. **Malware:**
   - **Trojan Horse:** Program tampak normal/berguna tapi diam-diam melakukan aksi jahat (memanfaatkan hak akses user yang menjalankannya). Variasi: **Trojan Mule / Login Emulator** (mencuri password; dicegah lewat *nontrappable key* seperti `Ctrl+Alt+Del`).
   - **Spyware:** Menyertai *freeware*, mencuri data atau mengirim spam (*theft of service*).
   - **Ransomware:** Mengenkripsi data korban dan meminta tebusan untuk kunci dekripsi. Pertahanan terbaik: **backup yang baik**.
   - **Trap Door (Back Door):** Celah tersembunyi buatan pembuat program/sistem (bahkan bisa ditanam di **compiler**, misal *XCodeGhost* — tidak terlihat di source code!). Mitigasi: **code review**.
   - **Logic Bomb:** *Trap door* yang hanya aktif jika kondisi logika/waktu tertentu terpenuhi (misal saat karyawan dipecat).
2. **Code Injection — Stack / Buffer Overflow:**
   - Terjadi akibat fungsi C/C++ tanpa *bounds checking* seperti `strcpy()`, `sprintf()`, `gets()` (solusi: `strncpy()`).
   - **3 Kemungkinan Dampak Overflow pada Stack:**
     1. *Sangat kecil:* hanya menimpa *padding* memori → tak terdeteksi.
     2. *Sedang:* menimpa variabel lokal berikutnya → logika kacau atau *crash*.
     3. *Besar:* menimpa **return address** di stack frame → alur eksekusi dibelokkan ke **shellcode** (kode injeksi, sering diawali **NOP-sled** untuk alignment) sehingga attacker mengeksekusi kode arbitrer dengan hak akses proses tersebut (jika proses `root`, langsung dapat root shell!).
   - Berbahaya karena bisa melewati **firewall** (menumpang protokol legal seperti HTTP). Variasi lain: *heap overflow*, *use-after-free*, *double-free*.
3. **Virus vs Worm:**
   - **Virus:** Fragmen kode yang menempel pada program/file sah, mereplikasi diri, dan **membutuhkan aktivitas manusia** untuk menyebar (buka lampiran, tukar file). Dimasukkan oleh *virus dropper* (biasanya Trojan).
     - *Kategori Virus:* **File/Parasitic** (menempel di executable), **Boot/Memory** (infeksi boot sector/firmware, jalan sebelum OS), **Macro** (bahasa tingkat tinggi seperti VBA di Office), **Rootkit** (menguasai kernel/OS sehingga menyembunyikan dirinya sendiri), **Source Code**, **Polymorphic** (mengubah *signature* tiap infeksi), **Encrypted**, **Stealth** (memodifikasi system call seperti `read` agar tampak normal), **Multipartite** (infeksi banyak tempat sekaligus), **Armored** (di-obfuscate/kompresi agar sulit dianalisis).
   - **Worm:** Program mandiri yang **menyebar otomatis lewat jaringan tanpa bantuan manusia** (contoh: *Morris Worm*).

### 3.3 System & Network Threats
- **Zombie Systems (Botnet):** Komputer korban yang dikendalikan jarak jauh untuk melancarkan DDoS/spam sekaligus menyamarkan identitas penyerang.
- **Attacking Network Traffic:**
  - **Sniffing (Pasif):** Menyadap paket di jaringan.
  - **Spoofing (Aktif):** Memalsukan identitas (misal IP sumber) untuk menyamar sebagai pihak sah.
  - **Man-in-the-Middle (Aktif):** Berada di tengah komunikasi, mencegat dan memodifikasi pesan kedua pihak.
  - **Replay:** Mengirim ulang paket/transaksi valid yang pernah disadap.
- **DoS & DDoS:**
  - 2 kategori: menghabiskan resource mesin target (CPU/RAM, termasuk *fork bomb* tak sengaja) atau membanjiri bandwidth jaringan.
  - **DDoS** dilancarkan serentak dari banyak *zombie*. Sulit dicegah karena memakai mekanisme jaringan yang sama dengan trafik sah.
- **Port Scanning:** Bukan serangan langsung, melainkan **reconnaissance / fingerprinting** (mencari port terbuka, versi OS & layanan untuk menemukan celah). Contoh tool: `nmap` (scanner), `Metasploit` (eksploitasi).

### 3.4 Cryptography as a Security Tool
Karena alamat jaringan (IP) tidak dapat dipercaya, kriptografi dipakai untuk membatasi siapa pengirim (*authentication*) dan penerima (*encryption*) pesan.

#### A. Symmetric vs Asymmetric Encryption
| Aspek | Symmetric Encryption | Asymmetric (Public-Key) Encryption |
|---|---|---|
| **Kunci** | **1 kunci rahasia sama ($k$)** untuk enkripsi & dekripsi | **2 kunci berbeda:** Public key ($k_e$) untuk enkripsi, Private key ($k_d$) untuk dekripsi |
| **Kecepatan** | **Sangat cepat** (cocok untuk enkripsi data besar) | **Jauh lebih lambat / mahal komputasi** |
| **Distribusi Kunci** | Sulit (*out-of-band*, butuh $N$ kunci untuk $N$ lawan bicara) | Mudah (public key bebas disebar; tiap user cukup punya 1 private key) |
| **Contoh Algoritma** | **DES** (blok 64-bit, kunci 56-bit — tidak aman), **3DES** (efektif 168-bit), **AES / Rijndael** (blok 128-bit, kunci 128/192/256-bit); *Stream cipher* (XOR dengan *keystream*) | **RSA**, Elliptic Curve Cryptography (ECC — kunci lebih pendek dengan kekuatan setara) |
| **Penggunaan Utama** | Enkripsi bulk data / sesi | Pertukaran kunci sesi, autentikasi, digital signature |

**Rumus RSA (Wajib Hafal):**
- Pilih 2 bilangan prima besar $p, q$. Hitung $N = p \cdot q$ dan $\phi(N) = (p-1)(q-1)$.
- Pilih $k_e$ relatif prima terhadap $\phi(N)$, lalu cari $k_d$ sehingga:
  $$k_e \cdot k_d \bmod (p-1)(q-1) = 1$$
- **Enkripsi (pakai Public Key):** $c = E_{k_e, N}(m) = m^{k_e} \bmod N$
- **Dekripsi (pakai Private Key):** $m = D_{k_d, N}(c) = c^{k_d} \bmod N$
- *Contoh di buku:* $p=7, q=13 \Rightarrow N=91, \phi(N)=72$. Pilih $k_e=5 \Rightarrow k_d=29$ ($5 \times 29 = 145 \equiv 1 \pmod{72}$). Pesan $m=69 \Rightarrow c = 69^5 \bmod 91 = 62 \Rightarrow m = 62^{29} \bmod 91 = 69$.

#### B. Hash Function, MAC, & Digital Signature
- **Hash Function $H(m)$:** Menghasilkan *message digest* berukuran tetap, satu arah, dan **collision resistant** (mustahil mencari $m' \neq m$ dengan $H(m) = H(m')$). Contoh: MD5 (128-bit, tidak aman), SHA-1 (160-bit).
  - *Jebakan:* Hash saja **bukan authenticator** (penyerang bisa ubah $m \to m'$ lalu hitung ulang $H(m')$).
- **MAC (Message Authentication Code):** Checksum kriptografis menggunakan **kunci simetris $k$** (biasanya diterapkan pada $H(m)$). Membuktikan integritas dan pengirim (namun siapa pun pemegang $k$ bisa membuat sekaligus memverifikasi).
- **Digital Signature:** Menggunakan kriptografi **asimetris terbalik**:
  - **Signing (Private Key pengirim $k_s$):** $a = S_{k_s}(m) = H(m)^{k_s} \bmod N$
  - **Verification (Public Key pengirim $k_v$):** Cek apakah $a^{k_v} \bmod N \stackrel{?}{=} H(m)$
  - Siapa saja bisa memverifikasi, hanya pemilik private key yang bisa menandatangani → menjamin **Nonrepudiation** (tidak bisa menyangkal) & dipakai untuk **Code Signing**.

#### C. PKI, Digital Certificate, & SSL/TLS
- Distribusi public key rentan **MitM** (penyerang mengirim public key palsu $k_{\text{bad}}$).
- **Solusi:** **Digital Certificate** (format X.509) — public key yang ditandatangani secara digital oleh pihak tepercaya bernama **Certificate Authority (CA)** (*web of trust*, public key CA tertanam di browser).
- **TLS (Transport Layer Security, penerus SSL):** Bekerja di *transport layer* (bandingkan: **IPSec** di *network layer* untuk VPN point-to-point; **PGP** di *application layer* untuk email).
  - **Alur Ringkas TLS:**
    1. Client kirim nonce $n_c$; Server balas nonce $n_s$ + sertifikat `cert_s` (berisi $k_e$ server yang ditandatangani CA).
    2. Client verifikasi sertifikat pakai public key CA & cek masa berlaku.
    3. Client buat *premaster secret* ($pms$), enkripsi dengan public key server ($E_{k_e}(pms)$), kirim ke server.
    4. Keduanya hitung *master secret* $ms = H(n_c, n_s, pms)$ (fresh per sesi → anti-replay) lalu menurunkan **4 kunci simetris** (enkripsi & MAC untuk masing-masing arah client↔server).
    5. Semua data sesi selanjutnya dienkripsi & diautentikasi dengan **kunci simetris** (cepat!).

### 3.5 User Authentication
3 faktor autentikasi:
1. **Something you know:** Password, PIN.
2. **Something you have:** Kartu, token, USB dongle.
3. **Something you are:** Biometrik (sidik jari, retina, palm reader).

- **Kerentanan Password:** Tebakan info pribadi, *brute force / enumeration*, *dictionary attack*, *shoulder surfing*, *network sniffing*, *keylogger / ATM skimmer*, ditulis atau dibagikan (*account sharing*).
- **Securing Passwords (UNIX):**
  - Password **di-hash** (bukan dienkripsi) sehingga tidak bisa didekripsi balik; disimpan di `/etc/shadow` yang hanya bisa dibaca `root`.
  - **Salt (angka acak):** Digabungkan dengan password sebelum di-hash. Fungsinya: (1) dua user dengan password sama tetap punya hash berbeda; (2) menggagalkan serangan kamus/tabel hash terkomputasi (*precomputed dictionary / rainbow table*).
- **One-Time Password (OTP):** Challenge-response $H(pw, ch)$ dengan *challenge* $ch$ berbeda tiap login. Tahan terhadap *sniffing*, *shoulder surfing*, dan *replay*.
- **2FA / MFA (Multifactor Authentication):** Menggabungkan ≥2 faktor berbeda (misal USB + PIN + sidik jari). *Catatan:* Autentikasi kuat tetap butuh enkripsi sesi agar tidak kena *session hijacking*.

### 3.6 Implementing Security Defenses
- **Defense in Depth:** Pertahanan berlapis (banyak lapis lebih baik dari satu). Didahului **Security Policy** (peta jalan) dan **Vulnerability Assessment / Penetration Testing**. *Security through obscurity* boleh jadi lapisan tambahan, tetapi **tidak boleh jadi satu-satunya pertahanan**.
- **Firewall:** Memisahkan domain *trusted* dan *untrusted* berdasarkan IP, port, dan arah koneksi.
  - **DMZ (Demilitarized Zone):** Zona semi-trusted di antara Internet dan jaringan internal perusahaan (Internet boleh ke DMZ, internal boleh ke Internet, Internet/DMZ diblokir ke internal kecuali jalur terkontrol).
  - *Jenis:* Network firewall, Personal firewall, Application proxy firewall (memahami protokol seperti SMTP), XML firewall, System-call firewall.
  - *Kelemahan:* Tidak memblokir serangan yang **tunnel** lewat protokol/port legal (misal buffer overflow di HTTP), DoS, dan IP spoofing.
- **IDS / IPS (Intrusion Detection / Prevention Systems):** IPS bertindak seperti *self-modifying firewall* (bisa langsung memblokir atau mengalihkan penyerang ke **honeypot**).
  - **Signature-Based Detection:** Mencari pola serangan yang sudah diketahui. Akurat untuk serangan lama, tapi **gagal mendeteksi zero-day attack**.
  - **Anomaly Detection:** Membuat *baseline* perilaku normal, lalu mendeteksi penyimpangan. **Mampu mendeteksi zero-day attack**, tetapi sulit menetapkan baseline dan rentan **false positive** tinggi (**Christmas tree effect** — lihat Teorema Bayes di Bagian 5!).
- **Virus Protection:** Pattern/family matching, perilaku mencurigakan, **sandboxing**, *integrity checksum* (message digest), *safe computing* (misal kirim dokumen dalam format **RTF** untuk cegah virus macro Word, blokir lampiran executable).

---

## 4. Bab 17 — Protection (Pekan 13)

### 4.1 Goals & Principles of Protection
- **Tujuan:** Mencegah pelanggaran akses yang disengaja sekaligus memastikan setiap proses hanya memakai resource sesuai kebijakan (juga meningkatkan reliabilitas dengan mendeteksi kesalahan antarmuka lebih dini).
- **Separation of Policy and Mechanism:**
  - **Policy:** *Apa* yang harus dilakukan (bisa berubah antar waktu/organisasi).
  - **Mechanism:** *Bagaimana* cara melakukannya (harus bersifat umum & fleksibel agar perubahan policy tidak memaksa ubah mekanisme).
- **Prinsip Utama:**
  - **Principle of Least Privilege (Mekanisme):** Setiap program, user, dan sistem hanya diberi hak akses **seminimal mungkin** yang diperlukan untuk menyelesaikan tugasnya (bertindak seperti *sistem imun OS*).
  - **Need-to-Know (Kebijakan/Policy):** Pada setiap saat, proses hanya boleh mengakses objek yang **sedang dibutuhkan saat itu** (misal prosedur A hanya akses variabel lokal & parameternya).
  - **Compartmentalization:** Memisahkan dan melindungi tiap komponen sistem secara terpisah (misal DMZ, virtualisasi, sandboxing) agar jika satu komponen jebol, kerusakan tidak merembet.
  - **Separation of Privilege:** Membagi otorisasi/hak akses sehingga aksi sensitif tidak bergantung pada satu kondisi atau satu akun mahakuasa saja (misal pemecahan hak `root`, MFA).
  - **Defense in Depth & Audit Trail:** Lapisan proteksi ganda + pencatatan log pelanggaran yang terjaga integritasnya.

### 4.2 Protection Rings & Domain of Protection
- **Protection Rings (Hierarkis, berbasis Bell–LaPadula):**
  - Cincin konsentris: Ring $i$ memiliki subset hak dari Ring $j$ untuk $j < i$. **Ring 0** = hak tertinggi (kernel).
  - **Intel x86:** Ring 0 (kernel), Ring 3 (user), Ring -1 (hypervisor). Transisi ke ring lebih tinggi hanya lewat **gate** terkontrol (`syscall`, *trap*, *interrupt*) ke alamat kernel yang sudah ditentukan sebelumnya.
  - **ARMv8:** Exception Levels **EL0** (user), **EL1** (kernel), **EL2** (hypervisor), **EL3** (Secure Monitor / **TrustZone** — dipanggil via `SMC` dari kernel; menyimpan kunci kriptografi hardware yang bahkan tidak bisa diakses kernel!).
- **Dual-Mode (User vs Kernel):** Melindungi OS dari user, tetapi **tidak cukup** untuk melindungi antar-user di sistem multiprogramming.
- **Domain of Protection (Generalisasi non-hierarkis):**
  - Kumpulan **access rights**, masing-masing berupa pasangan `<object-name, rights-set>`. Domain boleh saling berbagi hak akses.
  - Asosiasi proses–domain: **Static** (tetap sepanjang hidup proses; melanggar *need-to-know* kecuali isi domain bisa diubah) vs **Dynamic** (mendukung **domain switching**).
  - Realisasi domain: **Per-User** (pindah saat ganti login), **Per-Process** (pindah saat kirim pesan antar-proses), **Per-Procedure** (pindah saat pemanggilan fungsi).
- **Contoh UNIX — `setuid` / `setgid`:**
  - User biasa butuh mengubah password di `/etc/shadow` yang hanya boleh ditulis `root`.
  - Solusi: bit **`setuid`** (`chmod +s`) pada file executable (misal `/usr/bin/passwd`). Saat dijalankan, proses sementara beralih ke domain **pemilik file** (`root`).
  - **Risiko Besar:** Jika program `setuid` punya celah (race condition, buffer overflow), penyerang langsung mendapat **root privilege escalation**! Program `setuid` idealnya harus *sterile* dan *hermetic*.
- **Contoh Android:** Setiap aplikasi diberi **UID/GID unik** dan direktori privat sendiri oleh `installd` sehingga terisolasi seperti user berbeda di UNIX.

### 4.3 Access Matrix & Operasinya
Model umum proteksi berbentuk matriks **Domain (baris) × Object (kolom)**. Entri `access(i, j)` berisi himpunan operasi yang boleh dilakukan proses di domain $D_i$ pada objek $O_j$.

Untuk mendukung **proteksi dinamis**, *domain* dan *access matrix* itu sendiri dijadikan **objek (kolom)** di dalam matriks, dengan 4 hak khusus:

| Hak Khusus | Ruang Lingkup | Fungsi |
|---|---|---|
| **`switch`** | Baris $D_i$, Kolom $D_j$ | Proses di $D_i$ boleh berpindah (*domain switch*) ke $D_j$ jika `switch` $\in$ `access(i, j)`. |
| **`copy` (`*`)** | **Dalam 1 kolom** (objek sama) | Menyalin hak $R^*$ dari `access(i, j)` ke `access(k, j)`. Varian: **Copy** ($R^*$ ikut disalin), **Transfer** (dipindah & dihapus dari asal), **Limited Copy** (hanya menyalin $R$ tanpa `*`). |
| **`owner`** | **Dalam 1 kolom** (objek sama) | Jika `owner` $\in$ `access(i, j)`, proses di $D_i$ boleh **menambah atau menghapus hak apa saja** di kolom $O_j$. |
| **`control`** | **Dalam 1 baris** (khusus objek domain) | Jika `control` $\in$ `access(i, j)`, proses di $D_i$ boleh **menghapus hak apa saja** di baris domain $D_j$. |

> **Confinement Problem:** `copy` dan `owner` membatasi penyebaran *hak akses*, tetapi **tidak** bisa mencegah penyebaran *informasi* keluar dari lingkungan eksekusi. Secara umum, *confinement problem* bersifat **unsolvable**.

### 4.4 Implementasi Access Matrix
Karena Access Matrix di sistem nyata sangat **sparse** (mayoritas sel kosong), matriks tidak disimpan utuh, melainkan diimplementasikan lewat 4 cara:

| Metode | Representasi | Kelebihan | Kekurangan |
|---|---|---|---|
| **1. Global Table** | Daftar triple `<domain, object, rights-set>` | Paling sederhana | Tabel sangat besar (sering butuh disk I/O / VM), sulit mengelompokkan hak (*grouping*) |
| **2. Access Control List (ACL)** | **Per Kolom (per Objek):** daftar `<domain, rights-set>` + *default set* | Alami bagi pemilik objek; **revokasi sangat mudah & langsung** | Pencarian ACL tiap akses bisa lambat; sulit mencari semua hak milik 1 domain |
| **3. Capability List** | **Per Baris (per Domain):** daftar `<object, rights-set>` (capability = pointer aman) | **Verifikasi sangat cepat** (punya capability = boleh akses); info lokal per proses | **Revokasi sangat sulit**; capability wajib diproteksi agar tak dipalsukan user (*hardware tag bit* atau *split address space*) |
| **4. Lock–Key Mechanism** | Kompromi ACL & Capability: objek punya **locks** (pola bit), domain punya **keys** (pola bit) dikelola OS | Fleksibel, key bisa diteruskan antar domain, **revokasi mudah** (tinggal ganti lock objek) | Perlu manajemen pasangan lock–key oleh OS |

- **Praktik di OS Nyata (UNIX, MULTICS):** **Kombinasi ACL + Capability!** Saat `open()`, OS mengecek **ACL** file. Jika diizinkan, OS membuat entri (semacam **capability**) di *per-process open-file table* (file descriptor) berisi mode akses. Akses `read()`/`write()` berikutnya cukup mengecek entri tersebut dengan cepat tanpa scan ACL lagi.

### 4.5 Revocation of Access Rights (Pencabutan Hak Akses)
- **4 Dimensi Revokasi:** *Immediate vs Delayed*, *Selective vs General*, *Partial vs Total*, *Temporary vs Permanent*.
- **Pada ACL:** Sangat mudah → langsung hapus entri di daftar objek (*immediate*, bisa *selective/general*, *partial/total*, *temporary/permanent*).
- **Pada Capability List (Sulit karena tersebar di berbagai domain) — 4 Skema:**
  1. **Reacquisition:** Capability dihapus berkala dari semua domain; proses harus meminta ulang (jika sudah dicabut, permintaan ditolak). *(Delayed)*.
  2. **Back-pointers (MULTICS):** Tiap objek menyimpan daftar pointer ke semua capability yang menunjuknya. Sangat umum, tapi implementasinya mahal.
  3. **Indirection (CAL):** Capability menunjuk ke entri di *global table* (bukan langsung ke objek). Revokasi cukup hapus entri di global table. *(Tidak mendukung selective revocation)*.
  4. **Keys:** Objek punya *master key* (diubah via `set-key`), capability membawa salinan key. Ganti master key → semua capability lama langsung mati (*general*). Untuk *selective*, pakai **daftar key** per objek atau **global key table**.

### 4.6 RBAC, MAC vs DAC, dan Capability-Based Systems
1. **Role-Based Access Control (RBAC):**
   - Contoh: **Solaris 10**. **Privileges** (hak menjalankan system call/opsi tertentu) diberikan ke **Roles**; **Users** diasosiasikan ke Role (bisa dilindungi password role).
   - Menerapkan *Principle of Least Privilege* dan mengurangi ketergantungan pada `root` & `setuid`.
2. **Discretionary Access Control (DAC) vs Mandatory Access Control (MAC):**
   - **DAC:** Pemilik objek bebas menentukan/mengubah izin (`chmod`, ACL). Kelemahan: pemilik bisa lalai, dan `root` punya akses tak terbatas.
   - **MAC:** Kebijakan keamanan tingkat sistem berbasis **labels** pada *subject* (proses) dan *object* (file/device), misal `unclassified < secret < top secret`. **Bahkan `root` tidak bisa melanggar kebijakan MAC!**
   - *Implementasi MAC:* **SELinux** (Linux), **TrustedBSD / macOS**, **Windows Mandatory Integrity Control (MIC)** + **UAC** (label: *untrusted, low, medium, high, system*; aturan otomatis **NoWriteUp** — subjek integritas rendah tidak bisa menulis objek integritas lebih tinggi).
3. **Capability-Based Systems & Proteksi Modern:**
   - **Linux Capabilities (POSIX.1e):** Memecah kekuasaan `root` menjadi bit-bit terpisah dalam 3 bitmask (*permitted, effective, inheritable*) per proses/thread. Sekali capability dilepas, tidak bisa diambil lagi. *(Kelemahan: bitmap statis, menambah capability baru butuh compile ulang kernel).*
   - **Darwin Entitlements (Apple):** Izin deklaratif format XML yang ditanam langsung di dalam **code signature** aplikasi.
   - **Mekanisme Tambahan:** **SIP** (*System Integrity Protection* di macOS — bahkan `root` tak bisa ubah file sistem), **System-Call Filtering** (`SECCOMP-BPF` di Linux), **Sandboxing** (membatasi proses sejak sebelum `main()`), **Code Signing**, serta **Language-Based Protection** (Java JVM: *Type Safety* + **Stack Inspection** dengan blok `doPrivileged()`).

---

## 5. Rumus, Perbandingan Wajib Hafal, & Jebakan Ujian

### 5.1 Kumpulan Rumus Wajib Hafal
1. **Internal Fragmentation (Blok Terakhir):**
   $$\text{Jumlah Blok} = \left\lceil \frac{\text{Ukuran File}}{B} \right\rceil, \quad \text{Waste} = (\text{Jumlah Blok} \times B) - \text{Ukuran File}$$
2. **Direct Access Byte Offset (Record tetap panjang $L$, indeks mulai 0):**
   $$\text{Offset} = L \times N$$
3. **Kapasitas Maksimum UNIX Inode (12 Direct + 1 Single + 1 Double + 1 Triple Indirect):**
   $$P = \left\lfloor \frac{B}{p} \right\rfloor, \quad \text{Max Size} = \left(12 + P + P^2 + P^3\right) \times B$$
   *(Cek juga batas pointer file OS: jika file pointer 32-bit, batas mutlak = $2^{32}\text{ B} = 4\text{ GB}$!)*
4. **Multilevel Index ($k$ level):**
   $$\text{Max Size} = P^k \times B$$
5. **Bitmap Free-Space Size & Lokasi Blok Kosong Pertama:**
   $$\text{Ukuran Bitmap (byte)} = \frac{\text{Kapasitas Disk} / B}{8}$$
   $$\text{Blok Kosong Pertama} = (\text{bits per word}) \times (\text{jumlah word 0}) + \text{offset bit 1 pertama}$$
6. **RSA Enkripsi, Dekripsi, & Digital Signature:**
   - $N = p \cdot q$, $\quad k_e k_d \bmod (p-1)(q-1) = 1$
   - **Enkripsi:** $c = m^{k_e} \bmod N \quad$ | $\quad$ **Dekripsi:** $m = c^{k_d} \bmod N$
   - **Sign (Private Key $k_s$):** $a = H(m)^{k_s} \bmod N \quad$ | $\quad$ **Verify (Public Key $k_v$):** $a^{k_v} \bmod N \stackrel{?}{=} H(m)$
7. **Teorema Bayes pada False Alarm IDS (Base-Rate Fallacy):**
   $$P(I \mid A) = \frac{P(I) \cdot P(A \mid I)}{P(I) \cdot P(A \mid I) + P(\neg I) \cdot P(A \mid \neg I)}$$
   *(Meskipun $P(A \mid I) = 0,8$ dan false alarm $P(A \mid \neg I) = 0,0001$, jika $P(I) = 0,00002$ maka $P(I \mid A) \approx 0,14$ — artinya >85% alarm adalah false alarm!)*

### 5.2 Tabel Perbandingan Cepat Wajib Hafal

#### Metode Alokasi Disk (Bab 14)
| Metode | Sequential | Direct/Random | External Frag. | Internal Frag. | Pertumbuhan File |
|---|---|---|---|---|---|
| **Contiguous** | Sangat Cepat | Sangat Cepat ($b+i$) | **Ya (Tinggi)** | Ya (blok akhir / prealloc) | Sulit |
| **Linked** | Cepat | **Sangat Lambat ($O(i)$)** | Tidak | Ya (blok akhir / cluster) | Mudah |
| **FAT** | Cepat | Cukup Cepat (jika di-cache) | Tidak | Ya | Mudah |
| **Indexed** | Cepat | Cepat (butuh baca index block) | Tidak | Ya (+ index block file kecil) | Mudah |

#### Ancaman Program (Bab 16)
| Ancaman | Ciri Khas | Butuh Interaksi Manusia? |
|---|---|---|
| **Trojan Horse** | Menyamar sebagai program sah, menjalankan aksi jahat dengan hak user | Ya (dijalankan user) |
| **Trap Door / Back Door** | Pintu masuk rahasia buatan developer/attacker (bisa di compiler) | Tidak (akses langsung) |
| **Logic Bomb** | Kode jahat/trap door yang aktif hanya saat kondisi logika/waktu terpenuhi | Tidak (terpicu kondisi) |
| **Virus** | Menempel di file/boot/macro, mereplikasi diri | **Ya** |
| **Worm** | Program mandiri, mereplikasi otomatis lewat jaringan | **Tidak** |
| **Ransomware** | Mengenkripsi data korban & memeras tebusan | Biasanya ya / exploit |

### 5.3 Jebakan Ujian (Exam Traps) yang Sering Mengecoh!
1. **Per-Process vs System-Wide Open-File Table:** *Current-file-position pointer* dan *access mode* selalu ada di **per-process table** (karena 2 proses bisa membaca posisi berbeda di file yang sama), sedangkan **file-open count** dan lokasi blok disk ada di **system-wide table**.
2. **Mandatory vs Advisory Locking:** Jangan tertukar! **Windows = Mandatory** (OS memaksa), **UNIX = Advisory** (tanggung jawab programmer).
3. **Arti bit `r`, `w`, `x` pada Direktori UNIX:** Untuk masuk (`cd`) atau mengakses file di dalam direktori, user butuh bit **`x`**, bukan `r`! Bit `r` hanya untuk melihat daftar nama file (`ls`).
4. **Hard Link vs Symbolic Link saat Delete:** Menghapus file asli membuat **symbolic link** menjadi *dangling pointer*, sedangkan **hard link** tetap valid karena data baru dihapus ketika *reference count* = 0.
5. **General Graph & Reference Count:** Pada graf ber-siklus (*general graph*), *reference count* **tidak cukup** untuk menghapus file karena siklus terisolasi punya count > 0 → butuh **Garbage Collection**.
6. **Double Caching:** Terjadi jika sistem memisahkan *buffer cache* dan *page cache* tanpa **Unified Buffer Cache**, terutama saat memakai `mmap()` bersama `read()`/`write()`.
7. **Journaling File System:** Yang ditulis ke journal/log secara standar adalah **perubahan metadata** (bukan seluruh data file), dan keuntungannya bukan cuma recovery cepat tapi juga mengubah *random write* menjadi *sequential write*.
8. **Hash vs MAC vs Digital Signature:** Hash saja **tidak** menjamin autentikasi (karena fungsi hash publik). MAC memakai **kunci simetris** (tidak memberi *nonrepudiation* karena penerima juga punya kunci). Digital Signature memakai **private key pengirim untuk menandatangani** dan **public key pengirim untuk memverifikasi** (kebalikan dari enkripsi asimetris!).
9. **Enkripsi Asimetris vs TLS:** Jangan menjawab TLS mengenkripsi seluruh data web pakai RSA! TLS memakai asimetris (RSA/Diffie-Hellman) **hanya saat handshake** untuk bertukar *session key*, lalu mengenkripsi seluruh data pakai **kunci simetris** (AES) karena jauh lebih cepat.
10. **Signature vs Anomaly IDS:** *Zero-day attack* **hanya** bisa dideteksi oleh **Anomaly Detection** (bukan Signature-based), tetapi trade-off-nya adalah tingginya *false positive* (*Christmas tree effect*).
11. **Access Matrix — `owner` vs `control` vs `copy`:**
    - `copy` (`*`) & `owner` bekerja pada **KOLOM** (objek yang sama).
    - `control` bekerja pada **BARIS** (khusus objek berupa domain).
12. **ACL vs Capability Revocation:** Mencabut hak akses (**revocation**) sangat **mudah & langsung** pada **ACL**, tetapi **sulit** pada **Capability List** (butuh *reacquisition, back-pointers, indirection*, atau *keys*).
13. **Need-to-Know vs Least Privilege:** *Need-to-know* = **policy** (apa yang boleh diakses saat ini); *Least privilege* = **mechanism** (cara OS membatasi hak seminimal mungkin).
14. **DAC vs MAC:** Pada DAC, `root` bisa mengakses/mengubah segalanya. Pada **MAC** (SELinux, TrustedBSD, Windows MIC), **kebijakan sistem lebih tinggi daripada `root`** sehingga bahkan `root` pun dibatasi.
