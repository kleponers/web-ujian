# Catatan UAS — KOM1313 Sistem Operasi (Kuliah)

> **Sumber Materi:** Kontrak Perkuliahan KOM1313 Semester Ganjil TA 2026/2027 dan Slide Kuliah `ch18.pdf` (*Operating System Concepts*, 10th Edition — Silberschatz, Galvin, & Gagne).
> **Catatan Penting Cakupan LMS:** Pada LMS IPB (`class.ipb.ac.id`), berkas slide kuliah yang diunggah untuk materi pasca-UTS hanya **`ch18.pdf` (Bab 18: Virtual Machines)**. Sementara itu, topik kuliah **Pekan 8–13** (Bab 9, 10, 11, 13, 14, dan 16) mengacu langsung pada buku teks **Silberschatz, Galvin, & Gagne Edisi ke-10**.

---

## 1. Kontrak Perkuliahan KOM1313 — Sistem Operasi

### 1.1 Identitas Mata Kuliah & Tim Pengajar
* **Program Studi:** Sarjana Ilmu Komputer — Sekolah Sains Data, Matematika, dan Informatika, IPB University
* **Mata Kuliah / Kode:** Sistem Operasi / **KOM1313** *(catatan: pada header beberapa halaman kontrak tertulis KOM1311)*
* **Semester:** Ganjil TA 2026/2027
* **Koordinator:** Dr. Hendra Rahmawan, S.Kom, M.T. (HRW)
* **Buku Acuan Utama (Kuliah):** Silberschatz, A., Galvin, P. B., & Gagne, G. (2019). *Operating System Concepts* (10th Ed.). John Wiley & Sons Inc. ISBN: `9781118063330`.
* **Buku Acuan Praktikum:**
  1. GBdirect Ltd. (2003). *Linux System Administration*.
  2. Soyinka, Wale (2016). *Linux Administration: A Beginner's Guide* (7th Ed.). McGraw-Hill Education.
  3. Matthew, Neil & Stones, Richard (2007). *Beginning Linux Programming* (4th Ed.). John Wiley & Sons.

| Jenis | Kelas | Jadwal & Lokasi | Pengajar |
| :--- | :---: | :--- | :--- |
| **Kuliah** | K1 | Selasa, 13.00 – 14.40 (RKU 2.01) | Ahmad Ridha, S.Kom, MS (ARD) |
| **Kuliah** | K2 | Selasa, 08.00 – 09.40 (RKU 2.01) | Dr. Hendra Rahmawan, S.Kom, M.T. (HRW) |
| **Kuliah** | K3 | Rabu, 13.00 – 14.40 (RKU 2.01) | Dr.Eng. Heru Sukoco, S.Si., M.T. (HRS) |
| **Praktikum** | P1 | Selasa, 15.00 – 17.00 | Hafidhotul Fatimah Ahmad, S.Kom, M.Kom (HFA)* |
| **Praktikum** | P2 | Kamis, 13.00 – 15.00 | Hafidhotul Fatimah Ahmad, S.Kom, M.Kom (HFA)* |
| **Praktikum** | P3 | Kamis, 10.00 – 12.00 | Hafidhotul Fatimah Ahmad, S.Kom, M.Kom (HFA)* |

*\*Tim pengajar praktikum juga melibatkan ARD, HRW, dan HRS.*

### 1.2 Bobot Penilaian & Huruf Mutu

| Komponen Penilaian | Bobot (%)* | | Huruf Mutu | Rentang Nilai Akhir (NA)* |
| :--- | :---: | :---: | :---: | :--- |
| Tugas | 21% | | **A** | $\text{NA} \ge 80$ |
| Ujian Tengah Semester (UTS) | 24% | | **AB** | $75 \le \text{NA} < 80$ |
| **Ujian Akhir Semester (UAS)** | **25%** | | **B** | $70 \le \text{NA} < 75$ |
| Praktikum | 25% | | **BC** | $65 \le \text{NA} < 70$ |
| Partisipasi | 5% | | **C** | $60 \le \text{NA} < 65$ |
| **Total** | **100%** | | **D** | $40 \le \text{NA} < 60$ |
| | | | **E** | $\text{NA} < 40$ |

*\*Proporsi bobot dan rentang dapat berubah sesuai kebijakan pengajar.*

### 1.3 Aturan Kehadiran, Tugas Kelompok & UAS
* **Syarat Kehadiran UAS:** Minimal **80%** kehadiran pada kuliah dan praktikum. Mahasiswa dengan kehadiran $< 80\%$ **tidak diperbolehkan mengikuti UAS** (nilai UAS otomatis **0**).
* **Toleransi Keterlambatan:** Maksimal **20 menit** untuk kuliah maupun praktikum.
* **Izin Ketidakhadiran:** Bukti ketidakhadiran yang sah wajib diserahkan kepada pengajar selambat-lambatnya **1 pekan** sejak tanggal tidak hadir.
* **Tugas Kelompok:** Kelas dibagi menjadi 10 kelompok; presentasi ringkas poin materi (10–15 menit, dipilih acak) dilaksanakan pada pekan 2–6 dan **pekan 9–13**. Penilaian meliputi kualitas ulasan, kualitas presentasi, dan *peer evaluation*.

