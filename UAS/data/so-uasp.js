window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.so = {
  "cheatsheet": [
    {
      "bab": "08",
      "file": "08-intro-cli.md",
      "title": "08. UNIX Command Line, Akun, Komunikasi & Shortcut",
      "badge": "Info Sistem & Sesi",
      "items": [
        {
          "cmd": "ssh [-X] USER@HOST",
          "desc": "Login ke komputer remote. -X: X forwarding (GUI)."
        },
        {
          "cmd": "echo [-n] STRING",
          "desc": "Cetak teks. -n: tanpa newline di akhir."
        },
        {
          "cmd": "hostname [-I]",
          "desc": "Nama host sistem. -I: tampilkan alamat IP."
        },
        {
          "cmd": "uname [-a]",
          "desc": "Info kernel sistem. -a: semua info kernel."
        },
        {
          "cmd": "uptime / date [+FMT] / cal [[M] Y]",
          "desc": "Lama sistem jalan / tanggal & waktu / kalender (contoh: cal 12 2026)."
        },
        {
          "cmd": "whoami / who [-q|-w] / w / last",
          "desc": "User efektif / siapa login (-q jumlah, -w write status +/-/?) / siapa login + aktivitas / riwayat login terakhir."
        },
        {
          "cmd": "passwd / adduser / deluser",
          "desc": "Ganti password / sudo adduser USER [GROUP] / sudo deluser [--remove-home] USER."
        },
        {
          "cmd": "write / mesg [y|n] / mail",
          "desc": "Kirim pesan ke user login / kontrol izin pesan terminal / baca & kirim email (akhiri pesan dengan Ctrl+D)."
        },
        {
          "cmd": "Shortcut Terminal",
          "desc": "Tab (autocomplete), Up/Down (riwayat), Ctrl+D (EOF / akhiri teks), Ctrl+C (akhiri proses), Ctrl+L (bersihkan layar), Ctrl+W (hapus 1 kata ke belakang)."
        }
      ],
      "trap": "Jebakan: Ctrl+D = EOF (akhiri input mail/teks), Ctrl+C = akhiri proses (SIGINT). who -q = jumlah user login, bukan daftar login terakhir (itu last)."
    },
    {
      "bab": "09",
      "file": "09-file.md",
      "title": "09. File, Direktori, Disk & Simbol Path",
      "badge": "Navigasi & CRUD",
      "items": [
        {
          "cmd": "file FILE / pwd / cd [DIR]",
          "desc": "Cek jenis file / cetak direktori aktif / pindah direktori (cd tanpa argumen -> home ~)."
        },
        {
          "cmd": "ls [-a -l -h -i]",
          "desc": "List isi folder. -a semua termasuk dotfile, -l format panjang, -h human-readable, -i nomor inode."
        },
        {
          "cmd": "touch FILE / mkdir [-p] DIR",
          "desc": "Update timestamp atau buat file kosong jika belum ada / buat folder (-p buat parent jika belum ada)."
        },
        {
          "cmd": "cp [-r -f -i] SRC DEST",
          "desc": "Salin file/folder. -r wajib untuk direktori seisinya, -f force, -i interactive."
        },
        {
          "cmd": "mv [-f -i] SRC DEST",
          "desc": "Pindah atau rename file/direktori."
        },
        {
          "cmd": "rm [-r -f -i] / rmdir [-p]",
          "desc": "rm -r hapus folder + isinya. rmdir HANYA hapus direktori kosong (-p hapus parent kosong)."
        },
        {
          "cmd": "tree [-L N -d -h]",
          "desc": "Struktur pohon folder. -L N kedalaman maks, -d direktori saja, -h ukuran."
        },
        {
          "cmd": "du [-d N -h -s] / df [-h -i -T]",
          "desc": "du = estimasi ruang terpakai (-s total saja). df = ruang disk tersisa (-i inode, -T tipe filesystem)."
        },
        {
          "cmd": "Simbol & Dotfile",
          "desc": "~ (home /home/$USER), . (dir saat ini), .. (dir parent), / (root). Dotfile diawali titik (.), tersembunyi, biasa utk konfigurasi. Path absolut mulai /, relatif dari posisi sekarang."
        }
      ],
      "trap": "Jebakan: rmdir GAGAL kalau direktori ada isinya (pakai rm -r). Jangan tertukar du (disk usage/terpakai) vs df (disk free/tersisa)."
    },
    {
      "bab": "10",
      "file": "10-permission-pipe.md",
      "title": "10. Permission, Hard/Sym Link & File Stream",
      "badge": "Akses, Link, Redirect",
      "items": [
        {
          "cmd": "Ownership & chown [-R]",
          "desc": "chown [-R] OWNER[:GROUP] FILE. HANYA superuser (root) yang bisa mengubah owner file."
        },
        {
          "cmd": "chmod [-R] MODE FILE",
          "desc": "Simbolis: [ugoa][+-=][rwx] (mis. u+x, go-w, u=rwx,go=rx). Oktal: r=4, w=2, x=1 (755=rwxr-xr-x, 750=rwxr-x---, 640=rw-r-----, 444=r--r--r--)."
        },
        {
          "cmd": "Arti r, w, x di Direktori",
          "desc": "r = list isi folder, w = tambah/hapus file di folder, x = masuk (enter/cd) ke folder."
        },
        {
          "cmd": "Hard Link: ln TARGET LINK",
          "desc": "Mengacu ke INODE. Rename/hapus nama asli TIDAK rusak. Hanya dalam 1 partisi. Tidak bisa ke direktori."
        },
        {
          "cmd": "Symlink: ln -s TARGET LINK",
          "desc": "Mengacu ke NAMA FILE. Rename file asli -> BROKEN LINK. Bisa lintas partisi & bisa ke direktori."
        },
        {
          "cmd": "3 Stream Standar (FD)",
          "desc": "0 = stdin (<), 1 = stdout (> timpa, >> append), 2 = stderr (2>)."
        },
        {
          "cmd": "Pipe (|) & Redirect",
          "desc": "Pipe menyalurkan stdout proses 1 -> stdin proses 2 (who | wc -l). Contoh redirect: date > now.txt 2> err.txt, rev < now.txt > rev.txt."
        }
      ],
      "trap": "Jebakan: Urutan ln selalu TARGET dulu baru LINK-NAME (ln -s /etc/passwd pintas). Symlink jadi broken jika target di-rename; hard link aman."
    },
    {
      "bab": "11",
      "file": "11-text-process.md",
      "title": "11. Pencarian, Pemrosesan Teks & Regex",
      "badge": "Find, Pipe & Regex",
      "items": [
        {
          "cmd": "man [-k] / which / locate [-c -i]",
          "desc": "man (-k cari keyword, / cari, n next, N prev, q quit). which = lokasi binary. locate = cari cepat by nama (-c jumlah, -i ignore-case)."
        },
        {
          "cmd": "find [PATH] [TEST]",
          "desc": "-name / -iname, -size [+-]N[kMG], -mtime [+-]N (ubah), -atime [+-]N (akses), -empty, -type [d|f|l]. (+ = lebih dari, - = kurang dari)."
        },
        {
          "cmd": "xargs COMMAND",
          "desc": "Ubah tiap baris stdin menjadi argumen perintah (find . -name '*.bak' | xargs rm)."
        },
        {
          "cmd": "cat / split / head / tail",
          "desc": "cat gabung & cetak. split (-b byte, -l baris). head/tail default 10 baris (-n baris, -c karakter)."
        },
        {
          "cmd": "sort [-n -r -k -t] & uniq [-c -i]",
          "desc": "sort: -n numerik, -r terbalik, -k kolom, -t pemisah. uniq: hapus duplikat BERURUTAN (-c hitung) -> selalu sort dulu!"
        },
        {
          "cmd": "tr [-d -s] SET1 [SET2]",
          "desc": "Translasi karakter dari stdin (tr 'a-z' 'A-Z' < file). -d hapus, -s squeeze pengulangan."
        },
        {
          "cmd": "grep [-c -i -r -v -E] 'PAT' FILE",
          "desc": "Cari baris cocok pola. -c hitung baris, -i ignore-case, -r rekursif, -v INVERT (yang TIDAK cocok), -E extended regex."
        },
        {
          "cmd": "sed [-e -i -E] 's/A/B/[g]' FILE",
          "desc": "Stream editor. Tanpa -i TIDAK mengubah file asli (hanya output). -i edit in-place."
        },
        {
          "cmd": "cut / paste / join / diff / wc",
          "desc": "cut (-d delimiter, -f field, -c char). paste (-d, -s serial). join (-1, -2, -t). diff (-u unified, -y side-by-side). wc (-l baris, -w kata, -c byte/char)."
        },
        {
          "cmd": "Regex Dasar",
          "desc": ". (apa pun selain newline), [abc], [^abc] (bukan), \\w [A-Za-z0-9_], \\d [0-9], \\s spasi, ^ awal baris, $ akhir baris, * (0+), + (1+), ? (0/1), {n}, {n,m}, (...) grup, \\1 backref."
        }
      ],
      "trap": "Jebakan: cut pakai -d untuk delimiter, sedangkan sort & join pakai -t! grep -v mencetak baris yang TIDAK cocok. find -mtime -3 = kurang dari 3 hari, +30 = lebih dari 30 hari."
    },
    {
      "bab": "12",
      "file": "12-job-control.md",
      "title": "12. Manajemen Proses & Job Control",
      "badge": "PID, Nice, Signal, Jobs",
      "items": [
        {
          "cmd": "ps [-A -F -L] / pstree [-n -p]",
          "desc": "ps: -A semua proses, -F full, -L thread (LWP). pstree: pohon proses (-p PID, -n urut PID)."
        },
        {
          "cmd": "htop / Atribut Proses",
          "desc": "PR/NI (prioritas/nice), VIRT (memori virtual), RES (fisik/residen), SHR (shared). Status S: R running, S sleeping, D waiting disk, T stopped."
        },
        {
          "cmd": "pidof PROG / pgrep [-u -g -l]",
          "desc": "Dapatkan PID dari nama program berjalan."
        },
        {
          "cmd": "kill [OPT] PID / pkill [OPT] PROG",
          "desc": "Kirim sinyal. DEFAULT = SIGTERM! Opsi: -INT, -KILL, -STOP, -CONT. kill pakai PID (atau %JOB), pkill pakai nama program."
        },
        {
          "cmd": "nice [-n N] CMD / renice [-n] N PID",
          "desc": "Rentang nice: -20 (prioritas TERTINGGI) s.d. 19 (TERENDAH). Default nice = 10. nice utk proses baru, renice utk proses sudah berjalan."
        },
        {
          "cmd": "pmap / lsof / timeout / prlimit / time / strace / objdump",
          "desc": "pmap (memory map), lsof (file terbuka), timeout DUR CMD, prlimit (-t/-s/-v/-n), /usr/bin/time (-p/-v), strace (-c/-f/-t/-e), objdump (-d/-D/-M intel)."
        },
        {
          "cmd": "Job Control: &, jobs, fg, bg, at",
          "desc": "CMD & (jalan di background), Ctrl+Z (stop/suspend job foreground), jobs (daftar job), fg %N (ke foreground), bg %N (lanjut di background), kill -TERM %N, at HH:MM (-l list, -r remove)."
        }
      ],
      "trap": "Jebakan: Nilai nice -20 adalah prioritas PALING TINGGI (bukan 19). Sinyal default kill adalah SIGTERM (bukan SIGKILL). Job spec pakai % (fg %1, bg %1, kill -STOP %1)."
    },
    {
      "bab": "13",
      "file": "13-shell-script.md",
      "title": "13. Shell Scripting (POSIX sh)",
      "badge": "Variabel, Ekspansi, Kontrol",
      "items": [
        {
          "cmd": "Struktur & Eksekusi Script",
          "desc": "Baris 1: #!/bin/sh, akhir: exit 0. Wajib beri izin execute: chmod +x script lalu jalankan ./script."
        },
        {
          "cmd": "Variabel & read",
          "desc": "Semua tipe data adalah string. TIDAK BOLEH ada spasi di sekitar = (x=5 benar, x = 5 SALAH). read var baca 1 baris input."
        },
        {
          "cmd": "Pathname Expansion (Globbing)",
          "desc": "* (0+ char), ? (tepat 1 char), [...] (1 char dalam range), [!...] (1 char SELAIN range)."
        },
        {
          "cmd": "Parameter Expansion",
          "desc": "web='cs.ipb.ac.id': ${#web} -> 12 (panjang), ${web%.ac.id} -> cs.ipb (buang suffix), ${web#cs.} -> ipb.ac.id (buang prefix)."
        },
        {
          "cmd": "Command & Arithmetic Expansion",
          "desc": "$(cmd) -> jalankan perintah & ambil outputnya. $((x + y)) -> evaluasi aritmatika (hasil perbandingan: 1=true, 0=false)."
        },
        {
          "cmd": "Parameter Khusus",
          "desc": "$0 (nama program), $1..$n (argumen), $@ (semua argumen), $# (jumlah argumen), $? (exit status terakhir), $! (PID background terakhir), $$ (PID shell)."
        },
        {
          "cmd": "Test [ EXPR ] & Exit Status",
          "desc": "Exit status 0 = TRUE, 1 = FALSE! File: -f biasa, -d direktori, -r baca, -w tulis. String: =. Angka: -eq, -lt, -gt."
        },
        {
          "cmd": "Kontrol Aliran & seq",
          "desc": "if ... then ... elif ... else ... fi | case W in PAT) ... ;; esac | for i in $(seq 1 2 7); do ... done | while / until | func() { ... }."
        }
      ],
      "trap": "Jebakan: Di [ ... ], 0 = TRUE dan 1 = FALSE! Sedangkan di dalam $((x > y)), 1 = TRUE dan 0 = FALSE. Di assignment x=5 tidak boleh ada spasi. # hapus prefix (kiri), % hapus suffix (kanan)."
    },
    {
      "bab": "14",
      "file": "14-misc.md",
      "title": "14. Kompresi, Konversi File & Info Hardware (Bonus)",
      "badge": "Tar, Zip, Konversi, HW",
      "items": [
        {
          "cmd": "tar / gzip / gunzip",
          "desc": "Compress: tar -czf arsip.tar.gz FILE... | Extract: tar -xzf arsip.tar.gz [-C DIR]. (-c create, -x extract, -z gzip, -f file, -C chdir)."
        },
        {
          "cmd": "zip / unzip",
          "desc": "zip [-e encrypt, -r recursive] ARCHIVE FILE... | unzip ARCHIVE [-d DIR]."
        },
        {
          "cmd": "convert / ffmpeg / pandoc",
          "desc": "convert (citra: -resize, -blur, -canny, -negate, -paint). ffmpeg (-i, -c copy, -ss, -to, -vn). pandoc (md -> html/pdf/beamer, -s standalone, -t format)."
        },
        {
          "cmd": "tesseract / espeak / dot",
          "desc": "tesseract (OCR citra->teks, -l bahasa). espeak (teks->suara, -v id, -p pitch, -s speed). dot (teks->graf, -Tpng/-Tsvg)."
        },
        {
          "cmd": "Info Hardware & Memori",
          "desc": "lscpu (CPU), lshw (-short/-html), lspci (-k/-v), lsusb (-t/-v), lsblk (-m/-t), lslocks (-p), lsof (-p/-u/-i/-U), free -h (RAM), vmstat (-d/-s/-w), sensors."
        }
      ],
      "trap": "Jebakan: Ekstrak ke direktori tertentu di tar pakai -C DIR, sedangkan di unzip pakai -d DIR."
    }
  ],
  "packages": [
    {
      "id": "uasp-p1",
      "title": "Paket 1: Bank 45 Soal Campur (Latihan PDF)",
      "subtitle": "Pertemuan 8–13 • 18 PG + 10 B/S + 10 Isian + 7 Tebak Output • 30 Menit",
      "durationSec": 1800,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "q": "Opsi `hostname` untuk menampilkan alamat IP adalah ...",
          "options": [
            "-a",
            "-I",
            "-u",
            "-t"
          ],
          "answer": 1,
          "explain": "Opsi `-I` pada `hostname` menampilkan alamat IP host."
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "q": "Fungsi perintah `who -q` adalah ...",
          "options": [
            "menampilkan daftar login terakhir semua user",
            "menampilkan proses milik user yang login",
            "menampilkan jumlah user yang sedang login",
            "menampilkan status pesan (write status) user"
          ],
          "answer": 2,
          "explain": "`who -q` (quantity) menampilkan jumlah user yang sedang login. Daftar login terakhir = `last`, write status = `who -w`."
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "q": "Pada perintah `mail`, kombinasi tombol untuk mengakhiri isi pesan (EOF) adalah ...",
          "options": [
            "Ctrl+D",
            "Ctrl+C",
            "Ctrl+L",
            "Ctrl+W"
          ],
          "answer": 0,
          "explain": "`Ctrl+D` menandakan End-Of-File (EOF) untuk mengakhiri input teks; `Ctrl+C` mengakhiri proses."
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Perintah untuk menghapus direktori `proyek` beserta seluruh isinya adalah ...",
          "options": [
            "rmdir proyek",
            "rm proyek",
            "rmdir -p proyek",
            "rm -r proyek"
          ],
          "answer": 3,
          "explain": "`rmdir` hanya untuk direktori kosong; direktori berisi file harus dihapus dengan `rm -r` (recursive)."
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Opsi `-p` pada `mkdir -p a/b/c` berfungsi untuk ...",
          "options": [
            "mengatur permission direktori",
            "membuat direktori parent jika diperlukan",
            "menampilkan proses pembuatan direktori",
            "mencetak path direktori"
          ],
          "answer": 1,
          "explain": "`-p` (parent) otomatis membuat direktori induk jika belum ada."
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Perintah untuk menampilkan semua file, termasuk dotfile, dalam format panjang adalah ...",
          "options": [
            "ls -l",
            "ls -a",
            "ls -al",
            "ls -h"
          ],
          "answer": 2,
          "explain": "`-a` menampilkan semua file termasuk dotfile, `-l` menampilkan format panjang, digabung menjadi `ls -al`."
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Permission `rwxr-x---` dalam format oktal adalah ...",
          "options": [
            "750",
            "755",
            "640",
            "570"
          ],
          "answer": 0,
          "explain": "`rwx` = 4+2+1 = 7, `r-x` = 4+0+1 = 5, `---` = 0 -> `750`."
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "File `data.txt` memiliki satu hard link dan satu symbolic link. Setelah `data.txt` diganti namanya, link yang menjadi broken adalah ...",
          "options": [
            "hard link",
            "keduanya",
            "tidak ada",
            "symbolic link"
          ],
          "answer": 3,
          "explain": "Symbolic link mengacu ke nama file sehingga menjadi broken link jika target di-rename; hard link mengacu ke inode."
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Karakter redirect untuk mengarahkan `stderr` ke suatu file adalah ...",
          "options": [
            ">",
            "2>",
            "<",
            ">>"
          ],
          "answer": 1,
          "explain": "`2>` mengarahkan `stderr` (file descriptor 2). `>` dan `>>` untuk `stdout`, `<` untuk `stdin`."
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Opsi `find` untuk mencari file yang diubah kurang dari 3 hari yang lalu adalah ...",
          "options": [
            "-atime +3",
            "-mtime +3",
            "-mtime -3",
            "-size -3"
          ],
          "answer": 2,
          "explain": "`-mtime` untuk waktu modifikasi, tanda `-3` berarti kurang dari 3 hari (`+3` = lebih dari 3 hari)."
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Perintah `sort -t: -k3 -n /etc/passwd` mengurutkan baris berdasarkan ...",
          "options": [
            "kolom ke-3 secara numerik dengan pemisah :",
            "kolom ke-3 secara alfabetis terbalik",
            "karakter ke-3 dengan pemisah spasi",
            "baris ke-3 saja"
          ],
          "answer": 0,
          "explain": "`-t:` pemisah titik dua, `-k3` kolom ke-3, `-n` urutan numerik."
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Pada regex, simbol `.` mencocokkan ...",
          "options": [
            "awal baris",
            "akhir baris",
            "hanya karakter titik",
            "karakter apa pun selain newline"
          ],
          "answer": 3,
          "explain": "Titik `.` pada regex mencocokkan satu karakter apa pun selain newline."
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Sinyal default yang dikirim oleh `kill PID` tanpa opsi adalah ...",
          "options": [
            "SIGKILL",
            "SIGTERM",
            "SIGSTOP",
            "SIGINT"
          ],
          "answer": 1,
          "explain": "`kill` tanpa opsi secara default mengirim `SIGTERM` (15), bukan `SIGKILL`."
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Nilai `nice` dengan prioritas paling tinggi adalah ...",
          "options": [
            "-20",
            "0",
            "10",
            "19"
          ],
          "answer": 0,
          "explain": "Rentang `nice` adalah `-20` (prioritas tertinggi) sampai `19` (prioritas terendah)."
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Sebuah job dihentikan sementara dengan `Ctrl+Z`. Perintah untuk melanjutkannya di background adalah ...",
          "options": [
            "fg %1",
            "jobs %1",
            "bg %1",
            "kill -STOP %1"
          ],
          "answer": 2,
          "explain": "`bg %JOB` melanjutkan job yang berstatus stopped di background."
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Parameter khusus shell yang berisi jumlah seluruh argumen pada script adalah ...",
          "options": [
            "$$",
            "$?",
            "$!",
            "$#"
          ],
          "answer": 3,
          "explain": "`$#` = jumlah argumen; `$$` = PID shell; `$?` = exit status terakhir; `$!` = PID background terakhir."
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Parameter khusus `$?` berisi ...",
          "options": [
            "PID proses shell",
            "status keluaran perintah terakhir",
            "nama program",
            "PID proses background terakhir"
          ],
          "answer": 1,
          "explain": "`$?` menyimpan exit status perintah terakhir (`0` berarti sukses/true)."
        },
        {
          "id": 18,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Agar script `hello` dapat dijalankan dengan `./hello`, perintah yang diperlukan adalah ...",
          "options": [
            "chmod -x hello",
            "chown hello",
            "chmod +x hello",
            "ln -s hello ./hello"
          ],
          "answer": 2,
          "explain": "Script harus diberi permission execute dengan `chmod +x hello`."
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "08",
          "points": 2,
          "q": "`echo -n \"halo\"` mencetak teks tanpa karakter newline di akhir.",
          "answer": true,
          "explain": "Benar. Opsi `-n` pada `echo` menghilangkan newline di akhir."
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "09",
          "points": 2,
          "q": "`rmdir` dapat menghapus direktori yang masih berisi file.",
          "answer": false,
          "explain": "Salah. `rmdir` hanya dapat menghapus direktori kosong; gunakan `rm -r` untuk direktori berisi file."
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "09",
          "points": 2,
          "q": "Jika file belum ada, `touch FILE` akan membuat file kosong bernama `FILE`.",
          "answer": true,
          "explain": "Benar. `touch` membuat file kosong jika belum ada, atau memperbarui waktu akses/modifikasi jika sudah ada."
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Hanya superuser yang dapat mengubah kepemilikan (owner) sebuah file.",
          "answer": true,
          "explain": "Benar. Mengubah owner dengan `chown` hanya dapat dilakukan oleh superuser."
        },
        {
          "id": 23,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Hard link dapat dibuat lintas partisi.",
          "answer": false,
          "explain": "Salah. Hard link hanya bisa dalam satu partisi; symbolic link yang bisa lintas partisi."
        },
        {
          "id": 24,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Perintah `date > now.txt 2> err.txt` menyimpan `stdout` ke `now.txt` dan `stderr` ke `err.txt`.",
          "answer": true,
          "explain": "Benar. `>` mengarahkan `stdout`, sedangkan `2>` mengarahkan `stderr`."
        },
        {
          "id": 25,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "`grep -v 'error' log.txt` mencetak baris yang mengandung kata `error`.",
          "answer": false,
          "explain": "Salah. Opsi `-v` (invert) mencetak baris yang TIDAK cocok dengan pola."
        },
        {
          "id": 26,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "`find` dapat menyaring file berdasarkan ukuran dan waktu, sedangkan `locate` mencari file berdasarkan namanya.",
          "answer": true,
          "explain": "Benar. `find` mendukung `-size`, `-mtime`, `-atime`, dll.; `locate` mencari berdasarkan nama di database."
        },
        {
          "id": 27,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "`renice` digunakan untuk mengubah prioritas proses yang sudah berjalan.",
          "answer": true,
          "explain": "Benar. `renice` mengubah prioritas proses berjalan, sedangkan `nice` menjalankan proses baru dengan prioritas tertentu."
        },
        {
          "id": 28,
          "type": "bs",
          "bab": "13",
          "points": 2,
          "q": "Penulisan `x = 5` (dengan spasi di sekitar `=`) adalah cara yang valid untuk mengisi variabel di shell script.",
          "answer": false,
          "explain": "Salah. Tidak boleh ada spasi di sekitar `=`; penulisan yang benar adalah `x=5`."
        },
        {
          "id": 29,
          "type": "isian",
          "bab": "08",
          "points": 2,
          "q": "Tulis perintah untuk menampilkan kalender bulan Desember 2026.",
          "accepted": [
            "cal 12 2026"
          ],
          "displayAnswer": "cal 12 2026",
          "explain": "Format `cal [MONTH] YEAR` -> `cal 12 2026`."
        },
        {
          "id": 30,
          "type": "isian",
          "bab": "09",
          "points": 2,
          "q": "Tulis perintah untuk menyalin direktori `proyek` beserta isinya ke direktori `cadangan`.",
          "accepted": [
            "cp -r proyek cadangan",
            "cp -R proyek cadangan",
            "cp -r proyek cadangan/"
          ],
          "displayAnswer": "cp -r proyek cadangan",
          "explain": "Gunakan opsi `-r` (recursive) pada `cp` untuk menyalin direktori beserta isinya."
        },
        {
          "id": 31,
          "type": "isian",
          "bab": "09",
          "points": 2,
          "q": "Tulis perintah untuk mengganti nama file `a.txt` menjadi `b.txt`.",
          "accepted": [
            "mv a.txt b.txt"
          ],
          "displayAnswer": "mv a.txt b.txt",
          "explain": "Perintah `mv SOURCE DEST` digunakan untuk memindahkan sekaligus mengganti nama file."
        },
        {
          "id": 32,
          "type": "isian",
          "bab": "10",
          "points": 2,
          "q": "Tulis perintah untuk membuat symbolic link bernama `pintas` yang menunjuk ke `/etc/passwd`.",
          "accepted": [
            "ln -s /etc/passwd pintas"
          ],
          "displayAnswer": "ln -s /etc/passwd pintas",
          "explain": "Urutan `ln -s TARGET LINK-NAME` -> `ln -s /etc/passwd pintas`."
        },
        {
          "id": 33,
          "type": "isian",
          "bab": "10",
          "points": 2,
          "q": "Tulis perintah `chmod` format simbolis untuk menambahkan izin execute bagi owner pada file `skrip.sh`.",
          "accepted": [
            "chmod u+x skrip.sh"
          ],
          "displayAnswer": "chmod u+x skrip.sh",
          "explain": "`u` = user owner, `+x` = tambah execute -> `chmod u+x skrip.sh`."
        },
        {
          "id": 34,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah untuk menampilkan jumlah baris pada `/etc/passwd` yang memuat kata `bash`.",
          "accepted": [
            "grep -c 'bash' /etc/passwd",
            "grep -c \"bash\" /etc/passwd",
            "grep -c bash /etc/passwd",
            "grep 'bash' /etc/passwd | wc -l",
            "grep bash /etc/passwd | wc -l"
          ],
          "displayAnswer": "grep -c 'bash' /etc/passwd",
          "explain": "Opsi `-c` pada `grep` mencetak jumlah baris yang cocok (atau bisa `grep bash /etc/passwd | wc -l`)."
        },
        {
          "id": 35,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah untuk mengubah huruf kecil menjadi huruf kapital pada masukan dari `stdin`.",
          "accepted": [
            "tr a-z A-Z",
            "tr 'a-z' 'A-Z'",
            "tr \"a-z\" \"A-Z\"",
            "tr [:lower:] [:upper:]",
            "tr '[:lower:]' '[:upper:]'"
          ],
          "displayAnswer": "tr a-z A-Z",
          "explain": "`tr` mentranslasi karakter dari SET1 (`a-z`) ke SET2 (`A-Z`) pada `stdin`."
        },
        {
          "id": 36,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah untuk menampilkan isi `data.txt` dengan kata `kucing` diganti menjadi `anjing` (tanpa mengubah file asli).",
          "accepted": [
            "sed 's/kucing/anjing/' data.txt",
            "sed 's/kucing/anjing/g' data.txt",
            "sed \"s/kucing/anjing/\" data.txt",
            "sed \"s/kucing/anjing/g\" data.txt"
          ],
          "displayAnswer": "sed 's/kucing/anjing/' data.txt",
          "explain": "`sed 's/SEARCH/REPLACE/' FILE` mengganti pola pada output tanpa mengubah file asli (karena tanpa `-i`)."
        },
        {
          "id": 37,
          "type": "isian",
          "bab": "12",
          "points": 2,
          "q": "Tulis perintah untuk mendapatkan PID dari proses bernama `sleep`.",
          "accepted": [
            "pidof sleep",
            "pgrep sleep"
          ],
          "displayAnswer": "pidof sleep",
          "explain": "`pidof sleep` (atau `pgrep sleep`) mengembalikan PID proses yang sedang berjalan."
        },
        {
          "id": 38,
          "type": "isian",
          "bab": "12",
          "points": 2,
          "q": "Tulis perintah untuk menjalankan `sleep 100` dengan nilai `nice` 10 di background.",
          "accepted": [
            "nice -n 10 sleep 100 &",
            "nice sleep 100 &"
          ],
          "displayAnswer": "nice -n 10 sleep 100 &",
          "explain": "`nice -n 10` mengatur prioritas nice 10 (juga nilai default `nice`), dan `&` menjalankan di background."
        },
        {
          "id": 39,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Apa keluaran potongan script berikut?",
          "code": "x=5; y=3\necho $((x + y)) $((x % y))",
          "accepted": [
            "8 2"
          ],
          "displayAnswer": "8 2",
          "explain": "5 + 3 = 8 dan sisa bagi 5 % 3 = 2, sehingga tercetak `8 2`."
        },
        {
          "id": 40,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Apa keluaran potongan script berikut? (pisahkan baris dengan spasi atau enter)",
          "code": "web=\"cs.ipb.ac.id\"\necho ${#web}\necho ${web%.ac.id}",
          "accepted": [
            "12\ncs.ipb",
            "12 cs.ipb"
          ],
          "displayAnswer": "12\ncs.ipb",
          "explain": "`${#web}` = 12 (panjang string `cs.ipb.ac.id`), `${web%.ac.id}` membuang sufiks `.ac.id` -> `cs.ipb`."
        },
        {
          "id": 41,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Apa keluaran potongan script berikut?",
          "code": "for i in $(seq 1 2 7); do\n    echo $i\ndone",
          "accepted": [
            "1\n3\n5\n7",
            "1 3 5 7",
            "1, 3, 5, 7"
          ],
          "displayAnswer": "1\n3\n5\n7",
          "explain": "`seq 1 2 7` menghasilkan deret dari 1 dengan langkah 2 sampai 7: `1, 3, 5, 7` (masing-masing di baris baru)."
        },
        {
          "id": 42,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Apa keluaran potongan script berikut?",
          "code": "[ 10 -gt 9 ]; echo $?\n[ \"cat\" = \"dog\" ]; echo $?",
          "accepted": [
            "0\n1",
            "0 1"
          ],
          "displayAnswer": "0\n1",
          "explain": "10 > 9 bernilai benar -> exit status `0`. \"cat\" = \"dog\" bernilai salah -> exit status `1`."
        },
        {
          "id": 43,
          "type": "output",
          "bab": "11",
          "points": 3,
          "q": "Apa keluaran perintah berikut?",
          "code": "echo \"a:b:c\" | cut -d: -f2,3 | tr ':' '-'",
          "accepted": [
            "b-c"
          ],
          "displayAnswer": "b-c",
          "explain": "`cut -d: -f2,3` mengambil kolom 2 dan 3 (`b:c`), lalu `tr ':' '-'` mengubah `:` menjadi `-` -> `b-c`."
        },
        {
          "id": 44,
          "type": "output",
          "bab": "10",
          "points": 3,
          "q": "Perintah `ls /tidak_ada 2> err.txt` dijalankan saat `/tidak_ada` tidak ada. Apa yang tampil di layar dan apa yang tersimpan di `err.txt`?",
          "keywords": [
            "kosong",
            "tidak",
            "error",
            "err.txt"
          ],
          "displayAnswer": "Layar: kosong (tidak tampil apa-apa). File err.txt: berisi pesan error dari ls.",
          "explain": "Karena `stderr` (FD 2) dialihkan ke `err.txt`, pesan error tidak muncul di layar melainkan tersimpan di `err.txt`."
        },
        {
          "id": 45,
          "type": "output",
          "bab": "12",
          "points": 6,
          "q": "Sebuah proses `sleep 100` berjalan di foreground sebagai job nomor 1. Tuliskan urutan aksi/perintah untuk menghentikannya sementara, melanjutkannya di background, lalu menghentikannya dengan sinyal TERM.",
          "keywords": [
            "ctrl+z",
            "bg %1",
            "kill"
          ],
          "displayAnswer": "Ctrl+Z\nbg %1\nkill -TERM %1",
          "explain": "1) `Ctrl+Z` (stop/suspend job 1), 2) `bg %1` (lanjutkan di background), 3) `kill -TERM %1` atau `kill %1` (hentikan dengan SIGTERM)."
        }
      ]
    },
    {
      "id": "uasp-p2",
      "title": "Paket 2: Simulasi Baru 45 Soal Campur (Attempt 2)",
      "subtitle": "Pertemuan 8–14 • Variasi Baru & Jebakan Ujian • 18 PG + 10 B/S + 10 Isian + 7 Output • 30 Menit",
      "durationSec": 1800,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "q": "Perintah untuk melihat siapa saja yang sedang login BESERTA perintah/proses yang sedang mereka jalankan adalah ...",
          "options": [
            "whoami",
            "who -q",
            "w",
            "last"
          ],
          "answer": 2,
          "explain": "`w` menampilkan siapa yang sedang login beserta aktivitas/proses yang sedang dijalankan. `who` hanya daftar login, `last` riwayat login."
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "08",
          "points": 2,
          "q": "Kombinasi shortcut terminal untuk menghapus satu kata ke belakang dari posisi kursor adalah ...",
          "options": [
            "Ctrl+L",
            "Ctrl+W",
            "Ctrl+D",
            "Ctrl+C"
          ],
          "answer": 1,
          "explain": "`Ctrl+W` menghapus satu kata ke belakang; `Ctrl+L` membersihkan layar; `Ctrl+D` EOF; `Ctrl+C` hentikan proses."
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Perintah `du -sh /var/log` berfungsi untuk ...",
          "options": [
            "menampilkan ruang disk yang masih tersisa pada /var/log",
            "menampilkan total ukuran penggunaan disk /var/log dalam format mudah dibaca",
            "menampilkan struktur pohon direktori /var/log",
            "menghapus log yang berukuran besar"
          ],
          "answer": 1,
          "explain": "`du` = disk usage, `-s` summary (total saja), `-h` human-readable. Untuk sisa ruang disk gunakan `df`."
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "09",
          "points": 2,
          "q": "Opsi `ls` untuk menampilkan nomor inode setiap file adalah ...",
          "options": [
            "-h",
            "-l",
            "-i",
            "-a"
          ],
          "answer": 2,
          "explain": "`ls -i` mencetak nomor inode setiap file."
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Pada sebuah direktori, izin `x` (execute) berarti pengguna diperbolehkan untuk ...",
          "options": [
            "menjalankan semua program di dalam direktori",
            "melihat daftar nama file di dalam direktori",
            "masuk (cd) ke dalam direktori tersebut",
            "menghapus file di dalam direktori"
          ],
          "answer": 2,
          "explain": "Pada direktori: `r` = list files, `w` = add/remove files, `x` = enter the directory (`cd`)."
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Perintah `chmod ug=rw,o= rahasia.txt` setara dengan mode oktal ...",
          "options": [
            "660",
            "640",
            "770",
            "664"
          ],
          "answer": 0,
          "explain": "`u` dan `g` mendapat `rw-` (4+2=6), `o` tidak mendapat izin `---` (0) -> `660`."
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "10",
          "points": 2,
          "q": "Perbedaan antara operator redirect `>` dan `>>` adalah ...",
          "options": [
            "`>` untuk stderr, `>>` untuk stdout",
            "`>` menimpa isi file, `>>` menambahkan (append) di akhir file",
            "`>` untuk input, `>>` untuk output",
            "tidak ada perbedaan fungsi"
          ],
          "answer": 1,
          "explain": "`>` mengarahkan `stdout` dan menimpa file lama, sedangkan `>>` menambahkan ke akhir file (append)."
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Perintah `find ~ -type d -empty` mencari ...",
          "options": [
            "semua file biasa yang berukuran 0 byte di home",
            "semua direktori kosong di direktori home",
            "semua symbolic link yang rusak di home",
            "semua file di home yang tidak bisa dibaca"
          ],
          "answer": 1,
          "explain": "`-type d` menyaring tipe direktori, `-empty` menyaring yang kosong."
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Mengapa perintah `uniq` hampir selalu didahului oleh `sort` dalam pipeline?",
          "options": [
            "karena `uniq` tidak bisa membaca dari stdin",
            "karena `uniq` hanya menghapus baris duplikat yang letaknya bersebelahan",
            "karena `uniq` otomatis mengurutkan secara numerik",
            "karena `sort` menghapus spasi di setiap baris"
          ],
          "answer": 1,
          "explain": "`uniq` hanya mendeteksi duplikat yang berdekatan/berurutan, sehingga baris yang sama harus dikumpulkan dulu dengan `sort`."
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Perintah `find . -name '*.bak' | xargs rm` menggunakan `xargs` untuk ...",
          "options": [
            "mengurutkan hasil pencarian sebelum dihapus",
            "mengubah setiap baris masukan stdin menjadi argumen bagi perintah `rm`",
            "menghapus file tanpa perlu izin write",
            "menampilkan isi file `.bak` sebelum dihapus"
          ],
          "answer": 1,
          "explain": "`xargs` mengubah baris-baris dari `stdin` menjadi argumen command di belakangnya."
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Ekspresi reguler `/^G64\\d{6}$/` mencocokkan baris yang ...",
          "options": [
            "mengandung huruf G64 di mana saja",
            "diawali G64 diikuti tepat 6 digit hingga akhir baris",
            "diawali G64 diikuti minimal 6 huruf",
            "tidak diawali G64"
          ],
          "answer": 1,
          "explain": "`^` awal baris, `G64` literal, `\\d{6}` tepat 6 digit, `$` akhir baris."
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "11",
          "points": 2,
          "q": "Opsi `-s` pada perintah `tr -s ' '` berfungsi untuk ...",
          "options": [
            "menghapus semua spasi",
            "menyusutkan (squeeze) spasi berulang menjadi satu spasi",
            "mengurutkan spasi",
            "mengganti spasi dengan tab"
          ],
          "answer": 1,
          "explain": "`tr -s` (squeeze) menghapus pengulangan karakter yang berurutan menjadi satu karakter saja. Untuk menghapus seluruhnya gunakan `-d`."
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Pada tampilan `htop`, status proses `D` menandakan proses sedang dalam keadaan ...",
          "options": [
            "running",
            "sleeping (interruptible)",
            "waiting for disk (uninterruptible sleep)",
            "stopped"
          ],
          "answer": 2,
          "explain": "Atribut `S` di `htop`: `R` running, `S` sleeping, `D` waiting for disk, `T` stopped."
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Perintah untuk mengirim sinyal `SIGKILL` ke semua proses bernama `firefox` berdasarkan namanya adalah ...",
          "options": [
            "kill -KILL firefox",
            "pkill -KILL firefox",
            "pidof -KILL firefox",
            "pgrep -KILL firefox"
          ],
          "answer": 1,
          "explain": "`pkill` mengirim sinyal berdasarkan nama program; `kill` memerlukan PID."
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "12",
          "points": 2,
          "q": "Opsi `-f` pada `strace -f COMMAND` berfungsi untuk ...",
          "options": [
            "menampilkan ringkasan jumlah syscall",
            "menelusuri juga proses child hasil fork",
            "menampilkan waktu dalam mikrodetik",
            "hanya menelusuri syscall file"
          ],
          "answer": 1,
          "explain": "`strace -f` mengikuti proses child (`-c` count/ringkasan, `-t`/`-tt` waktu, `-e` filter set syscall)."
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Pola pathname expansion `ls /bin/[!a-n]?` akan mencocokkan nama file di `/bin` yang ...",
          "options": [
            "terdiri dari 2 karakter dan karakter pertamanya BUKAN huruf a sampai n",
            "diawali huruf a sampai n dan panjangnya bebas",
            "terdiri dari 1 karakter selain a sampai n",
            "diawali tanda seru diikuti a sampai n"
          ],
          "answer": 0,
          "explain": "`[!a-n]` = 1 karakter selain a-n, `?` = tepat 1 karakter apa pun -> total 2 karakter."
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "13",
          "points": 2,
          "q": "Parameter khusus shell `$!` menyimpan ...",
          "options": [
            "PID proses shell saat ini",
            "exit status perintah terakhir",
            "PID proses background terakhir yang dijalankan",
            "nama file script yang sedang berjalan"
          ],
          "answer": 2,
          "explain": "`$!` = PID proses background terakhir; `$$` = PID shell; `$?` = exit status terakhir; `$0` = nama program."
        },
        {
          "id": 18,
          "type": "pg",
          "bab": "14",
          "points": 2,
          "q": "Perintah untuk mengekstrak arsip `backup.tar.gz` ke direktori `/tmp` adalah ...",
          "options": [
            "tar -czf backup.tar.gz -C /tmp",
            "tar -xzf backup.tar.gz -C /tmp",
            "tar -xzf backup.tar.gz -d /tmp",
            "unzip backup.tar.gz -C /tmp"
          ],
          "answer": 1,
          "explain": "`-x` extract, `-z` gzip, `-f` file, `-C` chdir (folder tujuan). Catatan: `-d` dipakai di `unzip`, bukan `tar`."
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "08",
          "points": 2,
          "q": "Perintah `mesg n` digunakan untuk menolak pesan masuk (`write`) ke terminal kita.",
          "answer": true,
          "explain": "Benar. `mesg [y|n]` mengontrol akses masuk pesan ke terminal."
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "09",
          "points": 2,
          "q": "Path `../etc/passwd` merupakan contoh dari path absolut.",
          "answer": false,
          "explain": "Salah. Path absolut selalu diawali tanda `/` (root). `../etc/passwd` adalah path relatif."
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "10",
          "points": 2,
          "q": "Symbolic link dapat dibuat mengarah ke sebuah direktori.",
          "answer": true,
          "explain": "Benar. Symlink bisa mengarah ke direktori dan lintas partisi; hard link tidak bisa."
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Secara default, perintah `head` dan `tail` tanpa opsi `-n` menampilkan 5 baris.",
          "answer": false,
          "explain": "Salah. Nilai default `head` dan `tail` adalah 10 baris."
        },
        {
          "id": 23,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Menjalankan `sed -i 's/lama/baru/g' catatan.txt` akan langsung mengubah isi file `catatan.txt`.",
          "answer": true,
          "explain": "Benar. Opsi `-i` (in-place) membuat `sed` memodifikasi file asli secara langsung."
        },
        {
          "id": 24,
          "type": "bs",
          "bab": "11",
          "points": 2,
          "q": "Pada regex, quantifier `+` berarti 0 atau lebih kemunculan.",
          "answer": false,
          "explain": "Salah. `+` berarti 1 atau lebih kemunculan; `*` yang berarti 0 atau lebih."
        },
        {
          "id": 25,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Perintah `nice sleep 60` tanpa opsi `-n` menjalankan `sleep 60` dengan nilai nice default 10.",
          "answer": true,
          "explain": "Benar. Sesuai modul Bab 12, nilai default `nice` jika `-n` tidak disebut adalah 10."
        },
        {
          "id": 26,
          "type": "bs",
          "bab": "12",
          "points": 2,
          "q": "Opsi `-L` pada `ps -L` berfungsi untuk menampilkan informasi thread (light-weight process).",
          "answer": true,
          "explain": "Benar. `ps -L` menampilkan informasi thread (LWP)."
        },
        {
          "id": 27,
          "type": "bs",
          "bab": "13",
          "points": 2,
          "q": "Di dalam perintah test `[ 5 -eq 5 ]`, jika ekspresi benar maka nilai `$?` adalah 1.",
          "answer": false,
          "explain": "Salah. Di shell, exit status `0` = TRUE (sukses) dan `1` = FALSE."
        },
        {
          "id": 28,
          "type": "bs",
          "bab": "14",
          "points": 2,
          "q": "Perintah `df -T` menampilkan sisa ruang disk beserta jenis filesystem-nya.",
          "answer": true,
          "explain": "Benar. `df` menampilkan ruang disk tersisa, dan `-T` menampilkan tipe filesystem."
        },
        {
          "id": 29,
          "type": "isian",
          "bab": "08",
          "points": 2,
          "q": "Tulis perintah untuk menampilkan seluruh informasi kernel sistem.",
          "accepted": [
            "uname -a"
          ],
          "displayAnswer": "uname -a",
          "explain": "`uname -a` (all) menampilkan seluruh informasi kernel."
        },
        {
          "id": 30,
          "type": "isian",
          "bab": "09",
          "points": 2,
          "q": "Tulis perintah untuk membuat struktur direktori `a/b/c` sekaligus (termasuk parent-nya).",
          "accepted": [
            "mkdir -p a/b/c"
          ],
          "displayAnswer": "mkdir -p a/b/c",
          "explain": "Opsi `-p` pada `mkdir` membuat direktori parent secara otomatis."
        },
        {
          "id": 31,
          "type": "isian",
          "bab": "10",
          "points": 2,
          "q": "Tulis perintah `chmod` format oktal untuk mengatur permission `rwxr-xr-x` pada file `run.sh`.",
          "accepted": [
            "chmod 755 run.sh"
          ],
          "displayAnswer": "chmod 755 run.sh",
          "explain": "`rwx`=7, `r-x`=5, `r-x`=5 -> `chmod 755 run.sh`."
        },
        {
          "id": 32,
          "type": "isian",
          "bab": "10",
          "points": 2,
          "q": "Tulis perintah untuk menghitung jumlah user yang sedang login menggunakan pipe dari `who` ke `wc`.",
          "accepted": [
            "who | wc -l"
          ],
          "displayAnswer": "who | wc -l",
          "explain": "`who` mencetak 1 baris per sesi login, lalu `wc -l` menghitung jumlah barisnya."
        },
        {
          "id": 33,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah `find` untuk mencari file di direktori home (`~`) yang ukurannya lebih dari 200 MB.",
          "accepted": [
            "find ~ -size +200M"
          ],
          "displayAnswer": "find ~ -size +200M",
          "explain": "`find ~ -size +200M` (`+` berarti lebih dari, `M` untuk megabyte)."
        },
        {
          "id": 34,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah untuk mencari secara rekursif kata `sem_post` di dalam direktori `/usr/include`.",
          "accepted": [
            "grep -r 'sem_post' /usr/include",
            "grep -r \"sem_post\" /usr/include",
            "grep -r sem_post /usr/include"
          ],
          "displayAnswer": "grep -r 'sem_post' /usr/include",
          "explain": "Opsi `-r` pada `grep` melakukan pencarian rekursif ke seluruh subdirektori."
        },
        {
          "id": 35,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah untuk menampilkan kolom ke-1 dan ke-5 dari `/etc/passwd` dengan pemisah `:`.",
          "accepted": [
            "cut -d: -f1,5 /etc/passwd",
            "cut -d ':' -f1,5 /etc/passwd",
            "cut -d : -f1,5 /etc/passwd",
            "cut -f1,5 -d: /etc/passwd"
          ],
          "displayAnswer": "cut -d: -f1,5 /etc/passwd",
          "explain": "`cut -d:` menentukan delimiter `:`, `-f1,5` mengambil kolom 1 dan 5."
        },
        {
          "id": 36,
          "type": "isian",
          "bab": "11",
          "points": 2,
          "q": "Tulis perintah untuk menampilkan 2 baris terakhir dari file `/etc/passwd`.",
          "accepted": [
            "tail -n 2 /etc/passwd",
            "tail -2 /etc/passwd"
          ],
          "displayAnswer": "tail -n 2 /etc/passwd",
          "explain": "`tail -n 2 /etc/passwd` menampilkan 2 baris terakhir."
        },
        {
          "id": 37,
          "type": "isian",
          "bab": "12",
          "points": 2,
          "q": "Tulis perintah untuk mengubah nilai `nice` proses yang sudah berjalan dengan PID `1234` menjadi `15`.",
          "accepted": [
            "renice -n 15 1234",
            "renice 15 1234",
            "renice -n 15 -p 1234"
          ],
          "displayAnswer": "renice -n 15 1234",
          "explain": "`renice [-n] NICE PID` mengubah prioritas proses yang sudah berjalan."
        },
        {
          "id": 38,
          "type": "isian",
          "bab": "14",
          "points": 2,
          "q": "Tulis perintah `tar` satu baris untuk membuat arsip terkompresi gzip bernama `lab.tar.gz` dari direktori `materi`.",
          "accepted": [
            "tar -czf lab.tar.gz materi",
            "tar -czf lab.tar.gz materi/"
          ],
          "displayAnswer": "tar -czf lab.tar.gz materi",
          "explain": "`-c` create, `-z` gzip, `-f` nama file arsip -> `tar -czf lab.tar.gz materi`."
        },
        {
          "id": 39,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Apa keluaran potongan script berikut?",
          "code": "web=\"cs.ipb.ac.id\"\necho ${web#cs.}\necho $((10 / 3))",
          "accepted": [
            "ipb.ac.id\n3",
            "ipb.ac.id 3"
          ],
          "displayAnswer": "ipb.ac.id\n3",
          "explain": "`${web#cs.}` menghapus prefix `cs.` -> `ipb.ac.id`. Pembagian integer `$((10 / 3))` menghasilkan `3`."
        },
        {
          "id": 40,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Apa keluaran potongan script berikut?",
          "code": "x=5; y=3\necho $((x > y)) $((x == y))",
          "accepted": [
            "1 0"
          ],
          "displayAnswer": "1 0",
          "explain": "Di dalam arithmetic expansion `$((...))`, ekspresi benar menghasilkan `1` (`5 > 3`) dan salah menghasilkan `0` (`5 == 3`). Jangan tertukar dengan exit status `[ ... ]`!"
        },
        {
          "id": 41,
          "type": "output",
          "bab": "11",
          "points": 3,
          "q": "Apa keluaran perintah berikut?",
          "code": "echo \"halo\" | rev | tr 'a-z' 'A-Z'",
          "accepted": [
            "OLAH"
          ],
          "displayAnswer": "OLAH",
          "explain": "`rev` membalik `halo` menjadi `olah`, lalu `tr 'a-z' 'A-Z'` mengubahnya jadi kapital `OLAH`."
        },
        {
          "id": 42,
          "type": "output",
          "bab": "11",
          "points": 3,
          "q": "Apa keluaran perintah berikut?",
          "code": "printf \"apel\\njeruk\\napel\\n\" | sort | uniq -c | wc -l",
          "accepted": [
            "2"
          ],
          "displayAnswer": "2",
          "explain": "Setelah `sort` -> `apel, apel, jeruk`. Setelah `uniq -c` -> 2 baris unik (`2 apel`, `1 jeruk`). `wc -l` menghitung 2 baris -> `2`."
        },
        {
          "id": 43,
          "type": "output",
          "bab": "13",
          "points": 3,
          "q": "Jika script `tes.sh` dipanggil dengan `./tes.sh satu dua tiga`, apa keluaran potongan kode di dalamnya?",
          "code": "echo \"$# $2\"",
          "accepted": [
            "3 dua"
          ],
          "displayAnswer": "3 dua",
          "explain": "`$#` adalah jumlah argumen (`3`), dan `$2` adalah argumen kedua (`dua`)."
        },
        {
          "id": 44,
          "type": "output",
          "bab": "10",
          "points": 3,
          "q": "Mengapa perintah `echo \"hi\" > out.txt` lalu `echo \"bye\" >> out.txt` menghasilkan 2 baris di `out.txt`, sedangkan jika keduanya memakai `>` hanya tersisa 1 baris?",
          "keywords": [
            "timpa",
            "overwrite",
            "append",
            "tambah"
          ],
          "displayAnswer": "Karena > menimpa (overwrite) isi file lama, sedangkan >> menambahkan (append) di akhir file.",
          "explain": "Operator `>` mengosongkan/menimpa file target, sedangkan `>>` menambahkan output baru di baris akhir tanpa menghapus isi sebelumnya."
        },
        {
          "id": 45,
          "type": "output",
          "bab": "13",
          "points": 6,
          "q": "Tuliskan pipeline perintah (seperti latihan `topwords` Bab 13) untuk mengambil 5 kata terbanyak dari `stdin` (langkah: lowercase -> 1 kata per baris -> sort -> hitung duplikat -> urut numerik turun -> ambil 5 teratas).",
          "keywords": [
            "tr",
            "sort",
            "uniq -c",
            "sort -nr",
            "head"
          ],
          "displayAnswer": "tr A-Z a-z | tr -cs a-z '\\n' | sort | uniq -c | sort -nr | head -n 5",
          "explain": "Pola klasik UNIX pipeline Bab 13: `tr A-Z a-z | tr -cs a-z '\\n' | sort | uniq -c | sort -nr | head -5`."
        }
      ]
    }
  ],
  "drills": [
    {
      "id": "Drill 1",
      "level": "Mudah",
      "prompt": "Tampilkan nama host saat ini, lalu tampilkan tanggal dan waktu sistem.",
      "answer": "hostname\ndate",
      "rubric": "Command tepat (50), urutan tepat (30), penjelasan singkat (20)."
    },
    {
      "id": "Drill 2",
      "level": "Mudah",
      "prompt": "Pindah ke direktori home, buat file kosong catatan.txt, lalu tampilkan daftar isi direktori saat ini.",
      "answer": "cd ~\ntouch catatan.txt\nls",
      "rubric": "cd ~ & touch catatan.txt (40), ls (30), urutan langkah (30)."
    },
    {
      "id": "Drill 3",
      "level": "Mudah",
      "prompt": "Buat direktori kosong latihan_kosong di direktori saat ini, lalu hapus direktori kosong tersebut.",
      "answer": "mkdir latihan_kosong\nrmdir latihan_kosong",
      "rubric": "mkdir (45), rmdir (45), path tepat (10)."
    },
    {
      "id": "Drill 4",
      "level": "Mudah",
      "prompt": "Tampilkan 3 baris pertama dan 2 baris terakhir dari file /etc/passwd.",
      "answer": "head -n 3 /etc/passwd\ntail -n 2 /etc/passwd",
      "rubric": "Opsi -n 3 & -n 2 dengan path /etc/passwd (70), command head & tail (30)."
    },
    {
      "id": "Drill 5",
      "level": "Sedang",
      "prompt": "Buat direktori backup_uji, salin /etc/hostname ke dalamnya, ubah namanya menjadi host_salinan.txt, lalu hitung jumlah baris pada file tersebut.",
      "answer": "mkdir backup_uji\ncp /etc/hostname backup_uji/\nmv backup_uji/hostname backup_uji/host_salinan.txt\nwc -l backup_uji/host_salinan.txt",
      "rubric": "mkdir & cp (35), mv rename (35), wc -l (20), urutan (10)."
    },
    {
      "id": "Drill 6",
      "level": "Sedang",
      "prompt": "Berikan izin baca-tulis-eksekusi untuk owner dan baca-eksekusi untuk group serta others pada file skrip.sh, lalu buat symbolic link bernama link_skrip.sh yang menunjuk ke skrip.sh.",
      "answer": "chmod 755 skrip.sh\nln -s skrip.sh link_skrip.sh",
      "rubric": "chmod 755 / u=rwx,go=rx (50), ln -s TARGET LINK_NAME (50)."
    },
    {
      "id": "Drill 7",
      "level": "Sedang",
      "prompt": "Dari file /etc/passwd, tampilkan hanya kolom pertama (username) dan kolom ketujuh (shell), lalu urutkan hasilnya secara alfabetis dan hilangkan duplikat.",
      "answer": "cut -d: -f1,7 /etc/passwd | sort | uniq",
      "rubric": "-d: dan -f1,7 (50), pipeline sort | uniq (35), target /etc/passwd (15)."
    },
    {
      "id": "Drill 8",
      "level": "Sedang",
      "prompt": "Cari seluruh baris pada /etc/passwd yang memuat kata bash (abaikan huruf besar/kecil), lalu ganti kata bash menjadi sh pada output tersebut tanpa mengubah file asli.",
      "answer": "grep -i 'bash' /etc/passwd | sed 's/bash/sh/g'",
      "rubric": "grep -i (45), sed 's/bash/sh/g' (45), tidak ubah file asli (10)."
    },
    {
      "id": "Drill 9",
      "level": "Sulit",
      "prompt": "Cari semua file di direktori home yang berukuran lebih dari 50M dan terakhir diubah dalam kurun waktu kurang dari 7 hari, lalu hitung total jumlah file yang ditemukan.",
      "answer": "find ~ -size +50M -mtime -7 | wc -l",
      "rubric": "~ & -size +50M (35), -mtime -7 (35), | wc -l (30)."
    },
    {
      "id": "Drill 10",
      "level": "Sulit",
      "prompt": "Jalankan sleep 60 di background, cari PID proses sleep tersebut dengan pidof, ubah nilai nice proses tersebut menjadi 15 dengan renice, lalu kirim sinyal KILL ke PID tersebut.",
      "answer": "sleep 60 &\npidof sleep\nrenice -n 15 <PID>\nkill -KILL <PID>",
      "rubric": "& dan pidof (30), renice 15 (35), kill -KILL (35)."
    }
  ],
  "simulations": [
    {
      "title": "Paket Simulasi 1 (20 poin/soal, total 100)",
      "tasks": [
        {
          "no": 1,
          "prompt": "Pindah ke direktori home, buat direktori kosong ujian1, masuk ke ujian1, tampilkan path direktori saat ini, dan buat file kosong soal1.txt.",
          "answer": "cd ~\nmkdir ujian1\ncd ujian1\npwd\ntouch soal1.txt"
        },
        {
          "no": 2,
          "prompt": "Salin /etc/timezone ke direktori saat ini, ubah namanya menjadi zona.txt, tampilkan isi direktori saat ini, pindah ke direktori parent, lalu hapus direktori ujian1 beserta isinya.",
          "answer": "cp /etc/timezone .\nmv timezone zona.txt\nls\ncd ..\nrm -r ujian1"
        },
        {
          "no": 3,
          "prompt": "Temukan file bernama fdisk menggunakan locate, lalu temukan file bernama fdisk menggunakan find mulai dari /.",
          "answer": "locate fdisk\nfind / -name 'fdisk' 2>/dev/null"
        },
        {
          "no": 4,
          "prompt": "Tampilkan 5 baris pertama keluaran last, lalu tampilkan 2 baris terakhir /etc/passwd.",
          "answer": "last | head -n 5\ntail -n 2 /etc/passwd"
        },
        {
          "no": 5,
          "prompt": "Jalankan `while true; do date >> log_waktu.txt; sleep 1; done` di background, tampilkan daftar jobs, kirim sinyal STOP ke job tersebut, lanjutkan di background, lalu kirim sinyal TERM.",
          "answer": "while true; do date >> log_waktu.txt; sleep 1; done &\njobs\nkill -STOP %1\nbg %1\nkill -TERM %1"
        }
      ]
    },
    {
      "title": "Paket Simulasi 2 (20 poin/soal, total 100)",
      "tasks": [
        {
          "no": 1,
          "prompt": "Tampilkan informasi kernel lengkap (uname -a), nama host (hostname), dan daftar user yang sedang login (who).",
          "answer": "uname -a\nhostname\nwho"
        },
        {
          "no": 2,
          "prompt": "Buat direktori dir_a dan dir_b, buat file kosong data.txt di dir_a, buat hard link bernama data_hard.txt di dir_b mengarah ke dir_a/data.txt, lalu hapus direktori kosong dir_b setelah menghapus dir_b/data_hard.txt.",
          "answer": "mkdir dir_a dir_b\ntouch dir_a/data.txt\nln dir_a/data.txt dir_b/data_hard.txt\nrm dir_b/data_hard.txt\nrmdir dir_b"
        },
        {
          "no": 3,
          "prompt": "Temukan file di direktori home yang berukuran lebih dari 200M, file yang diubah kurang dari 3 hari, dan file yang diakses lebih dari 30 hari.",
          "answer": "find ~ -size +200M\nfind ~ -mtime -3\nfind ~ -atime +30"
        },
        {
          "no": 4,
          "prompt": "Cari file di /usr/include yang memuat kata sem_post, tampilkan kolom 1 dan 5 dari /etc/passwd (pemisah :), lalu tampilkan /etc/motd dalam huruf kapital.",
          "answer": "grep -r 'sem_post' /usr/include\ncut -d: -f1,5 /etc/passwd\ntr 'a-z' 'A-Z' < /etc/motd"
        },
        {
          "no": 5,
          "prompt": "Tampilkan daftar proses dengan ps, jalankan sleep 30 di background, ubah prioritas nice proses sleep menjadi 10, lalu kirim sinyal TERM ke proses tersebut.",
          "answer": "ps\nsleep 30 &\nrenice -n 10 $(pidof sleep)\nkill -TERM $(pidof sleep)"
        }
      ]
    },
    {
      "title": "Paket Simulasi 3 (20 poin/soal, total 100)",
      "tasks": [
        {
          "no": 1,
          "prompt": "Tampilkan kalender bulan ini (cal), tanggal saat ini (date), dan cetak teks Siap UASP menggunakan echo.",
          "answer": "cal\ndate\necho \"Siap UASP\""
        },
        {
          "no": 2,
          "prompt": "Buat file kosong target.txt, atur permission menjadi 640, buat symbolic link sym_target.txt ke target.txt, lalu pindahkan sym_target.txt ke direktori link_dir (buat link_dir terlebih dahulu).",
          "answer": "touch target.txt\nchmod 640 target.txt\nmkdir link_dir\nln -s target.txt sym_target.txt\nmv sym_target.txt link_dir/"
        },
        {
          "no": 3,
          "prompt": "Hitung jumlah baris pada /etc/passwd menggunakan wc -l, lalu cari file bernama passwd di /etc menggunakan find.",
          "answer": "wc -l /etc/passwd\nfind /etc -name 'passwd'"
        },
        {
          "no": 4,
          "prompt": "Urutkan nama user (kolom 1 /etc/passwd) secara terbalik, hitung jumlah kemunculan tiap baris unik dengan uniq -c, dan ganti karakter : menjadi spasi pada output cut -d: -f1,6 /etc/passwd.",
          "answer": "cut -d: -f1 /etc/passwd | sort -r | uniq -c\ncut -d: -f1,6 /etc/passwd | tr ':' ' '"
        },
        {
          "no": 5,
          "prompt": "Jalankan sleep 45 dengan nice -n 5 di background, cek daftar job dengan jobs, bawa job ke foreground dengan fg, lalu hentikan proses dengan Ctrl+C (atau kirim sinyal INT ke PID-nya).",
          "answer": "nice -n 5 sleep 45 &\njobs\nfg %1\n# tekan Ctrl+C (atau: kill -INT <PID>)"
        }
      ]
    }
  ],
  "checklist": [
    "Membedakan path absolut (/home/user, /etc/passwd) dan relatif (./, ../, test).",
    "Menggunakan simbol ~, ., .., dan / secara tepat saat navigasi direktori.",
    "Menggunakan opsi -r pada cp dan rm untuk direktori berisi file, serta membedakan rmdir (khusus direktori kosong).",
    "Mengatur chmod dengan format oktal (640, 644, 750, 755) dan simbolis (u+x, go-w), serta membedakan ln (hard link) dan ln -s (symlink).",
    "Membedakan locate dan find, termasuk filter -name, -size (+200M), -mtime (-3), -atime (+30), dan -type.",
    "Merangkai pipeline (|) dan redirection (>, >>, <, 2>) dengan head, tail, grep, cut, tr, sed, sort, uniq, dan wc.",
    "Mengambil PID (pidof / pgrep / ps), mengatur nilai nice (nice -n, renice), dan mengirim sinyal (kill -TERM, -STOP, -CONT, -KILL).",
    "Mengontrol job shell dengan &, jobs, fg %N, bg %N, serta Ctrl+Z dan Ctrl+C.",
    "Memahami Shell Scripting Bab 13: variabel tanpa spasi (=), parameter khusus ($#, $?, $$, $!, $@), ekspansi (${#var}, ${var%...}, $(...), $((...))), test [ ... ] (0=true, 1=false), dan seq."
  ]
};
