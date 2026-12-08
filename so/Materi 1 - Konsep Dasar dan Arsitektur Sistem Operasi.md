# Materi 1: Konsep Dasar dan Arsitektur Sistem Operasi

---

## 1. Pendahuluan dan Definisi Sistem Operasi

Sistem operasi (OS) memegang peranan strategis dalam era komputasi modern sebagai jembatan mendasar yang menghubungkan perangkat keras komputer dengan pengguna maupun program aplikasi. Secara historis, sistem operasi lahir ketika komputer yang awalnya berorientasi tujuan tunggal (*fixed use*) untuk keperluan militer berkembang menjadi mesin serbaguna (*general purpose*) yang membutuhkan manajemen sumber daya terstruktur dan pengontrolan eksekusi program.

Tanpa adanya sistem operasi, efisiensi eksekusi program dan pengelolaan perangkat keras akan sangat sulit dicapai, mengingat kompleksitas instruksi tingkat rendah yang dibutuhkan oleh komponen fisik komputer. Oleh karena itu, pemahaman mendalam mengenai arsitektur dan prinsip kerja sistem operasi menjadi krusial untuk mengoptimalkan alokasi sumber daya serta menjamin keandalan eksekusi perangkat lunak.

### 1.1 Perspektif Pengguna vs. Perspektif Sistem

Peran sistem operasi sangat bervariasi bergantung pada sudut pandang peninjauan:
* **Perspektif Pengguna (*User View*):** Fokus utama terletak pada kemudahan penggunaan (*ease of use*), kenyamanan (*convenience*), dan kinerja yang baik (*good performance*). Pada umumnya, pengguna tidak memedulikan pemanfaatan sumber daya (*resource utilization*).
* **Perspektif Sistem (*System View*):** Sistem operasi bertindak sebagai:
  1. **Pengalokasi Sumber Daya (*Resource Allocator*):** Mengelola dan mengalokasikan sumber daya CPU, memori, ruang berkas, dan perangkat I/O secara adil dan efisien di antara program dan pengguna yang bersaing.
  2. **Program Pengontrol (*Control Program*):** Mengontrol eksekusi program pengguna untuk mencegah kesalahan (*prevent errors*) dan penggunaan komputer yang tidak sah.

### 1.2 Variasi Peran OS pada Berbagai Perangkat

* **Sistem Bersama (*Mainframe / Minicomputer*):** Dirancang untuk menjaga agar seluruh pengguna yang terhubung secara simultan tetap mendapatkan layanan yang optimal melalui efisiensi alokasi sumber daya bersama (*resource utilization* dimaksimalkan).
* **Workstation:** Menyediakan sumber daya terdedikasi untuk pengguna individual, tetapi sering kali memanfaatkan sumber daya bersama yang disediakan oleh server terhubung.
* **Perangkat Seluler (*Smartphone / Tablet*):** Terbatas dalam hal sumber daya (*resource poor*), sehingga sistem operasinya dioptimalkan untuk aksesibilitas, antarmuka pengguna berbasis layar sentuh atau pengenalan suara, serta efisiensi konsumsi daya tahan baterai.
* **Embedded Computers (*Sistem Tertanam*):** Diterapkan pada spektrum perangkat yang luas (mulai dari *toasters*, mobil, kapal laut, pesawat ruang angkasa, mesin gim, televisi, hingga sistem kontrol industri). Perangkat ini memiliki sedikit atau tanpa antarmuka pengguna, serta beroperasi secara mandiri tanpa intervensi pengguna secara langsung.

### 1.3 Definisi Sistem Operasi & 4 Komponen Sistem Komputer

Pendekatan pragmatis industri kerap mendefinisikan sistem operasi sebagai:
> *"Everything a vendor ships when you order an operating system"* (Semua hal yang dikirimkan oleh vendor saat Anda memesan sistem operasi).

Secara arsitektural, sistem komputer terbagi ke dalam **4 komponen utama**:
1. **Hardware:** Menyediakan sumber daya komputasi dasar (CPU, memori utama, dan perangkat I/O).
2. **Operating System:** Mengontrol dan mengoordinasikan penggunaan perangkat keras di antara berbagai aplikasi dan pengguna.
3. **Application Programs:** Menentukan cara sumber daya sistem digunakan untuk menyelesaikan masalah komputasi pengguna (pengolah kata, kompilator, peramban web, sistem basis data, dan gim video).
4. **Users:** Manusia, mesin, atau komputer lain yang berinteraksi dengan sistem.