### 1.4 Rencana Topik Pasca-UTS (Pekan 8–14 — Bahan UAS)

| Pekan | Topik Bahasan | Sub-Topik Utama di Kontrak | Acuan Silberschatz 10e | Status Slide LMS |
| :---: | :--- | :--- | :---: | :--- |
| **8** | **Manajemen Memori — Main Memory** | Latar belakang pengelolaan memori; konsep swapping dan paging | **Bab 9** | Buku teks langsung |
| **9** | **Manajemen Memori — Virtual Memory*** | Latar belakang virtual memory; demand paging & kinerja; page replacement (FIFO, LRU, MFU, LFU); alokasi kernel | **Bab 10** | Buku teks langsung |
| **10** | **Manajemen Storage — Mass Storage Structure*** | Penjadwalan HDD & NVM; manajemen perangkat storage; swap space; storage attachment | **Bab 11** | Buku teks langsung |
| **11** | **Manajemen Penyimpanan — File System Interface*** | Konsep file (record, blocking); metode akses; struktur direktori; berbagi file & pengamanan | **Bab 13** | Buku teks langsung |
| **12** | **Manajemen Penyimpanan — File System Implementation*** | Struktur & operasi FS; implementasi FS; metode alokasi blok; manajemen free space; NFS | **Bab 14** | Buku teks langsung |
| **13** | **Security and Protection*** | The security problem; program threats; user authentication; implementing security defenses | **Bab 16** | Buku teks langsung |
| **14** | **Virtualization and Examples** *(Praktisi: Wahyu Sudrajat — RedHat)* | Virtual machines; types of VMs; virtualization & OS components; examples | **Bab 18** | **Tersedia (`ch18.pdf`)** |

*\*Ditandai bintang di kontrak karena ada sesi presentasi tugas kelompok.*

---

## 2. Catatan Lengkap Bab 18: Virtual Machines / Virtualization (`ch18.pdf`)

### 2.1 Overview & Komponen Utama
* **Ide Fundamental:** Mengabstraksi perangkat keras dari satu komputer fisik menjadi beberapa lingkungan eksekusi (*execution environments*) yang terpisah.
* Mirip dengan pendekatan berlapis (*layered approach*), tetapi lapisan virtualisasi menciptakan sistem virtual (**Virtual Machine / VM**) yang di atasnya sistem operasi atau aplikasi dapat berjalan.
* **Tiga Komponen Utama:**
  1. **Host:** Sistem perangkat keras (*underlying hardware*) yang mendasari.
  2. **Virtual Machine Manager (VMM) / Hypervisor:** Perangkat lunak/firmware yang membuat dan menjalankan VM dengan menyediakan antarmuka yang **identik dengan host** *(kecuali pada paravirtualization)*.
  3. **Guest:** Proses yang diberi salinan virtual dari host — umumnya berupa sebuah sistem operasi (*guest OS*).
* Satu mesin fisik dapat menjalankan **banyak sistem operasi berbeda secara bersamaan** (*concurrently*), masing-masing di dalam VM-nya sendiri.

### 2.2 Sejarah & Definisi Formal Virtualisasi
* Pertama kali muncul pada **IBM Mainframes tahun 1972**, memungkinkan banyak pengguna berbagi sistem *batch-oriented*.
* **Definisi Formal Virtualisasi (Popek & Goldberg):**
  1. VMM menyediakan lingkungan bagi program yang **secara esensial identik** dengan mesin aslinya.
  2. Program yang berjalan di dalam lingkungan tersebut hanya mengalami **penurunan performa yang minor**.
  3. VMM memegang **kendali penuh** atas seluruh sumber daya sistem (*complete control of system resources*).
* Akhir 1990-an: CPU Intel cukup cepat untuk virtualisasi di PC tujuan umum; **Xen** dan **VMware** memelopori teknologi yang masih dipakai hingga sekarang.

