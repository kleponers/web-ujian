# Materi 2: Arsitektur dan Struktur Sistem Operasi

---

## 1. Pengantar dan Layanan Utama Sistem Operasi (*Operating System Services*)

Sistem operasi (SO) merupakan komponen inti dalam arsitektur komputer yang bertindak sebagai penyedia lingkungan eksekusi program sekaligus penyedia layanan dasar bagi aplikasi dan pengguna. Dengan mengabstraksi kompleksitas perangkat keras di bawahnya, sistem operasi menyajikan antarmuka terstruktur yang menjamin seluruh operasi komputasi berjalan secara andal, efisien, dan terisolasi dari potensi kegagalan hardware.

Fungsi dan layanan sistem operasi dapat dikategorikan secara dikotomis menjadi dua kelompok utama:
1. **Layanan Berorientasi Pengguna (*User-Oriented Services*):** Berfokus pada kemudahan dan fungsionalitas eksekusi tugas pengguna.
2. **Layanan Berorientasi Efisiensi Sistem (*System-Efficiency Oriented Services*):** Berfokus pada pengoptimalan pemanfaatan perangkat keras dan keamanan internal.

### 1.1 Layanan Berorientasi Pengguna (*User-Oriented*)

* **Antarmuka Pengguna (*User Interface / UI*):** Menyediakan media interaksi manusia–sistem (CLI, GUI, Touchscreen, hingga sistem Batch).
* **Eksekusi Program (*Program Execution*):** Memuat program (*executable*) ke dalam RAM, mengalokasikan siklus CPU, dan memfasilitasi eksekusi hingga selesai (normal) atau menangani terminasi akibat kesalahan (*abnormal*).
* **Operasi I/O (*I/O Operations*):** Mengelola interaksi proses dengan perangkat I/O fisik atau berkas tanpa mengizinkan akses mentah (*raw access*) langsung oleh aplikasi demi proteksi.
* **Manipulasi Sistem Berkas (*File-System Manipulation*):** Fungsi spesifik untuk membaca, menulis, membuat, menghapus, mencari, mendaftarkan informasi berkas/direktori, serta mengelola izin akses (*permission management*).
* **Komunikasi Antarproses (*Communications*):** Pertukaran data antarproses pada mesin yang sama maupun terdistribusi via jaringan. Dilakukan melalui dua paradigma:
  1. *Shared Memory:* Berbagi blok memori bersama secara langsung.
  2. *Message Passing:* Paket data dikelola dan dipindahkan langsung oleh kernel sistem operasi.
* **Deteksi Kesalahan (*Error Detection*):** Memantau kesalahan pada tingkat hardware CPU, memori fisik, I/O, hingga tingkat program pengguna (pembagian dengan nol, akses memori terlarang). Dilengkapi fasilitas *debugging* untuk menjaga stabilitas sistem.

### 1.2 Layanan Berorientasi Efisiensi Sistem (*System-Efficiency*)

* **Alokasi Sumber Daya (*Resource Allocation*):** Membagi siklus CPU, memori utama, ruang penyimpanan berkas, dan perangkat I/O secara proporsional dan adil saat banyak proses berjalan konkuren.
* **Pencatatan Sistem (*Logging / Accounting*):** Mencatat dan memantau statistik pemakaian sumber daya oleh pengguna atau tugas untuk keperluan audit dan analisis kinerja.
* **Proteksi dan Keamanan (*Protection & Security*):**
  * *Protection:* Mengontrol akses ke sumber daya sistem agar proses-proses yang konkuren tidak saling mengganggu.
  * *Security:* Otentikasi pengguna (*user authentication*) untuk membentengi sistem dan I/O dari akses tidak sah pihak luar.