### 1.4 Klasifikasi Perangkat Lunak Sistem

| Komponen / Kategori | Definisi Lengkap | Cakupan / Contoh |
|---|---|---|
| **Kernel** | Satu program yang berjalan terus-menerus di komputer (*the one program running at all times on the computer*) dan merupakan bagian inti paling mendasar dari sistem operasi. | Komponen utama OS yang mengontrol akses langsung ke perangkat keras, manajemen memori, dan eksekusi proses. |
| **System Programs** | Perangkat lunak yang disertakan bersama paket sistem operasi oleh vendor, namun bukan merupakan bagian langsung dari inti kernel. | Utilitas sistem pendukung, program manajemen berkas, serta perkakas konfigurasi OS. |
| **Application Programs** | Seluruh program perangkat lunak yang tidak berasosiasi atau tidak termasuk dalam bagian dari sistem operasi. | Word processors, kompilator, peramban web (*web browsers*), sistem basis data, dan video games. |
| **Middleware** | Serangkaian kerangka kerja perangkat lunak (*software frameworks*) pada OS modern yang menyediakan layanan tambahan bagi pengembang aplikasi. | Layanan manajemen basis data, kerangka kerja multimedia, dan pustaka grafis (*graphics*). |

---

## 2. Organisasi dan Operasi Sistem Komputer

Pengoperasian sistem komputer modern sangat bergantung pada arsitektur fisik yang terorganisir secara terstruktur. Koordinasi eksekusi secara konkuren antara prosesor utama (CPU) dan berbagai pengendali perangkat (*device controllers*) yang bersaing memperebutkan siklus memori melalui jalur komunikasi bersama (*system bus*) menjadi kunci utama terlaksananya pemrosesan data secara cepat dan efisien.

### 2.1 Arsitektur Bus dan Pengendali Perangkat

Satu atau lebih CPU serta pengendali perangkat terhubung sejajar melalui sebuah **system bus** yang memberikan akses bersama menuju memori utama (*shared memory*):
* Setiap **Device Controller** bertanggung jawab atas jenis perangkat I/O tertentu (penggerak disk, pengontrol USB, adaptor grafis) dan dilengkapi dengan **Local Buffer** sendiri.
* Untuk mengelola setiap tipe pengendali perangkat ini, sistem operasi menyediakan **Device Driver** khusus sebagai antarmuka standar ke kernel.
* CPU memindahkan data antara memori utama dan *local buffer* pengendali perangkat, sementara transfer I/O fisik berlangsung langsung antara perangkat eksternal dan *local buffer*.

```text
+-------+       +-----------------+     +-----------------+     +------------------+
|  CPU  |       | Disk Controller |     | USB Controller  |     | Graphics Adapter |
+---+---+       +--------+--------+     +--------+--------+     +--------+---------+
    |                    |                       |                       |
    |                    |     Disks             | Mouse Keyboard Printer| Monitor
    |                    |       |               |   |       |       |   |    |
====+====================+=======+===============+===+=======+=======+===+====+==== (System Bus)
                         |
                 +-------+-------+
                 |    Memory     |
                 +---------------+
```

### 2.2 Mekanisme Interupsi (*Interrupt-Driven Architecture*)

Sistem operasi secara mendasar bersifat digerakkan oleh interupsi (*interrupt-driven*). Pengendali perangkat memberi tahu CPU bahwa suatu operasi I/O telah selesai dilakukan dengan cara memicu sinyal interupsi.

#### Alur Siklus I/O Berbasis Interupsi:
1. Device driver menginisiasi permintaan I/O pada device controller.
2. Device controller memulai operasi I/O fisik pada perangkat.
3. Ketika transfer data selesai, input telah siap, atau terjadi kesalahan (*error*), device controller menghasilkan sinyal interupsi ke CPU.
4. CPU menangkap interupsi tersebut, menunda eksekusi tugas saat ini, dan mengalihkan kontrol ke **Interrupt Handler / Interrupt Service Routine (ISR)**.
5. Interrupt handler memproses data I/O yang masuk dan menyelesaikan eksekusi penanganan (*returns from interrupt*).
6. CPU melanjutkan kembali pemrosesan tugas pengguna yang sempat terhenti (*resumes processing of interrupted task*).

