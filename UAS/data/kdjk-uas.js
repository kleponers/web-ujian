window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.kdjk = {
  packages: [
    {
      id: 'kdjk-uas-p1',
      title: 'Paket 1: Simulasi UAS KDJK (P9–P12)',
      subtitle: 'Packet-Switching, IPv4/IPv6, CIDR/VLSM, TCP/UDP, DHCP/NAT/Aplikasi · 17 PG + 5 B/S + 3 Isian · 40 Menit',
      durationSec: 2400,
      questions: [
        {
          id: 1,
          type: 'pg',
          bab: '09',
          points: 4,
          q: 'Manakah pernyataan yang paling tepat membedakan jaringan Packet-Switching tipe Datagram dengan Virtual Circuit (VC)?',
          options: [
            'Datagram memerlukan fase call setup sebelum pengiriman, sedangkan Virtual Circuit langsung mengirim paket tanpa setup.',
            'Setiap paket Datagram membawa alamat tujuan lengkap dan dirutekan secara independen, sedangkan paket VC memakai label VCI lokal dan mengikuti jalur logis yang sama.',
            'Datagram menjamin semua paket tiba secara berurutan di tujuan, sedangkan Virtual Circuit dapat mengantarkan paket secara acak.',
            'Kegagalan satu router pada jaringan Datagram langsung memutus seluruh sesi komunikasi, sedangkan pada Virtual Circuit rute dialihkan otomatis tanpa membangun ulang koneksi.'
          ],
          answer: 1,
          explain: 'Pada jaringan Datagram (connectionless, seperti IP), setiap paket membawa alamat tujuan lengkap dan dirutekan secara independen per hop sehingga rute bisa berbeda dan toleran terhadap kegagalan router. Sebaliknya, jaringan Virtual Circuit (connection-oriented, seperti ATM atau Frame Relay) melakukan call setup terlebih dahulu, memakai Virtual Circuit Identifier (VCI) lokal, dan mengirim seluruh paket sesi melewati jalur logis yang sama sehingga urutan terjaga.',
          optionExplain: [
            'Salah. Ini terbalik: jaringan Virtual Circuit yang memerlukan fase connection setup sebelum transfer data, sedangkan Datagram langsung mengirim paket tanpa setup.',
            'Benar. Datagram membawa alamat tujuan penuh dan setiap paket dirutekan independen, sementara VC memakai VCI pendek dan semua paket mengikuti satu jalur logis yang sama.',
            'Salah. Pada jaringan Datagram paket dapat tiba tidak berurutan karena mengambil jalur berbeda, sedangkan Virtual Circuit menjaga urutan kedatangan paket.',
            'Salah. Datagram justru memiliki toleransi kegagalan tinggi karena paket berikutnya bisa memilih rute alternatif, sedangkan pada VC kegagalan satu node/link memutus koneksi dan memerlukan setup ulang.'
          ]
        },
        {
          id: 2,
          type: 'pg',
          bab: '09',
          points: 4,
          q: 'Dalam arsitektur routing Internet, bagaimana perbedaan antara IP Forwarding, Routing Algorithm, serta protokol IGP dan EGP?',
          options: [
            'IP Forwarding berjalan di user-level untuk membangun tabel routing, sedangkan Routing Algorithm berjalan di OS kernel untuk meneruskan paket.',
            'IGP seperti BGP digunakan untuk routing di dalam satu Autonomous System, sedangkan EGP seperti OSPF digunakan antar Autonomous System.',
            'IP Forwarding adalah aksi lokal di OS kernel untuk memindahkan paket antar-interface memakai tabel routing, sedangkan Routing Algorithm di user-level membangun tabel tersebut; IGP bekerja di dalam satu AS (RIP/OSPF) dan EGP bekerja antar AS (BGP).',
            'Host tidak memiliki tabel routing sama sekali karena tabel routing hanya dimiliki oleh border router antar Autonomous System.'
          ],
          answer: 2,
          explain: 'Routing IP terdiri dari dua fungsi utama: IP Forwarding (di OS kernel, aksi lokal memindahkan paket dari input interface ke output interface berdasar tabel routing secara hop-by-hop) dan Routing Algorithm (di user-level, membangun serta memperbarui tabel routing). Di dalam satu Autonomous System (misalnya IPB dengan ASN 17553) dipakai IGP (Interior Gateway Protocol) seperti RIP dan OSPF, sedangkan antar-AS dipakai EGP (Exterior Gateway Protocol) seperti BGP.',
          optionExplain: [
            'Salah. Posisinya terbalik: IP Forwarding dijalankan di OS kernel agar cepat per paket, sedangkan Routing Algorithm dijalankan di user-level process.',
            'Salah. Contoh protokolnya tertukar: BGP adalah EGP (antar-AS), sedangkan OSPF dan RIP adalah IGP (di dalam satu AS).',
            'Benar. Forwarding terjadi di kernel per hop, routing algorithm di user-level membangun tabel, IGP (RIP/OSPF) beroperasi intra-AS, dan EGP (BGP) beroperasi inter-AS.',
            'Salah. Baik host maupun router memiliki tabel routing, hanya saja host tidak melakukan penerusan (forwarding) paket antar-interface seperti router.'
          ]
        },
        {
          id: 3,
          type: 'pg',
          bab: '09',
          points: 4,
          q: 'Mengapa algoritma Link State (Dijkstra) pada OSPF lebih tahan terhadap masalah count-to-infinity dibandingkan algoritma Distance Vector (Bellman-Ford) pada RIP?',
          options: [
            'Karena Dijkstra hanya bertukar tabel jarak dengan tetangga langsung sehingga trafik update lebih kecil.',
            'Karena setiap router pada Link State memiliki peta topologi lengkap jaringan (LSDB) melalui flooding sehingga menghitung jalur terpendek secara mandiri tanpa bergantung pada rumor tetangga.',
            'Karena Bellman-Ford membatasi jaringan hanya boleh memiliki maksimal 2 router dalam satu domain.',
            'Karena Dijkstra tidak menggunakan bobot biaya link dan selalu memilih jalur dengan jumlah hop paling sedikit.'
          ],
          answer: 1,
          explain: 'Distance Vector (Bellman-Ford) bekerja secara "routing by rumor", yakni hanya menerima vektor jarak dari tetangga langsung sehingga ketika suatu link putus bisa terjadi routing loop dan count-to-infinity. Sebaliknya, Link State (Dijkstra) menyebarkan status link ke seluruh router (flooding) sehingga tiap node punya peta topologi lengkap (LSDB) dan menghitung pohon jalur terpendek secara independen dan cepat konvergen.',
          optionExplain: [
            'Salah. Bertukar tabel jarak hanya dengan tetangga langsung adalah karakteristik Distance Vector (Bellman-Ford), bukan Link State (Dijkstra).',
            'Benar. Dengan peta topologi utuh (LSDB) di tiap router, perubahan link langsung diketahui semua node dan rute baru dihitung mandiri tanpa loop count-to-infinity.',
            'Salah. Bellman-Ford tidak membatasi jumlah router menjadi 2; pada RIP batas metriknya adalah 15 hop, bukan jumlah router 2.',
            'Salah. Dijkstra justru menggunakan bobot biaya (cost) pada setiap link (pada OSPF berbasis bandwidth), bukan sekadar jumlah hop.'
          ]
        },
        {
          id: 4,
          type: 'pg',
          bab: '09',
          points: 4,
          q: 'Pada manajemen trafik tingkat paket (Leon-Garcia), apa tujuan utama penggunaan mekanisme RED (Random Early Detection) dibandingkan antrian Tail-Drop biasa?',
          options: [
            'Menjatuhkan paket secara probabilistik berdasarkan rata-rata panjang antrian sebelum buffer penuh agar mencegah TCP Global Synchronization.',
            'Memastikan aliran dengan prioritas rendah selalu mendapatkan bandwidth lebih besar daripada aliran prioritas tinggi.',
            'Menghapus kebutuhan algoritma penjadwalan WFQ karena semua paket langsung dikirim tanpa antrian.',
            'Memblokir seluruh paket UDP agar hanya paket TCP yang boleh melewati router.'
          ],
          answer: 0,
          explain: 'RED (Random Early Detection) memantau average queue length terhadap ambang min_th dan max_th. Saat rata-rata antrian berada di antara kedua ambang tersebut, RED menjatuhkan paket secara probabilistik untuk memberi sinyal kongesti lebih dini ke sebagian pengirim TCP secara acak. Ini mencegah TCP Global Synchronization (semua pengirim TCP memangkas cwnd bersamaan seperti yang terjadi saat buffer penuh pada tail-drop).',
          optionExplain: [
            'Benar. RED menjatuhkan paket lebih dini secara probabilistik berdasarkan rata-rata antrian untuk menghindari TCP Global Synchronization.',
            'Salah. RED adalah mekanisme Active Queue Management (drop policy), bukan skema yang memberi bandwidth lebih besar ke prioritas rendah.',
            'Salah. RED tidak menghilangkan antrian maupun menggantikan scheduling seperti WFQ; keduanya saling melengkapi dalam pengelolaan antrian.',
            'Salah. RED tidak memblokir seluruh paket UDP; keputusan drop didasarkan pada rata-rata panjang antrian dan probabilitas.'
          ]
        },
        {
          id: 5,
          type: 'pg',
          bab: '10',
          points: 4,
          q: 'Manakah pernyataan yang benar mengenai struktur dan field pada header IPv4 standar?',
          options: [
            'Ukuran header IPv4 selalu tetap 40 byte tanpa dukungan field Options.',
            'Field Header Checksum memeriksa keutuhan header sekaligus seluruh payload data dan tidak pernah diubah oleh router perantara.',
            'Ukuran minimum header IPv4 adalah 20 byte, field Protocol bernilai 6 untuk TCP dan 17 untuk UDP, serta Header Checksum harus dihitung ulang di setiap router karena nilai TTL berkurang.',
            'Field TTL (Time to Live) menyatakan batas waktu hidup paket dalam satuan jam sejak dikirim oleh host sumber.'
          ],
          answer: 2,
          explain: 'Header IPv4 memiliki ukuran minimum 20 byte (maksimum 60 byte jika ada Options). Field Protocol mengidentifikasi protokol layer atas (1 = ICMP, 6 = TCP, 17 = UDP). Karena setiap router mengurangi nilai TTL sebesar 1 untuk mencegah paket berputar selamanya, Header Checksum (yang hanya melindungi header, bukan payload) wajib dihitung ulang di setiap hop.',
          optionExplain: [
            'Salah. Header berukuran tetap 40 byte tanpa options adalah karakteristik header dasar IPv6, bukan IPv4.',
            'Salah. Header Checksum IPv4 hanya memeriksa header (tidak termasuk payload) dan wajib dihitung ulang di tiap router karena field TTL berubah.',
            'Benar. Header IPv4 minimal 20 byte, Protocol 6=TCP dan 17=UDP (1=ICMP), dan checksum header dihitung ulang di tiap router akibat pengurangan TTL.',
            'Salah. Dalam praktik jaringan IP modern, TTL berfungsi sebagai hop count limit yang dikurangi 1 di setiap router, bukan hitungan jam.'
          ]
        },
        {
          id: 6,
          type: 'pg',
          bab: '10',
          points: 4,
          q: 'Sebuah paket IPv4 membawa 600 byte data (payload) dengan header standar 20 byte harus melewati jaringan dengan MTU 200 byte. Berapakah jumlah fragmen yang terbentuk dan nilai Fragment Offset serta flag MF pada fragmen terakhir?',
          options: [
            '3 fragmen; Fragment Offset terakhir = 44; MF = 0',
            '4 fragmen; Fragment Offset terakhir = 66; MF = 0',
            '4 fragmen; Fragment Offset terakhir = 528; MF = 0',
            '4 fragmen; Fragment Offset terakhir = 66; MF = 1'
          ],
          answer: 1,
          explain: 'Dengan MTU 200 byte dan header 20 byte, ruang payload maksimum adalah 180 byte. Karena payload fragmen non-terakhir wajib kelipatan 8 byte, ukuran payload per fragmen = floor(180 / 8) * 8 = 22 * 8 = 176 byte. Pembagian 600 byte: Fragmen 1 = 176 B (offset 0, MF=1), Fragmen 2 = 176 B (offset 176/8 = 22, MF=1), Fragmen 3 = 176 B (offset 352/8 = 44, MF=1), Fragmen 4 = sisa 72 B (offset 528/8 = 66, MF=0).',
          optionExplain: [
            'Salah. 3 fragmen hanya menampung 3 x 176 = 528 byte, masih tersisa 72 byte sehingga dibutuhkan fragmen ke-4.',
            'Benar. Terbentuk 4 fragmen dengan ukuran payload 176, 176, 176, dan 72 byte; offset fragmen ke-4 adalah 528 / 8 = 66 dengan MF = 0.',
            'Salah. Angka 528 adalah posisi dalam satuan byte, sedangkan field Fragment Offset IPv4 dinyatakan dalam satuan kelipatan 8 byte (528 / 8 = 66).',
            'Salah. Fragmen terakhir selalu memiliki flag More Fragments (MF) bernilai 0 sebagai penanda akhir paket, bukan 1.'
          ]
        },
        {
          id: 7,
          type: 'pg',
          bab: '10',
          points: 4,
          q: 'Di antara daftar alamat IPv4 berikut, manakah yang merupakan alamat IP Publik (BUKAN alamat Private RFC 1918 dan BUKAN Loopback)?',
          options: [
            '10.250.14.8',
            '172.24.10.5',
            '172.32.1.10',
            '192.168.100.1'
          ],
          answer: 2,
          explain: 'Rentang alamat Private IPv4 menurut RFC 1918 adalah 10.0.0.0/8 (10.0.0.0 – 10.255.255.255), 172.16.0.0/12 (172.16.0.0 – 172.31.255.255), dan 192.168.0.0/16 (192.168.0.0 – 192.168.255.255). Alamat 172.32.1.10 berada di luar batas 172.31.255.255 sehingga termasuk alamat IP Publik.',
          optionExplain: [
            'Salah. 10.250.14.8 berada di dalam blok Private Kelas A (10.0.0.0/8).',
            'Salah. 172.24.10.5 berada di dalam blok Private 172.16.0.0/12 (rentang oktet kedua 16 sampai 31).',
            'Benar. Rentang private blok 172 hanya sampai 172.31.255.255, sehingga 172.32.1.10 adalah alamat IP Publik.',
            'Salah. 192.168.100.1 berada di dalam blok Private 192.168.0.0/16.'
          ]
        },
        {
          id: 8,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Diketahui sebuah host memiliki alamat IP 192.168.10.75/26. Manakah Network Address dan Broadcast Address yang benar untuk subnet host tersebut?',
          options: [
            'Network: 192.168.10.0 dan Broadcast: 192.168.10.255',
            'Network: 192.168.10.64 dan Broadcast: 192.168.10.127',
            'Network: 192.168.10.64 dan Broadcast: 192.168.10.128',
            'Network: 192.168.10.32 dan Broadcast: 192.168.10.95'
          ],
          answer: 1,
          explain: 'Prefix /26 berarti tersisa 32 - 26 = 6 bit host, sehingga ukuran blok (block size) adalah 2^6 = 64. Daftar subnet pada oktet ke-4 adalah 0–63, 64–127, 128–191, dan 192–255. Karena 75 berada pada rentang 64–127, Network Address-nya adalah 192.168.10.64 dan Broadcast Address-nya adalah 192.168.10.127.',
          optionExplain: [
            'Salah. Rentang 0 sampai 255 adalah milik prefix /24, bukan /26.',
            'Benar. Dengan block size 64, angka 75 masuk blok kedua yaitu 192.168.10.64 (Network) hingga 192.168.10.127 (Broadcast).',
            'Salah. 192.168.10.128 adalah Network Address milik subnet berikutnya, bukan Broadcast Address subnet 64.',
            'Salah. Kelipatan blok /26 adalah 64 (0, 64, 128, 192), bukan kelipatan 32.'
          ]
        },
        {
          id: 9,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Dalam perancangan subnetting menggunakan VLSM (Variable Length Subnet Mask) untuk tiga departemen dengan kebutuhan 50 host, 31 host, dan 12 host, manakah aturan urutan alokasi dan prefix paling efisien untuk departemen 31 host?',
          options: [
            'Alokasi dimulai dari kebutuhan host terkecil dahulu; untuk 31 host cukup memakai /27.',
            'Alokasi dimulai dari kebutuhan host terbesar dahulu; untuk 31 host cukup memakai /27.',
            'Alokasi dimulai dari kebutuhan host terbesar dahulu; untuk 31 host wajib memakai /26.',
            'Alokasi dapat dilakukan dalam urutan acak; untuk 31 host wajib memakai /25.'
          ],
          answer: 2,
          explain: 'Pada VLSM, alokasi wajib dimulai dari subnet dengan kebutuhan host TERBESAR ke terkecil agar setiap blok subnet tetap aligned pada kelipatan block size-nya dan tidak tumpang tindih. Untuk 31 host, prefix /27 hanya menyediakan 2^5 - 2 = 30 usable host (kurang 1), sehingga wajib menggunakan /26 yang menyediakan 2^6 - 2 = 62 usable host.',
          optionExplain: [
            'Salah. Mengurutkan dari terkecil dapat menyebabkan misalignment alamat blok, dan /27 hanya memuat 30 usable host (tidak cukup untuk 31 host).',
            'Salah. Urutan terbesar ke terkecil sudah benar, tetapi /27 hanya memiliki 30 usable host sehingga kurang 1 alamat untuk 31 host.',
            'Benar. VLSM selalu mengurutkan dari kebutuhan terbesar ke terkecil, dan 31 host membutuhkan /26 (62 usable host) karena /27 hanya cukup untuk 30 host.',
            'Salah. Urutan acak berisiko menyebabkan overlap alamat, dan /25 (126 usable host) terlalu boros dibanding /26.'
          ]
        },
        {
          id: 10,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Sebuah ISP ingin melakukan supernetting (route aggregation) terhadap empat blok jaringan berurutan: 192.168.16.0/24, 192.168.17.0/24, 192.168.18.0/24, dan 192.168.19.0/24. Prefix ringkasan yang paling tepat adalah ...',
          options: [
            '192.168.16.0/23',
            '192.168.16.0/22',
            '192.168.16.0/21',
            '192.168.16.0/20'
          ],
          answer: 1,
          explain: 'Perhatikan oktet ketiga dalam biner: 16 = 00010000, 17 = 00010001, 18 = 00010010, 19 = 00010011. Keenam bit paling kiri pada oktet ketiga identik (000100) dan hanya 2 bit terakhir yang berubah untuk 4 blok (2^2 = 4). Jadi panjang prefix gabungan = 16 + 6 = 22, yaitu 192.168.16.0/22.',
          optionExplain: [
            'Salah. Prefix /23 hanya menggabungkan 2 blok /24 (192.168.16.0 dan 192.168.17.0), belum mencakup 18 dan 19.',
            'Benar. Menggabungkan 4 blok /24 yang aligned (kelipatan 4 mulai dari 16) mengurangi panjang prefix sebanyak 2 bit menjadi 192.168.16.0/22.',
            'Salah. Prefix /21 mencakup 8 blok /24 (16 sampai 23), terlalu lebar sehingga ikut mencakup jaringan 20–23 yang tidak termasuk.',
            'Salah. Prefix /20 mencakup 16 blok /24 (16 sampai 31), jauh melebihi 4 blok yang diminta.'
          ]
        },
        {
          id: 11,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Tabel routing sebuah router berisi empat entri: (A) 10.1.0.0/16, (B) 10.1.4.0/22, (C) 10.1.5.0/24, dan (D) 0.0.0.0/0. Jika datang paket menuju alamat 10.1.5.20, entri mana yang dipilih router berdasarkan aturan Longest Prefix Match?',
          options: [
            'Entri (A) 10.1.0.0/16 karena memiliki ruang alamat paling luas.',
            'Entri (B) 10.1.4.0/22 karena berada tepat di tengah rentang prefix.',
            'Entri (C) 10.1.5.0/24 karena cocok dengan alamat tujuan dan memiliki panjang prefix paling spesifik (/24).',
            'Entri (D) 0.0.0.0/0 karena merupakan default route yang selalu dicek pertama kali.'
          ],
          answer: 2,
          explain: 'Alamat 10.1.5.20 cocok dengan keempat entri tersebut (karena /22 dari 10.1.4.0 mencakup 10.1.4.0 – 10.1.7.255). Sesuai aturan Longest Prefix Match pada CIDR, router selalu memilih entri yang cocok dengan jumlah bit prefix (/n) paling panjang/spesifik, yaitu 10.1.5.0/24.',
          optionExplain: [
            'Salah. Router justru memilih prefix paling spesifik (terpanjang), bukan yang paling luas (/16).',
            'Salah. Meskipun 10.1.5.20 termasuk dalam 10.1.4.0/22, panjang prefix /22 masih kalah spesifik dibanding /24.',
            'Benar. Entri 10.1.5.0/24 cocok dengan 10.1.5.20 dan memiliki panjang prefix terbesar (/24) di antara seluruh entri yang cocok.',
            'Salah. Default route 0.0.0.0/0 memiliki prefix terpendek (/0) sehingga hanya digunakan sebagai pilihan terakhir bila tidak ada rute lain yang cocok.'
          ]
        },
        {
          id: 12,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Manakah bentuk kompresi yang PALING VALID untuk alamat IPv6 2001:0db8:0000:0000:0000:ff00:0042:8329?',
          options: [
            '2001:db8::ff:42:8329',
            '2001:db8::ff00:42:8329',
            '2001:db8:0:0:0:ff00::42:8329',
            '2001:db8::0:ff00:0042:8329'
          ],
          answer: 1,
          explain: 'Aturan kompresi IPv6 ada dua: (1) hapus angka nol di depan (leading zeros) tiap blok 16-bit tanpa menghapus nol di belakang (trailing zeros), sehingga 0db8 -> db8, ff00 tetap ff00, dan 0042 -> 42; (2) ganti satu rangkaian blok 0000 terpanjang dengan :: (hanya boleh sekali). Hasilnya adalah 2001:db8::ff00:42:8329.',
          optionExplain: [
            'Salah. Blok ff00 diubah menjadi ff, padahal nol di belakang (trailing zeros) tidak boleh dihapus karena mengubah nilai heksadesimal dari ff00 menjadi 00ff.',
            'Benar. Leading zeros dihapus (0db8 -> db8, 0042 -> 42), trailing zeros dipertahankan (ff00), dan tiga blok 0000 berurutan diganti satu kali dengan ::.',
            'Salah. Pemakaian :: di antara ff00 dan 42 tidak valid karena tidak ada blok 0000 di posisi tersebut, sementara tiga blok 0 justru tidak dikompresi.',
            'Salah. Kompresi ini tidak optimal karena menyisakan blok :0: dan belum menghapus leading zeros pada blok 0042.'
          ]
        },
        {
          id: 13,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Manakah pernyataan yang paling tepat mengenai perbedaan protokol TCP dan UDP pada Transport Layer?',
          options: [
            'UDP menggunakan 3-way handshake (SYN, SYN-ACK, ACK) sebelum mengirim data dan memiliki ukuran header minimum 20 byte.',
            'TCP adalah protokol connectionless dengan header 8 byte yang cocok untuk DNS dan streaming suara real-time.',
            'TCP adalah protokol connection-oriented dan reliable yang membuka koneksi dengan 3-way handshake (SYN, SYN-ACK, ACK) serta menjaga state TIME_WAIT 2 MSL saat penutupan, sedangkan UDP bersifat connectionless dengan header ringan 8 byte.',
            'Baik TCP maupun UDP sama-sama tidak mendukung flow control maupun retransmisi segmen yang hilang.'
          ],
          answer: 2,
          explain: 'TCP (Protocol 6) bersifat connection-oriented, reliable, memakai header minimum 20 byte, membuka koneksi lewat 3-way handshake (SYN -> SYN-ACK -> ACK), menyediakan flow control (rwnd) dan congestion control (cwnd), serta menahan status TIME_WAIT selama 2 MSL agar segmen lama tidak mencemari koneksi baru. UDP (Protocol 17) bersifat connectionless dengan header tetap 8 byte tanpa retransmisi sehingga ideal untuk DNS, DHCP, dan VoIP.',
          optionExplain: [
            'Salah. 3-way handshake dan header minimum 20 byte adalah milik TCP, bukan UDP.',
            'Salah. Karakteristik connectionless berheader 8 byte untuk DNS/streaming adalah milik UDP, bukan TCP.',
            'Benar. Pernyataan ini tepat membedakan TCP (connection-oriented, 3-way handshake, TIME_WAIT 2 MSL) dan UDP (connectionless, header 8 byte).',
            'Salah. TCP justru menyediakan flow control, congestion control, dan retransmisi otomatis; hanya UDP yang tidak menyediakannya.'
          ]
        },
        {
          id: 14,
          type: 'pg',
          bab: '11',
          points: 4,
          q: 'Bagaimana perilaku Congestion Window (cwnd) pada mekanisme TCP Congestion Control selama fase Slow Start dan Congestion Avoidance (AIMD)?',
          options: [
            'Pada Slow Start cwnd tumbuh linear (+1 MSS per RTT), sedangkan pada Congestion Avoidance cwnd tumbuh eksponensial (berlipat ganda setiap RTT).',
            'Pada Slow Start cwnd tumbuh eksponensial (berlipat ganda setiap RTT hingga mencapai ssthresh), lalu pada Congestion Avoidance tumbuh linear (+1 MSS per RTT) dan dipotong setengah (multiplicative decrease) saat kongesti terdeteksi.',
            'Pada kedua fase, cwnd selalu dijaga konstan sebesar 1 MSS agar tidak pernah terjadi packet loss.',
            'Saat terjadi kongesti, TCP menggandakan nilai cwnd agar data segera terkirim sebelum timeout.'
          ],
          answer: 1,
          explain: 'Pada TCP Congestion Control, fase Slow Start menaikkan cwnd secara eksponensial (bertambah 1 MSS tiap ACK yang diterima sehingga menjadi 2x lipat tiap RTT) hingga mencapai ssthresh. Setelah itu masuk fase Congestion Avoidance menggunakan prinsip AIMD (Additive Increase Multiplicative Decrease): cwnd naik linear (+1 MSS per RTT) dan turun multiplikatif (dibagi 2) ketika kongesti terdeteksi agar tercapai keadilan (fairness) antar aliran.',
          optionExplain: [
            'Salah. Pertumbuhannya tertukar: Slow Start justru bertumbuh eksponensial tiap RTT, sedangkan Congestion Avoidance bertumbuh linear.',
            'Benar. Slow Start menggandakan cwnd tiap RTT sampai ssthresh, lalu AIMD menaikkan secara linear dan memangkas setengah saat kongesti.',
            'Salah. Jika cwnd selalu 1 MSS, utilisasi link akan sangat rendah dan mekanisme kontrol kongesti tidak beradaptasi terhadap kapasitas jaringan.',
            'Salah. Menggandakan cwnd saat kongesti justru akan memperparah kemacetan jaringan; TCP harus menurunkan cwnd.'
          ]
        },
        {
          id: 15,
          type: 'pg',
          bab: '12',
          points: 4,
          q: 'Sebuah laptop baru terhubung ke jaringan Wi-Fi kampus dan belum memiliki alamat IP. Pesan pertama apa yang dikirim klien dalam proses DHCP dan bagaimana cara pengirimannya?',
          options: [
            'DHCP Request dikirim secara unicast ke alamat IP default gateway.',
            'DHCP Offer dikirim secara multicast oleh klien ke seluruh switch.',
            'DHCP Discover dikirim secara broadcast (255.255.255.255) melalui UDP port 67 untuk mencari DHCP Server yang tersedia.',
            'DHCP Acknowledge dikirim secara unicast oleh klien untuk mengonfirmasi lease time.'
          ],
          answer: 2,
          explain: 'Proses DHCP mengikuti urutan DORA: Discover -> Offer -> Request -> Acknowledge. Karena klien belum punya alamat IP dan belum tahu alamat IP DHCP server, tahap pertama klien mengirim DHCP Discover secara broadcast (tujuan 255.255.255.255, UDP port tujuan 67, port sumber 68).',
          optionExplain: [
            'Salah. DHCP Request adalah tahap ketiga (setelah menerima Offer), bukan tahap pertama.',
            'Salah. DHCP Offer dikirim oleh DHCP Server sebagai balasan atas Discover, bukan dikirim oleh klien.',
            'Benar. Klien memulai DORA dengan mengirim DHCP Discover secara broadcast ke UDP port 67 untuk menemukan DHCP Server.',
            'Salah. DHCP Acknowledge adalah tahap keempat yang dikirim oleh DHCP Server untuk mengesahkan pemakaian IP, bukan oleh klien.'
          ]
        },
        {
          id: 16,
          type: 'pg',
          bab: '12',
          points: 4,
          q: 'Sebuah kantor kecil memiliki 50 komputer ber-IP Private (192.168.1.0/24) tetapi hanya mendapat 1 alamat IP Public dari ISP. Teknologi apa yang memungkinkan seluruh 50 komputer mengakses Internet secara bersamaan?',
          options: [
            'Static NAT 1-to-1',
            'PAT (Port Address Translation / Overload NAT)',
            'ARP (Address Resolution Protocol)',
            'Loopback Translation'
          ],
          answer: 1,
          explain: 'PAT (Port Address Translation), yang juga disebut Overload NAT atau NAPT, memetakan banyak pasangan (IP Private, Port sumber) ke satu alamat IP Public yang sama dengan membedakannya melalui nomor port unik pada tabel translasi router NAT.',
          optionExplain: [
            'Salah. Static NAT 1-to-1 membutuhkan 1 alamat IP Public khusus untuk setiap 1 alamat IP Private, sehingga 50 komputer akan butuh 50 IP Public.',
            'Benar. PAT (Overload NAT) memungkinkan banyak host private berbagi satu IP public bersamaan dengan pembeda nomor port.',
            'Salah. ARP hanya menerjemahkan alamat IP ke alamat MAC pada jaringan lokal (Layer 2), tidak menerjemahkan IP Private ke IP Public.',
            'Salah. Tidak ada teknologi bernama Loopback Translation untuk berbagi IP Public ke Internet.'
          ]
        },
        {
          id: 17,
          type: 'pg',
          bab: '12',
          points: 4,
          q: 'Pasangan protokol aplikasi Internet, protokol transport, dan nomor port standar manakah yang SELURUHNYA tepat?',
          options: [
            'FTP kontrol = UDP 21, TFTP = TCP 69, HTTPS = TCP 443',
            'DNS = UDP/TCP 53, FTP = TCP 20 (data) & 21 (kontrol), SMTP = TCP 25, IMAP = TCP 143',
            'HTTP = UDP 80, POP3 = TCP 25, SMTP = TCP 110',
            'DHCP = TCP 67/68, FTP = UDP 20/21, IMAP = UDP 143'
          ],
          answer: 1,
          explain: 'Nomor port standar yang wajib dikuasai di KDJK: DNS (UDP/TCP 53), HTTP (TCP 80), HTTPS (TCP 443), FTP (TCP 20 untuk data dan TCP 21 untuk kontrol), TFTP (UDP 69), SMTP untuk kirim email (TCP 25), POP3 (TCP 110), dan IMAP (TCP 143).',
          optionExplain: [
            'Salah. FTP menggunakan TCP (bukan UDP), sedangkan TFTP menggunakan UDP port 69 (bukan TCP).',
            'Benar. Semua pasangan protokol transport dan port standar tersebut akurat: DNS 53, FTP TCP 20/21, SMTP TCP 25, dan IMAP TCP 143.',
            'Salah. HTTP menggunakan TCP 80 (bukan UDP), serta port POP3 (110) dan SMTP (25) tertukar.',
            'Salah. DHCP memakai UDP 67/68 (bukan TCP), FTP memakai TCP (bukan UDP), dan IMAP memakai TCP 143 (bukan UDP).'
          ]
        },
        {
          id: 18,
          type: 'bs',
          bab: '09',
          points: 4,
          q: 'Pada jaringan Packet-Switching tipe Datagram seperti IP, router membangun jalur tetap melalui fase call setup sebelum mengirimkan paket pertama sehingga semua paket dijamin tiba secara berurutan.',
          answer: false,
          explain: 'Pernyataan tersebut salah. Jaringan Datagram (IP) bersifat connectionless sehingga tidak ada fase call setup. Setiap paket dirutekan secara independen dan dapat melewati jalur berbeda, akibatnya paket bisa tiba tidak berurutan. Mekanisme call setup dan jaminan urutan merupakan ciri jaringan Virtual Circuit (VC).',
          optionExplain: {
            true: 'Salah. Pernyataan ini menggambarkan jaringan Virtual Circuit (connection-oriented), bukan jaringan Datagram (connectionless) seperti IP.',
            false: 'Benar. Jaringan Datagram tidak melakukan call setup dan tidak menjamin urutan kedatangan paket di lapisan jaringan.'
          }
        },
        {
          id: 19,
          type: 'bs',
          bab: '10',
          points: 4,
          q: 'Pada IPv4, router perantara yang melakukan fragmentasi paket juga bertanggung jawab melakukan perakitan ulang (reassembly) fragmen sebelum meneruskannya ke router berikutnya.',
          answer: false,
          explain: 'Pernyataan tersebut salah. Pada IPv4, router perantara boleh memecah paket menjadi fragmen jika ukurannya melebihi MTU, tetapi reassembly HANYA dilakukan di host tujuan akhir (destination host) karena tiap fragmen bisa menempuh rute berbeda menuju tujuan.',
          optionExplain: {
            true: 'Salah. Router perantara tidak melakukan reassembly karena fragmen dari satu paket belum tentu melewati router yang sama di hop berikutnya.',
            false: 'Benar. Reassembly fragmen IPv4 hanya dilakukan satu kali di host tujuan akhir, bukan di router perantara.'
          }
        },
        {
          id: 20,
          type: 'bs',
          bab: '11',
          points: 4,
          q: 'Pada aturan kompresi alamat IPv6, tanda titik dua ganda (::) hanya boleh digunakan paling banyak satu kali dalam satu alamat agar jumlah blok nol yang disingkat tidak ambigu.',
          answer: true,
          explain: 'Pernyataan tersebut benar. Jika tanda :: muncul lebih dari satu kali dalam satu alamat IPv6 128-bit (8 blok), penerima tidak dapat menentukan secara pasti berapa banyak blok 0000 yang diwakili oleh masing-masing ::.',
          optionExplain: {
            true: 'Benar. Penggunaan :: dibatasi maksimal satu kali per alamat IPv6 supaya ekspansi kembali ke 8 blok 16-bit bersifat tunggal dan tidak ambigu.',
            false: 'Salah. Menggunakan :: lebih dari satu kali dalam satu alamat IPv6 melanggar standar karena membuat panjang masing-masing deretan nol tidak bisa diketahui.'
          }
        },
        {
          id: 21,
          type: 'bs',
          bab: '12',
          points: 4,
          q: 'Dalam mekanisme Mobile IP, Home Agent (HA) di jaringan asal bertugas menerima paket yang ditujukan ke alamat permanen mobile node lalu meneruskannya melalui tunnel ke Care-of Address (CoA) di jaringan kunjungan.',
          answer: true,
          explain: 'Pernyataan tersebut benar. Ketika perangkat berpindah ke jaringan asing (foreign network), perangkat memperoleh Care-of Address (CoA) melalui Foreign Agent (FA) dan mendaftarkannya ke Home Agent (HA). HA kemudian mencegat paket yang menuju alamat permanen mobile node dan mengirimkannya lewat tunnel ke CoA.',
          optionExplain: {
            true: 'Benar. Itulah alur utama Mobile IP: HA menerima paket untuk alamat permanen lalu melakukan tunneling menuju CoA di jaringan asing.',
            false: 'Salah. HA memang berperan sebagai perantara di jaringan asal yang meneruskan paket lewat tunnel ke CoA agar komunikasi tidak terputus saat berpindah jaringan.'
          }
        },
        {
          id: 22,
          type: 'bs',
          bab: '12',
          points: 4,
          q: 'Protokol POP3 (TCP port 110) digunakan untuk mengirim email keluar antar mail server, sedangkan SMTP (TCP port 25) digunakan oleh klien untuk mengunduh email dari kotak masuk.',
          answer: false,
          explain: 'Pernyataan tersebut salah karena fungsinya terbalik. SMTP (Simple Mail Transfer Protocol, TCP port 25) digunakan untuk mengirim (push) email dari klien ke server maupun antar mail server, sedangkan POP3 (TCP port 110) dan IMAP (TCP port 143) digunakan klien untuk mengambil/membaca (pull) email dari mail server.',
          optionExplain: {
            true: 'Salah. Fungsi POP3 dan SMTP tertukar: SMTP bertugas mengirim email, bukan mengunduh dari kotak masuk.',
            false: 'Benar. SMTP (port 25) adalah protokol pengiriman email, sedangkan POP3 (port 110) dan IMAP (port 143) adalah protokol pengambilan email oleh klien.'
          }
        },
        {
          id: 23,
          type: 'isian',
          bab: '11',
          points: 4,
          q: 'Berapakah jumlah alamat host yang dapat digunakan (usable host) pada sebuah subnet IPv4 dengan prefix /27? (Tuliskan angkanya saja)',
          accepted: ['30', '30 host', '30 alamat'],
          displayAnswer: '30',
          explain: 'Prefix /27 menyisakan 32 - 27 = 5 bit untuk bagian host. Total alamat dalam subnet adalah 2^5 = 32. Setelah dikurangi 2 alamat khusus (Network Address dan Broadcast Address), jumlah usable host adalah 32 - 2 = 30.',
          wrongTraps: [
            'Menjawab 32: lupa mengurangi 2 alamat yang dicadangkan untuk Network Address dan Broadcast Address.',
            'Menjawab 27 atau 5: tertukar antara panjang prefix (/27) atau jumlah bit host (5) dengan hasil perhitungan 2^5 - 2.'
          ]
        },
        {
          id: 24,
          type: 'isian',
          bab: '10',
          points: 4,
          q: 'Sebuah paket IPv4 membawa payload 1024 byte dan dipecah menjadi 2 fragmen sama besar (masing-masing membawa payload 512 byte). Berapakah nilai field Fragment Offset pada fragmen kedua? (Tuliskan angkanya saja)',
          accepted: ['64'],
          displayAnswer: '64',
          explain: 'Fragmen pertama membawa byte 0 sampai 511 (offset = 0). Fragmen kedua dimulai pada byte ke-512. Karena field Fragment Offset IPv4 dinyatakan dalam satuan kelipatan 8 byte, nilainya adalah 512 / 8 = 64.',
          wrongTraps: [
            'Menjawab 512: memasukkan posisi byte mentah tanpa membaginya dengan satuan 8 byte milik Fragment Offset IPv4.',
            'Menjawab 128: membagi total payload 1024 byte dengan 8, padahal yang dihitung adalah posisi awal fragmen kedua (512 byte).'
          ]
        },
        {
          id: 25,
          type: 'isian',
          bab: '12',
          points: 4,
          q: 'Tuliskan akronim 4 huruf yang menyatakan urutan empat tahap pertukaran pesan klien dan server pada proses perolehan alamat IP di protokol DHCP.',
          accepted: ['dora', 'd-o-r-a', 'd.o.r.a', 'discover offer request acknowledge', 'discover-offer-request-acknowledge'],
          displayAnswer: 'DORA',
          explain: 'Empat tahap standar proses alokasi alamat IP pada DHCP disingkat DORA: Discover (klien broadcast mencari server), Offer (server menawarkan IP), Request (klien meminta IP yang ditawarkan), dan Acknowledge (server mengesahkan IP beserta lease time).',
          wrongTraps: [
            'Menjawab DARO atau DOAR: urutan tahap salah karena klien harus mengirim Request terlebih dahulu sebelum server membalas Acknowledge.',
            'Menjawab DHCP atau CIDR: menuliskan nama protokol/metodenya, bukan akronim empat tahap pesan (DORA).'
          ]
        }
      ]
    },
    {
      id: 'kdjk-uas-p2',
      title: 'Paket 2: Simulasi UAS KDJK (P13–P15 + Leon-Garcia)',
      subtitle: 'ATM/MPLS/RSVP/RIPv2, Security/IPSec/OSPF, QoS/M/M/1/SNMP, Kompresi & Multimedia · 17 PG + 5 B/S + 3 Isian · 40 Menit',
      durationSec: 2400,
      questions: [
        {
          id: 1,
          type: 'pg',
          bab: '13',
          points: 4,
          q: 'Pada arsitektur ATM (Asynchronous Transfer Mode), bagaimana struktur ukuran sel ATM dan lapisan adaptasi AAL manakah yang paling efisien digunakan untuk membawa trafik data IP?',
          options: [
            'Sel berukuran variabel hingga 1500 byte; AAL1 paling efisien untuk trafik data IP.',
            'Sel berukuran tetap 53 byte (5 byte header + 48 byte payload); AAL5 (SEAL) paling efisien untuk trafik data IP.',
            'Sel berukuran tetap 64 byte (16 byte header + 48 byte payload); AAL2 paling efisien untuk trafik data IP.',
            'Sel berukuran tetap 53 byte (48 byte header + 5 byte payload); AAL3/4 memiliki overhead paling kecil.'
          ],
          answer: 1,
          explain: 'ATM menggunakan sel berukuran tetap 53 byte yang terdiri dari 5 byte header dan 48 byte payload agar switching perangkat keras berjalan sangat cepat dan delay kecil. Di antara tipe ATM Adaptation Layer (AAL1 untuk CBR, AAL2 untuk VBR real-time, AAL3/4 untuk data dengan overhead besar), AAL5 (Simple and Efficient Adaptation Layer / SEAL) paling efisien dan banyak dipakai untuk membawa paket IP.',
          optionExplain: [
            'Salah. Ukuran variabel hingga 1500 byte adalah frame Ethernet, bukan sel ATM; AAL1 ditujukan untuk trafik Constant Bit Rate (CBR) seperti suara sirkuit.',
            'Benar. Sel ATM selalu 53 byte (5 byte header + 48 byte payload), dan AAL5 (SEAL) dirancang dengan overhead minimal untuk lalu lintas data IP.',
            'Salah. Ukuran sel ATM adalah 53 byte (header 5 byte), bukan 64 byte, dan AAL2 ditujukan untuk trafik VBR sensitif delay (suara/video terkompresi).',
            'Salah. Komposisi header dan payload terbalik (seharusnya 5 byte header dan 48 byte payload), dan AAL3/4 justru memiliki overhead terbesar.'
          ]
        },
        {
          id: 2,
          type: 'pg',
          bab: '13',
          points: 4,
          q: 'Apa perbedaan mendasar antara Overlay Model (seperti Classical IP over ATM / CLIP) dengan Peer Model (seperti MPLS) dalam mengintegrasikan jaringan IP dan jaringan core berkecepatan tinggi?',
          options: [
            'Overlay Model menyatukan bidang kontrol IP dan core menjadi satu protokol tunggal, sedangkan Peer Model memisahkan keduanya.',
            'Overlay Model menjalankan IP di atas jaringan ATM dengan dua bidang kontrol dan skema pengalamatan terpisah (memerlukan resolusi alamat seperti ATM ARP Server), sedangkan Peer Model menggunakan satu bidang kontrol terpadu.',
            'Overlay Model tidak memerlukan router IP sama sekali saat berkomunikasi antar Logical IP Subnetwork (LIS).',
            'Peer Model hanya dapat berjalan di atas kabel koaksial dan tidak mendukung routing Layer 3.'
          ],
          answer: 1,
          explain: 'Pada Overlay Model (CLIP, LANE, NHRP, MPOA), jaringan IP ditumpangkan di atas jaringan ATM sebagai dua sistem terpisah dengan alamat dan protokol routing masing-masing sehingga memerlukan mekanisme resolusi alamat (misalnya ATM ARP Server per LIS) dan komunikasi antar-LIS harus lewat router IP. Sebaliknya, Peer Model (seperti MPLS) menyatukan bidang kontrol sehingga router dan switch berbagi informasi routing dalam satu kesatuan.',
          optionExplain: [
            'Salah. Penjelasannya terbalik: justru Peer Model yang menyatukan bidang kontrol, sedangkan Overlay Model memisahkan bidang kontrol IP dan ATM.',
            'Benar. Overlay Model memisahkan bidang kontrol dan pengalamatan sehingga butuh resolusi alamat IP ke ATM, sedangkan Peer Model memakai satu bidang kontrol terpadu.',
            'Salah. Pada CLIP (Overlay Model), komunikasi antar-LIS justru wajib melewati IP router meskipun berada pada jaringan fisik ATM yang sama.',
            'Salah. Peer Model (MPLS) justru menggabungkan protokol routing Layer 3 dengan label switching cepat di berbagai media jaringan modern.'
          ]
        },
        {
          id: 3,
          type: 'pg',
          bab: '13',
          points: 4,
          q: 'Pada arsitektur MPLS (Multi-Protocol Label Switching), bagaimana peran masing-masing komponen LER, LSR, LSP, dan FEC?',
          options: [
            'LER berada di tepi domain MPLS untuk menambah (push) dan melepas (pop) label; LSR di inti melakukan penukaran (swap) label; LSP adalah jalur yang dilalui paket; FEC adalah kelas paket yang diperlakukan sama.',
            'LSR berada di tepi untuk melakukan push/pop label, sedangkan LER di inti melakukan routing IP biasa tanpa label.',
            'FEC adalah protokol untuk mengenkripsi payload MPLS, sedangkan LSP adalah jenis serangan pada label stack.',
            'MPLS beroperasi murni di Layer 7 (Application Layer) untuk menggantikan protokol HTTP dan DNS.'
          ],
          answer: 0,
          explain: 'MPLS bekerja di antara Layer 2 dan Layer 3 (sering disebut Layer 2.5). Label Edge Router (LER) di perbatasan mengklasifikasikan paket ke dalam Forwarding Equivalence Class (FEC) lalu memasang label (push) saat masuk dan melepas label (pop) saat keluar. Label Switch Router (LSR) di inti jaringan melakukan forwarding cepat dengan menukar label (swap) sepanjang jalur Label Switched Path (LSP).',
          optionExplain: [
            'Benar. LER (tepi) melakukan push/pop berdasarkan FEC, LSR (inti) melakukan swap label, dan rute label tersebut disebut LSP.',
            'Salah. Peran LER dan LSR tertukar: LER (Edge) berada di tepi untuk push/pop, sedangkan LSR (Switch) berada di inti untuk swap label.',
            'Salah. FEC (Forwarding Equivalence Class) adalah pengelompokan paket dengan perlakuan forwarding yang sama, dan LSP adalah Label Switched Path (bukan serangan).',
            'Salah. MPLS beroperasi pada Layer 2.5 (antara Data Link dan Network Layer), bukan di Layer 7.'
          ]
        },
        {
          id: 4,
          type: 'pg',
          bab: '13',
          points: 4,
          q: 'Manakah pernyataan yang paling akurat mengenai karakteristik protokol RSVP (Resource Reservation Protocol)?',
          options: [
            'RSVP bersifat sender-initiated karena pengirim langsung memesan bandwidth ke semua router melalui pesan RESV, serta menggunakan hard state permanen.',
            'RSVP bersifat receiver-initiated (pengirim mengirim PATH, penerima mengirim RESV ke hulu) dan menggunakan soft state yang memerlukan refresh berkala.',
            'RSVP hanya dapat digunakan pada komunikasi unicast dan tidak mendukung penggabungan reservasi (reservation merging) pada multicast.',
            'RSVP merupakan protokol routing pengganti OSPF untuk menghitung tabel forwarding Layer 3.'
          ],
          answer: 1,
          explain: 'RSVP adalah protokol pensinyalan reservasi resource (bukan protokol routing). Sifat utamanya adalah receiver-initiated: pengirim mengirim pesan PATH ke hilir (mencatat rute dan Tspec), lalu penerima membalas pesan RESV ke hulu untuk memesan resource di setiap router. RSVP juga bersifat soft state: state reservasi harus di-refresh berkala agar otomatis kedaluwarsa bila rute berubah atau link putus.',
          optionExplain: [
            'Salah. RSVP bersifat receiver-initiated (penerima yang mengirim RESV) dan soft state (bukan hard state permanen).',
            'Benar. Pengirim mengirim PATH, penerima memicu reservasi melalui RESV (receiver-initiated), dan state dijaga dengan refresh berkala (soft state).',
            'Salah. RSVP justru dirancang mendukung multicast beserta reservation merging untuk menggabungkan permintaan beberapa penerima pada cabang yang sama.',
            'Salah. RSVP adalah protokol pensinyalan reservasi QoS yang bergantung pada protokol routing seperti OSPF atau RIP untuk menentukan jalurnya.'
          ]
        },
        {
          id: 5,
          type: 'pg',
          bab: '13',
          points: 4,
          q: 'Apa keunggulan utama RIPv2 dibandingkan RIPv1, dan keterbatasan apa yang MASIH dipertahankan oleh RIPv2?',
          options: [
            'RIPv2 sudah berubah menjadi protokol Link-State berbasis Dijkstra dan tidak lagi memiliki batas hop.',
            'RIPv2 mendukung pengiriman subnet mask (CIDR/VLSM) serta autentikasi, tetapi masih berbasis Distance Vector dengan batas maksimum 15 hop (16 = unreachable).',
            'RIPv2 merupakan protokol EGP antar Autonomous System yang menggantikan BGP.',
            'RIPv2 menggunakan metrik bandwidth seperti OSPF dan hanya bisa berjalan melalui VPN.'
          ],
          answer: 1,
          explain: 'RIPv2 menyempurnakan RIPv1 dengan menyertakan informasi subnet mask di setiap routing update sehingga mendukung CIDR/VLSM (classless), menggunakan multicast (224.0.0.9), dan mendukung autentikasi. Namun, RIPv2 tetap merupakan protokol Distance Vector (Bellman-Ford) dengan metrik hop count maksimum 15 hop (16 dianggap tak terjangkau/unreachable).',
          optionExplain: [
            'Salah. Protokol Link-State berbasis Dijkstra tanpa batas 15 hop adalah OSPF, bukan RIPv2.',
            'Benar. RIPv2 mendukung CIDR/VLSM dan autentikasi, namun tetap menggunakan Distance Vector dengan batas maksimum 15 hop.',
            'Salah. RIPv2 adalah IGP (di dalam satu Autonomous System), bukan EGP antar-AS seperti BGP.',
            'Salah. RIPv2 tetap menggunakan metrik hop count (bukan bandwidth) dan tidak terbatas hanya pada VPN.'
          ]
        },
        {
          id: 6,
          type: 'pg',
          bab: '14',
          points: 4,
          q: 'Menurut kerangka kerja keamanan jaringan ITU-T X.800, bagaimana perbedaan serangan pasif (passive attack) dan serangan aktif (active attack)?',
          options: [
            'Serangan pasif mengubah isi pesan seperti Man-in-the-Middle dan DoS, sedangkan serangan aktif hanya menyadap trafik tanpa mengubah data.',
            'Serangan pasif (seperti eavesdropping dan traffic analysis) tidak mengubah data sehingga sulit dideteksi dan fokus penanganannya pada pencegahan (enkripsi), sedangkan serangan aktif (spoofing, replay, MitM, DoS) memodifikasi atau mengganggu sistem.',
            'Serangan pasif hanya terjadi pada kabel serat optik, sedangkan serangan aktif hanya terjadi pada jaringan nirkabel.',
            'Serangan aktif tidak dapat mengganggu ketersediaan (availability) layanan jaringan.'
          ],
          answer: 1,
          explain: 'Dalam ITU-T X.800, passive attack (eavesdropping/release of message contents dan traffic analysis) hanya memantau atau menyadap komunikasi tanpa memodifikasi data sehingga sangat sulit dideteksi; solusinya difokuskan pada pencegahan lewat enkripsi. Active attack (masquerade/spoofing, replay, modification of messages, Man-in-the-Middle, DoS) mengubah aliran data atau melumpuhkan layanan sehingga fokus penanganannya pada deteksi dan pemulihan.',
          optionExplain: [
            'Salah. Definisi pasif dan aktif tertukar: MitM dan DoS adalah serangan aktif, sedangkan penyadapan tanpa mengubah data adalah serangan pasif.',
            'Benar. Serangan pasif bersifat menyadap tanpa modifikasi (dicegah dengan enkripsi), sedangkan serangan aktif memodifikasi data atau mengganggu ketersediaan sistem.',
            'Salah. Kedua jenis serangan dapat terjadi di berbagai media jaringan (kabel maupun nirkabel), tidak dibatasi jenis media fisik.',
            'Salah. Serangan aktif seperti DoS (Denial of Service) justru secara langsung menargetkan ketersediaan (availability) layanan.'
          ]
        },
        {
          id: 7,
          type: 'pg',
          bab: '14',
          points: 4,
          q: 'Mengapa sistem keamanan jaringan modern (seperti SSL/TLS) umumnya menggabungkan kriptografi asimetris dan kriptografi simetris secara bersamaan?',
          options: [
            'Karena kriptografi simetris (seperti AES) jauh lebih lambat daripada kriptografi asimetris (seperti RSA) saat mengenkripsi file besar.',
            'Karena kriptografi asimetris (seperti RSA/Diffie-Hellman) memudahkan pertukaran kunci dan autentikasi tanpa berbagi rahasia awal, lalu kriptografi simetris (seperti AES) dipakai untuk enkripsi data massal (bulk data) yang jauh lebih cepat.',
            'Karena kriptografi simetris tidak dapat mendekripsi pesan yang telah dienkripsi.',
            'Karena AES menggunakan sepasang kunci public dan private yang berbeda, sedangkan RSA hanya memakai satu kunci rahasia.'
          ],
          answer: 1,
          explain: 'Kriptografi asimetris (RSA, Diffie-Hellman, ECC) menyelesaikan masalah distribusi kunci dan autentikasi menggunakan pasangan kunci public/private, tetapi komputasinya jauh lebih berat. Oleh karena itu, dalam protokol seperti SSL/TLS, asimetris digunakan saat handshake untuk autentikasi dan menyepakati kunci sesi (session key), kemudian kunci sesi tersebut dipakai oleh cipher simetris (seperti AES-128/256) untuk mengenkripsi data komunikasi secara cepat.',
          optionExplain: [
            'Salah. Sebaliknya, kriptografi simetris (AES) jauh lebih cepat dibanding asimetris (RSA) untuk enkripsi data berukuran besar.',
            'Benar. Skema hibrida memanfaatkan keunggulan asimetris untuk key exchange/autentikasi dan kecepatan simetris untuk enkripsi bulk data.',
            'Salah. Cipher simetris dapat mengenkripsi dan mendekripsi dengan kunci yang sama; yang bersifat satu arah (tidak bisa didekripsi balik) adalah fungsi hash.',
            'Salah. Jenis kuncinya terbalik: AES adalah simetris (1 kunci rahasia bersama), sedangkan RSA adalah asimetris (sepasang kunci public dan private).'
          ]
        },
        {
          id: 8,
          type: 'pg',
          bab: '14',
          points: 4,
          q: 'Manakah pernyataan yang benar mengenai fungsi Hash, Digital Signature, CA (PKI), dan Kerberos?',
          options: [
            'Fungsi Hash seperti SHA-256 digunakan untuk mengenkripsi data agar dapat didekripsi kembali oleh penerima.',
            'Digital Signature dibuat dengan mengenkripsi nilai hash pesan menggunakan private key pengirim sehingga menjamin integritas, autentikasi asal, dan non-repudiation; sementara Kerberos memakai KDC dan ticket untuk mengatasi masalah O(N^2) kunci simetris.',
            'Certification Authority (CA) bertugas membagikan kunci privat semua pengguna ke publik agar mudah diverifikasi.',
            'Kerberos tidak menggunakan pihak ketiga terpercaya dan sepenuhnya mengandalkan enkripsi tanpa kunci.'
          ],
          answer: 1,
          explain: 'Fungsi hash (MD5, SHA-2) bersifat satu arah untuk mengecek integritas. Digital Signature mengenkripsi hash pesan memakai private key pengirim (diverifikasi dengan public key pengirim) sehingga menjamin integritas, autentikasi, dan non-repudiation. CA (Certification Authority) menandatangani sertifikat yang mengikat identitas ke public key. Kerberos memakai KDC (Key Distribution Center) dan ticket untuk mendistribusikan kunci sesi simetris sehingga menghindari kebutuhan O(N^2) kunci berpasangan.',
          optionExplain: [
            'Salah. Fungsi hash bersifat satu arah (one-way) untuk memeriksa integritas data, bukan enkripsi yang bisa didekripsi balik.',
            'Benar. Digital signature mengenkripsi hash dengan private key pengirim untuk autentikasi dan non-repudiation, dan Kerberos memakai KDC + ticket untuk efisiensi distribusi kunci simetris.',
            'Salah. CA menandatangani sertifikat untuk mengikat identitas dengan public key; private key wajib dijaga rahasia oleh pemiliknya dan tidak pernah dibagikan ke publik.',
            'Salah. Kerberos justru berpusat pada pihak ketiga terpercaya yaitu KDC (Key Distribution Center) yang menerbitkan ticket terenkripsi.'
          ]
        },
        {
          id: 9,
          type: 'pg',
          bab: '14',
          points: 4,
          q: 'Sebuah perusahaan ingin membangun VPN site-to-site antar kantor cabang melalui Internet sehingga seluruh paket IP asli (termasuk header IP internal dan payload) terenkripsi penuh. Kombinasi protokol dan mode IPSec manakah yang harus dipilih?',
          options: [
            'IPSec AH dengan Transport Mode',
            'IPSec AH dengan Tunnel Mode',
            'IPSec ESP dengan Transport Mode',
            'IPSec ESP dengan Tunnel Mode'
          ],
          answer: 3,
          explain: 'Pada IPSec (Layer 3), AH (Authentication Header) hanya menyediakan autentikasi asal dan integritas TANPA enkripsi, sedangkan ESP (Encapsulating Security Payload) menyediakan enkripsi (kerahasiaan) beserta opsi autentikasi/integritas. Untuk membungkus seluruh paket IP asli (header IP internal + payload) di dalam header IP baru antar gateway VPN site-to-site, digunakan Tunnel Mode.',
          optionExplain: [
            'Salah. AH tidak melakukan enkripsi (kerahasiaan) dan Transport Mode tidak membungkus header IP asli.',
            'Salah. Meskipun Tunnel Mode membungkus paket IP asli, protokol AH tetap tidak menyediakan enkripsi.',
            'Salah. ESP memang mengenkripsi payload, tetapi Transport Mode hanya melindungi payload antar host dan membiarkan header IP asli terbuka.',
            'Benar. ESP menyediakan enkripsi kerahasiaan dan Tunnel Mode membungkus seluruh paket IP asli di dalam header IP baru, yang merupakan standar VPN site-to-site.'
          ]
        },
        {
          id: 10,
          type: 'pg',
          bab: '14',
          points: 4,
          q: 'Manakah pernyataan yang tepat mengenai mekanisme kerja protokol routing OSPF (Open Shortest Path First)?',
          options: [
            'OSPF menggunakan metrik hop count maksimum 15 dan menyebarkan seluruh tabel routing ke tetangga setiap 30 detik.',
            'OSPF adalah protokol Link-State berbasis Dijkstra dengan metrik cost berbasis bandwidth, bertukar LSA melalui tahap Hello -> DBD -> LSR/LSU/LSAck, serta mendukung hierarki Area dengan Area 0 sebagai backbone.',
            'OSPF hanya dapat digunakan sebagai protokol EGP untuk menghubungkan dua ISP yang berbeda Autonomous System.',
            'Pada OSPF, router dengan ID terkecil selalu menjadi Master saat sinkronisasi DBD dan tidak ada konsep Designated Router (DR).'
          ],
          answer: 1,
          explain: 'OSPF (RFC 2328) adalah IGP Link-State berbasis algoritma Dijkstra dengan metrik cost yang berbanding terbalik dengan bandwidth (bebas batas 15 hop). Sinkronisasi LSDB melalui tiga tahap: Hello (penemuan tetangga/adjacency & pemilihan DR pada jaringan broadcast), DBD (Database Description, ringkasan header LSA dengan router ID tertinggi sebagai Master), serta LSR/LSU/LSAck. Untuk skalabilitas, OSPF membagi jaringan menjadi Area dengan Area 0 sebagai backbone.',
          optionExplain: [
            'Salah. Hop count maks 15 dan pengiriman periodik tiap 30 detik adalah ciri RIP, bukan OSPF.',
            'Benar. OSPF memakai Link-State/Dijkstra, metrik cost berbasis bandwidth, urutan Hello -> DBD -> LSR/LSU/LSAck, dan hierarki Area dengan Area 0 sebagai backbone.',
            'Salah. OSPF adalah IGP (di dalam satu AS); protokol untuk routing antar-AS adalah BGP.',
            'Salah. Pada pertukaran DBD, router dengan Router ID tertinggi (bukan terkecil) yang menjadi Master, dan OSPF memakai Designated Router (DR) pada jaringan broadcast/NBMA.'
          ]
        },
        {
          id: 11,
          type: 'pg',
          bab: '15',
          points: 4,
          q: 'Bagaimana perbedaan perilaku antara algoritma Traffic Shaping Leaky Bucket dan Token Bucket ketika menerima lonjakan trafik (burst)?',
          options: [
            'Leaky Bucket mengizinkan burst keluar secara instan, sedangkan Token Bucket memaksa keluaran selalu konstan tanpa burst.',
            'Leaky Bucket meratakan trafik menjadi laju keluaran konstan (kelebihan buffer dibuang), sedangkan Token Bucket mengisi token pada laju r hingga kapasitas b sehingga mengizinkan burst keluar selama token masih tersedia.',
            'Baik Leaky Bucket maupun Token Bucket hanya bekerja di Layer 1 (Physical Layer) untuk mengatur tegangan sinyal.',
            'Token Bucket membuang semua paket jika ukuran paket lebih kecil dari jumlah token yang tersedia.'
          ],
          answer: 1,
          explain: 'Leaky Bucket mengalirkan paket keluar dengan laju konstan (seperti air menetes dari ember berlubang), sehingga sepenuhnya meratakan burst dan membuang paket bila buffer penuh. Token Bucket menambahkan token secara berkala pada laju r hingga kapasitas maksimum bucket b; selama token tersedia di ember, sejumlah paket dapat langsung dikirim (mengizinkan burst terkendali).',
          optionExplain: [
            'Salah. Perilakunya tertukar: Leaky Bucket yang memaksa laju keluaran konstan, sedangkan Token Bucket yang mengizinkan burst selama token tersedia.',
            'Benar. Leaky Bucket menghasilkan laju keluaran konstan untuk menghaluskan burst, sedangkan Token Bucket menabung token (laju r, kapasitas b) sehingga mengizinkan burst terbatas.',
            'Salah. Kedua algoritma adalah mekanisme traffic shaping/policing pada manajemen trafik paket (Layer 2/3), bukan pengatur tegangan Layer 1.',
            'Salah. Paket justru dikirim jika token mencukupi (jumlah token >= kebutuhan paket); paket ditahan atau di-drop jika token tidak cukup.'
          ]
        },
        {
          id: 12,
          type: 'pg',
          bab: '15',
          points: 4,
          q: 'Mengapa arsitektur QoS DiffServ (Differentiated Services) jauh lebih mudah diskalakan (scalable) di jaringan backbone Internet dibandingkan IntServ (Integrated Services)?',
          options: [
            'Karena DiffServ menyimpan state reservasi untuk setiap aliran (per-flow) di seluruh router core menggunakan RSVP.',
            'Karena DiffServ mengelompokkan trafik per-class di edge router (Traffic Conditioner) lalu menandai field DSCP 6-bit agar router core cukup menerapkan PHB (EF, AF, DE) tanpa menyimpan state per-flow.',
            'Karena DiffServ menonaktifkan seluruh mekanisme antrian sehingga semua paket langsung dilayani secara FIFO.',
            'Karena IntServ tidak mendukung trafik video maupun suara, sedangkan DiffServ hanya untuk email.'
          ],
          answer: 1,
          explain: 'IntServ memberikan jaminan QoS per-flow melalui reservasi RSVP di setiap router sepanjang jalur, sehingga router backbone harus menyimpan jutaan state aliran dan sulit diskalakan. DiffServ memindahkan kompleksitas (Classifier, Meter, Marker, Shaper/Dropper) ke edge router dan memberi tanda DSCP 6-bit pada header IP. Router core cukup melayani paket berdasarkan kelas Per-Hop Behavior (EF, AF, DE) tanpa state per-flow.',
          optionExplain: [
            'Salah. Menyimpan state per-flow via RSVP adalah karakteristik IntServ, bukan DiffServ.',
            'Benar. DiffServ bekerja per-class menggunakan penandaan DSCP di edge dan PHB (EF, AF, DE) di core, sehingga bebas dari beban state per-flow di backbone.',
            'Salah. DiffServ tetap menggunakan penjadwalan/antrian berbasis kelas PHB (seperti EF untuk prioritas delay rendah), bukan sekadar FIFO tunggal.',
            'Salah. IntServ justru dirancang untuk aplikasi real-time (suara/video), dan DiffServ mendukung beragam kelas layanan termasuk multimedia.'
          ]
        },
        {
          id: 13,
          type: 'pg',
          bab: '15',
          points: 4,
          q: 'Sebuah router dimodelkan sebagai sistem antrian M/M/1 dengan laju pelayanan (mu) = 100 paket/detik dan laju kedatangan (lambda) = 80 paket/detik. Berapakah rata-rata jumlah paket di dalam sistem (N)?',
          options: [
            '0,8 paket',
            '3,2 paket',
            '4 paket',
            '5 paket'
          ],
          answer: 2,
          explain: 'Pertama hitung utilisasi server: rho = lambda / mu = 80 / 100 = 0,8 (stabil karena rho < 1). Pada sistem antrian M/M/1, rata-rata jumlah paket di dalam sistem adalah N = rho / (1 - rho) = 0,8 / (1 - 0,8) = 0,8 / 0,2 = 4 paket.',
          optionExplain: [
            'Salah. 0,8 adalah nilai utilisasi server (rho = 80 / 100), bukan jumlah rata-rata paket dalam sistem (N).',
            'Salah. 3,2 adalah rata-rata jumlah paket yang menunggu di antrian saja (N_q = rho^2 / (1 - rho) = 0,64 / 0,2 = 3,2), belum termasuk paket yang sedang dilayani.',
            'Benar. Dengan rho = 0,8, rata-rata paket di sistem adalah N = rho / (1 - rho) = 0,8 / 0,2 = 4 paket.',
            'Salah. Nilai 5 diperoleh dari 1 / (1 - rho) = 1 / 0,2, yang lupa mengalikan dengan rho di pembilang.'
          ]
        },
        {
          id: 14,
          type: 'pg',
          bab: '15',
          points: 4,
          q: 'Dalam manajemen jaringan berbasis SNMP dan kerangka kerja NMS FCAPS, manakah pernyataan yang seluruhnya benar?',
          options: [
            'SNMP Manager mengirim Get/Set ke Agent pada UDP port 161, Agent mengirim Trap ke Manager pada UDP port 162, OID variabel skalar MIB berakhiran .0, dan FCAPS berarti Fault, Configuration, Accounting, Performance, Security.',
            'SNMP menggunakan TCP port 80 untuk polling dan TCP port 443 untuk Trap, sedangkan FCAPS berarti Forwarding, Control, Addressing, Protocol, Switching.',
            'OID variabel skalar pada MIB tidak boleh diakhiri .0 karena .0 hanya digunakan untuk elemen tabel IP.',
            'MIB adalah protokol enkripsi yang menggantikan IPSec pada SNMP Manager.'
          ],
          answer: 0,
          explain: 'SNMP menggunakan arsitektur Manager-Agent dengan UDP port 161 untuk operasi permintaan/polling (Get, GetNext, Set) dan UDP port 162 untuk notifikasi asinkron (Trap) dari Agent ke Manager. Objek yang dikelola tersusun dalam MIB (Management Information Base) berbasis SMI/ASN.1 dengan OID (variabel skalar berakhiran .0). Lima area fungsi NMS adalah FCAPS: Fault, Configuration, Accounting, Performance, dan Security.',
          optionExplain: [
            'Benar. Port UDP 161/162, aturan akhiran .0 untuk variabel skalar OID MIB, serta kepanjangan FCAPS seluruhnya tepat.',
            'Salah. TCP 80/443 adalah port HTTP/HTTPS, bukan SNMP, dan kepanjangan FCAPS yang benar adalah Fault, Configuration, Accounting, Performance, Security.',
            'Salah. Aturannya terbalik: variabel skalar (seperti ipInReceives) wajib berakhiran .0, sedangkan elemen tabel diakhiri indeks tabel (misalnya alamat IP) tanpa .0.',
            'Salah. MIB (Management Information Base) adalah basis data hierarkis objek terkelola pada perangkat jaringan, bukan protokol enkripsi.'
          ]
        },
        {
          id: 15,
          type: 'pg',
          bab: 'LG',
          points: 4,
          q: 'Pada teknik kompresi data lossless (Leon-Garcia Ch. 12), bagaimana perbedaan prinsip kerja Huffman Coding, Run-Length Encoding (RLE), dan Lempel-Ziv (LZW)?',
          options: [
            'Huffman, RLE, dan LZW semuanya merupakan kompresi lossy yang membuang sebagian informasi agar ukuran file kecil.',
            'Huffman memberi codeword prefiks pendek pada simbol berprobabilitas tinggi, RLE meringkas deretan simbol identik yang berulang berurutan, dan Lempel-Ziv membangun kamus pola berulang secara adaptif tanpa perlu mengetahui statistik sumber sebelumnya.',
            'RLE membutuhkan tabel probabilitas seluruh simbol sebelum kompresi dimulai, sedangkan Huffman tidak mengenal probabilitas simbol.',
            'Lempel-Ziv hanya dapat mengompresi gambar berwarna dan tidak dapat dipakai pada data teks.'
          ],
          answer: 1,
          explain: 'Ketiga metode tersebut adalah kompresi lossless (data kembali 100% identik). Huffman Coding menghasilkan kode prefiks variabel optimal berdasar frekuensi/probabilitas simbol (sering muncul = kode pendek). RLE mengganti deretan panjang simbol identik (run) dengan hitungan panjangnya. Lempel-Ziv (LZ/LZW) bersifat adaptif karena membangun kamus string/pola berulang secara dinamis sambil membaca aliran data.',
          optionExplain: [
            'Salah. Huffman, RLE, dan Lempel-Ziv adalah metode kompresi lossless (data asli pulih 100%), bukan lossy.',
            'Benar. Masing-masing mekanisme Huffman (kode prefiks berbasis probabilitas), RLE (deretan simbol berulang), dan Lempel-Ziv (kamus adaptif dinamis) dijelaskan secara tepat.',
            'Salah. Penjelasannya tertukar: justru Huffman yang memerlukan distribusi probabilitas simbol, sedangkan RLE cukup menghitung panjang deretan simbol berurutan.',
            'Salah. Lempel-Ziv bersifat umum dan sangat efektif untuk kompresi data teks, file biner, maupun gambar (seperti format GIF/PNG).'
          ]
        },
        {
          id: 16,
          type: 'pg',
          bab: 'LG',
          points: 4,
          q: 'Pada kompresi citra JPEG dan video MPEG (Leon-Garcia Ch. 12), manakah pernyataan yang paling tepat mengenai proses DCT/kuantisasi dan tipe frame I, P, B?',
          options: [
            'JPEG menerapkan DCT pada blok 8x8 piksel lalu melakukan kuantisasi yang bersifat lossy; pada MPEG, I-frame dikompresi mandiri (intraframe), P-frame merujuk frame sebelumnya, dan B-frame merujuk frame sebelum dan sesudahnya (bidirectional).',
            'Tahap kuantisasi pada JPEG bersifat lossless sehingga citra asli selalu dapat direkonstruksi 100% persis.',
            'Pada MPEG, P-frame tidak pernah menggunakan motion vector karena dikompresi mandiri tanpa referensi frame lain.',
            'MPEG-2 Transport Stream menggunakan paket berukuran variabel agar cocok untuk jaringan yang rawan packet loss.'
          ],
          answer: 0,
          explain: 'JPEG membagi citra menjadi blok 8x8 piksel, mengubahnya ke domain frekuensi lewat DCT (Discrete Cosine Transform), lalu mengkuantisasi (langkah utama yang lossy dengan pembagian lebih kasar pada frekuensi tinggi yang kurang peka bagi mata), diikuti zig-zag scan, RLE, dan Huffman. Pada MPEG, I-frame adalah frame mandiri (intraframe), P-frame (predictive) memprediksi dari frame I/P sebelumnya memakai motion vector, dan B-frame (bidirectional) merujuk frame sebelum dan sesudahnya untuk rasio kompresi tertinggi.',
          optionExplain: [
            'Benar. JPEG memakai blok 8x8 -> DCT -> kuantisasi lossy, dan MPEG membedakan I-frame (mandiri), P-frame (prediktif ke belakang), dan B-frame (bidireksional).',
            'Salah. Tahap kuantisasi pada JPEG justru merupakan sumber utama kehilangan informasi (lossy) karena membulatkan/membuang detail frekuensi tinggi.',
            'Salah. Frame yang dikompresi mandiri tanpa motion vector adalah I-frame; P-frame justru memanfaatkan prediksi gerak (motion vector) dari frame sebelumnya.',
            'Salah. MPEG-2 Transport Stream menggunakan paket berukuran TETAP 188 byte untuk ketahanan di jaringan rawan error; yang berukuran variabel adalah Program Stream (untuk media simpan seperti DVD).'
          ]
        },
        {
          id: 17,
          type: 'pg',
          bab: 'LG',
          points: 4,
          q: 'Dalam arsitektur multimedia Internet (Leon-Garcia Ch. 10), bagaimana pembagian peran antara protokol RTP, RTCP, dan SIP pada panggilan VoIP?',
          options: [
            'SIP mengangkut paket suara real-time secara langsung, sedangkan RTP digunakan untuk mendaftarkan nomor telepon pengguna.',
            'RTP berjalan di atas UDP untuk mengangkut aliran media real-time (dengan sequence number dan timestamp), RTCP mengirim laporan statistik QoS (packet loss, jitter, RTT) dan sinkronisasi antar-stream, sedangkan SIP adalah protokol pensinyalan untuk membangun, memodifikasi, dan mengakhiri sesi.',
            'RTP dan RTCP wajib berjalan di atas TCP agar setiap paket suara yang hilang selalu ditransmisikan ulang meski terlambat beberapa detik.',
            'RTCP berfungsi mengenkripsi tabel routing OSPF pada router ISP.'
          ],
          answer: 1,
          explain: 'Pada komunikasi multimedia/VoIP: RTP (Real-Time Transport Protocol) berjalan di atas UDP dan menambahkan payload type, sequence number, serta timestamp agar penerima dapat mengurutkan paket dan meredam jitter. RTCP (RTP Control Protocol) mendampingi RTP untuk melaporkan statistik kualitas (packet loss, jitter, RTT) serta sinkronisasi audio-video (lip-sync). SIP (Session Initiation Protocol) adalah protokol pensinyalan untuk memulai, mengubah, dan menutup sesi panggilan.',
          optionExplain: [
            'Salah. Peran SIP dan RTP tertukar: SIP hanya menangani pensinyalan sesi, bukan mengangkut aliran paket suara real-time.',
            'Benar. RTP (atas UDP) membawa aliran media dengan sequence number/timestamp, RTCP membawa umpan balik QoS/sinkronisasi, dan SIP menangani pensinyalan sesi.',
            'Salah. Media real-time seperti VoIP umumnya berjalan di atas UDP karena retransmisi TCP menimbulkan delay dan jitter berlebihan yang merusak percakapan langsung.',
            'Salah. RTCP adalah protokol kontrol pendamping RTP untuk kualitas media, sama sekali tidak berhubungan dengan enkripsi tabel routing OSPF.'
          ]
        },
        {
          id: 18,
          type: 'bs',
          bab: '13',
          points: 4,
          q: 'Pada arsitektur MPLS, operasi penambahan label baru (push) dan pelepasan label (pop) dilakukan oleh Label Switch Router (LSR) di inti jaringan, sedangkan Label Edge Router (LER) di tepi hanya melakukan penukaran label (swap).',
          answer: false,
          explain: 'Pernyataan tersebut salah karena peran LER dan LSR terbalik. Label Edge Router (LER) berada di tepi domain MPLS untuk melakukan push (memasang label saat paket IP masuk) dan pop (melepas label saat keluar). Label Switch Router (LSR) berada di inti jaringan dan melakukan operasi swap (menukar label lama dengan label baru per hop).',
          optionExplain: {
            true: 'Salah. Peran LER dan LSR tertukar: LSR di inti hanya melakukan swap label, bukan push dan pop.',
            false: 'Benar. LER (Edge) yang bertugas melakukan push/pop label di tepi domain MPLS, sementara LSR (Switch) di inti bertugas melakukan swap label.'
          }
        },
        {
          id: 19,
          type: 'bs',
          bab: '14',
          points: 4,
          q: 'Protokol IPSec AH (Authentication Header) menyediakan enkripsi payload untuk menjamin kerahasiaan (confidentiality) data sekaligus autentikasi asal paket.',
          answer: false,
          explain: 'Pernyataan tersebut salah. IPSec AH (Authentication Header) hanya menjamin integritas data dan autentikasi asal paket (melindungi payload dan field immutable pada header IP), tetapi TIDAK menyediakan enkripsi (kerahasiaan). Protokol IPSec yang menyediakan enkripsi adalah ESP (Encapsulating Security Payload).',
          optionExplain: {
            true: 'Salah. AH tidak melakukan enkripsi sama sekali sehingga tidak menjamin kerahasiaan (confidentiality).',
            false: 'Benar. IPSec AH hanya memberikan autentikasi dan integritas tanpa enkripsi; untuk enkripsi digunakan IPSec ESP.'
          }
        },
        {
          id: 20,
          type: 'bs',
          bab: '15',
          points: 4,
          q: 'Pada model antrian M/M/1, sistem berada dalam kondisi stabil hanya apabila laju kedatangan paket lebih kecil dari laju pelayanan sehingga nilai utilisasi rho = lambda / mu < 1.',
          answer: true,
          explain: 'Pernyataan tersebut benar. Jika laju kedatangan lambda >= laju pelayanan mu (rho >= 1), paket datang sama cepat atau lebih cepat daripada kemampuan router melayani, sehingga panjang antrian dan waktu tunggu akan tumbuh menuju tak hingga (tidak stabil).',
          optionExplain: {
            true: 'Benar. Syarat kestabilan antrian M/M/1 adalah rho = lambda / mu < 1 agar antrian tidak menumpuk tak terbatas.',
            false: 'Salah. Tanpa syarat rho < 1, rumus N = rho / (1 - rho) menjadi tak terdefinisi atau negatif karena antrian tidak pernah stabil.'
          }
        },
        {
          id: 21,
          type: 'bs',
          bab: '15',
          points: 4,
          q: 'Pada protokol SNMP, pesan Trap dikirim secara asinkron dari SNMP Agent ke SNMP Manager melalui UDP port 162 untuk melaporkan kejadian penting seperti gangguan link tanpa harus menunggu permintaan polling.',
          answer: true,
          explain: 'Pernyataan tersebut benar. Berbeda dari operasi Get/Set yang diprakarsai oleh Manager ke Agent pada UDP port 161, SNMP Trap dikirim langsung oleh Agent ke Manager pada UDP port 162 segera saat terjadi peristiwa penting (misalnya interface down atau restart perangkat).',
          optionExplain: {
            true: 'Benar. SNMP Trap bersifat asinkron dari Agent menuju Manager melalui UDP port 162 agar gangguan segera diketahui.',
            false: 'Salah. UDP port 162 memang didedikasikan khusus untuk pengiriman notifikasi Trap secara asinkron dari Agent ke Manager.'
          }
        },
        {
          id: 22,
          type: 'bs',
          bab: 'LG',
          points: 4,
          q: 'Dalam kompresi video MPEG, B-frame (Bidirectional frame) adalah frame mandiri yang dikompresi tanpa merujuk ke frame lain sehingga ukuran datanya selalu paling besar di dalam satu GOP.',
          answer: false,
          explain: 'Pernyataan tersebut salah. Frame mandiri yang dikompresi tanpa referensi frame lain (seperti citra JPEG) dan berukuran paling besar adalah I-frame (Intraframe). B-frame (Bidirectional frame) justru merujuk pada frame sebelum dan sesudahnya sehingga mencapai kompresi tertinggi dan ukuran terkecil.',
          optionExplain: {
            true: 'Salah. Karakteristik frame mandiri berukuran terbesar adalah milik I-frame, bukan B-frame.',
            false: 'Benar. B-frame menggunakan prediksi bidireksional dari frame sebelum dan sesudahnya sehingga ukurannya paling kecil; yang mandiri adalah I-frame.'
          }
        },
        {
          id: 23,
          type: 'isian',
          bab: '14',
          points: 4,
          q: 'Pada pembangkitan kunci algoritma RSA, dipilih dua bilangan prima p = 5 dan q = 11. Berapakah nilai fungsi totient Euler phi(n)? (Tuliskan angkanya saja)',
          accepted: ['40'],
          displayAnswer: '40',
          explain: 'Pada algoritma RSA, modulus n = p * q = 5 * 11 = 55, sedangkan fungsi totient Euler dihitung dengan rumus phi(n) = (p - 1)(q - 1) = (5 - 1)(11 - 1) = 4 * 10 = 40. Nilai phi(n) ini dipakai untuk memilih kunci publik e dan kunci privat d sehingga d * e = 1 (mod 40).',
          wrongTraps: [
            'Menjawab 55: ini adalah nilai modulus n = p * q, bukan nilai fungsi totient Euler phi(n) = (p - 1)(q - 1).',
            'Menjawab 54: menghitung n - 1 seperti untuk satu bilangan prima tunggal, padahal n = 55 adalah hasil kali dua prima sehingga rumusnya (p - 1)(q - 1).'
          ]
        },
        {
          id: 24,
          type: 'isian',
          bab: '15',
          points: 4,
          q: 'Sebuah sistem antrian M/M/1 memiliki laju kedatangan lambda = 50 paket/detik dan laju pelayanan mu = 100 paket/detik. Berapakah rata-rata waktu total paket berada di dalam sistem (T) dalam satuan milidetik (ms)? (Tuliskan angkanya saja)',
          accepted: ['20', '20 ms', '20ms', '20 milidetik'],
          displayAnswer: '20 ms',
          explain: 'Pada antrian M/M/1, rata-rata waktu total di dalam sistem adalah T = 1 / (mu - lambda) = 1 / (100 - 50) = 1 / 50 = 0,02 detik. Dikonversi ke milidetik: 0,02 * 1000 = 20 ms. Hasil ini konsisten dengan Little\'s Law: rho = 0,5 -> N = 0,5 / 0,5 = 1 paket -> T = N / lambda = 1 / 50 = 0,02 detik = 20 ms.',
          wrongTraps: [
            'Menjawab 0,02: lupa mengonversi hasil dari satuan detik (0,02 s) ke milidetik (20 ms) sesuai permintaan soal.',
            'Menjawab 10: menghitung 1 / mu = 1 / 100 = 10 ms yang hanya merupakan waktu layanan (service time), belum memasukkan waktu tunggu di antrian (W_q = 10 ms).'
          ]
        },
        {
          id: 25,
          type: 'isian',
          bab: '13',
          points: 4,
          q: 'Berapakah ukuran total satu sel pada jaringan ATM dalam satuan byte (gabungan header dan payload)? (Tuliskan angkanya saja)',
          accepted: ['53', '53 byte', '53byte', '53 b', '53b'],
          displayAnswer: '53 byte',
          explain: 'Setiap sel ATM memiliki ukuran tetap sebesar 53 byte, yang terdiri dari 5 byte header (berisi VPI/VCI, PT, CLP, HEC) dan 48 byte payload data. Ukuran kecil dan tetap ini dipilih sebagai kompromi antara efisiensi bandwidth data dan delay paketisasi suara yang rendah.',
          wrongTraps: [
            'Menjawab 48: hanya menyebutkan ukuran payload sel ATM tanpa menambahkan 5 byte header.',
            'Menjawab 64: tertukar dengan ukuran frame minimum Ethernet (64 byte), bukan ukuran sel ATM (53 byte).'
          ]
        }
      ]
    }
  ],
  drills: [],
  simulations: [],
  cheatsheet: [
    {
      bab: '09',
      file: 'Pertemuan 9 · Packet-Switching Networks',
      title: 'P9 — Packet-Switching & Algoritma Routing',
      badge: 'Datagram vs VC, Dijkstra, Bellman-Ford',
      items: [
        { cmd: 'Datagram vs Virtual Circuit (VC)', desc: 'Datagram: connectionless, tiap paket punya alamat tujuan penuh, rute bisa berbeda & tiba tidak berurutan (IP). VC: connection-oriented, ada call setup, pakai VCI label, urutan terjaga (ATM/MPLS).' },
        { cmd: 'Forwarding vs Routing & AS', desc: 'Forwarding = aksi lokal di kernel memindah paket dari input port ke output port pakai routing table. Routing = algoritma user-level membangun tabel rute. AS = Autonomous System (ASN IPB = 17553); IGP (dalam AS: RIP/OSPF) vs EGP (antar AS: BGP).' },
        { cmd: 'Bellman-Ford (Distance Vector)', desc: 'Tukar vektor jarak dengan tetangga langsung; D_i = min_j (d_ij + D_j). Dipakai RIP. Rentan count-to-infinity.' },
        { cmd: 'Dijkstra (Link State)', desc: 'Tiap node tahu topologi lengkap, pilih node belum dikunjungi dengan biaya terkecil, relaksasi tetangga: D_j = min(D_j, D_i + c_ij). Dipakai OSPF.' },
        { cmd: 'Packet Switch & Scheduling (Leon-Garcia)', desc: 'FIFO, Priority Queueing, Fair Queueing / WFQ (bagi bandwidth proporsional bobot), DRR. RED (Random Early Detection) drop paket probabilistik sebelum antrian penuh untuk cegah TCP global synchronization.' }
      ],
      trap: 'Jebakan: Jangan tertukar Distance Vector (Bellman-Ford -> RIP) dengan Link State (Dijkstra -> OSPF). BGP adalah Path-Vector (policy routing) antar AS.'
    },
    {
      bab: '10',
      file: 'Pertemuan 10 · TCP/IP & IPv4 Classful',
      title: 'P10 — Header IPv4 & Classful Addressing',
      badge: 'Kelas A-E, Header 20B, Fragmentasi, Private IP',
      items: [
        { cmd: 'Header IPv4 & Protocol Field', desc: 'Ukuran min 20 byte (maks 60 byte dgn options). Field penting: Version(4), IHL, Total Length, ID/Flags/Fragment Offset, TTL, Protocol (1=ICMP, 6=TCP, 17=UDP), Header Checksum (1s complement).' },
        { cmd: 'MTU & Fragmentasi IPv4', desc: 'Jika ukuran paket > MTU, router memecah paket; Fragment Offset bersatuan kelipatan 8 byte, bit MF (More Fragments)=1 kecuali fragmen terakhir. Reassembly HANYA dilakukan di host tujuan.' },
        { cmd: '5 Kelas IPv4 Classful', desc: 'A (0.. -> 0–127, /8), B (10.. -> 128–191, /16), C (110.. -> 192–223, /24), D (1110 -> 224–239, Multicast), E (1111 -> 240–255, Eksperimental).' },
        { cmd: 'Alamat Khusus & Private IP (RFC 1918)', desc: 'Loopback: 127.0.0.0/8. Private IP: 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31), 192.168.0.0/16. Host usable = 2^(32-n) - 2 (kurangi Network ID & Broadcast).' },
        { cmd: 'Utiliti Jaringan', desc: 'ping (ICMP Echo), tracert/traceroute (pakai TTL meningkat 1,2,3..), netstat -r (tampilkan tabel routing).' }
      ],
      trap: 'Jebakan: Fragment Offset di IPv4 dihitung dalam satuan 8-BYTE (bukan 1 byte)! Di IPv6, router TIDAK melakukan fragmentasi (hanya pengirim lewat Path MTU Discovery).'
    },
    {
      bab: '11',
      file: 'Pertemuan 11 · CIDR, VLSM, IPv6, TCP/UDP',
      title: 'P11 — IPv4 Classless (CIDR/VLSM), IPv6 & TCP/UDP',
      badge: 'Prefix /n, Supernetting, 3-Way Handshake',
      items: [
        { cmd: 'CIDR & Rumus Cepat Subnetting', desc: 'Network Address = IP AND Mask. Total alamat = 2^(32 - n); Host usable = 2^(32 - n) - 2. Contoh cepat: /24=256, /25=128, /26=64, /27=32, /28=16, /29=8, /30=4 (2 host, utk link router-router).' },
        { cmd: 'VLSM, Supernetting & Longest Prefix Match', desc: 'VLSM: alokasi subnet dari kebutuhan host TERBESAR dulu ke terkecil! Supernetting (route aggregation) gabung blok berurutan agar tabel routing ringkas. Router memilih rute dengan prefix /n terpanjang (Longest Prefix Match).' },
        { cmd: 'IPv6 (128-bit)', desc: '8 grup heksadesimal 16-bit dipisah `:`. 2 aturan kompresi: (1) hapus leading zero tiap grup, (2) ganti 1 rangkaian blok nol terpanjang dgn `::` (hanya boleh 1x!). Prefix standar LAN = /64.' },
        { cmd: 'TCP vs UDP', desc: 'TCP (Protocol 6): connection-oriented, reliable, 3-way handshake (SYN -> SYN-ACK -> ACK), 4-way close (FIN/ACK), TIME_WAIT 2 MSL, flow control (rwnd) & congestion control (cwnd: Slow Start, AIMD).' },
        { cmd: 'UDP (Protocol 17)', desc: 'Connectionless, header ringan 8 byte, tanpa garansi/retransmisi -> cocok utk DNS, DHCP, VoIP, streaming real-time.' }
      ],
      trap: 'Jebakan: Di soal VLSM, WAJIB urutkan kebutuhan subnet dari yang PALING BESAR dulu sebelum membagi blok IP! Pada kompresi IPv6, tanda `::` hanya boleh muncul SATU kali.'
    },
    {
      bab: '12',
      file: 'Pertemuan 12 · IP Dinamis, Routing & Aplikasi',
      title: 'P12 — DHCP, NAT, Mobile IP & Aplikasi Internet',
      badge: 'DORA, PAT, DNS, HTTP, SMTP/POP3/IMAP',
      items: [
        { cmd: 'DHCP (UDP 67/68) — Proses DORA', desc: 'Alokasi IP otomatis dari pool + lease time. 4 tahap: Discover (broadcast) -> Offer -> Request -> Acknowledge (+ NAK jika ditolak).' },
        { cmd: 'NAT & PAT (Overload NAT)', desc: 'Menerjemahkan IP Private (RFC 1918) ke IP Public. PAT (Port Address Translation) memungkinkan banyak host private berbagi 1 IP public dibedakan nomor port.' },
        { cmd: 'Mobile IP', desc: 'Home Agent (HA) di jaringan asal, Foreign Agent (FA) di jaringan kunjungan, Care-of Address (CoA) sebagai alamat sementara agar komunikasi tetap tersambung.' },
        { cmd: 'Aplikasi Internet & Port Penting', desc: 'DNS (UDP/TCP 53, DDNS, WHOIS), HTTP/HTTPS (TCP 80/443), FTP (TCP 20 data / 21 kontrol), TFTP (UDP 69), SMTP (kirim email, TCP 25), POP3 (110) & IMAP (143) untuk terima/sinkron email.' }
      ],
      trap: 'Jebakan: Urutan DHCP adalah D-O-R-A (Discover, Offer, Request, Ack). FTP memakai 2 port TCP (21 kontrol, 20 data), sedangkan TFTP memakai UDP 69.'
    },
    {
      bab: '13',
      file: 'Pertemuan 13 · Arsitektur Jaringan Lanjut',
      title: 'P13 — ATM, Overlay, MPLS, RSVP, VPN & RIPv2',
      badge: 'Sel 53B, Label Switching, Traffic Eng',
      items: [
        { cmd: 'ATM & Sel 53 Byte', desc: 'Sel tetap 53 byte (5 byte header + 48 byte payload) utk switching cepat & delay kecil. AAL (ATM Adaptation Layer): AAL1 (CBR), AAL2 (VBR), AAL3/4, AAL5 (SEAL — paling efisien utk data IP).' },
        { cmd: 'Overlay Model vs Peer Model', desc: 'Overlay: IP berjalan di atas jaringan ATM (CLIP/Classical IP over ATM, LANE, NHRP, MPOA — butuh resolusi alamat terpisah). Peer: 1 bidang kontrol terpadu.' },
        { cmd: 'MPLS (Multi-Protocol Label Switching)', desc: 'Forwarding cepat berdasarkan Label pendek (Layer 2.5) bukan lookup IP panjang. Komponen: LER (Label Edge Router: push/pop), LSR (Label Switch Router: swap), LSP (jalur), FEC (Forwarding Equivalence Class).' },
        { cmd: 'RSVP, VPN & RIPv2', desc: 'RSVP: sinyal reservasi resource (PATH dari pengirim, RESV dari penerima — receiver-initiated & soft state). VPN: terowongan terenkripsi di jaringan publik. RIPv2: Distance Vector mendukung CIDR/VLSM (max hop 15).' }
      ],
      trap: 'Jebakan: RSVP bersifat RECEIVER-INITIATED (penerima yang kirim pesan RESV) dan SOFT STATE (perlu refresh berkala). Pada MPLS: LER di tepi (push/pop), LSR di inti (swap).'
    },
    {
      bab: '14',
      file: 'Pertemuan 14 · Network Security & OSPF',
      title: 'P14 — Protokol Sekuriti, Kriptografi & OSPF',
      badge: 'CIA, AES/RSA, IPSec, TLS, Firewall, OSPF',
      items: [
        { cmd: 'Ancaman & Layanan Keamanan (X.800)', desc: 'Serangan Pasif (eavesdropping/traffic analysis) vs Aktif (spoofing, MitM, replay, DoS, ARP/DNS/DHCP spoofing). CIA Triad + Authentication, Non-repudiation, Access Control.' },
        { cmd: 'Kriptografi Simetris vs Asimetris', desc: 'Simetris (DES 56-bit, 3DES, AES 128/192/256-bit, mode CBC): cepat, 1 kunci rahasia. Asimetris (RSA: C=P^e mod n, P=C^d mod n; Diffie-Hellman, ECC): sepasang kunci public/private.' },
        { cmd: 'Hash, Digital Signature, PKI & Kerberos', desc: 'Hash (MD5, SHA-2) & HMAC utk integritas. Digital Signature = enkripsi hash pakai private key pengirim (otentikasi + non-repudiation). CA menerbitkan sertifikat digital. Kerberos pakai KDC & ticket.' },
        { cmd: 'IPSec (AH vs ESP), SSL/TLS, Firewall, IDS/IPS', desc: 'IPSec Layer 3: AH (otentikasi+integritas, TANPA enkripsi) vs ESP (enkripsi + otentikasi); Transport vs Tunnel Mode. SSL/TLS di Layer Transport/Aplikasi. Firewall (packet filter/stateful), IDS (deteksi) vs IPS (cegah aktif).' },
        { cmd: 'OSPF (Open Shortest Path First)', desc: 'Link-State IGP berbasis Dijkstra (bebas batas 15 hop RIP). 3 tahap: Hello -> DBD -> LSR/LSU/LSAck. Mendukung hierarki Area (Area 0 = backbone).' }
      ],
      trap: 'Jebakan: IPSec AH TIDAK menyediakan enkripsi (kerahasiaan) — yang menyediakan enkripsi adalah ESP! OSPF pakai metrik cost berbasis bandwidth (bukan hop count).'
    },
    {
      bab: '15',
      file: 'Pertemuan 15 · Manajemen Jaringan & QoS',
      title: 'P15 — Traffic Shaping, Antrian M/M/1, QoS & SNMP',
      badge: 'Leaky/Token Bucket, IntServ/DiffServ, FCAPS',
      items: [
        { cmd: 'Leaky Bucket vs Token Bucket', desc: 'Leaky Bucket: keluaran laju konstan (haluskan burst, paket berlebih dibuang). Token Bucket: token terisi pada laju r, kapasitas b -> mengizinkan BURST selama token tersedia.' },
        { cmd: 'Antrian M/M/1 & Little\'s Law', desc: 'Utilisasi rho = lambda / mu (< 1). Rata-rata paket di sistem N = rho / (1 - rho). Di antrian N_q = rho^2 / (1 - rho). Waktu di sistem T = 1 / (mu - lambda). Little\'s Law: N = lambda * T.' },
        { cmd: 'Metrik Kinerja Jaringan', desc: 'Bandwidth (kapasitas maks), Throughput (laju aktual tercapai), Latency/Delay (propagation + transmission + queueing + processing), Jitter (variasi delay), RTT, Packet Loss.' },
        { cmd: 'IntServ vs DiffServ', desc: 'IntServ: per-flow reservation pakai RSVP (Guaranteed & Controlled Load, sulit diskala di backbone). DiffServ: per-class via DSCP 6-bit (EF, AF, DE PHB — scalable tanpa state per-flow).' },
        { cmd: 'SNMP, MIB, OID & FCAPS', desc: 'SNMP (Manager <-> Agent, UDP 161/162 Trap), MIB (basis data objek terkelola), SMI/ASN.1, OID (akhiran .0 utk skalar). 5 fungsi NMS (FCAPS): Fault, Configuration, Accounting, Performance, Security.' }
      ],
      trap: 'Jebakan: Di M/M/1, pastikan satuan lambda dan mu SAMA (mis. sama-sama paket/detik) dan syarat stabilitas rho = lambda/mu < 1! Ingat beda IntServ (per-flow, RSVP) vs DiffServ (per-class, DSCP).'
    }
  ],
  checklist: [
    'Membedakan Datagram vs Virtual Circuit serta menjalankan manual algoritma Dijkstra dan Bellman-Ford.',
    'Menghitung subnetting IPv4 Classful, CIDR (/n), VLSM (urut dari kebutuhan host terbesar), dan Supernetting.',
    'Melakukan kompresi alamat IPv6 (leading zero & satu kali `::`) serta membedakan mekanisme TCP vs UDP.',
    'Menjelaskan proses DHCP (DORA), NAT/PAT, Mobile IP, serta port protokol DNS, HTTP/HTTPS, FTP, SMTP/POP3/IMAP.',
    'Membedakan ATM (sel 53B), Overlay vs Peer, MPLS (LER/LSR/LSP/FEC), RSVP (receiver-initiated), RIPv2, dan OSPF.',
    'Membedakan kriptografi simetris vs asimetris, IPSec AH vs ESP, SSL/TLS, Firewall, dan IDS/IPS.',
    'Menghitung antrian M/M/1 (rho, N, N_q, T, W) serta membedakan Leaky vs Token Bucket, IntServ vs DiffServ, dan SNMP/FCAPS.'
  ]
};