| Kategori Layanan | Fungsi Utama | Dampak Terhadap Kinerja & Keamanan |
|---|---|---|
| **Berbasis Pengguna (*User-Oriented*)** | UI, eksekusi program, operasi I/O, manipulasi sistem berkas, komunikasi antarproses (*shared memory* / *message passing*), deteksi kesalahan (*error detection*). | Meningkatkan produktivitas pengguna; deteksi dini mencegah korupsi data dan menjaga kestabilan komputasi. |
| **Berbasis Efisiensi Sistem (*System Efficiency*)** | Alokasi sumber daya (*CPU scheduling*, memori, I/O), pencatatan penggunaan (*accounting*), serta mekanisme proteksi dan keamanan (*protection & security*). | Mencegah monopoli sumber daya oleh satu proses, memaksimalkan utilisasi perangkat keras, serta menjamin integritas data dari akses tak berizin. |

---

## 2. Antarmuka Pengguna dan Sistem Operasi (*User Interface*)

Antarmuka pengguna memetakan niat pengguna (*user intent*) menjadi instruksi yang dapat dipahami kernel.

### 2.1 Tiga Paradigma Antarmuka

1. **Antarmuka Baris Perintah (*Command Line Interface / CLI*):**
   * Mengizinkan penuangan perintah teks secara langsung (*command interpreter / shell*).
   * Implementasi: Dapat berada di dalam kernel atau sebagai program sistem independen (*shell* seperti bash, zsh, sh).
   * **Implikasi Arsitektural:** Jika perintah diimplementasikan sebagai berkas biner/program eksekutabel independen di disk (bukan *built-in* di shell), penambahan perintah baru **tidak memerlukan modifikasi pada kode shell itu sendiri**.
2. **Antarmuka Grafis (*Graphical User Interface / GUI*):**
   * Mengadopsi metafora desktop (*desktop metaphor*) visual (pertama kali dikembangkan di Xerox PARC). Berkas dan program diwakili ikon dan folder.
   * Interaksi via mouse, keyboard, monitor.
   * Variasi: Windows (GUI terintegrasi default + shell), macOS (GUI Aqua di atas kernel UNIX), Linux/Unix (standar CLI dengan desktop environment modular: GNOME, KDE, XFCE).
3. **Antarmuka Layar Sentuh (*Touchscreen Interface*):**
   * Dirancang khusus untuk perangkat bergerak (*mobile*).
   * Navigasi berbasis gestur jari (*gestures*), papan ketik virtual (*virtual keyboard*), dan pengenalan suara (*voice commands*).

### 2.2 Perbandingan Karakteristik Antarmuka

| Tipe UI | Kelebihan Utama | Batasan / Kekurangan |
|---|---|---|
| **CLI** | Sangat hemat memori (RAM), eksekusi sangat cepat, mudah diotomatisasi melalui *shell scripting*. | Kurva pembelajaran tinggi; wajib menghafal sintaks dan nama perintah secara presisi. |
| **GUI** | Sangat intuitif dan *user-friendly*; ramah bagi pengguna awam melalui metafora visual. | Mengonsumsi CPU, GPU, dan RAM yang signifikan untuk *rendering* grafis real-time. |
| **Touchscreen** | Portabilitas sangat tinggi; interaksi alami tanpa periferal fisik tambahan. | Presisi piksel lebih rendah dibanding kursor mouse; ketiadaan *tactile feedback* fisik saat mengetik. |

---

## 3. Mekanisme Panggilan Sistem (*System Calls & API*)

Panggilan sistem (*system call*) adalah antarmuka pemrograman fundamental yang menghubungkan program aplikasi di tingkat pengguna (**User Mode**) dengan layanan berhak akses khusus di inti sistem operasi (**Kernel Mode**).

```text
Program Pengguna                     System Call Interface                     Kernel Space
+------------------+                 +-----------------------+                 +-----------------------+
|  panggilan API   |  ------------>  | Mengambil nomor call  |  ------------>  | Tabel Panggilan Sistem|
|  misal: read()   |                 | dan eksekusi 'TRAP'   |                 | [No. Call] -> Fungsi  |
+------------------+                 +-----------------------+                 +-----------------------+
```

### 3.1 Peran API (*Application Programming Interface*)

