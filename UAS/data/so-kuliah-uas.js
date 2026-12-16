window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.so_kuliah = {
  "packages": [
    {
      "id": "so-kuliah-p1",
      "title": "Paket 1: Memori Utama, Virtual Memory & Mass-Storage",
      "subtitle": "Bab 9, 10, 11 (Silberschatz 10e) • 17 PG + 5 B/S + 3 Isian • 40 Menit",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Sebuah proses memiliki `base register = 300040` dan `limit register = 120900`. Rentang alamat fisik legal yang boleh diakses proses tersebut di user mode adalah ...",
          "options": [
            "300040 sampai 420939 (inklusif)",
            "300040 sampai 420940 (inklusif)",
            "120900 sampai 300040 (inklusif)",
            "0 sampai 120900 (inklusif)"
          ],
          "answer": 0,
          "explain": "Proteksi memori menggunakan aturan `base <= alamat < base + limit`. Karena `300040 + 120900 = 420940` dan batas atas bersifat eksklusif (`<`), alamat fisik legal tertinggi adalah `420939`.",
          "optionExplain": [
            "Benar: rentang legal memenuhi `300040 <= alamat < 420940`, yaitu `300040` hingga `420939` inklusif (total tepat 120.900 byte).",
            "Salah: alamat `420940` sudah sama dengan `base + limit`, sehingga melanggar syarat `< base + limit` dan memicu trap addressing error.",
            "Salah: `limit register` menyatakan ukuran/rentang ruang alamat, bukan alamat awal memori.",
            "Salah: rentang `0` sampai `limit - 1` adalah alamat logis, bukan alamat fisik setelah ditambah `base register`."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Manakah skema *address binding* yang memungkinkan proses dipindahkan dari satu segmen memori fisik ke segmen lain saat sedang dieksekusi, serta wajib didukung oleh perangkat keras MMU?",
          "options": [
            "Compile-time binding",
            "Load-time binding",
            "Execution-time (run-time) binding",
            "Static linking binding"
          ],
          "answer": 2,
          "explain": "Pada *execution-time binding*, pemetaan alamat logis ke alamat fisik ditunda hingga instruksi dijalankan. Karena alamat bisa berubah saat runtime, wajib ada perangkat keras MMU (Memory-Management Unit) untuk melakukan translasi secara dinamis.",
          "optionExplain": [
            "Salah: compile-time binding menghasilkan *absolute code* yang lokasinya tetap; jika alamat berubah, program harus dikompilasi ulang.",
            "Salah: load-time binding menghasilkan *relocatable code* yang alamat fisiknya ditetapkan saat program dimuat, tetapi tidak bisa dipindah saat sedang berjalan.",
            "Benar: execution-time binding menunda pemetaan alamat hingga saat eksekusi memakai MMU, sehingga proses dapat direlokasi secara dinamis.",
            "Salah: static linking menggabungkan library ke dalam berkas executable sebelum dijalankan, bukan skema relokasi alamat saat runtime."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Perbedaan mendasar antara *Dynamic Loading* dan *Dynamic Linking (Shared Libraries)* terkait peran sistem operasi adalah ...",
          "options": [
            "Dynamic Loading membutuhkan dukungan khusus OS, sedangkan Dynamic Linking sepenuhnya dikerjakan programmer",
            "Dynamic Linking membutuhkan dukungan OS agar banyak proses dapat berbagi satu salinan kode library di memori secara aman, sedangkan Dynamic Loading tidak memerlukan dukungan khusus OS",
            "Keduanya tidak membutuhkan dukungan OS karena cukup ditangani oleh compiler saat kompilasi",
            "Dynamic Loading hanya bisa berjalan di sistem operasi mobile, sedangkan Dynamic Linking hanya di desktop"
          ],
          "answer": 1,
          "explain": "Dynamic Loading memuat rutin dari disk saat dipanggil dan dapat dirancang melalui pustaka program tanpa bantuan khusus OS. Sebaliknya, Dynamic Linking memungkinkan banyak proses berbagi satu salinan library (misalnya `libc`) di RAM, dan hanya OS yang berwenang mengizinkan proses mengakses ruang memori bersama yang terproteksi.",
          "optionExplain": [
            "Salah: terbalik; Dynamic Loading tidak butuh dukungan khusus OS, sedangkan Dynamic Linking membutuhkannya.",
            "Benar: Dynamic Linking memerlukan otoritas OS untuk berbagi halaman kode library antarproses yang ruang memorinya saling terproteksi.",
            "Salah: compiler tidak dapat menembus proteksi ruang alamat antarproses saat runtime tanpa bantuan OS.",
            "Salah: kedua mekanisme ini umum digunakan pada sistem operasi desktop, server, maupun mobile."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pernyataan yang paling tepat mengenai mekanisme **Paging** dibandingkan **Contiguous Memory Allocation** adalah ...",
          "options": [
            "Paging menghilangkan internal fragmentation, tetapi tetap menyisakan external fragmentation",
            "Paging tidak dapat digunakan bersama proteksi memori read-only atau execute-only",
            "Paging mewajibkan compaction berkala agar frame kosong selalu bersebelahan secara fisik",
            "Paging menghilangkan external fragmentation sepenuhnya, tetapi masih menyisakan internal fragmentation rata-rata setengah page per proses"
          ],
          "answer": 3,
          "explain": "Karena ruang alamat fisik proses pada paging boleh tersebar (non-kontigu) di frame mana saja, *external fragmentation* hilang sepenuhnya. Namun, karena memori dialokasikan dalam kelipatan ukuran page tetap, page terakhir proses rata-rata menyisakan `1/2 page` yang tidak terpakai (*internal fragmentation*).",
          "optionExplain": [
            "Salah: kebalikannya; paging menghilangkan *external fragmentation*, bukan *internal fragmentation*.",
            "Salah: paging mendukung proteksi sangat baik melalui *protection bits* (read-only, read-write, execute-only) di tiap entri page table.",
            "Salah: compaction hanya dibutuhkan pada contiguous allocation untuk menyatukan lubang kosong yang terpisah, bukan pada paging.",
            "Benar: setiap frame kosong dapat langsung dipakai (nol external fragmentation), sementara sisa ruang di page terakhir rata-rata setengah page (internal fragmentation)."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Apa fungsi utama **ASID (Address-Space Identifier)** yang disimpan pada setiap entri TLB (Translation Look-Aside Buffer)?",
          "options": [
            "Mengidentifikasi proses pemilik entri TLB sehingga TLB dapat menyimpan terjemahan beberapa proses sekaligus tanpa harus di-flush tiap context switch",
            "Menyimpan ukuran halaman fisik agar MMU bisa mengubah ukuran frame secara dinamis",
            "Menggantikan fungsi Page Table di RAM agar seluruh pemetaan cukup disimpan di dalam CPU",
            "Mencatat apakah suatu halaman telah dimodifikasi (dirty) sebelum ditulis kembali ke disk"
          ],
          "answer": 0,
          "explain": "ASID menandai identitas ruang alamat proses pada tiap entri TLB. Saat translasi berlangsung, MMU mencocokkan nomor page sekaligus ASID proses aktif; jika TLB mendukung ASID, OS tidak perlu mengosongkan (*flush*) seluruh TLB setiap kali terjadi *context switch*.",
          "optionExplain": [
            "Benar: ASID memberi isolasi antarproses di dalam TLB sehingga entri milik beberapa proses dapat koeksistensi tanpa perlu flush tiap pergantian proses.",
            "Salah: ukuran page/frame diatur oleh arsitektur MMU dan page table, bukan fungsi ASID.",
            "Salah: TLB ukurannya kecil (32 hingga 1.024 entri) dan hanya bertindak sebagai cache, bukan pengganti seluruh page table.",
            "Salah: pencatatan modifikasi halaman dilakukan oleh *modify bit (dirty bit)* pada page table, bukan ASID."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Kelemahan utama **Inverted Page Table (IPT)** yang hanya menyediakan satu entri untuk setiap frame memori fisik adalah ...",
          "options": [
            "Membutuhkan ruang RAM jauh lebih besar daripada page table linear per proses pada sistem 64-bit",
            "Menyebabkan external fragmentation pada frame memori fisik",
            "Sulit mengimplementasikan shared memory karena satu frame fisik hanya dipetakan ke satu pasangan `<pid, page>` dalam satu waktu",
            "Tidak dapat digunakan bersama TLB untuk mempercepat translasi alamat"
          ],
          "answer": 2,
          "explain": "Inverted Page Table menghemat RAM secara drastis karena jumlah entrinya proporsional terhadap jumlah frame fisik, bukan ukuran ruang virtual tiap proses. Namun, karena setiap frame fisik hanya memiliki tepat satu entri `<pid, virtual-page>`, dua alamat virtual dari proses berbeda tidak mudah dipetakan ke frame fisik yang sama (*shared memory*).",
          "optionExplain": [
            "Salah: justru keunggulan utama IPT adalah menghemat RAM secara drastis dibanding page table konvensional per proses.",
            "Salah: IPT tetap berbasis paging sehingga bebas dari external fragmentation.",
            "Benar: pemetaan 1-ke-1 antara frame fisik dan satu entri `<pid, page>` membuat implementasi shared memory menjadi sulit.",
            "Salah: IPT justru sangat mengandalkan TLB dan hash table untuk mempercepat pencarian alamat."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada sistem **Demand Paging**, ketika CPU mengakses halaman yang bit *valid-invalid*-nya bernilai `i` (*invalid*), langkah pertama yang dilakukan OS setelah menerima trap *page fault* adalah ...",
          "options": [
            "Langsung menghentikan (terminate) proses karena akses tersebut pasti ilegal",
            "Menghapus entri halaman tersebut dari TLB lalu me-restart komputer",
            "Langsung menulis seluruh halaman proses ke swap space untuk mengosongkan RAM",
            "Memeriksa tabel internal proses (di PCB) untuk memastikan apakah referensi halaman tersebut ilegal atau legal namun masih berada di backing store"
          ],
          "answer": 3,
          "explain": "Pada demand paging, bit `i` memiliki dua arti: referensi alamat ilegal atau alamat legal yang halamannya belum dimuat ke RAM (masih di disk). Oleh karena itu, OS harus memeriksa tabel internal di PCB terlebih dahulu sebelum memutuskan apakah proses dihentikan atau dilakukan *page-in*.",
          "optionExplain": [
            "Salah: menghentikan proses langsung hanya berlaku pada paging non-demand (Bab 9); di demand paging, halaman dengan bit `i` bisa saja legal dan sedang di disk.",
            "Salah: halaman dengan bit `i` tidak ada di TLB, dan page fault adalah kejadian normal yang ditangani tanpa me-restart sistem.",
            "Salah: OS hanya mencari satu free frame (atau memilih satu victim frame jika RAM penuh), bukan men-swap seluruh proses.",
            "Benar: OS mengecek tabel internal di PCB untuk membedakan akses ilegal (terminate) dengan akses legal ke halaman di backing store (lakukan page-in)."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Bagaimana mekanisme **Copy-on-Write (COW)** mempercepat pembuatan proses baru melalui system call `fork()`?",
          "options": [
            "Menyalin seluruh halaman memori parent ke ruang memori child secara langsung sebelum child berjalan",
            "Membiarkan parent dan child berbagi halaman fisik yang sama terlebih dahulu, lalu baru membuat salinan halaman jika salah satu proses melakukan operasi tulis (write)",
            "Menangguhkan proses child sampai parent selesai dieksekusi seluruhnya",
            "Menghapus seluruh halaman kode read-only milik parent agar child memakai disk secara langsung"
          ],
          "answer": 1,
          "explain": "Dengan Copy-on-Write, `fork()` tidak langsung menyalin seluruh memori parent. Parent dan child berbagi halaman fisik yang ditandai COW; salinan fisik baru dibuat hanya ketika salah satu proses mencoba memodifikasi halaman tersebut. Ini sangat efisien karena child sering langsung memanggil `exec()`.",
          "optionExplain": [
            "Salah: menyalin seluruh memori di awal adalah cara `fork()` tradisional tanpa COW yang lambat dan boros memori.",
            "Benar: berbagi halaman secara read-only/COW hingga terjadi operasi tulis menghemat waktu pembuatan proses dan kapasitas RAM.",
            "Salah: penangguhan (bahkan pada parent, bukan child) terjadi pada `vfork()`, bukan mekanisme Copy-on-Write.",
            "Salah: halaman kode yang bersifat read-only selalu dapat dibagi bersama tanpa perlu dihapus atau disalin."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Untuk *reference string* standar Silberschatz `7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1` dengan **3 frame**, urutan jumlah *page fault* dari yang paling sedikit hingga paling banyak untuk algoritma **OPT, LRU, dan FIFO** adalah ...",
          "options": [
            "OPT (9) < LRU (12) < FIFO (15)",
            "FIFO (9) < LRU (12) < OPT (15)",
            "LRU (9) < OPT (12) < FIFO (15)",
            "OPT (12) < FIFO (15) < LRU (18)"
          ],
          "answer": 0,
          "explain": "Pada reference string klasik 20 referensi dengan 3 frame tersebut, algoritma Optimal (OPT) menghasilkan batas minimum teoretis yaitu **9 page faults**, LRU menghasilkan **12 page faults**, dan FIFO menghasilkan **15 page faults**.",
          "optionExplain": [
            "Benar: OPT = 9 fault (terbaik teoretis), LRU = 12 fault (aproksimasi baik terhadap OPT), dan FIFO = 15 fault.",
            "Salah: angkanya terbalik; FIFO justru yang terburuk (15 fault) dan OPT yang terbaik (9 fault).",
            "Salah: tidak ada algoritma yang dapat mengalahkan jumlah page fault algoritma Optimal (OPT).",
            "Salah: angka page fault untuk OPT adalah 9, LRU 12, dan FIFO 15."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada **Enhanced Second-Chance Algorithm** yang menggunakan pasangan bit `(reference bit, modify bit)`, kelas halaman manakah yang menjadi prioritas **pertama (terbaik)** untuk dipilih sebagai *victim frame*?",
          "options": [
            "`(1, 1)` — baru digunakan dan sudah dimodifikasi",
            "`(1, 0)` — baru digunakan dan belum dimodifikasi",
            "`(0, 1)` — tidak baru digunakan dan sudah dimodifikasi",
            "`(0, 0)` — tidak baru digunakan dan belum dimodifikasi (clean)"
          ],
          "answer": 3,
          "explain": "Enhanced Second-Chance meminimalkan biaya I/O dengan memprioritaskan halaman yang tidak baru dipakai (`ref = 0`) dan bersih (`mod = 0`). Halaman `(0, 0)` bisa langsung ditimpa tanpa perlu ditulis balik ke disk (*write-out*). Urutan prioritas korban: `(0,0) -> (0,1) -> (1,0) -> (1,1)`.",
          "optionExplain": [
            "Salah: `(1, 1)` adalah kelas terburuk untuk diganti karena kemungkinan besar segera dipakai lagi dan wajib ditulis ke disk dulu.",
            "Salah: `(1, 0)` masih berstatus baru dipakai (`ref = 1`), sehingga kemungkinan besar segera diakses kembali.",
            "Salah: `(0, 1)` merupakan prioritas kedua karena masih memerlukan operasi I/O write-out ke disk sebelum dapat ditimpa.",
            "Benar: `(0, 0)` tidak baru dipakai dan clean, sehingga dapat diganti langsung tanpa overhead write-out ke disk."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Dalam **Working-Set Model** untuk mencegah *thrashing*, jika `D = sum(WSS_i)` menyatakan total kebutuhan frame seluruh proses aktif dan `m` adalah jumlah frame fisik yang tersedia, apa yang terjadi apabila `D > m`?",
          "options": [
            "CPU utilization mencapai 100 persen karena seluruh proses berada di RAM",
            "OS otomatis menaikkan degree of multiprogramming dengan memasukkan proses baru ke memori",
            "Thrashing akan terjadi sehingga OS harus men-suspend (swap out) satu atau lebih proses agar total kebutuhan frame kembali kurang dari atau sama dengan m",
            "Algoritma FIFO otomatis berubah menjadi algoritma Optimal (OPT)"
          ],
          "answer": 2,
          "explain": "Kondisi `D > m` berarti total working set semua proses aktif melebihi kapasitas frame fisik RAM. Akibatnya proses saling merebut frame dan sibuk melakukan paging (*thrashing*). Solusinya adalah men-suspend atau men-swap out sebagian proses untuk membebaskan frame bagi proses yang tersisa.",
          "optionExplain": [
            "Salah: saat `D > m`, CPU utilization justru anjlok drastis karena proses terus mengantre di perangkat paging.",
            "Salah: menaikkan degree of multiprogramming saat `D > m` justru memperparah thrashing.",
            "Benar: ketika total permintaan frame melampaui `m`, thrashing terjadi dan OS mencegahnya dengan men-suspend proses sampai `D <= m`.",
            "Salah: kondisi `D > m` adalah masalah kekurangan alokasi frame, bukan perubahan algoritma page replacement."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Mengapa **Slab Allocator** untuk alokasi memori kernel lebih unggul daripada **Buddy System** dalam hal fragmentasi dan kecepatan alokasi objek kernel berukuran kecil?",
          "options": [
            "Slab Allocator membulatkan setiap permintaan memori ke pangkat dua terdekat sehingga coalescing lebih cepat",
            "Slab Allocator membuat cache khusus berisi objek kernel siap pakai sesuai ukuran persis tiap tipe struktur data sehingga bebas fragmentasi dan alokasi sangat cepat",
            "Slab Allocator menyimpan seluruh objek kernel di swap space disk agar RAM user lebih lega",
            "Slab Allocator tidak memerlukan halaman fisik yang kontigu sama sekali"
          ],
          "answer": 1,
          "explain": "Slab Allocator menyediakan satu cache khusus untuk setiap tipe struktur data kernel (seperti `task_struct`, *semaphore*, *file object*) yang sudah di-preallocate tepat sesuai ukurannya. Hasilnya tidak ada memori terbuang (bebas fragmentasi) dan permintaan alokasi terpenuhi sangat cepat.",
          "optionExplain": [
            "Salah: pembulatan ke pangkat dua dan coalescing cepat adalah ciri khas Buddy System, yang justru menimbulkan internal fragmentation tinggi.",
            "Benar: objek kernel sudah di-preallocate sesuai ukuran eksak di dalam slab cache sehingga menghilangkan fragmentasi dan mempercepat alokasi.",
            "Salah: memori kernel pada umumnya tidak di-page out ke swap space disk.",
            "Salah: setiap slab sendiri terdiri dari satu atau lebih halaman fisik yang kontigu."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Pada Hard Disk Drive (HDD), **Positioning Time** (waktu akses acak untuk mencapai sektor target sebelum transfer data dimulai) merupakan penjumlahan dari ...",
          "options": [
            "Seek time + Rotational latency",
            "Seek time + Transfer time",
            "Rotational latency + Transfer time",
            "Garbage collection time + Wear leveling time"
          ],
          "answer": 0,
          "explain": "Untuk memposisikan read-write head tepat di atas sektor yang dituju, HDD memerlukan dua tahapan mekanis: **Seek Time** (menggerakkan disk arm ke silinder tujuan) ditambah **Rotational Latency** (menunggu platter berputar hingga sektor target berada di bawah head).",
          "optionExplain": [
            "Benar: Positioning Time = Seek Time + Rotational Latency.",
            "Salah: transfer time adalah waktu pengiriman byte data setelah head berada di posisi sektor target, bukan bagian positioning time.",
            "Salah: rumus ini melupakan Seek Time yang justru sering mendominasi waktu akses HDD.",
            "Salah: garbage collection dan wear leveling adalah mekanisme internal pada SSD/NAND Flash, bukan HDD."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Pada perangkat **SSD berbasis NAND Flash**, operasi baca/tulis dilakukan per *page* tetapi penghapusan (*erase*) wajib dilakukan per *block*. Mekanisme yang memungkinkan file system memberi tahu controller SSD blok mana yang datanya sudah dihapus sehingga Garbage Collection lebih efisien adalah ...",
          "options": [
            "Sector Slipping",
            "Constant Angular Velocity (CAV)",
            "TRIM (atau Unallocate pada NVMe)",
            "Elevator Scheduling (SCAN)"
          ],
          "answer": 2,
          "explain": "Perintah **TRIM** (ATA) atau **Unallocate** (NVMe) memberi tahu FTL/controller SSD ketika file dihapus oleh OS. Dengan begitu, controller dapat langsung menandai page lama sebagai *invalid* dan melakukan *garbage collection* lebih awal tanpa memindahkan data sampah, sehingga mengurangi *write amplification* dan memperpanjang umur SSD.",
          "optionExplain": [
            "Salah: Sector Slipping adalah teknik pemulihan bad sector pada HDD dengan menggeser pemetaan sektor.",
            "Salah: CAV adalah mode kecepatan putar konstan pada piringan mekanis HDD.",
            "Benar: TRIM menginformasikan blok tidak terpakai dari file system ke controller SSD agar erase/GC lebih efisien.",
            "Salah: SCAN adalah algoritma penjadwalan gerak arm pada HDD; SSD tidak memiliki arm mekanis."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Perbedaan utama antara algoritma disk scheduling **SCAN** dan **LOOK** adalah ...",
          "options": [
            "SCAN melayani antrean berdasarkan urutan kedatangan (FCFS), sedangkan LOOK berdasarkan jarak terdekat",
            "SCAN hanya cocok untuk SSD/NVMe, sedangkan LOOK hanya cocok untuk magnetic tape",
            "SCAN hanya bergerak satu arah lalu melompat ke ujung awal tanpa melayani di jalan balik, sedangkan LOOK melayani dua arah",
            "SCAN menggerakkan head sampai menyentuh ujung fisik disk (`0` atau `199`) sebelum berbalik arah, sedangkan LOOK langsung berbalik pada request terjauh pada arah gerak saat itu"
          ],
          "answer": 3,
          "explain": "SCAN (elevator algorithm) selalu menggerakkan head hingga ujung fisik disk sebelum membalik arah meskipun tidak ada request di ujung tersebut. LOOK adalah optimasi praktis dari SCAN: head melihat ke depan dan langsung berbalik arah begitu request terjauh pada arah tersebut selesai dilayani.",
          "optionExplain": [
            "Salah: urutan kedatangan adalah FCFS dan jarak terdekat adalah SSTF, bukan SCAN vs LOOK.",
            "Salah: SCAN dan LOOK dirancang untuk mengurangi gerak mekanis arm pada HDD, bukan untuk SSD atau tape.",
            "Salah: deskripsi satu arah lalu lompat kembali adalah ciri C-SCAN, bukan SCAN biasa.",
            "Benar: SCAN menyentuh ujung disk (`0` atau `199`), sedangkan LOOK berbalik di request terakhir tanpa membuang pergerakan ke ujung kosong."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Perbedaan utama antara **NAS (Network-Attached Storage)** dan **SAN (Storage-Area Network)** adalah ...",
          "options": [
            "NAS menyediakan akses level blok melalui jaringan khusus Fibre Channel, sedangkan SAN menyediakan akses level file melalui LAN standar",
            "NAS diakses melalui jaringan LAN standar (misalnya via NFS atau CIFS/SMB) sehingga berbagi bandwidth dengan trafik data utama, sedangkan SAN menggunakan jaringan privat khusus yang terpisah untuk akses storage berkinerja tinggi",
            "NAS hanya dapat diakses oleh satu host lokal via kabel SATA, sedangkan SAN hanya melalui Internet publik",
            "SAN tidak mendukung alokasi kapasitas dinamis antarserver, sedangkan NAS mendukungnya secara otomatis"
          ],
          "answer": 1,
          "explain": "NAS terhubung ke LAN perusahaan dan diakses klien menggunakan protokol file-level seperti NFS atau SMB/CIFS (berbagi bandwidth dengan trafik jaringan klien). SAN menggunakan jaringan privat khusus (seperti Fibre Channel atau InfiniBand) yang menghubungkan server dan storage array secara langsung pada level blok sehingga latensi rendah dan sangat fleksibel.",
          "optionExplain": [
            "Salah: terbalik; SAN memakai jaringan privat level blok, sedangkan NAS memakai LAN standar umumnya pada level file.",
            "Benar: NAS berbagi infrastruktur LAN dengan trafik klien, sementara SAN memisahkan trafik storage pada jaringan privat khusus.",
            "Salah: koneksi lokal satu host via SATA/NVMe adalah *Host-Attached Storage*, dan akses via Internet API adalah *Cloud Storage*.",
            "Salah: keunggulan utama SAN justru kemudahan alokasi kapasitas penyimpanan secara dinamis ke berbagai server."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Mengapa **RAID 1+0 (RAID 10)** dianggap lebih andal dibandingkan **RAID 0+1** pada jumlah disk yang sama (minimal 4 disk)?",
          "options": [
            "RAID 1+0 memiliki kapasitas efektif 100 persen (N disk), sedangkan RAID 0+1 hanya 50 persen",
            "RAID 1+0 menggunakan dual parity P+Q sehingga tahan 2 disk rusak pada pasangan mirror yang sama",
            "Pada RAID 1+0 (stripe of mirrors), kegagalan satu disk hanya menonaktifkan disk tersebut dan pasangan mirror-nya tetap berjalan; pada RAID 0+1 (mirror of stripes), satu disk gagal membuat seluruh stripe tempat disk itu berada menjadi tidak dapat diakses",
            "RAID 1+0 tidak memerlukan striping sehingga proses baca dan tulis jauh lebih lambat"
          ],
          "answer": 2,
          "explain": "Pada RAID 0+1, disk di-stripe dulu baru di-mirror; jika 1 disk rusak, seluruh stripe-nya mati sehingga sistem tinggal bergantung pada 1 stripe tersisa (rentan jika disk mana saja di stripe lain ikut rusak). Pada RAID 1+0, disk di-mirror berpasangan dulu baru di-stripe; jika 1 disk rusak, hanya 1 disk itu yang mati dan disk lain pada pasangan mirror berbeda tetap aman.",
          "optionExplain": [
            "Salah: baik RAID 1+0 maupun RAID 0+1 sama-sama memiliki kapasitas efektif 50 persen (`N / 2`).",
            "Salah: dual parity P+Q adalah karakteristik RAID 6, bukan RAID 1+0.",
            "Benar: struktur *stripe of mirrors* pada RAID 1+0 melokalisasi dampak kerusakan 1 disk hanya pada pasangannya, tidak menjatuhkan satu stripe penuh.",
            "Salah: RAID 1+0 tetap menerapkan striping di atas pasangan mirror sehingga performa baca/tulisnya tinggi."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "09",
          "points": 4,
          "q": "Pada sistem yang menggunakan Demand Paging dan TLB, sebuah akses memori dapat mengalami **TLB hit** sekaligus **page fault** pada saat yang bersamaan.",
          "answer": false,
          "explain": "TLB hanya menyimpan cache terjemahan `(page number, frame number)` untuk halaman yang berstatus **valid dan sedang berada di RAM**. Oleh karena itu, jika terjadi *TLB hit*, halaman tersebut pasti sudah ada di memori fisik sehingga *page fault* mustahil terjadi. Kombinasi yang mungkin hanyalah TLB hit tanpa fault, TLB miss tanpa fault, atau TLB miss dengan page fault.",
          "optionExplain": {
            "true": "Salah: entri untuk halaman yang masih berada di disk (invalid) tidak pernah dimasukkan ke dalam TLB.",
            "false": "Benar: TLB hit menjamin halaman target sudah berada di frame fisik RAM, sehingga tidak mungkin memicu page fault."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "10",
          "points": 4,
          "q": "Algoritma *page replacement* **LRU (Least Recently Used)** dan **Optimal (OPT)** termasuk dalam kategori *stack algorithms*, sehingga keduanya dijamin bebas dari **Belady's Anomaly**.",
          "answer": true,
          "explain": "Pada *stack algorithm*, himpunan halaman yang berada di memori untuk alokasi `n` frame selalu merupakan subset dari himpunan halaman untuk alokasi `n + 1` frame. Sifat inklusi ini menjamin penambahan frame tidak pernah meningkatkan jumlah page fault. Baik OPT maupun LRU memenuhi sifat ini, berbeda dengan FIFO.",
          "optionExplain": {
            "true": "Benar: OPT dan LRU adalah stack algorithms yang selalu memenuhi properti inklusi sehingga bebas Belady's Anomaly.",
            "false": "Salah: yang mengalami Belady's Anomaly adalah algoritma non-stack seperti FIFO, bukan OPT atau LRU."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "10",
          "points": 4,
          "q": "Pada array 2 dimensi `int data[128][128]` di bahasa C (penyimpanan *row-major*) dengan ukuran page 128 words dan jumlah frame tersedia kurang dari 128, melakukan iterasi **kolom di loop luar** (`for j` di luar, `for i` di dalam) akan menghasilkan *page fault* jauh lebih sedikit dibanding iterasi baris di loop luar.",
          "answer": false,
          "explain": "Bahasa C menyimpan array secara *row-major*, artinya satu baris penuh (`data[i][0..127]`) berada dalam 1 page yang sama. Jika kolom ditaruh di loop luar, setiap iterasi melompat ke baris/page berbeda sehingga memicu `128 x 128 = 16.384 page faults`. Sebaliknya, iterasi baris di loop luar menyelesaikan 1 page penuh sebelum pindah sehingga hanya memicu `128 page faults`.",
          "optionExplain": {
            "true": "Salah: iterasi kolom di luar justru menghancurkan locality of reference pada penyimpanan row-major dan memicu 16.384 page faults.",
            "false": "Benar: karena penyimpanan row-major, iterasi baris di loop luar (`for i` di luar, `for j` di dalam) jauh lebih hemat page fault (128 vs 16.384)."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "11",
          "points": 4,
          "q": "Algoritma disk scheduling **SSTF (Shortest Seek Time First)** selalu bebas dari masalah *starvation* karena setiap permintaan pasti mendapatkan giliran secara adil.",
          "answer": false,
          "explain": "SSTF selalu memilih request dengan jarak seek terdekat dari posisi head saat ini (mirip SJF pada penjadwalan CPU). Jika permintaan baru terus berdatangan di sekitar silinder tengah, permintaan yang berada di silinder ujung (`0` atau `199`) bisa tertunda tanpa batas waktu (*starvation*).",
          "optionExplain": {
            "true": "Salah: algoritma yang dijamin bebas starvation adalah FCFS, SCAN, C-SCAN, LOOK, dan C-LOOK, bukan SSTF.",
            "false": "Benar: SSTF memihak request dekat posisi head saat ini sehingga request di silinder jauh rentan mengalami starvation."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "11",
          "points": 4,
          "q": "Konfigurasi **RAID 5** (block striping dengan *distributed parity*) membutuhkan minimal **3 disk**, menyediakan kapasitas efektif sebesar `N - 1` disk, dan mampu mentoleransi kegagalan hingga **1 disk**.",
          "answer": true,
          "explain": "RAID 5 menyebarkan blok parity secara merata ke seluruh `N` disk (minimal 3 disk) sehingga menghilangkan *bottleneck* parity disk tunggal yang ada pada RAID 4. Total ruang parity setara 1 disk (kapasitas efektif `N - 1`) dan dapat memulihkan data jika maksimal 1 disk rusak.",
          "optionExplain": {
            "true": "Benar: RAID 5 butuh minimal 3 disk, kapasitas efektif `N - 1`, dan tahan 1 kegagalan disk.",
            "false": "Salah: angka minimal 4 disk dan toleransi 2 kegagalan disk adalah ciri RAID 6, sedangkan pernyataan di atas tepat untuk RAID 5."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "09",
          "points": 4,
          "q": "Diketahui sistem paging dengan waktu akses memori utama `ma = 50 ns`, waktu pencarian TLB `e = 2 ns`, dan TLB hit ratio `alpha = 80%` (0.8). Hitunglah **Effective Access Time (EAT)** sistem tersebut dalam satuan `ns` (tuliskan angkanya saja atau dengan satuan `ns`).",
          "accepted": [
            "62",
            "62 ns",
            "62ns",
            "62.0",
            "62.0 ns",
            "62,0",
            "62,0 ns"
          ],
          "displayAnswer": "62 ns",
          "explain": "Gunakan rumus umum EAT dengan waktu lookup TLB: `EAT = alpha * (e + ma) + (1 - alpha) * (e + 2 * ma)`. Substitusi nilai: `EAT = 0.8 * (2 + 50) + 0.2 * (2 + 100) = 0.8 * 52 + 0.2 * 102 = 41.6 + 20.4 = 62 ns`.",
          "wrongTraps": [
            "Lupa mengalikan `ma` dengan 2 saat TLB miss (`0.8 * 52 + 0.2 * 52 = 52 ns`): pada TLB miss, CPU wajib mengakses RAM 2 kali (1 kali baca page table + 1 kali baca data aktual).",
            "Mengabaikan waktu lookup TLB `e = 2 ns` (`0.8 * 50 + 0.2 * 100 = 60 ns`): jika soal mencantumkan waktu pencarian TLB secara eksplisit, `e` harus ditambahkan baik saat hit maupun miss."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "10",
          "points": 4,
          "q": "Pada contoh klasik **Belady's Anomaly** dengan *reference string* `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5` menggunakan algoritma **FIFO** dan alokasi **4 frame**, berapakah total **page fault** yang terjadi? (Tuliskan angkanya saja).",
          "accepted": [
            "10",
            "10 page fault",
            "10 page faults",
            "10 fault"
          ],
          "displayAnswer": "10",
          "explain": "Telusuri FIFO 4 frame: `1` (F1:[1]), `2` (F2:[1,2]), `3` (F3:[1,2,3]), `4` (F4:[1,2,3,4]), `1` (hit), `2` (hit), `5` ganti `1` (F5:[5,2,3,4]), `1` ganti `2` (F6:[5,1,3,4]), `2` ganti `3` (F7:[5,1,2,4]), `3` ganti `4` (F8:[5,1,2,3]), `4` ganti `5` (F9:[4,1,2,3]), `5` ganti `1` (F10:[4,5,2,3]). Total = **10 page faults** (lebih banyak dibanding 3 frame yang hanya 9 page faults).",
          "wrongTraps": [
            "Menjawab `9`: angka 9 adalah jumlah page fault untuk **3 frame**, bukan 4 frame. Justru kenaikan dari 9 (3 frame) menjadi 10 (4 frame) itulah inti dari Belady's Anomaly.",
            "Mengganti halaman berdasarkan waktu akses terakhir (seperti LRU): FIFO selalu mengganti halaman yang paling dulu masuk ke frame, tidak peduli halaman tersebut baru saja di-hit."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "11",
          "points": 4,
          "q": "Sebuah HDD memiliki silinder `0` sampai `199`. Antrean request adalah `98, 183, 37, 122, 14, 124, 65, 67` dengan posisi awal head di `53` dan arah gerak awal menuju silinder `0`. Hitunglah total pergerakan head (dalam silinder) menggunakan algoritma **LOOK**.",
          "accepted": [
            "208",
            "208 silinder",
            "208 cyl",
            "208 cylinders"
          ],
          "displayAnswer": "208 silinder",
          "explain": "Pada LOOK dengan arah awal menuju `0`, head melayani request mengecil hingga request terkecil (`14`) lalu langsung berbalik tanpa menyentuh `0`: `53 -> 37 -> 14 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183`. Total pergerakan = `(53 - 14) + (183 - 14) = 39 + 169 = 208 silinder`.",
          "wrongTraps": [
            "Menjawab `236`: angka 236 adalah hasil algoritma **SCAN** (head menyentuh silinder `0`, sehingga `(53 - 0) + (183 - 0) = 236`) atau SSTF. Pada LOOK, head berhenti di request terjauh `14`.",
            "Menjawab `322` atau `382`: angka tersebut milik **C-LOOK** (322) dan **C-SCAN** (382) yang bergerak satu arah menuju `199` lalu melompat balik ke bawah."
          ]
        }
      ]
    },
    {
      "id": "so-kuliah-p2",
      "title": "Paket 2: File System, Security, Protection & Virtualization",
      "subtitle": "Bab 13, 14, 16, 17, 18 (Silberschatz 10e) • 17 PG + 5 B/S + 3 Isian • 40 Menit",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Ketika dua proses berbeda membuka file yang sama secara bersamaan, informasi manakah yang disimpan di **Per-Process Open-File Table** dan bukan di **System-Wide Open-File Table**?",
          "options": [
            "File-open count (jumlah proses yang sedang membuka file)",
            "Lokasi blok file di penyimpanan sekunder (disk)",
            "Current-file-position pointer (offset baca/tulis saat ini) dan mode akses proses",
            "Ukuran total file di disk dan daftar bad block volume"
          ],
          "answer": 2,
          "explain": "Dua proses yang membuka file yang sama dapat membaca posisi byte yang berbeda dan memiliki hak akses berbeda (misalnya satu read-only, satu read-write). Oleh karena itu, *current-file-position pointer* dan *access rights* disimpan di **Per-Process Open-File Table**, sedangkan metadata global seperti *file-open count* dan lokasi disk disimpan di **System-Wide Open-File Table**.",
          "optionExplain": [
            "Salah: *file-open count* adalah informasi global milik *System-Wide Open-File Table* untuk mengetahui kapan entri aman dihapus saat `close()`.",
            "Salah: lokasi blok di disk bersifat independen dari proses sehingga disimpan sekali saja di *System-Wide Open-File Table*.",
            "Benar: setiap proses membutuhkan pointer posisi baca/tulis dan hak aksesnya sendiri di *Per-Process Open-File Table*.",
            "Salah: ukuran file merupakan metadata FCB global di *System-Wide Open-File Table*, bukan per proses."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Perbedaan antara **Mandatory File Locking** dan **Advisory File Locking** adalah ...",
          "options": [
            "Mandatory locking (umumnya di Windows) ditegakkan langsung oleh OS dengan memblokir akses tak berizin, sedangkan advisory locking (umumnya di UNIX/Linux) mewajibkan aplikasi mengecek status lock secara eksplisit",
            "Mandatory locking membiarkan programmer memutuskan sendiri apakah akan mengecek lock, sedangkan advisory locking dipaksakan oleh OS",
            "Mandatory locking hanya mendukung shared lock, sedangkan advisory locking hanya mendukung exclusive lock",
            "Advisory locking otomatis mengenkripsi isi file saat sedang dibuka oleh penulis"
          ],
          "answer": 0,
          "explain": "Pada *mandatory locking*, begitu sebuah proses memegang *exclusive lock*, OS secara otomatis mencegah proses lain mengakses file tersebut. Pada *advisory locking*, OS hanya menyediakan fasilitas pemeriksaan lock dan programmer wajib mematuhinya secara eksplisit di dalam kode program.",
          "optionExplain": [
            "Benar: Windows menerapkan mandatory locking (dipaksa oleh OS), sedangkan UNIX/Linux secara standar memakai advisory locking (diserahkan pada disiplin aplikasi).",
            "Salah: definisinya terbalik antara mandatory dan advisory locking.",
            "Salah: baik mandatory maupun advisory sama-sama mendukung *shared lock* (reader) dan *exclusive lock* (writer).",
            "Salah: file locking mengatur sinkronisasi akses konkuren, bukan enkripsi isi file."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Masalah utama yang muncul pada struktur direktori **General Graph** (yang mengizinkan siklus/cycle) jika sistem hanya mengandalkan *reference counting* untuk menghapus file adalah ...",
          "options": [
            "File tidak bisa memiliki nama lebih dari 8 karakter",
            "Setiap file wajib disalin secara fisik setiap kali di-share ke direktori lain",
            "Pengguna tidak bisa menggunakan path relatif di dalam direktori",
            "Siklus direktori yang sudah terisolasi dari root tetap memiliki reference count lebih dari nol sehingga ruang disk tidak pernah dibebaskan dan memerlukan Garbage Collection"
          ],
          "answer": 3,
          "explain": "Pada graf dengan siklus, dua direktori atau lebih yang saling menunjuk bisa terputus dari root, tetapi masing-masing masih memiliki *reference count >= 1*. Akibatnya *reference counting* gagal membebaskan ruangnya sehingga diperlukan **Garbage Collection** (misalnya 2-pass *mark-and-sweep*) yang lambat di disk.",
          "optionExplain": [
            "Salah: batas panjang nama file ditentukan oleh desain file system, bukan oleh struktur graf direktori.",
            "Salah: general graph dan acyclic-graph justru dirancang agar file/direktori dapat di-share tanpa menyalin data fisiknya.",
            "Salah: path relatif tetap dapat digunakan, hanya saja traversal harus hati-hati agar tidak terkena infinite loop.",
            "Benar: siklus terisolasi membuat reference count tidak pernah menyentuh nol, sehingga dibutuhkan Garbage Collection untuk membersihkannya."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Kelemahan utama **Linked Allocation** murni yang kemudian diperbaiki oleh skema **File Allocation Table (FAT)** adalah ...",
          "options": [
            "Linked Allocation mengalami external fragmentation parah pada blok disk",
            "Direct/random access pada Linked Allocation sangat lambat karena harus membaca blok disk satu per satu secara berurutan, sedangkan FAT memusatkan semua pointer di satu tabel awal volume yang dapat di-cache di RAM",
            "Linked Allocation tidak mengizinkan ukuran file bertumbuh secara dinamis",
            "FAT menghilangkan kebutuhan akan direktori sama sekali"
          ],
          "answer": 1,
          "explain": "Pada Linked Allocation biasa, mencari blok ke-`i` memaksa pembacaan `i` blok disk secara berantai (lambat). FAT memindahkan semua pointer rantai ke satu tabel di awal volume; jika tabel FAT di-cache di RAM, penelusuran rantai untuk akses acak berlangsung sangat cepat tanpa banyak disk seek.",
          "optionExplain": [
            "Salah: Linked Allocation justru bebas dari external fragmentation karena setiap blok bebas mana pun dapat ditautkan.",
            "Benar: FAT mengatasi kelemahan random access pada Linked Allocation dengan menyatukan seluruh pointer rantai di tabel FAT yang bisa di-cache di RAM.",
            "Salah: Linked Allocation sangat fleksibel untuk pertumbuhan ukuran file secara dinamis.",
            "Salah: FAT tetap memerlukan struktur direktori untuk menyimpan nama file dan nomor blok awalnya."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Apa tujuan utama penerapan **Unified Buffer Cache** pada sistem operasi modern seperti Linux dan Windows?",
          "options": [
            "Memisahkan page cache dan buffer cache agar setiap file tersimpan dua kali untuk cadangan",
            "Menggantikan fungsi disk swap agar seluruh file selalu tinggal di RAM selamanya",
            "Mencegah terjadinya double caching (duplikasi data di RAM dan risiko inkonsistensi) ketika file diakses melalui system call `read()`/`write()` sekaligus melalui `mmap()`",
            "Menghapus seluruh mekanisme read-ahead pada pembacaan sekuensial"
          ],
          "answer": 2,
          "explain": "Jika *page cache* (untuk virtual memory dan `mmap()`) dipisahkan dari *buffer cache* (untuk I/O `read()`/`write()`), blok file yang sama dapat tersimpan dua kali di RAM (*double caching*). Ini memboroskan memori, menambah kerja CPU, dan dapat menyebabkan inkonsistensi data. Unified Buffer Cache menyatukan keduanya memakai satu page cache.",
          "optionExplain": [
            "Salah: menyimpan dua salinan blok yang sama di RAM justru merupakan masalah (*double caching*) yang ingin dihindari.",
            "Salah: Unified Buffer Cache hanya mengoptimalkan caching I/O file, bukan menghapus peran penyimpanan sekunder atau swap.",
            "Benar: Unified Buffer Cache membuat `read()`/`write()` dan `mmap()` berbagi satu cache halaman yang sama sehingga hemat RAM dan konsisten.",
            "Salah: optimasi pembacaan sekuensial seperti *read-ahead* dan *free-behind* tetap digunakan di dalam cache."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Mengapa **Journaling (Log-Structured) File System** seperti ext4 dan NTFS memiliki waktu pemulihan pasca-crash jauh lebih cepat dibandingkan *consistency checker* tradisional (`fsck`)?",
          "options": [
            "Karena semua perubahan metadata ditulis terlebih dahulu secara berurutan (sequential) ke dalam log/journal sebagai transaksi; saat crash, OS cukup me-replay transaksi yang sudah committed di log tanpa memindai seluruh disk",
            "Karena journaling tidak pernah menulis metadata ke disk sama sekali",
            "Karena journaling otomatis menyalin seluruh partisi disk ke cloud setiap detik",
            "Karena journaling menonaktifkan semua bentuk caching di RAM"
          ],
          "answer": 0,
          "explain": "Pada journaling FS, perubahan metadata dicatat sebagai transaksi di *circular log*. Jika terjadi crash, OS cukup memeriksa log: transaksi yang sudah *committed* di-replay (*redo*) dan transaksi yang belum selesai dibatalkan (*undo*). Pemulihan memakan hitungan detik, jauh lebih cepat daripada `fsck` yang memindai seluruh struktur disk.",
          "optionExplain": [
            "Benar: cukup memproses transaksi di log/journal saat boot, ditambah bonus performa karena mengubah *random write* metadata menjadi *sequential write*.",
            "Salah: journaling justru memastikan perubahan metadata dicatat secara aman ke disk (ke log dulu, lalu diterapkan ke struktur utama).",
            "Salah: journaling bekerja secara lokal di dalam volume disk, tidak bergantung pada cloud.",
            "Salah: journaling tetap memanfaatkan buffer/page cache untuk performa tinggi."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "16",
          "points": 4,
          "q": "Perbedaan karakteristik utama antara **Virus** dan **Worm** dalam klasifikasi ancaman program (*program threats*) adalah ...",
          "options": [
            "Virus menyebar otomatis melalui jaringan tanpa campur tangan manusia, sedangkan Worm membutuhkan file induk dan interaksi pengguna",
            "Worm selalu mengenkripsi file untuk meminta tebusan, sedangkan Virus hanya melakukan port scanning",
            "Virus hanya menyerang sistem operasi Windows, sedangkan Worm hanya menyerang sistem operasi Linux",
            "Virus merupakan fragmen kode yang menempel pada file/program sah dan umumnya membutuhkan aktivitas manusia untuk menyebar, sedangkan Worm adalah program mandiri yang mereplikasi diri otomatis lewat jaringan"
          ],
          "answer": 3,
          "explain": "Virus menempel pada host (file executable, boot sector, atau dokumen macro) dan bergantung pada aksi manusia (membuka file atau bertukar media) untuk menyebar. Sebaliknya, Worm adalah program mandiri (*standalone*) yang memanfaatkan celah jaringan untuk mereplikasi dan menyebarkan dirinya secara otomatis tanpa bantuan manusia.",
          "optionExplain": [
            "Salah: definisinya terbalik antara Virus dan Worm.",
            "Salah: malware yang mengenkripsi file untuk meminta tebusan adalah Ransomware, bukan definisi umum Worm.",
            "Salah: baik Virus maupun Worm dapat menargetkan berbagai sistem operasi, tidak terbatas pada satu OS tertentu.",
            "Benar: Virus bersifat parasitik dan butuh pemicu manusia, sedangkan Worm berdiri sendiri dan menyebar otomatis lewat jaringan."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "16",
          "points": 4,
          "q": "Bagaimana mekanisme pembuatan dan verifikasi **Digital Signature** berbasis kriptografi asimetris (seperti RSA) agar menjamin sifat *nonrepudiation*?",
          "options": [
            "Pengirim mengenkripsi hash pesan dengan public key penerima, lalu penerima memverifikasinya dengan private key penerima",
            "Pengirim menandatangani hash pesan menggunakan private key pengirim, lalu siapa saja dapat memverifikasinya menggunakan public key pengirim",
            "Pengirim mengenkripsi hash pesan dengan kunci simetris AES, lalu mengirim kunci tersebut secara terbuka",
            "Pengirim cukup mengirim nilai hash SHA-256 tanpa kunci apa pun bersama pesan asli"
          ],
          "answer": 1,
          "explain": "Digital Signature menggunakan pasangan kunci asimetris secara terbalik dari enkripsi biasa. Pengirim menghitung hash pesan `H(m)` lalu menandatanganinya dengan **private key miliknya**. Penerima memverifikasi menggunakan **public key pengirim**; karena hanya pengirim yang memiliki private key tersebut, pengirim tidak dapat menyangkal (*nonrepudiation*).",
          "optionExplain": [
            "Salah: mengenkripsi dengan public key penerima adalah mekanisme kerahasiaan (*confidentiality*), bukan digital signature.",
            "Benar: signing dengan private key pengirim dan verifikasi dengan public key pengirim membuktikan keaslian pengirim sekaligus integritas pesan.",
            "Salah: kunci simetris (MAC) tidak menjamin nonrepudiation karena penerima juga memiliki kunci yang sama untuk membuat tanda tangan.",
            "Salah: hash tanpa kunci bukan authenticator karena penyerang dapat mengubah pesan lalu menghitung ulang nilai hash-nya."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "16",
          "points": 4,
          "q": "Mengapa sistem operasi UNIX/Linux menggabungkan angka acak bernama **salt** dengan password pengguna sebelum melakukan proses hashing untuk disimpan di `/etc/shadow`?",
          "options": [
            "Agar password dapat didekripsi kembali oleh administrator saat pengguna lupa password",
            "Untuk menggantikan kebutuhan firewall dan enkripsi TLS pada jaringan",
            "Untuk memperpendek ukuran file `/etc/shadow` agar muat di dalam register CPU",
            "Agar dua pengguna dengan password sama menghasilkan nilai hash berbeda dan menggagalkan serangan tabel hash terkomputasi (rainbow table / precomputed dictionary)"
          ],
          "answer": 3,
          "explain": "Penambahan *salt* unik per akun membuat password identik milik dua user berbeda menghasilkan output hash yang sama sekali berbeda. Selain itu, penyerang tidak bisa memakai tabel hash siap pakai (*rainbow table*) dan terpaksa menghitung ulang hash untuk setiap salt secara terpisah.",
          "optionExplain": [
            "Salah: fungsi hash bersifat satu arah (*one-way*) sehingga password memang dirancang tidak dapat didekripsi balik.",
            "Salah: salt hanya melindungi penyimpanan kredensial password, bukan menggantikan keamanan jaringan.",
            "Salah: penambahan salt justru menambah sedikit metadata per akun, bukan untuk memperpendek file agar muat di register.",
            "Benar: salt menyembunyikan kesamaan password antar-user dan mematahkan serangan precomputed dictionary / rainbow table."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "17",
          "points": 4,
          "q": "Pada **Access Matrix** yang mendukung proteksi dinamis, manakah pernyataan yang tepat mengenai cakupan kerja hak khusus `owner` dan `control`?",
          "options": [
            "Hak `owner` bekerja pada satu kolom objek (boleh menambah/menghapus hak apa saja pada objek tersebut), sedangkan hak `control` bekerja pada satu baris domain (boleh menghapus hak pada domain tersebut)",
            "Hak `owner` bekerja pada satu baris domain, sedangkan hak `control` bekerja pada satu kolom objek",
            "Baik `owner` maupun `control` hanya boleh memindahkan proses dari satu domain ke domain lain tanpa mengubah isi matriks",
            "Hak `control` otomatis memberikan kepemilikan seluruh objek di dalam sistem kepada user biasa"
          ],
          "answer": 0,
          "explain": "Dalam Access Matrix (Baris = Domain, Kolom = Objek), hak `copy (*)` dan `owner` beroperasi pada **kolom** (objek yang sama). Sebaliknya, hak `control` khusus diberikan pada objek berupa domain dan beroperasi pada **baris** untuk menghapus hak akses milik domain target.",
          "optionExplain": [
            "Benar: `owner` memberi wewenang mengubah hak di kolom objek terkait, sementara `control` memberi wewenang menghapus hak di baris domain terkait.",
            "Salah: terbalik; `owner` beroperasi per kolom (objek), sedangkan `control` beroperasi per baris (domain).",
            "Salah: hak untuk berpindah dari satu domain ke domain lain adalah `switch`, bukan `owner` atau `control`.",
            "Salah: `control` hanya berlaku terhadap domain spesifik yang tercantum di matriks dan hanya untuk menghapus hak di baris domain tersebut."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "17",
          "points": 4,
          "q": "Jika **Access Matrix** diimplementasikan dengan cara memotong matriks berdasarkan **kolom** (melekat pada setiap objek) dibandingkan memotong berdasarkan **baris** (melekat pada setiap domain), pasangan nama implementasi yang tepat berturut-turut adalah ...",
          "options": [
            "Capability List (kolom) dan Access Control List (baris)",
            "Global Table (kolom) dan Lock-Key (baris)",
            "Access Control List / ACL (kolom) dan Capability List (baris)",
            "RBAC (kolom) dan MAC (baris)"
          ],
          "answer": 2,
          "explain": "Setiap kolom Access Matrix merepresentasikan satu objek beserta daftar domain yang boleh mengaksesnya; potongan per kolom ini disebut **Access Control List (ACL)**. Setiap baris merepresentasikan satu domain beserta daftar objek yang boleh diaksesnya; potongan per baris ini disebut **Capability List**.",
          "optionExplain": [
            "Salah: terbalik; ACL adalah potongan per kolom (per objek), sedangkan Capability List adalah potongan per baris (per domain).",
            "Salah: Global Table menyimpan seluruh triple `<domain, object, rights>` tanpa memotong baris/kolom, sedangkan Lock-Key adalah kompromi pola bit.",
            "Benar: ACL melekat pada objek (kolom Access Matrix) dan Capability List melekat pada domain/subjek (baris Access Matrix).",
            "Salah: RBAC dan MAC adalah model kebijakan kontrol akses, bukan pemotongan baris/kolom Access Matrix."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "17",
          "points": 4,
          "q": "Salah satu teknik revokasi (pencabutan hak akses) pada **Capability List** adalah metode **Indirection** (seperti pada sistem CAL), di mana capability menunjuk ke entri di tabel global sebelum ke objek asli. Keterbatasan utama teknik Indirection ini adalah ...",
          "options": [
            "Pencabutan hak tidak dapat dilakukan secara langsung (harus menunggu jadwal berkala)",
            "Tidak mendukung pencabutan hak secara selektif (*selective revocation*), karena menghapus entri tabel global akan mencabut akses semua domain yang menunjuk entri tersebut",
            "Membutuhkan pemindaian seluruh memori fisik setiap kali file dibuka",
            "Hanya bisa digunakan pada sistem operasi berbasis Windows"
          ],
          "answer": 1,
          "explain": "Pada metode *Indirection*, semua capability untuk suatu objek menunjuk ke entri perantara yang sama di *global table*. Saat entri tersebut dihapus, pencabutan berlangsung seketika (*immediate*), tetapi memengaruhi seluruh pemegang capability sekaligus sehingga tidak bersifat *selective*.",
          "optionExplain": [
            "Salah: pencabutan yang tertunda (*delayed*) adalah ciri metode *Reacquisition*, bukan Indirection.",
            "Benar: menghapus entri di tabel global langsung mematikan semua capability yang merujuknya sehingga tidak bisa memilih satu domain saja.",
            "Salah: Indirection justru menghindari pencarian ke seluruh domain dengan cukup menghapus satu entri di tabel global.",
            "Salah: konsep Indirection adalah teknik umum sistem proteksi (dipopulerkan oleh sistem CAL), bukan eksklusif Windows."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "17",
          "points": 4,
          "q": "Apa keunggulan utama **Mandatory Access Control (MAC)** (seperti SELinux atau Windows MIC) dibandingkan **Discretionary Access Control (DAC)** tradisional?",
          "options": [
            "Pada MAC, pemilik file bebas membagikan hak aksesnya ke siapa saja tanpa aturan sistem",
            "MAC menghapus kebutuhan autentikasi pengguna saat login",
            "MAC tidak memerlukan label keamanan sama sekali pada subjek maupun objek",
            "Pada MAC, kebijakan akses berbasis label ditegakkan secara wajib oleh sistem sehingga bahkan pengguna `root`/administrator tidak dapat melanggar kebijakan yang telah ditetapkan"
          ],
          "answer": 3,
          "explain": "Pada DAC, pemilik objek bebas mengubah izin (`chmod`) dan akun `root` memiliki kekuasaan penuh tanpa batas. Sebaliknya, MAC menetapkan label keamanan pada subjek dan objek sesuai kebijakan sistem yang bersifat wajib; bahkan akun `root` atau proses yang dibajak tetap dibatasi oleh aturan MAC.",
          "optionExplain": [
            "Salah: kebebasan pemilik objek menentukan izin adalah definisi DAC, bukan MAC.",
            "Salah: autentikasi identitas pengguna tetap diperlukan sebelum kebijakan kontrol akses diterapkan.",
            "Salah: label pada subjek (proses) dan objek (file/device) justru menjadi inti mekanisme MAC.",
            "Benar: MAC memaksakan kebijakan keamanan tingkat sistem berbasis label yang berada di atas wewenang pemilik maupun `root`."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "18",
          "points": 4,
          "q": "Mengapa teknik **Trap-and-Emulate** murni tidak dapat diterapkan pada CPU Intel x86 generasi lama (sebelum adanya Intel VT-x), sehingga VMware mengembangkan **Dynamic Binary Translation**?",
          "options": [
            "Karena terdapat beberapa instruksi sensitif (seperti `popf`) yang tidak bersifat privileged sehingga tidak memicu trap saat dijalankan di user mode",
            "Karena CPU x86 lama tidak memiliki mode kernel dan mode user sama sekali",
            "Karena CPU x86 lama tidak mendukung mekanisme paging maupun virtual memory",
            "Karena trap-and-emulate hanya bisa berjalan pada arsitektur ARM dan JVM"
          ],
          "answer": 0,
          "explain": "Menurut syarat virtualisasi Popek-Goldberg, semua instruksi sensitif harus bersifat *privileged* agar otomatis memicu trap ke VMM ketika dijalankan guest di *real user mode*. Di x86 lama, ada *special instructions* seperti `popf` yang berperilaku diam-diam tanpa memicu trap di user mode; solusinya adalah menerjemahkan instruksi tersebut secara dinamis (*Binary Translation*) dan menyimpan hasilnya di cache.",
          "optionExplain": [
            "Benar: keberadaan *special instructions* yang sensitif namun non-privileged (misalnya `popf`) melanggar syarat trap-and-emulate dan diatasi dengan Binary Translation.",
            "Salah: x86 sudah memiliki protection rings (Ring 0 sampai Ring 3) untuk memisahkan kernel dan user mode.",
            "Salah: arsitektur x86 sejak era 80386 sudah mendukung paging dan virtual memory.",
            "Salah: trap-and-emulate pertama kali berhasil diimplementasikan pada mainframe IBM sejak tahun 1972."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "18",
          "points": 4,
          "q": "Bagaimana fitur **Hardware Assistance** seperti **Intel VT-x** dan **AMD-V** menyederhanakan dan mempercepat kerja hypervisor?",
          "options": [
            "Dengan menghapus kernel guest OS dan menggantinya menjadi container Docker",
            "Dengan memaksa semua guest OS dikompilasi ulang menggunakan bahasa Java bytecode",
            "Dengan menambahkan mode eksekusi CPU baru (host/root mode dan guest/non-root mode) serta dukungan hardware Nested Page Tables (EPT/NPT) sehingga menghilangkan kebutuhan Binary Translation",
            "Dengan membatasi satu mesin fisik hanya boleh menjalankan satu VM pada satu waktu"
          ],
          "answer": 2,
          "explain": "Intel VT-x dan AMD-V memperkenalkan mode CPU *host (root)* untuk VMM dan *guest (non-root)* untuk VM. Instruksi sensitif guest di mode non-root otomatis memicu trap (VM exit) ke VMM secara native, ditambah dukungan hardware EPT/NPT untuk memori, sehingga Binary Translation tidak lagi diperlukan.",
          "optionExplain": [
            "Salah: VT-x/AMD-V ditujukan untuk virtualisasi mesin penuh (VM dengan guest OS), bukan mengubahnya menjadi container.",
            "Salah: Java bytecode adalah *programming-environment virtualization* (JVM), tidak terkait dengan Intel VT-x.",
            "Benar: tambahan mode host/guest dan dukungan EPT/NPT pada level hardware menghilangkan overhead Binary Translation.",
            "Salah: hardware assistance justru dirancang agar banyak VM dapat berjalan bersamaan secara efisien pada satu host."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "18",
          "points": 4,
          "q": "Manakah pasangan klasifikasi teknologi virtualisasi dan contohnya yang **paling tepat** berdasarkan Bab 18 Silberschatz?",
          "options": [
            "Type 1 Hypervisor: Oracle VirtualBox; Type 2 Hypervisor: VMware ESXi",
            "Type 1 Hypervisor: VMware ESXi & RHEL KVM; Type 2 Hypervisor: VirtualBox & VMware Workstation; Paravirtualization: Xen (PV); Application Containment: Solaris Zones / Docker",
            "Type 0 Hypervisor: Docker; Programming-Environment Virtualization: IBM LPAR",
            "Emulation: KVM pada Linux x86 menjalankan guest Linux x86"
          ],
          "answer": 1,
          "explain": "Type 0 berbasis hardware/firmware (IBM LPAR, Oracle LDOM). Type 1 berjalan bare-metal atau terintegrasi kernel OS (VMware ESXi, Citrix XenServer, Hyper-V, KVM). Type 2 berjalan sebagai aplikasi di atas host OS (VirtualBox, VMware Workstation). Paravirtualization memodifikasi guest OS memakai hypercall (Xen PV). Application Containment berbagi satu kernel host (Solaris Zones, BSD Jails, Docker).",
          "optionExplain": [
            "Salah: terbalik; VMware ESXi adalah Type 1 bare-metal, sedangkan VirtualBox adalah Type 2 hosted.",
            "Benar: seluruh klasifikasi dan contoh implementasinya sesuai dengan taksonomi Bab 18 Silberschatz.",
            "Salah: IBM LPAR adalah Type 0 Hypervisor, sedangkan JVM/.NET adalah Programming-Environment Virtualization.",
            "Salah: Emulation menerjemahkan antar arsitektur CPU yang *berbeda*, sedangkan x86-di-atas-x86 pada KVM adalah virtualisasi Type 1."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "18",
          "points": 4,
          "q": "Dalam 6 langkah **Live Migration** VM dari Source VMM ke Target VMM, mengapa Source VMM perlu mengulang pengiriman halaman memori *read-write* sebelum membekukan (*freeze*) guest?",
          "options": [
            "Karena jaringan komputer selalu menghapus halaman read-only saat pengiriman pertama",
            "Karena Live Migration mewajibkan guest OS di-reboot total terlebih dahulu sebelum berpindah host",
            "Karena Target VMM tidak memiliki kapasitas RAM untuk menerima semua halaman sekaligus",
            "Karena selama halaman read-write dikirim, guest masih aktif berjalan dan memodifikasi sebagian halaman (*dirty pages*); pengulangan iteratif memperkecil jumlah dirty pages terakhir sehingga waktu freeze saat cutover sangat singkat"
          ],
          "answer": 3,
          "explain": "Agar pengguna tidak merasakan putus layanan, guest tetap berjalan selama fase pre-copy. Karena halaman read-write bisa terus berubah (*dirty*) selama transfer, Source VMM mengirim ulang *dirty pages* secara iteratif hingga jumlahnya sangat sedikit, lalu melakukan *freeze* singkat untuk mengirim state VCPU dan sisa dirty pages terakhir sebelum guest dilanjutkan di Target.",
          "optionExplain": [
            "Salah: halaman read-only tidak berubah dan cukup dikirim sekali saja pada tahap awal.",
            "Salah: tujuan utama Live Migration justru memindahkan VM yang sedang aktif *tanpa* reboot atau memutus koneksi pengguna.",
            "Salah: Target VMM harus memiliki kapasitas memori yang memadai untuk menampung guest VM.",
            "Benar: iterasi pengiriman *dirty pages* meminimalkan downtime saat fase *freeze and cutover* sehingga migrasi terasa mulus bagi pengguna."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "13",
          "points": 4,
          "q": "Pada sistem file UNIX/Linux, seorang pengguna yang hanya memiliki izin baca (`r--`) pada sebuah direktori sudah dapat masuk (`cd`) ke dalam direktori tersebut dan mengakses file di dalamnya.",
          "answer": false,
          "explain": "Arti bit izin pada direktori UNIX berbeda dengan file biasa: bit `r` hanya mengizinkan melihat daftar nama file (`ls`), bit `w` mengizinkan membuat/menghapus/rename file di dalamnya, dan bit **`x`** wajib dimiliki untuk masuk (`cd`) atau melintasi (*traverse*) direktori tersebut.",
          "optionExplain": {
            "true": "Salah: tanpa bit `x` (*execute/search*), perintah `cd` atau mengakses inode file di dalam direktori akan ditolak (*permission denied*).",
            "false": "Benar: untuk masuk (`cd`) dan melintasi direktori di UNIX/Linux wajib memiliki izin `x`, bukan sekadar `r`."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "14",
          "points": 4,
          "q": "Metode **Contiguous Allocation** pada sistem file sangat memudahkan pertumbuhan ukuran file secara dinamis dan bebas dari masalah *external fragmentation*.",
          "answer": false,
          "explain": "Contiguous Allocation mewajibkan semua blok file bersebelahan secara fisik di disk. Meskipun akses sequential dan direct sangat cepat, metode ini menderita **external fragmentation** dan membuat file sulit tumbuh jika blok tepat di sebelahnya sudah ditempati file lain.",
          "optionExplain": {
            "true": "Salah: bebas external fragmentation dan mudah tumbuh adalah kelebihan Linked/Indexed Allocation, bukan Contiguous Allocation.",
            "false": "Benar: Contiguous Allocation justru rentan external fragmentation dan menyulitkan pertumbuhan ukuran file secara dinamis."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "16",
          "points": 4,
          "q": "**Signature-Based Intrusion Detection System (IDS)** mampu mendeteksi serangan baru yang polanya belum pernah diketahui sebelumnya (*zero-day attack*) secara efektif.",
          "answer": false,
          "explain": "Signature-Based IDS bekerja dengan mencocokkan trafik atau aktivitas terhadap basis data pola serangan yang sudah dikenal. Ia sangat akurat untuk serangan lama, tetapi **gagal mendeteksi zero-day attack**. Serangan baru tanpa signature hanya dapat dideteksi oleh **Anomaly-Based IDS** (dengan trade-off tingkat *false positive* yang lebih tinggi).",
          "optionExplain": {
            "true": "Salah: karena pola zero-day belum ada di database signature, Signature-Based IDS tidak dapat mengenalinya.",
            "false": "Benar: hanya Anomaly-Based IDS yang dapat mendeteksi zero-day attack dengan membandingkan aktivitas terhadap baseline perilaku normal."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "17",
          "points": 4,
          "q": "Pencabutan hak akses (*revocation*) seorang pengguna terhadap sebuah objek tertentu jauh lebih mudah dan langsung dilakukan pada **Access Control List (ACL)** dibandingkan pada **Capability List**.",
          "answer": true,
          "explain": "Pada ACL, seluruh daftar hak akses terhadap objek terkumpul di satu tempat pada objek tersebut, sehingga mencabut hak cukup dengan menghapus atau mengubah satu entri secara langsung (*immediate* dan *selective*). Pada Capability List, capability tersebar di berbagai domain sehingga sulit dilacak dan dicabut.",
          "optionExplain": {
            "true": "Benar: struktur terpusat per objek pada ACL membuat revokasi sangat mudah, sedangkan Capability List membutuhkan mekanisme tambahan seperti indirection, keys, atau back-pointers.",
            "false": "Salah: justru revokasi yang sulit adalah kelemahan utama Capability List dibandingkan ACL."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "18",
          "points": 4,
          "q": "Teknologi *application containment* seperti **Docker Containers** dan **Solaris Zones** menjalankan satu kernel guest OS tersendiri di dalam setiap container agar setara dengan Type 1 Hypervisor.",
          "answer": false,
          "explain": "Container tidak menjalankan guest OS maupun kernel terpisah. Seluruh container pada satu mesin **berbagi satu kernel host OS yang sama**, sementara isolasi proses, jaringan, user, dan resource dilakukan pada tingkat OS (misalnya menggunakan *namespaces* dan *cgroups* di Linux). Itulah sebabnya container jauh lebih ringan dan cepat start dibanding VM penuh.",
          "optionExplain": {
            "true": "Salah: menjalankan kernel guest OS terpisah per lingkungan adalah ciri Virtual Machine (Type 1 dan Type 2), bukan Container.",
            "false": "Benar: Container berbagi satu kernel host OS yang sama sehingga overhead jauh lebih kecil dibanding hypervisor VM."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "14",
          "points": 4,
          "q": "Pada struktur **UNIX Inode** dengan ukuran blok disk `B = 4 KB` (4096 byte) dan ukuran satu pointer alamat blok `p = 4 byte`, berapakah kapasitas maksimum data yang dapat dialamati oleh **1 Double Indirect Pointer** saja? (Tuliskan dalam satuan `GB`, misal `4 GB`).",
          "accepted": [
            "4 gb",
            "4gb",
            "4",
            "4 gib",
            "4gib"
          ],
          "displayAnswer": "4 GB",
          "explain": "Langkah pertama, hitung jumlah pointer per index block: `P = B / p = 4096 / 4 = 1024 = 2^10`. Satu Double Indirect Pointer menunjuk ke `P` buah index block level-2, yang masing-masing menunjuk ke `P` buah blok data, sehingga total blok data = `P^2 = (2^10)^2 = 2^20` blok. Kapasitas total = `2^20 * 4 KB = 4.194.304 KB = 4 GB`.",
          "wrongTraps": [
            "Menjawab `4 MB`: angka `4 MB` (`2^10 * 4 KB`) adalah kapasitas untuk **Single Indirect Pointer** (`P * B`), bukan Double Indirect (`P^2 * B`).",
            "Menjawab `4 TB`: angka `4 TB` (`2^30 * 4 KB`) adalah kapasitas untuk **Triple Indirect Pointer** (`P^3 * B`)."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "16",
          "points": 4,
          "q": "Pada algoritma kriptografi asimetris **RSA**, dipilih dua bilangan prima `p = 7` dan `q = 13` sehingga `N = 91` dan `phi(N) = (p-1)(q-1) = 72`. Jika kunci publik yang dipilih adalah `k_e = 5`, berapakah bilangan bulat positif terkecil untuk kunci privat `k_d` yang memenuhi `(k_e * k_d) mod 72 = 1`?",
          "accepted": [
            "29",
            "kd = 29",
            "k_d = 29",
            "d = 29"
          ],
          "displayAnswer": "29",
          "explain": "Kita mencari bilangan bulat positif terkecil `k_d` sehingga `5 * k_d = 1 (mod 72)`. Uji kelipatan `72 + 1`: untuk `k = 1`, `73` tidak habis dibagi 5; untuk `k = 2`, `2 * 72 + 1 = 145`, dan `145 / 5 = 29`. Cek: `5 * 29 = 145`, `145 mod 72 = 1`. Jadi `k_d = 29`.",
          "wrongTraps": [
            "Menggunakan `N = 91` sebagai modulus (`5 * k_d mod 91 = 1`, menghasilkan `55`): perhitungan pasangan kunci privat RSA wajib menggunakan modulus `phi(N) = (p-1)(q-1) = 72`, bukan `N`.",
            "Salah menghitung `phi(N)` menjadi `p * q - 1 = 90`: rumus Euler totient untuk dua bilangan prima berbeda adalah `(p - 1) * (q - 1) = 6 * 12 = 72`."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "18",
          "points": 4,
          "q": "Pada manajemen memori hypervisor **VMware ESX**, teknik yang memasang *pseudo-device driver* di dalam kernel guest OS untuk \"mengembang\" dan memaksa guest OS membebaskan halaman memori yang sedang tidak terpakai kembali ke hypervisor disebut ...",
          "accepted": [
            "ballooning",
            "balloon",
            "memory ballooning",
            "balloon memory manager",
            "balloon driver"
          ],
          "displayAnswer": "Ballooning (Balloon Memory Manager)",
          "explain": "Ketika host fisik kekurangan memori akibat *memory oversubscription*, VMM memerintahkan **Balloon Memory Manager (Ballooning)** di dalam guest untuk mengalokasikan memori di ruang guest. Guest OS pun terpaksa memindahkan halaman idle-nya sehingga frame fisik dapat diambil kembali oleh VMM tanpa harus melakukan *double-paging* secara membabi buta.",
          "wrongTraps": [
            "Menjawab `Memory De-duplication`: de-duplication (page sharing) menggabungkan halaman memori yang isinya identik di beberapa guest menjadi satu frame fisik, bukan memakai pseudo-driver pengembang.",
            "Menjawab `Double-paging`: double-paging adalah saat VMM diam-diam men-swap halaman guest ke disk tanpa sepengetahuan guest OS, yang justru kinerjanya lebih buruk dibanding ballooning."
          ]
        }
      ]
    },
    {
      "id": "so-kuliah-p3",
      "title": "Paket 3: Simulasi Final UAS SO Kuliah (35 Soal · 100 Menit)",
      "subtitle": "Sesuai Kisi-Kisi Resmi KOM1313 (P8–P14) • 19 PG (incl. Ordering) + 7 B/S + 9 Isian Angka • 100 Menit",
      "durationSec": 6000,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 3,
          "q": "[Ordering — Lintas Pertemuan] Urutkan langkah translasi alamat logis pada sistem *paging* yang dilengkapi TLB (dari awal hingga data di memori fisik diakses saat terjadi **TLB miss**):<br>1. Akses *page table* di memori utama menggunakan nomor halaman $p$ untuk mendapat nomor frame $f$.<br>2. CPU menghasilkan alamat logis $(p, d)$ dan mencari $p$ di TLB (tidak ditemukan / miss).<br>3. Gabungkan nomor frame $f$ dengan offset $d$ untuk mengakses alamat fisik di memori utama.<br>4. Perbarui entri $(p, f)$ ke dalam TLB agar akses berikutnya lebih cepat.",
          "options": [
            "2 -> 1 -> 4 -> 3",
            "1 -> 2 -> 3 -> 4",
            "2 -> 3 -> 1 -> 4",
            "4 -> 2 -> 1 -> 3"
          ],
          "answer": 0,
          "explain": "Saat TLB miss: (2) CPU keluarkan $(p,d)$ dan cek TLB lalu miss -> (1) cari $f$ di page table memori utama -> (4) masukkan pasangan $(p,f)$ ke TLB -> (3) gabungkan $(f,d)$ untuk mengambil data di memori fisik.",
          "optionExplain": [
            "Benar: urutan tepat translasi alamat saat TLB miss (total 2 akses memori: page table + data fisik).",
            "Salah: TLB selalu dicek lebih dulu sebelum mengakses page table di memori utama.",
            "Salah: alamat fisik $(f,d)$ belum bisa dibentuk sebelum nomor frame $f$ didapat dari page table.",
            "Salah: TLB baru diperbarui setelah entri $(p,f)$ ditemukan di page table."
          ]
        },
        {
          "id": 2,
          "type": "isian",
          "bab": "08",
          "points": 3,
          "q": "Sebuah sistem menggunakan *paging* dengan ukuran halaman `1024 byte`. Isi *page table* proses adalah: halaman `0->3`, `1->7`, `2->1`, `3->5`, `4->9` (semuanya berstatus *valid*). Jika CPU mengakses alamat logis `4500`, berapakah **alamat fisik** (dalam byte) yang dihasilkan? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "9620",
            "9.620",
            "9,620"
          ],
          "displayAnswer": "9620",
          "explain": "Hitung halaman $p = \\lfloor 4500 / 1024 \\rfloor = 4$ dan offset $d = 4500 \\bmod 1024 = 4500 - 4096 = 404$. Dari page table, halaman 4 dipetakan ke frame `9` (valid). Maka alamat fisik $= 9 \\times 1024 + 404 = 9216 + 404 = 9620$.",
          "wrongTraps": [
            "4096 atau 9216: lupa menambahkan offset $d = 404$.",
            "4500: salah mengira alamat logis sama dengan alamat fisik."
          ]
        },
        {
          "id": 3,
          "type": "isian",
          "bab": "08",
          "points": 3,
          "q": "Suatu sistem memori memiliki waktu akses memori utama `100 ns` dan TLB *hit ratio* `85%`. Mengikuti konvensi resmi UAS (waktu pencarian TLB diabaikan dan TLB miss butuh 1 akses memori tambahan), berapakah **Effective Access Time (EAT)** dalam nanodetik? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "115"
          ],
          "displayAnswer": "115",
          "explain": "Dengan konvensi resmi ($\\text{TLB} = 0$, miss $= 2t$): $\\text{EAT} = \\alpha \\cdot t + (1 - \\alpha) \\cdot 2t = (2 - \\alpha) \\cdot t = (2 - 0.85) \\times 100 = 1.15 \\times 100 = 115$.",
          "wrongTraps": [
            "85: salah menghitung $\\alpha \\times t$ saja tanpa memperhitungkan TLB miss.",
            "185: salah menukar $\\alpha$ dan $(1-\\alpha)$."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "08",
          "points": 3,
          "q": "Mengapa pada ruang alamat logis 64-bit yang sangat besar, *Inverted Page Table* sering dipertimbangkan dibandingkan *page table* satu tingkat biasa?",
          "options": [
            "Karena jumlah entrinya hanya sebanyak jumlah frame memori fisik (satu tabel global untuk seluruh sistem), sehingga hemat RAM",
            "Karena membuat pencarian alamat fisik selalu $O(1)$ tanpa perlu tabel hash atau TLB",
            "Karena mempermudah mekanisme *shared memory* antar banyak proses ke satu frame fisik yang sama",
            "Karena menghapus kebutuhan terhadap offset halaman $d$"
          ],
          "answer": 0,
          "explain": "Inverted Page Table menyimpan 1 entri per frame fisik (bukan per halaman logis per proses), sehingga ukuran tabel sangat kecil dan tidak membengkak oleh banyaknya proses. Kekurangannya: pencarian lebih lambat (butuh hash table/TLB) dan sulit untuk *shared memory*.",
          "optionExplain": [
            "Benar: ukuran tabel proporsional terhadap jumlah frame RAM fisik, bukan ukuran ruang alamat virtual tiap proses.",
            "Salah: pencarian linear di inverted table justru lambat; butuh hash table/TLB untuk mempercepatnya.",
            "Salah: shared memory justru sulit di inverted page table karena setiap frame fisik hanya mencatat satu pasangan `(pid, page)`.",
            "Salah: offset $d$ tetap dipakai sama seperti paging biasa."
          ]
        },
        {
          "id": 5,
          "type": "isian",
          "bab": "08",
          "points": 3,
          "q": "Pada alokasi memori berurutan (*contiguous*), tersedia 5 lubang memori bebas berturut-turut berukuran `120 KB, 500 KB, 210 KB, 350 KB, 600 KB`. Sebuah proses baru membutuhkan `190 KB`. Jika OS menggunakan strategi **Best-Fit**, berapakah **sisa lubang** (dalam KB) yang tertinggal pada partisi yang dipilih? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "20"
          ],
          "displayAnswer": "20",
          "explain": "Lubang yang cukup ($\\ge 190$ KB) adalah 500, 210, 350, dan 600 KB. Best-Fit memilih lubang terkecil yang cukup, yaitu `210 KB`. Sisa lubang $= 210 - 190 = 20$ KB.",
          "wrongTraps": [
            "310: itu sisa jika memakai First-Fit (memilih 500 KB).",
            "410: itu sisa jika memakai Worst-Fit (memilih 600 KB)."
          ]
        },
        {
          "id": 6,
          "type": "bs",
          "bab": "08",
          "points": 2,
          "q": "Benar atau Salah: *Shared pages* pada sistem paging memungkinkan beberapa proses berbagi salinan *reentrant code* (kode *read-only* yang tidak berubah saat dieksekusi) di frame fisik yang sama, sedangkan *data pribadi* masing-masing proses tetap berada di frame terpisah.",
          "answer": true,
          "explain": "Benar! Reentrant code (seperti library standar / text editor) bersifat read-only sehingga aman dipetakan ke frame fisik yang sama oleh beberapa proses, sementara data/stack tetap terpisah.",
          "optionExplain": {
            "true": "Benar: inilah cara utama paging menghemat memori fisik melalui shared pages (reentrant code).",
            "false": "Salah: kode read-only memang bisa dibagi bersama di frame fisik yang sama tanpa saling merusak."
          }
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "09",
          "points": 3,
          "q": "[Ordering — Lintas Pertemuan] Urutkan langkah penanganan **page fault** pada *demand paging* dari awal hingga instruksi selesai dijalankan:<br>1. Cari frame bebas di memori fisik dan baca halaman yang diminta dari *backing store* (disk) ke frame tersebut.<br>2. CPU mengakses halaman yang bit valid-invalid-nya `i` (invalid), memicu *trap* ke sistem operasi.<br>3. Perbarui *page table* (set bit menjadi `v` dan catat nomor frame) lalu *restart* instruksi yang terhenti.<br>4. OS mengecek tabel internal PCB apakah referensi memori tersebut legal atau ilegal (jika legal tapi belum di RAM, lanjut).",
          "options": [
            "2 -> 4 -> 1 -> 3",
            "4 -> 2 -> 1 -> 3",
            "2 -> 1 -> 4 -> 3",
            "2 -> 4 -> 3 -> 1"
          ],
          "answer": 0,
          "explain": "Urutan resmi Silberschatz: (2) bit `i` picu trap ke OS -> (4) OS cek tabel internal legal/ilegal -> (1) cari frame kosong & baca halaman dari disk ke frame -> (3) update page table jadi `v` & restart instruksi.",
          "optionExplain": [
            "Benar: urutan standar 6 langkah penanganan page fault (diringkas menjadi 4 fase berurutan).",
            "Salah: OS baru mengecek tabel internal setelah trap page fault dipicu oleh bit invalid.",
            "Salah: OS wajib memverifikasi dulu bahwa alamat tersebut legal (bukan segfault) sebelum mengambil frame dan membaca disk.",
            "Salah: page table baru di-update menjadi valid setelah halaman selesai dibaca dari disk ke frame."
          ]
        },
        {
          "id": 8,
          "type": "isian",
          "bab": "09",
          "points": 3,
          "q": "Diberikan *reference string*: `7, 0, 1, 2, 0, 3, 0, 4, 2, 3` dengan `3 frame` yang awalnya kosong. Menggunakan algoritma **LRU** (*Least Recently Used*) dan konvensi resmi UAS (page fault saat frame masih kosong ikut dihitung), berapakah total **page fault** yang terjadi? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "8"
          ],
          "displayAnswer": "8",
          "explain": "Trace LRU (3 frame, urutan lama -> baru): 7:[7](F1), 0:[7,0](F2), 1:[7,0,1](F3), 2:[0,1,2](F4, buang 7), 0:[1,2,0](HIT), 3:[2,0,3](F5, buang 1), 0:[2,3,0](HIT), 4:[3,0,4](F6, buang 2), 2:[0,4,2](F7, buang 3), 3:[4,2,3](F8, buang 0). Total = `8` page fault.",
          "wrongTraps": [
            "5: salah karena tidak menghitung 3 page fault awal saat frame masih kosong.",
            "9: itu biasanya hasil jika lupa memindahkan halaman 0 ke posisi terbaru saat HIT."
          ]
        },
        {
          "id": 9,
          "type": "isian",
          "bab": "09",
          "points": 3,
          "q": "Terdapat 3 proses dengan ukuran masing-masing `P1 = 25 halaman`, `P2 = 75 halaman`, dan `P3 = 50 halaman`. Total frame memori bebas yang tersedia untuk dialokasikan adalah `64 frame`. Menggunakan **Proportional Allocation** (dibulatkan ke bawah sesuai konvensi resmi UAS), berapa frame yang didapat **P1**? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "10"
          ],
          "displayAnswer": "10",
          "explain": "Total ukuran $S = 25 + 75 + 50 = 150$. Alokasi $P_1 = \\lfloor \\frac{25}{150} \\times 64 \\rfloor = \\lfloor \\frac{1}{6} \\times 64 \\rfloor = \\lfloor 10.666 \\rfloor = 10$ frame.",
          "wrongTraps": [
            "11: salah karena membulatkan ke atas (konvensi resmi UAS membulatkan ke bawah / floor).",
            "21: itu hasil Equal Allocation ($\\lfloor 64/3 \\rfloor$)."
          ]
        },
        {
          "id": 10,
          "type": "bs",
          "bab": "09",
          "points": 2,
          "q": "Benar atau Salah: Algoritma **LRU** dan **OPT** (*Optimal*) sama-sama merupakan *stack algorithm*, sehingga keduanya **tidak mungkin** mengalami *Belady's Anomaly* (jumlah page fault naik saat jumlah frame ditambah).",
          "answer": true,
          "explain": "Benar! Stack algorithm (LRU dan OPT) menjamin himpunan halaman pada $n$ frame selalu menjadi subset dari himpunan halaman pada $n+1$ frame, sehingga bebas dari Belady's Anomaly. Sebaliknya, FIFO bukan stack algorithm sehingga bisa mengalami Belady's Anomaly.",
          "optionExplain": {
            "true": "Benar: sifat inklusi (stack property) melindungi LRU dan OPT dari Belady's Anomaly.",
            "false": "Salah: yang mengalami Belady's Anomaly adalah FIFO, bukan LRU atau OPT."
          }
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "09",
          "points": 3,
          "q": "Ketika sistem mengalami **thrashing** (utilisasi CPU anjlok drastis karena sistem sibuk melakukan *paging* keluar-masuk disk terus-menerus), manakah pernyataan yang paling tepat mengenai penyebab dan solusinya dengan model *Working Set*?",
          "options": [
            "Penyebab: jumlah total working set semua proses ($D = \\sum WSS_i$) melebihi jumlah frame tersedia ($m$). Solusi: suspend/swap-out salah satu proses agar $D \\le m$",
            "Penyebab: ukuran RAM terlalu besar sehingga CPU menganggur. Solusi: tambah derajat multiprogramming dengan memuat lebih banyak proses",
            "Penyebab: ukuran halaman terlalu kecil sehingga TLB selalu hit. Solusi: ganti global replacement menjadi FIFO",
            "Penyebab: tidak ada proses yang meminta I/O. Solusi: nonaktifkan virtual memory sepenuhnya"
          ],
          "answer": 0,
          "explain": "Thrashing terjadi bila total kebutuhan frame aktif seluruh proses ($D = \\sum WSS_i$) melebihi total frame fisik $m$. Menambah proses baru justru memperparah thrashing; solusinya adalah menurunkan derajat multiprogramming (suspend proses) atau memakai local replacement.",
          "optionExplain": [
            "Benar: kondisi thrashing secara formal adalah $D > m$, dan solusinya mengurangi jumlah proses aktif di RAM.",
            "Salah: menambah derajat multiprogramming saat CPU rendah akibat thrashing justru makin memperparah thrashing.",
            "Salah: TLB hit justru mempercepat akses memori, bukan menyebabkan thrashing.",
            "Salah: thrashing justru ditandai tingginya aktivitas paging I/O disk."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "09",
          "points": 3,
          "q": "Dalam alokasi memori kernel (*kernel memory allocation*), apa perbedaan utama antara **Buddy System** dan **Slab Allocator**?",
          "options": [
            "Buddy System membagi memori dalam kelipatan pangkat dua (rawan fragmentasi internal, mudah digabung/coalescing), sedangkan Slab Allocator menyiapkan cache objek kernel berukuran tetap sehingga nyaris tanpa fragmentasi dan alokasi sangat cepat",
            "Buddy System hanya dipakai untuk user space, sedangkan Slab Allocator hanya untuk disk storage",
            "Buddy System bebas fragmentasi internal, sedangkan Slab Allocator selalu membulatkan permintaan ke pangkat dua terdekat",
            "Keduanya hanya bisa mengalokasikan memori dalam kelipatan tepat 4 KB tanpa bisa dipecah lebih kecil"
          ],
          "answer": 0,
          "explain": "Buddy System membagi segmen secara pangkat dua (2^k) sehingga mudah digabung kembali (*coalescing*) saat dibebaskan, tapi boros fragmentasi internal (misal minta 33 KB diberi 64 KB). Slab Allocator membuat cache berisi slab objek kernel yang sudah diinisialisasi sehingga 0 fragmentasi dan alokasi instan.",
          "optionExplain": [
            "Benar: ringkasan akurat karakteristik Buddy System vs Slab Allocator di Bab Virtual Memory.",
            "Salah: keduanya adalah teknik alokasi memori kernel di RAM.",
            "Salah: justru kebalikannya—Buddy System yang membulatkan ke pangkat dua dan rawan fragmentasi internal.",
            "Salah: keduanya memang dibuat agar kernel bisa mengalokasikan struktur data berukuran jauh lebih kecil dari 1 halaman (4 KB)."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "10",
          "points": 3,
          "q": "Mengapa algoritma penjadwalan disk klasik seperti **SSTF** dan **SCAN** tidak lagi relevan untuk perangkat **NVM / SSD (NAND Flash)**?",
          "options": [
            "Karena NVM tidak memiliki bagian mekanis (tidak ada seek time atau rotational latency), sehingga akses acak sama cepatnya dengan akses berurutan; penjadwalan NVM lebih fokus pada penggabungan permintaan berdekatan (FCFS/NOOP) dan wear leveling",
            "Karena NVM hanya mendukung pembacaan sekuensial dari sektor 0 hingga sektor terakhir",
            "Karena NVM memiliki seek time lebih lama daripada HDD sehingga butuh C-SCAN",
            "Karena NVM tidak menggunakan blok atau halaman untuk menyimpan data"
          ],
          "answer": 0,
          "explain": "SSD/NVM berbasis semikonduktor tanpa piringan/lengan mekanis, jadi *seek time* = 0. Pengurutan silinder ala SCAN/SSTF tidak memberi manfaat; Linux justru memakai penjadwal sederhana (NOOP/mq-deadline) dan menyerahkan manajemen blok ke FTL (*Flash Translation Layer*) termasuk *wear leveling* & *garbage collection*.",
          "optionExplain": [
            "Benar: tanpa lengan mekanis, optimasi pergerakan head menjadi tidak berguna di NVM.",
            "Salah: NVM sangat unggul pada random access.",
            "Salah: seek time NVM praktis nol.",
            "Salah: NAND flash tetap diorganisasi dalam halaman (page) dan blok (block)."
          ]
        },
        {
          "id": 14,
          "type": "isian",
          "bab": "10",
          "points": 3,
          "q": "Sebuah HDD memiliki silinder `0` hingga `199`. Head berada di silinder `53` dan sedang bergerak **naik (menuju 199)**. Antrean permintaan: `98, 183, 37, 122, 14, 124, 65, 67`. Menggunakan **SCAN** (konvensi resmi UAS: bergerak sampai silinder ujung sebelum berbalik), berapakah total perpindahan silinder? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "331"
          ],
          "displayAnswer": "331",
          "explain": "SCAN bergerak naik sampai ujung `199` lalu berbalik melayani 37 dan 14: jarak naik $= 199 - 53 = 146$; jarak balik $= 199 - 14 = 185$. Total $= 146 + 185 = 331$ silinder.",
          "wrongTraps": [
            "299: itu hasil LOOK (berbalik di 183 tanpa menyentuh ujung 199).",
            "236: itu hasil jika head bergerak turun menuju 0 terlebih dahulu."
          ]
        },
        {
          "id": 15,
          "type": "isian",
          "bab": "10",
          "points": 3,
          "q": "Menggunakan data HDD yang sama (silinder `0–199`, head di `53` bergerak **naik**, antrean `98, 183, 37, 122, 14, 124, 65, 67`), berapakah total perpindahan silinder jika menggunakan algoritma **LOOK** (berbalik di permintaan terjauh)? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "299"
          ],
          "displayAnswer": "299",
          "explain": "LOOK bergerak naik hanya sampai permintaan terjauh `183`, lalu langsung berbalik menuju `14`: jarak naik $= 183 - 53 = 130$; jarak balik $= 183 - 14 = 169$. Total $= 130 + 169 = 299$ silinder.",
          "wrongTraps": [
            "331: itu hasil SCAN (menyentuh ujung 199).",
            "208: salah menghitung jarak balik atau lupa salah satu ujung permintaan."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "10",
          "points": 3,
          "q": "Perusahaan ingin menyimpan database penting dengan syarat: mampu **tetap berjalan meski 2 disk rusak sekaligus** secara bersamaan, sambil tetap memanfaatkan striping untuk performa. Level **RAID** manakah yang paling tepat dipilih?",
          "options": [
            "RAID 6 (striping dengan double parity / P+Q)",
            "RAID 5 (striping dengan single distributed parity)",
            "RAID 0 (striping tanpa redundansi)",
            "RAID 1 (mirroring 2 disk)"
          ],
          "answer": 0,
          "explain": "RAID 6 menyimpan dua blok paritas independen (P+Q) per stripe sehingga tahan kegagalan hingga **2 disk sekaligus** (minimal 4 disk). RAID 5 hanya tahan 1 disk rusak; RAID 0 tidak tahan kegagalan disk sama sekali.",
          "optionExplain": [
            "Benar: RAID 6 menggunakan dual distributed parity sehingga tahan hingga 2 kegagalan disk bersamaan.",
            "Salah: RAID 5 hanya tahan 1 kegagalan disk; jika 2 disk rusak sekaligus data hilang.",
            "Salah: RAID 0 tidak punya redundansi (1 disk rusak = seluruh data hilang).",
            "Salah: RAID 1 standar (2 disk) hanya tahan 1 disk rusak."
          ]
        },
        {
          "id": 17,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Benar atau Salah: **NAS** (*Network-Attached Storage*) diakses klien melalui protokol *file-level* (seperti NFS/SMB) lewat jaringan LAN biasa, sedangkan **SAN** (*Storage-Area Network*) menyediakan akses *block-level* langsung melalui jaringan storage khusus berkecepatan tinggi.",
          "answer": true,
          "explain": "Benar! Pembeda utama: NAS = file-level (NFS/CIFS/SMB) lewat LAN; SAN = block-level (Fibre Channel/iSCSI) di jaringan penyimpanan terdedikasi sehingga bagi OS terlihat seperti disk lokal.",
          "optionExplain": {
            "true": "Benar: NAS berbasis file-level, sedangkan SAN berbasis block-level.",
            "false": "Salah: definisi file-level untuk NAS dan block-level untuk SAN sudah tepat."
          }
        },
        {
          "id": 18,
          "type": "pg",
          "bab": "11",
          "points": 3,
          "q": "Pada sistem operasi yang menggunakan dua level *open-file table* (**per-process** dan **system-wide**), informasi manakah yang disimpan di **per-process open-file table** (bukan di system-wide)?",
          "options": [
            "Current file-position pointer (posisi baca/tulis saat ini) dan hak akses (read/write) milik proses tersebut",
            "Lokasi fisik file di disk dan ukuran total file di disk",
            "Open-file count (jumlah total seluruh proses yang sedang membuka file tersebut)",
            "Superblock dan volume control block dari seluruh partisi"
          ],
          "answer": 0,
          "explain": "Per-process open-file table menyimpan informasi spesifik tiap proses (posisi pointer baca/tulis, mode akses proses itu, pointer ke entri system-wide). System-wide table menyimpan informasi independen proses (lokasi disk, ukuran file, open-file count).",
          "optionExplain": [
            "Benar: setiap proses bisa membaca posisi yang berbeda dari file yang sama, sehingga current file-position pointer wajib per-process.",
            "Salah: lokasi dan ukuran file sama untuk semua proses, jadi disimpan di system-wide open-file table.",
            "Salah: open-file count menghitung berapa proses yang membuka file, sehingga berada di system-wide table.",
            "Salah: superblock adalah struktur metadata partisi/file system, bukan entri per-process table."
          ]
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Benar atau Salah: Pada sistem UNIX, jika file asli dihapus (`rm`), **hard link** lain yang menunjuk ke file tersebut tetap bisa membaca isi file karena keduanya berbagi **inode** yang sama dan *link count* hanya berkurang 1 (data baru dihapus saat link count = 0).",
          "answer": true,
          "explain": "Benar! Hard link menunjuk langsung ke nomor inode yang sama. Menghapus satu nama hanya mengurangi reference/link count; blok data baru dibebaskan ketika link count mencapai 0 (dan tidak ada proses yang membukanya). Berbeda dengan *symbolic link* yang akan menjadi *dangling pointer*.",
          "optionExplain": {
            "true": "Benar: hard link berbagi inode, sehingga data tetap aman selama link count > 0.",
            "false": "Salah: yang rusak/dangling saat file asli dihapus adalah symbolic (soft) link, bukan hard link."
          }
        },
        {
          "id": 20,
          "type": "isian",
          "bab": "11",
          "points": 3,
          "q": "Sebuah file di UNIX memiliki izin akses simbolik `-rwxr-x--x`. Berapakah representasi **mode akses oktal** 3 digit untuk file tersebut? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "751"
          ],
          "displayAnswer": "751",
          "explain": "Pecah per 3 bit (`r=4, w=2, x=1`): Owner `rwx` $= 4+2+1 = 7$; Group `r-x` $= 4+0+1 = 5$; Others `--x` $= 0+0+1 = 1$. Gabungan oktalnya adalah `751`.",
          "wrongTraps": [
            "755: salah membaca `--x` menjadi `r-x`.",
            "754: salah mengira `x` bernilai 4 (padahal `r=4, w=2, x=1`)."
          ]
        },
        {
          "id": 21,
          "type": "pg",
          "bab": "11",
          "points": 3,
          "q": "Apa perbedaan antara **advisory file locking** dan **mandatory file locking**, serta antara **UNIX semantics** dan **Session semantics** pada konsistensi file?",
          "options": [
            "Advisory mengandalkan disiplin program untuk cek lock (UNIX default), sedangkan Mandatory dipaksa oleh OS (Windows); pada UNIX semantics perubahan langsung terlihat proses lain, sedangkan Session semantics perubahan baru terlihat setelah file di-close",
            "Mandatory hanya untuk file read-only, sedangkan Advisory untuk file write-only; pada Session semantics perubahan langsung terlihat real-time",
            "Advisory dipaksa kernel OS, sedangkan Mandatory diserahkan ke aplikasi; UNIX semantics menunda visibilitas hingga logout",
            "Keduanya identik karena semua OS modern hanya memakai mandatory lock dan immutable semantics"
          ],
          "answer": 0,
          "explain": "Advisory lock = OS menyediakan mekanisme lock, tapi proses nakal tetap bisa mengabaikannya jika tidak mengecek. Mandatory lock = OS memblokir akses yang melanggar lock. UNIX semantics = write langsung terlihat oleh proses lain yang membuka file; Session semantics (misal AFS) = perubahan baru terlihat di sesi *open* berikutnya setelah file di-*close*.",
          "optionExplain": [
            "Benar: kedua pasang konsep dijelaskan dengan tepat.",
            "Salah: definisi mandatory/advisory dan session semantics tertukar.",
            "Salah: advisory dan mandatory tertukar, dan UNIX semantics justru langsung terlihat.",
            "Salah: UNIX/Linux secara default memakai advisory locking."
          ]
        },
        {
          "id": 22,
          "type": "pg",
          "bab": "12",
          "points": 3,
          "q": "[Ordering — Lintas Pertemuan] Urutkan alur internal sistem operasi saat aplikasi memanggil `open(nama_file)` lalu `read()` pada file yang belum terbuka:<br>1. Salin struktur FCB (inode) ke *system-wide open-file table* dan buat entri baru di *per-process open-file table*.<br>2. Kembalikan *file descriptor* (indeks ke per-process table) ke aplikasi agar dapat dipakai pada pemanggilan `read()`.<br>3. Cari nama file di struktur direktori untuk menemukan FCB/inode-nya.<br>4. Saat `read(fd)` dipanggil, OS pakai indeks `fd` untuk langsung menelusuri pointer tabel ke blok data di disk tanpa mencari nama di direktori lagi.",
          "options": [
            "3 -> 1 -> 2 -> 4",
            "1 -> 3 -> 2 -> 4",
            "3 -> 2 -> 1 -> 4",
            "4 -> 3 -> 1 -> 2"
          ],
          "answer": 0,
          "explain": "Alur resmi Silberschatz: (3) cari nama di direktori -> (1) muat FCB ke system-wide table & buat entri per-process -> (2) kembalikan file descriptor (`fd`) -> (4) `read(fd)` langsung pakai `fd` ke blok data tanpa pencarian direktori ulang.",
          "optionExplain": [
            "Benar: inilah alasan utama mengapa `open()` dipisahkan dari `read()`—untuk menghindari pencarian nama direktori berulang kali.",
            "Salah: FCB tidak bisa disalin sebelum nama file dicari di direktori.",
            "Salah: file descriptor baru bisa dikembalikan setelah entri tabel open-file dibuat.",
            "Salah: `read(fd)` baru bisa dipanggil setelah `open()` selesai."
          ]
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "12",
          "points": 3,
          "q": "Suatu sistem file mengelola ruang kosong dengan **Bit Vector (Bitmap)** mengikuti konvensi resmi UAS (`bit 1 = blok kosong`, `bit 0 = blok terisi`), dengan penomoran blok dimulai dari `0`. Jika isi bit vector adalah `00101100`, berapakah **nomor blok kosong pertama** yang ditemukan? *(Tulis bilangan bulat tanpa satuan)*",
          "accepted": [
            "2"
          ],
          "displayAnswer": "2",
          "explain": "Indeks bit dari kiri (mulai 0): indeks 0=`0` (isi), indeks 1=`0` (isi), indeks 2=`1` (kosong!). Jadi blok kosong pertama adalah blok nomor `2`.",
          "wrongTraps": [
            "0: salah mengira bit `0` berarti kosong (konvensi resmi Silberschatz & kisi-kisi UAS: `1` = kosong, `0` = terisi!).",
            "3: salah karena menghitung indeks mulai dari 1 bukan 0."
          ]
        },
        {
          "id": 24,
          "type": "pg",
          "bab": "12",
          "points": 3,
          "q": "Pada metode alokasi **FAT** (*File Allocation Table*), sebuah file dimulai di blok `4`. Isi tabel FAT adalah: `FAT[4] = 9`, `FAT[9] = 2`, `FAT[2] = 7`, `FAT[7] = EOF`. Urutan blok data milik file tersebut dan keunggulan utama FAT dibanding *linked allocation* biasa adalah ...",
          "options": [
            "Blok 4 -> 9 -> 2 -> 7; random access jauh lebih cepat karena seluruh rantai pointer dapat di-cache di RAM tanpa perlu membaca tiap blok data di disk",
            "Blok 7 -> 2 -> 9 -> 4; bebas dari kebutuhan tabel di memori",
            "Blok 4 -> 5 -> 6 -> 7; tidak memerlukan pointer blok berikutnya",
            "Blok 4 -> 9 -> 2 -> 7; sepenuhnya bebas dari risiko kehilangan data jika tabel FAT rusak tanpa cadangan"
          ],
          "answer": 0,
          "explain": "Ikuti rantai dari blok awal 4: `4 -> 9 -> 2 -> 7 -> EOF`. Karena semua pointer dikumpulkan dalam satu tabel FAT (yang bisa di-cache di RAM), OS bisa langsung meloncat ke blok ke-$k$ (*random access*) tanpa seek disk di tiap blok perantara.",
          "optionExplain": [
            "Benar: urutan blok tepat dan keunggulan random access via cache FAT di RAM tepat.",
            "Salah: urutan terbalik, dan FAT justru membutuhkan tabel khusus di awal volume.",
            "Salah: blok tidak harus berurutan secara fisik pada FAT.",
            "Salah: jika FAT rusak tanpa salinan cadangan, struktur file justru hilang."
          ]
        },
        {
          "id": 25,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Benar atau Salah: **Journaling file system** (seperti ext4/NTFS) mencatat transaksi perubahan metadata ke log (*journal*) terlebih dahulu sebelum diterapkan ke struktur utama di disk, sehingga pemulihan pasca-*crash* jauh lebih cepat dan konsisten dibanding *consistency checker* penuh (`fsck`).",
          "answer": true,
          "explain": "Benar! Dengan *write-ahead logging* (journaling), saat sistem crash OS cukup me-*replay* transaksi yang sudah *committed* di journal (detik), bukan memindai seluruh isi disk dengan `fsck` (menit/jam).",
          "optionExplain": {
            "true": "Benar: journaling menjamin konsistensi metadata dan mempercepat recovery setelah crash.",
            "false": "Salah: justru tujuan utama journaling adalah mempercepat pemulihan dan mencegah korupsi metadata."
          }
        },
        {
          "id": 26,
          "type": "pg",
          "bab": "13",
          "points": 3,
          "q": "Seorang penyerang mengirim email palsu yang mengaku dari admin kampus untuk mencuri kata sandi mahasiswa (**phishing**). Pada **4 level keamanan sistem** (*Physical, Human, Operating System, Network*), serangan ini terutama mengeksploitasi level mana?",
          "options": [
            "Human (manusia / social engineering)",
            "Physical (keamanan fisik ruang server)",
            "Operating System (bug kernel dan proteksi memori)",
            "Network (penyadapan kabel fisik router)"
          ],
          "answer": 0,
          "explain": "Phishing, dumpster diving, dan social engineering menargetkan kelengahan pengguna (level **Human**), bukan kelemahan fisik gedung atau bug kernel OS.",
          "optionExplain": [
            "Benar: phishing adalah bentuk klasik social engineering pada level Human.",
            "Salah: level Physical berkaitan dengan akses fisik ke mesin/ruang server.",
            "Salah: level OS berkaitan dengan bug kernel, buffer overflow, dan izin akses sistem.",
            "Salah: meskipun email lewat jaringan, celah yang dieksploitasi adalah kepercayaan manusia."
          ]
        },
        {
          "id": 27,
          "type": "pg",
          "bab": "13",
          "points": 3,
          "q": "Mengapa sistem operasi modern menambahkan **salt** (nilai acak unik per pengguna) sebelum melakukan *hashing* pada password yang disimpan di `/etc/shadow`?",
          "options": [
            "Agar dua pengguna dengan password sama menghasilkan hash berbeda, sekaligus menggagalkan serangan precomputed dictionary / rainbow table",
            "Agar password bisa didekripsi kembali menjadi teks asli oleh administrator jika pengguna lupa",
            "Agar panjang password di database menjadi lebih pendek untuk menghemat ruang disk",
            "Untuk menggantikan fungsi sertifikat digital pada protokol HTTPS"
          ],
          "answer": 0,
          "explain": "Salt adalah string acak yang digabungkan dengan password sebelum di-hash. Hasilnya: password identik punya hash berbeda dan penyerang tidak bisa memakai satu *rainbow table* global untuk membobol seluruh database.",
          "optionExplain": [
            "Benar: inilah dua fungsi utama salt dalam penyimpanan password ter-hash.",
            "Salah: fungsi hash bersifat satu arah (irreversible), tidak bisa didekripsi kembali.",
            "Salah: salt justru menambah data yang disimpan di samping hash.",
            "Salah: salt digunakan untuk password hashing, bukan pengganti sertifikat digital CA."
          ]
        },
        {
          "id": 28,
          "type": "pg",
          "bab": "13",
          "points": 3,
          "q": "Dalam **Digital Signature** berbasis kriptografi asimetris, kunci manakah yang dipakai pengirim untuk **membuat tanda tangan**, dan kunci manakah yang dipakai penerima untuk **memverifikasinya**?",
          "options": [
            "Pengirim menandatangani hash pesan dengan PRIVATE KEY pengirim; penerima memverifikasi dengan PUBLIC KEY pengirim",
            "Pengirim menandatangani pesan dengan PUBLIC KEY penerima; penerima memverifikasi dengan PRIVATE KEY penerima",
            "Pengirim dan penerima sama-sama memakai satu kunci simetris rahasia yang identik",
            "Pengirim menandatangani dengan PUBLIC KEY pengirim; penerima memverifikasi dengan PRIVATE KEY pengirim"
          ],
          "answer": 0,
          "explain": "Digital signature bertujuan membuktikan keaslian (autentikasi & non-repudiation) serta integritas: hanya pengirim yang punya *private key*-nya untuk menandatangani hash, dan siapa pun bisa memverifikasi menggunakan *public key* pengirim. (Sebaliknya, enkripsi kerahasiaan memakai *public key* penerima!).",
          "optionExplain": [
            "Benar: private key pengirim untuk sign, public key pengirim untuk verify.",
            "Salah: itu mekanisme enkripsi kerahasiaan (confidentiality), bukan digital signature.",
            "Salah: digital signature berbasis kriptografi asimetris agar memiliki sifat non-repudiation.",
            "Salah: private key pengirim tidak boleh pernah diberikan ke penerima."
          ]
        },
        {
          "id": 29,
          "type": "bs",
          "bab": "13",
          "points": 2,
          "q": "Benar atau Salah: **Buffer overflow** terjadi ketika program menulis data melebihi kapasitas buffer di *stack* sehingga menimpa *return address* untuk menjalankan kode penyerang, sedangkan **ransomware** adalah malware yang mengenkripsi file korban dan meminta tebusan untuk kunci dekripsinya.",
          "answer": true,
          "explain": "Benar! Keduanya adalah definisi standar serangan keamanan di Bab Security: stack buffer overflow membajak alur eksekusi lewat return address, dan ransomware menyandera data lewat enkripsi.",
          "optionExplain": {
            "true": "Benar: definisi buffer overflow dan ransomware keduanya tepat.",
            "false": "Salah: kedua definisi tersebut sudah sesuai dengan materi Security."
          }
        },
        {
          "id": 30,
          "type": "pg",
          "bab": "14",
          "points": 3,
          "q": "Apa perbedaan mendasar antara **Hypervisor Tipe 1 (*bare-metal*)** dan **Hypervisor Tipe 2 (*hosted*)**?",
          "options": [
            "Tipe 1 berjalan langsung di atas perangkat keras fisik tanpa Host OS (contoh: VMware ESXi, KVM/Xen) sehingga performa tinggi untuk server/data center; Tipe 2 berjalan sebagai aplikasi di atas Host OS (contoh: VirtualBox, VMware Workstation)",
            "Tipe 1 hanya bisa menjalankan 1 VM dalam satu waktu, sedangkan Tipe 2 bisa menjalankan ratusan VM",
            "Tipe 1 berjalan di atas Windows/macOS, sedangkan Tipe 2 berjalan langsung di atas CPU tanpa OS",
            "Tipe 2 tidak membutuhkan file virtual disk sedangkan Tipe 1 selalu membutuhkan dual-boot"
          ],
          "answer": 0,
          "explain": "Hypervisor Tipe 1 (bare-metal) terpasang langsung di hardware tanpa lapisan Host OS sehingga overhead rendah dan jadi standar data center. Tipe 2 (hosted) berjalan di atas Host OS (Windows/Linux/macOS), cocok untuk desktop/lab belajar.",
          "optionExplain": [
            "Benar: perbedaan arsitektur, contoh, dan kasus penggunaan Tipe 1 vs Tipe 2 tepat.",
            "Salah: justru Tipe 1 dipakai untuk konsolidasi puluhan hingga ratusan VM per host fisik.",
            "Salah: definisi Tipe 1 dan Tipe 2 tertukar.",
            "Salah: kedua tipe hypervisor sama-sama menyimpan VM dalam sekumpulan file (konfigurasi, virtual disk, BIOS, snapshot)."
          ]
        },
        {
          "id": 31,
          "type": "pg",
          "bab": "14",
          "points": 3,
          "q": "Dalam konsep **\"four food groups\"** virtualisasi (CPU, Memori, Jaringan, Storage), pasangan komponen virtual dengan kategorinya yang **PALING TEPAT** adalah ...",
          "options": [
            "CPU: vCPU & rightsizing | Memori: oversubscription, thin provisioning, reklamasi memori, reservation | Jaringan: vNIC, vSwitch, VLAN, uplink | Storage: vSCSI, virtual disk, shared storage",
            "CPU: vSwitch & VLAN | Memori: vSCSI & shared storage | Jaringan: vCPU & rightsizing | Storage: ballooning & memory reservation",
            "CPU: thin provisioning & uplink | Memori: vNIC & VLAN | Jaringan: virtual disk & vSCSI | Storage: vCPU & oversubscription",
            "CPU: shared storage | Memori: vSwitch | Jaringan: rightsizing | Storage: memory reservation"
          ],
          "answer": 0,
          "explain": "Empat kelompok sumber daya (\"four food groups\") virtualisasi adalah: (1) CPU (`vCPU`, `rightsizing`), (2) Memori (`oversubscription`, `thin provisioning`, `reklamasi memori`, `memory reservation`), (3) Jaringan (`vNIC`, `vSwitch`, `VLAN`, `uplink`), dan (4) Storage (`vSCSI`, `virtual disk`, `shared storage`).",
          "optionExplain": [
            "Benar: seluruh 4 kategori dan komponennya cocok 100% dengan materi P14 Virtualization.",
            "Salah: komponen keempat kategori tertukar acak.",
            "Salah: thin provisioning/uplink bukan komponen CPU, vNIC bukan memori.",
            "Salah: semua pasangan terbalik."
          ]
        },
        {
          "id": 32,
          "type": "pg",
          "bab": "14",
          "points": 3,
          "q": "Pada virtualisasi memori, apa yang dimaksud dengan **memory oversubscription** dan **memory reservation**?",
          "options": [
            "Oversubscription = total RAM yang dialokasikan ke semua VM melebihi RAM fisik host (karena tidak semua VM memakai 100% RAM sekaligus, dibantu reklamasi memori); Reservation = jaminan jumlah RAM fisik minimum yang pasti disediakan untuk VM penting",
            "Oversubscription = membatasi total RAM VM di bawah 50% RAM fisik; Reservation = menghapus RAM VM saat idle",
            "Oversubscription = memindahkan file virtual disk ke cloud; Reservation = menyambungkan vNIC ke uplink fisik",
            "Keduanya berarti mematikan VM secara paksa setiap kali penggunaan CPU melebihi 80%"
          ],
          "answer": 0,
          "explain": "Oversubscription (overcommitment) memanfaatkan fakta bahwa VM jarang memakai seluruh RAM-nya sekaligus sehingga konsolidasi lebih padat (didukung *thin provisioning* & *reklamasi memori* seperti ballooning/swapping). *Memory reservation* menjamin VM kritis selalu mendapat porsi RAM fisik minimum.",
          "optionExplain": [
            "Benar: definisi oversubscription dan reservation akurat.",
            "Salah: oversubscription justru mengalokasikan total > kapasitas fisik.",
            "Salah: itu bukan konsep memori (itu storage & jaringan).",
            "Salah: tidak ada kaitannya dengan mematikan VM paksa."
          ]
        },
        {
          "id": 33,
          "type": "pg",
          "bab": "14",
          "points": 3,
          "q": "[Ordering — Lintas Pertemuan] Urutkan tahapan **Live Migration (vMotion)** untuk memindahkan VM yang sedang menyala dari Host A ke Host B tanpa *downtime* terasa:<br>1. Jeda (*quiesce/stun*) VM sangat singkat di Host A, salin sisa halaman memori yang berubah (*dirty pages*) + status CPU/register terakhir ke Host B.<br>2. Pastikan prasyarat terpenuhi (kedua host terhubung ke *shared storage* yang sama, jaringan/vSwitch & CPU kompatibel) lalu mulai salin isi RAM VM secara iteratif saat VM tetap jalan di Host A.<br>3. Lanjutkan eksekusi VM di Host B, perbarui tabel jaringan (ARP/switch) agar trafik masuk ke Host B, lalu bebaskan memori VM di Host A.<br>4. Selama penyalinan iteratif, hypervisor melacak halaman memori yang dimodifikasi (*dirty page bitmap*) dan mengirim ulang hanya halaman yang berubah.",
          "options": [
            "2 -> 4 -> 1 -> 3",
            "1 -> 2 -> 4 -> 3",
            "2 -> 1 -> 4 -> 3",
            "3 -> 2 -> 4 -> 1"
          ],
          "answer": 0,
          "explain": "Alur Live Migration (vMotion): (2) cek prasyarat (shared storage, jaringan, CPU) & mulai pre-copy RAM sambil VM tetap hidup -> (4) salin iteratif dirty pages sampai sisa sangat kecil -> (1) stun singkat, transfer sisa dirty pages + state CPU -> (3) resume VM di Host B, update jaringan, hapus state di Host A.",
          "optionExplain": [
            "Benar: urutan standar pre-copy live migration (vMotion) sehingga virtual disk tidak perlu dipindah (pakai shared storage).",
            "Salah: VM tidak di-stun di awal; penyalinan awal dilakukan saat VM masih berjalan.",
            "Salah: pelacakan & penyalinan iteratif dirty pages terjadi sebelum stun singkat terakhir.",
            "Salah: VM baru dilanjutkan di Host B setelah seluruh state selesai ditransfer."
          ]
        },
        {
          "id": 34,
          "type": "pg",
          "bab": "14",
          "points": 3,
          "q": "Apa fungsi utama **DRS** (*Distributed Resource Scheduler*) pada klaster server virtualisasi, dan mengapa **shared storage** menjadi prasyarat penting bagi vMotion & DRS?",
          "options": [
            "DRS memantau beban CPU/RAM antar host fisik dan otomatis memindahkan VM lewat vMotion agar beban seimbang; shared storage wajib agar file virtual disk tidak perlu ikut disalin (cukup memindahkan live state RAM/CPU)",
            "DRS bertugas mengenkripsi password user di Linux; shared storage dipakai untuk menggantikan CPU fisik",
            "DRS mematikan seluruh VM saat malam hari; shared storage hanya diperlukan untuk Hypervisor Tipe 2",
            "DRS hanya digunakan untuk mengubah ukuran layar monitor VM; shared storage opsional untuk vMotion standar"
          ],
          "answer": 0,
          "explain": "DRS melakukan *automated load balancing* lintas host dalam klaster dengan memanfaatkan vMotion secara otomatis. Karena file virtual disk berada di *shared storage* yang bisa diakses Host A maupun Host B, vMotion hanya perlu memindahkan *live state* (RAM + state CPU) sehingga migrasi sangat cepat tanpa downtime.",
          "optionExplain": [
            "Benar: DRS = penyeimbang beban otomatis berbasis vMotion; shared storage menghindari penyalinan disk besar.",
            "Salah: DRS tidak berhubungan dengan enkripsi password.",
            "Salah: DRS dan shared storage adalah fitur enterprise klaster Tipe 1.",
            "Salah: shared storage adalah prasyarat kunci vMotion standar."
          ]
        },
        {
          "id": 35,
          "type": "bs",
          "bab": "14",
          "points": 2,
          "q": "Benar atau Salah: Setelah melakukan konversi **P2V** (*Physical-to-Virtual*), administrator sebaiknya melakukan **rightsizing** (menyesuaikan jumlah vCPU dan RAM sesuai kebutuhan nyata beban kerja), karena server fisik lama sering kali *over-provisioned* dan memberi vCPU berlebih pada VM justru bisa menurunkan performa penjadwalan hypervisor.",
          "answer": true,
          "explain": "Benar! Server fisik biasanya dibeli dengan spesifikasi jauh di atas pemakaian rata-rata (utilisasi 10–15%). Setelah P2V, jika spesifikasi fisik langsung disalin mentah-mentah ke VM, sumber daya terbuang dan terlalu banyak vCPU dapat menimbulkan *CPU ready time* (antre jadwal di hypervisor). Maka wajib dilakukan **rightsizing**.",
          "optionExplain": {
            "true": "Benar: rightsizing pasca-P2V adalah praktik wajib agar konsolidasi efisien dan performa vCPU optimal.",
            "false": "Salah: menyalin spesifikasi server fisik yang over-provisioned secara mentah justru memboroskan host dan memperlambat penjadwalan vCPU."
          }
        }
      ]
    },
    {
      "id": "so-kuliah-p4",
      "title": "Paket 4: Simulasi Realistis UAS SO (35 Soal · 100 Menit · 5 Tipe Resmi)",
      "subtitle": "Persis Kisi-Kisi KOM1313 • PG + PG Multi-Jawaban (Penalti!) + Menjodohkan + Mengurutkan + Isian + 2 Soal Panjang (8–10 mnt)",
      "durationSec": 6000,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Sebuah proses memiliki `base = 120000` dan `limit = 45000`. Jika proses mencoba mengakses alamat fisik `165000`, apa yang terjadi?",
          "options": [
            "Terjadi trap addressing error karena batas atas eksklusif (< base + limit = 165000)",
            "Akses berhasil karena 165000 tepat sama dengan base + limit",
            "MMU otomatis menambah limit register menjadi 45001",
            "OS memindahkan proses ke swap space tanpa error"
          ],
          "answer": 0,
          "explain": "Syarat proteksi memori adalah `base <= alamat < base + limit`. Karena `120000 + 45000 = 165000` bersifat eksklusif, alamat legal maksimal adalah `164999`, sehingga `165000` memicu trap addressing error.",
          "optionExplain": [
            "Benar: batas atas `< base + limit` berarti 165000 sudah di luar area legal.",
            "Salah: 165000 adalah byte ke-45001 (indeks mulai 0).",
            "Salah: MMU tidak boleh memperbesar limit tanpa izin OS.",
            "Salah: pelanggaran memori langsung memicu trap/segfault."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Perbedaan utama antara **Dynamic Loading** dan **Dynamic Linking** adalah ...",
          "options": [
            "Dynamic loading memuat rutin/fungsi ke RAM hanya saat dipanggil; dynamic linking menunda penautan library bersama (.dll/.so) sampai runtime dengan bantuan stub",
            "Dynamic loading khusus untuk Windows, sedangkan dynamic linking khusus untuk Linux",
            "Dynamic loading membutuhkan MMU, sedangkan dynamic linking hanya bisa dilakukan saat compile time",
            "Dynamic linking menyalin seluruh kode library ke dalam file executable agar ukuran file makin besar"
          ],
          "answer": 0,
          "explain": "Dynamic loading = hemat RAM karena rutin jarang dipakai (misal error handler) hanya dimuat jika dipanggil. Dynamic linking = beberapa proses berbagi 1 salinan library bersama di memori via *stub* saat runtime.",
          "optionExplain": [
            "Benar: definisi akurat keduanya sesuai Bab Main Memory.",
            "Salah: keduanya ada di Windows maupun Linux.",
            "Salah: dynamic linking terjadi saat runtime, bukan compile time.",
            "Salah: menyalin library ke executable adalah *static linking*."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Fenomena **Belady's Anomaly** (jumlah *page fault* justru meningkat ketika jumlah frame RAM ditambah) dapat terjadi pada algoritma penggantian halaman ...",
          "options": [
            "FIFO",
            "LRU",
            "OPT (Optimal)",
            "Semua algoritma berbasis stack"
          ],
          "answer": 0,
          "explain": "FIFO bukan *stack algorithm*, sehingga pada reference string tertentu (misal `1,2,3,4,1,2,5,1,2,3,4,5`), 3 frame memberi 9 fault sedangkan 4 frame justru memberi 10 fault. LRU dan OPT bebas Belady's Anomaly.",
          "optionExplain": [
            "Benar: FIFO terkenal rentan terhadap Belady's Anomaly.",
            "Salah: LRU adalah stack algorithm sehingga bebas Belady.",
            "Salah: OPT adalah stack algorithm sehingga bebas Belady.",
            "Salah: sifat stack justru menjamin bebas Belady's Anomaly."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Indikator utama sistem sedang mengalami **thrashing** pada memori virtual adalah ...",
          "options": [
            "Utilisasi CPU anjlok drastis sementara aktivitas paging I/O disk melonjak sangat tinggi",
            "Utilisasi CPU 100% dan tidak ada page fault sama sekali",
            "Semua frame RAM dalam keadaan kosong dan tidak terpakai",
            "TLB hit ratio mencapai 99,9%"
          ],
          "answer": 0,
          "explain": "Saat thrashing, total working set melebihi frame tersedia ($\\sum WSS_i > m$), sehingga proses lebih banyak menghabiskan waktu untuk paging daripada eksekusi instruksi di CPU.",
          "optionExplain": [
            "Benar: ciri khas thrashing adalah CPU menganggur menunggu paging disk terus-menerus.",
            "Salah: jika 0 page fault maka performa memori optimal.",
            "Salah: thrashing terjadi karena RAM justru kekurangan frame bebas.",
            "Salah: TLB hit tinggi menandakan akses memori cepat."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Pada media **NVM / SSD (NAND Flash)**, mengapa data tidak bisa langsung ditimpa (*overwrite*) di tempat yang sama seperti pada HDD?",
          "options": [
            "Karena NAND flash ditulis per halaman (page), tetapi hanya bisa dihapus per blok (block) yang jauh lebih besar sebelum ditulis ulang",
            "Karena SSD memiliki lengan mekanis yang harus kembali ke silinder 0",
            "Karena SSD tidak mendukung akses acak (random access)",
            "Karena SSD hanya bisa ditulis sekali seumur hidup (read-only)"
          ],
          "answer": 0,
          "explain": "Karakteristik dasar NAND Flash: tulis = per *page* (misal 4 KB), hapus = per *block* (puluhan/ratusan page). Itulah sebabnya FTL butuh *garbage collection*, *wear leveling*, dan perintah `TRIM`.",
          "optionExplain": [
            "Benar: asimetri unit tulis (page) vs hapus (block) adalah sifat kunci NAND flash.",
            "Salah: SSD tidak punya komponen mekanis.",
            "Salah: SSD sangat cepat di random access.",
            "Salah: SSD bisa ditulis berkali-kali meski ada batas siklus tulis (wear leveling)."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Sebuah server database butuh performa baca/tulis tinggi sekaligus tahan kerusakan minimal 1 disk di setiap pasangan mirror. Level RAID mana yang menggabungkan **mirroring dulu baru striping**?",
          "options": [
            "RAID 10 (1+0)",
            "RAID 0",
            "RAID 5",
            "RAID 6"
          ],
          "answer": 0,
          "explain": "RAID 10 (RAID 1+0) membuat pasangan mirror (RAID 1) terlebih dahulu lalu men-stripe data di atas pasangan mirror tersebut (minimal 4 disk). Cepat dan sangat andal untuk database.",
          "optionExplain": [
            "Benar: RAID 10 = mirror + stripe.",
            "Salah: RAID 0 tidak punya redundansi.",
            "Salah: RAID 5 pakai single parity, bukan mirror.",
            "Salah: RAID 6 pakai dual parity, bukan mirror."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Agar beberapa pengguna dapat berbagi akses ke file yang sama tanpa menimbulkan *infinite loop* saat penelusuran direktori, struktur direktori yang tepat adalah ...",
          "options": [
            "Acyclic-Graph Directory",
            "Single-Level Directory",
            "Two-Level Directory",
            "General Graph Directory tanpa garbage collection"
          ],
          "answer": 0,
          "explain": "Acyclic-Graph Directory memperbolehkan berbagi file/subdirektori (via hard link/symlink) sambil melarang siklus (cycle) agar traversal tidak terjebak loop tak hingga.",
          "optionExplain": [
            "Benar: acyclic-graph mendukung file sharing sekaligus bebas siklus.",
            "Salah: single-level tidak punya folder dan rawan bentrok nama.",
            "Salah: two-level memisahkan user sehingga sulit berbagi file.",
            "Salah: general graph mengizinkan siklus sehingga rawan infinite loop."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Pada **UNIX consistency semantics**, jika Proses A menulis data baru ke file yang juga sedang dibuka oleh Proses B, kapan perubahan tersebut terlihat oleh Proses B?",
          "options": [
            "Langsung terlihat segera setelah operasi write selesai",
            "Baru terlihat setelah Proses A menutup (close) file dan Proses B membuka ulang",
            "Baru terlihat setelah komputer di-restart",
            "Tidak pernah terlihat karena file otomatis dikunci permanen"
          ],
          "answer": 0,
          "explain": "UNIX semantics menjamin perubahan oleh satu proses langsung terlihat oleh proses lain yang membuka file yang sama. (Sebaliknya, Session semantics seperti AFS baru terlihat setelah `close()`).",
          "optionExplain": [
            "Benar: ciri khas UNIX semantics adalah visibilitas instan.",
            "Salah: itu adalah Session semantics (AFS).",
            "Salah: tidak perlu restart.",
            "Salah: UNIX default memakai advisory locking, bukan kunci permanen."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Apa fungsi utama **Unified Buffer Cache** pada sistem operasi modern?",
          "options": [
            "Menggunakan satu cache halaman bersama untuk memory-mapped I/O dan sistem file agar tidak terjadi double caching di RAM",
            "Menghapus seluruh cache disk agar data langsung ditulis ke HDD",
            "Menggantikan peran tabel FAT di flashdisk",
            "Menyimpan salinan password user dalam bentuk plaintext"
          ],
          "answer": 0,
          "explain": "Tanpa unified buffer cache, file yang diakses lewat `read()` dan `mmap()` bisa tersimpan dua kali di RAM (*double caching*) dan berisiko tidak konsisten.",
          "optionExplain": [
            "Benar: satu page cache terpadu menghindari pemborosan RAM dan inkonsistensi data.",
            "Salah: justru memanfaatkan cache secara efisien.",
            "Salah: bukan pengganti tabel alokasi disk.",
            "Salah: tidak ada kaitan dengan password."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Seorang penyerang menyisipkan dirinya secara diam-diam di antara komunikasi klien dan server untuk menyadap serta memodifikasi pesan tanpa disadari kedua pihak. Serangan ini disebut ...",
          "options": [
            "Man-in-the-Middle (MITM)",
            "Denial of Service (DoS)",
            "Buffer Overflow",
            "Ransomware"
          ],
          "answer": 0,
          "explain": "MITM mencegat dan memanipulasi lalu lintas di tengah jalur komunikasi. Pertahanan utamanya adalah enkripsi TLS + verifikasi **sertifikat digital** yang ditandatangani CA terpercaya.",
          "optionExplain": [
            "Benar: definisi klasik Man-in-the-Middle.",
            "Salah: DoS membanjiri layanan agar tidak bisa diakses.",
            "Salah: buffer overflow menimpa memori stack program.",
            "Salah: ransomware mengenkripsi file korban untuk tebusan."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Manfaat utama **decoupling** (pemisahan OS/aplikasi dari perangkat keras fisik) pada virtualisasi adalah ...",
          "options": [
            "VM dikemas sebagai kumpulan file independen sehingga mudah dipindahkan (vMotion), dicadangkan (snapshot), dan dikonsolidasi ke berbagai host fisik tanpa reinstall OS",
            "VM hanya bisa berjalan pada satu merek motherboard yang sama persis",
            "Satu server fisik hanya boleh menjalankan maksimal satu VM",
            "Menghapus kebutuhan akan hypervisor dan storage"
          ],
          "answer": 0,
          "explain": "Decoupling memutus ketergantungan OS tamu pada hardware fisik tertentu: seluruh VM hanyalah kumpulan file (konfigurasi, virtual disk, BIOS, snapshot) sehingga portabel dan mudah dikonsolidasi.",
          "optionExplain": [
            "Benar: decoupling adalah fondasi portabilitas, konsolidasi, dan live migration VM.",
            "Salah: justru kebalikannya—melepas ketergantungan merek hardware.",
            "Salah: virtualisasi memungkinkan konsolidasi banyak VM dalam 1 host.",
            "Salah: hypervisor tetap dibutuhkan sebagai perantara."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "estMin": "~1 mnt",
          "q": "Manakah yang merupakan **Hypervisor Tipe 1 (*bare-metal*)** yang berjalan langsung di atas perangkat keras fisik server?",
          "options": [
            "VMware ESXi dan Microsoft Hyper-V / Xen",
            "Oracle VirtualBox di atas Windows",
            "VMware Workstation di atas Ubuntu Desktop",
            "Parallels Desktop di atas macOS"
          ],
          "answer": 0,
          "explain": "Hypervisor Tipe 1 (bare-metal) seperti VMware ESXi, Xen, dan Hyper-V langsung mengontrol hardware tanpa Host OS. VirtualBox, VMware Workstation, dan Parallels adalah Tipe 2 (*hosted*).",
          "optionExplain": [
            "Benar: ESXi/Xen/Hyper-V adalah contoh klasik Tipe 1.",
            "Salah: VirtualBox adalah Tipe 2 (hosted).",
            "Salah: VMware Workstation adalah Tipe 2 (hosted).",
            "Salah: Parallels Desktop adalah Tipe 2 (hosted)."
          ]
        },
        {
          "id": 13,
          "type": "multi",
          "bab": "08",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "Pilih **SEMUA** pernyataan yang **BENAR** mengenai dampak ukuran *page* dan struktur *page table* pada manajemen memori:",
          "options": [
            "Memperbesar ukuran page akan memperkecil ukuran page table, tetapi cenderung meningkatkan fragmentasi internal",
            "Inverted Page Table menyimpan satu entri per frame memori fisik sehingga hemat RAM, tetapi mempersulit shared memory",
            "Memperbesar ukuran page akan menghilangkan seluruh fragmentasi internal secara total",
            "Hierarchical (multi-level) page table membantu menghemat ruang RAM karena bagian page table yang tidak dipakai tidak perlu dialokasikan"
          ],
          "answers": [
            0,
            1,
            3
          ],
          "explain": "A benar (page besar = jumlah entri sedikit, tapi sisa di halaman terakhir rata-rata setengah ukuran page makin besar). B benar (1 entri per frame fisik). C salah (justru memperbesar fragmentasi internal). D benar (multi-level paging hanya mengalokasikan sub-tabel yang dipakai)."
        },
        {
          "id": 14,
          "type": "multi",
          "bab": "09",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "Pilih **SEMUA** pernyataan yang **BENAR** mengenai Virtual Memory & Alokasi Memori Kernel:",
          "options": [
            "Global page replacement dapat menghasilkan throughput sistem lebih tinggi, tetapi satu proses yang rakus bisa memicu thrashing pada proses lain",
            "Slab Allocator mengalokasikan objek kernel dari cache berukuran tetap sehingga praktis bebas fragmentasi internal dan alokasinya sangat cepat",
            "Buddy System sepenuhnya bebas dari fragmentasi internal karena selalu mengalokasikan ukuran tepat sesuai permintaan",
            "Pada Second-Chance (Clock) replacement, halaman dengan reference bit = 1 diberi kesempatan kedua (bit di-reset jadi 0) sebelum digeser"
          ],
          "answers": [
            0,
            1,
            3
          ],
          "explain": "A, B, dan D benar. C salah karena Buddy System membulatkan permintaan ke pangkat dua ($2^k$) terdekat (misal minta 35 KB diberi 64 KB -> sisa 29 KB fragmentasi internal!)."
        },
        {
          "id": 15,
          "type": "multi",
          "bab": "13",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "Pilih **SEMUA** pernyataan yang **BENAR** mengenai Kriptografi, Hash, dan Autentikasi:",
          "options": [
            "Untuk mengirim pesan rahasia dengan kriptografi asimetris, pengirim mengenkripsi menggunakan PUBLIC KEY penerima",
            "Untuk membuat tanda tangan digital (digital signature), pengirim mengenkripsi hash pesan menggunakan PRIVATE KEY pengirim",
            "Penambahan salt acak unik per pengguna sebelum hashing mencegah dua password sama memiliki hash identik dan menggagalkan rainbow table",
            "Autentikasi dua faktor (2FA) cukup dicapai dengan meminta pengguna mengetik dua password yang berbeda sekaligus"
          ],
          "answers": [
            0,
            1,
            2
          ],
          "explain": "A, B, dan C benar. D salah karena dua password tetap berasal dari 1 kategori faktor yang sama (*something you know*); 2FA wajib menggabungkan 2 kategori berbeda (misal password + OTP HP / biometrik)."
        },
        {
          "id": 16,
          "type": "multi",
          "bab": "14",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "Pilih **SEMUA** pernyataan yang **BENAR** mengenai pengelolaan CPU & Memori pada Virtualization (P14):",
          "options": [
            "Memory oversubscription memungkinkan total alokasi RAM semua VM melebihi RAM fisik host karena tidak semua VM memakai 100% RAM secara bersamaan",
            "Memory reservation menjamin jumlah RAM fisik minimum yang pasti tersedia untuk VM kritis meskipun host sedang padat",
            "Memberi jumlah vCPU jauh melebihi kebutuhan nyata (over-provisioning) pasca konversi P2V selalu membuat VM berjalan makin cepat tanpa efek samping",
            "Rightsizing pasca konversi P2V menyesuaikan vCPU dan RAM sesuai beban aktual agar konsolidasi efisien dan tidak menimbulkan antrean jadwal CPU (CPU ready time)"
          ],
          "answers": [
            0,
            1,
            3
          ],
          "explain": "A, B, dan D benar. C salah karena memberi vCPU berlebih justru menyulitkan hypervisor menjadwalkan semua vCPU secara serentak (*co-scheduling / CPU ready time*) sehingga performa bisa turun."
        },
        {
          "id": 17,
          "type": "match",
          "bab": "14",
          "points": 4,
          "estMin": "~2–3 mnt",
          "q": "Jodohkan setiap komponen virtualisasi (**Four Food Groups & Klaster VM**) di sebelah kiri dengan fungsi yang paling tepat di sebelah kanan:",
          "pairs": [
            {
              "left": "vNIC",
              "right": "Antarmuka kartu jaringan virtual di dalam Guest VM"
            },
            {
              "left": "vSwitch",
              "right": "Switch virtual di hypervisor yang menghubungkan antar-VM dan ke uplink fisik"
            },
            {
              "left": "vSCSI",
              "right": "Pengontrol penyimpanan virtual yang menghubungkan VM ke virtual disk"
            },
            {
              "left": "DRS (Distributed Resource Scheduler)",
              "right": "Penyeimbang beban CPU/RAM otomatis lintas host klaster menggunakan vMotion"
            }
          ],
          "choices": [
            "Pengontrol penyimpanan virtual yang menghubungkan VM ke virtual disk",
            "Penyeimbang beban CPU/RAM otomatis lintas host klaster menggunakan vMotion",
            "Antarmuka kartu jaringan virtual di dalam Guest VM",
            "Switch virtual di hypervisor yang menghubungkan antar-VM dan ke uplink fisik"
          ],
          "explain": "Jalur jaringan VM: `Guest OS -> vNIC -> vSwitch (VLAN) -> Uplink fisik`. Jalur storage VM: `Guest OS -> vSCSI -> Virtual Disk -> Shared Storage`. DRS otomatis memindahkan VM via vMotion saat beban host tidak seimbang."
        },
        {
          "id": 18,
          "type": "match",
          "bab": "12",
          "points": 4,
          "estMin": "~2–3 mnt",
          "q": "Jodohkan metode alokasi / fitur **File System Implementation** berikut dengan karakteristik atau risikonya yang tepat:",
          "pairs": [
            {
              "left": "Contiguous Allocation",
              "right": "Akses direct sangat cepat, tetapi rawan fragmentasi eksternal & file sulit membesar"
            },
            {
              "left": "Linked Allocation (tanpa FAT)",
              "right": "Bebas fragmentasi eksternal, tetapi random access lambat & 1 pointer rusak memutus sisa file"
            },
            {
              "left": "Indexed Allocation",
              "right": "Menyimpan semua nomor blok file di satu index block sehingga mendukung direct access tanpa frag eksternal"
            },
            {
              "left": "Journaling File System",
              "right": "Mencatat transaksi metadata ke log lebih dulu agar pemulihan pasca-crash cepat dan konsisten"
            }
          ],
          "choices": [
            "Mencatat transaksi metadata ke log lebih dulu agar pemulihan pasca-crash cepat dan konsisten",
            "Akses direct sangat cepat, tetapi rawan fragmentasi eksternal & file sulit membesar",
            "Menyimpan semua nomor blok file di satu index block sehingga mendukung direct access tanpa frag eksternal",
            "Bebas fragmentasi eksternal, tetapi random access lambat & 1 pointer rusak memutus sisa file"
          ],
          "explain": "Contiguous cepat tapi fragmentasi eksternal; Linked biasa rawan putus pointer & lambat random access; Indexed kumpulkan semua pointer di 1 index block; Journaling catat transaksi metadata ke log untuk recovery cepat."
        },
        {
          "id": 19,
          "type": "match",
          "bab": "13",
          "points": 4,
          "estMin": "~2–3 mnt",
          "q": "Jodohkan jenis ancaman keamanan (**Security & Protection**) berikut dengan mekanisme serangannya:",
          "pairs": [
            {
              "left": "Trojan Horse",
              "right": "Program berbahaya yang menyamar sebagai aplikasi sah agar dijalankan korban"
            },
            {
              "left": "Buffer Overflow",
              "right": "Menulis data melebihi kapasitas array di stack untuk menimpa return address"
            },
            {
              "left": "Ransomware",
              "right": "Mengenkripsi file korban lalu meminta tebusan untuk kunci dekripsi"
            },
            {
              "left": "Port Scanning",
              "right": "Memindai port TCP/UDP terbuka pada target untuk memetakan layanan rentan"
            }
          ],
          "choices": [
            "Mengenkripsi file korban lalu meminta tebusan untuk kunci dekripsi",
            "Memindai port TCP/UDP terbuka pada target untuk memetakan layanan rentan",
            "Program berbahaya yang menyamar sebagai aplikasi sah agar dijalankan korban",
            "Menulis data melebihi kapasitas array di stack untuk menimpa return address"
          ],
          "explain": "Keempat ancaman ini wajib dibedakan di P13: Trojan menyamar, Buffer Overflow menimpa return address di stack, Ransomware mengenkripsi file untuk tebusan, Port Scanning memetakan port terbuka."
        },
        {
          "id": 20,
          "type": "order",
          "bab": "08",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "[Lintas Pertemuan] Urutkan mekanisme **translasi alamat paging dengan TLB saat terjadi TLB miss** dari langkah pertama hingga terakhir:",
          "steps": [
            "CPU menghasilkan alamat logis (p, d) lalu mencari nomor halaman p di TLB (tidak ditemukan / miss).",
            "MMU mengakses Page Table di memori utama menggunakan indeks p untuk memperoleh nomor frame f.",
            "Pasangan (p, f) dimasukkan ke dalam TLB untuk mempercepat akses berikutnya.",
            "Nomor frame f digabung dengan offset d untuk mengakses data pada alamat fisik di memori utama."
          ],
          "initialOrder": [
            2,
            0,
            3,
            1
          ],
          "correctOrder": [
            0,
            1,
            2,
            3
          ],
          "explain": "Saat TLB miss: cek TLB (miss) -> ambil frame f dari Page Table di RAM -> perbarui TLB dengan (p, f) -> gabungkan (f, d) dan akses data di RAM."
        },
        {
          "id": 21,
          "type": "order",
          "bab": "09",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "[Lintas Pertemuan] Urutkan langkah **penanganan Page Fault** pada *demand paging* dari awal hingga instruksi selesai:",
          "steps": [
            "CPU mengakses halaman dengan bit valid-invalid = i (invalid) sehingga memicu trap ke sistem operasi.",
            "OS memeriksa tabel internal PCB untuk memastikan alamat legal (hanya belum ada di RAM).",
            "OS mencari frame kosong dan membaca halaman yang diminta dari backing store (disk) ke frame tersebut.",
            "OS memperbarui Page Table (bit menjadi v + nomor frame) lalu me-restart instruksi yang terhenti."
          ],
          "initialOrder": [
            3,
            1,
            0,
            2
          ],
          "correctOrder": [
            0,
            1,
            2,
            3
          ],
          "explain": "Urutan baku Silberschatz: bit invalid picu trap -> cek tabel internal legal/ilegal -> cari frame kosong & baca dari disk -> update page table jadi valid & restart instruksi."
        },
        {
          "id": 22,
          "type": "order",
          "bab": "12",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "[Lintas Pertemuan] Urutkan alur **operasi file `open()` diikuti `read()`** pada sistem file:",
          "steps": [
            "Aplikasi memanggil open(nama_file), lalu OS mencari nama file di struktur direktori untuk menemukan FCB/inode.",
            "OS menyalin FCB ke system-wide open-file table dan membuat entri baru di per-process open-file table.",
            "OS mengembalikan file descriptor (fd) sebagai indeks tabel ke proses pemanggil.",
            "Saat aplikasi memanggil read(fd), OS langsung menelusuri pointer via fd menuju blok data tanpa mencari di direktori lagi."
          ],
          "initialOrder": [
            1,
            3,
            0,
            2
          ],
          "correctOrder": [
            0,
            1,
            2,
            3
          ],
          "explain": "open() mencari direktori sekali saja -> memuat FCB ke tabel open-file -> mengembalikan fd -> read(fd) langsung akses blok data lewat fd."
        },
        {
          "id": 23,
          "type": "order",
          "bab": "14",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "[Lintas Pertemuan] Urutkan tahapan **Live Migration (vMotion)** dari Host A ke Host B tanpa downtime terasa:",
          "steps": [
            "Verifikasi prasyarat (shared storage, jaringan vSwitch & CPU kompatibel) lalu mulai pre-copy isi RAM VM ke Host B saat VM tetap berjalan di Host A.",
            "Lacak halaman RAM yang berubah (dirty pages) dan kirim ulang secara iteratif hingga sisa perubahan sangat kecil.",
            "Jeda singkat (quiesce/stun) VM di Host A, kirim sisa dirty pages terakhir beserta status CPU/register ke Host B.",
            "Lanjutkan (resume) eksekusi VM di Host B, perbarui jaringan (ARP/switch), lalu bebaskan memori VM di Host A."
          ],
          "initialOrder": [
            2,
            3,
            0,
            1
          ],
          "correctOrder": [
            0,
            1,
            2,
            3
          ],
          "explain": "Pre-copy vMotion: cek prasyarat & salin awal RAM sambil jalan -> salin iteratif dirty pages -> stun singkat kirim sisa state terakhir -> resume di Host B & bersihkan Host A."
        },
        {
          "id": 24,
          "type": "pg",
          "bab": "14",
          "points": 3,
          "estMin": "~2–3 mnt",
          "q": "Admin ingin melakukan maintenance Host A dengan memindahkan VM yang sedang aktif ke Host B memakai **vMotion**, tetapi migrasi **GAGAL**. Setelah dicek, file virtual disk VM ternyata masih tersimpan di **local hard disk Host A** (bukan shared storage). Apa penyebab kegagalan dan solusi paling tepat?",
          "options": [
            "vMotion standar mensyaratkan shared storage yang dapat diakses Host A & Host B agar virtual disk tidak perlu ikut dipindahkan; pindahkan virtual disk ke shared storage (Storage vMotion) terlebih dahulu",
            "Host A kekurangan jumlah vNIC sehingga harus menambah 4 vNIC ke VM",
            "Hypervisor Tipe 1 tidak mendukung pemindahan VM yang sedang menyala",
            "Solusinya adalah menurunkan memory reservation VM menjadi 0 MB"
          ],
          "answer": 0,
          "explain": "Prasyarat utama vMotion standar adalah kedua host mengakses *shared storage* yang sama (SAN/NAS) + kompatibilitas jaringan (vSwitch/VLAN) & CPU. Jika file masih di disk lokal, harus dipindahkan ke shared storage dulu.",
          "optionExplain": [
            "Benar: shared storage adalah prasyarat kunci vMotion agar hanya live state RAM/CPU yang ditransfer.",
            "Salah: masalahnya ada di lokasi storage lokal, bukan jumlah vNIC.",
            "Salah: justru Hypervisor Tipe 1 adalah platform utama vMotion.",
            "Salah: memory reservation bukan penyebab kegagalan akses disk lintas host."
          ]
        },
        {
          "id": 25,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "estMin": "~2–3 mnt",
          "q": "Perhatikan potongan kode C berikut pada layanan login server:\nApa jenis kerentanan keamanan yang ada pada fungsi tersebut dan cara memperbaikinya?",
          "code": "void check_user(char *input) {\n  char buf[16];\n  strcpy(buf, input); // input panjang 64 byte dari jaringan\n}",
          "options": [
            "Stack Buffer Overflow — ganti strcpy dengan fungsi berbatas ukuran seperti strncpy/snprintf dan validasi panjang input",
            "SQL Injection — aktifkan HTTPS pada port 443",
            "Phishing — tambahkan salt pada password",
            "Ransomware — gunakan RAID 6 pada server"
          ],
          "answer": 0,
          "explain": "`strcpy()` tidak mengecek panjang `input` terhadap kapasitas `buf[16]`. Input 64 byte akan meluap di stack dan dapat menimpa *return address* (Stack Buffer Overflow). Solusinya gunakan fungsi berbatas panjang (`strncpy`/`strlcpy`) serta proteksi stack canary/ASLR/NX.",
          "optionExplain": [
            "Benar: contoh klasik Stack Buffer Overflow akibat `strcpy` tanpa batas panjang.",
            "Salah: tidak ada query SQL di potongan kode tersebut.",
            "Salah: phishing menargetkan manusia, bukan bug memori C.",
            "Salah: RAID 6 adalah redundansi disk, bukan perbaikan bug kode."
          ]
        },
        {
          "id": 26,
          "type": "isian",
          "bab": "08",
          "points": 2,
          "estMin": "~2–3 mnt",
          "q": "Sistem paging memiliki ukuran halaman `4096 byte`. Page table proses: `0->4 (v)`, `1->8 (v)`, `2->6 (v)`, `3->9 (i)`. Berapakah **alamat fisik** (dalam byte) untuk alamat logis `10500`? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "26884",
            "26.884",
            "26,884"
          ],
          "displayAnswer": "26884",
          "explain": "Step 1: $p = \\lfloor 10500 / 4096 \\rfloor = 2$, offset $d = 10500 - (2 \\times 4096) = 10500 - 8192 = 2308$. Step 2: halaman 2 berstatus `v` (valid) di frame `6`. Step 3: fisik $= 6 \\times 4096 + 2308 = 24576 + 2308 = 26884$.",
          "wrongTraps": [
            "24576: lupa menambahkan offset d = 2308.",
            "8192: salah memakai p = 2 sebagai frame."
          ]
        },
        {
          "id": 27,
          "type": "isian",
          "bab": "08",
          "points": 2,
          "estMin": "~2 mnt",
          "q": "Waktu akses memori utama `120 ns`, TLB hit ratio `90%`. Dengan konvensi resmi UAS (waktu cek TLB diabaikan = 0, TLB miss butuh 1 akses memori tambahan), berapakah **EAT** dalam nanodetik? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "132"
          ],
          "displayAnswer": "132",
          "explain": "$\\text{EAT} = (2 - \\alpha) \\cdot t = (2 - 0.90) \\times 120 = 1.10 \\times 120 = 132$.",
          "wrongTraps": [
            "108: salah menghitung 0.9 * 120 saja.",
            "228: salah menukar alpha dan (1-alpha)."
          ]
        },
        {
          "id": 28,
          "type": "isian",
          "bab": "09",
          "points": 2,
          "estMin": "~2 mnt",
          "q": "Tersedia `80 frame` bebas untuk 3 proses: `P1 = 30 halaman`, `P2 = 90 halaman`, `P3 = 60 halaman`. Dengan **Proportional Allocation** (konvensi resmi: bulatkan ke bawah), berapa frame yang diterima **P1**? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "13"
          ],
          "displayAnswer": "13",
          "explain": "Total $S = 30 + 90 + 60 = 180$. Alokasi $P_1 = \\lfloor \\frac{30}{180} \\times 80 \\rfloor = \\lfloor \\frac{1}{6} \\times 80 \\rfloor = \\lfloor 13.33 \\rfloor = 13$.",
          "wrongTraps": [
            "14: salah membulatkan ke atas.",
            "26: itu hasil Equal Allocation floor(80/3)."
          ]
        },
        {
          "id": 29,
          "type": "isian",
          "bab": "09",
          "points": 2,
          "estMin": "~1–2 mnt",
          "q": "Kernel mengalokasikan memori menggunakan **Buddy System** dari segmen awal `256 KB`. Jika sebuah modul kernel meminta `35 KB`, berapakah **ukuran blok (dalam KB)** yang benar-benar diberikan? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "64"
          ],
          "displayAnswer": "64",
          "explain": "Buddy system hanya memberi ukuran kelipatan pangkat 2 ($2^k$). Pangkat 2 terkecil yang $\\ge 35$ adalah $2^6 = 64$ KB (sisa 29 KB menjadi fragmentasi internal).",
          "wrongTraps": [
            "32: tidak cukup untuk menampung 35 KB.",
            "35: Buddy System tidak bisa memberi ukuran sembarang."
          ]
        },
        {
          "id": 30,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "estMin": "~1–2 mnt",
          "q": "Sebuah file di Linux memiliki izin akses simbolik `-rw-r-x--x`. Tuliskan **mode akses oktal** 3 digit untuk file tersebut! *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "651"
          ],
          "displayAnswer": "651",
          "explain": "Pecah per 3 bit (`r=4, w=2, x=1`): User `rw-` = $4+2=6$; Group `r-x` = $4+1=5$; Others `--x` = $1$. Gabungan: `651`.",
          "wrongTraps": [
            "751: salah mengira user punya x.",
            "654: salah mengira x = 4."
          ]
        },
        {
          "id": 31,
          "type": "isian",
          "bab": "12",
          "points": 2,
          "estMin": "~2 mnt",
          "q": "Pada sistem file **FAT**, sebuah file mulai di blok `3`. Isi tabel FAT: `FAT[3]=8`, `FAT[8]=1`, `FAT[1]=6`, `FAT[6]=11`, `FAT[11]=EOF`. Berapakah **nomor blok ke-4** dari file tersebut? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "6"
          ],
          "displayAnswer": "6",
          "explain": "Telusuri rantai dari blok awal: blok ke-1 = `3`, blok ke-2 = `8`, blok ke-3 = `1`, blok ke-4 = `6`, blok ke-5 = `11` (`EOF`). Jadi blok ke-4 adalah `6`.",
          "wrongTraps": [
            "11: itu blok ke-5 (blok terakhir).",
            "1: itu blok ke-3."
          ]
        },
        {
          "id": 32,
          "type": "isian",
          "bab": "12",
          "points": 2,
          "estMin": "~2 mnt",
          "q": "Manajemen ruang kosong memakai **Bit Vector** (konvensi resmi: `bit 1 = blok kosong`, `bit 0 = terisi`, indeks mulai `0` dari kiri). Jika isi bit vector adalah `00010110`, berapakah **nomor blok kosong pertama**? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "3"
          ],
          "displayAnswer": "3",
          "explain": "Indeks 0=`0` (isi), 1=`0` (isi), 2=`0` (isi), 3=`1` (kosong pertama!). Jawabannya `3`.",
          "wrongTraps": [
            "0: salah mengira bit 0 = kosong.",
            "4: salah menghitung indeks mulai dari 1."
          ]
        },
        {
          "id": 33,
          "type": "isian",
          "bab": "12",
          "points": 2,
          "estMin": "~2–3 mnt",
          "q": "Sebuah disk berkapasitas `512 GB` ($2^{39}$ byte) menggunakan ukuran blok `4 KB` ($2^{12}$ byte). Berapakah ukuran **Bit Vector** (dalam **MB**, di mana $1\\text{ MB} = 2^{20}$ byte) yang diperlukan untuk mencatat seluruh blok disk? *(Bilangan bulat tanpa satuan)*",
          "accepted": [
            "16"
          ],
          "displayAnswer": "16",
          "explain": "Step 1: Jumlah blok $= 2^{39} / 2^{12} = 2^{27}$ blok $= 2^{27}$ bit. Step 2: Ubah ke byte $= 2^{27} / 8 = 2^{27} / 2^3 = 2^{24}$ byte. Step 3: Ubah ke MB $= 2^{24} / 2^{20} = 2^4 = 16$ MB.",
          "wrongTraps": [
            "128: lupa membagi 8 (masih dalam Megabit, bukan Megabyte!)."
          ]
        },
        {
          "id": 34,
          "type": "multi_isian",
          "bab": "09",
          "points": 9,
          "estMin": "~8–10 mnt",
          "q": "**[SOAL PANJANG — PAGE REPLACEMENT]** Diberikan *reference string* sepanjang 15 akses:\n`2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2, 1, 4, 3`\ndengan **`3 frame`** yang awalnya kosong. Mengikuti konvensi resmi UAS (**page fault saat frame masih kosong ikut dihitung**), hitung jumlah total **page fault** untuk ketiga algoritma berikut:",
          "fields": [
            {
              "key": "fifo",
              "label": "1) FIFO (jumlah page fault)",
              "accepted": [
                "12"
              ],
              "display": "12"
            },
            {
              "key": "lru",
              "label": "2) LRU (jumlah page fault)",
              "accepted": [
                "10"
              ],
              "display": "10"
            },
            {
              "key": "opt",
              "label": "3) OPT / Optimal (jumlah page fault)",
              "accepted": [
                "8"
              ],
              "display": "8"
            }
          ],
          "explain": "Trace lengkap 15 akses (3 frame kosong di awal): FIFO = **12 fault** (buang yg paling duluan masuk, HIT tidak reset umur), LRU = **10 fault** (tengok ke KIRI, buang yg paling lama tak dipakai), OPT = **8 fault** (tengok ke KANAN, buang yg paling lama muncul lagi / tak muncul lagi)."
        },
        {
          "id": 35,
          "type": "multi_isian",
          "bab": "10",
          "points": 10,
          "estMin": "~8–10 mnt",
          "q": "**[SOAL PANJANG — PENJADWALAN DISK]** Sebuah HDD memiliki silinder `0` hingga `199`. Head awalnya berada di silinder **`60`** dan sedang bergerak **NAIK (menuju 199)**. Antrean permintaan silinder:\n`82, 170, 43, 140, 24, 16, 190, 95`\nMengikuti konvensi resmi UAS (**SCAN bergerak sampai silinder ujung 199 sebelum berbalik; LOOK berbalik di permintaan terjauh 190**), hitung **total perpindahan silinder** untuk keempat algoritma berikut:",
          "fields": [
            {
              "key": "fcfs",
              "label": "1) FCFS (total silinder)",
              "accepted": [
                "727"
              ],
              "display": "727"
            },
            {
              "key": "sstf",
              "label": "2) SSTF (total silinder)",
              "accepted": [
                "218"
              ],
              "display": "218"
            },
            {
              "key": "scan",
              "label": "3) SCAN arah naik ke 199 (total silinder)",
              "accepted": [
                "322"
              ],
              "display": "322"
            },
            {
              "key": "look",
              "label": "4) LOOK arah naik balik di 190 (total silinder)",
              "accepted": [
                "304"
              ],
              "display": "304"
            }
          ],
          "explain": "Urutkan dulu: `16, 24, 43, [60], 82, 95, 140, 170, 190` (ujung 0..199). • **FCFS:** `|82-60|+|170-82|+|43-170|+|140-43|+|24-140|+|16-24|+|190-16|+|95-190| = 22+88+127+97+116+8+174+95 = 727`. • **SSTF:** `60->43(17)->24(19)->16(8)->82(66)->95(13)->140(45)->170(30)->190(20) = 218`. • **SCAN naik (mentok 199):** `(199-60) + (199-16) = 139 + 183 = 322`. • **LOOK naik (balik 190):** `(190-60) + (190-16) = 130 + 174 = 304`."
        }
      ]
    }
  ],
  "drills": [],
  "simulations": [],
  "cheatsheet": [
    {
      "bab": "09",
      "file": "Pekan 8 · Silberschatz Bab 9",
      "title": "Bab 9 — Main Memory",
      "badge": "Address Binding, Paging, TLB",
      "items": [
        {
          "cmd": "Base & Limit Register",
          "desc": "Proteksi ruang alamat proses: akses legal jika Base <= alamat < Base + Limit (dicek hardware tiap akses)."
        },
        {
          "cmd": "Address Binding",
          "desc": "Compile time (absolute code), Load time (relocatable code), Execution time (butuh MMU — paling fleksibel)."
        },
        {
          "cmd": "Logical vs Physical & MMU",
          "desc": "CPU hasilkan logical/virtual address; MMU memetakan ke physical address saat runtime (relocation register)."
        },
        {
          "cmd": "Contiguous Allocation",
          "desc": "First-Fit (cepat), Best-Fit (sisa lubang terkecil), Worst-Fit (lubang terbesar). External fragmentation (50-percent rule) diatasi Compaction."
        },
        {
          "cmd": "Paging (p, d, f)",
          "desc": "Alamat logis = (page p, offset d) -> Page Table -> (frame f, offset d). Bebas external fragmentation, tapi ada internal fragmentation (rata-rata 1/2 page)."
        },
        {
          "cmd": "TLB, ASID & Rumus EAT",
          "desc": "TLB = cache hardware Page Table. ASID = tag PID agar TLB tidak perlu di-flush saat context switch. EAT = alpha*(ma) + (1-alpha)*(2*ma) [jika TLB access paralel/diabaikan] atau alpha*(t+m) + (1-alpha)*(t+2m)."
        },
        {
          "cmd": "Struktur Page Table",
          "desc": "Hierarchical (multi-level, hemat memori utk alamat 64-bit), Hashed (clustered utk sparse address), Inverted Page Table (1 entri per frame fisik, hemat RAM tapi butuh hash/search)."
        },
        {
          "cmd": "Swapping",
          "desc": "Standard swapping memindah proses ke backing store; mobile (iOS/Android) tidak pakai swap disk melainkan memory compression / reclaim."
        }
      ],
      "trap": "Jebakan: Paging menghilangkan EXTERNAL fragmentation, bukan internal fragmentation. Jangan lupa tambah waktu akses memori 2x (page table + data) saat TLB miss."
    },
    {
      "bab": "10",
      "file": "Pekan 9 · Silberschatz Bab 10",
      "title": "Bab 10 — Virtual Memory",
      "badge": "Demand Paging, Replacement, Thrashing",
      "items": [
        {
          "cmd": "Demand Paging & Page Fault",
          "desc": "Halaman dimuat hanya saat dibutuhkan (valid-invalid bit). 6 langkah Page Fault: trap ke OS -> cek legalitas -> cari free frame -> baca disk -> update page table (valid) -> restart instruksi."
        },
        {
          "cmd": "EAT Demand Paging",
          "desc": "EAT = (1 - p) * ma + p * page_fault_time. Karena page_fault_time (~8 ms) jauh lebih besar dari ma (~200 ns), p harus sangat kecil (< 10^-6)."
        },
        {
          "cmd": "Copy-on-Write (COW)",
          "desc": "fork() berbagi halaman antara parent & child; salinan fisik dibuat hanya jika salah satu menulis ke halaman tersebut."
        },
        {
          "cmd": "Page Replacement (Ref: 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1)",
          "desc": "3 frame: FIFO = 15 fault (rentan Belady Anomaly: 4 frame bisa lebih banyak fault dari 3 frame!), OPT = 9 fault (terbaik teoretis), LRU = 12 fault (implementasi Counter atau Stack — bebas Belady)."
        },
        {
          "cmd": "LRU Approximation & Counting",
          "desc": "Additional-Reference-Bits, Second-Chance / Clock (ref bit = 1 -> beri kesempatan kedua & set 0), Enhanced Second-Chance (ref, mod): prioritas ganti (0,0) -> (0,1) -> (1,0) -> (1,1). LFU & MFU."
        },
        {
          "cmd": "Frame Allocation & Thrashing",
          "desc": "Equal vs Proportional; Global vs Local replacement. Thrashing = CPU sibuk paging terus (utilisasi jatuh). Solusi: Working-Set Model (delta, total D > m -> suspend proses) & Page-Fault Frequency (PFF)."
        },
        {
          "cmd": "Kernel Memory Allocation",
          "desc": "Buddy System (blok pangkat 2, coalescing cepat, internal frag) & Slab Allocator (cache objek kernel siap pakai, bebas fragmentasi, alokasi cepat)."
        },
        {
          "cmd": "Program Structure (Row-Major)",
          "desc": "Array C disimpan row-major; loop kolom-di-luar pada matriks 128x128 bisa picu 16.384 page faults vs hanya 128 page faults jika baris-di-luar."
        }
      ],
      "trap": "Jebakan: Hanya FIFO yang mengalami Belady Anomaly; OPT dan LRU adalah stack algorithms sehingga bebas Belady Anomaly. Modify/dirty bit = 1 berarti korban harus ditulis balik ke disk dulu."
    },
    {
      "bab": "11",
      "file": "Pekan 10 · Silberschatz Bab 11",
      "title": "Bab 11 — Mass-Storage Structure",
      "badge": "HDD, SSD/NVM, Disk Scheduling, RAID",
      "items": [
        {
          "cmd": "Struktur HDD",
          "desc": "Platter, track, sector, cylinder. Positioning time = Seek time (gerak arm ke silinder) + Rotational latency (tunggu sektor berputar, rata-rata 1/2 putaran)."
        },
        {
          "cmd": "NVM / SSD (NAND Flash)",
          "desc": "Baca/tulis per page, HAPUS per block (no-overwrite). FTL memetakan LBA ke fisik, Garbage Collection (picu Write Amplification), Wear Leveling, Over-Provisioning, TRIM."
        },
        {
          "cmd": "Disk Scheduling (Queue: 98,183,37,122,14,124,65,67; head=53)",
          "desc": "FCFS = 640 cyl; SSTF = 236 (rentan starvation); SCAN (elevator, ke 0 dulu) = 236; C-SCAN (1 arah ke 199->0) = 382 (atau 183 tanpa return); LOOK = 208; C-LOOK = 322 (atau 153)."
        },
        {
          "cmd": "Error & Storage Attachment",
          "desc": "ECC deteksi & koreksi bit error; Sector sparing (ganti bad sector) vs slipping. Host-Attached, NAS (file-level via LAN), SAN (block-level jaringan khusus), Cloud Storage."
        },
        {
          "cmd": "RAID Levels (0, 1, 4, 5, 6, 0+1, 1+0)",
          "desc": "RAID 0 (striping, cepat, nol redundansi), RAID 1 (mirroring, 50% kapasitas), RAID 4 (dedicated parity), RAID 5 (distributed parity, min 3 disk, tahan 1 gagal), RAID 6 (P+Q dual parity, tahan 2 gagal), RAID 1+0 lebih tahan banting dibanding 0+1."
        }
      ],
      "trap": "Jebakan: SCAN menyentuh ujung disk (0 atau 199), sedangkan LOOK berbalik di request terakhir! Pada RAID 1+0 (stripe of mirrors), gagal 1 disk tiap mirror masih aman; di RAID 0+1 satu disk gagal langsung menjatuhkan 1 stripe penuh."
    },
    {
      "bab": "13",
      "file": "Pekan 11 · Silberschatz Bab 13",
      "title": "Bab 13 — File-System Interface",
      "badge": "File, Directory, Access, Protection",
      "items": [
        {
          "cmd": "File & Open-File Table",
          "desc": "2 tabel: Per-process open-file table (pointer posisi saat ini, hak akses) & System-wide open-file table (open count, lokasi disk). File locking: shared (reader) vs exclusive (writer); mandatory (Windows) vs advisory (UNIX)."
        },
        {
          "cmd": "Access Methods",
          "desc": "Sequential (baca berurutan), Direct/Relative (lompat ke blok ke-n langsung), Indexed (pakai indeks/ISAM untuk file besar)."
        },
        {
          "cmd": "5 Struktur Direktori",
          "desc": "Single-level (bentrok nama), Two-level (per user), Tree-structured (hierarki path absolut/relatif), Acyclic-Graph (sharing via hard/symlink, hati-hati dangling pointer), General Graph (boleh siklus -> butuh garbage collection)."
        },
        {
          "cmd": "Protection (ACL vs UNIX rwx)",
          "desc": "ACL = daftar rinci per user/grup (fleksibel tapi panjang). UNIX = 9 bit rwx untuk Owner, Group, Universe/Other (ringkas)."
        },
        {
          "cmd": "Memory-Mapped Files",
          "desc": "Memetakan blok file langsung ke ruang alamat virtual proses -> akses file semudah akses array memori."
        }
      ],
      "trap": "Jebakan: Acyclic-Graph tidak mengizinkan siklus; jika ada siklus (General Graph), reference counting gagal menghapus sampah sehingga butuh garbage collection."
    },
    {
      "bab": "14",
      "file": "Pekan 12 · Silberschatz Bab 14",
      "title": "Bab 14 — File-System Implementation",
      "badge": "Allocation, Inode, Free-Space, Recovery",
      "items": [
        {
          "cmd": "On-Disk vs In-Memory Structures",
          "desc": "On-disk: Boot Control Block, Volume Control Block (Superblock), Directory, FCB (Inode). In-memory: Mount Table, Directory Cache, Open-File Tables. VFS menyatukan berbagai filesystem di satu API."
        },
        {
          "cmd": "Contiguous Allocation",
          "desc": "Blok berurutan: akses sequential & direct sangat cepat, tapi external fragmentation & file sulit tumbuh (solusi: Extents)."
        },
        {
          "cmd": "Linked Allocation & FAT",
          "desc": "Tiap blok simpan pointer ke blok berikutnya: nol external frag, tapi direct access lambat O(n). FAT (File Allocation Table) menyimpan semua pointer di satu tabel awal disk (bisa di-cache di RAM)."
        },
        {
          "cmd": "Indexed Allocation & UNIX Inode",
          "desc": "Index block berisi semua pointer blok data. Combined UNIX Inode: 12 Direct + 1 Single Indirect + 1 Double Indirect + 1 Triple Indirect. Kapasitas = (12 + P + P^2 + P^3) * BlockSize, dengan P = BlockSize / PointerSize."
        },
        {
          "cmd": "Free-Space Management",
          "desc": "Bit Vector/Bitmap (1 bit/blok, cepat cari blok berurutan), Linked List, Grouping (simpan n alamat blok bebas per blok), Counting (pasangan alamat awal + panjang blok bebas)."
        },
        {
          "cmd": "Caching & Recovery",
          "desc": "Unified Buffer Cache mencegah double caching antara page cache & buffer cache. Consistency checker (fsck) vs Journaling / Log-Structured FS (tulis transaksi ke log dulu agar crash recovery cepat)."
        }
      ],
      "trap": "Jebakan: Hitung kapasitas maksimum UNIX Inode sering keluar di UAS! Selalu hitung P = BlockSize / PointerSize dulu, baru (12 + P + P^2 + P^3) * BlockSize."
    },
    {
      "bab": "16-17",
      "file": "Pekan 13 · Silberschatz Bab 16 & 17",
      "title": "Bab 16 & 17 — Security & Protection",
      "badge": "Threats, Crypto, Access Matrix, RBAC",
      "items": [
        {
          "cmd": "Security vs Protection & CIA",
          "desc": "Protection = mekanisme internal kontrol akses resource; Security = pertahanan dari ancaman eksternal/internal. CIA: Confidentiality, Integrity, Availability + Authentication."
        },
        {
          "cmd": "Program & Network Threats",
          "desc": "Trojan Horse, Trap Door, Logic Bomb, Stack/Buffer Overflow (timpa return address), Virus (butuh host file) vs Worm (mandiri via jaringan). Network: Sniffing, Spoofing, MitM, Replay, DoS/DDoS, Port Scanning."
        },
        {
          "cmd": "Kriptografi & Autentikasi",
          "desc": "Symmetric (AES/DES — cepat, 1 kunci rahasia) vs Asymmetric (RSA — public/private key, lebih lambat). Hash/MAC (integritas), Digital Signature (enkripsi hash dgn private key), PKI/CA, TLS. Password disimpan sebagai hash + salt (cegah rainbow table), OTP, MFA."
        },
        {
          "cmd": "Protection Principles & Rings",
          "desc": "Principle of Least Privilege (hak seminimal mungkin), Need-to-Know, Separation of Privilege. Protection Rings (Ring 0 kernel, Ring 3 user), UNIX setuid/setgid."
        },
        {
          "cmd": "Access Matrix & 4 Implementasi",
          "desc": "Baris = Domain, Kolom = Object, Isi = hak akses (read, write, execute, switch, copy/*, owner, control). Implementasi: Global Table (besar/jarang), ACL (per kolom/objek), Capability List (per baris/domain), Lock-Key."
        },
        {
          "cmd": "Revocation, RBAC & MAC",
          "desc": "Revocation mudah di ACL, sulit di Capability List (butuh indirection/key/back-pointer). RBAC (hak lewat Role), MAC (kebijakan wajib sistem seperti SELinux) vs DAC (pemilik bebas bagi hak)."
        }
      ],
      "trap": "Jebakan: ACL memotong Access Matrix per KOLOM (melekat pada Objek), sedangkan Capability List memotong per BARIS (melekat pada Domain/Subjek)."
    },
    {
      "bab": "18",
      "file": "Pekan 14 · ch18.pdf (RedHat / Bab 18)",
      "title": "Bab 18 — Virtual Machines & Virtualization",
      "badge": "Hypervisor, VT-x, Live Migration, Container",
      "items": [
        {
          "cmd": "Komponen & Manfaat VM",
          "desc": "Host (hardware), VMM/Hypervisor, Guest OS. Manfaat: isolasi, konsolidasi server, snapshot, cloning, templating, live migration, fondasi cloud computing."
        },
        {
          "cmd": "Trap-and-Emulate vs Binary Translation",
          "desc": "Trap-and-Emulate: instruksi sensitif di user mode memicu trap ke VMM (syarat Popek-Goldberg: semua instruksi sensitif harus privileged). Di x86 lama ada instruksi sensitif non-privileged (mis. popf) -> diatasi Binary Translation (VMware)."
        },
        {
          "cmd": "Hardware Assistance (VT-x / AMD-V)",
          "desc": "Menambah mode root vs non-root di CPU + Nested Page Tables (EPT/RVI) sehingga tidak perlu binary translation."
        },
        {
          "cmd": "Tipe Hypervisor & Virtualisasi",
          "desc": "Type 0 (hardware/firmware: IBM LPAR), Type 1 (bare-metal: VMware ESXi, Xen, Hyper-V, KVM), Type 2 (hosted di OS: VirtualBox, VMware Workstation). Paravirtualization (guest dimodifikasi pakai hypercall, mis. Xen), Programming-env (JVM), Emulation (QEMU)."
        },
        {
          "cmd": "Application Containment (Containers)",
          "desc": "Berbagi SATU kernel host dengan isolasi namespace & cgroups (Docker, LXC, Solaris Zones) -> jauh lebih ringan & cepat start dibanding VM penuh."
        },
        {
          "cmd": "Memory Virtualization & Live Migration",
          "desc": "ESX hindari double-paging lewat Ballooning (driver curi RAM guest yang idle) & Memory De-duplication (page sharing). Live Migration (6 tahap): pre-copy halaman memori -> iterasi dirty pages -> stop singkat -> transfer state CPU -> resume di host tujuan."
        }
      ],
      "trap": "Jebakan: Container (Docker) TIDAK menjalankan guest kernel terpisah (berbagi kernel host), sedangkan Type 1 & Type 2 VM menjalankan guest OS lengkap beserta kernelnya."
    }
  ],
  "checklist": [
    "Menghitung Effective Access Time (EAT) pada Paging + TLB dan pada Demand Paging.",
    "Menelusuri Page Replacement (FIFO + Belady Anomaly, OPT, LRU, Clock/Second-Chance) dan menghitung jumlah page fault.",
    "Menghitung total head movement Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK) dan membedakan level RAID.",
    "Menghitung kapasitas maksimum file pada UNIX Inode (12 Direct + Single + Double + Triple Indirect).",
    "Membedakan ACL (kolom Access Matrix) vs Capability List (baris Access Matrix), serta DAC vs MAC vs RBAC.",
    "Membedakan Trap-and-Emulate, Binary Translation, Hardware Assistance (VT-x), Type 1/2 Hypervisor, Paravirtualization, dan Container."
  ]
};