#### Konsep Kunci Terkait Interupsi:
* **Interupsi Perangkat Keras vs. Trap / Exception:**
  * *Hardware Interrupt:* Dipicu oleh sinyal fisik dari pengendali perangkat (misal: tombol keyboard ditekan, transfer disk selesai).
  * *Trap / Exception:* Interupsi berbasis perangkat lunak (*software-generated interrupt*) yang disebabkan oleh timbulnya kesalahan (*error*, misalnya pembagian dengan nol, akses memori terlarang) atau permintaan khusus dari program pengguna (*user request* melalui **System Call**).
* **Interrupt Vector dan ISR:**
  Saat interupsi terjadi, sistem operasi menyimpan status CPU saat itu (nilai register dan program counter). Kontrol kemudian dialihkan ke ISR spesifik melalui **Interrupt Vector**, yaitu tabel memori yang menyimpan daftar alamat dari seluruh ISR yang tersedia.
* **Metode Penentuan Sumber Interupsi:**
  * *Polling:* CPU memeriksa status register setiap perangkat satu per satu secara berurutan.
  * *Vectored Interrupt:* Pengendali mengirimkan sinyal interupsi beserta nomor/alamat indeks unik yang langsung menunjuk ke entri ISR di interrupt vector.

### 2.3 Struktur Pemrosesan I/O: Sinkron vs. Asinkron

* **I/O Sinkron (*Synchronous I/O*):**
  Setelah operasi I/O dimulai, kontrol baru dikembalikan ke program pengguna hanya apabila pemrosesan I/O telah selesai sepenuhnya. CPU memasuki instruksi tunggu (*wait instruction / wait loop*). Karakteristik: **paling banyak satu permintaan I/O yang berjalan dalam satu waktu (*at most one I/O request is outstanding at a time*)**.
* **I/O Asinkron (*Asynchronous I/O*):**
  Setelah operasi I/O dimulai, kontrol langsung dikembalikan ke program pengguna tanpa harus menunggu I/O selesai. Terjadi tumpang tindih (*overlapping*) antara eksekusi instruksi CPU dan pemrosesan I/O.
* **Device-Status Table:**
  Tabel yang dipertahankan OS untuk mencatat setiap perangkat I/O (tipe perangkat, alamat bus, status sibuk/idle, antrean permintaan). Tabel ini diperbarui setiap kali terjadi interupsi I/O.

---

## 3. Struktur Penyimpanan dan Unit Data

Hirarki penyimpanan data dirancang untuk mengatasi kompromi mendasar (*trade-off*) antara **kecepatan akses, kapasitas, harga, dan sifat volatilitas**.

CPU hanya dapat mengeksekusi instruksi dan memanipulasi data secara langsung apabila data tersebut berada di dalam **memori utama (DRAM)** atau **register**. Penyimpanan sekunder tidak dapat dieksekusi langsung oleh CPU tanpa dipindahkan terlebih dahulu ke memori utama melalui bus sistem.

### 3.1 Klasifikasi Media Penyimpanan

* **Memori Utama (*Main Memory / DRAM*):**
  Satu-satunya media penyimpanan berkapasitas relatif besar yang dapat diakses langsung oleh CPU. Bersifat *random access* dan **volatile** (data hilang jika daya mati).
* **Penyimpanan Sekunder (*Secondary Storage*):**
  Ekstensi memori utama dengan kapasitas besar dan bersifat **non-volatile**:
  * *Hard Disk Drives (HDD):* Terdiri dari piringan kaku (*rigid platters*) magnetik. Secara logis dibagi menjadi lingkaran-lingkaran konsentris (*tracks*), dan tiap track dibagi menjadi *sectors*.
  * *Non-Volatile Memory (NVM / SSD):* Berbasis sirkuit semikonduktor elektronik, jauh lebih cepat dari HDD mekanik, tahan guncangan, dan mendominasi komputasi modern.

### 3.2 Satuan Unit Data dan Pengukuran Storage

* **Bit:** Unit penyimpanan digital terkecil (nilai 0 atau 1).
* **Byte:** 8 bit; unit terkecil yang dapat dialamati dan dimanipulasi langsung oleh sebagian besar instruksi CPU.
* **Word:** Unit data asli dari suatu arsitektur komputer (misal arsitektur 64-bit memiliki ukuran word 64-bit / 8-byte).