Pengembang aplikasi jarang memanggil *system call* secara langsung, melainkan menggunakan API tingkat tinggi untuk menjamin portabilitas kode:
1. **Win32 API:** Untuk lingkungan Microsoft Windows.
2. **POSIX API:** Untuk sistem berbasis POSIX (hampir seluruh varian UNIX, Linux, dan macOS).
3. **Java API:** Untuk eksekusi lintas platform di atas Java Virtual Machine (JVM).

### 3.2 System Call Interface & Tabel Panggilan Sistem

Setiap *system call* memiliki nomor pengenal numerik unik. **System Call Interface** mengelola tabel pemetaan (*system-call interface table*) di memori kernel. Saat program memanggil API, System Call Interface mencegat panggilan tersebut, mengeksekusi instruksi software interrupt (**TRAP**), mengalihkan CPU ke Kernel Mode, lalu mengeksekusi fungsi kernel yang sesuai dengan nomor indeks tabel.

### 3.3 Studi Kasus: Urutan System Call pada Operasi Salin Berkas (*File Copy*)

Operasi sederhana menyalin berkas (`cp source.txt dest.txt`) melibatkan serangkaian *system call* berurutan:
1. Mendapatkan nama berkas masukan (*prompt* & baca masukan string pengguna).
2. Mendapatkan nama berkas keluaran (*prompt* & baca masukan string tujuan).
3. Membuka berkas sumber (*open system call*); jika berkas tidak ada $\to$ *abort*.
4. Membuat berkas tujuan (*create/open system call*); jika sudah ada/terkunci $\to$ *abort*.
5. **Looping Salin Data:**
   * Panggil *read system call* dari berkas sumber ke buffer memori.
   * Panggil *write system call* dari buffer memori ke berkas tujuan.
   * Ulangi hingga pembacaan mengembalikan EOF (*End of File*).
6. Menutup berkas sumber dan berkas tujuan (*close system call*).
7. Menampilkan pesan status selesai ke layar (*write system call* ke stdout).
8. Mengakhiri proses secara normal (*terminate / exit system call*).

### 3.4 Analisis API Standar: `read()` pada UNIX/Linux

```c
#include <unistd.h>

ssize_t read(int fd, void *buf, size_t count);
```
* **`<unistd.h>`:** Berkas header standar POSIX.
* **`int fd`:** *File descriptor* (indeks integer penunjuk berkas terbuka).
* **`void *buf`:** Pointer ke buffer memori penampung data hasil pembacaan.
* **`size_t count`:** Jumlah maksimum byte yang ingin dibaca.
* **Nilai Kembalian (*Return Value*):**
  * `> 0`: Jumlah byte aktual yang berhasil dibaca.
  * `0`: Menandakan akhir berkas (*End of File / EOF*).
  * `-1`: Terjadi kegagalan / kesalahan (*error*).

### 3.5 Metode Penyampaian Parameter (*Parameter Passing*)

| Metode | Mekanisme Kerja | Kelebihan | Keterbatasan |
|---|---|---|---|
| **Registers** | Parameter dilewatkan langsung melalui register CPU. | Paling cepat; tanpa akses siklus memori RAM. | Jumlah dan ukuran parameter dibatasi oleh jumlah register CPU. |
| **Block / Table di RAM** | Parameter disimpan dalam blok/tabel di RAM; alamat pointer blok tersebut dikirim melalui register CPU. | Mampu menampung parameter dalam jumlah dan ukuran tak terbatas. | Memerlukan siklus akses RAM tambahan. Digunakan oleh Linux dan Solaris. |
| **Stack** | Parameter di-*push* ke stack oleh program pengguna, lalu di-*pop* oleh kernel. | Fleksibel tanpa mengikat register fisik CPU. | Memerlukan pengelolaan pointer stack yang teliti untuk mencegah *stack overflow*. |

---

## 4. Pemuatan Program, Linker, dan Loader