### 2.3 Manfaat dan Fitur Virtualisasi
1. **Isolasi & Keamanan:** Sistem host terlindungi dari VM, dan antar-VM saling terisolasi (misalnya virus lebih sulit menyebar). Berbagi data tetap dimungkinkan melalui *shared file system volume* atau komunikasi jaringan.
2. **Freeze, Suspend, & Resume:** VM yang sedang berjalan dapat dibekukan/dijeda, dipindahkan atau disalin ke mesin lain, lalu dilanjutkan (*resume*).
3. **Snapshot:** Menyimpan keadaan (*state*) VM pada titik waktu tertentu untuk dapat dikembalikan (*restore*) kapan saja. Beberapa VMM mendukung *multiple snapshots* per VM.
4. **Cloning:** Membuat salinan VM dan menjalankan VM asli serta salinannya secara bersamaan.
5. **Riset OS & Efisiensi Pengembangan:** Memudahkan pengujian kernel/OS baru dan pengembangan aplikasi lintas platform.
6. **Konsolidasi Server:** Menjalankan banyak OS berbeda pada satu mesin fisik (menghemat perangkat keras, listrik, dan ruang *datacenter*).
7. **Templating:** Membuat paket VM berisi OS + aplikasi, lalu mendistribusikannya untuk menghasilkan banyak *instance* identik dengan cepat.
8. **Live Migration:** Memindahkan VM yang **sedang berjalan** dari satu host fisik ke host fisik lain **tanpa memutus akses pengguna**.
9. **Fondasi Cloud Computing:** Gabungan fitur-fitur di atas + API memungkinkan infrastruktur cloud (server, jaringan, penyimpanan) membuat guest/VM/virtual desktop baru secara otomatis.

### 2.4 Building Blocks (Fondasi Teknis Implementasi VMM)

Menyediakan duplikat persis dari mesin fisik sulit dilakukan, terutama pada CPU yang hanya mendukung *dual-mode operation* (user mode & kernel mode).

#### A. Virtual CPU (VCPU)
* Sebagian besar VMM mengimplementasikan **VCPU** untuk merepresentasikan status CPU per *guest* sebagaimana yang diyakini oleh *guest* tersebut.
* Saat VMM melakukan *context switch* guest ke CPU fisik, informasi dari VCPU dimuat (*loaded*) dan disimpan (*stored*).

#### B. Trap-and-Emulate
* Pada CPU *dual-mode*, kernel fisik berjalan di *kernel mode*. Tidak aman membiarkan *guest kernel* ikut berjalan di *real kernel mode*.
* Oleh karena itu, VM memiliki dua mode virtual: **virtual user mode** dan **virtual kernel mode** — **keduanya berjalan di real user mode** pada CPU fisik.
* **Mekanisme:**
  1. Ketika *guest* mencoba mengeksekusi *privileged instruction* (karena merasa sedang di kernel mode), CPU memicu error → **trap** ke VMM.
  2. VMM mengambil kendali, menganalisis error, dan **mengemulasi** operasi tersebut atas nama *guest* (mengubah state VCPU/sumber daya virtual).
  3. VMM mengembalikan kendali ke *guest* di *user mode*.
* **Performa:** Kode *user mode* guest berjalan pada kecepatan *native*, tetapi kode *kernel mode* (privileged) berjalan **lebih lambat** karena overhead *trap-and-emulate* (semakin terasa jika banyak guest berjalan bersamaan).

#### C. Binary Translation
* **Masalah:** Beberapa CPU lama tidak memiliki pemisahan bersih antara instruksi *privileged* dan *non-privileged*, terutama **Intel x86 generasi awal** (karena desain historis dan *backward compatibility*).
  * Contoh: Instruksi x86 **`popf`** (memuat register *flags* CPU dari stack). Di *privileged mode*, semua *flags* diganti; di *user mode*, hanya sebagian *flags* diganti dan **tidak menghasilkan trap**!
  * Instruksi bermasalah seperti ini disebut **special instructions** — sempat membuat metode *trap-and-emulate* dianggap mustahil di x86 hingga tahun 1998.
* **Solusi (Dynamic Binary Translation):**
  1. Jika **VCPU dalam user mode**, instruksi guest dijalankan secara *native*.
  2. Jika **VCPU dalam kernel mode**:
     * VMM memeriksa beberapa instruksi di depan *program counter* sebelum dieksekusi.
     * Instruksi biasa (*non-special*) dijalankan secara *native*.
     * **Special instructions** diterjemahkan secara dinamis (*on demand*) menjadi rangkaian instruksi biner baru yang setara (misalnya memodifikasi *flags* pada struktur VCPU).
* **Optimasi Caching:** Tanpa optimasi, translasi dinamis sangat lambat. Produk seperti **VMware** menggunakan **caching**: kode diterjemahkan sekali, lalu hasil terjemahannya disimpan di cache agar eksekusi berikutnya langsung memakai kode cache.
  * *Data uji di slide:* Booting Windows XP sebagai guest memicu **950.000 translasi** @ **3 mikrodetik** = sekitar **3 detik** tambahan (~5% perlambatan dibanding *native*).

