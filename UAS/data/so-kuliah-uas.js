window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.so_kuliah = {
  packages: [],
  drills: [],
  simulations: [],
  cheatsheet: [
    {
      bab: '09',
      file: 'Pekan 8 · Silberschatz Bab 9',
      title: 'Bab 9 — Main Memory',
      badge: 'Address Binding, Paging, TLB',
      items: [
        { cmd: 'Base & Limit Register', desc: 'Proteksi ruang alamat proses: akses legal jika Base <= alamat < Base + Limit (dicek hardware tiap akses).' },
        { cmd: 'Address Binding', desc: 'Compile time (absolute code), Load time (relocatable code), Execution time (butuh MMU — paling fleksibel).' },
        { cmd: 'Logical vs Physical & MMU', desc: 'CPU hasilkan logical/virtual address; MMU memetakan ke physical address saat runtime (relocation register).' },
        { cmd: 'Contiguous Allocation', desc: 'First-Fit (cepat), Best-Fit (sisa lubang terkecil), Worst-Fit (lubang terbesar). External fragmentation (50-percent rule) diatasi Compaction.' },
        { cmd: 'Paging (p, d, f)', desc: 'Alamat logis = (page p, offset d) -> Page Table -> (frame f, offset d). Bebas external fragmentation, tapi ada internal fragmentation (rata-rata 1/2 page).' },
        { cmd: 'TLB, ASID & Rumus EAT', desc: 'TLB = cache hardware Page Table. ASID = tag PID agar TLB tidak perlu di-flush saat context switch. EAT = alpha*(ma) + (1-alpha)*(2*ma) [jika TLB access paralel/diabaikan] atau alpha*(t+m) + (1-alpha)*(t+2m).' },
        { cmd: 'Struktur Page Table', desc: 'Hierarchical (multi-level, hemat memori utk alamat 64-bit), Hashed (clustered utk sparse address), Inverted Page Table (1 entri per frame fisik, hemat RAM tapi butuh hash/search).' },
        { cmd: 'Swapping', desc: 'Standard swapping memindah proses ke backing store; mobile (iOS/Android) tidak pakai swap disk melainkan memory compression / reclaim.' }
      ],
      trap: 'Jebakan: Paging menghilangkan EXTERNAL fragmentation, bukan internal fragmentation. Jangan lupa tambah waktu akses memori 2x (page table + data) saat TLB miss.'
    },
    {
      bab: '10',
      file: 'Pekan 9 · Silberschatz Bab 10',
      title: 'Bab 10 — Virtual Memory',
      badge: 'Demand Paging, Replacement, Thrashing',
      items: [
        { cmd: 'Demand Paging & Page Fault', desc: 'Halaman dimuat hanya saat dibutuhkan (valid-invalid bit). 6 langkah Page Fault: trap ke OS -> cek legalitas -> cari free frame -> baca disk -> update page table (valid) -> restart instruksi.' },
        { cmd: 'EAT Demand Paging', desc: 'EAT = (1 - p) * ma + p * page_fault_time. Karena page_fault_time (~8 ms) jauh lebih besar dari ma (~200 ns), p harus sangat kecil (< 10^-6).' },
        { cmd: 'Copy-on-Write (COW)', desc: 'fork() berbagi halaman antara parent & child; salinan fisik dibuat hanya jika salah satu menulis ke halaman tersebut.' },
        { cmd: 'Page Replacement (Ref: 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1)', desc: '3 frame: FIFO = 15 fault (rentan Belady Anomaly: 4 frame bisa lebih banyak fault dari 3 frame!), OPT = 9 fault (terbaik teoretis), LRU = 12 fault (implementasi Counter atau Stack — bebas Belady).' },
        { cmd: 'LRU Approximation & Counting', desc: 'Additional-Reference-Bits, Second-Chance / Clock (ref bit = 1 -> beri kesempatan kedua & set 0), Enhanced Second-Chance (ref, mod): prioritas ganti (0,0) -> (0,1) -> (1,0) -> (1,1). LFU & MFU.' },
        { cmd: 'Frame Allocation & Thrashing', desc: 'Equal vs Proportional; Global vs Local replacement. Thrashing = CPU sibuk paging terus (utilisasi jatuh). Solusi: Working-Set Model (delta, total D > m -> suspend proses) & Page-Fault Frequency (PFF).' },
        { cmd: 'Kernel Memory Allocation', desc: 'Buddy System (blok pangkat 2, coalescing cepat, internal frag) & Slab Allocator (cache objek kernel siap pakai, bebas fragmentasi, alokasi cepat).' },
        { cmd: 'Program Structure (Row-Major)', desc: 'Array C disimpan row-major; loop kolom-di-luar pada matriks 128x128 bisa picu 16.384 page faults vs hanya 128 page faults jika baris-di-luar.' }
      ],
      trap: 'Jebakan: Hanya FIFO yang mengalami Belady Anomaly; OPT dan LRU adalah stack algorithms sehingga bebas Belady Anomaly. Modify/dirty bit = 1 berarti korban harus ditulis balik ke disk dulu.'
    },
    {
      bab: '11',
      file: 'Pekan 10 · Silberschatz Bab 11',
      title: 'Bab 11 — Mass-Storage Structure',
      badge: 'HDD, SSD/NVM, Disk Scheduling, RAID',
      items: [
        { cmd: 'Struktur HDD', desc: 'Platter, track, sector, cylinder. Positioning time = Seek time (gerak arm ke silinder) + Rotational latency (tunggu sektor berputar, rata-rata 1/2 putaran).' },
        { cmd: 'NVM / SSD (NAND Flash)', desc: 'Baca/tulis per page, HAPUS per block (no-overwrite). FTL memetakan LBA ke fisik, Garbage Collection (picu Write Amplification), Wear Leveling, Over-Provisioning, TRIM.' },
        { cmd: 'Disk Scheduling (Queue: 98,183,37,122,14,124,65,67; head=53)', desc: 'FCFS = 640 cyl; SSTF = 236 (rentan starvation); SCAN (elevator, ke 0 dulu) = 236; C-SCAN (1 arah ke 199->0) = 382 (atau 183 tanpa return); LOOK = 208; C-LOOK = 322 (atau 153).' },
        { cmd: 'Error & Storage Attachment', desc: 'ECC deteksi & koreksi bit error; Sector sparing (ganti bad sector) vs slipping. Host-Attached, NAS (file-level via LAN), SAN (block-level jaringan khusus), Cloud Storage.' },
        { cmd: 'RAID Levels (0, 1, 4, 5, 6, 0+1, 1+0)', desc: 'RAID 0 (striping, cepat, nol redundansi), RAID 1 (mirroring, 50% kapasitas), RAID 4 (dedicated parity), RAID 5 (distributed parity, min 3 disk, tahan 1 gagal), RAID 6 (P+Q dual parity, tahan 2 gagal), RAID 1+0 lebih tahan banting dibanding 0+1.' }
      ],
      trap: 'Jebakan: SCAN menyentuh ujung disk (0 atau 199), sedangkan LOOK berbalik di request terakhir! Pada RAID 1+0 (stripe of mirrors), gagal 1 disk tiap mirror masih aman; di RAID 0+1 satu disk gagal langsung menjatuhkan 1 stripe penuh.'
    },
    {
      bab: '13',
      file: 'Pekan 11 · Silberschatz Bab 13',
      title: 'Bab 13 — File-System Interface',
      badge: 'File, Directory, Access, Protection',
      items: [
        { cmd: 'File & Open-File Table', desc: '2 tabel: Per-process open-file table (pointer posisi saat ini, hak akses) & System-wide open-file table (open count, lokasi disk). File locking: shared (reader) vs exclusive (writer); mandatory (Windows) vs advisory (UNIX).' },
        { cmd: 'Access Methods', desc: 'Sequential (baca berurutan), Direct/Relative (lompat ke blok ke-n langsung), Indexed (pakai indeks/ISAM untuk file besar).' },
        { cmd: '5 Struktur Direktori', desc: 'Single-level (bentrok nama), Two-level (per user), Tree-structured (hierarki path absolut/relatif), Acyclic-Graph (sharing via hard/symlink, hati-hati dangling pointer), General Graph (boleh siklus -> butuh garbage collection).' },
        { cmd: 'Protection (ACL vs UNIX rwx)', desc: 'ACL = daftar rinci per user/grup (fleksibel tapi panjang). UNIX = 9 bit rwx untuk Owner, Group, Universe/Other (ringkas).' },
        { cmd: 'Memory-Mapped Files', desc: 'Memetakan blok file langsung ke ruang alamat virtual proses -> akses file semudah akses array memori.' }
      ],
      trap: 'Jebakan: Acyclic-Graph tidak mengizinkan siklus; jika ada siklus (General Graph), reference counting gagal menghapus sampah sehingga butuh garbage collection.'
    },
    {
      bab: '14',
      file: 'Pekan 12 · Silberschatz Bab 14',
      title: 'Bab 14 — File-System Implementation',
      badge: 'Allocation, Inode, Free-Space, Recovery',
      items: [
        { cmd: 'On-Disk vs In-Memory Structures', desc: 'On-disk: Boot Control Block, Volume Control Block (Superblock), Directory, FCB (Inode). In-memory: Mount Table, Directory Cache, Open-File Tables. VFS menyatukan berbagai filesystem di satu API.' },
        { cmd: 'Contiguous Allocation', desc: 'Blok berurutan: akses sequential & direct sangat cepat, tapi external fragmentation & file sulit tumbuh (solusi: Extents).' },
        { cmd: 'Linked Allocation & FAT', desc: 'Tiap blok simpan pointer ke blok berikutnya: nol external frag, tapi direct access lambat O(n). FAT (File Allocation Table) menyimpan semua pointer di satu tabel awal disk (bisa di-cache di RAM).' },
        { cmd: 'Indexed Allocation & UNIX Inode', desc: 'Index block berisi semua pointer blok data. Combined UNIX Inode: 12 Direct + 1 Single Indirect + 1 Double Indirect + 1 Triple Indirect. Kapasitas = (12 + P + P^2 + P^3) * BlockSize, dengan P = BlockSize / PointerSize.' },
        { cmd: 'Free-Space Management', desc: 'Bit Vector/Bitmap (1 bit/blok, cepat cari blok berurutan), Linked List, Grouping (simpan n alamat blok bebas per blok), Counting (pasangan alamat awal + panjang blok bebas).' },
        { cmd: 'Caching & Recovery', desc: 'Unified Buffer Cache mencegah double caching antara page cache & buffer cache. Consistency checker (fsck) vs Journaling / Log-Structured FS (tulis transaksi ke log dulu agar crash recovery cepat).' }
      ],
      trap: 'Jebakan: Hitung kapasitas maksimum UNIX Inode sering keluar di UAS! Selalu hitung P = BlockSize / PointerSize dulu, baru (12 + P + P^2 + P^3) * BlockSize.'
    },
    {
      bab: '16-17',
      file: 'Pekan 13 · Silberschatz Bab 16 & 17',
      title: 'Bab 16 & 17 — Security & Protection',
      badge: 'Threats, Crypto, Access Matrix, RBAC',
      items: [
        { cmd: 'Security vs Protection & CIA', desc: 'Protection = mekanisme internal kontrol akses resource; Security = pertahanan dari ancaman eksternal/internal. CIA: Confidentiality, Integrity, Availability + Authentication.' },
        { cmd: 'Program & Network Threats', desc: 'Trojan Horse, Trap Door, Logic Bomb, Stack/Buffer Overflow (timpa return address), Virus (butuh host file) vs Worm (mandiri via jaringan). Network: Sniffing, Spoofing, MitM, Replay, DoS/DDoS, Port Scanning.' },
        { cmd: 'Kriptografi & Autentikasi', desc: 'Symmetric (AES/DES — cepat, 1 kunci rahasia) vs Asymmetric (RSA — public/private key, lebih lambat). Hash/MAC (integritas), Digital Signature (enkripsi hash dgn private key), PKI/CA, TLS. Password disimpan sebagai hash + salt (cegah rainbow table), OTP, MFA.' },
        { cmd: 'Protection Principles & Rings', desc: 'Principle of Least Privilege (hak seminimal mungkin), Need-to-Know, Separation of Privilege. Protection Rings (Ring 0 kernel, Ring 3 user), UNIX setuid/setgid.' },
        { cmd: 'Access Matrix & 4 Implementasi', desc: 'Baris = Domain, Kolom = Object, Isi = hak akses (read, write, execute, switch, copy/*, owner, control). Implementasi: Global Table (besar/jarang), ACL (per kolom/objek), Capability List (per baris/domain), Lock-Key.' },
        { cmd: 'Revocation, RBAC & MAC', desc: 'Revocation mudah di ACL, sulit di Capability List (butuh indirection/key/back-pointer). RBAC (hak lewat Role), MAC (kebijakan wajib sistem seperti SELinux) vs DAC (pemilik bebas bagi hak).' }
      ],
      trap: 'Jebakan: ACL memotong Access Matrix per KOLOM (melekat pada Objek), sedangkan Capability List memotong per BARIS (melekat pada Domain/Subjek).'
    },
    {
      bab: '18',
      file: 'Pekan 14 · ch18.pdf (RedHat / Bab 18)',
      title: 'Bab 18 — Virtual Machines & Virtualization',
      badge: 'Hypervisor, VT-x, Live Migration, Container',
      items: [
        { cmd: 'Komponen & Manfaat VM', desc: 'Host (hardware), VMM/Hypervisor, Guest OS. Manfaat: isolasi, konsolidasi server, snapshot, cloning, templating, live migration, fondasi cloud computing.' },
        { cmd: 'Trap-and-Emulate vs Binary Translation', desc: 'Trap-and-Emulate: instruksi sensitif di user mode memicu trap ke VMM (syarat Popek-Goldberg: semua instruksi sensitif harus privileged). Di x86 lama ada instruksi sensitif non-privileged (mis. popf) -> diatasi Binary Translation (VMware).' },
        { cmd: 'Hardware Assistance (VT-x / AMD-V)', desc: 'Menambah mode root vs non-root di CPU + Nested Page Tables (EPT/RVI) sehingga tidak perlu binary translation.' },
        { cmd: 'Tipe Hypervisor & Virtualisasi', desc: 'Type 0 (hardware/firmware: IBM LPAR), Type 1 (bare-metal: VMware ESXi, Xen, Hyper-V, KVM), Type 2 (hosted di OS: VirtualBox, VMware Workstation). Paravirtualization (guest dimodifikasi pakai hypercall, mis. Xen), Programming-env (JVM), Emulation (QEMU).' },
        { cmd: 'Application Containment (Containers)', desc: 'Berbagi SATU kernel host dengan isolasi namespace & cgroups (Docker, LXC, Solaris Zones) -> jauh lebih ringan & cepat start dibanding VM penuh.' },
        { cmd: 'Memory Virtualization & Live Migration', desc: 'ESX hindari double-paging lewat Ballooning (driver curi RAM guest yang idle) & Memory De-duplication (page sharing). Live Migration (6 tahap): pre-copy halaman memori -> iterasi dirty pages -> stop singkat -> transfer state CPU -> resume di host tujuan.' }
      ],
      trap: 'Jebakan: Container (Docker) TIDAK menjalankan guest kernel terpisah (berbagi kernel host), sedangkan Type 1 & Type 2 VM menjalankan guest OS lengkap beserta kernelnya.'
    }
  ],
  checklist: [
    'Menghitung Effective Access Time (EAT) pada Paging + TLB dan pada Demand Paging.',
    'Menelusuri Page Replacement (FIFO + Belady Anomaly, OPT, LRU, Clock/Second-Chance) dan menghitung jumlah page fault.',
    'Menghitung total head movement Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK) dan membedakan level RAID.',
    'Menghitung kapasitas maksimum file pada UNIX Inode (12 Direct + Single + Double + Triple Indirect).',
    'Membedakan ACL (kolom Access Matrix) vs Capability List (baris Access Matrix), serta DAC vs MAC vs RBAC.',
    'Membedakan Trap-and-Emulate, Binary Translation, Hardware Assistance (VT-x), Type 1/2 Hypervisor, Paravirtualization, dan Container.'
  ]
};