```text
[ Kode Sumber (.c) ] 
       │
       ▼ (Kompilasi)
[ Berkas Objek (.o / .obj) ] ── (Relocatable addresses)
       │
       ▼ (Linker)
[ Berkas Eksekusi (.exe / ELF) ] ── (Penyambungan pustaka statis / dinamis)
       │
       ▼ (Loader)
[ Memori Utama / RAM ] ── (Relokasi ke alamat fisik absolut runtime)
```

1. **Kompilasi:** Compiler menerjemahkan kode sumber menjadi berkas objek (*object file*) dengan alamat memori yang masih bersifat relatif (*relocatable addresses*).
2. **Penyambungan (*Linker*):**
   * *Static Linking:* Linker menggabungkan modul objek dengan seluruh kode pustaka menjadi satu berkas biner eksekutabel tunggal. Ukuran berkas besar dan terjadi duplikasi kode di RAM.
   * *Dynamic Linking (DLLs / Shared Libraries - `.dll` atau `.so`):* Kode pustaka tidak disertakan di dalam berkas eksekutabel disk, melainkan dimuat ke RAM hanya saat dibutuhkan (*loaded as needed*). **Satu salinan pustaka di RAM dapat dipakai bersama oleh banyak proses sekaligus**, sangat menghemat RAM dan disk.
3. **Format Standar Eksekutabel:** Berkas disusun dalam format baku (seperti **ELF** pada Linux atau **PE** pada Windows) yang memuat metadata segmen kode, data, dependensi pustaka, dan *entry point*.
4. **Pemuatan (*Loader*) & Relokasi (*Relocation*):**
   * Loader mengalokasikan ruang memori di RAM dan menyalin segmen program dari disk ke memori.
   * **Relokasi:** Loader menyesuaikan penunjukan alamat memori relatif program menjadi **alamat memori fisik absolut** yang dialokasikan oleh sistem operasi pada saat runtime.

---

## 5. Strategi Desain dan Struktur Sistem Operasi

Merancang kernel sistem operasi melibatkan pemilihan arsitektur pengorganisasian kode di memori:

### 5.1 Analisis Pendekatan Berlapis (*Layered Approach*)
Membagi OS menjadi Lapisan 0 (Hardware) hingga Lapisan N (User Interface). Tiap lapisan $N$ hanya boleh memanggil lapisan tepat di bawahnya ($N-1$).
* **Kelemahan fatal:** Menimbulkan *layer-crossing overhead* (penurunan performa drastis akibat trapping bertingkat) dan sulitnya pembagian fungsi tanpa menimbulkan ketergantungan melingkar (*circular dependency*).

### 5.2 Perbandingan 5 Struktur Kernel Sistem Operasi

| Strategi Struktur | Karakteristik Utama | Kelebihan / Kekurangan | Contoh OS |
|---|---|---|---|
| **Monolithic** | Seluruh layanan OS (scheduler, memori, driver, berkas) berada dalam satu ruang alamat kernel (*kernel address space*) tunggal. | **Kelebihan:** Kinerja sangat tinggi (pemanggilan fungsi langsung).<br>**Kekurangan:** Rentan fatal; kesalahan pada satu driver dapat menyebabkan *system crash* (kernel panic / BSOD). | UNIX awal, MS-DOS, inti Linux. |
| **Layered** | Didefinisikan secara hierarkis bertingkat; Lapisan $N$ hanya memanggil Lapisan $N-1$. | **Kelebihan:** Modularitas dan isolasi debugging rapi.<br>**Kekurangan:** Overhead kinerja tinggi; sulit menentukan batas hierarki lapisan. | THE System (konseptual). |
| **Microkernel** | Memindahkan sebanyak mungkin fungsi dari kernel ke ruang pengguna (*user space*). Kernel hanya menangani IPC dasar, penjadwalan, dan manajemen memori minimal. | **Kelebihan:** Keamanan dan keandalan sangat tinggi; mudah diekspansi.<br>**Kekurangan:** Kinerja turun akibat tingginya overhead komunikasi pesan (*message passing IPC*) antar-ruang alamat. | Mach, QNX. |
| **Modular (LKM)** | Kernel menyediakan inti fundamental dan memuat modul fungsional tambahan secara dinamis saat runtime (*Loadable Kernel Modules*). | **Kelebihan:** Sangat fleksibel dan efisien; penambahan driver tidak memerlukan kompilasi ulang seluruh kernel.<br>**Kekurangan:** Memerlukan antarmuka internal yang ketat. | Solaris, modul dinamis kernel Linux. |
| **Hybrid** | Menggabungkan elemen Monolithic, Microkernel, dan Modular untuk keseimbangan kinerja, stabilitas, dan keterpakaian. | **Kelebihan:** Menggabungkan kecepatan monolithic, keamanan microkernel, dan modularitas LKM.<br>**Kekurangan:** Kompleksitas arsitektur kode kernel sangat tinggi. | Modern Linux, Windows, macOS. |