#### D. Nested Page Tables (NPTs)
* **Tantangan Memori:** Guest merasa mengontrol *page table*, padahal VMM yang mengontrol memori fisik sebenarnya.
* **Solusi:** Setiap guest memelihara *page table* sendiri (virtual → physical versi guest). VMM memelihara **Nested Page Tables (NPTs)** per guest (mirip VCPU menyimpan state CPU guest).
* Saat guest aktif di CPU, VMM mengaktifkan NPT guest tersebut sebagai *page table* sistem. Jika guest mengubah *page table*-nya, VMM memperbarui NPT dan *page table* miliknya.
* **Dampak:** Tanpa dukungan hardware, NPT dapat memicu jauh lebih banyak **TLB misses** → performa melambat signifikan.

#### E. Hardware Assistance (Intel VT-x & AMD-V)
* **Intel VT-x (2005)** dan **AMD-V (2006)** menambahkan instruksi dan mode CPU baru: mode **"host"** dan mode **"guest"**.
* **Menghapus kebutuhan Binary Translation.**
* VMM aktif di *host mode*, mendefinisikan karakteristik VM guest, lalu berpindah ke *guest mode* untuk menjalankan guest.
* Di *guest mode*, guest OS merasa berjalan *native*; akses ke perangkat tervirtualisasi atau instruksi privileged langsung memicu *trap* ke VMM. CPU sendiri ikut mengelola VCPU dan *context switch*-nya.
* Dukungan perangkat keras berkembang pula untuk **Nested Page Tables (EPT/NPT)**, **DMA**, dan **interrupts**.

---

### 2.5 Tipe-Tipe Virtual Machine dan Implementasinya

Setiap VM memiliki **siklus hidup (*lifecycle*)**: dibuat oleh VMM → dialokasikan sumber daya (jumlah core, memori, jaringan, storage) → dijalankan (sumber daya *dedicated* pada Type 0, atau *dedicated/shared/campuran* pada tipe lain) → dihapus untuk membebaskan sumber daya. Kemudahan pembuatan VM dapat memicu **virtual machine sprawl** (terlalu banyak VM sehingga riwayat dan statusnya sulit dilacak).

| Tipe / Varian | Karakteristik Utama | Contoh | Catatan Penting |
| :--- | :--- | :--- | :--- |
| **Type 0 Hypervisor** | Berbasis **hardware/firmware** (*partitions* / *domains*). Setiap guest punya HW *dedicated*. Fitur lebih ringkas. | IBM LPARs, Oracle LDOMs | I/O menantang (kadang butuh *control partition* ber-daemon untuk shared I/O). Mendukung **virtualization-within-virtualization** (guest bisa jadi VMM). |
| **Type 1 Hypervisor (Dedicated)** | OS khusus (*bare-metal*) berjalan langsung di HW dalam *kernel mode* ("datacenter OS"). Mengimplementasikan device driver & manajemen CPU/memori. | VMware ESX, Joyent SmartOS, Citrix XenServer | Konsolidasi, load balancing, snapshot, cloning. Bisa jalan di atas Type 0, tetapi **tidak** di atas Type 1 lain. |
| **Type 1 Hypervisor (General-Purpose OS + VMM)** | OS serba guna yang sekaligus menyediakan fungsi VMM. Memperlakukan guest OS mirip proses biasa dengan penanganan khusus untuk *special instructions*. | **RedHat Enterprise Linux + KVM**, Windows Server + Hyper-V, Oracle Solaris | Menjalankan tugas OS normal sekaligus VMM; biasanya fiturnya sedikit lebih terbatas dibanding dedicated Type 1. |
| **Type 2 Hypervisor** | Aplikasi biasa yang berjalan di atas **host OS standar** (Windows, Linux, macOS). Host OS tidak sadar itu VMM. | **VMware Workstation & Fusion**, Parallels Desktop, Oracle VirtualBox | Performa cenderung lebih rendah (tidak selalu bisa manfaatkan semua fitur HW), tetapi **tidak butuh modifikasi host OS** (cocok untuk mahasiswa/desktop). |
| **Paravirtualization** | Tidak menyajikan duplikat HW persis; **guest OS dimodifikasi** agar bekerja sama dengan VMM demi performa lebih tinggi. | **Xen** (generasi awal / PV) | I/O efisien via **shared circular buffer** (shared memory). Memori tanpa NPT: guest punya *read-only page table* dan memakai **hypercall** untuk mengubahnya. Di CPU modern, Xen tak lagi perlu modifikasi guest. |
| **Programming-Environment Virtualization** | Bukan virtualisasi HW nyata; menyediakan lingkungan/API virtual khusus untuk bahasa pemrograman. | **Oracle Java (JVM)**, Microsoft .NET | Portabilitas tinggi (*write once, run anywhere*), mirip bahasa *interpreted*. |
| **Emulation** | Menerjemahkan **seluruh instruksi** dari arsitektur CPU guest ke arsitektur CPU host yang **berbeda**. | Emulator server lama, emulator konsol game | Bukan virtualisasi (virtualisasi butuh arsitektur CPU sama). Sangat lambat (*order of magnitude slower*). |
| **Application Containment (Containers / Zones)** | Bukan virtualisasi penuh; **hanya 1 kernel host OS**. Mengisolasi aplikasi dalam ruang terpisah (proses, network stack/IP/port, user, CPU/memori & scheduler sendiri). | **Oracle Solaris Zones/Containers**, BSD Jails, IBM AIX WPARs *(serta evolusi modern seperti Docker/Linux Containers)* | Efisien jika aplikasi dikompilasi untuk host OS yang sama; tidak perlu overhead menjalankan banyak kernel. |

