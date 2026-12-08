window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.kdjk = {
  packages: [],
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
