// Registry mata kuliah UAS — tambah atau isi materi matkul baru di sini
window.UAS_COURSES = [
  {
    id: 'so-praktikum',
    code: 'KOM1313',
    shortName: 'SO Praktikum',
    name: 'Sistem Operasi — UAS Praktikum',
    subtitle: 'Pertemuan 8–14 (UNIX CLI, File, Permission, Text, Process, Shell Script)',
    accent: '#5b4fe9',
    accentSoft: 'rgba(91, 79, 233, 0.14)',
    status: 'ready',
    examInfo: '45 soal campur · 30 menit · 2× attempt · Open-Book GitHub',
    repoUrl: 'https://github.com/auriza/os-lab',
    repoLabel: 'Repo GitHub os-lab',
    dataKey: 'so'
  },
  {
    id: 'so-kuliah',
    code: 'KOM1313',
    shortName: 'SO Kuliah',
    name: 'Sistem Operasi — UAS Kuliah',
    subtitle: 'Pertemuan 8–14: Memori Utama, Memori Virtual, Mass Storage, File-System Interface & Implementation, Security, Virtual Machine',
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.14)',
    status: 'ready',
    examInfo: '85 soal campur (3 paket · +Simulasi Kisi-Kisi 35 Soal 100 mnt) · Pembahasan per-opsi · Cheat Sheet A4 Siap',
    repoUrl: 'https://class.ipb.ac.id/course/view.php?id=794',
    repoLabel: 'LMS CLASS-IPB',
    a4CheatsheetUrl: 'cheatsheet-a4/citsit-a4-so-uas.html',
    dataKey: 'so_kuliah'
  },
  {
    id: 'ai',
    code: 'KOM1327',
    shortName: 'AI',
    name: 'Kecerdasan Buatan',
    subtitle: 'Kuliah 8–13: Inference & FOL, Naive Bayes, Bayesian Network, Decision Tree, Neural Network (Backprop), Deep Learning',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.14)',
    status: 'ready',
    examInfo: '6 Paket Simulasi Tertulis (120 mnt · +Top 5 Prediksi & UAS 2025) · 50 Soal Cepat · Cheat Sheet A4 Siap',
    repoUrl: 'https://class.ipb.ac.id/course/view.php?id=797',
    repoLabel: 'LMS CLASS-IPB',
    a4CheatsheetUrl: 'cheatsheet-a4/citsit-a4-ai-uas.html',
    dataKey: 'ai'
  },
  {
    id: 'analgor',
    code: 'KOM1303',
    shortName: 'Analgor',
    name: 'Analisis Algoritme',
    subtitle: 'Pertemuan 8–13: Divide & Conquer, Dynamic Programming, Greedy, Backtracking, Algoritma Graf, P vs NP',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    status: 'ready',
    examInfo: '110 soal Exam IPB (4 paket · +Prediksi Final 40 Soal 120 mnt) · Pembahasan per-opsi · Cheat Sheet A4 Siap',
    repoUrl: 'https://class.ipb.ac.id/course/view.php?id=793',
    repoLabel: 'LMS CLASS-IPB',
    a4CheatsheetUrl: 'cheatsheet-a4/citsit-a4-analgor-uas.html',
    dataKey: 'analgor'
  },
  {
    id: 'kdjk',
    code: 'KOM1314',
    shortName: 'KDJK',
    name: 'Komunikasi Data dan Jaringan Komputer',
    subtitle: 'Pertemuan 9–15: Packet-Switching, IPv4 Classful & CIDR, IPv6, TCP/UDP, Routing Statis/RIPv2/OSPF, Network Security, QoS',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    status: 'ready',
    examInfo: '90 soal campur (3 paket · +Prediksi Final 40 Soal 120 mnt) · 6 Esai Hitungan · Cheat Sheet A4 Siap',
    repoUrl: 'https://class.ipb.ac.id/course/view.php?id=795',
    repoLabel: 'LMS CLASS-IPB',
    a4CheatsheetUrl: 'cheatsheet-a4/citsit-a4-kdjk-uas.html',
    dataKey: 'kdjk'
  },
  {
    id: 'si',
    code: 'KOM133A',
    shortName: 'SI',
    name: 'Sistem Informasi',
    subtitle: 'Kuliah 8–14: Enterprise Applications, E-Commerce, KM & AI, Decision Making, Building IS, Managing IS Projects, Global Systems',
    accent: '#ec4899',
    accentSoft: 'rgba(236, 72, 153, 0.14)',
    status: 'ready',
    examInfo: '357 soal campur (5 paket + Ujian Per Materi) · Pembahasan per-opsi · 10 Esai & 10 Studi Kasus',
    repoUrl: 'https://class.ipb.ac.id/course/view.php?id=798',
    repoLabel: 'LMS CLASS-IPB',
    dataKey: 'si'
  }
];

window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