---

### 2.6 Virtualisasi dan Komponen Sistem Operasi

#### 1. CPU Scheduling
* Bahkan sistem 1-CPU bertindak seperti sistem multiprosesor saat divirtualisasi (1 atau lebih VCPU per guest; jumlah VCPU bisa diubah selama hidup VM).
* Jika CPU fisik cukup → alokasi *dedicated*. Umumnya terjadi **CPU overcommitment / oversubscription** → VMM memakai algoritme penjadwalan standar (sering dengan aspek *fairness*).
* **Dampak Cycle Stealing & Oversubscription:**
  * Scheduler *timesharing* di dalam guest yang menargetkan *time slice* 100 ms bisa membengkak menjadi 1 detik atau lebih → **waktu respons buruk**.
  * **Time-of-day clock** di dalam guest menjadi tidak akurat.
  * *Solusi:* VMM menyediakan aplikasi/agen integrasi di dalam guest (*guest tools*) untuk menyinkronkan waktu dan fitur integrasi lainnya.

#### 2. Memory Management
* Memori juga rentan mengalami **oversubscription**, sehingga VMM perlu manajemen memori ekstra efisien.
* **3 Teknik Manajemen Memori pada VMware ESX:**
  1. **Double-paging:** Page table guest menganggap suatu halaman ada di *physical frame*, padahal VMM diam-diam memindahkan sebagian halaman tersebut ke *backing store* (disk).
  2. **Balloon Memory Manager:** VMM memasang *pseudo-device driver* di dalam kernel guest. Saat host kekurangan memori, VMM memerintahkan *balloon driver* untuk "mengembang" (mengalokasikan memori guest) sehingga guest OS terpaksa membebaskan halaman memorinya sendiri ke VMM; sebaliknya saat memori longgar, balon "mengempis".
  3. **Memory De-duplication:** VMM mendeteksi apakah halaman memori yang identik dimuat lebih dari sekali di beberapa guest, lalu memetakan (*memory map*) satu halaman fisik yang sama ke banyak guest sekaligus.

#### 3. I/O dan Networking
* **I/O:** Lebih fleksibel karena arsitektur OS sudah memisahkan I/O melalui *device drivers*, namun tetap rumit karena banyak jalur cepat (*short paths*) di OS standar. Semakin sedikit campur tangan hypervisor dalam I/O, semakin baik.
  * Optimasi (memerlukan dukungan HW): **direct device access**, **DMA pass-through**, dan **direct interrupt delivery**.
* **Networking:** VMM dan semua guest membutuhkan akses jaringan. Dua mode utama:
  * **Bridged:** VMM menjembatani guest langsung ke jaringan fisik (akses langsung dengan IP sendiri di jaringan).
  * **NAT (Network Address Translation):** Guest mendapat alamat lokal pada mesin host; VMM melakukan translasi alamat untuk menyembunyikan alamat lokal guest dari jaringan luar.

#### 4. Storage Management
* VMM harus menyediakan *boot disk* dan akses data untuk puluhan guest (partisi disk biasa tidak memadai).
* **Type 1:** Menyimpan *root disk* dan konfigurasi guest sebagai **disk image** di dalam *file system* milik VMM.
* **Type 2:** Menyimpannya sebagai **file biasa** di dalam *file system* milik host OS.
* Keuntungan berbasis file: duplikasi file = buat guest baru; pindah file ke mesin lain = pindahkan guest.
* **Konversi Format Disk:**
  * **P-to-V (Physical-to-Virtual):** Mengonversi blok disk *native* fisik menjadi format disk image VMM.
  * **V-to-P (Virtual-to-Physical):** Mengonversi dari format virtual kembali ke disk fisik *native*.
* VMM juga menyediakan akses ke **NAS (Network Attached Storage)**, partisi disk, dan disk image lain.

