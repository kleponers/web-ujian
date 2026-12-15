window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.kdjk = {
  "packages": [
    {
      "id": "kdjk-uas-p1",
      "title": "Paket 1: Simulasi UAS KDJK (P9–P12)",
      "subtitle": "Packet-Switching, IPv4/IPv6, CIDR/VLSM, TCP/UDP, DHCP/NAT/Aplikasi · 17 PG + 5 B/S + 3 Isian · 40 Menit",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Manakah pernyataan yang paling tepat membedakan jaringan Packet-Switching tipe Datagram dengan Virtual Circuit (VC)?",
          "options": [
            "Datagram memerlukan fase call setup sebelum pengiriman, sedangkan Virtual Circuit langsung mengirim paket tanpa setup.",
            "Setiap paket Datagram membawa alamat tujuan lengkap dan dirutekan secara independen, sedangkan paket VC memakai label VCI lokal dan mengikuti jalur logis yang sama.",
            "Datagram menjamin semua paket tiba secara berurutan di tujuan, sedangkan Virtual Circuit dapat mengantarkan paket secara acak.",
            "Kegagalan satu router pada jaringan Datagram langsung memutus seluruh sesi komunikasi, sedangkan pada Virtual Circuit rute dialihkan otomatis tanpa membangun ulang koneksi."
          ],
          "answer": 1,
          "explain": "Pada jaringan Datagram (connectionless, seperti IP), setiap paket membawa alamat tujuan lengkap dan dirutekan secara independen per hop sehingga rute bisa berbeda dan toleran terhadap kegagalan router. Sebaliknya, jaringan Virtual Circuit (connection-oriented, seperti ATM atau Frame Relay) melakukan call setup terlebih dahulu, memakai Virtual Circuit Identifier (VCI) lokal, dan mengirim seluruh paket sesi melewati jalur logis yang sama sehingga urutan terjaga.",
          "optionExplain": [
            "Salah. Ini terbalik: jaringan Virtual Circuit yang memerlukan fase connection setup sebelum transfer data, sedangkan Datagram langsung mengirim paket tanpa setup.",
            "Benar. Datagram membawa alamat tujuan penuh dan setiap paket dirutekan independen, sementara VC memakai VCI pendek dan semua paket mengikuti satu jalur logis yang sama.",
            "Salah. Pada jaringan Datagram paket dapat tiba tidak berurutan karena mengambil jalur berbeda, sedangkan Virtual Circuit menjaga urutan kedatangan paket.",
            "Salah. Datagram justru memiliki toleransi kegagalan tinggi karena paket berikutnya bisa memilih rute alternatif, sedangkan pada VC kegagalan satu node/link memutus koneksi dan memerlukan setup ulang."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Dalam arsitektur routing Internet, bagaimana perbedaan antara IP Forwarding, Routing Algorithm, serta protokol IGP dan EGP?",
          "options": [
            "IP Forwarding berjalan di user-level untuk membangun tabel routing, sedangkan Routing Algorithm berjalan di OS kernel untuk meneruskan paket.",
            "IGP seperti BGP digunakan untuk routing di dalam satu Autonomous System, sedangkan EGP seperti OSPF digunakan antar Autonomous System.",
            "IP Forwarding adalah aksi lokal di OS kernel untuk memindahkan paket antar-interface memakai tabel routing, sedangkan Routing Algorithm di user-level membangun tabel tersebut; IGP bekerja di dalam satu AS (RIP/OSPF) dan EGP bekerja antar AS (BGP).",
            "Host tidak memiliki tabel routing sama sekali karena tabel routing hanya dimiliki oleh border router antar Autonomous System."
          ],
          "answer": 2,
          "explain": "Routing IP terdiri dari dua fungsi utama: IP Forwarding (di OS kernel, aksi lokal memindahkan paket dari input interface ke output interface berdasar tabel routing secara hop-by-hop) dan Routing Algorithm (di user-level, membangun serta memperbarui tabel routing). Di dalam satu Autonomous System (misalnya IPB dengan ASN 17553) dipakai IGP (Interior Gateway Protocol) seperti RIP dan OSPF, sedangkan antar-AS dipakai EGP (Exterior Gateway Protocol) seperti BGP.",
          "optionExplain": [
            "Salah. Posisinya terbalik: IP Forwarding dijalankan di OS kernel agar cepat per paket, sedangkan Routing Algorithm dijalankan di user-level process.",
            "Salah. Contoh protokolnya tertukar: BGP adalah EGP (antar-AS), sedangkan OSPF dan RIP adalah IGP (di dalam satu AS).",
            "Benar. Forwarding terjadi di kernel per hop, routing algorithm di user-level membangun tabel, IGP (RIP/OSPF) beroperasi intra-AS, dan EGP (BGP) beroperasi inter-AS.",
            "Salah. Baik host maupun router memiliki tabel routing, hanya saja host tidak melakukan penerusan (forwarding) paket antar-interface seperti router."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Mengapa algoritma Link State (Dijkstra) pada OSPF lebih tahan terhadap masalah count-to-infinity dibandingkan algoritma Distance Vector (Bellman-Ford) pada RIP?",
          "options": [
            "Karena Dijkstra hanya bertukar tabel jarak dengan tetangga langsung sehingga trafik update lebih kecil.",
            "Karena setiap router pada Link State memiliki peta topologi lengkap jaringan (LSDB) melalui flooding sehingga menghitung jalur terpendek secara mandiri tanpa bergantung pada rumor tetangga.",
            "Karena Bellman-Ford membatasi jaringan hanya boleh memiliki maksimal 2 router dalam satu domain.",
            "Karena Dijkstra tidak menggunakan bobot biaya link dan selalu memilih jalur dengan jumlah hop paling sedikit."
          ],
          "answer": 1,
          "explain": "Distance Vector (Bellman-Ford) bekerja secara \"routing by rumor\", yakni hanya menerima vektor jarak dari tetangga langsung sehingga ketika suatu link putus bisa terjadi routing loop dan count-to-infinity. Sebaliknya, Link State (Dijkstra) menyebarkan status link ke seluruh router (flooding) sehingga tiap node punya peta topologi lengkap (LSDB) dan menghitung pohon jalur terpendek secara independen dan cepat konvergen.",
          "optionExplain": [
            "Salah. Bertukar tabel jarak hanya dengan tetangga langsung adalah karakteristik Distance Vector (Bellman-Ford), bukan Link State (Dijkstra).",
            "Benar. Dengan peta topologi utuh (LSDB) di tiap router, perubahan link langsung diketahui semua node dan rute baru dihitung mandiri tanpa loop count-to-infinity.",
            "Salah. Bellman-Ford tidak membatasi jumlah router menjadi 2; pada RIP batas metriknya adalah 15 hop, bukan jumlah router 2.",
            "Salah. Dijkstra justru menggunakan bobot biaya (cost) pada setiap link (pada OSPF berbasis bandwidth), bukan sekadar jumlah hop."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pada manajemen trafik tingkat paket (Leon-Garcia), apa tujuan utama penggunaan mekanisme RED (Random Early Detection) dibandingkan antrian Tail-Drop biasa?",
          "options": [
            "Menjatuhkan paket secara probabilistik berdasarkan rata-rata panjang antrian sebelum buffer penuh agar mencegah TCP Global Synchronization.",
            "Memastikan aliran dengan prioritas rendah selalu mendapatkan bandwidth lebih besar daripada aliran prioritas tinggi.",
            "Menghapus kebutuhan algoritma penjadwalan WFQ karena semua paket langsung dikirim tanpa antrian.",
            "Memblokir seluruh paket UDP agar hanya paket TCP yang boleh melewati router."
          ],
          "answer": 0,
          "explain": "RED (Random Early Detection) memantau average queue length terhadap ambang min_th dan max_th. Saat rata-rata antrian berada di antara kedua ambang tersebut, RED menjatuhkan paket secara probabilistik untuk memberi sinyal kongesti lebih dini ke sebagian pengirim TCP secara acak. Ini mencegah TCP Global Synchronization (semua pengirim TCP memangkas cwnd bersamaan seperti yang terjadi saat buffer penuh pada tail-drop).",
          "optionExplain": [
            "Benar. RED menjatuhkan paket lebih dini secara probabilistik berdasarkan rata-rata antrian untuk menghindari TCP Global Synchronization.",
            "Salah. RED adalah mekanisme Active Queue Management (drop policy), bukan skema yang memberi bandwidth lebih besar ke prioritas rendah.",
            "Salah. RED tidak menghilangkan antrian maupun menggantikan scheduling seperti WFQ; keduanya saling melengkapi dalam pengelolaan antrian.",
            "Salah. RED tidak memblokir seluruh paket UDP; keputusan drop didasarkan pada rata-rata panjang antrian dan probabilitas."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Manakah pernyataan yang benar mengenai struktur dan field pada header IPv4 standar?",
          "options": [
            "Ukuran header IPv4 selalu tetap 40 byte tanpa dukungan field Options.",
            "Field Header Checksum memeriksa keutuhan header sekaligus seluruh payload data dan tidak pernah diubah oleh router perantara.",
            "Ukuran minimum header IPv4 adalah 20 byte, field Protocol bernilai 6 untuk TCP dan 17 untuk UDP, serta Header Checksum harus dihitung ulang di setiap router karena nilai TTL berkurang.",
            "Field TTL (Time to Live) menyatakan batas waktu hidup paket dalam satuan jam sejak dikirim oleh host sumber."
          ],
          "answer": 2,
          "explain": "Header IPv4 memiliki ukuran minimum 20 byte (maksimum 60 byte jika ada Options). Field Protocol mengidentifikasi protokol layer atas (1 = ICMP, 6 = TCP, 17 = UDP). Karena setiap router mengurangi nilai TTL sebesar 1 untuk mencegah paket berputar selamanya, Header Checksum (yang hanya melindungi header, bukan payload) wajib dihitung ulang di setiap hop.",
          "optionExplain": [
            "Salah. Header berukuran tetap 40 byte tanpa options adalah karakteristik header dasar IPv6, bukan IPv4.",
            "Salah. Header Checksum IPv4 hanya memeriksa header (tidak termasuk payload) dan wajib dihitung ulang di tiap router karena field TTL berubah.",
            "Benar. Header IPv4 minimal 20 byte, Protocol 6=TCP dan 17=UDP (1=ICMP), dan checksum header dihitung ulang di tiap router akibat pengurangan TTL.",
            "Salah. Dalam praktik jaringan IP modern, TTL berfungsi sebagai hop count limit yang dikurangi 1 di setiap router, bukan hitungan jam."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Sebuah paket IPv4 membawa 600 byte data (payload) dengan header standar 20 byte harus melewati jaringan dengan MTU 200 byte. Berapakah jumlah fragmen yang terbentuk dan nilai Fragment Offset serta flag MF pada fragmen terakhir?",
          "options": [
            "3 fragmen; Fragment Offset terakhir = 44; MF = 0",
            "4 fragmen; Fragment Offset terakhir = 66; MF = 0",
            "4 fragmen; Fragment Offset terakhir = 528; MF = 0",
            "4 fragmen; Fragment Offset terakhir = 66; MF = 1"
          ],
          "answer": 1,
          "explain": "Dengan MTU 200 byte dan header 20 byte, ruang payload maksimum adalah 180 byte. Karena payload fragmen non-terakhir wajib kelipatan 8 byte, ukuran payload per fragmen = floor(180 / 8) * 8 = 22 * 8 = 176 byte. Pembagian 600 byte: Fragmen 1 = 176 B (offset 0, MF=1), Fragmen 2 = 176 B (offset 176/8 = 22, MF=1), Fragmen 3 = 176 B (offset 352/8 = 44, MF=1), Fragmen 4 = sisa 72 B (offset 528/8 = 66, MF=0).",
          "optionExplain": [
            "Salah. 3 fragmen hanya menampung 3 x 176 = 528 byte, masih tersisa 72 byte sehingga dibutuhkan fragmen ke-4.",
            "Benar. Terbentuk 4 fragmen dengan ukuran payload 176, 176, 176, dan 72 byte; offset fragmen ke-4 adalah 528 / 8 = 66 dengan MF = 0.",
            "Salah. Angka 528 adalah posisi dalam satuan byte, sedangkan field Fragment Offset IPv4 dinyatakan dalam satuan kelipatan 8 byte (528 / 8 = 66).",
            "Salah. Fragmen terakhir selalu memiliki flag More Fragments (MF) bernilai 0 sebagai penanda akhir paket, bukan 1."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Di antara daftar alamat IPv4 berikut, manakah yang merupakan alamat IP Publik (BUKAN alamat Private RFC 1918 dan BUKAN Loopback)?",
          "options": [
            "10.250.14.8",
            "172.24.10.5",
            "172.32.1.10",
            "192.168.100.1"
          ],
          "answer": 2,
          "explain": "Rentang alamat Private IPv4 menurut RFC 1918 adalah 10.0.0.0/8 (10.0.0.0 – 10.255.255.255), 172.16.0.0/12 (172.16.0.0 – 172.31.255.255), dan 192.168.0.0/16 (192.168.0.0 – 192.168.255.255). Alamat 172.32.1.10 berada di luar batas 172.31.255.255 sehingga termasuk alamat IP Publik.",
          "optionExplain": [
            "Salah. 10.250.14.8 berada di dalam blok Private Kelas A (10.0.0.0/8).",
            "Salah. 172.24.10.5 berada di dalam blok Private 172.16.0.0/12 (rentang oktet kedua 16 sampai 31).",
            "Benar. Rentang private blok 172 hanya sampai 172.31.255.255, sehingga 172.32.1.10 adalah alamat IP Publik.",
            "Salah. 192.168.100.1 berada di dalam blok Private 192.168.0.0/16."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Diketahui sebuah host memiliki alamat IP 192.168.10.75/26. Manakah Network Address dan Broadcast Address yang benar untuk subnet host tersebut?",
          "options": [
            "Network: 192.168.10.0 dan Broadcast: 192.168.10.255",
            "Network: 192.168.10.64 dan Broadcast: 192.168.10.127",
            "Network: 192.168.10.64 dan Broadcast: 192.168.10.128",
            "Network: 192.168.10.32 dan Broadcast: 192.168.10.95"
          ],
          "answer": 1,
          "explain": "Prefix /26 berarti tersisa 32 - 26 = 6 bit host, sehingga ukuran blok (block size) adalah 2^6 = 64. Daftar subnet pada oktet ke-4 adalah 0–63, 64–127, 128–191, dan 192–255. Karena 75 berada pada rentang 64–127, Network Address-nya adalah 192.168.10.64 dan Broadcast Address-nya adalah 192.168.10.127.",
          "optionExplain": [
            "Salah. Rentang 0 sampai 255 adalah milik prefix /24, bukan /26.",
            "Benar. Dengan block size 64, angka 75 masuk blok kedua yaitu 192.168.10.64 (Network) hingga 192.168.10.127 (Broadcast).",
            "Salah. 192.168.10.128 adalah Network Address milik subnet berikutnya, bukan Broadcast Address subnet 64.",
            "Salah. Kelipatan blok /26 adalah 64 (0, 64, 128, 192), bukan kelipatan 32."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Dalam perancangan subnetting menggunakan VLSM (Variable Length Subnet Mask) untuk tiga departemen dengan kebutuhan 50 host, 31 host, dan 12 host, manakah aturan urutan alokasi dan prefix paling efisien untuk departemen 31 host?",
          "options": [
            "Alokasi dimulai dari kebutuhan host terkecil dahulu; untuk 31 host cukup memakai /27.",
            "Alokasi dimulai dari kebutuhan host terbesar dahulu; untuk 31 host cukup memakai /27.",
            "Alokasi dimulai dari kebutuhan host terbesar dahulu; untuk 31 host wajib memakai /26.",
            "Alokasi dapat dilakukan dalam urutan acak; untuk 31 host wajib memakai /25."
          ],
          "answer": 2,
          "explain": "Pada VLSM, alokasi wajib dimulai dari subnet dengan kebutuhan host TERBESAR ke terkecil agar setiap blok subnet tetap aligned pada kelipatan block size-nya dan tidak tumpang tindih. Untuk 31 host, prefix /27 hanya menyediakan 2^5 - 2 = 30 usable host (kurang 1), sehingga wajib menggunakan /26 yang menyediakan 2^6 - 2 = 62 usable host.",
          "optionExplain": [
            "Salah. Mengurutkan dari terkecil dapat menyebabkan misalignment alamat blok, dan /27 hanya memuat 30 usable host (tidak cukup untuk 31 host).",
            "Salah. Urutan terbesar ke terkecil sudah benar, tetapi /27 hanya memiliki 30 usable host sehingga kurang 1 alamat untuk 31 host.",
            "Benar. VLSM selalu mengurutkan dari kebutuhan terbesar ke terkecil, dan 31 host membutuhkan /26 (62 usable host) karena /27 hanya cukup untuk 30 host.",
            "Salah. Urutan acak berisiko menyebabkan overlap alamat, dan /25 (126 usable host) terlalu boros dibanding /26."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Sebuah ISP ingin melakukan supernetting (route aggregation) terhadap empat blok jaringan berurutan: 192.168.16.0/24, 192.168.17.0/24, 192.168.18.0/24, dan 192.168.19.0/24. Prefix ringkasan yang paling tepat adalah ...",
          "options": [
            "192.168.16.0/23",
            "192.168.16.0/22",
            "192.168.16.0/21",
            "192.168.16.0/20"
          ],
          "answer": 1,
          "explain": "Perhatikan oktet ketiga dalam biner: 16 = 00010000, 17 = 00010001, 18 = 00010010, 19 = 00010011. Keenam bit paling kiri pada oktet ketiga identik (000100) dan hanya 2 bit terakhir yang berubah untuk 4 blok (2^2 = 4). Jadi panjang prefix gabungan = 16 + 6 = 22, yaitu 192.168.16.0/22.",
          "optionExplain": [
            "Salah. Prefix /23 hanya menggabungkan 2 blok /24 (192.168.16.0 dan 192.168.17.0), belum mencakup 18 dan 19.",
            "Benar. Menggabungkan 4 blok /24 yang aligned (kelipatan 4 mulai dari 16) mengurangi panjang prefix sebanyak 2 bit menjadi 192.168.16.0/22.",
            "Salah. Prefix /21 mencakup 8 blok /24 (16 sampai 23), terlalu lebar sehingga ikut mencakup jaringan 20–23 yang tidak termasuk.",
            "Salah. Prefix /20 mencakup 16 blok /24 (16 sampai 31), jauh melebihi 4 blok yang diminta."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Tabel routing sebuah router berisi empat entri: (A) 10.1.0.0/16, (B) 10.1.4.0/22, (C) 10.1.5.0/24, dan (D) 0.0.0.0/0. Jika datang paket menuju alamat 10.1.5.20, entri mana yang dipilih router berdasarkan aturan Longest Prefix Match?",
          "options": [
            "Entri (A) 10.1.0.0/16 karena memiliki ruang alamat paling luas.",
            "Entri (B) 10.1.4.0/22 karena berada tepat di tengah rentang prefix.",
            "Entri (C) 10.1.5.0/24 karena cocok dengan alamat tujuan dan memiliki panjang prefix paling spesifik (/24).",
            "Entri (D) 0.0.0.0/0 karena merupakan default route yang selalu dicek pertama kali."
          ],
          "answer": 2,
          "explain": "Alamat 10.1.5.20 cocok dengan keempat entri tersebut (karena /22 dari 10.1.4.0 mencakup 10.1.4.0 – 10.1.7.255). Sesuai aturan Longest Prefix Match pada CIDR, router selalu memilih entri yang cocok dengan jumlah bit prefix (/n) paling panjang/spesifik, yaitu 10.1.5.0/24.",
          "optionExplain": [
            "Salah. Router justru memilih prefix paling spesifik (terpanjang), bukan yang paling luas (/16).",
            "Salah. Meskipun 10.1.5.20 termasuk dalam 10.1.4.0/22, panjang prefix /22 masih kalah spesifik dibanding /24.",
            "Benar. Entri 10.1.5.0/24 cocok dengan 10.1.5.20 dan memiliki panjang prefix terbesar (/24) di antara seluruh entri yang cocok.",
            "Salah. Default route 0.0.0.0/0 memiliki prefix terpendek (/0) sehingga hanya digunakan sebagai pilihan terakhir bila tidak ada rute lain yang cocok."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Manakah bentuk kompresi yang PALING VALID untuk alamat IPv6 2001:0db8:0000:0000:0000:ff00:0042:8329?",
          "options": [
            "2001:db8::ff:42:8329",
            "2001:db8::ff00:42:8329",
            "2001:db8:0:0:0:ff00::42:8329",
            "2001:db8::0:ff00:0042:8329"
          ],
          "answer": 1,
          "explain": "Aturan kompresi IPv6 ada dua: (1) hapus angka nol di depan (leading zeros) tiap blok 16-bit tanpa menghapus nol di belakang (trailing zeros), sehingga 0db8 -> db8, ff00 tetap ff00, dan 0042 -> 42; (2) ganti satu rangkaian blok 0000 terpanjang dengan :: (hanya boleh sekali). Hasilnya adalah 2001:db8::ff00:42:8329.",
          "optionExplain": [
            "Salah. Blok ff00 diubah menjadi ff, padahal nol di belakang (trailing zeros) tidak boleh dihapus karena mengubah nilai heksadesimal dari ff00 menjadi 00ff.",
            "Benar. Leading zeros dihapus (0db8 -> db8, 0042 -> 42), trailing zeros dipertahankan (ff00), dan tiga blok 0000 berurutan diganti satu kali dengan ::.",
            "Salah. Pemakaian :: di antara ff00 dan 42 tidak valid karena tidak ada blok 0000 di posisi tersebut, sementara tiga blok 0 justru tidak dikompresi.",
            "Salah. Kompresi ini tidak optimal karena menyisakan blok :0: dan belum menghapus leading zeros pada blok 0042."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Manakah pernyataan yang paling tepat mengenai perbedaan protokol TCP dan UDP pada Transport Layer?",
          "options": [
            "UDP menggunakan 3-way handshake (SYN, SYN-ACK, ACK) sebelum mengirim data dan memiliki ukuran header minimum 20 byte.",
            "TCP adalah protokol connectionless dengan header 8 byte yang cocok untuk DNS dan streaming suara real-time.",
            "TCP adalah protokol connection-oriented dan reliable yang membuka koneksi dengan 3-way handshake (SYN, SYN-ACK, ACK) serta menjaga state TIME_WAIT 2 MSL saat penutupan, sedangkan UDP bersifat connectionless dengan header ringan 8 byte.",
            "Baik TCP maupun UDP sama-sama tidak mendukung flow control maupun retransmisi segmen yang hilang."
          ],
          "answer": 2,
          "explain": "TCP (Protocol 6) bersifat connection-oriented, reliable, memakai header minimum 20 byte, membuka koneksi lewat 3-way handshake (SYN -> SYN-ACK -> ACK), menyediakan flow control (rwnd) dan congestion control (cwnd), serta menahan status TIME_WAIT selama 2 MSL agar segmen lama tidak mencemari koneksi baru. UDP (Protocol 17) bersifat connectionless dengan header tetap 8 byte tanpa retransmisi sehingga ideal untuk DNS, DHCP, dan VoIP.",
          "optionExplain": [
            "Salah. 3-way handshake dan header minimum 20 byte adalah milik TCP, bukan UDP.",
            "Salah. Karakteristik connectionless berheader 8 byte untuk DNS/streaming adalah milik UDP, bukan TCP.",
            "Benar. Pernyataan ini tepat membedakan TCP (connection-oriented, 3-way handshake, TIME_WAIT 2 MSL) dan UDP (connectionless, header 8 byte).",
            "Salah. TCP justru menyediakan flow control, congestion control, dan retransmisi otomatis; hanya UDP yang tidak menyediakannya."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Bagaimana perilaku Congestion Window (cwnd) pada mekanisme TCP Congestion Control selama fase Slow Start dan Congestion Avoidance (AIMD)?",
          "options": [
            "Pada Slow Start cwnd tumbuh linear (+1 MSS per RTT), sedangkan pada Congestion Avoidance cwnd tumbuh eksponensial (berlipat ganda setiap RTT).",
            "Pada Slow Start cwnd tumbuh eksponensial (berlipat ganda setiap RTT hingga mencapai ssthresh), lalu pada Congestion Avoidance tumbuh linear (+1 MSS per RTT) dan dipotong setengah (multiplicative decrease) saat kongesti terdeteksi.",
            "Pada kedua fase, cwnd selalu dijaga konstan sebesar 1 MSS agar tidak pernah terjadi packet loss.",
            "Saat terjadi kongesti, TCP menggandakan nilai cwnd agar data segera terkirim sebelum timeout."
          ],
          "answer": 1,
          "explain": "Pada TCP Congestion Control, fase Slow Start menaikkan cwnd secara eksponensial (bertambah 1 MSS tiap ACK yang diterima sehingga menjadi 2x lipat tiap RTT) hingga mencapai ssthresh. Setelah itu masuk fase Congestion Avoidance menggunakan prinsip AIMD (Additive Increase Multiplicative Decrease): cwnd naik linear (+1 MSS per RTT) dan turun multiplikatif (dibagi 2) ketika kongesti terdeteksi agar tercapai keadilan (fairness) antar aliran.",
          "optionExplain": [
            "Salah. Pertumbuhannya tertukar: Slow Start justru bertumbuh eksponensial tiap RTT, sedangkan Congestion Avoidance bertumbuh linear.",
            "Benar. Slow Start menggandakan cwnd tiap RTT sampai ssthresh, lalu AIMD menaikkan secara linear dan memangkas setengah saat kongesti.",
            "Salah. Jika cwnd selalu 1 MSS, utilisasi link akan sangat rendah dan mekanisme kontrol kongesti tidak beradaptasi terhadap kapasitas jaringan.",
            "Salah. Menggandakan cwnd saat kongesti justru akan memperparah kemacetan jaringan; TCP harus menurunkan cwnd."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Sebuah laptop baru terhubung ke jaringan Wi-Fi kampus dan belum memiliki alamat IP. Pesan pertama apa yang dikirim klien dalam proses DHCP dan bagaimana cara pengirimannya?",
          "options": [
            "DHCP Request dikirim secara unicast ke alamat IP default gateway.",
            "DHCP Offer dikirim secara multicast oleh klien ke seluruh switch.",
            "DHCP Discover dikirim secara broadcast (255.255.255.255) melalui UDP port 67 untuk mencari DHCP Server yang tersedia.",
            "DHCP Acknowledge dikirim secara unicast oleh klien untuk mengonfirmasi lease time."
          ],
          "answer": 2,
          "explain": "Proses DHCP mengikuti urutan DORA: Discover -> Offer -> Request -> Acknowledge. Karena klien belum punya alamat IP dan belum tahu alamat IP DHCP server, tahap pertama klien mengirim DHCP Discover secara broadcast (tujuan 255.255.255.255, UDP port tujuan 67, port sumber 68).",
          "optionExplain": [
            "Salah. DHCP Request adalah tahap ketiga (setelah menerima Offer), bukan tahap pertama.",
            "Salah. DHCP Offer dikirim oleh DHCP Server sebagai balasan atas Discover, bukan dikirim oleh klien.",
            "Benar. Klien memulai DORA dengan mengirim DHCP Discover secara broadcast ke UDP port 67 untuk menemukan DHCP Server.",
            "Salah. DHCP Acknowledge adalah tahap keempat yang dikirim oleh DHCP Server untuk mengesahkan pemakaian IP, bukan oleh klien."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Sebuah kantor kecil memiliki 50 komputer ber-IP Private (192.168.1.0/24) tetapi hanya mendapat 1 alamat IP Public dari ISP. Teknologi apa yang memungkinkan seluruh 50 komputer mengakses Internet secara bersamaan?",
          "options": [
            "Static NAT 1-to-1",
            "PAT (Port Address Translation / Overload NAT)",
            "ARP (Address Resolution Protocol)",
            "Loopback Translation"
          ],
          "answer": 1,
          "explain": "PAT (Port Address Translation), yang juga disebut Overload NAT atau NAPT, memetakan banyak pasangan (IP Private, Port sumber) ke satu alamat IP Public yang sama dengan membedakannya melalui nomor port unik pada tabel translasi router NAT.",
          "optionExplain": [
            "Salah. Static NAT 1-to-1 membutuhkan 1 alamat IP Public khusus untuk setiap 1 alamat IP Private, sehingga 50 komputer akan butuh 50 IP Public.",
            "Benar. PAT (Overload NAT) memungkinkan banyak host private berbagi satu IP public bersamaan dengan pembeda nomor port.",
            "Salah. ARP hanya menerjemahkan alamat IP ke alamat MAC pada jaringan lokal (Layer 2), tidak menerjemahkan IP Private ke IP Public.",
            "Salah. Tidak ada teknologi bernama Loopback Translation untuk berbagi IP Public ke Internet."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Pasangan protokol aplikasi Internet, protokol transport, dan nomor port standar manakah yang SELURUHNYA tepat?",
          "options": [
            "FTP kontrol = UDP 21, TFTP = TCP 69, HTTPS = TCP 443",
            "DNS = UDP/TCP 53, FTP = TCP 20 (data) & 21 (kontrol), SMTP = TCP 25, IMAP = TCP 143",
            "HTTP = UDP 80, POP3 = TCP 25, SMTP = TCP 110",
            "DHCP = TCP 67/68, FTP = UDP 20/21, IMAP = UDP 143"
          ],
          "answer": 1,
          "explain": "Nomor port standar yang wajib dikuasai di KDJK: DNS (UDP/TCP 53), HTTP (TCP 80), HTTPS (TCP 443), FTP (TCP 20 untuk data dan TCP 21 untuk kontrol), TFTP (UDP 69), SMTP untuk kirim email (TCP 25), POP3 (TCP 110), dan IMAP (TCP 143).",
          "optionExplain": [
            "Salah. FTP menggunakan TCP (bukan UDP), sedangkan TFTP menggunakan UDP port 69 (bukan TCP).",
            "Benar. Semua pasangan protokol transport dan port standar tersebut akurat: DNS 53, FTP TCP 20/21, SMTP TCP 25, dan IMAP TCP 143.",
            "Salah. HTTP menggunakan TCP 80 (bukan UDP), serta port POP3 (110) dan SMTP (25) tertukar.",
            "Salah. DHCP memakai UDP 67/68 (bukan TCP), FTP memakai TCP (bukan UDP), dan IMAP memakai TCP 143 (bukan UDP)."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "09",
          "points": 4,
          "q": "Pada jaringan Packet-Switching tipe Datagram seperti IP, router membangun jalur tetap melalui fase call setup sebelum mengirimkan paket pertama sehingga semua paket dijamin tiba secara berurutan.",
          "answer": false,
          "explain": "Pernyataan tersebut salah. Jaringan Datagram (IP) bersifat connectionless sehingga tidak ada fase call setup. Setiap paket dirutekan secara independen dan dapat melewati jalur berbeda, akibatnya paket bisa tiba tidak berurutan. Mekanisme call setup dan jaminan urutan merupakan ciri jaringan Virtual Circuit (VC).",
          "optionExplain": {
            "true": "Salah. Pernyataan ini menggambarkan jaringan Virtual Circuit (connection-oriented), bukan jaringan Datagram (connectionless) seperti IP.",
            "false": "Benar. Jaringan Datagram tidak melakukan call setup dan tidak menjamin urutan kedatangan paket di lapisan jaringan."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "10",
          "points": 4,
          "q": "Pada IPv4, router perantara yang melakukan fragmentasi paket juga bertanggung jawab melakukan perakitan ulang (reassembly) fragmen sebelum meneruskannya ke router berikutnya.",
          "answer": false,
          "explain": "Pernyataan tersebut salah. Pada IPv4, router perantara boleh memecah paket menjadi fragmen jika ukurannya melebihi MTU, tetapi reassembly HANYA dilakukan di host tujuan akhir (destination host) karena tiap fragmen bisa menempuh rute berbeda menuju tujuan.",
          "optionExplain": {
            "true": "Salah. Router perantara tidak melakukan reassembly karena fragmen dari satu paket belum tentu melewati router yang sama di hop berikutnya.",
            "false": "Benar. Reassembly fragmen IPv4 hanya dilakukan satu kali di host tujuan akhir, bukan di router perantara."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "11",
          "points": 4,
          "q": "Pada aturan kompresi alamat IPv6, tanda titik dua ganda (::) hanya boleh digunakan paling banyak satu kali dalam satu alamat agar jumlah blok nol yang disingkat tidak ambigu.",
          "answer": true,
          "explain": "Pernyataan tersebut benar. Jika tanda :: muncul lebih dari satu kali dalam satu alamat IPv6 128-bit (8 blok), penerima tidak dapat menentukan secara pasti berapa banyak blok 0000 yang diwakili oleh masing-masing ::.",
          "optionExplain": {
            "true": "Benar. Penggunaan :: dibatasi maksimal satu kali per alamat IPv6 supaya ekspansi kembali ke 8 blok 16-bit bersifat tunggal dan tidak ambigu.",
            "false": "Salah. Menggunakan :: lebih dari satu kali dalam satu alamat IPv6 melanggar standar karena membuat panjang masing-masing deretan nol tidak bisa diketahui."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "12",
          "points": 4,
          "q": "Dalam mekanisme Mobile IP, Home Agent (HA) di jaringan asal bertugas menerima paket yang ditujukan ke alamat permanen mobile node lalu meneruskannya melalui tunnel ke Care-of Address (CoA) di jaringan kunjungan.",
          "answer": true,
          "explain": "Pernyataan tersebut benar. Ketika perangkat berpindah ke jaringan asing (foreign network), perangkat memperoleh Care-of Address (CoA) melalui Foreign Agent (FA) dan mendaftarkannya ke Home Agent (HA). HA kemudian mencegat paket yang menuju alamat permanen mobile node dan mengirimkannya lewat tunnel ke CoA.",
          "optionExplain": {
            "true": "Benar. Itulah alur utama Mobile IP: HA menerima paket untuk alamat permanen lalu melakukan tunneling menuju CoA di jaringan asing.",
            "false": "Salah. HA memang berperan sebagai perantara di jaringan asal yang meneruskan paket lewat tunnel ke CoA agar komunikasi tidak terputus saat berpindah jaringan."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "12",
          "points": 4,
          "q": "Protokol POP3 (TCP port 110) digunakan untuk mengirim email keluar antar mail server, sedangkan SMTP (TCP port 25) digunakan oleh klien untuk mengunduh email dari kotak masuk.",
          "answer": false,
          "explain": "Pernyataan tersebut salah karena fungsinya terbalik. SMTP (Simple Mail Transfer Protocol, TCP port 25) digunakan untuk mengirim (push) email dari klien ke server maupun antar mail server, sedangkan POP3 (TCP port 110) dan IMAP (TCP port 143) digunakan klien untuk mengambil/membaca (pull) email dari mail server.",
          "optionExplain": {
            "true": "Salah. Fungsi POP3 dan SMTP tertukar: SMTP bertugas mengirim email, bukan mengunduh dari kotak masuk.",
            "false": "Benar. SMTP (port 25) adalah protokol pengiriman email, sedangkan POP3 (port 110) dan IMAP (port 143) adalah protokol pengambilan email oleh klien."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "11",
          "points": 4,
          "q": "Berapakah jumlah alamat host yang dapat digunakan (usable host) pada sebuah subnet IPv4 dengan prefix /27? (Tuliskan angkanya saja)",
          "accepted": [
            "30",
            "30 host",
            "30 alamat"
          ],
          "displayAnswer": "30",
          "explain": "Prefix /27 menyisakan 32 - 27 = 5 bit untuk bagian host. Total alamat dalam subnet adalah 2^5 = 32. Setelah dikurangi 2 alamat khusus (Network Address dan Broadcast Address), jumlah usable host adalah 32 - 2 = 30.",
          "wrongTraps": [
            "Menjawab 32: lupa mengurangi 2 alamat yang dicadangkan untuk Network Address dan Broadcast Address.",
            "Menjawab 27 atau 5: tertukar antara panjang prefix (/27) atau jumlah bit host (5) dengan hasil perhitungan 2^5 - 2."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "10",
          "points": 4,
          "q": "Sebuah paket IPv4 membawa payload 1024 byte dan dipecah menjadi 2 fragmen sama besar (masing-masing membawa payload 512 byte). Berapakah nilai field Fragment Offset pada fragmen kedua? (Tuliskan angkanya saja)",
          "accepted": [
            "64"
          ],
          "displayAnswer": "64",
          "explain": "Fragmen pertama membawa byte 0 sampai 511 (offset = 0). Fragmen kedua dimulai pada byte ke-512. Karena field Fragment Offset IPv4 dinyatakan dalam satuan kelipatan 8 byte, nilainya adalah 512 / 8 = 64.",
          "wrongTraps": [
            "Menjawab 512: memasukkan posisi byte mentah tanpa membaginya dengan satuan 8 byte milik Fragment Offset IPv4.",
            "Menjawab 128: membagi total payload 1024 byte dengan 8, padahal yang dihitung adalah posisi awal fragmen kedua (512 byte)."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "12",
          "points": 4,
          "q": "Tuliskan akronim 4 huruf yang menyatakan urutan empat tahap pertukaran pesan klien dan server pada proses perolehan alamat IP di protokol DHCP.",
          "accepted": [
            "dora",
            "d-o-r-a",
            "d.o.r.a",
            "discover offer request acknowledge",
            "discover-offer-request-acknowledge"
          ],
          "displayAnswer": "DORA",
          "explain": "Empat tahap standar proses alokasi alamat IP pada DHCP disingkat DORA: Discover (klien broadcast mencari server), Offer (server menawarkan IP), Request (klien meminta IP yang ditawarkan), dan Acknowledge (server mengesahkan IP beserta lease time).",
          "wrongTraps": [
            "Menjawab DARO atau DOAR: urutan tahap salah karena klien harus mengirim Request terlebih dahulu sebelum server membalas Acknowledge.",
            "Menjawab DHCP atau CIDR: menuliskan nama protokol/metodenya, bukan akronim empat tahap pesan (DORA)."
          ]
        }
      ]
    },
    {
      "id": "kdjk-uas-p2",
      "title": "Paket 2: Simulasi UAS KDJK (P13–P15 + Leon-Garcia)",
      "subtitle": "ATM/MPLS/RSVP/RIPv2, Security/IPSec/OSPF, QoS/M/M/1/SNMP, Kompresi & Multimedia · 17 PG + 5 B/S + 3 Isian · 40 Menit",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Pada arsitektur ATM (Asynchronous Transfer Mode), bagaimana struktur ukuran sel ATM dan lapisan adaptasi AAL manakah yang paling efisien digunakan untuk membawa trafik data IP?",
          "options": [
            "Sel berukuran variabel hingga 1500 byte; AAL1 paling efisien untuk trafik data IP.",
            "Sel berukuran tetap 53 byte (5 byte header + 48 byte payload); AAL5 (SEAL) paling efisien untuk trafik data IP.",
            "Sel berukuran tetap 64 byte (16 byte header + 48 byte payload); AAL2 paling efisien untuk trafik data IP.",
            "Sel berukuran tetap 53 byte (48 byte header + 5 byte payload); AAL3/4 memiliki overhead paling kecil."
          ],
          "answer": 1,
          "explain": "ATM menggunakan sel berukuran tetap 53 byte yang terdiri dari 5 byte header dan 48 byte payload agar switching perangkat keras berjalan sangat cepat dan delay kecil. Di antara tipe ATM Adaptation Layer (AAL1 untuk CBR, AAL2 untuk VBR real-time, AAL3/4 untuk data dengan overhead besar), AAL5 (Simple and Efficient Adaptation Layer / SEAL) paling efisien dan banyak dipakai untuk membawa paket IP.",
          "optionExplain": [
            "Salah. Ukuran variabel hingga 1500 byte adalah frame Ethernet, bukan sel ATM; AAL1 ditujukan untuk trafik Constant Bit Rate (CBR) seperti suara sirkuit.",
            "Benar. Sel ATM selalu 53 byte (5 byte header + 48 byte payload), dan AAL5 (SEAL) dirancang dengan overhead minimal untuk lalu lintas data IP.",
            "Salah. Ukuran sel ATM adalah 53 byte (header 5 byte), bukan 64 byte, dan AAL2 ditujukan untuk trafik VBR sensitif delay (suara/video terkompresi).",
            "Salah. Komposisi header dan payload terbalik (seharusnya 5 byte header dan 48 byte payload), dan AAL3/4 justru memiliki overhead terbesar."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Apa perbedaan mendasar antara Overlay Model (seperti Classical IP over ATM / CLIP) dengan Peer Model (seperti MPLS) dalam mengintegrasikan jaringan IP dan jaringan core berkecepatan tinggi?",
          "options": [
            "Overlay Model menyatukan bidang kontrol IP dan core menjadi satu protokol tunggal, sedangkan Peer Model memisahkan keduanya.",
            "Overlay Model menjalankan IP di atas jaringan ATM dengan dua bidang kontrol dan skema pengalamatan terpisah (memerlukan resolusi alamat seperti ATM ARP Server), sedangkan Peer Model menggunakan satu bidang kontrol terpadu.",
            "Overlay Model tidak memerlukan router IP sama sekali saat berkomunikasi antar Logical IP Subnetwork (LIS).",
            "Peer Model hanya dapat berjalan di atas kabel koaksial dan tidak mendukung routing Layer 3."
          ],
          "answer": 1,
          "explain": "Pada Overlay Model (CLIP, LANE, NHRP, MPOA), jaringan IP ditumpangkan di atas jaringan ATM sebagai dua sistem terpisah dengan alamat dan protokol routing masing-masing sehingga memerlukan mekanisme resolusi alamat (misalnya ATM ARP Server per LIS) dan komunikasi antar-LIS harus lewat router IP. Sebaliknya, Peer Model (seperti MPLS) menyatukan bidang kontrol sehingga router dan switch berbagi informasi routing dalam satu kesatuan.",
          "optionExplain": [
            "Salah. Penjelasannya terbalik: justru Peer Model yang menyatukan bidang kontrol, sedangkan Overlay Model memisahkan bidang kontrol IP dan ATM.",
            "Benar. Overlay Model memisahkan bidang kontrol dan pengalamatan sehingga butuh resolusi alamat IP ke ATM, sedangkan Peer Model memakai satu bidang kontrol terpadu.",
            "Salah. Pada CLIP (Overlay Model), komunikasi antar-LIS justru wajib melewati IP router meskipun berada pada jaringan fisik ATM yang sama.",
            "Salah. Peer Model (MPLS) justru menggabungkan protokol routing Layer 3 dengan label switching cepat di berbagai media jaringan modern."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Pada arsitektur MPLS (Multi-Protocol Label Switching), bagaimana peran masing-masing komponen LER, LSR, LSP, dan FEC?",
          "options": [
            "LER berada di tepi domain MPLS untuk menambah (push) dan melepas (pop) label; LSR di inti melakukan penukaran (swap) label; LSP adalah jalur yang dilalui paket; FEC adalah kelas paket yang diperlakukan sama.",
            "LSR berada di tepi untuk melakukan push/pop label, sedangkan LER di inti melakukan routing IP biasa tanpa label.",
            "FEC adalah protokol untuk mengenkripsi payload MPLS, sedangkan LSP adalah jenis serangan pada label stack.",
            "MPLS beroperasi murni di Layer 7 (Application Layer) untuk menggantikan protokol HTTP dan DNS."
          ],
          "answer": 0,
          "explain": "MPLS bekerja di antara Layer 2 dan Layer 3 (sering disebut Layer 2.5). Label Edge Router (LER) di perbatasan mengklasifikasikan paket ke dalam Forwarding Equivalence Class (FEC) lalu memasang label (push) saat masuk dan melepas label (pop) saat keluar. Label Switch Router (LSR) di inti jaringan melakukan forwarding cepat dengan menukar label (swap) sepanjang jalur Label Switched Path (LSP).",
          "optionExplain": [
            "Benar. LER (tepi) melakukan push/pop berdasarkan FEC, LSR (inti) melakukan swap label, dan rute label tersebut disebut LSP.",
            "Salah. Peran LER dan LSR tertukar: LER (Edge) berada di tepi untuk push/pop, sedangkan LSR (Switch) berada di inti untuk swap label.",
            "Salah. FEC (Forwarding Equivalence Class) adalah pengelompokan paket dengan perlakuan forwarding yang sama, dan LSP adalah Label Switched Path (bukan serangan).",
            "Salah. MPLS beroperasi pada Layer 2.5 (antara Data Link dan Network Layer), bukan di Layer 7."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Manakah pernyataan yang paling akurat mengenai karakteristik protokol RSVP (Resource Reservation Protocol)?",
          "options": [
            "RSVP bersifat sender-initiated karena pengirim langsung memesan bandwidth ke semua router melalui pesan RESV, serta menggunakan hard state permanen.",
            "RSVP bersifat receiver-initiated (pengirim mengirim PATH, penerima mengirim RESV ke hulu) dan menggunakan soft state yang memerlukan refresh berkala.",
            "RSVP hanya dapat digunakan pada komunikasi unicast dan tidak mendukung penggabungan reservasi (reservation merging) pada multicast.",
            "RSVP merupakan protokol routing pengganti OSPF untuk menghitung tabel forwarding Layer 3."
          ],
          "answer": 1,
          "explain": "RSVP adalah protokol pensinyalan reservasi resource (bukan protokol routing). Sifat utamanya adalah receiver-initiated: pengirim mengirim pesan PATH ke hilir (mencatat rute dan Tspec), lalu penerima membalas pesan RESV ke hulu untuk memesan resource di setiap router. RSVP juga bersifat soft state: state reservasi harus di-refresh berkala agar otomatis kedaluwarsa bila rute berubah atau link putus.",
          "optionExplain": [
            "Salah. RSVP bersifat receiver-initiated (penerima yang mengirim RESV) dan soft state (bukan hard state permanen).",
            "Benar. Pengirim mengirim PATH, penerima memicu reservasi melalui RESV (receiver-initiated), dan state dijaga dengan refresh berkala (soft state).",
            "Salah. RSVP justru dirancang mendukung multicast beserta reservation merging untuk menggabungkan permintaan beberapa penerima pada cabang yang sama.",
            "Salah. RSVP adalah protokol pensinyalan reservasi QoS yang bergantung pada protokol routing seperti OSPF atau RIP untuk menentukan jalurnya."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Apa keunggulan utama RIPv2 dibandingkan RIPv1, dan keterbatasan apa yang MASIH dipertahankan oleh RIPv2?",
          "options": [
            "RIPv2 sudah berubah menjadi protokol Link-State berbasis Dijkstra dan tidak lagi memiliki batas hop.",
            "RIPv2 mendukung pengiriman subnet mask (CIDR/VLSM) serta autentikasi, tetapi masih berbasis Distance Vector dengan batas maksimum 15 hop (16 = unreachable).",
            "RIPv2 merupakan protokol EGP antar Autonomous System yang menggantikan BGP.",
            "RIPv2 menggunakan metrik bandwidth seperti OSPF dan hanya bisa berjalan melalui VPN."
          ],
          "answer": 1,
          "explain": "RIPv2 menyempurnakan RIPv1 dengan menyertakan informasi subnet mask di setiap routing update sehingga mendukung CIDR/VLSM (classless), menggunakan multicast (224.0.0.9), dan mendukung autentikasi. Namun, RIPv2 tetap merupakan protokol Distance Vector (Bellman-Ford) dengan metrik hop count maksimum 15 hop (16 dianggap tak terjangkau/unreachable).",
          "optionExplain": [
            "Salah. Protokol Link-State berbasis Dijkstra tanpa batas 15 hop adalah OSPF, bukan RIPv2.",
            "Benar. RIPv2 mendukung CIDR/VLSM dan autentikasi, namun tetap menggunakan Distance Vector dengan batas maksimum 15 hop.",
            "Salah. RIPv2 adalah IGP (di dalam satu Autonomous System), bukan EGP antar-AS seperti BGP.",
            "Salah. RIPv2 tetap menggunakan metrik hop count (bukan bandwidth) dan tidak terbatas hanya pada VPN."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Menurut kerangka kerja keamanan jaringan ITU-T X.800, bagaimana perbedaan serangan pasif (passive attack) dan serangan aktif (active attack)?",
          "options": [
            "Serangan pasif mengubah isi pesan seperti Man-in-the-Middle dan DoS, sedangkan serangan aktif hanya menyadap trafik tanpa mengubah data.",
            "Serangan pasif (seperti eavesdropping dan traffic analysis) tidak mengubah data sehingga sulit dideteksi dan fokus penanganannya pada pencegahan (enkripsi), sedangkan serangan aktif (spoofing, replay, MitM, DoS) memodifikasi atau mengganggu sistem.",
            "Serangan pasif hanya terjadi pada kabel serat optik, sedangkan serangan aktif hanya terjadi pada jaringan nirkabel.",
            "Serangan aktif tidak dapat mengganggu ketersediaan (availability) layanan jaringan."
          ],
          "answer": 1,
          "explain": "Dalam ITU-T X.800, passive attack (eavesdropping/release of message contents dan traffic analysis) hanya memantau atau menyadap komunikasi tanpa memodifikasi data sehingga sangat sulit dideteksi; solusinya difokuskan pada pencegahan lewat enkripsi. Active attack (masquerade/spoofing, replay, modification of messages, Man-in-the-Middle, DoS) mengubah aliran data atau melumpuhkan layanan sehingga fokus penanganannya pada deteksi dan pemulihan.",
          "optionExplain": [
            "Salah. Definisi pasif dan aktif tertukar: MitM dan DoS adalah serangan aktif, sedangkan penyadapan tanpa mengubah data adalah serangan pasif.",
            "Benar. Serangan pasif bersifat menyadap tanpa modifikasi (dicegah dengan enkripsi), sedangkan serangan aktif memodifikasi data atau mengganggu ketersediaan sistem.",
            "Salah. Kedua jenis serangan dapat terjadi di berbagai media jaringan (kabel maupun nirkabel), tidak dibatasi jenis media fisik.",
            "Salah. Serangan aktif seperti DoS (Denial of Service) justru secara langsung menargetkan ketersediaan (availability) layanan."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Mengapa sistem keamanan jaringan modern (seperti SSL/TLS) umumnya menggabungkan kriptografi asimetris dan kriptografi simetris secara bersamaan?",
          "options": [
            "Karena kriptografi simetris (seperti AES) jauh lebih lambat daripada kriptografi asimetris (seperti RSA) saat mengenkripsi file besar.",
            "Karena kriptografi asimetris (seperti RSA/Diffie-Hellman) memudahkan pertukaran kunci dan autentikasi tanpa berbagi rahasia awal, lalu kriptografi simetris (seperti AES) dipakai untuk enkripsi data massal (bulk data) yang jauh lebih cepat.",
            "Karena kriptografi simetris tidak dapat mendekripsi pesan yang telah dienkripsi.",
            "Karena AES menggunakan sepasang kunci public dan private yang berbeda, sedangkan RSA hanya memakai satu kunci rahasia."
          ],
          "answer": 1,
          "explain": "Kriptografi asimetris (RSA, Diffie-Hellman, ECC) menyelesaikan masalah distribusi kunci dan autentikasi menggunakan pasangan kunci public/private, tetapi komputasinya jauh lebih berat. Oleh karena itu, dalam protokol seperti SSL/TLS, asimetris digunakan saat handshake untuk autentikasi dan menyepakati kunci sesi (session key), kemudian kunci sesi tersebut dipakai oleh cipher simetris (seperti AES-128/256) untuk mengenkripsi data komunikasi secara cepat.",
          "optionExplain": [
            "Salah. Sebaliknya, kriptografi simetris (AES) jauh lebih cepat dibanding asimetris (RSA) untuk enkripsi data berukuran besar.",
            "Benar. Skema hibrida memanfaatkan keunggulan asimetris untuk key exchange/autentikasi dan kecepatan simetris untuk enkripsi bulk data.",
            "Salah. Cipher simetris dapat mengenkripsi dan mendekripsi dengan kunci yang sama; yang bersifat satu arah (tidak bisa didekripsi balik) adalah fungsi hash.",
            "Salah. Jenis kuncinya terbalik: AES adalah simetris (1 kunci rahasia bersama), sedangkan RSA adalah asimetris (sepasang kunci public dan private)."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Manakah pernyataan yang benar mengenai fungsi Hash, Digital Signature, CA (PKI), dan Kerberos?",
          "options": [
            "Fungsi Hash seperti SHA-256 digunakan untuk mengenkripsi data agar dapat didekripsi kembali oleh penerima.",
            "Digital Signature dibuat dengan mengenkripsi nilai hash pesan menggunakan private key pengirim sehingga menjamin integritas, autentikasi asal, dan non-repudiation; sementara Kerberos memakai KDC dan ticket untuk mengatasi masalah O(N^2) kunci simetris.",
            "Certification Authority (CA) bertugas membagikan kunci privat semua pengguna ke publik agar mudah diverifikasi.",
            "Kerberos tidak menggunakan pihak ketiga terpercaya dan sepenuhnya mengandalkan enkripsi tanpa kunci."
          ],
          "answer": 1,
          "explain": "Fungsi hash (MD5, SHA-2) bersifat satu arah untuk mengecek integritas. Digital Signature mengenkripsi hash pesan memakai private key pengirim (diverifikasi dengan public key pengirim) sehingga menjamin integritas, autentikasi, dan non-repudiation. CA (Certification Authority) menandatangani sertifikat yang mengikat identitas ke public key. Kerberos memakai KDC (Key Distribution Center) dan ticket untuk mendistribusikan kunci sesi simetris sehingga menghindari kebutuhan O(N^2) kunci berpasangan.",
          "optionExplain": [
            "Salah. Fungsi hash bersifat satu arah (one-way) untuk memeriksa integritas data, bukan enkripsi yang bisa didekripsi balik.",
            "Benar. Digital signature mengenkripsi hash dengan private key pengirim untuk autentikasi dan non-repudiation, dan Kerberos memakai KDC + ticket untuk efisiensi distribusi kunci simetris.",
            "Salah. CA menandatangani sertifikat untuk mengikat identitas dengan public key; private key wajib dijaga rahasia oleh pemiliknya dan tidak pernah dibagikan ke publik.",
            "Salah. Kerberos justru berpusat pada pihak ketiga terpercaya yaitu KDC (Key Distribution Center) yang menerbitkan ticket terenkripsi."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Sebuah perusahaan ingin membangun VPN site-to-site antar kantor cabang melalui Internet sehingga seluruh paket IP asli (termasuk header IP internal dan payload) terenkripsi penuh. Kombinasi protokol dan mode IPSec manakah yang harus dipilih?",
          "options": [
            "IPSec AH dengan Transport Mode",
            "IPSec AH dengan Tunnel Mode",
            "IPSec ESP dengan Transport Mode",
            "IPSec ESP dengan Tunnel Mode"
          ],
          "answer": 3,
          "explain": "Pada IPSec (Layer 3), AH (Authentication Header) hanya menyediakan autentikasi asal dan integritas TANPA enkripsi, sedangkan ESP (Encapsulating Security Payload) menyediakan enkripsi (kerahasiaan) beserta opsi autentikasi/integritas. Untuk membungkus seluruh paket IP asli (header IP internal + payload) di dalam header IP baru antar gateway VPN site-to-site, digunakan Tunnel Mode.",
          "optionExplain": [
            "Salah. AH tidak melakukan enkripsi (kerahasiaan) dan Transport Mode tidak membungkus header IP asli.",
            "Salah. Meskipun Tunnel Mode membungkus paket IP asli, protokol AH tetap tidak menyediakan enkripsi.",
            "Salah. ESP memang mengenkripsi payload, tetapi Transport Mode hanya melindungi payload antar host dan membiarkan header IP asli terbuka.",
            "Benar. ESP menyediakan enkripsi kerahasiaan dan Tunnel Mode membungkus seluruh paket IP asli di dalam header IP baru, yang merupakan standar VPN site-to-site."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "14",
          "points": 4,
          "q": "Manakah pernyataan yang tepat mengenai mekanisme kerja protokol routing OSPF (Open Shortest Path First)?",
          "options": [
            "OSPF menggunakan metrik hop count maksimum 15 dan menyebarkan seluruh tabel routing ke tetangga setiap 30 detik.",
            "OSPF adalah protokol Link-State berbasis Dijkstra dengan metrik cost berbasis bandwidth, bertukar LSA melalui tahap Hello -> DBD -> LSR/LSU/LSAck, serta mendukung hierarki Area dengan Area 0 sebagai backbone.",
            "OSPF hanya dapat digunakan sebagai protokol EGP untuk menghubungkan dua ISP yang berbeda Autonomous System.",
            "Pada OSPF, router dengan ID terkecil selalu menjadi Master saat sinkronisasi DBD dan tidak ada konsep Designated Router (DR)."
          ],
          "answer": 1,
          "explain": "OSPF (RFC 2328) adalah IGP Link-State berbasis algoritma Dijkstra dengan metrik cost yang berbanding terbalik dengan bandwidth (bebas batas 15 hop). Sinkronisasi LSDB melalui tiga tahap: Hello (penemuan tetangga/adjacency & pemilihan DR pada jaringan broadcast), DBD (Database Description, ringkasan header LSA dengan router ID tertinggi sebagai Master), serta LSR/LSU/LSAck. Untuk skalabilitas, OSPF membagi jaringan menjadi Area dengan Area 0 sebagai backbone.",
          "optionExplain": [
            "Salah. Hop count maks 15 dan pengiriman periodik tiap 30 detik adalah ciri RIP, bukan OSPF.",
            "Benar. OSPF memakai Link-State/Dijkstra, metrik cost berbasis bandwidth, urutan Hello -> DBD -> LSR/LSU/LSAck, dan hierarki Area dengan Area 0 sebagai backbone.",
            "Salah. OSPF adalah IGP (di dalam satu AS); protokol untuk routing antar-AS adalah BGP.",
            "Salah. Pada pertukaran DBD, router dengan Router ID tertinggi (bukan terkecil) yang menjadi Master, dan OSPF memakai Designated Router (DR) pada jaringan broadcast/NBMA."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "15",
          "points": 4,
          "q": "Bagaimana perbedaan perilaku antara algoritma Traffic Shaping Leaky Bucket dan Token Bucket ketika menerima lonjakan trafik (burst)?",
          "options": [
            "Leaky Bucket mengizinkan burst keluar secara instan, sedangkan Token Bucket memaksa keluaran selalu konstan tanpa burst.",
            "Leaky Bucket meratakan trafik menjadi laju keluaran konstan (kelebihan buffer dibuang), sedangkan Token Bucket mengisi token pada laju r hingga kapasitas b sehingga mengizinkan burst keluar selama token masih tersedia.",
            "Baik Leaky Bucket maupun Token Bucket hanya bekerja di Layer 1 (Physical Layer) untuk mengatur tegangan sinyal.",
            "Token Bucket membuang semua paket jika ukuran paket lebih kecil dari jumlah token yang tersedia."
          ],
          "answer": 1,
          "explain": "Leaky Bucket mengalirkan paket keluar dengan laju konstan (seperti air menetes dari ember berlubang), sehingga sepenuhnya meratakan burst dan membuang paket bila buffer penuh. Token Bucket menambahkan token secara berkala pada laju r hingga kapasitas maksimum bucket b; selama token tersedia di ember, sejumlah paket dapat langsung dikirim (mengizinkan burst terkendali).",
          "optionExplain": [
            "Salah. Perilakunya tertukar: Leaky Bucket yang memaksa laju keluaran konstan, sedangkan Token Bucket yang mengizinkan burst selama token tersedia.",
            "Benar. Leaky Bucket menghasilkan laju keluaran konstan untuk menghaluskan burst, sedangkan Token Bucket menabung token (laju r, kapasitas b) sehingga mengizinkan burst terbatas.",
            "Salah. Kedua algoritma adalah mekanisme traffic shaping/policing pada manajemen trafik paket (Layer 2/3), bukan pengatur tegangan Layer 1.",
            "Salah. Paket justru dikirim jika token mencukupi (jumlah token >= kebutuhan paket); paket ditahan atau di-drop jika token tidak cukup."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "15",
          "points": 4,
          "q": "Mengapa arsitektur QoS DiffServ (Differentiated Services) jauh lebih mudah diskalakan (scalable) di jaringan backbone Internet dibandingkan IntServ (Integrated Services)?",
          "options": [
            "Karena DiffServ menyimpan state reservasi untuk setiap aliran (per-flow) di seluruh router core menggunakan RSVP.",
            "Karena DiffServ mengelompokkan trafik per-class di edge router (Traffic Conditioner) lalu menandai field DSCP 6-bit agar router core cukup menerapkan PHB (EF, AF, DE) tanpa menyimpan state per-flow.",
            "Karena DiffServ menonaktifkan seluruh mekanisme antrian sehingga semua paket langsung dilayani secara FIFO.",
            "Karena IntServ tidak mendukung trafik video maupun suara, sedangkan DiffServ hanya untuk email."
          ],
          "answer": 1,
          "explain": "IntServ memberikan jaminan QoS per-flow melalui reservasi RSVP di setiap router sepanjang jalur, sehingga router backbone harus menyimpan jutaan state aliran dan sulit diskalakan. DiffServ memindahkan kompleksitas (Classifier, Meter, Marker, Shaper/Dropper) ke edge router dan memberi tanda DSCP 6-bit pada header IP. Router core cukup melayani paket berdasarkan kelas Per-Hop Behavior (EF, AF, DE) tanpa state per-flow.",
          "optionExplain": [
            "Salah. Menyimpan state per-flow via RSVP adalah karakteristik IntServ, bukan DiffServ.",
            "Benar. DiffServ bekerja per-class menggunakan penandaan DSCP di edge dan PHB (EF, AF, DE) di core, sehingga bebas dari beban state per-flow di backbone.",
            "Salah. DiffServ tetap menggunakan penjadwalan/antrian berbasis kelas PHB (seperti EF untuk prioritas delay rendah), bukan sekadar FIFO tunggal.",
            "Salah. IntServ justru dirancang untuk aplikasi real-time (suara/video), dan DiffServ mendukung beragam kelas layanan termasuk multimedia."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "15",
          "points": 4,
          "q": "Sebuah router dimodelkan sebagai sistem antrian M/M/1 dengan laju pelayanan (mu) = 100 paket/detik dan laju kedatangan (lambda) = 80 paket/detik. Berapakah rata-rata jumlah paket di dalam sistem (N)?",
          "options": [
            "0,8 paket",
            "3,2 paket",
            "4 paket",
            "5 paket"
          ],
          "answer": 2,
          "explain": "Pertama hitung utilisasi server: rho = lambda / mu = 80 / 100 = 0,8 (stabil karena rho < 1). Pada sistem antrian M/M/1, rata-rata jumlah paket di dalam sistem adalah N = rho / (1 - rho) = 0,8 / (1 - 0,8) = 0,8 / 0,2 = 4 paket.",
          "optionExplain": [
            "Salah. 0,8 adalah nilai utilisasi server (rho = 80 / 100), bukan jumlah rata-rata paket dalam sistem (N).",
            "Salah. 3,2 adalah rata-rata jumlah paket yang menunggu di antrian saja (N_q = rho^2 / (1 - rho) = 0,64 / 0,2 = 3,2), belum termasuk paket yang sedang dilayani.",
            "Benar. Dengan rho = 0,8, rata-rata paket di sistem adalah N = rho / (1 - rho) = 0,8 / 0,2 = 4 paket.",
            "Salah. Nilai 5 diperoleh dari 1 / (1 - rho) = 1 / 0,2, yang lupa mengalikan dengan rho di pembilang."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "15",
          "points": 4,
          "q": "Dalam manajemen jaringan berbasis SNMP dan kerangka kerja NMS FCAPS, manakah pernyataan yang seluruhnya benar?",
          "options": [
            "SNMP Manager mengirim Get/Set ke Agent pada UDP port 161, Agent mengirim Trap ke Manager pada UDP port 162, OID variabel skalar MIB berakhiran .0, dan FCAPS berarti Fault, Configuration, Accounting, Performance, Security.",
            "SNMP menggunakan TCP port 80 untuk polling dan TCP port 443 untuk Trap, sedangkan FCAPS berarti Forwarding, Control, Addressing, Protocol, Switching.",
            "OID variabel skalar pada MIB tidak boleh diakhiri .0 karena .0 hanya digunakan untuk elemen tabel IP.",
            "MIB adalah protokol enkripsi yang menggantikan IPSec pada SNMP Manager."
          ],
          "answer": 0,
          "explain": "SNMP menggunakan arsitektur Manager-Agent dengan UDP port 161 untuk operasi permintaan/polling (Get, GetNext, Set) dan UDP port 162 untuk notifikasi asinkron (Trap) dari Agent ke Manager. Objek yang dikelola tersusun dalam MIB (Management Information Base) berbasis SMI/ASN.1 dengan OID (variabel skalar berakhiran .0). Lima area fungsi NMS adalah FCAPS: Fault, Configuration, Accounting, Performance, dan Security.",
          "optionExplain": [
            "Benar. Port UDP 161/162, aturan akhiran .0 untuk variabel skalar OID MIB, serta kepanjangan FCAPS seluruhnya tepat.",
            "Salah. TCP 80/443 adalah port HTTP/HTTPS, bukan SNMP, dan kepanjangan FCAPS yang benar adalah Fault, Configuration, Accounting, Performance, Security.",
            "Salah. Aturannya terbalik: variabel skalar (seperti ipInReceives) wajib berakhiran .0, sedangkan elemen tabel diakhiri indeks tabel (misalnya alamat IP) tanpa .0.",
            "Salah. MIB (Management Information Base) adalah basis data hierarkis objek terkelola pada perangkat jaringan, bukan protokol enkripsi."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "LG",
          "points": 4,
          "q": "Pada teknik kompresi data lossless (Leon-Garcia Ch. 12), bagaimana perbedaan prinsip kerja Huffman Coding, Run-Length Encoding (RLE), dan Lempel-Ziv (LZW)?",
          "options": [
            "Huffman, RLE, dan LZW semuanya merupakan kompresi lossy yang membuang sebagian informasi agar ukuran file kecil.",
            "Huffman memberi codeword prefiks pendek pada simbol berprobabilitas tinggi, RLE meringkas deretan simbol identik yang berulang berurutan, dan Lempel-Ziv membangun kamus pola berulang secara adaptif tanpa perlu mengetahui statistik sumber sebelumnya.",
            "RLE membutuhkan tabel probabilitas seluruh simbol sebelum kompresi dimulai, sedangkan Huffman tidak mengenal probabilitas simbol.",
            "Lempel-Ziv hanya dapat mengompresi gambar berwarna dan tidak dapat dipakai pada data teks."
          ],
          "answer": 1,
          "explain": "Ketiga metode tersebut adalah kompresi lossless (data kembali 100% identik). Huffman Coding menghasilkan kode prefiks variabel optimal berdasar frekuensi/probabilitas simbol (sering muncul = kode pendek). RLE mengganti deretan panjang simbol identik (run) dengan hitungan panjangnya. Lempel-Ziv (LZ/LZW) bersifat adaptif karena membangun kamus string/pola berulang secara dinamis sambil membaca aliran data.",
          "optionExplain": [
            "Salah. Huffman, RLE, dan Lempel-Ziv adalah metode kompresi lossless (data asli pulih 100%), bukan lossy.",
            "Benar. Masing-masing mekanisme Huffman (kode prefiks berbasis probabilitas), RLE (deretan simbol berulang), dan Lempel-Ziv (kamus adaptif dinamis) dijelaskan secara tepat.",
            "Salah. Penjelasannya tertukar: justru Huffman yang memerlukan distribusi probabilitas simbol, sedangkan RLE cukup menghitung panjang deretan simbol berurutan.",
            "Salah. Lempel-Ziv bersifat umum dan sangat efektif untuk kompresi data teks, file biner, maupun gambar (seperti format GIF/PNG)."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "LG",
          "points": 4,
          "q": "Pada kompresi citra JPEG dan video MPEG (Leon-Garcia Ch. 12), manakah pernyataan yang paling tepat mengenai proses DCT/kuantisasi dan tipe frame I, P, B?",
          "options": [
            "JPEG menerapkan DCT pada blok 8x8 piksel lalu melakukan kuantisasi yang bersifat lossy; pada MPEG, I-frame dikompresi mandiri (intraframe), P-frame merujuk frame sebelumnya, dan B-frame merujuk frame sebelum dan sesudahnya (bidirectional).",
            "Tahap kuantisasi pada JPEG bersifat lossless sehingga citra asli selalu dapat direkonstruksi 100% persis.",
            "Pada MPEG, P-frame tidak pernah menggunakan motion vector karena dikompresi mandiri tanpa referensi frame lain.",
            "MPEG-2 Transport Stream menggunakan paket berukuran variabel agar cocok untuk jaringan yang rawan packet loss."
          ],
          "answer": 0,
          "explain": "JPEG membagi citra menjadi blok 8x8 piksel, mengubahnya ke domain frekuensi lewat DCT (Discrete Cosine Transform), lalu mengkuantisasi (langkah utama yang lossy dengan pembagian lebih kasar pada frekuensi tinggi yang kurang peka bagi mata), diikuti zig-zag scan, RLE, dan Huffman. Pada MPEG, I-frame adalah frame mandiri (intraframe), P-frame (predictive) memprediksi dari frame I/P sebelumnya memakai motion vector, dan B-frame (bidirectional) merujuk frame sebelum dan sesudahnya untuk rasio kompresi tertinggi.",
          "optionExplain": [
            "Benar. JPEG memakai blok 8x8 -> DCT -> kuantisasi lossy, dan MPEG membedakan I-frame (mandiri), P-frame (prediktif ke belakang), dan B-frame (bidireksional).",
            "Salah. Tahap kuantisasi pada JPEG justru merupakan sumber utama kehilangan informasi (lossy) karena membulatkan/membuang detail frekuensi tinggi.",
            "Salah. Frame yang dikompresi mandiri tanpa motion vector adalah I-frame; P-frame justru memanfaatkan prediksi gerak (motion vector) dari frame sebelumnya.",
            "Salah. MPEG-2 Transport Stream menggunakan paket berukuran TETAP 188 byte untuk ketahanan di jaringan rawan error; yang berukuran variabel adalah Program Stream (untuk media simpan seperti DVD)."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "LG",
          "points": 4,
          "q": "Dalam arsitektur multimedia Internet (Leon-Garcia Ch. 10), bagaimana pembagian peran antara protokol RTP, RTCP, dan SIP pada panggilan VoIP?",
          "options": [
            "SIP mengangkut paket suara real-time secara langsung, sedangkan RTP digunakan untuk mendaftarkan nomor telepon pengguna.",
            "RTP berjalan di atas UDP untuk mengangkut aliran media real-time (dengan sequence number dan timestamp), RTCP mengirim laporan statistik QoS (packet loss, jitter, RTT) dan sinkronisasi antar-stream, sedangkan SIP adalah protokol pensinyalan untuk membangun, memodifikasi, dan mengakhiri sesi.",
            "RTP dan RTCP wajib berjalan di atas TCP agar setiap paket suara yang hilang selalu ditransmisikan ulang meski terlambat beberapa detik.",
            "RTCP berfungsi mengenkripsi tabel routing OSPF pada router ISP."
          ],
          "answer": 1,
          "explain": "Pada komunikasi multimedia/VoIP: RTP (Real-Time Transport Protocol) berjalan di atas UDP dan menambahkan payload type, sequence number, serta timestamp agar penerima dapat mengurutkan paket dan meredam jitter. RTCP (RTP Control Protocol) mendampingi RTP untuk melaporkan statistik kualitas (packet loss, jitter, RTT) serta sinkronisasi audio-video (lip-sync). SIP (Session Initiation Protocol) adalah protokol pensinyalan untuk memulai, mengubah, dan menutup sesi panggilan.",
          "optionExplain": [
            "Salah. Peran SIP dan RTP tertukar: SIP hanya menangani pensinyalan sesi, bukan mengangkut aliran paket suara real-time.",
            "Benar. RTP (atas UDP) membawa aliran media dengan sequence number/timestamp, RTCP membawa umpan balik QoS/sinkronisasi, dan SIP menangani pensinyalan sesi.",
            "Salah. Media real-time seperti VoIP umumnya berjalan di atas UDP karena retransmisi TCP menimbulkan delay dan jitter berlebihan yang merusak percakapan langsung.",
            "Salah. RTCP adalah protokol kontrol pendamping RTP untuk kualitas media, sama sekali tidak berhubungan dengan enkripsi tabel routing OSPF."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "13",
          "points": 4,
          "q": "Pada arsitektur MPLS, operasi penambahan label baru (push) dan pelepasan label (pop) dilakukan oleh Label Switch Router (LSR) di inti jaringan, sedangkan Label Edge Router (LER) di tepi hanya melakukan penukaran label (swap).",
          "answer": false,
          "explain": "Pernyataan tersebut salah karena peran LER dan LSR terbalik. Label Edge Router (LER) berada di tepi domain MPLS untuk melakukan push (memasang label saat paket IP masuk) dan pop (melepas label saat keluar). Label Switch Router (LSR) berada di inti jaringan dan melakukan operasi swap (menukar label lama dengan label baru per hop).",
          "optionExplain": {
            "true": "Salah. Peran LER dan LSR tertukar: LSR di inti hanya melakukan swap label, bukan push dan pop.",
            "false": "Benar. LER (Edge) yang bertugas melakukan push/pop label di tepi domain MPLS, sementara LSR (Switch) di inti bertugas melakukan swap label."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "14",
          "points": 4,
          "q": "Protokol IPSec AH (Authentication Header) menyediakan enkripsi payload untuk menjamin kerahasiaan (confidentiality) data sekaligus autentikasi asal paket.",
          "answer": false,
          "explain": "Pernyataan tersebut salah. IPSec AH (Authentication Header) hanya menjamin integritas data dan autentikasi asal paket (melindungi payload dan field immutable pada header IP), tetapi TIDAK menyediakan enkripsi (kerahasiaan). Protokol IPSec yang menyediakan enkripsi adalah ESP (Encapsulating Security Payload).",
          "optionExplain": {
            "true": "Salah. AH tidak melakukan enkripsi sama sekali sehingga tidak menjamin kerahasiaan (confidentiality).",
            "false": "Benar. IPSec AH hanya memberikan autentikasi dan integritas tanpa enkripsi; untuk enkripsi digunakan IPSec ESP."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "15",
          "points": 4,
          "q": "Pada model antrian M/M/1, sistem berada dalam kondisi stabil hanya apabila laju kedatangan paket lebih kecil dari laju pelayanan sehingga nilai utilisasi rho = lambda / mu < 1.",
          "answer": true,
          "explain": "Pernyataan tersebut benar. Jika laju kedatangan lambda >= laju pelayanan mu (rho >= 1), paket datang sama cepat atau lebih cepat daripada kemampuan router melayani, sehingga panjang antrian dan waktu tunggu akan tumbuh menuju tak hingga (tidak stabil).",
          "optionExplain": {
            "true": "Benar. Syarat kestabilan antrian M/M/1 adalah rho = lambda / mu < 1 agar antrian tidak menumpuk tak terbatas.",
            "false": "Salah. Tanpa syarat rho < 1, rumus N = rho / (1 - rho) menjadi tak terdefinisi atau negatif karena antrian tidak pernah stabil."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "15",
          "points": 4,
          "q": "Pada protokol SNMP, pesan Trap dikirim secara asinkron dari SNMP Agent ke SNMP Manager melalui UDP port 162 untuk melaporkan kejadian penting seperti gangguan link tanpa harus menunggu permintaan polling.",
          "answer": true,
          "explain": "Pernyataan tersebut benar. Berbeda dari operasi Get/Set yang diprakarsai oleh Manager ke Agent pada UDP port 161, SNMP Trap dikirim langsung oleh Agent ke Manager pada UDP port 162 segera saat terjadi peristiwa penting (misalnya interface down atau restart perangkat).",
          "optionExplain": {
            "true": "Benar. SNMP Trap bersifat asinkron dari Agent menuju Manager melalui UDP port 162 agar gangguan segera diketahui.",
            "false": "Salah. UDP port 162 memang didedikasikan khusus untuk pengiriman notifikasi Trap secara asinkron dari Agent ke Manager."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "LG",
          "points": 4,
          "q": "Dalam kompresi video MPEG, B-frame (Bidirectional frame) adalah frame mandiri yang dikompresi tanpa merujuk ke frame lain sehingga ukuran datanya selalu paling besar di dalam satu GOP.",
          "answer": false,
          "explain": "Pernyataan tersebut salah. Frame mandiri yang dikompresi tanpa referensi frame lain (seperti citra JPEG) dan berukuran paling besar adalah I-frame (Intraframe). B-frame (Bidirectional frame) justru merujuk pada frame sebelum dan sesudahnya sehingga mencapai kompresi tertinggi dan ukuran terkecil.",
          "optionExplain": {
            "true": "Salah. Karakteristik frame mandiri berukuran terbesar adalah milik I-frame, bukan B-frame.",
            "false": "Benar. B-frame menggunakan prediksi bidireksional dari frame sebelum dan sesudahnya sehingga ukurannya paling kecil; yang mandiri adalah I-frame."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "14",
          "points": 4,
          "q": "Pada pembangkitan kunci algoritma RSA, dipilih dua bilangan prima p = 5 dan q = 11. Berapakah nilai fungsi totient Euler phi(n)? (Tuliskan angkanya saja)",
          "accepted": [
            "40"
          ],
          "displayAnswer": "40",
          "explain": "Pada algoritma RSA, modulus n = p * q = 5 * 11 = 55, sedangkan fungsi totient Euler dihitung dengan rumus phi(n) = (p - 1)(q - 1) = (5 - 1)(11 - 1) = 4 * 10 = 40. Nilai phi(n) ini dipakai untuk memilih kunci publik e dan kunci privat d sehingga d * e = 1 (mod 40).",
          "wrongTraps": [
            "Menjawab 55: ini adalah nilai modulus n = p * q, bukan nilai fungsi totient Euler phi(n) = (p - 1)(q - 1).",
            "Menjawab 54: menghitung n - 1 seperti untuk satu bilangan prima tunggal, padahal n = 55 adalah hasil kali dua prima sehingga rumusnya (p - 1)(q - 1)."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "15",
          "points": 4,
          "q": "Sebuah sistem antrian M/M/1 memiliki laju kedatangan lambda = 50 paket/detik dan laju pelayanan mu = 100 paket/detik. Berapakah rata-rata waktu total paket berada di dalam sistem (T) dalam satuan milidetik (ms)? (Tuliskan angkanya saja)",
          "accepted": [
            "20",
            "20 ms",
            "20ms",
            "20 milidetik"
          ],
          "displayAnswer": "20 ms",
          "explain": "Pada antrian M/M/1, rata-rata waktu total di dalam sistem adalah T = 1 / (mu - lambda) = 1 / (100 - 50) = 1 / 50 = 0,02 detik. Dikonversi ke milidetik: 0,02 * 1000 = 20 ms. Hasil ini konsisten dengan Little's Law: rho = 0,5 -> N = 0,5 / 0,5 = 1 paket -> T = N / lambda = 1 / 50 = 0,02 detik = 20 ms.",
          "wrongTraps": [
            "Menjawab 0,02: lupa mengonversi hasil dari satuan detik (0,02 s) ke milidetik (20 ms) sesuai permintaan soal.",
            "Menjawab 10: menghitung 1 / mu = 1 / 100 = 10 ms yang hanya merupakan waktu layanan (service time), belum memasukkan waktu tunggu di antrian (W_q = 10 ms)."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "13",
          "points": 4,
          "q": "Berapakah ukuran total satu sel pada jaringan ATM dalam satuan byte (gabungan header dan payload)? (Tuliskan angkanya saja)",
          "accepted": [
            "53",
            "53 byte",
            "53byte",
            "53 b",
            "53b"
          ],
          "displayAnswer": "53 byte",
          "explain": "Setiap sel ATM memiliki ukuran tetap sebesar 53 byte, yang terdiri dari 5 byte header (berisi VPI/VCI, PT, CLP, HEC) dan 48 byte payload data. Ukuran kecil dan tetap ini dipilih sebagai kompromi antara efisiensi bandwidth data dan delay paketisasi suara yang rendah.",
          "wrongTraps": [
            "Menjawab 48: hanya menyebutkan ukuran payload sel ATM tanpa menambahkan 5 byte header.",
            "Menjawab 64: tertukar dengan ukuran frame minimum Ethernet (64 byte), bukan ukuran sel ATM (53 byte)."
          ]
        }
      ]
    },
    {
      "id": "kdjk-uas-p3",
      "title": "Paket 3: Prediksi Final UAS KDJK (40 Soal · 120 Menit)",
      "subtitle": "24 PG + 8 Benar/Salah + 8 Isian Singkat • 120 Menit • Topik Wajib P9–P15",
      "durationSec": 7200,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Manakah perbedaan yang PALING TEPAT antara jaringan Packet Switching tipe **Datagram** dan **Virtual Circuit (VC)**?",
          "options": [
            "Datagram wajib melakukan fase setup jalur sebelum kirim data, sedangkan VC tidak",
            "Datagram bersifat connectionless dengan alamat tujuan lengkap di tiap paket (bisa datang tidak urut), sedangkan VC bersifat connection-oriented memakai label VCI lokal dan paket datang berurutan",
            "VC selalu menggunakan jalur yang berbeda untuk setiap paket",
            "Datagram memiliki ukuran header lebih kecil dibanding VC"
          ],
          "answer": 1,
          "explain": "Datagram (seperti IP) bersifat connectionless: tiap paket membawa alamat tujuan penuh dan dirutekan independen sehingga bisa lewat jalur berbeda dan tiba tak berurutan. VC (seperti ATM/MPLS) memiliki fase setup-transfer-teardown dengan label VCI yang diganti di tiap hop dan urutan paket terjaga.",
          "optionExplain": [
            "Salah. Terbalik: fase setup jalur adalah ciri Virtual Circuit, bukan Datagram.",
            "Benar. Datagram = connectionless + alamat penuh; VC = connection-oriented + label VCI + berurutan.",
            "Salah. Semua paket dalam satu koneksi VC mengikuti jalur tetap yang sudah dibentuk saat setup.",
            "Salah. Header VC justru lebih kecil karena hanya membawa VCI lokal, bukan alamat IP asal & tujuan lengkap."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Pada mekanisme routing **Distance Vector (Bellman-Ford)**, masalah klasik *count-to-infinity* terjadi ketika sebuah link putus dan router saling bertukar informasi rute usang. Dua teknik standar untuk mengatasinya adalah ...",
          "options": [
            "Longest Prefix Match dan CIDR",
            "Split Horizon dan Poison Reverse",
            "Slow Start dan Fast Retransmit",
            "Leaky Bucket dan Token Bucket"
          ],
          "answer": 1,
          "explain": "Split Horizon melarang router mengiklankan rute kembali ke arah antarmuka tempat rute itu dipelajari, sedangkan Poison Reverse mengiklankannya balik dengan jarak tak hingga (16 pada RIP) agar loop langsung diputus.",
          "optionExplain": [
            "Salah. Longest Prefix Match dan CIDR adalah mekanisme pencocokan tabel routing IPv4 classless.",
            "Benar. Split Horizon dan Poison Reverse adalah teknik baku mencegah routing loop/count-to-infinity pada Distance Vector.",
            "Salah. Slow Start dan Fast Retransmit adalah mekanisme TCP Congestion Control.",
            "Salah. Leaky Bucket dan Token Bucket adalah mekanisme traffic shaping QoS."
          ]
        },
        {
          "id": 3,
          "type": "isian",
          "bab": "09",
          "points": 3,
          "q": "Sebuah paket berukuran `L = 1000 byte` (`8000 bit`) dikirim melewati `K = 3` hop (3 link berturut-turut) yang masing-masing memiliki laju transmisi `R = 1 Mbps` (abaikan propagation & queueing delay). Menggunakan store-and-forward, berapakah total waktu transmisi untuk mengirim 1 paket tersebut dalam satuan **milidetik (ms)**? (Tulis angkanya saja)",
          "accepted": [
            "24",
            "24 ms",
            "24ms"
          ],
          "displayAnswer": "24",
          "explain": "Waktu transmisi per hop adalah L / R = 8000 bit / 1.000.000 bps = 0.008 detik = 8 ms. Karena store-and-forward melewati K = 3 hop berurutan untuk P = 1 paket: T = K * (L/R) = 3 * 8 ms = 24 ms.",
          "wrongTraps": [
            "Lupa mengonversi 1000 byte ke bit (`1000 * 8 = 8000 bit`), sehingga menjawab `3 ms`.",
            "Hanya menghitung 1 hop (`8 ms`), lupa mengalikan dengan `K = 3` hop."
          ]
        },
        {
          "id": 4,
          "type": "bs",
          "bab": "09",
          "points": 2,
          "q": "Pada protokol jaringan **ATM (Asynchronous Transfer Mode)**, setiap sel (cell) memiliki ukuran tetap sebesar **53 byte** yang terdiri dari 5 byte header dan 48 byte payload.",
          "answer": true,
          "explain": "Benar. ATM menggunakan sel berukuran tetap 53 byte (5 byte header berisi VPI/VCI + 48 byte payload) agar switching di hardware sangat cepat dan delay jitter rendah.",
          "optionExplain": {
            "true": "Tepat. Ukuran baku sel ATM adalah 53 byte (5 byte header + 48 byte payload).",
            "false": "Keliru. 53 byte (5+48) memang spesifikasi standar ATM."
          }
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "09",
          "points": 3,
          "q": "Diketahui graf jaringan berbobot: `A-B(4)`, `A-C(2)`, `C-B(1)`, `C-D(5)`, `B-D(3)`. Menggunakan algoritma Link-State (**Dijkstra**) dari router `A`, jarak terpendek menuju router `D` dan next-hop-nya adalah ...",
          "options": [
            "Jarak 7 lewat C",
            "Jarak 7 lewat B",
            "Jarak 6 lewat C (jalur A-C-B-D)",
            "Jarak 5 lewat C (jalur A-C-D)"
          ],
          "answer": 2,
          "explain": "Dari A: d[B]=4, d[C]=2. Kunci C(2): d[B]=min(4, 2+1)=3 (lewat C), d[D]=2+5=7. Kunci B(3): d[D]=min(7, 3+3)=6 (jalur A->C->B->D). Next-hop dari A adalah C dengan jarak total 6.",
          "optionExplain": [
            "Salah. Jalur A-C-D = 7 masih kalah pendek dari A-C-B-D = 6.",
            "Salah. Jalur A-B-D = 4+3 = 7 masih kalah pendek dari A-C-B-D = 6.",
            "Benar. A->C(2)->B(1)->D(3) = 6 dengan next-hop pertama C.",
            "Salah. Bobot A-C-D adalah 2+5 = 7, bukan 5."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Manakah alamat IP berikut yang termasuk rentang **IP Private (RFC 1918)** yang tidak dapat dirutekan secara langsung di jaringan Internet publik?",
          "options": [
            "172.32.10.5",
            "172.20.14.8",
            "192.169.1.1",
            "11.0.0.1"
          ],
          "answer": 1,
          "explain": "Rentang IP Private RFC 1918 adalah 10.0.0.0/8 (10.x.x.x), 172.16.0.0/12 (172.16.x.x sampai 172.31.x.x), dan 192.168.0.0/16. Jadi 172.20.14.8 adalah IP Private.",
          "optionExplain": [
            "Salah. 172.32.x.x berada di luar batas 172.16–172.31 (sudah IP Public).",
            "Benar. 172.20.14.8 berada di dalam blok 172.16.0.0/12 (172.16–172.31).",
            "Salah. Yang private adalah 192.168.x.x, bukan 192.169.x.x.",
            "Salah. Yang private kelas A adalah 10.x.x.x, bukan 11.x.x.x."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "11",
          "points": 3,
          "q": "Diberikan alamat host `192.168.10.75/26`. Network ID, Broadcast Address, dan jumlah host maksimal yang dapat dipakai pada subnet tersebut berturut-turut adalah ...",
          "options": [
            "192.168.10.0, 192.168.10.127, 126 host",
            "192.168.10.64, 192.168.10.127, 62 host",
            "192.168.10.64, 192.168.10.95, 30 host",
            "192.168.10.64, 192.168.10.127, 64 host"
          ],
          "answer": 1,
          "explain": "Prefix /26 menyisakan 32 - 26 = 6 bit host -> ukuran blok = 2^6 = 64 (kelipatan 0, 64, 128, 192). Angka 75 berada pada blok 64–127. Maka Network ID = .64, Broadcast = .127, dan host usable = 64 - 2 = 62 host (.65–.126).",
          "optionExplain": [
            "Salah. Blok 0–127 (126 host) adalah untuk prefix /25, bukan /26.",
            "Benar. /26 punya block size 64 -> Net ID .64, Broadcast .127, usable 62 host.",
            "Salah. Blok 64–95 (30 host) adalah untuk prefix /27, bukan /26.",
            "Salah. 64 adalah total alamat IP; jumlah host yang dapat dipakai harus dikurangi 2 (Net ID & Broadcast) menjadi 62."
          ]
        },
        {
          "id": 8,
          "type": "isian",
          "bab": "11",
          "points": 3,
          "q": "Sebuah subnet membutuhkan minimal **50 alamat IP host** yang dapat dipakai. Berapakah panjang prefix CIDR paling hemat (`/n`) yang harus dipilih? (Tulis format `/angka`, contoh `/24`)",
          "accepted": [
            "/26",
            "26"
          ],
          "displayAnswer": "/26",
          "explain": "Cari 2^h - 2 >= 50: untuk h = 5 hanya 30 host (kurang), untuk h = 6 didapat 2^6 - 2 = 62 host (cukup). Maka panjang prefix = 32 - 6 = /26.",
          "wrongTraps": [
            "Menjawab `/27`: hanya menyediakan 30 host (tidak cukup untuk 50 host).",
            "Menjawab `/25`: menyediakan 126 host (boros, masih bisa pakai `/26`)."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "11",
          "points": 3,
          "q": "Sebuah datagram IPv4 berukuran total `4000 byte` (header 20 byte + payload 3980 byte) melewati link dengan `MTU = 1500 byte`. Berapakah jumlah fragmen yang terbentuk, serta nilai `Fragment Offset` dan flag `MF` pada fragmen terakhir?",
          "options": [
            "3 fragmen; Offset = 370, MF = 0",
            "3 fragmen; Offset = 2960, MF = 0",
            "3 fragmen; Offset = 370, MF = 1",
            "4 fragmen; Offset = 370, MF = 0"
          ],
          "answer": 0,
          "explain": "Maks payload per fragmen = kelipatan 8 terbesar <= (1500 - 20) = 1480 byte. F1: 1480 byte (Offset 0, MF=1). F2: 1480 byte (Offset 1480/8 = 185, MF=1). F3: sisa 3980 - 2960 = 1020 byte (Offset 2960/8 = 370, MF=0 karena fragmen terakhir).",
          "optionExplain": [
            "Benar. 3 fragmen (1480 + 1480 + 1020 = 3980 byte); fragmen terakhir punya Offset = 2960/8 = 370 dan MF = 0.",
            "Salah. Field Fragment Offset disimpan dalam satuan kelipatan 8 byte (2960 / 8 = 370, bukan 2960).",
            "Salah. Fragmen terakhir selalu memiliki flag MF (More Fragments) = 0.",
            "Salah. 3980 / 1480 = 2 sisa 1020, sehingga hanya butuh 3 fragmen (bukan 4)."
          ]
        },
        {
          "id": 10,
          "type": "isian",
          "bab": "11",
          "points": 3,
          "q": "Tuliskan bentuk paling singkat (kompresi baku) dari alamat IPv6 berikut: `2001:0db8:0000:0000:0000:ff00:0042:8329`",
          "accepted": [
            "2001:db8::ff00:42:8329"
          ],
          "displayAnswer": "2001:db8::ff00:42:8329",
          "explain": "Langkah 1: hapus seluruh angka nol di depan tiap blok (`0db8 -> db8`, `0042 -> 42`). Langkah 2: ganti deretan blok nol terpanjang (`0000:0000:0000`) dengan `::` (hanya boleh sekali). Hasil: `2001:db8::ff00:42:8329`.",
          "wrongTraps": [
            "Lupa menghapus nol di depan `0db8` atau `0042`.",
            "Menghapus nol di belakang `ff00` menjadi `ff` (nol di belakang TIDAK boleh dihapus!)."
          ]
        },
        {
          "id": 11,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Pada protokol IPv6, router di tengah jalur jaringan diperbolehkan melakukan fragmentasi paket apabila ukuran paket melebihi MTU link berikutnya, sama seperti pada IPv4.",
          "answer": false,
          "explain": "Salah. Salah satu penyederhanaan utama IPv6 adalah router TIDAK melakukan fragmentasi dan header IPv6 tidak memiliki field checksum. Jika paket terlalu besar, router membuangnya dan mengirim ICMPv6 Packet Too Big ke pengirim (Path MTU Discovery).",
          "optionExplain": {
            "true": "Keliru. Pada IPv6, fragmentasi hanya boleh dilakukan oleh host pengirim (source), bukan router perantara.",
            "false": "Tepat. Router IPv6 tidak melakukan fragmentasi agar pemrosesan header tetap 40 byte dan cepat."
          }
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Manakah fungsi protokol **ARP** dan **ICMP** yang tepat pada lapisan Network TCP/IP?",
          "options": [
            "ARP memetakan nama domain ke alamat IP; ICMP mengenkripsi paket IP",
            "ARP memetakan alamat IPv4 ke alamat MAC (Layer 2) di jaringan lokal; ICMP mengirim pesan kesalahan & diagnostik seperti ping/traceroute",
            "ARP mengalokasikan alamat IP dinamis; ICMP menentukan rute OSPF",
            "ARP bekerja di Layer 4; ICMP bekerja di Layer 7"
          ],
          "answer": 1,
          "explain": "ARP (Address Resolution Protocol) mencari alamat MAC tujuan dari alamat IPv4 yang diketahui (request broadcast, reply unicast). ICMP dipakai untuk melaporkan error (Destination Unreachable, Time Exceeded) dan utilitas ping/traceroute.",
          "optionExplain": [
            "Salah. Memetakan domain ke IP adalah tugas DNS, dan enkripsi IP adalah tugas IPsec.",
            "Benar. ARP = IP ke MAC; ICMP = pesan error & diagnostik jaringan.",
            "Salah. Alokasi IP dinamis adalah tugas DHCP.",
            "Salah. Keduanya bekerja di sekitar Layer 2–3 (Network), bukan Layer 4/7."
          ]
        },
        {
          "id": 13,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Pada alamat IPv6, fitur broadcast seperti pada IPv4 telah dihapus dan digantikan sepenuhnya oleh alamat multicast (`ff00::/8`).",
          "answer": true,
          "explain": "Benar. IPv6 tidak mengenal alamat broadcast; fungsi komunikasi satu-ke-banyak ditangani secara lebih efisien oleh multicast (misalnya all-nodes multicast `ff02::1`).",
          "optionExplain": {
            "true": "Tepat. IPv6 hanya mengenal unicast, multicast, dan anycast (tanpa broadcast).",
            "false": "Keliru. IPv6 memang menghapus broadcast untuk mengurangi beban paket sampah di LAN."
          }
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Pada header IPv4, apabila nilai field `TTL (Time to Live)` berkurang hingga menjadi `0` di sebuah router perantara, tindakan yang dilakukan router adalah ...",
          "options": [
            "Meneruskan paket ke default gateway dengan TTL direset menjadi 64",
            "Membuang (drop) paket dan mengirimkan pesan ICMP Time Exceeded kembali ke pengirim",
            "Memecah paket menjadi dua fragmen lebih kecil",
            "Mengubah protokol menjadi UDP agar lebih cepat"
          ],
          "answer": 1,
          "explain": "TTL mencegah paket berputar selamanya pada routing loop. Setiap router mengurangi TTL sebesar 1; saat mencapai 0, router membuang paket dan mengirim ICMP Time Exceeded ke pengirim (mekanisme inilah yang dimanfaatkan perintah `traceroute`).",
          "optionExplain": [
            "Salah. Jika TTL direset, paket akan berputar tanpa henti saat terjadi routing loop.",
            "Benar. Paket di-drop dan router mengirim ICMP Time Exceeded ke source.",
            "Salah. Fragmentasi dipicu oleh MTU, bukan TTL.",
            "Salah. Router Layer 3 tidak mengubah protokol transport."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Ukuran header minimum standar dari **IPv4**, **IPv6**, **TCP**, dan **UDP** berturut-turut adalah ...",
          "options": [
            "20 byte, 40 byte, 20 byte, 8 byte",
            "20 byte, 20 byte, 8 byte, 20 byte",
            "40 byte, 20 byte, 20 byte, 8 byte",
            "20 byte, 40 byte, 8 byte, 20 byte"
          ],
          "answer": 0,
          "explain": "Header standar: IPv4 min 20 byte (maks 60 byte), IPv6 tetap 40 byte, TCP min 20 byte (maks 60 byte), dan UDP tetap 8 byte.",
          "optionExplain": [
            "Benar. IPv4 = 20B, IPv6 = 40B, TCP = 20B, UDP = 8B.",
            "Salah. IPv6 40 byte, dan TCP/UDP terbalik.",
            "Salah. IPv4 dan IPv6 terbalik.",
            "Salah. TCP (20B) dan UDP (8B) terbalik."
          ]
        },
        {
          "id": 16,
          "type": "isian",
          "bab": "11",
          "points": 3,
          "q": "Pada koneksi TCP yang sudah terbentuk, Client mengirim segmen dengan `Seq = 1200` yang membawa payload data sebesar `450 byte`. Jika segmen diterima utuh tanpa error, berapakah nomor `Ack` yang dikirim balik oleh Server? (Tulis angkanya saja)",
          "accepted": [
            "1650"
          ],
          "displayAnswer": "1650",
          "explain": "Nomor ACK pada TCP menyatakan nomor urutan byte berikutnya yang diharapkan penerima: Ack = Seq + panjang payload = 1200 + 450 = 1650.",
          "wrongTraps": [
            "Menjawab `1201`: penambahan `+1` hanya terjadi pada segmen SYN/FIN yang tidak membawa payload data.",
            "Menjawab `1649`: itu byte terakhir yang diterima, sedangkan ACK meminta byte berikutnya (`1650`)."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "11",
          "points": 3,
          "q": "Sebuah koneksi TCP Reno sedang memiliki `cwnd = 24 MSS`. Jika tiba-tiba terjadi **Timeout** (kasus A) dibandingkan dengan **3 Duplicate ACK** (kasus B), maka nilai `(ssthresh, cwnd)` yang baru berturut-turut adalah ...",
          "options": [
            "Timeout: (12, 1) dan 3 Dup ACK: (12, 12)",
            "Timeout: (12, 12) dan 3 Dup ACK: (12, 1)",
            "Timeout: (24, 1) dan 3 Dup ACK: (12, 6)",
            "Timeout: (1, 1) dan 3 Dup ACK: (12, 12)"
          ],
          "answer": 0,
          "explain": "Pada keduanya, ssthresh diset menjadi cwnd / 2 = 24 / 2 = 12 MSS. Bedanya: saat Timeout (indikasi kongesti berat), cwnd jatuh ke 1 MSS (ulang Slow Start); sedangkan saat 3 Duplicate ACK (TCP Reno Fast Recovery), cwnd diset ke ssthresh = 12 MSS (langsung Congestion Avoidance).",
          "optionExplain": [
            "Benar. Timeout -> (12, 1); 3 Dup ACK (TCP Reno) -> (12, 12).",
            "Salah. Terbalik antara Timeout dan 3 Duplicate ACK.",
            "Salah. Saat Timeout, ssthresh harus diturunkan jadi setengahnya (12), bukan tetap 24.",
            "Salah. ssthresh menjadi setengah cwnd (12), bukan 1."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Pada fase **Slow Start** TCP Congestion Control, ukuran `cwnd` bertambah secara eksponensial (menjadi dua kali lipat setiap 1 RTT) hingga mencapai nilai `ssthresh`, lalu beralih ke pertambahan linear (+1 MSS per RTT) pada fase **Congestion Avoidance**.",
          "answer": true,
          "explain": "Benar. Meski namanya \"Slow Start\" (karena mulai dari 1 MSS), pertumbuhannya eksponensial (+1 MSS per ACK -> ×2 per RTT) sampai menyentuh ssthresh, kemudian melambat menjadi linear (+1 MSS per RTT) pada fase Congestion Avoidance (AIMD).",
          "optionExplain": {
            "true": "Tepat. Slow Start = pertumbuhan eksponensial; Congestion Avoidance = pertumbuhan linear.",
            "false": "Keliru. Justru itulah perilaku standar Slow Start dan Congestion Avoidance pada TCP."
          }
        },
        {
          "id": 19,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Urutan 4 pesan pada proses perolehan alamat IP dinamis menggunakan protokol **DHCP** (DORA) adalah ...",
          "options": [
            "Discover -> Offer -> Request -> Acknowledge",
            "Detect -> Open -> Reply -> Assign",
            "Discover -> Open -> Request -> Accept",
            "Dynamic -> Offer -> Release -> Acknowledge"
          ],
          "answer": 0,
          "explain": "Proses DHCP menggunakan 4 langkah DORA (UDP port 67/68): Client broadcast Discover -> Server balas Offer -> Client broadcast Request -> Server balas Acknowledge (ACK).",
          "optionExplain": [
            "Benar. Discover -> Offer -> Request -> Acknowledge (DORA).",
            "Salah. Bukan nama pesan standar DHCP.",
            "Salah. Langkah kedua adalah Offer (penawaran IP), bukan Open.",
            "Salah. Langkah pertama adalah Discover (pencarian server DHCP)."
          ]
        },
        {
          "id": 20,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Sebuah router memiliki entri tabel routing: `10.1.0.0/16 -> Port 1`, `10.1.4.0/22 -> Port 2`, `10.1.4.0/24 -> Port 3`, dan `0.0.0.0/0 -> Port 4`. Jika datang paket menuju alamat `10.1.4.55`, ke port manakah paket diteruskan?",
          "options": [
            "Port 1",
            "Port 2",
            "Port 3",
            "Port 4"
          ],
          "answer": 2,
          "explain": "Alamat 10.1.4.55 cocok dengan keempat entri (/16, /22, /24, dan default /0). Berdasarkan aturan Longest Prefix Match, router wajib memilih entri dengan prefix terpanjang (paling spesifik), yaitu 10.1.4.0/24 -> Port 3.",
          "optionExplain": [
            "Salah. /16 kalah spesifik dibanding /22 dan /24.",
            "Salah. /22 kalah spesifik dibanding /24.",
            "Benar. Longest Prefix Match memilih prefix terpanjang yaitu /24 (Port 3).",
            "Salah. 0.0.0.0/0 adalah default route yang hanya dipakai jika tidak ada rute lain yang cocok."
          ]
        },
        {
          "id": 21,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Manakah pasangan protokol routing dan karakteristiknya yang PALING TEPAT?",
          "options": [
            "RIPv2 = Link-State (Dijkstra), metrik bandwidth, antar-AS",
            "OSPF = Link-State (Dijkstra), metrik cost (bandwidth), IGP dalam satu AS",
            "BGP = Distance Vector, batas maksimum 15 hop, pakai UDP port 520",
            "OSPF = Path Vector, berjalan di atas TCP port 179"
          ],
          "answer": 1,
          "explain": "OSPF adalah IGP bertipe Link-State (Dijkstra) berbasis metrik cost (10^8/bandwidth). RIPv2 adalah Distance Vector (maks 15 hop, UDP 520). BGP adalah EGP bertipe Path Vector antar-AS (TCP 179).",
          "optionExplain": [
            "Salah. RIPv2 adalah Distance Vector (IGP, maks 15 hop), bukan Link-State antar-AS.",
            "Benar. OSPF = Link-State, metrik cost berbasis bandwidth, IGP intra-AS.",
            "Salah. Batas 15 hop & UDP 520 adalah ciri RIPv2, bukan BGP.",
            "Salah. Path Vector di TCP 179 adalah ciri BGP, bukan OSPF."
          ]
        },
        {
          "id": 22,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Pada sistem **DNS (Domain Name System)**, tipe record yang digunakan untuk memetakan nama domain ke alamat **IPv6** dan ke **mail server** berturut-turut adalah ...",
          "options": [
            "A dan CNAME",
            "AAAA dan MX",
            "NS dan PTR",
            "CNAME dan MX"
          ],
          "answer": 1,
          "explain": "Record A memetakan domain ke IPv4 (32-bit), AAAA memetakan domain ke IPv6 (128-bit), MX (Mail Exchange) menunjuk mail server domain, CNAME adalah alias, dan NS adalah authoritative name server.",
          "optionExplain": [
            "Salah. A untuk IPv4 dan CNAME untuk alias domain.",
            "Benar. AAAA = alamat IPv6 (4×32 bit), MX = Mail Exchange server.",
            "Salah. NS = name server dan PTR = reverse lookup (IP ke domain).",
            "Salah. CNAME untuk alias, bukan alamat IPv6."
          ]
        },
        {
          "id": 23,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Pada arsitektur **Mobile IP**, entitas yang menerima paket untuk *Home Address* milik perangkat bergerak lalu menerowongkannya (*tunneling*) ke *Care-of-Address* di jaringan asing adalah ...",
          "options": [
            "DNS Resolver",
            "Home Agent",
            "DHCP Relay",
            "BGP Peer"
          ],
          "answer": 1,
          "explain": "Saat mobile node berpindah ke jaringan lain, ia memperoleh Care-of-Address (CoA) dan mendaftarkannya ke Home Agent di jaringan asal. Home Agent mencegat paket menuju Home Address dan menerowongkannya ke CoA/Foreign Agent.",
          "optionExplain": [
            "Salah. DNS hanya menerjemahkan nama domain ke IP.",
            "Benar. Home Agent bertugas mencegat dan melakukan tunneling paket ke Care-of-Address mobile node.",
            "Salah. DHCP Relay meneruskan pesan DHCP antar subnet.",
            "Salah. BGP Peer adalah router pertukaran rute antar Autonomous System."
          ]
        },
        {
          "id": 24,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Protokol **BGP (Border Gateway Protocol)** menggunakan protokol transport **TCP (port 179)** dan merupakan protokol routing antar-Autonomous System (**EGP**) bertipe Path Vector.",
          "answer": true,
          "explain": "Benar. BGP berjalan di atas TCP port 179 demi keandalan pertukaran rute antar-AS dan menyimpan atribut AS-PATH (Path Vector) untuk mencegah loop dan menerapkan kebijakan routing.",
          "optionExplain": {
            "true": "Tepat. BGP adalah satu-satunya EGP standar Internet (Path Vector di atas TCP 179).",
            "false": "Keliru. Semua atribut BGP (TCP 179, EGP, Path Vector) pada pernyataan tersebut benar."
          }
        },
        {
          "id": 25,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Manakah pasangan protokol aplikasi dan nomor port default-nya yang SELURUHNYA BENAR?",
          "options": [
            "HTTP = 80, HTTPS = 443, SSH = 22, DNS = 53",
            "HTTP = 443, HTTPS = 80, SMTP = 25, DNS = 53",
            "FTP = 23, Telnet = 21, SSH = 22, SNMP = 161",
            "HTTP = 80, SMTP = 110, POP3 = 25, DNS = 53"
          ],
          "answer": 0,
          "explain": "Port default baku: FTP (20/21), SSH (22), Telnet (23), SMTP (25), DNS (53), DHCP (67/68), HTTP (80), POP3 (110), IMAP (143), SNMP (161/162), HTTPS (443).",
          "optionExplain": [
            "Benar. HTTP 80, HTTPS 443, SSH 22, DNS 53 semuanya tepat.",
            "Salah. HTTP (80) dan HTTPS (443) terbalik.",
            "Salah. FTP (20/21) dan Telnet (23) terbalik.",
            "Salah. SMTP (25) dan POP3 (110) terbalik."
          ]
        },
        {
          "id": 26,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Mengapa teknologi **MPLS (Multi-Protocol Label Switching)** sering disebut sebagai protokol **Layer 2.5** dan bagaimana perbedaan tugas **LER** vs **LSR**?",
          "options": [
            "Header label 32-bit disisipkan di antara Layer 2 dan Layer 3; LER (edge) melakukan push/pop label sedangkan LSR (core) melakukan swap label untuk forwarding cepat",
            "Header MPLS menggantikan seluruh header TCP; LSR menghapus header IP di tepi jaringan",
            "MPLS bekerja di Layer 7; LER bertugas mengenkripsi paket VPN",
            "MPLS hanya berjalan di atas Wi-Fi; LSR berfungsi sebagai DHCP server"
          ],
          "answer": 0,
          "explain": "MPLS menaruh shim header 32-bit (20-bit label) di antara header L2 (Ethernet) dan L3 (IP). Label Edge Router (LER) memasang/melepas label saat paket masuk/keluar domain MPLS, sementara Label Switch Router (LSR) di inti cukup menukar label (swap) tanpa lookup Longest Prefix Match.",
          "optionExplain": [
            "Benar. Posisi Layer 2.5 (antara L2 & L3) serta peran LER (push/pop) dan LSR (swap) tepat.",
            "Salah. MPLS tidak menggantikan TCP dan berada di bawah L3.",
            "Salah. MPLS bukan protokol aplikasi Layer 7.",
            "Salah. MPLS bersifat multi-protokol di jaringan backbone ISP, bukan khusus Wi-Fi."
          ]
        },
        {
          "id": 27,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Pada arsitektur **RSVP (Resource Reservation Protocol)** untuk menjamin QoS (IntServ), bagaimana arah pengiriman pesan `PATH` dan `RESV`?",
          "options": [
            "Penerima mengirim PATH ke pengirim, lalu pengirim membalas RESV",
            "Pengirim mengirim PATH menuju penerima untuk memetakan jalur, lalu penerima membalas RESV mundur ke pengirim untuk memesan bandwidth di tiap router",
            "Kedua pesan hanya dikirim oleh router inti tanpa melibatkan host",
            "RSVP adalah protokol enkripsi yang menggantikan IPsec pada VPN"
          ],
          "answer": 1,
          "explain": "RSVP bersifat receiver-initiated reservation: pengirim mengirim pesan PATH ke hilir (mencatat state jalur di tiap router), lalu penerima mengirim pesan RESV ke hulu mengikuti jalur balik tersebut untuk memesan sumber daya (bandwidth/buffer).",
          "optionExplain": [
            "Salah. Arah PATH dan RESV terbalik.",
            "Benar. Pengirim -> PATH -> Penerima -> RESV -> Pengirim.",
            "Salah. Host pengirim dan penerima justru yang menginisiasi PATH dan RESV.",
            "Salah. RSVP adalah protokol pensinyalan reservasi QoS, bukan enkripsi."
          ]
        },
        {
          "id": 28,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Teknologi yang membangun jaringan virtual terenkripsi (*tunneling*) di atas infrastruktur Internet publik agar kantor cabang atau pengguna jarak jauh dapat terhubung aman seperti berada di jaringan privat adalah ...",
          "options": [
            "ARP",
            "VPN (Virtual Private Network)",
            "ICMP",
            "RIPv2"
          ],
          "answer": 1,
          "explain": "VPN adalah contoh nyata Overlay Network yang memanfaatkan tunneling dan enkripsi (misalnya IPsec atau SSL/TLS) di atas jaringan publik untuk menghubungkan kantor cabang (Site-to-Site) atau pengguna jarak jauh (Remote-Access).",
          "optionExplain": [
            "Salah. ARP hanya resolusi IP ke MAC di LAN lokal.",
            "Benar. VPN menyediakan tunneling terenkripsi di atas jaringan publik.",
            "Salah. ICMP untuk pesan error dan diagnostik.",
            "Salah. RIPv2 adalah protokol routing dinamis."
          ]
        },
        {
          "id": 29,
          "type": "bs",
          "bab": "13",
          "points": 2,
          "q": "Model **Overlay Network** (seperti VPN, CDN, dan jaringan P2P) memungkinkan layanan jaringan baru berjalan di atas infrastruktur IP yang sudah ada tanpa perlu mengubah perangkat keras router inti Internet.",
          "answer": true,
          "explain": "Benar. Overlay membentuk topologi link virtual di atas jaringan fisik (underlay) IP yang ada, sehingga inovasi/layanan baru bisa digelar cepat tanpa merombak router backbone.",
          "optionExplain": {
            "true": "Tepat. Itulah keunggulan utama konsep Overlay Network.",
            "false": "Keliru. Justru tujuan Overlay adalah berjalan di atas underlay IP tanpa mengubah router inti."
          }
        },
        {
          "id": 30,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "q": "Pada kriptografi asimetris (seperti RSA), apabila Alice ingin mengirim pesan yang **terjaga kerahasiaannya** kepada Bob (hanya Bob yang bisa membaca), kunci apa yang digunakan Alice untuk enkripsi, dan kunci apa yang dipakai Bob untuk membuat **Digital Signature** atas balasannya?",
          "options": [
            "Enkripsi pakai Private Key Alice; Digital Signature pakai Public Key Bob",
            "Enkripsi pakai Public Key Bob; Digital Signature pakai Private Key Bob (atas hash pesan)",
            "Enkripsi pakai Public Key Alice; Digital Signature pakai Public Key Alice",
            "Keduanya menggunakan satu kunci simetris AES yang sama"
          ],
          "answer": 1,
          "explain": "Untuk kerahasiaan (confidentiality), pesan dienkripsi dengan Public Key penerima (Bob) agar hanya Private Key Bob yang bisa membuka. Untuk Digital Signature (autentikasi & non-repudiation), hash pesan dienkripsi dengan Private Key pengirim (Bob) agar siapa saja bisa memverifikasinya dengan Public Key Bob.",
          "optionExplain": [
            "Salah. Terbalik: mengenkripsi dengan Private Key Alice bisa dibuka siapa saja yang punya Public Key Alice (tidak rahasia!).",
            "Benar. Kerahasiaan = Public Key penerima; Digital Signature = Private Key pengirim.",
            "Salah. Public Key Alice hanya bisa dibuka oleh Alice sendiri, bukan Bob.",
            "Salah. Soal menanyakan kriptografi asimetris (pasangan kunci publik & privat)."
          ]
        },
        {
          "id": 31,
          "type": "isian",
          "bab": "14",
          "points": 3,
          "q": "Pada algoritma RSA dengan bilangan prima `p = 3`, `q = 11`, dan eksponen publik `e = 7` (sehingga `n = 33` dan `phi(n) = 20`), berapakah nilai ciphertext `C = M^e mod n` untuk pesan `M = 2`? (Tulis angkanya saja)",
          "accepted": [
            "29"
          ],
          "displayAnswer": "29",
          "explain": "Hitung C = 2^7 mod 33 = 128 mod 33. Karena 3 * 33 = 99, maka 128 - 99 = 29. (Sebagai cek balik: d = 3 karena 7*3 = 21 ≡ 1 mod 20; dekripsi 29^3 mod 33 = (-4)^3 mod 33 = -64 mod 33 = 2.)",
          "wrongTraps": [
            "Salah menghitung `2^7 = 128` atau lupa modulo `n = 33` (jangan modulo `phi(n) = 20`!).",
            "Menjawab `3`: itu nilai kunci privat `d`, bukan ciphertext `C`."
          ]
        },
        {
          "id": 32,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "q": "Pada protokol **IPsec (Layer 3)**, manakah perbedaan yang BENAR antara **AH** vs **ESP** serta **Transport Mode** vs **Tunnel Mode**?",
          "options": [
            "AH menyediakan enkripsi penuh, sedangkan ESP hanya integritas; Tunnel Mode untuk host-to-host",
            "AH hanya menyediakan autentikasi & integritas (tanpa enkripsi), sedangkan ESP menyediakan enkripsi + integritas; Tunnel Mode mengenkripsi seluruh paket IP beserta header baru (VPN gateway-to-gateway)",
            "Keduanya bekerja di Layer 7 khusus untuk browser HTTPS",
            "Transport Mode mengenkripsi header IP asli dan menambahkan header IP baru"
          ],
          "answer": 1,
          "explain": "IPsec AH (Authentication Header) tidak mengenkripsi payload (hanya autentikasi & integritas), sedangkan ESP (Encapsulating Security Payload) menyediakan kerahasiaan (enkripsi) + integritas. Transport Mode mengenkripsi payload saja (host-to-host), sedangkan Tunnel Mode membungkus seluruh paket IP asli di dalam header IP baru (VPN).",
          "optionExplain": [
            "Salah. Terbalik: ESP yang mengenkripsi, AH tidak.",
            "Benar. AH (tanpa enkripsi) vs ESP (dengan enkripsi), dan Tunnel Mode membungkus seluruh paket IP untuk VPN.",
            "Salah. IPsec bekerja di Layer 3 (Network), bukan Layer 7 (itu SSL/TLS).",
            "Salah. Membungkus seluruh paket IP dengan header baru adalah Tunnel Mode, bukan Transport Mode."
          ]
        },
        {
          "id": 33,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "q": "Mengapa protokol **SSL / TLS (HTTPS)** menggunakan kriptografi **asimetris** saat handshake tetapi beralih ke kriptografi **simetris** saat mentransfer data halaman web?",
          "options": [
            "Karena kriptografi simetris lebih lambat daripada asimetris",
            "Karena asimetris aman untuk verifikasi sertifikat & pertukaran kunci sesi, sedangkan simetris jauh lebih cepat untuk mengenkripsi data berukuran besar",
            "Karena kriptografi simetris tidak bisa dibobol sama sekali",
            "Karena browser tidak mendukung enkripsi asimetris untuk data teks"
          ],
          "answer": 1,
          "explain": "Pendekatan hybrid pada TLS menggabungkan keunggulan keduanya: kriptografi asimetris (RSA/ECDHE) memecahkan masalah distribusi kunci & autentikasi server via sertifikat CA, lalu session key yang disepakati dipakai oleh enkripsi simetris (AES/ChaCha20) yang ribuan kali lebih cepat untuk transfer data.",
          "optionExplain": [
            "Salah. Terbalik: simetris jauh lebih cepat daripada asimetris.",
            "Benar. Hybrid TLS memanfaatkan keamanan pertukaran kunci asimetris dan kecepatan enkripsi simetris.",
            "Salah. Keamanan bergantung pada panjang kunci & algoritma, bukan alasan pergantian fase.",
            "Salah. Masalahnya adalah overhead komputasi asimetris yang sangat berat untuk data besar."
          ]
        },
        {
          "id": 34,
          "type": "bs",
          "bab": "14",
          "points": 2,
          "q": "Serangan **SYN Flood** merupakan jenis serangan DoS yang mengeksploitasi TCP 3-Way Handshake dengan cara mengirimkan ribuan paket `SYN` tanpa pernah membalas paket `ACK`, sehingga memori koneksi setengah terbuka (*half-open*) di server habis.",
          "answer": true,
          "explain": "Benar. Penyerang membanjiri server dengan paket SYN (sering dengan IP palsu), membuat server mengalokasikan resource sambil menunggu ACK yang tak pernah datang hingga antrian koneksi penuh dan menolak pengguna sah.",
          "optionExplain": {
            "true": "Tepat. Itulah mekanisme serangan SYN Flood terhadap TCP 3-Way Handshake.",
            "false": "Keliru. Penjelasan SYN Flood tersebut sepenuhnya akurat."
          }
        },
        {
          "id": 35,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "q": "Perbedaan utama antara **IDS (Intrusion Detection System)** dan **IPS (Intrusion Prevention System)** dalam keamanan jaringan adalah ...",
          "options": [
            "IDS bekerja secara pasif (mendeteksi dan mengirim alert), sedangkan IPS bekerja secara inline/aktif (mendeteksi sekaligus memblokir/menjatuhkan trafik berbahaya)",
            "IDS hanya untuk jaringan Wi-Fi, sedangkan IPS untuk kabel fiber",
            "IDS mengenkripsi email, sedangkan IPS mengenkripsi DNS",
            "Tidak ada perbedaan, keduanya sinonim dari NAT"
          ],
          "answer": 0,
          "explain": "IDS memantau salinan trafik secara pasif lalu memberi peringatan (alert/log) ke admin saat mendeteksi anomali/signature serangan. IPS dipasang segaris (inline) di jalur trafik sehingga bisa langsung memblokir/drop paket berbahaya secara real-time.",
          "optionExplain": [
            "Benar. IDS = deteksi pasif + alert; IPS = deteksi inline + blokir aktif.",
            "Salah. Keduanya bekerja di berbagai media jaringan.",
            "Salah. Bukan alat enkripsi email/DNS.",
            "Salah. NAT adalah penerjemah alamat IP, bukan sistem deteksi/pencegahan intrusi."
          ]
        },
        {
          "id": 36,
          "type": "pg",
          "bab": "15",
          "points": 2,
          "q": "Manakah perbandingan yang TEPAT antara arsitektur QoS **IntServ** dan **DiffServ**, serta antara **Leaky Bucket** dan **Token Bucket**?",
          "options": [
            "IntServ sangat scalable tanpa setup, DiffServ butuh RSVP per-flow; Leaky Bucket mengizinkan burst",
            "IntServ memesan resource per-flow (pakai RSVP, kurang scalable), DiffServ mengelompokkan trafik per-kelas (DSCP, scalable); Leaky Bucket mengeluarkan trafik laju konstan, sedangkan Token Bucket mengizinkan burst selama token tersedia",
            "IntServ dan DiffServ keduanya hanya bekerja di Layer 1",
            "Leaky Bucket dan Token Bucket sama-sama melarang trafik burst"
          ],
          "answer": 1,
          "explain": "IntServ menjamin QoS per aliran lewat RSVP tetapi sulit diskalakan di router inti Internet; DiffServ memberi tanda kelas 6-bit DSCP sehingga sangat scalable. Leaky Bucket meratakan output dengan laju tetap, sedangkan Token Bucket menabung token sehingga burst sesaat diperbolehkan.",
          "optionExplain": [
            "Salah. Semuanya terbalik antara IntServ/DiffServ dan Leaky/Token Bucket.",
            "Benar. IntServ (per-flow, RSVP) vs DiffServ (per-kelas DSCP, scalable), dan Leaky (konstan) vs Token (boleh burst).",
            "Salah. Keduanya adalah arsitektur QoS di Layer 3 (IP).",
            "Salah. Token Bucket justru dirancang agar dapat mengakomodasi burst trafik selama token di ember masih ada."
          ]
        },
        {
          "id": 37,
          "type": "isian",
          "bab": "15",
          "points": 3,
          "q": "Sebuah mekanisme **Token Bucket** memiliki kapasitas ember `B = 2 MB`, laju pengisian token `r = 4 MB/detik`, dan laju output maksimum link `M = 12 MB/detik`. Berapakah durasi burst maksimum `t` (dalam **detik**, gunakan titik desimal mis. `0.5`) saat ember mulai dalam keadaan penuh?",
          "accepted": [
            "0.25",
            "0,25",
            "0.25 detik",
            "0,25 detik",
            "1/4"
          ],
          "displayAnswer": "0.25",
          "explain": "Saat burst maksimum berlangsung selama t detik: total data keluar (M * t) sama dengan isi awal ember (B) ditambah token baru masuk (r * t). Maka t = B / (M - r) = 2 / (12 - 4) = 2 / 8 = 0.25 detik.",
          "wrongTraps": [
            "Menjawab `0.5`: lupa mengurangkan `M - r` dan langsung membagi `B / r = 2 / 4`.",
            "Menjawab `0.167`: langsung membagi `B / M = 2 / 12` tanpa memperhitungkan token baru yang tetap masuk dengan laju `r`."
          ]
        },
        {
          "id": 38,
          "type": "isian",
          "bab": "15",
          "points": 3,
          "q": "Sebuah router dimodelkan sebagai sistem antrian **M/M/1** dengan laju kedatangan rata-rata `lambda = 60 paket/detik` dan kapasitas layanan `mu = 80 paket/detik`. Berapakah rata-rata jumlah paket di dalam sistem (`L`)? (Tulis angkanya saja)",
          "accepted": [
            "3",
            "3 paket"
          ],
          "displayAnswer": "3",
          "explain": "Utilisasi rho = lambda / mu = 60 / 80 = 0.75 (< 1, stabil). Rata-rata jumlah paket di sistem M/M/1 adalah L = rho / (1 - rho) = 0.75 / 0.25 = 3 paket (atau langsung L = lambda / (mu - lambda) = 60 / 20 = 3 paket).",
          "wrongTraps": [
            "Menjawab `0.75`: itu nilai utilisasi `rho`, bukan jumlah paket `L`.",
            "Menjawab `2.25`: itu rata-rata paket di antrian saja (`L_q = L - rho = 3 - 0.75 = 2.25`), bukan di seluruh sistem (`L`)."
          ]
        },
        {
          "id": 39,
          "type": "pg",
          "bab": "15",
          "points": 3,
          "q": "Melanjutkan sistem antrian **M/M/1** pada soal sebelumnya (`lambda = 60 paket/detik`, `mu = 80 paket/detik`, `L = 3 paket`). Menggunakan **Little's Law (`L = lambda * W`)**, berapakah rata-rata waktu total sebuah paket berada di dalam sistem (`W`)?",
          "options": [
            "0.0125 detik (12.5 ms)",
            "0.0375 detik (37.5 ms)",
            "0.05 detik (50 ms)",
            "0.20 detik (200 ms)"
          ],
          "answer": 2,
          "explain": "Dari Little's Law: W = L / lambda = 3 / 60 = 1/20 = 0.05 detik (50 ms). Sama dengan rumus langsung M/M/1: W = 1 / (mu - lambda) = 1 / (80 - 60) = 1/20 = 0.05 detik.",
          "optionExplain": [
            "Salah. 0.0125 detik (1 / 80) adalah waktu layanan saja (`1 / mu`), belum termasuk waktu antri.",
            "Salah. 0.0375 detik adalah waktu tunggu di antrian saja (`W_q = W - 1/mu = 0.05 - 0.0125`).",
            "Benar. W = L / lambda = 3 / 60 = 0.05 detik (50 ms).",
            "Salah. 0.20 detik terlalu besar (keliru membagi 1 / 5)."
          ]
        },
        {
          "id": 40,
          "type": "bs",
          "bab": "15",
          "points": 2,
          "q": "Pada protokol manajemen jaringan **SNMP**, basis data terstruktur yang menyimpan objek/variabel status perangkat (seperti trafik interface dan CPU router) disebut **MIB (Management Information Base)**, dan notifikasi peringatan darurat dari Agent ke Manager dikirim lewat pesan **TRAP** (UDP port 162).",
          "answer": true,
          "explain": "Benar. SNMP terdiri dari Manager, Agent, dan MIB. Perintah polling `GET`/`SET` memakai UDP port 161, sedangkan notifikasi asinkron (alert) `TRAP` dari Agent ke Manager memakai UDP port 162.",
          "optionExplain": {
            "true": "Tepat. MIB adalah database objek manajemen dan TRAP (UDP 162) adalah mekanisme alert Agent -> Manager.",
            "false": "Keliru. Definisi MIB dan SNMP TRAP port 162 tersebut sepenuhnya benar."
          }
        }
      ]
    }
  ],
  "drills": [
    {
      "id": "Esai 1 (P9 — Dijkstra & VC)",
      "level": "Menengah",
      "prompt": "1) Jelaskan 3 perbedaan utama Datagram vs Virtual Circuit.\n2) Jalankan algoritma Dijkstra dari router A pada graf: A-B(4), A-C(2), C-B(1), C-D(5), B-D(3). Tuliskan tabel iterasinya dan routing table akhir di router A (tujuan, cost, next-hop).",
      "answer": "1) Datagram vs VC:\n- Koneksi: Datagram connectionless (tanpa setup), VC connection-oriented (setup-transfer-teardown).\n- Alamat: Datagram bawa IP asal & tujuan lengkap, VC cukup bawa label lokal VCI (header lebih kecil).\n- Urutan/Jalur: Datagram tiap paket bisa beda jalur & datang tak urut; VC jalur tetap & urutan terjaga.\n\n2) Trace Dijkstra dari A:\n- Awal: d[A]=0*, d[B]=inf, d[C]=inf, d[D]=inf\n- Iter 1 (kunci A=0): d[B]=4 (via B), d[C]=2 (via C)\n- Iter 2 (kunci C=2): d[B]=min(4, 2+1)=3 (via C), d[D]=2+5=7 (via C)\n- Iter 3 (kunci B=3): d[D]=min(7, 3+3)=6 (via C)\n- Iter 4 (kunci D=6): selesai.\n\nRouting Table A:\n- Ke B: cost 3, next-hop C\n- Ke C: cost 2, next-hop C\n- Ke D: cost 6, next-hop C",
      "rubric": "3 perbedaan Datagram vs VC (35), tabel iterasi Dijkstra benar (40), routing table A lengkap dengan next-hop (25)."
    },
    {
      "id": "Esai 2 (P10–11 — Subnetting VLSM)",
      "level": "Menengah",
      "prompt": "Anda diberi blok alamat 192.168.50.0/24 untuk dibagi memakai VLSM ke 3 divisi:\n- Divisi A: 100 host\n- Divisi B: 45 host\n- Divisi C: 20 host\nTentukan prefix CIDR, Network ID, range IP host usable, dan Broadcast Address untuk masing-masing divisi!",
      "answer": "Urutkan kebutuhan dari TERBESAR (A -> B -> C):\n\n1) Divisi A (100 host): butuh 2^7 - 2 = 126 host -> prefix /25 (blok 128)\n- Network ID : 192.168.50.0/25\n- Usable Host: 192.168.50.1 – 192.168.50.126\n- Broadcast  : 192.168.50.127\n\n2) Divisi B (45 host): butuh 2^6 - 2 = 62 host -> prefix /26 (blok 64)\n- Network ID : 192.168.50.128/26\n- Usable Host: 192.168.50.129 – 192.168.50.190\n- Broadcast  : 192.168.50.191\n\n3) Divisi C (20 host): butuh 2^5 - 2 = 30 host -> prefix /27 (blok 32)\n- Network ID : 192.168.50.192/27\n- Usable Host: 192.168.50.193 – 192.168.50.222\n- Broadcast  : 192.168.50.223\n(Sisa blok 192.168.50.224 – .255 masih bebas/cadangan.)",
      "rubric": "Urutan terbesar ke terkecil & pemilihan prefix /25, /26, /27 tepat (40), Net ID + Broadcast + range host tanpa tumpang tindih (60)."
    },
    {
      "id": "Esai 3 (P11 — IPv4 Fragmentasi & IPv6)",
      "level": "Menengah",
      "prompt": "1) Sebuah paket IPv4 berukuran total 3500 byte (header 20 byte) melewati link dengan MTU = 1200 byte. Tentukan Total Length, Payload, Fragment Offset, dan flag MF untuk setiap fragmen!\n2) Kompresikan alamat IPv6 berikut ke bentuk paling singkat: fe80:0000:0000:0000:0202:b3ff:fe1e:0083.",
      "answer": "1) Fragmentasi IPv4:\n- Payload asli = 3500 - 20 = 3480 byte.\n- Maks payload per fragmen = floor((1200 - 20)/8) * 8 = floor(1180/8) * 8 = 147 * 8 = 1176 byte.\n- Fragmen 1: Payload = 1176 B, Total Len = 1196 B, Offset = 0/8 = 0, MF = 1.\n- Fragmen 2: Payload = 1176 B, Total Len = 1196 B, Offset = 1176/8 = 147, MF = 1.\n- Fragmen 3: Payload = 3480 - 2352 = 1128 B, Total Len = 1148 B, Offset = 2352/8 = 294, MF = 0.\n\n2) Kompresi IPv6:\n- Hapus leading zero tiap blok: fe80:0:0:0:202:b3ff:fe1e:83\n- Ganti 3 blok nol berurutan dengan \"::\": fe80::202:b3ff:fe1e:83.",
      "rubric": "Maks payload kelipatan 8 = 1176 B (25), 3 fragmen lengkap Offset & MF benar (50), kompresi IPv6 tepat (25)."
    },
    {
      "id": "Esai 4 (P11–12 — TCP Congestion & Routing)",
      "level": "Menengah",
      "prompt": "1) Sebuah koneksi TCP Reno dimulai dengan cwnd = 1 MSS dan ssthresh = 8 MSS. Tuliskan nilai cwnd dari RTT 1 sampai RTT 6 jika tidak ada loss. Lalu pada akhir RTT 6 terjadi (a) Timeout vs (b) 3 Duplicate ACK — tentukan (ssthresh, cwnd) baru untuk kedua kasus!\n2) Jelaskan beda RIPv2, OSPF, dan BGP dari sisi algoritma, metrik, dan cakupan AS.",
      "answer": "1) Trace TCP Reno:\n- RTT 1: cwnd = 1 (Slow Start)\n- RTT 2: cwnd = 2 (×2)\n- RTT 3: cwnd = 4 (×2)\n- RTT 4: cwnd = 8 (mencapai ssthresh -> masuk Congestion Avoidance)\n- RTT 5: cwnd = 9 (+1 linear)\n- RTT 6: cwnd = 10 (+1 linear)\nSaat loss di cwnd = 10:\n- (a) Timeout: ssthresh = 10/2 = 5 MSS, cwnd = 1 MSS (ulang Slow Start).\n- (b) 3 Dup ACK (Reno): ssthresh = 10/2 = 5 MSS, cwnd = 5 MSS (langsung Congestion Avoidance).\n\n2) RIPv2 vs OSPF vs BGP:\n- RIPv2: Distance Vector, metrik hop (maks 15), IGP (dalam 1 AS), UDP 520.\n- OSPF: Link-State (Dijkstra), metrik cost berbasis bandwidth, IGP (dalam 1 AS), cepat konvergen.\n- BGP: Path Vector, metrik AS-PATH & kebijakan (policy), EGP (antar-AS), TCP 179.",
      "rubric": "Trace eksponensial -> linear RTT 1..6 (35), hasil Timeout vs 3-Dup ACK tepat (30), tabel perbandingan RIPv2/OSPF/BGP lengkap (35)."
    },
    {
      "id": "Esai 5 (P14 — Kriptografi RSA & IPsec)",
      "level": "Sulit",
      "prompt": "1) Diberikan parameter RSA: p = 5, q = 11, dan e = 7.\n   a. Hitung modulus n dan phi(n).\n   b. Tentukan kunci privat d (e * d ≡ 1 mod phi(n)).\n   c. Enkripsi pesan M = 3 menjadi ciphertext C = M^e mod n.\n2) Jelaskan perbedaan IPsec AH vs ESP serta Transport Mode vs Tunnel Mode.",
      "answer": "1) Perhitungan RSA:\n- a. n = p * q = 5 * 11 = 55; phi(n) = (5-1)(11-1) = 4 * 10 = 40.\n- b. Cari d: 7 * d ≡ 1 (mod 40). Cek kelipatan 40 + 1: 41, 81, 121, 161 -> 161 / 7 = 23! Jadi d = 23. (Kunci publik: (7, 55), Kunci privat: (23, 55)).\n- c. Enkripsi M = 3:\n  3^1 = 3, 3^2 = 9, 3^4 = 81 ≡ 26 (mod 55).\n  C = 3^7 = 3^4 * 3^2 * 3^1 ≡ 26 * 9 * 3 = 26 * 27 = 702 (mod 55).\n  55 * 12 = 660 -> 702 - 660 = 42. Jadi C = 42.\n\n2) IPsec:\n- AH (Authentication Header): hanya autentikasi & integritas (TANPA enkripsi).\n- ESP (Encapsulating Security Payload): menyediakan enkripsi (kerahasiaan) + autentikasi + integritas.\n- Transport Mode: hanya mengenkripsi payload IP (host-to-host).\n- Tunnel Mode: mengenkripsi seluruh paket IP asli dan membungkusnya dengan header IP baru (VPN gateway-to-gateway).",
      "rubric": "n=55 & phi=40 (15), d=23 benar (25), C=42 benar (30), penjelasan AH/ESP & Transport/Tunnel tepat (30)."
    },
    {
      "id": "Esai 6 (P15 — Antrian M/M/1 & Token Bucket)",
      "level": "Menengah",
      "prompt": "1) Sebuah router dimodelkan sebagai antrian M/M/1 dengan laju kedatangan lambda = 80 paket/detik dan laju layanan mu = 100 paket/detik. Hitung: (a) utilisasi rho & peluang sistem kosong P0, (b) rata-rata paket di sistem L dan di antrian Lq, (c) waktu total di sistem W dan waktu tunggu antrian Wq.\n2) Sebuah Token Bucket punya kapasitas B = 1 MB, laju token r = 2 MB/s, dan output maks M = 10 MB/s. Hitung lama burst maksimum!",
      "answer": "1) Antrian M/M/1 (lambda = 80, mu = 100):\n- a. rho = lambda / mu = 80 / 100 = 0.8 (sibuk 80%, stabil karena < 1). Peluang kosong P0 = 1 - rho = 0.2 (20%).\n- b. L = rho / (1 - rho) = 0.8 / 0.2 = 4 paket.\n     Lq = L - rho = 4 - 0.8 = 3.2 paket (atau rho^2 / (1-rho) = 0.64 / 0.2 = 3.2).\n- c. W = 1 / (mu - lambda) = 1 / (100 - 80) = 1/20 = 0.05 detik (50 ms). Cek Little's Law: L = lambda * W = 80 * 0.05 = 4 (cocok!).\n     Wq = W - (1 / mu) = 0.05 - 0.01 = 0.04 detik (40 ms).\n\n2) Token Bucket:\n- B + r*t = M*t -> t = B / (M - r) = 1 / (10 - 2) = 1/8 = 0.125 detik (125 ms).",
      "rubric": "rho=0.8 & P0=0.2 (20), L=4 & Lq=3.2 (25), W=0.05s & Wq=0.04s (30), durasi burst Token Bucket = 0.125s (25)."
    }
  ],
  "simulations": [],
  "cheatsheet": [
    {
      "bab": "09",
      "file": "Pertemuan 9 · Packet-Switching Networks",
      "title": "P9 — Packet-Switching & Algoritma Routing",
      "badge": "Datagram vs VC, Dijkstra, Bellman-Ford",
      "items": [
        {
          "cmd": "Datagram vs Virtual Circuit (VC)",
          "desc": "Datagram: connectionless, tiap paket punya alamat tujuan penuh, rute bisa berbeda & tiba tidak berurutan (IP). VC: connection-oriented, ada call setup, pakai VCI label, urutan terjaga (ATM/MPLS)."
        },
        {
          "cmd": "Forwarding vs Routing & AS",
          "desc": "Forwarding = aksi lokal di kernel memindah paket dari input port ke output port pakai routing table. Routing = algoritma user-level membangun tabel rute. AS = Autonomous System (ASN IPB = 17553); IGP (dalam AS: RIP/OSPF) vs EGP (antar AS: BGP)."
        },
        {
          "cmd": "Bellman-Ford (Distance Vector)",
          "desc": "Tukar vektor jarak dengan tetangga langsung; D_i = min_j (d_ij + D_j). Dipakai RIP. Rentan count-to-infinity."
        },
        {
          "cmd": "Dijkstra (Link State)",
          "desc": "Tiap node tahu topologi lengkap, pilih node belum dikunjungi dengan biaya terkecil, relaksasi tetangga: D_j = min(D_j, D_i + c_ij). Dipakai OSPF."
        },
        {
          "cmd": "Packet Switch & Scheduling (Leon-Garcia)",
          "desc": "FIFO, Priority Queueing, Fair Queueing / WFQ (bagi bandwidth proporsional bobot), DRR. RED (Random Early Detection) drop paket probabilistik sebelum antrian penuh untuk cegah TCP global synchronization."
        }
      ],
      "trap": "Jebakan: Jangan tertukar Distance Vector (Bellman-Ford -> RIP) dengan Link State (Dijkstra -> OSPF). BGP adalah Path-Vector (policy routing) antar AS."
    },
    {
      "bab": "10",
      "file": "Pertemuan 10 · TCP/IP & IPv4 Classful",
      "title": "P10 — Header IPv4 & Classful Addressing",
      "badge": "Kelas A-E, Header 20B, Fragmentasi, Private IP",
      "items": [
        {
          "cmd": "Header IPv4 & Protocol Field",
          "desc": "Ukuran min 20 byte (maks 60 byte dgn options). Field penting: Version(4), IHL, Total Length, ID/Flags/Fragment Offset, TTL, Protocol (1=ICMP, 6=TCP, 17=UDP), Header Checksum (1s complement)."
        },
        {
          "cmd": "MTU & Fragmentasi IPv4",
          "desc": "Jika ukuran paket > MTU, router memecah paket; Fragment Offset bersatuan kelipatan 8 byte, bit MF (More Fragments)=1 kecuali fragmen terakhir. Reassembly HANYA dilakukan di host tujuan."
        },
        {
          "cmd": "5 Kelas IPv4 Classful",
          "desc": "A (0.. -> 0–127, /8), B (10.. -> 128–191, /16), C (110.. -> 192–223, /24), D (1110 -> 224–239, Multicast), E (1111 -> 240–255, Eksperimental)."
        },
        {
          "cmd": "Alamat Khusus & Private IP (RFC 1918)",
          "desc": "Loopback: 127.0.0.0/8. Private IP: 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31), 192.168.0.0/16. Host usable = 2^(32-n) - 2 (kurangi Network ID & Broadcast)."
        },
        {
          "cmd": "Utiliti Jaringan",
          "desc": "ping (ICMP Echo), tracert/traceroute (pakai TTL meningkat 1,2,3..), netstat -r (tampilkan tabel routing)."
        }
      ],
      "trap": "Jebakan: Fragment Offset di IPv4 dihitung dalam satuan 8-BYTE (bukan 1 byte)! Di IPv6, router TIDAK melakukan fragmentasi (hanya pengirim lewat Path MTU Discovery)."
    },
    {
      "bab": "11",
      "file": "Pertemuan 11 · CIDR, VLSM, IPv6, TCP/UDP",
      "title": "P11 — IPv4 Classless (CIDR/VLSM), IPv6 & TCP/UDP",
      "badge": "Prefix /n, Supernetting, 3-Way Handshake",
      "items": [
        {
          "cmd": "CIDR & Rumus Cepat Subnetting",
          "desc": "Network Address = IP AND Mask. Total alamat = 2^(32 - n); Host usable = 2^(32 - n) - 2. Contoh cepat: /24=256, /25=128, /26=64, /27=32, /28=16, /29=8, /30=4 (2 host, utk link router-router)."
        },
        {
          "cmd": "VLSM, Supernetting & Longest Prefix Match",
          "desc": "VLSM: alokasi subnet dari kebutuhan host TERBESAR dulu ke terkecil! Supernetting (route aggregation) gabung blok berurutan agar tabel routing ringkas. Router memilih rute dengan prefix /n terpanjang (Longest Prefix Match)."
        },
        {
          "cmd": "IPv6 (128-bit)",
          "desc": "8 grup heksadesimal 16-bit dipisah `:`. 2 aturan kompresi: (1) hapus leading zero tiap grup, (2) ganti 1 rangkaian blok nol terpanjang dgn `::` (hanya boleh 1x!). Prefix standar LAN = /64."
        },
        {
          "cmd": "TCP vs UDP",
          "desc": "TCP (Protocol 6): connection-oriented, reliable, 3-way handshake (SYN -> SYN-ACK -> ACK), 4-way close (FIN/ACK), TIME_WAIT 2 MSL, flow control (rwnd) & congestion control (cwnd: Slow Start, AIMD)."
        },
        {
          "cmd": "UDP (Protocol 17)",
          "desc": "Connectionless, header ringan 8 byte, tanpa garansi/retransmisi -> cocok utk DNS, DHCP, VoIP, streaming real-time."
        }
      ],
      "trap": "Jebakan: Di soal VLSM, WAJIB urutkan kebutuhan subnet dari yang PALING BESAR dulu sebelum membagi blok IP! Pada kompresi IPv6, tanda `::` hanya boleh muncul SATU kali."
    },
    {
      "bab": "12",
      "file": "Pertemuan 12 · IP Dinamis, Routing & Aplikasi",
      "title": "P12 — DHCP, NAT, Mobile IP & Aplikasi Internet",
      "badge": "DORA, PAT, DNS, HTTP, SMTP/POP3/IMAP",
      "items": [
        {
          "cmd": "DHCP (UDP 67/68) — Proses DORA",
          "desc": "Alokasi IP otomatis dari pool + lease time. 4 tahap: Discover (broadcast) -> Offer -> Request -> Acknowledge (+ NAK jika ditolak)."
        },
        {
          "cmd": "NAT & PAT (Overload NAT)",
          "desc": "Menerjemahkan IP Private (RFC 1918) ke IP Public. PAT (Port Address Translation) memungkinkan banyak host private berbagi 1 IP public dibedakan nomor port."
        },
        {
          "cmd": "Mobile IP",
          "desc": "Home Agent (HA) di jaringan asal, Foreign Agent (FA) di jaringan kunjungan, Care-of Address (CoA) sebagai alamat sementara agar komunikasi tetap tersambung."
        },
        {
          "cmd": "Aplikasi Internet & Port Penting",
          "desc": "DNS (UDP/TCP 53, DDNS, WHOIS), HTTP/HTTPS (TCP 80/443), FTP (TCP 20 data / 21 kontrol), TFTP (UDP 69), SMTP (kirim email, TCP 25), POP3 (110) & IMAP (143) untuk terima/sinkron email."
        }
      ],
      "trap": "Jebakan: Urutan DHCP adalah D-O-R-A (Discover, Offer, Request, Ack). FTP memakai 2 port TCP (21 kontrol, 20 data), sedangkan TFTP memakai UDP 69."
    },
    {
      "bab": "13",
      "file": "Pertemuan 13 · Arsitektur Jaringan Lanjut",
      "title": "P13 — ATM, Overlay, MPLS, RSVP, VPN & RIPv2",
      "badge": "Sel 53B, Label Switching, Traffic Eng",
      "items": [
        {
          "cmd": "ATM & Sel 53 Byte",
          "desc": "Sel tetap 53 byte (5 byte header + 48 byte payload) utk switching cepat & delay kecil. AAL (ATM Adaptation Layer): AAL1 (CBR), AAL2 (VBR), AAL3/4, AAL5 (SEAL — paling efisien utk data IP)."
        },
        {
          "cmd": "Overlay Model vs Peer Model",
          "desc": "Overlay: IP berjalan di atas jaringan ATM (CLIP/Classical IP over ATM, LANE, NHRP, MPOA — butuh resolusi alamat terpisah). Peer: 1 bidang kontrol terpadu."
        },
        {
          "cmd": "MPLS (Multi-Protocol Label Switching)",
          "desc": "Forwarding cepat berdasarkan Label pendek (Layer 2.5) bukan lookup IP panjang. Komponen: LER (Label Edge Router: push/pop), LSR (Label Switch Router: swap), LSP (jalur), FEC (Forwarding Equivalence Class)."
        },
        {
          "cmd": "RSVP, VPN & RIPv2",
          "desc": "RSVP: sinyal reservasi resource (PATH dari pengirim, RESV dari penerima — receiver-initiated & soft state). VPN: terowongan terenkripsi di jaringan publik. RIPv2: Distance Vector mendukung CIDR/VLSM (max hop 15)."
        }
      ],
      "trap": "Jebakan: RSVP bersifat RECEIVER-INITIATED (penerima yang kirim pesan RESV) dan SOFT STATE (perlu refresh berkala). Pada MPLS: LER di tepi (push/pop), LSR di inti (swap)."
    },
    {
      "bab": "14",
      "file": "Pertemuan 14 · Network Security & OSPF",
      "title": "P14 — Protokol Sekuriti, Kriptografi & OSPF",
      "badge": "CIA, AES/RSA, IPSec, TLS, Firewall, OSPF",
      "items": [
        {
          "cmd": "Ancaman & Layanan Keamanan (X.800)",
          "desc": "Serangan Pasif (eavesdropping/traffic analysis) vs Aktif (spoofing, MitM, replay, DoS, ARP/DNS/DHCP spoofing). CIA Triad + Authentication, Non-repudiation, Access Control."
        },
        {
          "cmd": "Kriptografi Simetris vs Asimetris",
          "desc": "Simetris (DES 56-bit, 3DES, AES 128/192/256-bit, mode CBC): cepat, 1 kunci rahasia. Asimetris (RSA: C=P^e mod n, P=C^d mod n; Diffie-Hellman, ECC): sepasang kunci public/private."
        },
        {
          "cmd": "Hash, Digital Signature, PKI & Kerberos",
          "desc": "Hash (MD5, SHA-2) & HMAC utk integritas. Digital Signature = enkripsi hash pakai private key pengirim (otentikasi + non-repudiation). CA menerbitkan sertifikat digital. Kerberos pakai KDC & ticket."
        },
        {
          "cmd": "IPSec (AH vs ESP), SSL/TLS, Firewall, IDS/IPS",
          "desc": "IPSec Layer 3: AH (otentikasi+integritas, TANPA enkripsi) vs ESP (enkripsi + otentikasi); Transport vs Tunnel Mode. SSL/TLS di Layer Transport/Aplikasi. Firewall (packet filter/stateful), IDS (deteksi) vs IPS (cegah aktif)."
        },
        {
          "cmd": "OSPF (Open Shortest Path First)",
          "desc": "Link-State IGP berbasis Dijkstra (bebas batas 15 hop RIP). 3 tahap: Hello -> DBD -> LSR/LSU/LSAck. Mendukung hierarki Area (Area 0 = backbone)."
        }
      ],
      "trap": "Jebakan: IPSec AH TIDAK menyediakan enkripsi (kerahasiaan) — yang menyediakan enkripsi adalah ESP! OSPF pakai metrik cost berbasis bandwidth (bukan hop count)."
    },
    {
      "bab": "15",
      "file": "Pertemuan 15 · Manajemen Jaringan & QoS",
      "title": "P15 — Traffic Shaping, Antrian M/M/1, QoS & SNMP",
      "badge": "Leaky/Token Bucket, IntServ/DiffServ, FCAPS",
      "items": [
        {
          "cmd": "Leaky Bucket vs Token Bucket",
          "desc": "Leaky Bucket: keluaran laju konstan (haluskan burst, paket berlebih dibuang). Token Bucket: token terisi pada laju r, kapasitas b -> mengizinkan BURST selama token tersedia."
        },
        {
          "cmd": "Antrian M/M/1 & Little's Law",
          "desc": "Utilisasi rho = lambda / mu (< 1). Rata-rata paket di sistem N = rho / (1 - rho). Di antrian N_q = rho^2 / (1 - rho). Waktu di sistem T = 1 / (mu - lambda). Little's Law: N = lambda * T."
        },
        {
          "cmd": "Metrik Kinerja Jaringan",
          "desc": "Bandwidth (kapasitas maks), Throughput (laju aktual tercapai), Latency/Delay (propagation + transmission + queueing + processing), Jitter (variasi delay), RTT, Packet Loss."
        },
        {
          "cmd": "IntServ vs DiffServ",
          "desc": "IntServ: per-flow reservation pakai RSVP (Guaranteed & Controlled Load, sulit diskala di backbone). DiffServ: per-class via DSCP 6-bit (EF, AF, DE PHB — scalable tanpa state per-flow)."
        },
        {
          "cmd": "SNMP, MIB, OID & FCAPS",
          "desc": "SNMP (Manager <-> Agent, UDP 161/162 Trap), MIB (basis data objek terkelola), SMI/ASN.1, OID (akhiran .0 utk skalar). 5 fungsi NMS (FCAPS): Fault, Configuration, Accounting, Performance, Security."
        }
      ],
      "trap": "Jebakan: Di M/M/1, pastikan satuan lambda dan mu SAMA (mis. sama-sama paket/detik) dan syarat stabilitas rho = lambda/mu < 1! Ingat beda IntServ (per-flow, RSVP) vs DiffServ (per-class, DSCP)."
    }
  ],
  "checklist": [
    "Membedakan Datagram vs Virtual Circuit serta menjalankan manual algoritma Dijkstra dan Bellman-Ford.",
    "Menghitung subnetting IPv4 Classful, CIDR (/n), VLSM (urut dari kebutuhan host terbesar), dan Supernetting.",
    "Melakukan kompresi alamat IPv6 (leading zero & satu kali `::`) serta membedakan mekanisme TCP vs UDP.",
    "Menjelaskan proses DHCP (DORA), NAT/PAT, Mobile IP, serta port protokol DNS, HTTP/HTTPS, FTP, SMTP/POP3/IMAP.",
    "Membedakan ATM (sel 53B), Overlay vs Peer, MPLS (LER/LSR/LSP/FEC), RSVP (receiver-initiated), RIPv2, dan OSPF.",
    "Membedakan kriptografi simetris vs asimetris, IPSec AH vs ESP, SSL/TLS, Firewall, dan IDS/IPS.",
    "Menghitung antrian M/M/1 (rho, N, N_q, T, W) serta membedakan Leaky vs Token Bucket, IntServ vs DiffServ, dan SNMP/FCAPS."
  ]
};
