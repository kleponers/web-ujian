# Catatan Lengkap UAS — KOM1314 Komunikasi Data dan Jaringan Komputer (KDJK)

> **Mata Kuliah:** KOM1314 – Komunikasi Data dan Jaringan Komputer (3 SKS: 2-1)  
> **Departemen Ilmu Komputer, FMIPA — IPB University**  
> **Cakupan UAS:** Pertemuan 9 s.d. Pertemuan 15 (Disusun dari seluruh 11 modul slide resmi kuliah & kontrak perkuliahan)

---

## Daftar Isi

1. [Kontrak Perkuliahan KOM1314](#1-kontrak-perkuliahan-kom1314)
2. [Pertemuan 9: Packet-Switching Networks](#2-pertemuan-9-packet-switching-networks)
3. [Pertemuan 10: TCP/IP & IPv4 Classful Addressing](#3-pertemuan-10-tcpip--ipv4-classful-addressing)
4. [Pertemuan 11: IPv4 Classless (CIDR), IPv6, dan TCP/UDP](#4-pertemuan-11-ipv4-classless-cidr-ipv6-dan-tcpudp)
5. [Pertemuan 12: Pengalamatan IP Statis/Dinamis, Routing & Aplikasi Internet](#5-pertemuan-12-pengalamatan-ip-statisdinamis-routing--aplikasi-internet)
6. [Pertemuan 13: Arsitektur Jaringan Lanjut (ATM, Overlay, MPLS, RSVP, VPN, RIPv2)](#6-pertemuan-13-arsitektur-jaringan-lanjut-atm-overlay-mpls-rsvp-vpn-ripv2)
7. [Pertemuan 14: Protokol Sekuriti & Keamanan Jaringan (Network Security + OSPF)](#7-pertemuan-14-protokol-sekuriti--keamanan-jaringan-network-security--ospf)
8. [Pertemuan 15: Manajemen Jaringan & Quality of Service (QoS)](#8-pertemuan-15-manajemen-jaringan--quality-of-service-qos)
9. [Rumus & Tabel Cepat Subnetting CIDR + Jebakan Ujian KDJK](#9-rumus--tabel-cepat-subnetting-cidr--jebakan-ujian-kdjk)

---

## 1. Kontrak Perkuliahan KOM1314

### Identitas & Tim Pengajar
- **Kode / Nama MK:** KOM1314 – Komunikasi Data dan Jaringan Komputer (*Data Communication and Computer Network*)
- **Beban Kredit:** 3(2-1) SKS | **Prasyarat:** Tidak ada
- **Koordinator MK & Praktikum:** Dr.Eng. Heru Sukoco, S.Si., M.T. (**HRS**)
- **Tim Pengajar (Kuliah & Praktikum):**
  1. Dr.Eng. Heru Sukoco, S.Si., M.T. (**HRS**) — K2 / P2
  2. Dr. Hendra Rahmawan, S.Kom., M.T. (**HRW**) — K3 / P3
  3. Dr. Ir. Sri Wahjuni, M.T. (**SWJ**) — K3 / P3
  4. Dr. Shelvie Nidya Neyman, S.Kom., M.Si. (**SNN**) — K1 / P1

### Buku Referensi Utama & Pendukung
- **Buku Utama Kuliah:**
  1. **Leon-Garcia, A. & Widjaja, I.** (2004). *Communication Networks: Fundamental Concepts and Key Architectures*, 2nd Ed. McGraw-Hill.
  2. **Forouzan, B. A. & Fegan, S. C.** (2007). *Data Communications and Networking*. McGraw-Hill.
- **Buku Tambahan (Opsional):**
  - **Kurose, J. F. & Ross, K. W.** (2012). *Computer Networking: A Top-Down Approach*, 6th Ed. Pearson.
  - **Comer, D. E.** (2009). *Computer Networks and Internets*, 5th Ed. Addison-Wesley.
  - **Stallings, W.** (2007). *Data and Computer Communications*, 8th Ed. Pearson.

### Bobot Penilaian & Huruf Mutu
| Komponen Penilaian | Bobot (%) |
| :--- | :---: |
| Tugas Studi Kasus (Individu & Kelompok) | 15% |
| Kuis | 5% |
| UTS Kuliah | 25% |
| **UAS Kuliah** | **25%** |
| Praktikum Proyek Grup | 15% |
| Praktikum Proyek Individu | 15% |
| **Total** | **100%** |

| Huruf Mutu | Rentang Nilai Akhir (NA) | Angka Mutu | Status |
| :---: | :---: | :---: | :--- |
| **A** | $\text{NA} \ge 80$ | 4.0 | Lulus (Istimewa) |
| **AB** | $75 \le \text{NA} < 80$ | 3.5 | Lulus (Sangat Baik) |
| **B** | $70 \le \text{NA} < 75$ | 3.0 | Lulus (Baik) |
| **BC** | $65 \le \text{NA} < 70$ | 2.5 | Lulus (Cukup Baik) |
| **C** | $55 \le \text{NA} < 65$ | 2.0 | Lulus (Cukup) |
| **D** | $45 \le \text{NA} < 55$ | 1.0 | Lulus (Kurang) |
| **E** | $\text{NA} < 45$ | 0.0 | Tidak Lulus |

### Aturan Kehadiran & Ujian
- **Presensi Minimal:** Wajib hadir $\ge 80\%$ untuk kuliah maupun praktikum. Jika $< 80\%$, mahasiswa **tidak diperbolehkan mengikuti UAS** (nilai UAS = 0), kecuali ada izin sah dari dosen/koordinator.
- **Toleransi Keterlambatan:** Maksimal **20 menit** sejak pengajar masuk ruangan.
- **Kuis & Perbaikan:** Tidak ada kuis susulan. Ujian perbaikan **hanya** untuk nilai **D** dan **E** dengan kenaikan huruf mutu maksimum **C**.
- **Catatan Kisi-Kisi UAS (dari slide HRS):** Biasanya *open note* **1 lembar A4 tulis tangan tinta basah** (bukan fotokopi), boleh membawa kalkulator sendiri, dilarang menggunakan HP/tablet. Format soal: Pilihan Ganda / Menjodohkan / Benar-Salah + Essay.

### Peta Topik UAS (Pertemuan 9–15)
| Pertemuan | Pokok Bahasan | Sub-Topik Kunci |
| :---: | :--- | :--- |
| **9** | Jaringan Packet Switching | Topologi jaringan paket, Datagram vs Virtual Circuit, IP Forwarding, Routing (Distance Vector / Bellman-Ford & Link State / Dijkstra) |
| **10** | TCP/IP & IPv4 Classful | Arsitektur TCP/IP, Header IPv4, MTU & Fragmentasi, IPv4 Classful (A–E), Subnetting dasar, Private/Special IP |
| **11** | IPv4 Classless (CIDR), IPv6, TCP/UDP | CIDR, Supernetting, FLSM vs VLSM, Longest Prefix Match, IPv6, UDP, TCP & Kontrol Kongesti |
| **12** | Pengalamatan Dinamis, Routing & Aplikasi Internet | DHCP, NAT/PAT, Mobile IP, Teknik Routing, DNS, HTTP/HTTPS, SMTP/POP3/IMAP, FTP/TFTP/SMB |
| **13** | Arsitektur Jaringan Lanjut | ATM & AAL, Model Overlay vs Peer, MPLS, RSVP, VPN, RIPv2 |
| **14** | Protokol Sekuriti & Keamanan Jaringan | Threat/Attack/Malware, CIA Triad & ITU-T X.800, Kriptografi (Hash, Simetris, Asimetris, DH, PKI), IPSec/SSL/TLS, Firewall, IDS/IPS, OSPF |
| **15** | Manajemen Jaringan & QoS | Rekayasa Trafik (Leaky/Token Bucket), Antrian M/M/1, Bandwidth vs Throughput vs Latency/RTT, IntServ vs DiffServ, SNMP/MIB/SMI/OID, FCAPS |

---

## 2. Pertemuan 9: Packet-Switching Networks

### 2.1 Circuit Switching vs. Packet Switching
| Aspek | Circuit Switching (Materi UTS) | Packet Switching (Materi UAS) |
| :--- | :--- | :--- |
| **Saluran** | *Dedicated channel/circuit* disewa selama sesi komunikasi berlangsung. | Tidak perlu saluran khusus; data dipecah menjadi paket dan dikirim lewat jalur mana saja. |
| **Contoh Jaringan** | PSTN (telepon tradisional), ISDN. | IP (Internet), ATM, Frame Relay, X.25. |
| **Efisiensi Resource** | Rendah untuk trafik *bursty* (saluran menganggur tetap terpakai). | Tinggi karena *statistical multiplexing* (berbagi link antar pengguna). |
| **Delay & Jitter** | Delay konstan setelah *call setup*. | Delay bervariasi (*store-and-forward* + antrian di router). |

### 2.2 Klasifikasi Jaringan Komunikasi
- **Broadcast Network:** Ethernet, Token Ring, FDDI.
- **Switched Network:**
  - *Circuit-Switched:* PSTN, ISDN.
  - *Packet-Switched:*
    1. **Datagram Network** (*Connectionless*): contoh **IP**.
    2. **Virtual Circuit Network** (*Connection-Oriented*): contoh **ATM, Frame Relay, X.25**.

### 2.3 Datagram vs. Virtual Circuit (VC)
| Karakteristik | Datagram (Connectionless) | Virtual Circuit (Connection-Oriented) |
| :--- | :--- | :--- |
| **Setup Koneksi** | Tidak ada (*no connection setup*). Langsung `SEND()` / `RECV()`. | Wajib ada fase *Connection Setup*, transfer data, lalu *Connection Release*. |
| **Pengalamatan Paket** | Setiap paket membawa **alamat tujuan lengkap** (mis. IP tujuan). | Setiap paket hanya membawa **VC Identifier (VCI/VPI atau Label)** lokal per hop. |
| **Rute Paket** | Setiap paket dirutekan secara independen (*hop-by-hop*); jalur bisa berbeda-beda. | Semua paket dalam satu sesi mengikuti **jalur logis yang sama**. |
| **Urutan & Kehandalan** | Paket bisa hilang, duplikat, atau datang tidak berurutan. *Error/flow control* diserahkan ke layer transport (*end-to-end*). | Urutan terjaga; negosiasi parameter QoS dan alokasi resource dapat dilakukan saat *call setup*. |
| **Toleransi Kegagalan** | Tinggi — jika satu router mati, paket berikutnya langsung diarahkan ke rute alternatif. | Rendah — jika satu switch/link di jalur VC gagal, koneksi VC terputus dan harus dibangun ulang. |

**Empat Layanan yang Ditawarkan Jaringan:**
1. *Best-effort connectionless service* (standar IP).
2. *Low-delay connectionless service*.
3. *Connection-oriented reliable stream service*.
4. *Connection-oriented transfer of packets with delay and bandwidth guarantees*.

### 2.4 Store-and-Forward, IP Forwarding vs. Routing
- **Store-and-Forward:** Router menerima seluruh paket terlebih dahulu, memeriksa integritas header (*header checksum*), melihat *routing table*, lalu meneruskannya ke *output interface* berikutnya.
- **Dua Fungsi Utama Routing IP:**
  1. **IP Forwarding** (dijalankan di **OS Kernel**): meneruskan paket dari *input interface* ke *output interface* berdasarkan tabel routing secara **hop-by-hop** (tidak ada satu router pun yang perlu tahu seluruh rute sampai tujuan).
  2. **Routing Algorithm** (dijalankan di **user-level process**): mencari, menghitung, dan membangun tabel routing optimal serta menyebarkan informasi perubahan topologi.
- **Urutan Lookup Tabel Routing pada setiap paket IP:**
  1. Cari *matching host address* (`/32`).
  2. Cari *matching network address* (menggunakan **Longest Prefix Match** pada CIDR).
  3. Gunakan *default entry* (`0.0.0.0/0`).

> **Catatan:** Baik router maupun host memiliki tabel routing, tetapi **host tidak meneruskan paket** antar-interface seperti router.

### 2.5 Autonomous System (AS): Intra-Domain vs. Inter-Domain
- **Domain:** Sekumpulan router yang menjalankan protokol routing yang sama.
- **Autonomous System (AS):** Satu atau lebih domain di bawah satu administrasi tunggal (contoh: jaringan Kampus IPB memiliki **ASN = 17553**).
- **Intra-Domain Routing (IGP — Interior Gateway Protocol):** Routing *di dalam* satu AS. Contoh: **RIP** (sederhana, lama), **OSPF** (lebih baik), **IS-IS**, **IGRP**.
- **Inter-Domain Routing (EGP — Exterior Gateway Protocol):** Routing *antar* AS melalui router perbatasan (*border router*). Contoh: **EGP**, **BGP** (standar Internet modern).

### 2.6 Algoritme Shortest Path: Distance Vector (Bellman-Ford) vs. Link State (Dijkstra)

| Aspek | Distance Vector (Bellman-Ford) | Link State (Dijkstra) |
| :--- | :--- | :--- |
| **Pengetahuan Topologi** | Hanya tahu *cost* ke tetangga langsung & vektor jarak dari tetangga (*routing by rumor*). | Setiap node punya **peta topologi lengkap** seluruh jaringan (LSDB). |
| **Mekanisme Update** | Kirim tabel jarak periodik/saat berubah **hanya ke tetangga langsung**. | **Flooding** (*Link State Broadcast*) ke semua node di jaringan. |
| **Sifat Algoritme** | *Iterative, asynchronous, distributed, self-terminating*. | *Iterative* terpusat di tiap node secara independen; **dijamin konvergen**. |
| **Contoh Protokol** | **RIP**, IGRP, GGP, EGP. | **OSPF**, **IS-IS**. |
| **Analogi Bogor (Slide HRS)** | Petunjuk arah belok per belok dari Kampus IPB Darmaga ke Baranangsiang (kalau Terminal Bubulak tutup, arah macet/salah sebelum *re-converge*). | Membawa **peta lengkap Kota Bogor** — jika satu jalan tutup, rute baru langsung bisa dihitung ulang di setiap belokan. |
| **Kelemahan** | Konvergensi lambat, rentan *routing loop* / *count-to-infinity* jika ada link putus. | Membutuhkan memori/CPU lebih besar & konsistensi pandangan topologi semua node. |

#### A. Algoritme Dijkstra (Link State)
- **Notasi:** $c(i,j)$ = biaya link langsung dari $i$ ke $j$ ($\infty$ jika bukan tetangga); $D(v)$ = estimasi biaya terpendek dari sumber $A$ ke $v$; $p(v)$ = *predecessor* sebelum $v$; $N$ = himpunan node yang sudah final.
- **Langkah:**
  1. **Inisialisasi:** $N = \{A\}$. Untuk setiap $v$: jika bertetangga dengan $A$, $D(v) = c(A,v)$; selain itu $D(v) = \infty$.
  2. **Loop** hingga semua node masuk ke $N$:
     - Pilih node $w \notin N$ dengan $D(w)$ **minimum**, lalu tambahkan $w$ ke $N$.
     - Untuk setiap tetangga $v$ dari $w$ yang belum di $N$:
       $$D(v) = \min\big(D(v),\; D(w) + c(w,v)\big)$$

**Contoh Iterasi Dijkstra dari Sumber A (Slide 40 HRS):**
| Step | $N$ | $D(B), p(B)$ | $D(C), p(C)$ | $D(D), p(D)$ | $D(E), p(E)$ | $D(F), p(F)$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 0 | `A` | `2, A` | `5, A` | **`1, A`** | $\infty$ | $\infty$ |
| 1 | `AD` | `2, A` | `4, D` | — | **`2, D`** | $\infty$ |
| 2 | `ADE` | **`2, A`** | `3, E` | — | — | `4, E` |
| 3 | `ADEB` | — | **`3, E`** | — | — | `4, E` |
| 4 | `ADEBC` | — | — | — | — | **`4, E`** |
| 5 | `ADEBCF` | — | — | — | — | — |

#### B. Algoritme Bellman-Ford (Distance Vector)
- **Persamaan Bellman-Ford** di node $X$ untuk tujuan $Y$ melalui tetangga $Z$:
  $$D_X(Y, Z) = c(X, Z) + \min_{w} D_Z(Y, w)$$
- Setiap node memelihara **Distance Table** (baris = semua tujuan, kolom = semua tetangga langsung). Nilai minimum pada setiap baris menjadi entri di **Routing Table** (`destination -> outgoing link, cost`).
- **Contoh Slide 48 (Graf segitiga $X, Y, Z$ dengan $c(X,Y)=2$, $c(Y,Z)=1$, $c(X,Z)=7$):**
  - $D_X(Y, Z) = c(X,Z) + \min_w D_Z(Y,w) = 7 + 1 = 8$ (kalah dari jalur langsung $c(X,Y)=2$).
  - $D_X(Z, Y) = c(X,Y) + \min_w D_Y(Z,w) = 2 + 1 = 3$ (lebih murah dari jalur langsung $7$, jadi $X$ ke $Z$ lewat $Y$!).

### 2.7 Congestion Control Dasar
- **Kongesti (Congestion):** Kondisi ketika beban trafik melebihi kapasitas router/link sehingga antrian membengkak, *delay* melonjak, *packet loss* terjadi, dan *throughput* justru anjlok (*congestion collapse*).
- **Pendekatan Dasar:**
  - *Open-loop (Preventif):* Admission control, traffic shaping (Leaky/Token bucket), reservasi resource.
  - *Closed-loop (Reaktif):* Umpan balik dari jaringan (Choke packet / ECN / deteksi *packet loss* & *timeout* pada TCP).

---

## 3. Pertemuan 10: TCP/IP & IPv4 Classful Addressing

### 3.1 Konsep Internetworking & Model TCP/IP
- **Internetworking** (*inter* = antar, *networking*): Konsep menghubungkan berbagai jenis jaringan fisik yang heterogen (Ethernet, Wi-Fi, FDDI, PPP, ATM) agar setiap host dapat saling bertukar paket secara universal.
- **`internet` (i kecil) vs. `Internet` (I besar):**
  - `internet`: Kumpulan beberapa jaringan yang saling terhubung (misalnya antar dua organisasi).
  - `Internet`: Sistem jaringan global publik terbesar di dunia berbasis **TCP/IP** (istilah pertama kali muncul di **RFC 675** tahun 1974 oleh Vint Cerf, Yogen Dalal, Carl Sunshine).
- **Enkapsulasi & PDU pada TCP/IP (4 Lapisan):**
  1. **Application Layer** (HTTP, SMTP, DNS, FTP) $\rightarrow$ PDU: **Message / Data**
  2. **Transport Layer** (TCP, UDP) $\rightarrow$ PDU: **Segment** (TCP) / **Datagram** (UDP) — menggunakan **Port Address** (L4, mis. HTTP = 80).
  3. **Internet Layer** (IP, ICMP, ARP, IGMP) $\rightarrow$ PDU: **Packet / Datagram** — menggunakan **Logical Address / IP** (L3, 32-bit / 4 byte).
  4. **Network Interface / Link Layer** (Ethernet, PPP, ATM) $\rightarrow$ PDU: **Frame** — menggunakan **Physical Address / MAC** (L2, 48-bit / 6 byte: 24-bit OUI vendor + 24-bit serial number, ditulis 12 digit heksa, mis. `00:90:27:96:68:07`).

### 3.2 Model Layanan IP & Format Header IPv4
- **IP Service Model (RFC 791):**
  1. **Unreliable / Best-Effort Delivery:** Tidak menjamin paket sampai, bisa hilang atau duplikat.
  2. **Connectionless:** Tidak ada *handshake* sebelum pengiriman.
  3. **Datagram-based:** Setiap paket berdiri sendiri $\rightarrow$ jalur bisa berbeda, waktu kedatangan berbeda, urutan bisa acak.
- **Ukuran Header IPv4:** Minimum **20 byte** (tanpa Options), maksimum **60 byte** (Options hingga 40 byte).

| Field Header IPv4 | Ukuran | Fungsi Utama |
| :--- | :---: | :--- |
| **Version** | 4 bit | Versi IP (`4` untuk IPv4). |
| **IHL / HLen** | 4 bit | Panjang header dalam satuan *32-bit words* (min `5` = 20 byte, maks `15` = 60 byte). |
| **TOS / DiffServ (DS)** | 8 bit | Prioritas layanan paket (kini dipakai DiffServ/DSCP & ECN). |
| **Total Length** | 16 bit | Panjang total paket IP (header + data), maks **65.535 byte**. |
| **Identification** | 16 bit | ID unik untuk mengelompokkan fragmen dari datagram yang sama. |
| **Flags** | 3 bit | Kontrol fragmentasi: bit 0 (reserved), **DF** (*Don't Fragment*), **MF** (*More Fragments*). |
| **Fragment Offset** | 13 bit | Posisi data fragmen terhadap datagram asli (dalam satuan **8 byte**). |
| **Time to Live (TTL)** | 8 bit | Jumlah hop maksimum; dikurangi 1 di tiap router. Jika `0`, paket dibuang & dikirim ICMP *Time Exceeded*. |
| **Protocol** | 8 bit | Protokol layer atas: **ICMP = 1**, **TCP = 6**, **UDP = 17**. |
| **Header Checksum** | 16 bit | Deteksi error **khusus header IP** (16-bit *1's complement sum*). **Wajib dihitung ulang di setiap router** karena TTL berkurang 1! |
| **Source IP Address** | 32 bit | Alamat IP pengirim. |
| **Destination IP Address** | 32 bit | Alamat IP tujuan. |
| **Options + Padding** | 0–40 byte | Fitur tambahan (timestamp, security, route) + padding agar kelipatan 32 bit. |

### 3.3 MTU, Fragmentasi, dan Reassembly
- **MTU (Maximum Transmission Unit):** Ukuran maksimum payload data yang bisa dibawa oleh satu frame teknologi jaringan fisik (Ethernet = **1500 byte** payload / 1518 byte frame; FDDI = 4500 byte; ATM cell = 53 byte).
- Jika **Ukuran Datagram > MTU**, router melakukan **Fragmentation**:
  - Setiap fragmen adalah datagram mandiri (*self-contained*) dengan `Identification` yang sama.
  - Fragmen non-terakhir memiliki flag `MF = 1` dan panjang data harus kelipatan **8 byte**; fragmen terakhir `MF = 0`.
  - **Reassembly** ditunda dan **hanya dilakukan di destination host** (bukan di router perantara). Jika satu fragmen hilang, seluruh datagram gagal dirakit ulang.

### 3.4 IPv4 Classful Addressing (Kelas A, B, C, D, E)
Alamat IPv4 berukuran **32 bit** (4 oktet, format *dotted-decimal* `0–255`), terdiri dari **NetID** dan **HostID** (dikelola RIR: ARIN, RIPE, APNIC).

| Kelas | Bit Awal | Oktet Pertama | Panjang NetID / HostID | Default Mask | Jumlah Network | Jumlah Usable Host / Net | Kegunaan |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A** | `0` | `1 – 126`* | 8 bit (7) / 24 bit | `255.0.0.0` (`/8`) | $2^7 - 2 = 126$ | $2^{24} - 2 = 16.777.214$ | Jaringan sangat besar |
| **B** | `10` | `128 – 191` | 16 bit (14) / 16 bit | `255.255.0.0` (`/16`) | $2^{14} = 16.384$ | $2^{16} - 2 = 65.534$ | Jaringan menengah |
| **C** | `110` | `192 – 223` | 24 bit (21) / 8 bit | `255.255.255.0` (`/24`) | $2^{21} = 2.097.152$ | $2^8 - 2 = 254$ | Jaringan kecil |
| **D** | `1110` | `224 – 239` | — (28-bit Multicast) | — | — | — | **Multicast** (RFC 1112) |
| **E** | `1111` | `240 – 255` | — | — | — | — | **Eksperimental / Reserved** |

*\*Oktet `0` dicadangkan untuk default/this network dan `127` untuk loopback. Proporsi ruang IPv4: Kelas A = 50%, Kelas B = 25%, Kelas C = 12,5%, Kelas D & E = 12,5%.*

### 3.5 Aturan Pengalamatan, Alamat Khusus & Private IP (RFC 1918)
**Aturan Utama:**
1. HostID **all-0s** $\rightarrow$ **Network Address** (identitas jaringan, tidak boleh dipakai host).
2. HostID **all-1s** $\rightarrow$ **Directed Broadcast Address** (broadcast ke seluruh host dalam jaringan tersebut, tidak boleh dipakai host).
3. HostID harus **unik** dalam satu jaringan.

**Alamat Khusus yang Wajib Hafal:**
- `0.0.0.0`: *This host on this network* / *default route* (`0.0.0.0/0`).
- `255.255.255.255`: *Limited broadcast* (ke seluruh host di jaringan lokal).
- `127.0.0.0/8` (mis. `127.0.0.1`): **Local Loopback** (*this node*). Paket tidak pernah keluar dari NIC lokal; dipakai untuk menguji *network software/stack*.
- **Private IP Addresses (RFC 1918)** — *unregistered*, tidak boleh di-routing di Internet publik (harus lewat **NAT**):
  1. `10.0.0.0 – 10.255.255.255` (**`10.0.0.0/8`**)
  2. `172.16.0.0 – 172.31.255.255` (**`172.16.0.0/12`**)
  3. `192.168.0.0 – 192.168.255.255` (**`192.168.0.0/16`**)

> **Cek Cepat (dari Assignment #1 HRS):** `192.167.8.1` = **PUBLIK** (bukan `192.168.x.x`!); `172.17.16.8` = **PRIVAT** (masuk `172.16–172.31`); `10.8.8.8` = **PRIVAT**; `8.8.8.8`, `1.1.1.3`, `191.108.3.3` = **PUBLIK**.

### 3.6 Subnetting Classful & Utiliti Pengujian Jaringan
- **Ide Dasar Subnetting:** Memecah sebagian bit *HostID* menjadi **SubnetID**, mengubah hierarki 2 tingkat (`Network – Host`) menjadi **3 tingkat (`Network – Subnet – Host`)**.
- **Manfaat:** Menghemat IP, memperkecil *broadcast domain*, mengurangi kompleksitas tabel routing eksternal (router luar tidak perlu tahu struktur subnet internal), dan mengatasi perbedaan topologi fisik.
- **Contoh Masking `/27` (Slide 36–38 HRS):** IP `167.205.9.41`, Mask `255.255.255.224` (`/27`):
  - Sisa bit host = $32 - 27 = 5$ bit $\rightarrow$ ukuran blok = $2^5 = 32$ alamat (30 usable host).
  - Blok oktet terakhir: `0–31`, **`32–63`**, `64–95`, `96–127`, `128–159`, `160–191`, `192–223`, `224–255`.
  - Karena `41` berada di blok `32–63` $\rightarrow$ Network = `167.205.9.32`, Broadcast = `167.205.9.63`, Usable Host = `167.205.9.33 – 167.205.9.62`.
- **Utiliti Pengujian:** `ping` (uji konektivitas ICMP: `ping 127.0.0.1` cek TCP/IP stack, `ping <IP sendiri>` cek NIC, `ping <gateway>` cek jaringan), `tracert` (Windows) / `traceroute` (Linux), `ipconfig` / `ifconfig`, `netstat -r` atau `route print` (lihat tabel routing host).

---

## 4. Pertemuan 11: IPv4 Classless (CIDR), IPv6, dan TCP/UDP

### 4.1 5 Masalah Classful & Solusinya
1. Kekurangan alamat jaringan besar (Kelas A & B habis).
2. Hierarki 2 tingkat tidak cocok untuk jaringan besar $\rightarrow$ **Fix #1: Subnetting**.
3. Tidak fleksibel (butuh 2.000 host: Kelas B boros ~63.500 IP, Kelas C kurang harus minta 8–10 blok) $\rightarrow$ **Fix #2: CIDR**.
4. **Pembengkakan tabel routing** backbone Internet (2 juta+ jaringan Kelas C pada tahun 1993) $\rightarrow$ **Fix #2: CIDR (Route Aggregation / Supernetting)**.
5. Ruang alamat 32-bit habis $\rightarrow$ **Fix #3: IPv6 (128-bit)**.

### 4.2 CIDR (Classless Inter-Domain Routing) — RFC 1518 & 1519
- **Konsep:** Meninggalkan pembagian kelas A/B/C; panjang *network prefix* (`/n`) boleh sembarang ($0 \le n \le 32$).
- **Logical AND:** Untuk menentukan *Network Address*, lakukan operasi bit-per-bit `IP Address AND Subnet Mask` (`1 AND 1 = 1`, lainnya `0`).
- **Supernetting / Route Aggregation:** Menggabungkan beberapa blok jaringan berurutan menjadi **satu entri prefix yang lebih pendek** di router backbone agar tabel routing jauh lebih ringkas.
  - *Contoh (Slide 44 HRS):* ISP punya `206.0.64.0/18` ($2^{14} = 16.384$ IP). Klien butuh 800 host $\rightarrow$ cukup beri 1 blok `/22` (mis. `206.0.68.0/22` = $2^{10} = 1.024$ IP), jauh lebih hemat daripada 1 Kelas B atau 4 rute Kelas C terpisah.
- **Longest Prefix Match (LPM):** Saat beberapa entri di tabel routing cocok dengan IP tujuan, router **selalu memilih entri dengan panjang prefix (`/n`) terbesar (paling spesifik)**.

### 4.3 FLSM vs. VLSM (Contoh Soal ILKOM IPB — Slide HRS)
- **FLSM (Fixed Length Subnet Mask):** Semua subnet memakai panjang prefix yang **sama** (mengikuti kebutuhan jaringan terbesar). Sederhana, tetapi boros alamat IP pada subnet kecil.
- **VLSM (Variable Length Subnet Mask):** Setiap subnet memakai prefix **berbeda** sesuai kebutuhan host masing-masing. **Aturan emas VLSM:** Selalu alokasikan dari kebutuhan host **terbesar ke terkecil**!

**Contoh Penyelesaian Soal Assignment HRS (Blok `150.100.0.0/24` untuk 4 divisi ILKOM):**
Kebutuhan: ILKOM = 27 host, CSN = 13 host, SEIS = 6 host, CIO = 2 host.
- **Jika pakai FLSM:** Patokan terbesar = 27 host $\rightarrow$ butuh minimal $2^5 - 2 = 30$ host $\rightarrow$ semua subnet pakai **`/27`** (`255.255.255.224`, blok 32 IP). Total terpakai = $4 \times 32 = 128$ IP.
- **Jika pakai VLSM (urut besar $\rightarrow$ kecil):**
  1. **ILKOM (27 host):** butuh $\ge 27+2 = 29 \rightarrow 32$ IP (`2^5`) $\rightarrow$ `150.100.0.0/27` (Range: `.1 – .30`, Bcast: `.31`)
  2. **CSN (13 host):** butuh $\ge 13+2 = 15 \rightarrow 16$ IP (`2^4`) $\rightarrow$ `150.100.0.32/28` (Range: `.33 – .46`, Bcast: `.47`)
  3. **SEIS (6 host):** butuh $\ge 6+2 = 8 \rightarrow 8$ IP (`2^3`) $\rightarrow$ `150.100.0.48/29` (Range: `.49 – .54`, Bcast: `.55`)
  4. **CIO (2 host):** butuh $\ge 2+2 = 4 \rightarrow 4$ IP (`2^2`) $\rightarrow$ `150.100.0.56/30` (Range: `.57 – .58`, Bcast: `.59`)
  - Total terpakai hanya **60 IP** (sangat hemat!).

### 4.4 IPv6 (Internet Protocol Version 6)
- **Motivasi:** Habisnya ruang alamat IPv4, keterbatasan NAT, serta ledakan perangkat mobile & **Internet of Things (IoT)**.
- **Ukuran & Format:** **128 bit** ($\approx 3{,}4 \times 10^{38}$ atau 340 *undecillion* alamat). Ditulis dalam **8 hextet** (masing-masing 16 bit = 4 digit heksadesimal, total 32 digit heksa, *case-insensitive*) dipisahkan titik dua (`:`).
- **Dua Aturan Kompresi IPv6 (Wajib Hafal!):**
  1. **Rule 1 — Omit Leading Zeros:** Hapus angka `0` di depan setiap hextet (**bukan** *trailing zeros*!). Contoh: `01ab` $\rightarrow$ `1ab`, `0a00` $\rightarrow$ `a00`, `0000` $\rightarrow$ `0`.
  2. **Rule 2 — Double Colon (`::`):** Mengganti satu rangkaian kontinyu hextet bernilai `0` semua. **Hanya boleh digunakan SATU KALI** dalam satu alamat IPv6!
     - *Benar:* `2001:0db8:0000:1111:0000:0000:0000:0200` $\rightarrow$ `2001:db8:0:1111::200`.
     - *Salah:* `2001:db8::abcd::1234` (ambiguitas jumlah hextet 0).
- **Prefix Length IPv6:** Ditulis `/0` s.d. `/128`. Standar yang sangat direkomendasikan adalah **`/64`** (64-bit Network Prefix + 64-bit Interface ID).
- **Kelebihan IPv6 dibanding IPv4:** Ruang alamat raksasa (tidak butuh NAT), header tetap 40 byte yang lebih sederhana (tanpa *header checksum* dan tanpa fragmentasi di router), *auto-configuration* (SLAAC via *Router Advertisement*), dan dukungan keamanan IPSec bawaan.

### 4.5 Perbandingan TCP vs. UDP & Kontrol Aliran/Kongesti

| Aspek | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
| :--- | :--- | :--- |
| **Koneksi** | *Connection-oriented* & *stateful* (**3-Way Handshake**: `SYN` $\rightarrow$ `SYN-ACK` $\rightarrow$ `ACK`; **4-Way Termination**: `FIN` $\rightarrow$ `ACK` $\rightarrow$ `FIN` $\rightarrow$ `ACK`). | *Connectionless* & *stateless*. |
| **Kehandalan** | **Reliable** (ACK, retransmission, sequence number, pengiriman terurut). | **Unreliable / Best-effort** (tanpa ACK, tanpa retransmission, tanpa pengurutan). |
| **Overhead Header** | Minimum **20 byte** (kompleks). | **8 byte** saja (Source Port, Dest Port, Length, Checksum) — sangat ringan. |
| **Flow & Congestion Control** | **Ada** (Sliding Window, Slow Start, Congestion Avoidance). | **Tidak ada**. |
| **Contoh Aplikasi** | HTTP/HTTPS, FTP, SMTP, POP3, IMAP, SSH, DNS Zone Transfer. | DNS query, DHCP, TFTP, SNMP, VoIP, Video Streaming, Online Gaming. |

- **6 Control Bits (Flags) pada Header TCP:**
  - `URG` (*Urgent*), `ACK` (*Acknowledgment*), `PSH` (*Push*), `RST` (*Reset* koneksi), `SYN` (*Synchronize sequence numbers*), `FIN` (*Finish* / akhiri pengiriman).
- **Flow Control vs. Congestion Control pada TCP:**
  - **Flow Control:** Mencegah pengirim membanjiri **buffer penerima** (dikendalikan oleh *Receive Window* / `rwnd` dari penerima).
  - **Congestion Control:** Mencegah pengirim membanjiri **jaringan/router** (dikendalikan oleh *Congestion Window* / `cwnd` di pengirim; batas kirim = $\min(\text{cwnd}, \text{rwnd})$):
    1. **Slow Start:** `cwnd` mulai dari 1 MSS dan tumbuh **eksponensial** (kali 2 tiap RTT) sampai mencapai `ssthresh`.
    2. **Congestion Avoidance (AIMD — Additive Increase Multiplicative Decrease):** Setelah `cwnd >= ssthresh`, tumbuh **linear** (+1 MSS tiap RTT).
    3. **Reaksi Packet Loss:** Jika **3 Duplicate ACK** (*Fast Retransmit / Fast Recovery*), `ssthresh = cwnd / 2` dan `cwnd` diturunkan setengahnya. Jika **Timeout**, `ssthresh = cwnd / 2` dan `cwnd` di-reset kembali ke **1 MSS**.

---

## 5. Pertemuan 12: Pengalamatan IP Statis/Dinamis, Routing & Aplikasi Internet

*(Disusun dari Slide Dosen SNN: Modul 10 Network Services & Silabus KOM1314)*

### 5.1 Pengalamatan IP Statis vs. Dinamis (DHCP)
- **Statis:** Administrator memasukkan IP, subnet mask, default gateway, dan DNS secara manual (cocok untuk server, router, printer).
- **Dinamis (DHCP — Dynamic Host Configuration Protocol):** Mengotomatiskan alokasi IPv4 dari rentang **Pool** untuk jangka waktu tertentu (**Lease Time / Periode Sewa**). Dienkapsulasi di atas **UDP** (Server port **67**, Client port **68**).
- **Operasi DHCP (Siklus DORA + NAK):**
  1. **`DHCPDISCOVER`** (Client $\rightarrow$ Broadcast): Mencari server DHCP yang aktif.
  2. **`DHCPOFFER`** (Server $\rightarrow$ Unicast/Broadcast): Menawarkan IP + parameter jaringan (mask, gateway, DNS, lease time).
  3. **`DHCPREQUEST`** (Client $\rightarrow$ Broadcast): Menyatakan menerima tawaran dari server tertentu.
  4. **`DHCPACK`** (Server $\rightarrow$ Unicast): Mengonfirmasi penyewaan IP selesai.
  5. **`DHCPNAK`**: Dikirim server jika tawaran sudah tidak valid $\rightarrow$ klien harus mengulang dari `DHCPDISCOVER`.

### 5.2 NAT & PAT (Network / Port Address Translation)
- **Fungsi NAT:** Menerjemahkan **Private IPv4** (RFC 1918) di jaringan lokal (*stub network*) menjadi **Public IPv4** (dari **NAT Pool**) di *border router* agar perangkat lokal dapat mengakses Internet sekaligus menghemat alamat IPv4 publik.
- **PAT (Port Address Translation / Overload NAT):** Memetakan **banyak** alamat IPv4 private ke **satu** (atau sedikit) alamat IPv4 publik dengan menambahkan **nomor port sumber TCP/UDP unik** (atau *Query ID* untuk ICMP) pada tabel translasi agar setiap sesi dapat dibedakan.
- *Catatan:* Solusi permanen atas keterbatasan IPv4 dan NAT adalah migrasi ke **IPv6**.

### 5.3 Mobile IP
- Memungkinkan perangkat mobile berpindah antar jaringan (*foreign network*) sambil tetap mempertahankan **Home Address** permanennya agar sesi TCP tidak putus.
- **Komponen Utama:**
  - **Home Agent (HA):** Router di *home network* yang mencegat paket menuju *Home Address* dan meneruskannya lewat *tunnel* ke *Care-of Address*.
  - **Foreign Agent (FA):** Router di jaringan asing yang menyediakan **Care-of Address (CoA)** sementara.
  - **Triangle Routing:** Correspondent Node $\rightarrow$ Home Agent $\rightarrow$ (tunnel) $\rightarrow$ Mobile Node $\rightarrow$ langsung kembali ke Correspondent Node.

### 5.4 Teknik Routing (Statis vs. Dinamis, Unicast vs. Multicast)
- **Default Gateway:** Router di jaringan lokal yang memiliki IP dalam segmen yang sama dengan host dan menjadi pintu keluar (*default route*) menuju jaringan remote.
- **Static Routing:** Rute dikonfigurasi manual oleh admin (aman, hemat CPU/bandwidth, cocok untuk jaringan kecil/stub, tapi tidak adaptif jika link putus).
- **Dynamic Routing:** Router saling bertukar informasi rute otomatis via protokol (RIP, OSPF, BGP); adaptif terhadap perubahan topologi.
- **Unicast vs. Multicast Routing:** Unicast mengirim paket *one-to-one*; Multicast mengirim *one-to-many* ke grup alamat Kelas D (`224.0.0.0–239.255.255.255`) menggunakan **IGMP** untuk manajemen anggota grup dan *multicast routing tree* (mis. PIM/DVMRP).

### 5.5 Aplikasi-Aplikasi Internet (Slide Dosen SNN)

| Layanan / Protokol | Transport & Port | Mekanisme & Poin Penting |
| :--- | :---: | :--- |
| **DNS** (*Domain Name System*) | **UDP 53** (query); **TCP 53** (zone transfer / >512 byte) | Memetakan FQDN $\leftrightarrow$ IP secara hierarkis (*Root $\rightarrow$ TLD [gTLD/ccTLD] $\rightarrow$ Second-level $\rightarrow$ Subdomain*). Cek cache lokal $\rightarrow$ *Recursive query* $\rightarrow$ *Authoritative server*. Format pesan: *Question, Answer (RR), Authority, Additional*. **DDNS** untuk update IP dinamis; **WHOIS** (TCP) untuk cek pemilik domain. |
| **FTP** (*File Transfer Protocol*) | **TCP 21** (Control), **TCP 20** (Data) | Menggunakan **2 koneksi terpisah**: *Control Connection* (perintah) dan *Data Connection* (transfer file). |
| **TFTP** (*Trivial FTP*) | **UDP 69** | Transfer file sederhana, ringan, tanpa autentikasi kompleks. |
| **SMB** (*Server Message Block*) | TCP 445 | Protokol *client/server request-response* untuk berbagi file dan printer (andalan jaringan Microsoft Windows). |
| **SMTP** (*Simple Mail Transfer*) | **TCP 25** | Mengirim email (*store-and-forward*) dari klien ke server atau antar mail server. |
| **POP3** (*Post Office Protocol v3*) | **TCP 110** | Mengambil email: pesan **diunduh ke klien dan dihapus dari server** (secara default). |
| **IMAP** | **TCP 143** | Mengambil email: **salinan** diunduh ke klien, **pesan asli tetap tersimpan di server** & mendukung sinkronisasi hierarki folder lintas perangkat. |
| **HTTP** (*Hypertext Transfer*) | **TCP 80** | *Request/response* untuk web (tidak terenkripsi). 6 metode utama: **`GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`, `CONNECT`**. Kode status: **1xx** (Informational: 100 Continue), **2xx** (Success: 200 OK, 202 Accepted), **3xx** (Redirection), **4xx** (Client Error: 403 Forbidden, 404 Not Found), **5xx** (Server Error). |
| **HTTP/2** | TCP 80 / 443 | Mengatasi latensi HTTP/1.1 dengan 4 fitur: **Multiplexing**, **Server PUSH**, **Protokol Biner**, dan **Kompresi Header**. |
| **HTTPS** | **TCP 443** | HTTP yang diamankan dengan autentikasi & enkripsi **SSL/TLS** (HTTP/2 menggunakan ekstensi **ALPN** pada TLS 1.2+). |

---

## 6. Pertemuan 13: Arsitektur Jaringan Lanjut (ATM, Overlay, MPLS, RSVP, VPN, RIPv2)

### 6.1 ATM (Asynchronous Transfer Mode) & AAL
- **Tujuan ATM:** Dirancang untuk menyediakan **end-to-end QoS** bagi trafik beragam (suara, video, data) menggunakan sel berukuran tetap **53 byte** (5 byte header + 48 byte payload) berbasis *virtual circuit* (VPI/VCI).
- **Model Referensi B-ISDN (3 Plane):** *User Plane*, *Control Plane*, dan *Management Plane*.
- **ATM Adaptation Layer (AAL):** Melakukan **SAR** (*Segmentation and Reassembly*) dari PDU layer atas ke sel ATM 48 byte.
  - **AAL 0 (Class X):** *Raw cells* (48 byte murni).
  - **AAL 1 (Class A):** *Constant Bit Rate (CBR)*, sinkron, *connection-oriented* (emulasi sirkuit T1/E1).
  - **AAL 2 (Class B):** *Variable Bit Rate Real-Time (VBR-RT)*, sinkron, *connection-oriented* (Voice over ATM, video terkompresi).
  - **AAL 3/4 (Class C/D):** VBR data, *connection-oriented/connectionless*, overhead tinggi (4 byte/sel).
  - **AAL 5 (Class C/D — SEAL / Simple and Efficient Adaptation Layer):** **Paling banyak dipakai untuk data IP** (*Classical IP over ATM*, *Ethernet over ATM*, *LANE*). Overhead sangat rendah (hanya trailer 8 byte di akhir PDU + 1 bit PTI di sel terakhir).

### 6.2 Taksonomi IP Forwarding: Overlay Model vs. Peer Model
1. **Pure Destination-Based Forwarding:** Router konvensional yang dimodifikasi internalnya (bus backplane $\rightarrow$ *switch backplane*, IP lookup engine di tiap interface $\rightarrow$ *Gigabit Router*). Tetap memakai *longest prefix match* IP.
2. **Switched Forwarding:** Menggunakan **label pendek berukuran tetap** (*direct indexing* di hardware, sangat cepat) alih-alih prefix IP yang panjang & bervariasi. Terbagi menjadi dua pendekatan:
   - **Overlay Model:** Jaringan IP berjalan *di atas* jaringan ATM secara terpisah (2 topologi & 2 protokol routing terpisah $\rightarrow$ kompleks & masalah $N^2$ VC mesh). Contoh: **Classical IP over ATM**, **LANE** (*LAN Emulation*), **NHRP** (*Next-Hop Resolution Protocol*), **MPOA** (*Multiprotocol over ATM*).
   - **Peer Model:** Router dan switch terintegrasi dalam satu arsitektur routing bersama. Contoh terbaik: **MPLS**.

### 6.3 MPLS (Multiprotocol Label Switching)
- **Konsep:** Model *peer* yang menggabungkan kecepatan *switching* Layer 2 dengan kecerdasan *routing* Layer 3 (sering disebut **Layer 2.5**).
- **Cara Kerja:**
  - **LER (Label Edge Router / Ingress):** Mengklasifikasikan paket IP masuk ke dalam **FEC (Forwarding Equivalence Class)** dan memasang label tetap (*Label Push*).
  - **LSR (Label Switch Router / Core):** Meneruskan paket di sepanjang **LSP (Label Switched Path)** hanya dengan melihat & menukar label (*Label Swap*) tanpa perlu *IP lookup* berulang.
  - **Egress LER:** Melepas label (*Label Pop*) dan meneruskan paket IP ke tujuan akhir.
- **Keunggulan:** Forwarding sangat cepat, mendukung **Traffic Engineering (TE)**, QoS, dan **MPLS VPN**.

### 6.4 RSVP (Resource Reservation Protocol)
- Protokol pensinyalan pada arsitektur **IntServ** untuk melakukan reservasi *bandwidth* dan *buffer* secara eksplisit di setiap router sepanjang jalur suatu *flow*.
- **Mekanisme:** Pengirim mengirim pesan **`PATH`** ke tujuan; penerima membalas dengan pesan **`RESV`** (*receiver-initiated*) ke arah pengirim untuk memesan resource di setiap hop. Menggunakan *soft state* (harus di-refresh berkala).
- **Flow Descriptor (Admission Control):**
  1. **Filterspec:** Mengidentifikasi paket mana yang termasuk dalam *flow* tersebut (dipakai oleh *Classifier*).
  2. **Flowspec:** Berisi **Tspec** (*Traffic Specification*, mendeskripsikan pola trafik lewat parameter token bucket) dan **Rspec** (*Request Specification*, mendeskripsikan QoS yang diminta: bandwidth, delay, loss).

### 6.5 VPN (Virtual Private Network)
- **Definisi:** Jaringan privat virtual yang dibangun di atas infrastruktur jaringan publik (Internet) melalui mekanisme **tunneling** dan **enkripsi** agar data tetap rahasia dan terautentikasi.
- **Jenis Umum:**
  - **Site-to-Site VPN:** Menghubungkan dua jaringan kantor cabang antar-gateway (umumnya pakai **IPSec**).
  - **Remote-Access VPN:** Menghubungkan pengguna individu/mobile ke jaringan kantor (pakai **IPSec** atau **SSL/TLS VPN**).

### 6.6 RIPv2 (Routing Information Protocol Version 2)
- Protokol **Distance Vector (IGP)** berbasis Bellman-Ford dengan metrik **hop count** (maksimum **15 hop**; **16 = unreachable**).
- **Peningkatan RIPv2 atas RIPv1:**
  - Mendukung **Classless Routing (CIDR & VLSM)** karena menyertakan *subnet mask* dalam paket update.
  - Menggunakan alamat **Multicast `224.0.0.9`** (bukan broadcast `255.255.255.255` seperti RIPv1).
  - Mendukung **autentikasi** (plain-text & MD5) untuk keamanan pertukaran rute.
  - Menggunakan UDP port **520** dengan update periodik tiap **30 detik**.

---

## 7. Pertemuan 14: Protokol Sekuriti & Keamanan Jaringan (Network Security + OSPF)

*(Disusun dari Slide HRS: Intro Sekuriti & Slide Pertemuan 13/14 Network Security Cisco ENSA)*

### 7.1 Terminologi Dasar, Threat Actors, dan Malware
- **Istilah Kunci:**
  - **Asset:** Segala sesuatu bernilai bagi organisasi (data, perangkat, SDM).
  - **Vulnerability:** Kelemahan sistem yang bisa dieksploitasi.
  - **Threat (Ancaman):** Potensi bahaya terhadap aset.
  - **Exploit:** Mekanisme yang memanfaatkan *vulnerability*.
  - **Attack (Serangan):** Aksi nyata/cerdas dan disengaja untuk merusak/mencuri.
  - **Mitigation:** Langkah pencegahan/penanggulangan risiko.
  - **Risk:** Probabilitas threat mengeksploitasi vulnerability $\times$ dampaknya.
  - **Data Loss / Exfiltration:** Kebocoran data (via email, perangkat tak terenkripsi, cloud, USB, hard copy, kontrol akses lemah) $\rightarrow$ dicegah dengan **DLP** (*Data Loss Prevention*).
- **Threat Actors:**
  - **White Hat** (etis/legal), **Gray Hat** (abu-abu, *vulnerability broker*, *hacktivist* mis. Anonymous), **Black Hat** (kriminal siber untuk keuntungan/merusak).
  - **Script Kiddies** (pemula memakai skrip jadi), **State-Sponsored** (didukung negara, memakai *zero-day vulnerability*, contoh: **Stuxnet**).
- **Jenis Malware:**
  - **Virus:** Menempel pada file/program, **butuh aksi manusia** untuk menyebar (Boot sector, Macro, Program, Script, Firmware).
  - **Worm:** **Mereplikasi diri otomatis** lewat jaringan tanpa aksi pengguna dengan mengeksploitasi celah sistem.
  - **Trojan Horse:** Menyamar sebagai program sah/bermanfaat (Remote-access, Data-sending, Keylogger, Proxy, Destructive).
  - **Ransomware:** Mengenkripsi file korban dan meminta tebusan.
  - **Rootkit:** Mengambil akses administrator dan menyembunyikan keberadaannya (memodifikasi OS/antivirus).
  - **Spyware** (mata-mata data) & **Adware** (iklan pop-up paksa).

### 7.2 Klasifikasi Serangan Jaringan & Kerentanan Protokol
- **Serangan Pasif vs. Aktif (Slide HRS):**
  - **Pasif** (tidak mengubah data, sulit dideteksi): **Snooping** (mengintip dokumen/data), **Eavesdropping / Sniffing** (menyadap percakapan/paket).
  - **Aktif** (mengubah data atau mengganggu layanan): **Interception/MITM**, **Data Modification**, **DoS/DDoS**, **Repudiation** (menyangkal/memalsukan identitas).
- **3 Kategori Serangan Jaringan Utama:**
  1. **Reconnaissance Attacks:** Pengumpulan informasi awal (*WHOIS*, *Ping Sweep*, *Port Scan* [Nmap], *Vulnerability Scanner* [Nessus/OpenVAS]).
  2. **Access Attacks:** *Password attack*, *Spoofing* (IP/MAC/DHCP), *MITM*, *Buffer overflow*, dan **Social Engineering** (*Phishing*, *Spear Phishing*, *Pretexting*, *Baiting*, *Quid pro quo*, *Tailgating*, *Shoulder Surfing*, *Dumpster Diving*, serta **Typosquatting** — contoh kasus domain plesetan `klikbca.com` pada slide HRS!).
  3. **DoS & DDoS Attacks:** Membanjiri trafik (*overwhelming traffic*) atau mengirim paket cacat (*maliciously formatted packet*) agar layanan lumpuh.
- **Kerentanan Spesifik Protokol:**
  - **IP & ICMP:** *ICMP reconnaissance*, *ICMP redirect* (MITM), *Amplification & Reflection* (**Smurf Attack**, DNS/NTP amplification), *Blind Spoofing* (untuk DoS) vs *Non-Blind Spoofing* (melihat trafik, prediksi sequence number, *session hijacking*).
  - **TCP:** **TCP SYN Flood** (memenuhi tabel koneksi *half-open* tanpa membalas `SYN-ACK`), **TCP Reset Attack** (spoof flag `RST`), **TCP Session Hijacking**.
  - **UDP:** **UDP Flood** (membanjiri port tertutup $\rightarrow$ memicu badai balasan *ICMP Port Unreachable*).
  - **ARP:** **ARP Cache Poisoning** menggunakan *Gratuitous ARP* palsu agar trafik host $\leftrightarrow$ gateway melewati penyerang (MITM).
  - **DNS:** *DNS Cache Poisoning*, *Open Resolver Amplification*, *Fast Flux* & *Double IP Flux*, *DGA* (*Domain Generation Algorithm*), *Domain Shadowing*, dan **DNS Tunneling** (menyelundupkan data/perintah C&C di dalam query DNS).
  - **DHCP:** **DHCP Spoofing** (*Rogue DHCP server* membalas lebih cepat dengan default gateway palsu $\rightarrow$ MITM, DNS palsu, atau IP invalid $\rightarrow$ DoS).

### 7.3 CIA Triad & 6 Layanan Keamanan (ITU-T X.800)
- **CIA Triad:**
  1. **Confidentiality (Kerahasiaan):** Hanya pihak berwenang yang boleh membaca data $\rightarrow$ dijaga dengan **Enkripsi** (AES, RSA).
  2. **Integrity (Integritas):** Data tidak berubah selama transit/penyimpanan $\rightarrow$ dijaga dengan **Hash** (SHA-2), **HMAC**, *Digital Signature*.
  3. **Availability (Ketersediaan):** Sistem/data selalu tersedia saat dibutuhkan $\rightarrow$ dijaga dengan *redundancy*, *backup*, DRC/BCP, proteksi DoS.
- **Tambahan pada ITU-T X.800 (Slide HRS):**
  4. **Authentication (Otentikasi):** Menjamin keaslian identitas pengirim/sumber.
  5. **Access Control / Authorization:** Membatasi hak penggunaan sumber daya.
  6. **Non-Repudiation (Anti-Penyangkalan):** Pengirim tidak bisa menyangkal transaksi telah dilakukan $\rightarrow$ menggunakan **Digital Signature** & **PKI/CA**.
- **Defense-in-Depth:** Strategi keamanan berlapis (kombinasi VPN, Firewall, IPS, ESA/WSA, AAA Server, dan *device hardening*).

### 7.4 Kriptografi (Hash, Simetris, Asimetris, Diffie-Hellman, PKI)
- **Fungsi Hash (Integritas Data):** Fungsi satu arah (*one-way*) menghasilkan *digest* berukuran tetap.
  - **MD5** (128-bit, *legacy*), **SHA-1** (160-bit, *legacy*), **SHA-2** (SHA-224, **SHA-256**, SHA-384, SHA-512 — direkomendasikan).
  - Hash biasa rentan MITM (siapa pun bisa menghitung ulang hash). Untuk menjamin **integritas + autentikasi asal**, gunakan **HMAC** (*Keyed-Hash Message Authentication Code* = Hash + *secret key*).
- **Enkripsi Simetris vs. Asimetris:**

| Aspek | Kriptografi Simetris (*Secret-Key*) | Kriptografi Asimetris (*Public-Key*) |
| :--- | :--- | :--- |
| **Kunci** | **1 kunci sama** (*pre-shared key*) untuk enkripsi & dekripsi. | **Pasangan kunci**: *Public Key* & *Private Key*. |
| **Kecepatan & Beban CPU** | **Sangat cepat**, hemat CPU (cocok untuk *bulk data* / VPN). | **Jauh lebih lambat** (operasi faktorisasi bilangan besar / logaritma diskrit). |
| **Panjang Kunci Umum** | $\ge 128$ bit (DES 56/64-bit, 3DES, **AES 128/192/256-bit**, SEAL 160-bit, RC4). | 512 – 4.096 bit (aman $\ge 1024$/2048 bit; **ECC** cukup 160+ bit). |
| **Contoh Algoritme** | **DES**, **3DES**, **AES** (paling direkomendasikan), SEAL, RC4. | **RSA**, **Diffie-Hellman (DH)**, **DSA/DSS**, ElGamal, **ECC**. |
| **Penggunaan Utama** | Enkripsi data dalam jumlah besar (trafik VPN, SSL/TLS session). | *Key exchange* (IKE, TLS handshake), **Digital Signature**, autentikasi. |

- **Diffie-Hellman (DH):** Algoritme asimetris untuk menyepakati **shared secret key** melalui saluran publik tanpa pernah mengirimkan kunci rahasia tersebut (analogi pencampuran warna: warna publik kuning + rahasia Alice merah / Bob biru $\rightarrow$ tukar oranye & hijau $\rightarrow$ campur warna rahasia masing-masing $\rightarrow$ hasil sama-sama cokelat).
- **Digital Signature & PKI/CA:**
  - *Digital Signature:* Hash pesan dienkripsi dengan **Private Key pengirim** $\rightarrow$ penerima memverifikasi dengan **Public Key pengirim** (menjamin *integrity*, *authentication*, dan *non-repudiation*).
  - **PKI (Public Key Infrastructure)** & **CA (Certificate Authority):** Pihak ketiga tepercaya yang menerbitkan **sertifikat digital** untuk mengikat identitas pemilik dengan Public Key-nya.

### 7.5 Protokol Sekuriti, Firewall, dan IDS/IPS
- **Protokol Sekuriti:**
  - **IPSec (Layer 3):** Mengamankan paket IP (termasuk VPN) menggunakan **IKE** (*Internet Key Exchange* untuk pertukaran kunci), **AH** (*Authentication Header* — autentikasi & integritas), dan **ESP** (*Encapsulating Security Payload* — enkripsi + autentikasi). Mode: *Transport* (host-to-host) & *Tunnel* (site-to-site VPN).
  - **SSL/TLS (Layer 4/5):** Mengamankan komunikasi web (**HTTPS**) menggunakan autentikasi sertifikat (asimetris) + enkripsi sesi (simetris).
  - **SSH** (akses remote aman pengganti Telnet) & **PGP** (enkripsi & tanda tangan email).
- **Firewall:** Perangkat kontrol akses yang menerapkan kebijakan **default deny** (tolak semua, izinkan yang eksplisit diperbolehkan — perhatikan baris terakhir aturan firewall di slide HRS selalu `Any | Any | Any | DROP`).
  - **Packet Filtering Firewall (L3/L4):** Memfilter berdasarkan IP sumber/tujuan, port, protokol.
  - **Circuit-Level Gateway (L4/L5):** Mengontrol pembentukan sesi TCP (*allow/deny* koneksi TCP).
  - **Application-Level Gateway / Proxy (L7):** Memeriksa isi protokol aplikasi secara mendalam (HTTP, SMTP, FTP).
- **IDS vs. IPS:**
  - **IDS (Intrusion Detection System):** Pasif — mendeteksi pola serangan berdasarkan *signature* (**atomic** = 1 paket, **composite** = multi-paket) lalu mengirim **alert/log**.
  - **IPS (Intrusion Prevention System):** Aktif (*inline*) — mencegat, mencatat log, dan langsung **membuang (drop) paket berbahaya**.
  - **Content Security:** **ESA** (*Email Security Appliance* untuk SMTP) & **WSA** (*Web Security Appliance* untuk URL filtering & malware web).

### 7.6 OSPF (Open Shortest Path First)
- Protokol **Link-State (IGP)** yang menggunakan **Algoritme Dijkstra** untuk menghitung *shortest path tree* (SPF).
- **Karakteristik Utama:**
  - **Metrik (Cost):** Berbasis **bandwidth** link ($\text{Cost} = \frac{\text{Reference Bandwidth}}{\text{Interface Bandwidth}}$), bukan sekadar jumlah hop seperti RIP.
  - **Hierarki Area:** Membagi jaringan besar menjadi area-area dengan **Area 0 (Backbone Area)** sebagai pusat untuk membatasi *flooding* LSA (*Link-State Advertisement*).
  - **Konvergensi Cepat & Bebas Loop:** Setiap router dalam satu area memiliki **LSDB (Link-State Database)** yang identik.
  - **Keamanan & Classless:** Mendukung **CIDR/VLSM** penuh serta mendukung **autentikasi** (MD5/SHA) antar router tetangga agar tabel routing tidak diracuni.

---

## 8. Pertemuan 15: Manajemen Jaringan & Quality of Service (QoS)

### 8.1 Rekayasa Trafik (Traffic Engineering): Leaky Bucket vs. Token Bucket
- **Traffic Models:** Semua analisis kinerja membutuhkan asumsi beban trafik (model waktu kontinu/diskrit, *burstiness*, *self-similarity*).
- **Traffic Shaping & Policing:**
  - **Leaky Bucket:** Memaksa keluaran paket pada laju **konstan** (seperti ember berlubang yang menetes tetap). Jika ember penuh, paket baru dibuang (*tail drop*). Cocok untuk meratakan (*smooth*) trafik *bursty*, tetapi tidak mengizinkan *burst* sesaat.
  - **Token Bucket $(b, r)$:** Ember berisi token hingga kapasitas maksimum $b$ (*bucket size*) yang diisi pada laju konstan $r$ (*token rate*). Setiap paket yang dikirim menghabiskan token sesuai ukurannya. **Kelebihan:** Mengizinkan *burst* trafik sementara (hingga $b$) selama token tersedia, sambil tetap membatasi laju rata-rata jangka panjang $\le r$.

### 8.2 Pemodelan Sistem Antrian Dasar: M/M/1
Model antrian dasar dengan kedatangan **Poisson** (laju rata-rata $\lambda$), waktu layanan **Eksponensial** (laju rata-rata $\mu$), **1 server**, dan kapasitas antrian tak terbatas.

- **Syarat Kestabilan (Utilisasi Server):**
  $$\rho = \frac{\lambda}{\mu} < 1$$
  *(Jika $\rho \ge 1$, antrian tumbuh tak terhingga / tidak stabil!)*
- **Rumus-Rumus Wajib M/M/1:**
  - Rata-rata jumlah paket dalam **sistem** (antri + dilayani):
    $$N = \frac{\rho}{1 - \rho}$$
  - Rata-rata jumlah paket dalam **antrian** saja:
    $$N_q = \frac{\rho^2}{1 - \rho} = \rho N$$
  - **Hukum Little (*Little's Law*):** $N = \lambda T$ dan $N_q = \lambda W$.
  - Rata-rata **total waktu dalam sistem (delay)**:
    $$T = \frac{N}{\lambda} = \frac{1}{\mu - \lambda}$$
  - Rata-rata **waktu tunggu dalam antrian**:
    $$W = T - \frac{1}{\mu} = \frac{\rho}{\mu - \lambda}$$

### 8.3 Kinerja Jaringan: Bandwidth, Throughput, Latency, RTT, Response Time (Slide HRS)
- **Bandwidth:** Kapasitas maksimum teoritis sebuah link (bps/Mbps/Gbps). *Analogi jalan tol:* jalan mampu menampung **10 mobil/detik** (kapasitas ideal). Kecepatan efektif dibatasi oleh **bottleneck** (titik bandwidth terendah sepanjang jalur).
- **Throughput:** Jumlah data **aktual** (biasanya payload saja) yang berhasil ditransfer di dunia nyata per detik. *Analogi jalan tol:* aktualnya hanya **7 mobil/detik** yang melintas. Dipengaruhi oleh bandwidth, latency, ukuran MTU (1500 byte), beban jaringan, jumlah hop, firewall, dan perangkat rusak/salah konfigurasi.
- **Latency:** Waktu minimum pengiriman data terkecil secara **satu arah** (*one-way*), mencakup total delay jaringan (propagasi, transmisi, queueing) tanpa *processing time* host tujuan.
- **Response Time:** $\text{Response Time} = \text{Latency} + \text{Processing Time}$ di host tujuan.
- **RTT (Round Trip Time):** Waktu tempuh pergi-pulang dari pengirim ke tujuan dan kembali lagi (diukur dengan **`ping`**; biasanya sudah mencakup *processing time*, dan jalur balik belum tentu sama).
- **Throughput vs. Latency (*Analogi Kantor Pos*):** Mengirim banyak surat sekaligus meningkatkan **throughput**, tetapi setiap surat tetap butuh 2 hari kerja untuk sampai (**latency**). Kecepatan yang dirasakan pengguna (*perceived speed*) bergantung pada kombinasi keduanya!
- **Jebakan Satuan (Slide 56–58 HRS):**
  - File **1 Mb** (megabit = $1.048.576$ bit) ditransfer dalam 12 detik $\rightarrow$ Throughput $\approx \frac{1.048.576}{12} \approx 87{,}4\text{ kbps}$ (di slide ditulis $\sim 85\text{ Kb/s}$ pada jalur 256 Kb/s $\rightarrow$ utilisasi 33%).
  - **Hati-hati:** `b` kecil = **bit**, `B` besar = **Byte** ($1\text{ Byte} = 8\text{ bit}$), dan perhitungan sederhana belum memperhitungkan overhead header IP, TCP, serta protokol aplikasi (FTP/SMB).

### 8.4 Arsitektur QoS: IntServ vs. DiffServ

| Aspek | IntServ (*Integrated Services*) | DiffServ (*Differentiated Services*) |
| :--- | :--- | :--- |
| **Granularitas** | **Per-flow** (setiap aliran aplikasi punya state sendiri di router). | **Per-class / Aggregate** (paket dikelompokkan ke beberapa kelas trafik). |
| **Pensinyalan** | Wajib menggunakan **RSVP** (*Admission Control*, *Filterspec*, *Flowspec*). | Tidak butuh pensinyalan per-flow; cukup penandaan **DSCP** pada header IP (field TOS/DS). |
| **Jenis Layanan** | 1. **Guaranteed Service** (jaminan batas delay maksimum $D \le \frac{b}{R} + \frac{(H-1)m}{R} + \sum_{j=1}^H \frac{M}{R_j}$ & bandwidth via WFQ).<br>2. **Controlled Load Service** (seperti *best-effort* pada jaringan beban ringan, tanpa angka jaminan keras). | **PHB (Per-Hop Behavior):** *Expedited Forwarding (EF)* untuk real-time, *Assured Forwarding (AF)*, dan *Best Effort (BE)*. |
| **Skalabilitas** | **Tidak scalable** di jaringan core/backbone (kompleksitas tinggi, tabel per-flow raksasa). | **Sangat scalable** (klasifikasi berat di *edge router*, forwarding sederhana di *core router*). |

### 8.5 Manajemen Jaringan: SNMP, MIB, SMI, OID, dan FCAPS
- **Tujuan Network Monitoring System (NMS):** Benchmark data, memantau aktivitas & utilisasi jaringan, memberi peringatan dini (*alert*) saat *outage*/degradasi, dan *capacity planning*.
- **Arsitektur SNMP (*Simple Network Management Protocol*, UDP 161/162):**
  - **Managing Entity (NMS):** Pusat kendali manajemen (contoh tools: **Nagios**, **MRTG**, **Cacti**, PRTG, OpenNMS, Zenoss, SmokePing, Snort, Wireshark).
  - **Managed Device:** Perangkat jaringan yang dikelola (router, switch, server, host).
  - **SNMP Agent:** Perangkat lunak di *managed device* yang merespons perintah NMS (`Get`, `Set`, `GetNext`, serta mengirim `Trap` asinkron).
  - **MIB (Management Information Base):** Basis data terstruktur berisi *managed objects* yang boleh diakses/diubah pada perangkat (kategori: `system`, `interfaces`, `at`, `ip`, `icmp`, `tcp`, `udp`, `ospf`).
  - **SMI (Structure of Management Information):** Aturan penamaan, tipe data (mis. `IpAddress` = 4-octet string, `Counter` = integer $0 \dots 2^{32}-1$), dan struktur tabel dalam MIB (berbasis **ASN.1**).
- **Penulisan OID (*Object Identifier*) — Sering Keluar di Latihan Kelas HRS!**
  - Hirarki pohon standar: `iso(1).org(3).dod(6).internet(1).mgmt(2).mib(1)` = **`1.3.6.1.2.1`**
  - Variabel skalar (sederhana) **wajib diakhiri suffix `.0`**:
    - `ipInReceives` (`ip`=4, `ipInReceives`=3) $\rightarrow$ **`1.3.6.1.2.1.4.3.0`**
  - Variabel tabel diakhiri **indeks elemen** (untuk `ipAddrTable`, suffix-nya adalah alamat IP itu sendiri):
    - `ipAdEntNetMask` (`ip`=4, `ipAddrTable`=20, `ipAddrEntry`=1, `ipAdEntNetMask`=3) untuk IP `128.173.84.1` $\rightarrow$ **`1.3.6.1.2.1.4.20.1.3.128.173.84.1`**
- **Konfigurasi NMS:**
  - **Centralized:** 1 NMS pusat + probe/RMON di LAN. *Pro:* Pandangan menyeluruh. *Kontra:* **Single point of failure**.
  - **Distributed:** Tiap LAN punya NMS lokal, dikoordinasi NMS backbone. *Pro:* Tangguh terhadap kegagalan. *Kontra:* Kompleksitas koordinasi.
- **5 Area Fungsional Manajemen Jaringan ISO — FCAPS:**
  1. **F — Fault Management:** Deteksi, isolasi, dan perbaikan gangguan/error jaringan.
  2. **C — Configuration Management:** Mengatur, melacak, dan membackup konfigurasi perangkat/software.
  3. **A — Accounting Management:** Pencatatan penggunaan sumber daya (utilisasi/billing/kuota).
  4. **P — Performance Management:** Memantau & mengoptimalkan metrik kinerja (throughput, delay, loss, SLA).
  5. **S — Security Management:** Mengontrol akses, autentikasi, enkripsi, dan log keamanan.

---

## 9. Rumus & Tabel Cepat Subnetting CIDR + Jebakan Ujian KDJK

### 9.1 Rumus Cepat Subnetting CIDR
Misalkan diberikan alamat IP dengan prefix **`/n`**:
- **Bit Host ($h$):** $h = 32 - n$
- **Total Alamat IP per Subnet (Block Size):** $\text{Total IP} = 2^h = 2^{32-n}$
- **Jumlah Usable Host per Subnet:** $\text{Usable Host} = 2^h - 2$ *(dikurangi 1 Network + 1 Broadcast; kecuali `/31` point-to-point RFC 3021 & `/32` host route)*
- **Jumlah Subnet yang Terbentuk** (dari prefix asal `/p` ke `/n`): $\text{Jumlah Subnet} = 2^{n - p}$
- **Increment / Magic Number pada oktet menarik:** $\text{Block Size} = 256 - \text{Nilai Oktet Subnet Mask}$
- **Langkah Cepat Mencari Network & Broadcast dari IP `A.B.C.D/n`:**
  1. Tentukan oktet mana yang terpotong (untuk `/25–/30` $\rightarrow$ oktet ke-4; `/17–/24` $\rightarrow$ oktet ke-3; `/9–/16` $\rightarrow$ oktet ke-2).
  2. Hitung `Block Size` pada oktet tersebut.
  3. Cari kelipatan `Block Size` terbesar yang **$\le$ nilai oktet IP** $\rightarrow$ itulah **Network Address** (oktet di kanannya = `0`).
  4. **Broadcast Address** = Network Address berikutnya dikurangi 1 (atau tambahkan `Block Size - 1` pada oktet tersebut, oktet di kanannya = `255`).
  5. **Range Host Valid** = `(Network + 1)` s.d. `(Broadcast - 1)`.

### 9.2 Tabel Cepat CIDR (`/24` s.d. `/32` dan `/16` s.d. `/23`)

| Prefix | Subnet Mask | Bit Host ($h$) | Block Size (Oktet Terkait) | Total IP | Usable Host ($2^h - 2$) |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **`/32`** | `255.255.255.255` | 0 | 1 (oktet 4) | 1 | 1 (host route) |
| **`/31`** | `255.255.255.254` | 1 | 2 (oktet 4) | 2 | 0 (atau 2 utk P2P) |
| **`/30`** | `255.255.255.252` | 2 | **4** (oktet 4) | 4 | **2** |
| **`/29`** | `255.255.255.248` | 3 | **8** (oktet 4) | 8 | **6** |
| **`/28`** | `255.255.255.240` | 4 | **16** (oktet 4) | 16 | **14** |
| **`/27`** | `255.255.255.224` | 5 | **32** (oktet 4) | 32 | **30** |
| **`/26`** | `255.255.255.192` | 6 | **64** (oktet 4) | 64 | **62** |
| **`/25`** | `255.255.255.128` | 7 | **128** (oktet 4) | 128 | **126** |
| **`/24`** | `255.255.255.0` | 8 | **1** (oktet 3) / 256 | 256 | **254** |
| **`/23`** | `255.255.254.0` | 9 | **2** (oktet 3) | 512 | **510** |
| **`/22`** | `255.255.252.0` | 10 | **4** (oktet 3) | 1.024 | **1.022** |
| **`/21`** | `255.255.248.0` | 11 | **8** (oktet 3) | 2.048 | **2.046** |
| **`/20`** | `255.255.240.0` | 12 | **16** (oktet 3) | 4.096 | **4.094** |
| **`/19`** | `255.255.224.0` | 13 | **32** (oktet 3) | 8.192 | **8.190** |
| **`/18`** | `255.255.192.0` | 14 | **64** (oktet 3) | 16.384 | **16.382** |
| **`/17`** | `255.255.128.0` | 15 | **128** (oktet 3) | 32.768 | **32.766** |
| **`/16`** | `255.255.0.0` | 16 | **1** (oktet 2) | 65.536 | **65.534** |

> **Pola Hafalan Nilai Oktet Mask:** `128` (+1 bit), `192` (+2), `224` (+3), `240` (+4), `248` (+5), `252` (+6), `254` (+7), `255` (+8).

### 9.3 Jebakan Ujian KDJK yang Wajib Diwaspadai!
1. **Lupa kurangi 2 untuk Usable Host:** Jika soal butuh **6 host**, jangan ambil `/29` kalau salah hitung — cek dulu: $2^3 - 2 = 6$ (pas!). Tapi kalau butuh **30 host** $\rightarrow$ `/27` ($32 - 2 = 30$, pas); kalau butuh **31 host** $\rightarrow$ **HARUS `/26`** ($64 - 2 = 62$), bukan `/27`!
2. **Jebakan Private vs. Public IP:**
   - `172.15.x.x` dan `172.32.x.x` adalah **PUBLIK** (Private hanya `172.16.0.0 – 172.31.255.255`).
   - `192.167.x.x` adalah **PUBLIK** (Private hanya `192.168.0.0 – 192.168.255.255`).
3. **Urutan Alokasi VLSM:** Jika mengurutkan dari subnet kecil ke besar, alamat blok berikutnya bisa tidak *aligned* (tidak mulai di kelipatan block size-nya) dan bentrok! **Selalu mulai dari kebutuhan host TERBESAR.**
4. **Kompresi IPv6:**
   - **Jangan** menghapus *trailing zero* (`0a00` $\rightarrow$ `a00`, BUKAN `a`!).
   - **Jangan** memakai `::` lebih dari **satu kali** dalam satu alamat.
5. **Fragmentasi IPv4:**
   - **Fragment Offset** dihitung dalam kelipatan **8 byte** (mis. payload 512 byte $\rightarrow$ offset = $512 / 8 = 64$), dan **Reassembly hanya dilakukan di destination host**, bukan di router!
   - **Header Checksum IPv4** hanya memeriksa **header** (bukan data/payload) dan **dihitung ulang di tiap router** karena TTL berubah.
6. **Dijkstra vs. Bellman-Ford:**
   - **OSPF** = Link State = **Dijkstra** (peta lengkap, konvergen cepat, *cost* = bandwidth).
   - **RIP / RIPv2** = Distance Vector = **Bellman-Ford** (hanya info tetangga, metrik = hop count maks 15).
   - **BGP** = Inter-domain (EGP) antar Autonomous System.
7. **POP3 vs. IMAP & FTP vs. TFTP:**
   - **POP3 (TCP 110)** = unduh & hapus dari server; **IMAP (TCP 143)** = salinan & tetap di server; **SMTP (TCP 25)** = kirim email.
   - **FTP** = TCP (2 koneksi: 21 control & 20 data); **TFTP** = **UDP 69**.
8. **Enkripsi Simetris vs. Asimetris & Hash:**
   - **Hash (MD5/SHA-2)** menjamin *Integrity* saja (bukan kerahasiaan, tidak bisa didekripsi balik!). Untuk *Integrity + Authentication*, pakai **HMAC**.
   - **Simetris (AES)** cepat untuk *bulk data*; **Asimetris (RSA/DH)** lambat, dipakai untuk *key exchange* dan *digital signature*.
9. **OID SNMP (Slide HRS):** Variabel skalar (seperti `ipInReceives`) **wajib berakhiran `.0`** (`1.3.6.1.2.1.4.3.0`), sedangkan elemen tabel (`ipAddrTable`) diakhiri **indeks IP-nya** (tanpa `.0`).
10. **Satuan Bit vs. Byte & M/M/1:**
    - Pastikan satuan $\lambda$ dan $\mu$ pada M/M/1 **sama** (mis. keduanya paket/detik) dan cek $\rho = \lambda/\mu < 1$.
    - Bedakan **Mbps** (megabit/s) dan **MBps** (megabyte/s = $8 \times$ Mbps), serta **Bandwidth** (kapasitas ideal) vs **Throughput** (kecepatan aktual).


---

## 10. Suplemen Buku Utama (Leon-Garcia & Widjaja 2nd Ed, Ch. 7–12)

*(Rangkuman pengayaan dari buku teks utama **Leon-Garcia & Widjaja, Communication Networks: Fundamental Concepts and Key Architectures, 2nd Ed.** — Bab 7 s.d. Bab 12 & Appendix A — untuk memperdalam konsep, rumus, dan detail teknis di luar slide kuliah.)*

### 10.1 Peta Bab Buku Utama vs. Materi UAS KOM1314

| Bab Buku Utama | Judul & Cakupan Inti | Keterkaitan dengan Pertemuan UAS |
| :---: | :--- | :--- |
| **Ch. 7** | **Packet-Switching Networks** — Perspektif layanan vs operasi internal, topologi, Datagram vs VC, struktur *packet switch*, Routing (Bellman-Ford & Dijkstra), ATM pengantar, *Traffic Management* (Packet/Flow/Flow-Aggregate: FIFO, Priority, FQ/WFQ, RED, Policing/Shaping). | Pertemuan 9 & 15 |
| **Ch. 8** | **TCP/IP** — Arsitektur TCP/IP, IPv4 (header, CIDR, ARP/RARP, fragmentasi, ICMP), IPv6, UDP, TCP (*reliable stream*, *state machine*, *congestion control*), Routing Internet (**RIP, OSPF, BGP4**), Multicast (IGMP), DHCP, NAT, Mobile IP. | Pertemuan 10, 11, 12, 13, 14 |
| **Ch. 9** | **ATM Networks** — Motivasi B-ISDN, sel 53 byte, ATM Layer & QoS/Traffic Contract, AAL (1, 2, 3/4, 5), pensinyalan ATM, **PNNI Routing** (hierarki PG/LGN & GCAC), dan **Classical IP over ATM (CLIP)**. | Pertemuan 13 |
| **Ch. 10** | **Advanced Network Architectures** — **IntServ** & **RSVP**, **DiffServ** (DSCP/PHB/Traffic Conditioner), model interkoneksi (**Overlay vs. Peer**), **MPLS & GMPLS**, serta protokol multimedia (**RTP/RTCP, SIP, H.323**). | Pertemuan 13 & 15 |
| **Ch. 11** | **Security Protocols** — Ancaman jaringan, kriptografi simetris & asimetris, distribusi kunci (**KDC/Kerberos, CA, Diffie-Hellman**), **IPSec** (AH/ESP, Transport/Tunnel), **SSL/TLS**, 802.11 WEP, serta detail algoritme **DES/3DES, AES, RSA**. | Pertemuan 14 |
| **Ch. 12** | **Multimedia Information** — Kompresi *lossless* (**Huffman, RLE, Lempel-Ziv**), kompresi sinyal analog (PCM/ADPCM/MP3), kompresi citra/video (**DCT, JPEG, MPEG-1/2 I/P/B-frame, Transport Stream 188 byte**) & kebutuhan QoS multimedia. | Pengayaan Pertemuan 15 *(+ Appendix A: Little's Law & Queueing)* |

---

### 10.2 Ch. 7 — Struktur Packet Switch, Scheduling (FIFO/PQ/WFQ/DRR), & RED

- **Dua Perspektif Jaringan Paket:**
  1. *External view:* Layanan yang ditawarkan ke *transport layer* (*connectionless* vs *connection-oriented*, ada/tidaknya jaminan QoS).
  2. *Internal view:* Topologi fisik, mekanisme forwarding (Datagram vs VC), *addressing & routing*, serta *traffic management*.
  - *Catatan penting Leon-Garcia:* Mode layanan eksternal **tidak harus sama** dengan operasi internal (mis. layanan *connection-oriented* TCP berjalan di atas jaringan *connectionless* IP).
- **Struktur Packet Switch & Banyan Switch:**
  - Terdiri dari *input ports*, *switching fabric* (mis. **Banyan switch** — jaringan *multistage* yang bisa *nonblocking* bila pola input–output terurut tanpa kontensi internal), *output ports*, dan *routing processor*.
  - Pada jaringan *connectionless*, beban prosesor muncul di **setiap paket** (*lookup* alamat tujuan); pada *connection-oriented* (VC/ATM), beban prosesor utama terjadi saat **connection setup**, sementara forwarding sel/paket ditangani cepat di hardware.
- **Rumus Tambahan Ch. 7 (Sering Muncul di Soal Hitungan Buku):**
  - **Efisiensi Segmentasi Sel/Paket** untuk blok data $L$ byte, payload maksimum $P$ byte, dan header $H$ byte:
    $$\eta = \frac{L}{\lceil L / P \rceil \cdot (P + H)}$$
    *(Pada ATM: $H = 5$, $P = 48$; adanya padding di sel terakhir menurunkan efisiensi bila $L$ bukan kelipatan 48.)*
  - **Packetization Delay** untuk stream bit rate $R_s$ bps dengan payload $P$ byte:
    $$D_{\text{pack}} = \frac{8P}{R_s}$$
  - **Probabilitas Overflow Access Multiplexer (Oversubscription Ratio):** Jika $N$ pelanggan masing-masing aktif dengan probabilitas $p = r/c$ ($r$ = rata-rata, $c$ = *peak rate*), probabilitas tepat $k$ pelanggan aktif bersamaan mengikuti distribusi Binomial:
    $$P_k = \binom{N}{k}\left(\frac{r}{c}\right)^k\left(1 - \frac{r}{c}\right)^{N-k}, \qquad Q_n = \sum_{k=n+1}^{N} P_k$$
- **Packet-Level Traffic Management (Skala Waktu Pendek — Scheduling):**
  - **FIFO (First-In First-Out):** Sederhana, semua paket di satu antrian; tidak bisa membedakan kelas QoS.
  - **Priority Queueing (Head-of-Line):** Paket prioritas tinggi selalu dilayani dulu; kelemahan: aliran prioritas rendah bisa mengalami **starvation**.
  - **Fair Queueing (FQ) & Weighted Fair Queueing (WFQ):** Meniru *bit-by-bit round-robin* agar setiap aliran mendapat porsi bandwidth proporsional terhadap bobotnya ($w_i$). Setiap paket diberi **finish tag ($F$)** (estimasi waktu selesai layanan); paket dengan $F$ terkecil dikirim lebih dulu.
  - **Deficit Round-Robin (DRR):** Alternatif $O(1)$ dari WFQ. Tiap antrian diberi *quantum* yang ditambahkan ke *deficit counter* setiap giliran; paket di kepala antrian dikirim jika ukurannya $\le$ *deficit counter*, sisanya disimpan untuk putaran berikutnya.
- **Active Queue Management — RED (Random Early Detection):**
  - Memantau **average queue length** (bukan panjang antrian sesaat agar toleran terhadap *burst* singkat) terhadap dua ambang batas: $\text{min}_{th}$ dan $\text{max}_{th}$.
  - Jika $\text{avg} < \text{min}_{th}$: semua paket diterima. Jika $\text{min}_{th} \le \text{avg} < \text{max}_{th}$: paket dijatuhkan secara probabilistik (meningkat linear hingga $p_{\max}$). Jika $\text{avg} \ge \text{max}_{th}$: semua paket dijatuhkan.
  - **Manfaat utama:** Memberi sinyal kongesti lebih dini ke pengirim TCP secara acak sehingga mencegah **TCP Global Synchronization** (semua pengirim TCP menurunkan `cwnd` bersamaan seperti pada *tail-drop*).
- **Flow-Aggregate Traffic Management (Traffic Engineering):**
  - **Constraint Shortest-Path Routing (CSPF):** Link yang sisa bandwidth-nya kurang dari kebutuhan $B$ di-*prune* (dibuang sementara) sebelum menghitung *shortest path*. Urutan pembentukan jalur memengaruhi keberhasilan alokasi global.

---

### 10.3 Ch. 8 — Detail Fragmentasi, OSPF, BGP4, & TCP Congestion Control

- **Fragmentasi IPv4 vs. IPv6:**
  - Di **IPv4**, router perantara boleh memfragmen paket jika $\text{ukuran} > \text{MTU}$ (contoh klasik Problem 8.18: 600 byte data + 20 byte header lewat MTU 200 byte $\rightarrow$ maks payload per fragmen = $\lfloor (200-20)/8 \rfloor \times 8 = 176$ byte $\rightarrow$ 4 fragmen dengan offset `0, 22, 44, 66` dan `MF = 1, 1, 1, 0`). Reassembly **hanya di tujuan** karena fragmen bisa menempuh rute berbeda.
  - Di **IPv6**, fragmentasi **hanya boleh di source host** (via *Fragment Extension Header* + *Path MTU Discovery*) dan **tidak ada header checksum** agar pemrosesan di router jauh lebih cepat.
- **Detail Protokol OSPF (RFC 2328 — Link-State):**
  - **3 Tahap Operasi OSPF:**
    1. *Hello & Adjacency:* Menemukan tetangga dan membentuk *adjacency* (pada jaringan broadcast/NBMA melalui **Designated Router / DR**).
    2. *Database Synchronization (Type 2 — Database Description / DBD):* Router ber-ID tertinggi menjadi **Master** (bit `MS=1`), lainnya **Slave**; bertukar ringkasan *LSA Header* saja menggunakan flag `I` (*Init*) dan `M` (*More*).
    3. *Propagation & SPF (Type 3 LSR, Type 4 LSU, Type 5 LSAck):* Router meminta LSA yang belum dimiliki via **LSR**, menerima via **LSU** (*reliable flooding*), membalas **LSAck**, lalu menjalankan **Dijkstra** untuk memperbarui tabel routing.
  - **Jenis LSA Utama:** *Router LSA* (dalam area), *Network LSA* (dibuat DR, dalam area), *Summary LSA* (dibuat **ABR** untuk rute antar-area/ASBR), dan *AS-External LSA* (dibuat **ASBR** untuk rute luar OSPF).
  - **Mekanisme Ketangguhan OSPF:** Refresh LSA berkala setiap **30 menit**, interval minimum pembaruan LS **5 detik**, *LSA checksum* (mencakup seluruh LSA kecuali *LS Age*), serta penambahan *LS Age* tiap hop untuk mencegah LSA berputar tak terbatas.
- **Intradomain (RIP/OSPF) vs. Interdomain (BGP4):**
  - **RIP/OSPF** fokus mencari **jalur optimal** (hop/bandwidth) di dalam satu AS, sedangkan **BGP4 (RFC 1771)** fokus pada **policy-based routing** antar-AS dan pencegahan loop antar-AS melalui atribut *AS-Path*.
  - Skalabilitas Internet modern bertumpu pada sinergi **hierarki Autonomous System (BGP)** dan **hierarki prefix CIDR (route aggregation)**.
- **Desain Kritis TCP (Leon-Garcia Sec. 8.5):**
  - **Pemisahan ACK dan Window Size:** Memungkinkan kendali aliran (*flow control*) dinamis terlepas dari konfirmasi penerimaan byte.
  - **TIME_WAIT (2 MSL):** Menjaga agar segmen terlambat dari koneksi lama tidak mencemari koneksi baru dengan nomor port yang sama (jika host *crash* & *reboot* sebelum MSL habis, segmen lama bisa merusak sesi baru).
  - **AIMD pada Congestion Avoidance:** Pertumbuhan *linear* (+1 MSS/RTT) saat stabil dan penurunan *multiplikatif* ($\div 2$) saat kongesti menjamin konvergensi menuju keadilan (*fairness*) antar-aliran TCP.

---

### 10.4 Ch. 9 — ATM Architecture, PNNI Routing, & CLIP

- **Traffic Contract & Kategori Layanan ATM:** Saat *connection setup*, user dan jaringan menyepakati kontrak trafik (parameter `PCR`, `SCR`, `MBS`, `MCR`) dan jaminan QoS untuk 5 kategori: **CBR**, **rt-VBR**, **nrt-VBR**, **ABR**, dan **UBR**. Bit **CLP** (*Cell Loss Priority*) pada header 5 byte membedakan sel prioritas tinggi (`CLP=0`) dan sel rendah/hasil *tagging* policer (`CLP=1`) yang boleh dibuang lebih dulu saat kongesti.
- **PNNI (Private Network-to-Network Interface):**
  - Protokol routing *link-state* hierarkis yang mencakup intra- maupun inter-domain ATM.
  - Sekelompok switch membentuk **Peer Group (PG)** yang direpresentasikan di level lebih tinggi sebagai satu **Logical Group Node (LGN)** secara rekursif.
  - Menggunakan **DTL (Designated Transit List)** untuk *source routing* hierarkis, **crankback** (mencoba jalur alternatif jika CAC di tengah jalur menolak), dan **GCAC (Generic Connection Admission Control)** berbasis `PCR`, `SCR`, `ACR` (*Available Cell Rate*), `CRM`, dan faktor variansi `VF` untuk menyaring link kandidat sebelum CAC lokal di tiap switch.
- **Classical IP over ATM (CLIP — RFC 2255):**
  - Membagi jaringan ATM menjadi beberapa **LIS (Logical IP Subnetwork)**; resolusi IP $\rightarrow$ alamat ATM dilakukan via **ATM ARP Server** di tiap LIS.
  - **Kelemahan:** Komunikasi antar-LIS **wajib melewati IP router** (tidak bisa langsung membuka VCC *end-to-end* dengan QoS khusus meski berada di jaringan ATM fisik yang sama).

---

### 10.5 Ch. 10 — IntServ/RSVP, DiffServ, MPLS/GMPLS, & Protokol Multimedia

- **RSVP (Resource Reservation Protocol) pada IntServ:**
  - **Receiver-Initiated:** Pengirim mengirim pesan `Path` (mencatat rute & *Tspec*); penerima membalas `Resv` ke arah hulu untuk memesan resource di setiap router.
  - Mendukung **Reservation Merging** (menggabungkan permintaan reservasi dari beberapa penerima multicast pada cabang yang sama), **3 Reservation Styles** (untuk sesi *unicast/multicast* dengan pengirim terpisah atau berbagi), serta **Soft State** (state reservasi otomatis kedaluwarsa jika tidak di-*refresh* berkala, sehingga adaptif terhadap perubahan rute/kegagalan link; pelepasan eksplisit via `PathTear` / `ResvTear`).
- **Komponen DiffServ (Differentiated Services):**
  - **DS Field (DSCP)** pada header IP menentukan **PHB (Per-Hop Behavior)** di router core: **EF PHB** (*Expedited Forwarding* — delay/jitter sangat rendah, seperti *virtual leased line*), **AF PHB** (*Assured Forwarding* — kelas prioritas dengan tingkat *drop precedence*), dan **DE PHB** (*Default / Best-Effort*).
  - **Traffic Conditioner** di *edge router* sesuai **SLA/TCA**: *Classifier* $\rightarrow$ *Meter* $\rightarrow$ *Marker* (set DSCP) $\rightarrow$ *Shaper / Dropper*. Alokasi lintas domain dapat dikoordinasikan oleh **Bandwidth Broker**.
- **MPLS & GMPLS (Peer Model):**
  - Menggabungkan routing Layer 3 dengan *label switching* Layer 2: paket diklasifikasikan ke **FEC**, diberi label (bisa bertingkat via **Label Stack** untuk **LSP Hierarchy** & MPLS VPN), didistribusikan via **LDP** atau **RSVP-TE**, serta mendukung **VC Merging** dan **Survivability** (*working path* vs *protection path*; *local repair* vs *global repair*).
  - **GMPLS (Generalized MPLS):** Memperluas bidang kontrol MPLS ke jaringan non-paket (TDM/SONET, *wavelength*/optik, fiber) dengan fitur *link bundling* dan **LMP** (*Link Management Protocol*).
- **Protokol Multimedia Internet (Ch. 10.6–10.7):**
  - **RTP (Real-Time Transport Protocol) & RTCP:** Berjalan di atas **UDP**; RTP menambahkan *payload type*, *sequence number*, dan *timestamp* (untuk reassembly urutan & kontrol *jitter*), sementara **RTCP** mengirim laporan statistik kualitas penerimaan (*packet loss, jitter, RTT*) dan sinkronisasi antar-stream (*lip-sync*).
  - **SIP (Session Initiation Protocol)** & **H.323:** Protokol pensinyalan untuk membangun, memodifikasi, dan mengakhiri sesi multimedia/VoIP, dilengkapi **Media Gateway Control Protocol** untuk interworking antara jaringan IP dan PSTN.

---

### 10.6 Ch. 11 — Arsitektur Keamanan, IPSec AH vs. ESP, Kerberos, SSL/TLS, & Rumus Kriptografi

- **5 Ancaman Jaringan Klasik (Leon-Garcia Fig. 11.1):** (1) *Eavesdropping & Replay*, (2) *Client Imposter*, (3) *Denial of Service (DoS)*, (4) *Server Imposter*, (5) *Man-in-the-Middle (MITM)*.
- **Distribusi Kunci & Autentikasi:**
  - **KDC (Key Distribution Center) & Kerberos:** Mengatasi masalah manajemen $O(N^2)$ kunci simetris. KDC mengirim $E_{K_A}(K_{AB})$ dan **ticket** $E_{K_B}(K_{AB})$ ke Host A; Host A meneruskan *ticket* tersebut ke Host B agar keduanya memiliki kunci sesi $K_{AB}$.
  - **CA (Certification Authority):** Menandatangani sertifikat digital yang mengikat identitas ke *public key*; sertifikat palsu langsung terdeteksi saat diverifikasi dengan *public key* CA.
  - **Diffie-Hellman (DH) Modern:** Menggunakan $K = g^{xy} \bmod p$ yang diperkuat dengan **cookies** (anti-DoS) dan **autentikasi** (anti-MITM), sebagaimana diterapkan pada **IKE/Oakley**.
- **IPSec (RFC 2401, 2402, 2406, 2409):**
  - Beroperasi di Layer 3 berdasarkan **Security Association (SA)** satu arah yang dinegosiasikan via **IKE / ISAKMP**.
  - **AH (*Authentication Header*):** Menjamin **integritas & autentikasi asal** (tanpa enkripsi) untuk payload dan field header IP yang tidak berubah di perjalanan (*immutable fields*; field seperti TTL dan Header Checksum tidak ikut diautentikasi).
  - **ESP (*Encapsulating Security Payload*):** Menjamin **kerahasiaan (enkripsi)** serta opsi autentikasi & integritas pada payload (dan header IP asli jika dalam *Tunnel Mode*).
  - **Transport Mode** (mengamankan payload end-to-end antar host) vs. **Tunnel Mode** (membungkus seluruh paket IP asli di dalam header IP baru $\rightarrow$ standar **VPN** antar gateway).
- **SSL / TLS & 802.11 WEP:**
  - **SSL/TLS** bekerja di atas TCP: memakai kriptografi asimetris saat *handshake* untuk autentikasi & menyepakati *master key*, lalu menurunkan *session key* simetris untuk enkripsi data aplikasi (mis. HTTPS).
  - **802.11 WEP** rentan dibobol (serangan Fluhrer–Mantin–Shamir) akibat kelemahan *Key Scheduling Algorithm* pada stream cipher **RC4** dan IV pendek.
- **Rumus & Detail Algoritme Kriptografi (Ch. 11.3):**
  - **Mode Operasi Block Cipher:** **ECB** (*Electronic Codebook* — tiap blok independen, pola plaintext terlihat) vs. **CBC** (*Cipher Block Chaining* — tiap blok plaintext di-XOR dengan ciphertext sebelumnya dan diawali **IV**).
  - **Triple DES (3DES — skema EDE):**
    $$C = E_{K_1}\!\big(D_{K_2}(E_{K_1}(P))\big), \qquad P = D_{K_1}\!\big(E_{K_2}(D_{K_1}(C))\big)$$
    *(Dipilih urutan E–D–E agar kompatibel mundur dengan DES tunggal bila $K_1 = K_2$.)*
  - **AES (Rijndael):** Enkripsi blok **128 bit** dengan kunci **128 / 192 / 256 bit** ($3{,}4 \times 10^{38}$ kemungkinan kunci pada AES-128 vs $7{,}2 \times 10^{16}$ pada DES 56-bit).
  - **RSA (Public-Key Cryptography):**
    1. Pilih dua bilangan prima besar $p, q$; hitung $n = p \cdot q$ dan $\phi(n) = (p-1)(q-1)$.
    2. Pilih $e$ relatif prima terhadap $\phi(n)$ $\rightarrow$ **Public Key** $= \{e, n\}$.
    3. Cari $d$ sehingga $d \cdot e \equiv 1 \pmod{\phi(n)}$ $\rightarrow$ **Private Key** $= \{d, n\}$.
    4. **Enkripsi & Dekripsi** (untuk plaintext $P < n$, sifat kunci $P^{de} \equiv P \pmod n$):
       $$C = P^e \bmod n, \qquad P = C^d \bmod n$$
    *(Contoh Buku: $p=5, q=11 \Rightarrow n=55, \phi(n)=40$; $e=7, d=23$; untuk $P=18$: $C = 18^7 \bmod 55 = 17$, dekripsi $17^{23} \bmod 55 = 18$ dengan eksponensiasi modular $(ab)\bmod n = ((a\bmod n)(b\bmod n))\bmod n$.)*

---

### 10.7 Ch. 12 — Multimedia Information, Kompresi, & Kaitan dengan QoS

- **Mengapa Kompresi Penting dalam Jaringan:** Aliran audio dan video mentah membutuhkan *bit rate* sangat besar dan sensitif terhadap *delay/jitter*; kompresi menekan kebutuhan bandwidth agar layak ditransmisikan melalui jaringan paket bersama mekanisme QoS (Ch. 10).
- **Kompresi Lossless (Data Tepat Kembali 100%):**
  - **Huffman Coding:** Kode prefiks variabel optimal — simbol berprobabilitas tinggi diberi *codeword* pendek, simbol jarang diberi *codeword* panjang (tidak ada *codeword* yang menjadi prefiks *codeword* lain).
  - **Run-Length Encoding (RLE):** Mengganti deretan simbol berulang (*run*, mis. deretan bit `0` pada faksimile) dengan panjang run-nya.
  - **Adaptive Compression (Lempel-Ziv):** Membangun kamus pola berulang secara dinamis tanpa perlu mengetahui statistik sumber sebelumnya.
- **Kompresi Sinyal Analog (Lossy — Suara & Audio):**
  - **PCM** (64 kbps untuk telepon), **DPCM / ADPCM** (*predictive coding*: hanya mengkodekan *prediction error*), **LPC** (*Linear Predictive Coding*), serta *transform/subband coding* pada **MPEG MP3** (memanfaatkan psikoakustik manusia).
- **Kompresi Citra (JPEG) & Video (MPEG-1/2):**
  - **JPEG:** Memecah citra ke blok **$8 \times 8$ piksel** $\rightarrow$ **DCT (Discrete Cosine Transform)** $\rightarrow$ **Kuantisasi** (koefisien frekuensi tinggi dibagi bobot lebih besar / lebih kasar karena mata kurang peka) $\rightarrow$ *zig-zag scan* + RLE + Huffman.
  - **MPEG Video:** Menggabungkan kompresi *intraframe* (**I-frame**, mandiri seperti JPEG) dan *interframe* berbasis **motion vector**: **P-frame** (*predictive* dari frame sebelumnya) dan **B-frame** (*bidirectional* dari frame sebelum & sesudah) yang disusun dalam **GOP (Group of Pictures)**.
  - **MPEG-2 Multiplexing (Systems Layer):** Menggabungkan *Packetized Elementary Streams* (**PES**) audio & video ke dalam:
    1. **Program Stream:** Paket panjang variabel (untuk media penyimpanan bebas-error seperti DVD).
    2. **Transport Stream:** Paket ukuran tetap **188 byte** (dirancang untuk transmisi jaringan yang rawan *packet loss*), dilengkapi **PTS/DTS** (*Presentation/Decoding Timestamps* untuk **lip-sync**) dan **PCR** (*Program Clock Reference* untuk pemulihan clock encoder).