#### 5. Live Migration (6 Langkah)
Memindahkan VM yang sedang berjalan antar-server tanpa memutus layanan pengguna (berguna untuk *resource management* dan *maintenance window*):
1. **Koneksi:** Source VMM membangun koneksi dengan Target VMM.
2. **Inisialisasi Target:** Target VMM membuat kerangka guest baru (VCPU baru, dll.).
3. **Kirim Read-Only Pages:** Source mengirim seluruh halaman memori *read-only* milik guest ke Target.
4. **Kirim Read-Write Pages:** Source mengirim seluruh halaman memori *read-write* ke Target, lalu menandainya sebagai *clean*.
5. **Iterasi Dirty Pages:** Source mengulangi langkah 4, karena selama pengiriman berlangsung sebagian halaman mungkin dimodifikasi oleh guest (*dirty pages*).
6. **Freeze & Cutover:** Ketika siklus langkah 4–5 menjadi sangat singkat, Source VMM **membekukan (*freeze*) guest**, mengirim state akhir VCPU, detail state lainnya, serta *dirty pages* terakhir, lalu memerintahkan Target menjalankan guest. Setelah Target mengonfirmasi guest telah berjalan, Source **menghentikan (*terminate*) guest** lama.

---

### 2.7 Contoh Implementasi & Riset Virtualisasi

#### A. Contoh di Slide (`ch18.pdf`)
1. **VMware Workstation (Type 2):** Berjalan di x86 sebagai aplikasi di atas host OS; lapisan virtualisasi mengabstraksi VCPU, memori, disk (bisa *physical disk* atau *virtual physical disk* berupa file di host FS), dan antarmuka jaringan untuk menjalankan banyak guest (Windows, Linux, dll.) secara bersamaan.
2. **Java Virtual Machine — JVM (Programming-Environment Virtualization):** Diciptakan Sun Microsystems (1995) dengan prinsip *"Write once, run anywhere"*. Terdiri dari spesifikasi bahasa Java, API library, dan JVM. Objek Java dikompilasi ke *bytecode* (`.class`) yang *architecture-neutral*, dimuat oleh *class loader*, dieksekusi oleh JVM per arsitektur, dilengkapi **garbage collection**, dan dipercepat oleh **Just-In-Time (JIT) compiler** yang mengubah *bytecode* menjadi kode *native* dan menyimpannya di cache.
3. **Ringkasan Contoh Ekosistem Lain yang Disebut:**
   * **VMware ESX:** Dedicated Type 1 hypervisor (*datacenter OS*), mendukung double-paging, ballooning, de-duplication.
   * **Xen / Citrix XenServer:** Pelopor paravirtualization (shared circular buffer, hypercalls), kini mendukung virtualisasi penuh berbasis HW.
   * **KVM (Kernel-based Virtual Machine):** Type 1 berbasis general-purpose OS (RedHat Enterprise Linux).
   * **Solaris Zones / Docker (Containers):** Application containment dengan 1 kernel host bersama.

#### B. Riset Virtualisasi Terkini (Slide 18.49–18.50)
* **Unikernels:** Dibangun di atas *library operating systems*. Mengompilasi aplikasi, pustaka yang dipanggil, dan layanan kernel yang dibutuhkan saja ke dalam **satu biner tunggal** dengan **satu ruang alamat (*single address space*)**. Manfaat: efisiensi tinggi, *resource footprint* kecil, dan memperkecil *attack surface* (lebih aman).
* **Partitioning & Separation Hypervisors (contoh: Quest-V, Xtratum, Siemens Jailhouse):**
  * Mempartisi sumber daya fisik secara penuh (**fully-committing**, tanpa *overcommitment*) agar tiap tugas/VM bersifat **real-time** dan **fault-tolerant**.
  * Pada *separation hypervisor* seperti **Quest-V**, hypervisor hanya menginisialisasi sistem dan memulai tugas, lalu tidak ikut campur selama operasi berlangsung.
  * Komunikasi antar-tugas menggunakan kanal memori bersama yang aman melalui **Extended Page Tables (EPT)** — membentuk sistem terdistribusi tingkat chip (*chip-level distributed system*).
  * Target aplikasi: **robotika, mobil otonom (*self-driving cars*), dan Internet of Things (IoT)**.

---

## 3. Peta Ringkas Topik Kuliah Pekan 8–13 (Acuan Silberschatz 10e)

> **Catatan:** Karena LMS hanya menyediakan `ch18.pdf`, bagian ini merangkum peta konsep utama dari **Silberschatz, Galvin, & Gagne Edisi ke-10** sesuai daftar sub-topik pada Kontrak Perkuliahan KOM1313 agar siap dipelajari untuk UAS.