| Unit Storage | Ekuivalensi Biner Tepat | Konteks & Catatan Penggunaan |
|---|---|---|
| **Bit** | Unit dasar (0 atau 1) | Representasi data digital paling mendasar. |
| **Byte** | 8 bits | Alamat memori terkecil yang dapat diakses instruksi CPU. |
| **Word** | 1 atau lebih byte (misal 8 bytes / 64 bits) | Unit register & jalur data arsitektur CPU. |
| **Kilobyte (KB)** | $1{,}024\text{ bytes} = 2^{10}\text{ bytes}$ | Kapasitas cache kecil atau dokumen teks sederhana. |
| **Megabyte (MB)** | $1{,}024^2\text{ bytes} = 2^{20}\text{ bytes}$ | Sering dibulatkan pabrikan menjadi 1 juta bytes. |
| **Gigabyte (GB)** | $1{,}024^3\text{ bytes} = 2^{30}\text{ bytes}$ | Kapasitas RAM standar modern (cth: 8 GB, 16 GB). |
| **Terabyte (TB)** | $1{,}024^4\text{ bytes} = 2^{40}\text{ bytes}$ | Kapasitas umum SSD / HDD modern. |
| **Petabyte (PB)** | $1{,}024^5\text{ bytes} = 2^{50}\text{ bytes}$ | Pusat data (*data center*) & penyimpanan cloud skala besar. |

> **Catatan Pengecualian Jaringan:** Pengukuran transmisi jaringan (*networking*) selalu dinyatakan dalam **bit per detik (*bits per second* / bps, Mbps, Gbps)**, bukan Byte, karena antarmuka jaringan memindahkan data serial secara bertahap bit demi bit.

---

## 4. Operasi, Manajemen, dan Lingkungan Komputasi OS

### 4.1 Efisiensi Eksekusi CPU: Multiprogramming vs. Timesharing

* **Multiprogramming (*Batch System*):**
  Pengguna tunggal tidak dapat menjaga CPU dan I/O tetap sibuk setiap saat. Multiprogramming mengatur sejumlah pekerjaan (*jobs*) di memori utama. Melalui *job scheduling*, CPU mengeksekusi satu job. Ketika job tersebut menunggu I/O, OS langsung mengalihkan CPU ke job lain sehingga CPU tidak pernah menganggur (*idle*).
* **Timesharing (*Multitasking*):**
  Ekstensi logis dari multiprogramming. CPU beralih antar-proses dengan frekuensi yang sangat cepat (hitungan milidetik), menciptakan ilusi responsivitas sehingga pengguna dapat berinteraksi secara interaktif dan simultan dengan setiap program.

### 4.2 Manajemen Sistem Berkas (*File-System Management*)

Aktivitas utama OS dalam mengelola berkas:
1. Pembuatan (*creation*) dan penghapusan (*deletion*) berkas serta direktori.
2. Penyediaan fungsi primitif untuk memanipulasi berkas dan direktori (baca, tulis, ubah nama).
3. Pemetaan (*mapping*) berkas logis ke blok fisik media penyimpanan sekunder.
4. Pembackupan (*backup*) berkas ke media penyimpanan stabil (*non-volatile*).

### 4.3 Proteksi dan Keamanan (*Security & Protection*)

* **User ID / Security ID:** Pengenal unik (nama & nomor angka) yang dilekatkan pada setiap pengguna, serta diasosiasikan pada seluruh proses dan berkas yang dibuatnya untuk membatasi hak akses.
* **Group ID:** Mengelompokkan pengguna sehingga hak akses berkas/sumber daya dapat dikelola secara kolektif.
* **Privilege Escalation:** Mekanisme terkontrol di mana proses diizinkan sementara mengubah User ID untuk mendapatkan hak akses administratif tertentu.

### 4.4 Komputasi Awan (*Cloud Computing*)

#### Model Penyebaran (*Deployment Models*):
* **Public Cloud:** Infrastruktur tersedia melalui Internet untuk umum yang membayar layanan.
* **Private Cloud:** Infrastruktur dijalankan dan dikelola khusus untuk penggunaan internal satu organisasi.
* **Hybrid Cloud:** Kombinasi terintegrasi antara public cloud dan private cloud.

#### Model Layanan (*Service Models*):
* **Software as a Service (SaaS):** Aplikasi siap pakai yang diakses langsung melalui internet/browser (misal: Google Docs, Office 365).
* **Platform as a Service (PaaS):** Lingkungan/framework siap pakai untuk pengembangan dan deployment aplikasi (misal: AWS Elastic Beanstalk, Heroku, server database cloud).
* **Infrastructure as a Service (IaaS):** Penyediaan sumber daya komputasi mentah, CPU virtual, jaringan, dan storage (misal: AWS EC2, Google Compute Engine, Azure VMs).