### 5.3 Implementasi Kernel Hibrida Modern
* **Linux & Solaris:** Berbasiskan arsitektur Monolithic untuk performa maksimal, dipadukan dengan pendekatan Modular (LKM) untuk driver dan sistem berkas dinamis.
* **Microsoft Windows:** Inti kernel mayoritas Monolithic untuk kecepatan I/O dan subsistem grafis, namun mengadopsi konsep Microkernel dengan menjalankan subsistem kepribadian (*subsystem personalities* seperti Win32 dan POSIX) di ruang pengguna (*user mode*).
* **Apple macOS:** Arsitektur berlapis dan hibrida (XNU kernel): menggabungkan **Mach microkernel** (utas dan IPC) serta **BSD UNIX** (POSIX API, jaringan, VFS), dipadukan dengan I/O Kit dan ekstensi kernel dinamis.

---

## 6. Konstruksi dan Inisialisasi Sistem (*Booting*)

Inisialisasi sistem (*booting*) adalah prosedur membawa komputer dari kondisi mati (*power-off*) menuju kondisi operasional di mana kernel memegang kendali penuh atas perangkat keras.

### Tahapan Sekuensial Proses Booting:
1. **Pemberian Daya (*Power-On*) & Eksekusi Firmware Awal:**
   CPU mengeksekusi instruksi awal dari alamat memori tetap (*reset vector*) di dalam ROM/EEPROM. Firmware (BIOS tradisional) menjalankan **POST (*Power-On Self-Test*)** untuk memeriksa RAM, keyboard, dan periferal dasar.
2. **Mekanisme Pemuatan Dua Tahap (*Two-Step Booting*):**
   Karena kapasitas ROM terbatas, firmware membaca **Boot Block** yang berada pada lokasi fisik tetap di sektor pertama disk (Master Boot Record / MBR). Kode kecil pada boot block memuat program *bootstrap loader* yang lebih kompleks ke dalam RAM.
3. **Firmware Modern: UEFI (*Unified Extensible Firmware Interface*):**
   Menggantikan BIOS tradisional. Disimpan di *flash memory*, mendukung kapasitas disk modern (>2 TB via GPT), mampu menginisialisasi driver hardware secara mandiri, dan menyediakan fitur keamanan **Secure Boot** untuk mencegah eksekusi bootloader berbahaya/rootkit.
4. **Eksekusi Bootloader Lanjutan (GRUB):**
   Firmware mengalihkan kontrol ke bootloader fleksibel seperti **GRUB (*Grand Unified Bootloader*)**, yang menampilkan menu interaktif pemilihan OS/kernel serta memungkinkan pengiriman parameter konfigurasi ke kernel.
5. **Pemuatan Kernel & Pembuatan Proses Pertama:**
   Bootloader menyalin citra biner kernel dari disk ke RAM dan mengalihkan *instruction pointer* CPU ke titik masuk (*entry point*) kernel. Kernel menginisialisasi subsistem memori, driver, sistem berkas, dan memicu proses pengguna pertama (`init` atau `systemd` dengan PID 1). Antarmuka pengguna (CLI/GUI) siap menerima perintah.