### Pekan 8 — Bab 9: Main Memory
* **Latar Belakang Pengelolaan Memori:** CPU hanya mengakses langsung register dan memori utama; proteksi memori memakai register *base* dan *limit*; *address binding* (compile time, load time, execution time); perbedaan **logical address** (dihasilkan CPU) vs **physical address** (dilihat unit memori) yang dipetakan oleh **MMU (Memory Management Unit)**.
* **Contiguous Memory Allocation & Fragmentasi:** Alokasi *first-fit*, *best-fit*, *worst-fit*; **external fragmentation** (ruang kosong terpecah-pecah di luar partisi) vs **internal fragmentation** (ruang terbuang di dalam blok alokasi).
* **Swapping:** Memindahkan proses (atau sebagian halaman proses) sementara dari memori utama ke *backing store* lalu memuatnya kembali saat dijadwalkan.
* **Paging:** Memecah memori fisik menjadi blok tetap bernama **frames** dan memori logis menjadi **pages** berukuran sama; menghindari *external fragmentation*. Alamat logis terdiri dari nomor halaman ($p$) dan *offset* ($d$), diterjemahkan lewat **page table** dan dipercepat dengan **TLB (Translation Look-aside Buffer)**.
* **Struktur Page Table:** *Hierarchical paging* (multi-level), *hashed page tables*, dan *inverted page tables*.

### Pekan 9 — Bab 10: Virtual Memory
* **Latar Belakang:** Memisahkan memori logis dari memori fisik sehingga program yang lebih besar dari RAM fisik tetap dapat berjalan dan derajat *multiprogramming* meningkat.
* **Demand Paging & Kinerja:** Halaman baru dimuat ke RAM hanya ketika diakses. Jika bit *valid-invalid* bernilai *invalid* → terjadi **page fault** (trap ke OS → cari frame kosong → baca halaman dari disk → perbarui page table → ulangi instruksi).
  * **Effective Access Time (EAT):**
    $$\text{EAT} = (1 - p) \times ma + p \times \text{page\_fault\_time}$$
    dengan $p$ adalah probabilitas *page fault* ($0 \le p \le 1$) dan $ma$ adalah *memory access time*.
* **Algoritme Page Replacement:** Digunakan saat tidak ada *free frame*:
  * **FIFO (First-In, First-Out):** Mengganti halaman paling lama masuk; rentan terhadap **Belady's Anomaly** (menambah frame malah menambah *page fault*).
  * **Optimal (OPT):** Mengganti halaman yang paling lama tidak akan dipakai di masa depan (acuan teoretis).
  * **LRU (Least Recently Used):** Mengganti halaman yang paling lama tidak digunakan di masa lalu (bebas Belady's Anomaly).
  * **LFU (Least Frequently Used) & MFU (Most Frequently Used):** Berbasis penghitung frekuensi akses (*counting-based*).
* **Thrashing & Working-Set Model:** Kondisi ketika sistem menghabiskan lebih banyak waktu untuk *paging* daripada eksekusi karena alokasi frame terlalu sedikit.
* **Mekanisme Pengalokasian Memori Kernel:** Berbeda dari memori user; memakai **Buddy System** (membagi memori dalam pangkat 2, mudah *coalescing*) dan **Slab Allocator** (cache objek kernel berukuran tetap, bebas fragmentasi & cepat).

### Pekan 10 — Bab 11: Mass Storage Structure
* **Struktur & Penjadwalan HDD vs NVM:**
  * **HDD:** Komponen mekanis (platter, track, sector, cylinder, read-write head); waktu akses dipengaruhi *positioning time* (*seek time* + *rotational latency*) dan *transfer rate*. Algoritme penjadwalan disk: **FCFS**, **SCAN** (elevator), **C-SCAN** (serta variasi SSTF/LOOK).
  * **NVM (Non-Volatile Memory / SSD):** Berbasis *flash memory*, tanpa komponen bergerak (tidak ada *seek time* / *rotational latency*), membaca/menulis per halaman tetapi menghapus per blok (*erase block*), memerlukan *wear leveling* dan *garbage collection*; penjadwalan umumnya FCFS/NOOP yang lebih sederhana.
* **Manajemen Perangkat Storage:** *Low-level/physical formatting*, partisi, *logical formatting* (file system), *boot block*, dan penanganan *bad blocks*.
* **Manajemen Swap Space:** Ruang disk khusus sebagai ekstensi memori utama; dapat ditempatkan di *file system* normal atau partisi mentah (*raw partition*) untuk performa lebih cepat.
* **Storage Attachment:**
  * **Host-Attached Storage:** Terhubung langsung lewat port lokal (SATA, SAS, NVMe, USB).
  * **Network-Attached Storage (NAS):** Penyimpanan diakses lewat LAN/WAN menggunakan protokol file-sharing (NFS, CIFS/SMB).
  * **Storage-Area Network (SAN):** Jaringan khusus berkecepatan tinggi yang menghubungkan server dengan *storage array* pada level blok.

### Pekan 11 — Bab 13: File-System Interface
* **Konsep File:** Unit penyimpanan logis dengan atribut (nama, identifier, tipe, lokasi, ukuran, proteksi, timestamp) dan operasi dasar (*create, open, read, write, reposition/seek, delete, truncate*). Konsep **record** dan **blocking** (pengelompokan beberapa *logical record* ke dalam satu *physical block* untuk efisiensi I/O).
* **Metode Pengaksesan File:**
  * **Sequential Access:** Dibaca berurutan dari awal hingga akhir (seperti pita/stream).
  * **Direct (Relative) Access:** Akses langsung ke blok/record ke-$n$ tanpa urutan (penting untuk basis data).
  * **Indexed Access:** Menggunakan file indeks berisi pointer ke berbagai blok data.
* **Struktur Direktori:** *Single-level*, *Two-level*, *Tree-structured* (hierarkis dengan path absolut & relatif), *Acyclic-Graph* (mendukung *shared files/links* tanpa siklus), dan *General Graph* (memerlukan *garbage collection* / pencegahan loop).
* **Berbagi File & Pengamanan:** *File sharing* (multi-user, remote file systems, konsistensi akses) dan mekanisme proteksi (*Access Control List / ACL*, serta bit izin *read/write/execute* untuk *owner, group, universe* seperti di UNIX/Linux).

### Pekan 12 — Bab 14: File-System Implementation
* **Struktur Berlapis File System:** Application programs → Logical file system (metadata, FCB/inode) → File-organization module → Basic file system → I/O control (device drivers) → Devices.
* **Implementasi File System:**
  * *On-disk structures:* Boot control block, volume control block (*superblock*), struktur direktori, **FCB (File Control Block) / inode**.
  * *In-memory structures:* Mount table, directory-structure cache, system-wide open-file table, per-process open-file table.
  * **Virtual File System (VFS):** Lapisan abstraksi agar OS dapat mendukung berbagai jenis *file system* secara seragam.
* **Metode Alokasi Blok Disk:**
  1. **Contiguous Allocation:** Blok berurutan; akses sekuensial & langsung sangat cepat, tetapi rawan *external fragmentation* dan sulit memperbesar file.
  2. **Linked Allocation:** Setiap blok menyimpan pointer ke blok berikutnya (variasi: **FAT — File Allocation Table**); tidak ada *external fragmentation*, tetapi akses langsung lambat tanpa FAT.
  3. **Indexed Allocation:** Semua pointer blok file dikumpulkan dalam satu *index block* (atau multi-level / *combined scheme* seperti *direct + indirect blocks* pada inode UNIX); mendukung akses langsung tanpa *external fragmentation*.
* **Manajemen Free Space:** *Bit vector (bitmap)*, *linked list*, *grouping*, dan *counting*.
* **NFS (Network File System):** Protokol *client-server* untuk mengakses file jarak jauh secara transparan melalui jaringan (arsitektur *mount protocol* & *NFS protocol*, sifat *stateless* pada NFSv2/v3 dan *stateful* pada NFSv4).

### Pekan 13 — Bab 16: Security and Protection
* **The Security Problem:** Menjaga tiga pilar keamanan informasi (**Confidentiality, Integrity, Availability — CIA**) beserta *authenticity*. Kategori pelanggaran keamanan: pencurian data, modifikasi, *denial of service (DoS)*, pencurian layanan. Empat tingkat keamanan: *physical, human, operating system, network*.
* **Program Threats:**
  * **Trojan Horse:** Program tampak sah tetapi menyembunyikan fungsi berbahaya.
  * **Trap Door / Backdoor:** Celah tersembunyi yang melewati autentikasi normal.
  * **Logic Bomb:** Kode berbahaya yang aktif saat kondisi tertentu terpenuhi.
  * **Stack / Buffer Overflow:** Menulis data melampaui batas buffer untuk menimpa *return address* dan mengeksekusi kode arbitrer.
  * **Virus & Worm:** Virus menempel pada program/file lain untuk menyebar; Worm menyebar mandiri melalui jaringan dengan mengeksploitasi kerentanan.
* **User Authentication:** Berdasarkan sesuatu yang diketahui (*passwords* — isu *salting* & *hashing*), sesuatu yang dimiliki (*token/smart card/OTP*), dan sesuatu yang melekat (*biometrics*), serta **Multi-Factor Authentication (MFA)**.
* **Implementing Security Defenses:** Kebijakan keamanan (*security policy*), penilaian kerentanan (*vulnerability assessment*), **kriptografi** (enkripsi simetris, asimetris, *digital signature*, *certificate*), **firewall** (memfilter paket/lalu lintas jaringan antar-domain kepercayaan), **IDS/IPS** (*Intrusion Detection/Prevention System*), *antivirus*, serta *logging & auditing*.
