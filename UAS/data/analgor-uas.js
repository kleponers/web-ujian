window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.analgor = {
  "packages": [
    {
      "id": "analgor-uas-p1",
      "title": "Paket 1: Divide & Conquer, Dynamic Programming & Greedy",
      "subtitle": "Pertemuan 8–10 • 17 PG + 5 Benar/Salah + 3 Isian • 40 Menit",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Diketahui relasi rekurensi `T(n) = 4T(n/2) + n`. Berdasarkan Master Theorem, kompleksitas waktu asimptotik dari `T(n)` adalah ...",
          "options": [
            "Theta(n)",
            "Theta(n log n)",
            "Theta(n^2)",
            "Theta(n^2 log n)"
          ],
          "answer": 2,
          "explain": "Pada `T(n) = aT(n/b) + f(n)` diperoleh `a = 4`, `b = 2`, dan `f(n) = n`. Nilai pembanding `n^(log_b a) = n^(log_2 4) = n^2`. Karena `f(n) = n = O(n^(2 - epsilon))` untuk `epsilon = 1 > 0`, rekurensi ini masuk Kasus 1 Master Theorem sehingga `T(n) = Theta(n^2)`.",
          "optionExplain": [
            "Salah. `Theta(n)` hanya terjadi jika `f(n)` mendominasi atau `n^(log_b a) = n`, sedangkan di sini `n^(log_2 4) = n^2`.",
            "Salah. `Theta(n log n)` adalah hasil Kasus 2 untuk `a = 2, b = 2, f(n) = n`, bukan untuk `a = 4`.",
            "Benar. Karena `n^(log_2 4) = n^2` lebih besar secara polinomial dibanding `f(n) = n`, berlaku Kasus 1 Master Theorem dengan hasil `Theta(n^2)`.",
            "Salah. `Theta(n^2 log n)` baru terjadi jika `f(n) = Theta(n^2)` (Kasus 2), padahal di sini `f(n) = n`."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Diketahui relasi rekurensi `T(n) = 3T(n/3) + n/2`. Berdasarkan Master Theorem, kompleksitas asimptotik `T(n)` adalah ...",
          "options": [
            "Theta(n)",
            "Theta(n log n)",
            "Theta(n^2)",
            "Tidak dapat diselesaikan dengan Master Theorem"
          ],
          "answer": 1,
          "explain": "Diperoleh `a = 3`, `b = 3`, dan `f(n) = n/2 = Theta(n)`. Nilai `n^(log_b a) = n^(log_3 3) = n^1 = n`. Karena `f(n) = Theta(n^(log_b a))`, berlaku Kasus 2 Master Theorem sehingga `T(n) = Theta(n log n)`.",
          "optionExplain": [
            "Salah. Faktor `log n` muncul pada Kasus 2 karena biaya tiap level pohon rekursi sama besar yaitu `Theta(n)` sebanyak `log_3 n` level.",
            "Benar. `f(n) = n/2 = Theta(n)` seorde dengan `n^(log_3 3) = n`, sehingga Kasus 2 menghasilkan `Theta(n log n)`.",
            "Salah. Pangkat `n^(log_3 3)` bernilai 1, bukan 2, dan `f(n)` juga linier.",
            "Salah. Konstanta `1/2` pada `n/2` tetap positif dan seorde `Theta(n)`, sehingga Master Theorem berlaku penuh."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Diketahui relasi rekurensi `T(n) = 2T(n/2) + n^2`. Dengan memeriksa syarat keteraturan (regularity condition) pada Master Theorem, hasil `T(n)` adalah ...",
          "options": [
            "Theta(n log n)",
            "Theta(n^3)",
            "Theta(n^2 log n)",
            "Theta(n^2)"
          ],
          "answer": 3,
          "explain": "Nilai `a = 2, b = 2` menghasilkan `n^(log_2 2) = n`, sedangkan `f(n) = n^2 = Omega(n^(1 + epsilon))` untuk `epsilon = 1`. Cek syarat keteraturan: `a * f(n/b) = 2 * (n/2)^2 = n^2 / 2 <= c * n^2` terpenuhi untuk `c = 1/2 < 1`. Maka masuk Kasus 3: `T(n) = Theta(f(n)) = Theta(n^2)`.",
          "optionExplain": [
            "Salah. `Theta(n log n)` adalah solusi jika `f(n) = Theta(n)`, sedangkan di sini `f(n) = n^2` jauh lebih besar.",
            "Salah. Tidak ada komponen pangkat tiga baik dari `n^(log_2 2) = n` maupun dari `f(n) = n^2`.",
            "Salah. Kasus 3 tidak mengalikan `f(n)` dengan `log n`; biaya didominasi oleh akar pohon rekursi sebesar `Theta(f(n))`.",
            "Benar. Memenuhi Kasus 3 Master Theorem dan syarat keteraturan dengan `c = 1/2 < 1`, sehingga `T(n) = Theta(n^2)`."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Manakah perbandingan yang TEPAT antara Quick Sort (standar) dan Merge Sort?",
          "options": [
            "Quick Sort selalu membagi array menjadi dua bagian sama besar, sedangkan Merge Sort tidak",
            "Quick Sort bersifat stable, sedangkan Merge Sort bersifat unstable",
            "Quick Sort bersifat in-place dengan beban komputasi terbesar di tahap Divide, sedangkan Merge Sort tidak in-place dengan beban terbesar di tahap Combine",
            "Best case Quick Sort terjadi ketika array input sudah terurut menaik dengan pivot elemen terakhir"
          ],
          "answer": 2,
          "explain": "Quick Sort melakukan partisi langsung di dalam array (`in-place`, hanya butuh `O(log n)` stack rata-rata) dan pekerjaan `Theta(n)` per level ada pada tahap Divide (`partition`). Sebaliknya, Merge Sort memerlukan array bantu `O(n)` (tidak in-place), bersifat `stable`, dan pekerjaan `Theta(n)` ada pada tahap Combine (`merge`).",
          "optionExplain": [
            "Salah. Justru Merge Sort yang selalu membagi tepat di tengah `n/2`, sedangkan partisi Quick Sort bisa sangat timpang tergantung pivot.",
            "Salah. Terbalik; Merge Sort standar bersifat `stable`, sedangkan Quick Sort standar bersifat `unstable`.",
            "Benar. Quick Sort in-place dan berat di tahap Divide (`partition`), sedangkan Merge Sort butuh ruang bantu `O(n)` dan berat di tahap Combine (`merge`).",
            "Salah. Jika array sudah terurut dan pivot adalah elemen terakhir, partisi selalu `0` vs `n-1` sehingga memicu worst case `O(n^2)`."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Diberikan array `[37, 19, 45, 23, 15, 21, 27]`. Jika dilakukan 1 kali partisi Quick Sort menggunakan skema Lomuto dengan elemen terakhir (`27`) sebagai pivot, susunan array tepat setelah partisi selesai adalah ...",
          "options": [
            "[19, 23, 15, 21, 27, 37, 45]",
            "[15, 19, 21, 23, 27, 37, 45]",
            "[19, 15, 21, 23, 27, 45, 37]",
            "[27, 19, 23, 15, 21, 37, 45]"
          ],
          "answer": 0,
          "explain": "Pada partisi Lomuto dengan pivot `27` dan `i = -1`: setiap elemen `<= 27` (`19, 23, 15, 21`) dipindah berurutan ke indeks `0, 1, 2, 3` sambil menukar elemen `> 27` ke kanan. Sebelum tukar pivot, array menjadi `[19, 23, 15, 21, 45, 37, 27]`. Terakhir, tukar `A[i+1]` (`A[4] = 45`) dengan pivot (`A[6] = 27`), menghasilkan `[19, 23, 15, 21, 27, 37, 45]`.",
          "optionExplain": [
            "Benar. Elemen `<= 27` terkumpul di kiri sesuai urutan kemunculannya (`19, 23, 15, 21`), diikuti pivot `27`, lalu `37, 45` di kanan.",
            "Salah. Satu kali partisi tidak langsung mengurutkan subarray kiri; `19, 23, 15, 21` belum terurut menaik.",
            "Salah. Urutan pertukaran Lomuto menempatkan `23` sebelum `15` dan `21`, serta `37` berada di indeks 5 sebelum `45` dipindahkan ke ujung kanan.",
            "Salah. Pivot `27` harus ditempatkan pada posisi `i + 1 = 4` (pemisah kiri dan kanan), bukan di indeks 0."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "08",
          "points": 4,
          "q": "Mengapa algoritma Strassen mampu mempercepat perkalian dua matriks `n x n` dari `O(n^3)` menjadi sekitar `O(n^2.807)`?",
          "options": [
            "Karena membagi setiap matriks menjadi 2 submatriks saja sehingga rekurensinya menjadi `2T(n/2) + n^2`",
            "Karena mengurangi jumlah perkalian rekursif submatriks ukuran `(n/2) x (n/2)` dari 8 kali menjadi 7 kali dengan rekurensi `T(n) = 7T(n/2) + Theta(n^2)`",
            "Karena menghilangkan seluruh operasi penjumlahan matriks pada tahap Combine",
            "Karena memanfaatkan teknik memoization untuk menyimpan hasil perkalian setiap baris"
          ],
          "answer": 1,
          "explain": "Divide & Conquer naif untuk perkalian matriks memerlukan 8 perkalian rekursif submatriks (`T(n) = 8T(n/2) + Theta(n^2) = Theta(n^3)`). Strassen merekayasa 7 produk antara (`M1..M7`) sehingga rekurensinya menjadi `T(n) = 7T(n/2) + Theta(n^2)`, yang menurut Master Theorem Kasus 1 menghasilkan `Theta(n^(log_2 7)) ≈ Theta(n^2.807)`.",
          "optionExplain": [
            "Salah. Matriks `n x n` selalu dipartisi menjadi 4 kuadran berukuran `(n/2) x (n/2)`, bukan 2 submatriks.",
            "Benar. Pengurangan dari 8 menjadi 7 perkalian rekursif menurunkan pangkat asimptotik dari `log_2 8 = 3` menjadi `log_2 7 ≈ 2.807`.",
            "Salah. Strassen justru menambah jumlah penjumlahan/pengurangan submatriks (menjadi 18 operasi `Theta(n^2)`), namun tetap dominan lebih cepat secara asimptotik.",
            "Salah. Strassen adalah murni Divide & Conquer tanpa memoization."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pernyataan berikut ini benar mengenai perbedaan Dynamic Programming (DP) dan Divide and Conquer (D&C), KECUALI ...",
          "options": [
            "Submasalah pada D&C umumnya saling bebas (independent), sedangkan pada DP saling tumpang tindih (overlapping)",
            "DP menyimpan solusi submasalah dalam tabel atau cache agar tidak dihitung berulang kali",
            "DP membutuhkan sifat optimal substructure dan overlapping subproblems",
            "Pendekatan memoization sering diterapkan pada Divide and Conquer murni untuk menggabungkan submasalah yang independen"
          ],
          "answer": 3,
          "explain": "Memoization adalah pendekatan Top-Down pada Dynamic Programming yang berguna khusus ketika submasalah saling tumpang tindih (overlapping). Pada D&C murni seperti Merge Sort, submasalahnya terpisah (disjoint) sehingga memoization tidak memberikan manfaat.",
          "optionExplain": [
            "Salah (pernyataan ini benar). D&C memecah menjadi submasalah independen, sementara DP menangani submasalah yang muncul berulang.",
            "Salah (pernyataan ini benar). Penyimpanan hasil submasalah (tabulation atau memoization) adalah inti efisiensi DP.",
            "Salah (pernyataan ini benar). Dua syarat utama penerapan DP adalah optimal substructure dan overlapping subproblems.",
            "Benar (ini pernyataan yang salah/pengecualian). Memoization adalah teknik khas DP untuk overlapping subproblems, bukan untuk submasalah independen pada D&C."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Diberikan masalah 0/1 Knapsack dengan kapasitas `W = 9 kg` dan 3 item: Item 1 (`w=3, p=10`), Item 2 (`w=2, p=12`), Item 3 (`w=5, p=8`). Item yang terpilih dan profit maksimumnya dengan Dynamic Programming adalah ...",
          "options": [
            "Item 1 dan Item 3, profit 18",
            "Item 2 dan Item 3, profit 20",
            "Item 1 dan Item 2, profit 22",
            "Item 1, Item 2, dan Item 3, profit 30"
          ],
          "answer": 2,
          "explain": "Total bobot ketiga item adalah `3 + 2 + 5 = 10 kg > 9 kg`, sehingga ketiganya tidak dapat diambil sekaligus. Kombinasi valid yang muat di kapasitas 9 kg: Item 1+2 (bobot 5, profit 22), Item 2+3 (bobot 7, profit 20), Item 1+3 (bobot 8, profit 18). Profit maksimum adalah `22` dari Item 1 dan Item 2.",
          "optionExplain": [
            "Salah. Item 1 dan Item 3 berbobot 8 kg dengan profit 18, lebih kecil dari kombinasi Item 1 dan Item 2.",
            "Salah. Item 2 dan Item 3 berbobot 7 kg dengan profit 20, masih kalah dari 22.",
            "Benar. Item 1 (3 kg, profit 10) dan Item 2 (2 kg, profit 12) memiliki total bobot 5 kg `<= 9 kg` dan menghasilkan profit maksimum 22.",
            "Salah. Mengambil ketiga item membutuhkan 10 kg, melebihi kapasitas maksimum 9 kg."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Pada masalah Rod Cutting dengan tabel harga panjang 1..6 meter berturut-turut `[20, 30, 70, 75, 80, 100]` (dalam ribu rupiah), berapakah pendapatan maksimum untuk memotong batang besi sepanjang 6 meter?",
          "options": [
            "Rp 100k",
            "Rp 120k",
            "Rp 130k",
            "Rp 140k"
          ],
          "answer": 3,
          "explain": "Menggunakan relasi `r[n] = max_{1<=i<=n}(p[i] + r[n-i])`: `r[1]=20`, `r[2]=40` (1+1), `r[3]=70` (3), `r[4]=90` (1+3), `r[5]=110` (1+1+3), dan `r[6] = max(100, 20+110, 30+90, 70+70, 75+40, 80+20) = 140` dengan potongan `3m + 3m`.",
          "optionExplain": [
            "Salah. Rp 100k adalah harga jika batang 6m dijual utuh tanpa dipotong.",
            "Salah. Rp 120k diperoleh dari potongan 1m x 6 atau 2m + 4m (30+90), belum optimal.",
            "Salah. Rp 130k diperoleh dari 1m + 5m (`20 + 110`), masih kalah dari `3m + 3m`.",
            "Benar. Memotong menjadi dua bagian 3 meter menghasilkan `70 + 70 = 140k`, nilai tertinggi."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Diketahui empat matriks `A(7x10)`, `B(10x5)`, `C(5x8)`, dan `D(8x20)`. Dengan algoritma Matrix Chain Multiplication, urutan asosiasi perkalian dan biaya skalar minimumnya adalah ...",
          "options": [
            "`((AB)C)D` dengan biaya 1750",
            "`(AB)(CD)` dengan biaya 1850",
            "`A(B(CD))` dengan biaya 3200",
            "`(A(BC))D` dengan biaya 1920"
          ],
          "answer": 0,
          "explain": "Vektor dimensi `p = [7, 10, 5, 8, 20]`. Diperoleh `m[1,2]=350`, `m[2,3]=400`, `m[3,4]=800`, `m[1,3]=min(960, 630)=630` `(AB)C`, `m[2,4]=min(1800, 2000)=1800` `B(CD)`. Untuk `m[1,4]`: `k=1 -> 0+1800+7*10*20 = 3200`; `k=2 -> 350+800+7*5*20 = 1850`; `k=3 -> 630+0+7*8*20 = 1750`. Minimum adalah `1750` pada `((AB)C)D`.",
          "optionExplain": [
            "Benar. `AB` (350) -> `(AB)C` (+280 = 630) -> `((AB)C)D` (+1120 = 1750), biaya paling minimum.",
            "Salah. `(AB)(CD)` menghasilkan biaya `350 + 800 + 7*5*20 = 1850`, lebih mahal 100 operasi.",
            "Salah. `A(B(CD))` menghasilkan biaya `800 + 1000 + 1400 = 3200`, paling mahal di antara kandidat.",
            "Salah. `A(BC)` memakan `400 + 7*10*8 = 960`, lalu dikali `D` (+1120) menjadi `2080`, bukan 1920 dan jauh lebih mahal."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Diberikan dua string `X = \"ATGCTGTC\"` dan `Y = \"AAGGTC\"`. String Longest Common Subsequence (LCS) terpanjang dan panjangnya adalah ...",
          "options": [
            "`AGTC` dengan panjang 4",
            "`AGGTC` dengan panjang 5",
            "`ATGTC` dengan panjang 5",
            "`AAGGTC` dengan panjang 6"
          ],
          "answer": 1,
          "explain": "Subsequence harus menjaga urutan relatif karakter tanpa harus bersebelahan. Karakter `A`, `G`, `G`, `T`, `C` muncul berurutan di `X` (`A`t`G`ct`G``T``C`) dan di `Y` (`A`a`G``G``T``C`), sehingga LCS adalah `AGGTC` dengan panjang 5.",
          "optionExplain": [
            "Salah. `AGTC` memang common subsequence, tetapi bukan yang terpanjang karena masih bisa menyisipkan huruf `G` kedua.",
            "Benar. `AGGTC` adalah common subsequence terpanjang dengan panjang 5.",
            "Salah. Huruf `T` pada `Y = \"AAGGTC\"` muncul setelah kedua huruf `G`, sehingga `ATGTC` bukan subsequence dari `Y`.",
            "Salah. String `X = \"ATGCTGTC\"` hanya memiliki satu huruf `A`, sehingga `AAGGTC` bukan subsequence dari `X`."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "09",
          "points": 4,
          "q": "Berapakah Edit Distance (jarak Levenshtein: operasi insert, delete, replace masing-masing berbobot 1) untuk mengubah string `\"KUCING\"` menjadi `\"KACANG\"`?",
          "options": [
            "2",
            "1",
            "3",
            "4"
          ],
          "answer": 0,
          "explain": "Bandingkan karakter per posisi antara `\"KUCING\"` dan `\"KACANG\"`: `K=K`, `U->A` (1 replace), `C=C`, `I->A` (1 replace), `N=N`, `G=G`. Hanya dibutuhkan 2 operasi replace, sehingga Edit Distance = 2.",
          "optionExplain": [
            "Benar. Mengganti `U` menjadi `A` dan `I` menjadi `A` hanya memerlukan 2 operasi replace.",
            "Salah. Ada dua posisi karakter yang berbeda (`U` vs `A` dan `I` vs `A`), sehingga 1 operasi tidak cukup.",
            "Salah. Tidak perlu melakukan delete dan insert terpisah karena operasi replace sudah berbobot 1.",
            "Salah. 4 operasi hanya terjadi jika setiap penggantian dilakukan dengan 1 delete + 1 insert tanpa memakai replace."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Dua syarat utama agar suatu masalah optimasi dijamin menghasilkan solusi optimal global menggunakan algoritma Greedy adalah ...",
          "options": [
            "Overlapping Subproblems dan Memoization",
            "Divide-and-Combine Property dan Master Condition",
            "Greedy-Choice Property dan Optimal Substructure",
            "Soundness of Pruning dan Backtracking Property"
          ],
          "answer": 2,
          "explain": "Algoritma Greedy memilih keputusan terbaik secara lokal tanpa menoleh balik. Validitasnya dibuktikan jika masalah memenuhi Greedy-Choice Property (pilihan lokal optimal dapat diperluas menjadi solusi global optimal) dan Optimal Substructure (sisa submasalah juga harus optimal).",
          "optionExplain": [
            "Salah. Overlapping Subproblems dan Memoization adalah karakteristik Dynamic Programming, bukan Greedy.",
            "Salah. Ini berkaitan dengan paradigma Divide & Conquer, bukan Greedy.",
            "Benar. Greedy-Choice Property dan Optimal Substructure adalah dua pilar pembuktian kebenaran algoritma Greedy (biasanya lewat Exchange Argument).",
            "Salah. Soundness of Pruning berkaitan dengan Backtracking dan Branch-and-Bound."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada Activity Selection Problem, strategi Greedy yang dijamin selalu menghasilkan jumlah maksimum aktivitas yang saling tidak tumpang tindih adalah mengurutkan aktivitas berdasarkan ...",
          "options": [
            "Waktu mulai (start time) paling awal",
            "Durasi pengerjaan (`finish - start`) paling pendek",
            "Jumlah konflik dengan aktivitas lain paling sedikit",
            "Waktu selesai (finish time) paling awal"
          ],
          "answer": 3,
          "explain": "Memilih aktivitas dengan waktu selesai (finish time) paling awal menyisakan rentang waktu seluas mungkin bagi aktivitas-aktivitas berikutnya. Strategi urut start time, durasi terpendek, atau konflik tersedikit semuanya memiliki counterexample yang gagal.",
          "optionExplain": [
            "Salah. Aktivitas yang mulai paling awal bisa berdurasi sangat panjang sehingga memblokir banyak aktivitas pendek lain.",
            "Salah. Aktivitas berdurasi terpendek bisa berada tepat di irisan dua aktivitas lain sehingga menghalangi keduanya.",
            "Salah. Strategi konflik tersedikit memiliki contoh penyangkal (counterexample) yang menghasilkan jumlah aktivitas suboptimal.",
            "Benar. Mengurutkan berdasarkan finish time menaik dan memilih aktivitas kompatibel berikutnya (`s_i >= f_terakhir`) terbukti optimal dalam `O(n log n)`."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Pada Fractional Knapsack dengan kapasitas `W = 15 kg`, tersedia 4 item: Item 1 (`w=10, p=10000`), Item 2 (`w=6, p=7500`), Item 3 (`w=8, p=9000`), Item 4 (`w=5, p=17000`). Profit maksimum yang dapat diperoleh dengan Greedy adalah ...",
          "options": [
            "29000",
            "27000",
            "24500",
            "33500"
          ],
          "answer": 0,
          "explain": "Hitung rasio `p/w`: Item 4 = `3400/kg`, Item 2 = `1250/kg`, Item 3 = `1125/kg`, Item 1 = `1000/kg`. Ambil urut rasio terbesar: Item 4 penuh (5 kg, +17000, sisa 10 kg), Item 2 penuh (6 kg, +7500, sisa 4 kg), lalu 4/8 = 0,5 bagian Item 3 (4 kg, +4500, sisa 0 kg). Total profit = `17000 + 7500 + 4500 = 29000`.",
          "optionExplain": [
            "Benar. Mengambil Item 4 penuh (17000), Item 2 penuh (7500), dan setengah Item 3 (4500) memberikan total maksimum 29000.",
            "Salah. 27000 diperoleh jika mengambil Item 4 (5 kg) dan Item 1 (10 kg) tanpa memperhatikan rasio `p/w`.",
            "Salah. 24500 adalah total profit jika hanya mengambil Item 4 dan Item 2 tanpa memanfaatkan sisa kapasitas 4 kg dengan pecahan Item 3.",
            "Salah. 33500 adalah jumlah profit penuh Item 4 + Item 2 + Item 3 yang berbobot 19 kg (melebihi kapasitas 15 kg)."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Diberikan karakter dan frekuensinya: `A:5, B:9, C:12, D:13, E:16, F:45`. Pada pembangunan pohon Huffman Coding menggunakan Min-Heap, pasangan dua simpul pertama yang digabungkan dan panjang kode biner untuk karakter `F` adalah ...",
          "options": [
            "Gabungkan `E(16)` dan `F(45)`; panjang kode `F` adalah 1 bit",
            "Gabungkan `A(5)` dan `B(9)`; panjang kode `F` adalah 1 bit",
            "Gabungkan `A(5)` dan `B(9)`; panjang kode `F` adalah 2 bit",
            "Gabungkan `C(12)` dan `D(13)`; panjang kode `F` adalah 3 bit"
          ],
          "answer": 1,
          "explain": "Huffman selalu menggabungkan dua simpul dengan frekuensi terkecil dari Min-Heap: langkah 1 gabung `A(5)+B(9)=14`; langkah 2 gabung `C(12)+D(13)=25`; langkah 3 gabung `14+E(16)=30`; langkah 4 gabung `25+30=55`; langkah 5 gabung `F(45)+55=100`. Karena `F(45)` baru digabung di langkah terakhir tepat di bawah akar, panjang kodenya hanya 1 bit.",
          "optionExplain": [
            "Salah. Huffman menggabungkan dua frekuensi terkecil, bukan dua frekuensi terbesar.",
            "Benar. Dua frekuensi terkecil adalah `A(5)` dan `B(9)`, sedangkan `F(45)` bergabung di puncak pohon sehingga mendapat kode 1 bit.",
            "Salah. Total frekuensi selain `F` adalah `5+9+12+13+16 = 55`, sehingga `F(45)` langsung menjadi anak akar (kedalaman 1, bukan 2).",
            "Salah. `C(12)` dan `D(13)` baru digabungkan pada langkah kedua setelah `A(5)` dan `B(9)`, dan `F` mendapat kode terpendek (1 bit)."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "10",
          "points": 4,
          "q": "Diberikan himpunan denominasi koin `{1, 3, 4}` dan target nilai tukar `6`. Manakah pernyataan yang TEPAT mengenai hasil algoritma Greedy vs Dynamic Programming pada kasus ini?",
          "options": [
            "Keduanya menghasilkan 2 koin (`3 + 3`) karena Greedy selalu optimal untuk Coin Change",
            "Greedy menghasilkan 2 koin (`4 + 2`), sedangkan DP menghasilkan 3 koin (`3 + 2 + 1`)",
            "Greedy menghasilkan 3 koin (`4 + 1 + 1`), sedangkan DP menemukan solusi optimal 2 koin (`3 + 3`)",
            "Keduanya gagal menemukan solusi karena tidak ada koin bernilai 2"
          ],
          "answer": 2,
          "explain": "Himpunan `{1, 3, 4}` adalah sistem koin non-kanonik. Greedy memilih koin terbesar `<= 6` yaitu `4`, menyisakan `2` yang harus diisi `1 + 1` (total 3 koin). Sebaliknya, DP mengevaluasi semua submasalah dan menemukan solusi optimal `3 + 3` (hanya 2 koin).",
          "optionExplain": [
            "Salah. Greedy tidak selalu optimal untuk Coin Change; ia hanya optimal pada sistem koin kanonik tertentu.",
            "Salah. Koin bernilai `2` tidak tersedia dalam himpunan `{1, 3, 4}`.",
            "Benar. Ini adalah counterexample klasik yang membuktikan Greedy dapat gagal pada Coin Change non-kanonik.",
            "Salah. Karena koin `1` tersedia, solusi selalu ada; masalahnya adalah keoptimalan jumlah koin."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "08",
          "points": 4,
          "q": "Algoritma Closest Pair of Points dengan Divide & Conquer mencapai kompleksitas `O(n log n)` karena pada tahap Combine setiap titik di dalam strip selebar `2d` cukup dibandingkan dengan paling banyak 7 titik berikutnya yang terurut berdasarkan koordinat `y`.",
          "answer": true,
          "explain": "Benar. Karena setiap titik di sisi kiri atau kanan garis pemisah berjarak minimal `d`, kotak berukuran `2d x d` di atas suatu titik pada strip hanya dapat memuat paling banyak 7 titik lain. Hal ini menjaga tahap Combine tetap `O(n)` per level.",
          "optionExplain": {
            "true": "Tepat. Batas geometri kotak `2d x d` membatasi pemeriksaan per titik di strip menjadi konstanta (maksimal 7 titik), sehingga rekurensinya `T(n) = 2T(n/2) + O(n) = O(n log n)`.",
            "false": "Keliru. Tanpa batas konstan 7 titik ini, tahap Combine akan menjadi `O(n^2)` dan tidak lebih baik dari brute force."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "08",
          "points": 4,
          "q": "Relasi rekurensi `T(n) = 64T(n/8) - n^2 log n` dapat langsung diselesaikan menggunakan Master Theorem Kasus 1 sehingga hasilnya `Theta(n^2)`.",
          "answer": false,
          "explain": "Salah. Master Theorem mensyaratkan fungsi `f(n)` bernilai positif secara asimptotik. Di sini `f(n) = -n^2 log n` bernilai negatif, sehingga Master Theorem tidak dapat diterapkan.",
          "optionExplain": {
            "true": "Keliru. Meskipun `n^(log_8 64) = n^2`, tanda minus pada `-n^2 log n` melanggar syarat dasar `f(n) > 0` pada Master Theorem.",
            "false": "Tepat. Master Theorem tidak berlaku apabila `f(n)` bernilai negatif."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "09",
          "points": 4,
          "q": "Pada pendekatan Dynamic Programming, metode Top-Down (Memoization) bekerja secara rekursif sambil menyimpan hasil submasalah yang pernah dihitung, sedangkan Bottom-Up (Tabulation) mengisi tabel secara iteratif mulai dari base case.",
          "answer": true,
          "explain": "Benar. Top-Down (Memoization) memulai dari masalah utama secara rekursif dan hanya menghitung submasalah yang diperlukan lalu menyimpannya di cache, sementara Bottom-Up (Tabulation) menyusun tabel secara iteratif dari submasalah terkecil hingga target tanpa overhead rekursi.",
          "optionExplain": {
            "true": "Tepat. Itulah definisi baku perbedaan Top-Down (Memoization) dan Bottom-Up (Tabulation) pada DP.",
            "false": "Keliru. Kedua istilah tersebut memang merujuk pada perbedaan rekursif+cache (Top-Down) vs iteratif dari base case (Bottom-Up)."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "09",
          "points": 4,
          "q": "Pada penelusuran balik (traceback) tabel 0/1 Knapsack `V[i, w]`, jika `V[i, w] == V[i-1, w]`, maka dapat disimpulkan bahwa item ke-`i` pasti dipilih ke dalam tas.",
          "answer": false,
          "explain": "Salah. Jika `V[i, w] == V[i-1, w]`, artinya profit maksimum dengan mempertimbangkan item ke-`i` sama saja dengan tanpa item ke-`i`, sehingga item ke-`i` TIDAK dipilih. Item ke-`i` dipilih ketika `V[i, w] != V[i-1, w]`.",
          "optionExplain": {
            "true": "Keliru. Nilai yang sama dengan baris sebelumnya menandakan item ke-`i` tidak memberi tambahan nilai dan dapat dilewati.",
            "false": "Tepat. Syarat item ke-`i` dipilih saat traceback adalah `V[i, w] != V[i-1, w]`, lalu kapasitas dikurangi `w_i`."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "10",
          "points": 4,
          "q": "Algoritma Greedy berdasarkan rasio `profit / weight` terbesar selalu menjamin solusi optimal global untuk masalah 0/1 Knapsack.",
          "answer": false,
          "explain": "Salah. Greedy berdasarkan rasio `profit / weight` hanya optimal untuk Fractional Knapsack (barang boleh dipecah). Pada 0/1 Knapsack, barang tidak boleh dipecah sehingga Greedy bisa menyisakan ruang kosong yang tidak terpakai secara optimal; solusinya membutuhkan Dynamic Programming.",
          "optionExplain": {
            "true": "Keliru. Counterexample sederhana: `W=10`, item A (`w=6, p=60, r=10`), B (`w=5, p=45, r=9`), C (`w=5, p=45, r=9`). Greedy pilih A (profit 60), padahal optimal B+C (profit 90).",
            "false": "Tepat. Greedy rasio `p/w` optimal untuk Fractional Knapsack, tetapi tidak menjamin optimal untuk 0/1 Knapsack."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "08",
          "points": 4,
          "q": "Menggunakan algoritma Divide & Conquer pencarian MinMaks simultan (`T(n) = 2T(n/2) + 2` dengan base case `T(2) = 1`), berapakah jumlah perbandingan eksak untuk array berukuran `n = 16` elemen? (Tulis angkanya saja)",
          "accepted": [
            "22",
            "22 perbandingan"
          ],
          "displayAnswer": "22",
          "explain": "Untuk `n = 2^k`, jumlah perbandingan eksak algoritma MinMaks Divide & Conquer adalah `3n/2 - 2`. Untuk `n = 16`: `3(16)/2 - 2 = 24 - 2 = 22` perbandingan (lebih hemat dibanding metode naif `2n - 2 = 30`).",
          "wrongTraps": [
            "Menjawab `30` (rumus `2n - 2`): itu adalah jumlah perbandingan metode iteratif naif, bukan Divide & Conquer.",
            "Menjawab `24` (`3n/2`): lupa mengurangkan `2` dari base case `T(2) = 1`."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "09",
          "points": 4,
          "q": "Diketahui rantai matriks `A1(10x5)`, `A2(5x8)`, `A3(8x2)`, `A4(2x4)`. Menggunakan rumus Matrix Chain Multiplication `m[i,j] = min(m[i,k] + m[k+1,j] + p_{i-1}*p_k*p_j)`, berapakah nilai `m[1,3]`? (Tulis angkanya saja)",
          "accepted": [
            "180"
          ],
          "displayAnswer": "180",
          "explain": "Vektor dimensi `p = [10, 5, 8, 2, 4]`. Hitung panjang 2: `m[1,2] = 10*5*8 = 400` dan `m[2,3] = 5*8*2 = 80`. Untuk `m[1,3]`: kandidat `k=1` adalah `m[1,1] + m[2,3] + p0*p1*p3 = 0 + 80 + 10*5*2 = 180`, dan kandidat `k=2` adalah `m[1,2] + m[3,3] + p0*p2*p3 = 400 + 0 + 10*8*2 = 560`. Nilai minimum adalah `180`.",
          "wrongTraps": [
            "Menjawab `560`: memilih asosiasi `(A1 A2) A3` (`k = 2`) yang justru lebih mahal daripada `A1 (A2 A3)` (`k = 1`).",
            "Menjawab `100` atau `80`: lupa menjumlahkan biaya submasalah `m[2,3] = 80` dengan biaya penggabungan `p0*p1*p3 = 100`."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "10",
          "points": 4,
          "q": "Dalam sistem mata uang kanonik: 1 Galleon = 17 Sickle dan 1 Sickle = 29 Knut (sehingga 1 Galleon = 493 Knut). Berapakah jumlah koin MINIMUM untuk menukar tepat 2017 Knut menggunakan algoritma Greedy? (Tulis angkanya saja)",
          "accepted": [
            "21",
            "21 koin"
          ],
          "displayAnswer": "21",
          "explain": "Denominasi dalam Knut adalah `{493, 29, 1}` (kanonik karena `493` kelipatan `29` dan `29` kelipatan `1`). Ambil Galleon: `floor(2017 / 493) = 4` koin (`4 * 493 = 1972`, sisa `45`). Ambil Sickle: `floor(45 / 29) = 1` koin (sisa `16`). Ambil Knut: `16` koin. Total koin minimum = `4 + 1 + 16 = 21`.",
          "wrongTraps": [
            "Menjawab `4` atau `16`: hanya menyebutkan jumlah salah satu pecahan koin, bukan total ketiga jenis koin.",
            "Salah menghitung `17 * 29` sehingga nilai 1 Galleon keliru (seharusnya `493` Knut, bukan `483` atau `503`)."
          ]
        }
      ]
    },
    {
      "id": "analgor-uas-p2",
      "title": "Paket 2: Backtracking, Algoritma Graf & Kompleksitas P vs NP",
      "subtitle": "Pertemuan 11–13 • 17 PG + 5 Benar/Salah + 3 Isian • 40 Menit",
      "durationSec": 2400,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Pada pseudocode Backtracking umum `boolean solve(Node n)` yang berisi `if (n is a leaf node) { if (n is a goal node) return true; else return false; } else { for each child c of n { if (solve(c)) return true; } return false; }`, apa fungsi baris `return false` di bagian akhir blok `else`?",
          "options": [
            "Menghentikan seluruh program segera setelah satu simpul daun ditemukan",
            "Melakukan backtrack ke simpul induk karena seluruh cabang anak dari simpul `n` tidak ada yang menghasilkan solusi",
            "Menandai bahwa simpul `n` adalah simpul tujuan yang valid",
            "Mengubah strategi penelusuran dari Depth-First Search menjadi Breadth-First Search"
          ],
          "answer": 1,
          "explain": "Baris `return false` di akhir blok `else` hanya tercapai jika loop `for each child c of n` sudah mencoba semua anak `c` dan tidak ada satu pun panggilan `solve(c)` yang mengembalikan `true`. Dengan mengembalikan `false`, algoritma mundur (backtrack) ke induk `n` untuk mencoba cabang lain.",
          "optionExplain": [
            "Salah. Menemukan satu daun gagal tidak menghentikan seluruh program, hanya membatalkan cabang tersebut.",
            "Benar. Pengembalian `false` setelah semua anak gagal merupakan mekanisme backtrack untuk naik kembali ke simpul induk.",
            "Salah. Simpul tujuan justru mengembalikan `true`, bukan `false`.",
            "Salah. Pseudocode ini tetap menelusuri state-space tree secara DFS rekursif."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Di antara permasalahan berikut, manakah yang PALING TIDAK tepat diselesaikan dengan Backtracking karena memiliki solusi polinomial optimal yang jauh lebih efisien dengan Greedy?",
          "options": [
            "N-Queens Problem",
            "Graph Coloring (m-coloring)",
            "Sudoku",
            "Fractional Knapsack"
          ],
          "answer": 3,
          "explain": "N-Queens, Graph Coloring, dan Sudoku adalah masalah pemenuhan kendala kombinatorial yang tepat diselesaikan dengan Backtracking. Sebaliknya, Fractional Knapsack dapat diselesaikan optimal dalam waktu `O(n log n)` dengan algoritma Greedy (urutkan rasio `v/w`), sehingga memakai Backtracking sangat tidak efisien.",
          "optionExplain": [
            "Salah. N-Queens adalah contoh klasik masalah constraint satisfaction yang sangat cocok dengan Backtracking.",
            "Salah. Graph Coloring (m-coloring) merupakan masalah NP-Complete yang lazim diselesaikan dengan Backtracking.",
            "Salah. Sudoku adalah variasi Graph Coloring yang sangat cocok menggunakan Backtracking + constraint pruning.",
            "Benar. Fractional Knapsack optimal diselesaikan dengan Greedy dalam `O(n log n)` dan tidak memerlukan eksplorasi state-space tree Backtracking."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Ketika permainan Sudoku dimodelkan sebagai masalah Graph Coloring untuk diselesaikan dengan Backtracking, entitas apakah yang direpresentasikan oleh `simpul (vertex)`, `sisi (edge)`, dan `warna (color)` secara berturut-turut?",
          "options": [
            "81 sel kotak, relasi ketetanggaan (sebaris/sekolom/seblok 3x3), dan angka 1–9",
            "Angka 1–9, kotak 3x3, dan baris/kolom",
            "9 blok 3x3, angka 1–9, dan status sel kosong/terisi",
            "Baris, kolom, dan posisi kursor pencarian"
          ],
          "answer": 0,
          "explain": "Pada pemodelan Sudoku sebagai 9-Coloring: setiap kotak dari 81 sel adalah simpul (vertex), dua sel dihubungkan sisi (edge) jika berada pada baris, kolom, atau blok 3x3 yang sama (tidak boleh bernilai sama), dan warna (color) merepresentasikan angka `1..9`.",
          "optionExplain": [
            "Benar. 81 sel adalah simpul, aturan tidak boleh sama dalam baris/kolom/blok 3x3 adalah sisi, dan angka 1–9 adalah 9 warna.",
            "Salah. Angka 1–9 adalah warna yang diberikan ke simpul, bukan simpulnya.",
            "Salah. Jika hanya 9 blok yang menjadi simpul, kendala tiap sel individu tidak terwakili.",
            "Salah. Baris dan kolom adalah sumber relasi sisi, bukan simpul dan sisi itu sendiri."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Pada masalah Subset Sum menggunakan Backtracking, aturan pruning \"jika `current_sum > target`, hentikan penelusuran cabang ini\" bersifat sahih (sound) HANYA JIKA ...",
          "options": [
            "Semua elemen himpunan input terurut menurun",
            "Target bernilai genap",
            "Semua elemen himpunan input bernilai non-negatif (`>= 0`)",
            "Jumlah elemen himpunan kurang dari 20"
          ],
          "answer": 2,
          "explain": "Pruning dikatakan sahih (sound) jika cabang yang dipangkas dijamin tidak mengandung solusi valid. Jika semua elemen `>= 0`, menambah elemen lagi tidak akan pernah menurunkan `current_sum`. Namun jika ada bilangan negatif, `current_sum` yang melebihi `target` masih bisa turun kembali ke `target`, sehingga pruning tersebut menjadi tidak sahih.",
          "optionExplain": [
            "Salah. Pengurutan saja tidak menjamin `current_sum` tidak bisa turun jika masih ada bilangan negatif.",
            "Salah. Paritas target (genap/ganjil) tidak memengaruhi monotonisitas `current_sum`.",
            "Benar. Syarat mutlak kesahihan pruning `current_sum > target` adalah tidak adanya bilangan negatif yang dapat menurunkan jumlah parsial.",
            "Salah. Ukuran input memengaruhi waktu eksekusi, bukan kesahihan (soundness) pruning."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "11",
          "points": 4,
          "q": "Apa perbedaan utama antara Backtracking dan Branch-and-Bound dalam menelusuri state-space tree?",
          "options": [
            "Backtracking hanya dapat berjalan pada graf berarah, sedangkan Branch-and-Bound hanya pada pohon biner",
            "Backtracking digunakan untuk masalah keputusan/pencarian semua solusi valid memakai DFS, sedangkan Branch-and-Bound digunakan untuk masalah optimasi dengan fungsi batas (upper/lower bound) untuk memangkas cabang suboptimal",
            "Backtracking selalu lebih cepat dari Branch-and-Bound pada masalah Travelling Salesman Problem (TSP)",
            "Branch-and-Bound tidak pernah memangkas cabang sehingga selalu setara dengan brute force"
          ],
          "answer": 1,
          "explain": "Backtracking menelusuri pohon secara DFS dan memangkas cabang yang melanggar kendala (constraint) untuk mencari satu atau semua solusi valid. Branch-and-Bound dirancang khusus untuk masalah optimasi (seperti TSP atau 0/1 Knapsack) dengan menghitung fungsi bound (misalnya relaksasi Fractional Knapsack) untuk memangkas cabang yang tidak mungkin mengalahkan solusi terbaik sementara, sering dipadukan dengan Best-First Search.",
          "optionExplain": [
            "Salah. Keduanya bekerja pada state-space tree umum yang tidak dibatasi bentuk biner.",
            "Benar. Perbedaan intinya adalah tujuan (kelayakan/semua solusi vs optimasi) dan mekanisme pemangkasan (pelanggaran kendala vs fungsi bound).",
            "Salah. Untuk TSP (optimasi), Branch-and-Bound dengan lower bound justru jauh lebih efektif memangkas ruang pencarian daripada Backtracking biasa.",
            "Salah. Inti kata \"Bound\" pada Branch-and-Bound justru memangkas cabang suboptimal berdasarkan batas nilai."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Urutan topologis (Topological Sort) yang valid dari sebuah graf berarah HANYA dapat ditemukan apabila graf tersebut merupakan ...",
          "options": [
            "Directed Acyclic Graph (DAG)",
            "Graf lengkap (Complete Graph)",
            "Graf terhubung tak berarah dengan bobot positif",
            "Graf bipartit dengan siklus genap"
          ],
          "answer": 0,
          "explain": "Topological Sort mengurutkan simpul secara linier sehingga untuk setiap sisi berarah `(u, v)`, simpul `u` muncul sebelum `v`. Hal ini mustahil dilakukan jika graf memiliki siklus berarah. Oleh karena itu, syarat perlu dan cukupnya adalah graf berupa Directed Acyclic Graph (DAG), yang dapat dicari dalam `O(V + E)` via DFS atau algoritma Kahn (BFS/in-degree).",
          "optionExplain": [
            "Benar. Topological Sort ada jika dan hanya jika graf berarah tersebut asiklik (DAG).",
            "Salah. Graf berarah lengkap pasti mengandung siklus sehingga tidak memiliki urutan topologis.",
            "Salah. Topological Sort didefinisikan untuk graf berarah (relasi ketergantungan), bukan graf tak berarah.",
            "Salah. Adanya siklus apa pun (termasuk siklus genap) membuat urutan ketergantungan menjadi melingkar dan tidak valid."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Manakah pernyataan yang TEPAT mengenai perbedaan algoritma Prim dan algoritma Kruskal dalam mencari Minimum Spanning Tree (MST)?",
          "options": [
            "Solusi parsial Kruskal selalu berupa satu pohon tunggal, sedangkan solusi parsial Prim berupa forest (hutan)",
            "Kruskal memiliki kompleksitas `O(V^3)` sehingga selalu lebih lambat dari Floyd-Warshall",
            "Prim tidak dapat digunakan jika terdapat dua sisi dengan bobot sama",
            "Kruskal mengurutkan seluruh sisi berdasarkan bobot menaik dan menggunakan Union-Find (DSU) untuk menolak sisi pembentuk siklus, dengan solusi parsial berupa forest"
          ],
          "answer": 3,
          "explain": "Kruskal mengurutkan semua sisi dari bobot terkecil (`O(E log E)`), lalu menambahkan sisi jika kedua ujungnya berada di komponen berbeda (dicek dengan Union-Find/DSU), sehingga solusi parsialnya berupa forest (kumpulan beberapa pohon) hingga menyatu. Sebaliknya, Prim menumbuhkan tepat satu pohon tunggal dari satu simpul awal.",
          "optionExplain": [
            "Salah. Pernyataan ini terbalik; Prim yang menumbuhkan satu pohon tunggal, sedangkan Kruskal membentuk forest.",
            "Salah. Kompleksitas Kruskal adalah `O(E log E)` (atau `O(E log V)`), jauh lebih cepat dari `O(V^3)`.",
            "Salah. Baik Prim maupun Kruskal tetap bekerja benar meski ada bobot sisi yang sama (MST bisa tidak unik, tetapi total bobotnya tetap minimum).",
            "Benar. Kruskal berbasis pengurutan sisi + DSU untuk deteksi siklus dan menjaga struktur forest selama proses."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Diberikan graf tak berarah terhubung dengan 8 simpul (`A..H`) dan 11 sisi berbobot: `(B-H:1), (C-H:2), (H-D:2), (C-E:3), (F-D:3), (B-F:4), (D-E:4), (A-B:5), (D-G:5), (A-C:6), (E-G:7)`. Dengan algoritma Kruskal, berapakah jumlah sisi MST dan total bobot MST-nya?",
          "options": [
            "7 sisi dengan total bobot 21",
            "7 sisi dengan total bobot 22",
            "8 sisi dengan total bobot 25",
            "7 sisi dengan total bobot 19"
          ],
          "answer": 0,
          "explain": "MST pada graf 8 simpul selalu memiliki `|V| - 1 = 7` sisi. Urutkan sisi menaik: terima `B-H(1)`, `C-H(2)`, `H-D(2)`, `C-E(3)`, `F-D(3)`; tolak `B-F(4)` (siklus `B-H-D-F`) dan `D-E(4)` (siklus `D-H-C-E`); terima `A-B(5)` dan `D-G(5)`. Total 7 sisi sudah tercapai dengan bobot `1 + 2 + 2 + 3 + 3 + 5 + 5 = 21`.",
          "optionExplain": [
            "Benar. 7 sisi terpilih (`B-H, C-H, H-D, C-E, F-D, A-B, D-G`) menghasilkan total bobot `21`.",
            "Salah. Total bobot 22 terjadi jika salah memilih `A-C(6)` alih-alih `A-B(5)`.",
            "Salah. Spanning tree untuk 8 simpul tidak mungkin memiliki 8 sisi karena pasti membentuk siklus.",
            "Salah. Total bobot 19 terjadi jika salah menerima sisi berbobot 4 yang membentuk siklus."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Mengapa algoritma Dijkstra dapat menghasilkan jarak terpendek yang SALAH apabila diterapkan pada graf yang memiliki sisi berbobot negatif?",
          "options": [
            "Karena Priority Queue tidak dapat menyimpan bilangan negatif",
            "Karena kompleksitas waktu Dijkstra berubah menjadi eksponensial pada bobot negatif",
            "Karena Dijkstra mengasumsikan bahwa simpul yang sudah diekstrak dari antrian prioritas sudah memiliki jarak final yang tidak mungkin memendek lagi oleh jalur lewat simpul lain",
            "Karena Dijkstra hanya bekerja pada graf tak berarah saja"
          ],
          "answer": 2,
          "explain": "Dijkstra bersifat Greedy: begitu simpul `u` dengan jarak sementara terkecil dikeluarkan (finalized), ia menganggap tidak ada jalur lain lewat simpul belum diproses yang bisa menghasilkan jarak lebih pendek ke `u`. Asumsi ini runtuh jika ada sisi berbobot negatif yang dapat mengurangi total jarak di langkah berikutnya.",
          "optionExplain": [
            "Salah. Struktur data Priority Queue/Min-Heap secara teknis bisa menyimpan angka negatif.",
            "Salah. Masalah utamanya bukan kompleksitas waktu, melainkan ketidakbenaran (incorrectness) hasil jarak terpendek.",
            "Benar. Sifat Greedy finalisasi simpul pada Dijkstra bergantung mutlak pada sifat monotonik non-negatif (`w >= 0`).",
            "Salah. Dijkstra bekerja baik pada graf berarah maupun tak berarah asalkan semua bobot `>= 0`."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Diberikan graf berarah berbobot non-negatif dengan sisi: `S->A (4)`, `S->B (2)`, `B->A (1)`, `A->C (3)`, dan `B->C (5)`. Berapakah jarak terpendek dari `S` ke `C` beserta jalurnya menurut algoritma Dijkstra?",
          "options": [
            "Jarak 7 melalui jalur `S -> B -> C`",
            "Jarak 7 melalui jalur `S -> A -> C`",
            "Jarak 6 melalui jalur `S -> B -> A -> C`",
            "Jarak 5 melalui jalur `S -> B -> A -> C`"
          ],
          "answer": 2,
          "explain": "Mulai `dist[S]=0`. Relaksasi dari `S`: `dist[A]=4`, `dist[B]=2`. Pilih simpul terkecil `B(2)`: relaksasi `dist[A] = min(4, 2+1) = 3`, `dist[C] = min(inf, 2+5) = 7`. Pilih simpul terkecil berikutnya `A(3)`: relaksasi `dist[C] = min(7, 3+3) = 6`. Jadi jarak terpendek ke `C` adalah `6` lewat `S -> B -> A -> C`.",
          "optionExplain": [
            "Salah. Jalur `S -> B -> C` berjarak `2 + 5 = 7`, masih lebih panjang dari `S -> B -> A -> C`.",
            "Salah. Jalur `S -> A -> C` berjarak `4 + 3 = 7`, lupa merelaksasi `A` lewat `B`.",
            "Benar. Jalur `S -> B -> A -> C` memiliki total bobot `2 + 1 + 3 = 6`.",
            "Salah. Salah menjumlahkan bobot `2 + 1 + 3`, hasilnya `6`, bukan `5`."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "12",
          "points": 4,
          "q": "Manakah pasangan algoritma Shortest Path, paradigma utamanya, dan kompleksitas waktunya yang PALING TEPAT?",
          "options": [
            "Bellman-Ford (Greedy, `O(E log V)`) dan Floyd-Warshall (Divide & Conquer, `O(V^2)`)",
            "Dijkstra (Greedy, `O((V+E) log V)` dengan Binary Heap), Bellman-Ford (Relaksasi DP, `O(VE)`), dan Floyd-Warshall (All-Pairs DP, `O(V^3)`)",
            "Dijkstra (Dynamic Programming, `O(VE)`) dan Bellman-Ford (Greedy, `O(V^3)`)",
            "Floyd-Warshall (Greedy, `O(V^2 log V)`) untuk Single-Source Shortest Path saja"
          ],
          "answer": 1,
          "explain": "Dijkstra adalah Single-Source Shortest Path berbasis Greedy (`O((V+E) log V)` dengan Binary Heap). Bellman-Ford melakukan relaksasi seluruh sisi sebanyak `V - 1` kali dalam `O(VE)` dan mampu mendeteksi negative-weight cycle. Floyd-Warshall adalah All-Pairs Shortest Path berbasis Dynamic Programming dalam `O(V^3)`.",
          "optionExplain": [
            "Salah. Bellman-Ford bukan Greedy dan bukan `O(E log V)`, serta Floyd-Warshall berbasis DP `O(V^3)`.",
            "Benar. Ketiga algoritma dipasangkan secara akurat dengan paradigma dan kompleksitas waktunya.",
            "Salah. Paradigma dan kompleksitas Dijkstra dan Bellman-Ford tertukar.",
            "Salah. Floyd-Warshall adalah All-Pairs Shortest Path berbasis DP dalam `O(V^3)`."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Apa arti kepanjangan kelas kompleksitas `NP` dan definisi karakteristik utamanya?",
          "options": [
            "Non-Polynomial: himpunan masalah yang tidak mungkin diselesaikan dalam waktu polinomial",
            "New Polynomial: himpunan masalah optimasi yang selalu memiliki solusi Greedy",
            "Not Provable: himpunan masalah yang tidak dapat dibuktikan kebenarannya secara matematis",
            "Nondeterministic Polynomial: himpunan masalah keputusan yang kandidat solusinya (sertifikat) dapat diverifikasi dalam waktu polinomial oleh mesin deterministik"
          ],
          "answer": 3,
          "explain": "Jebakan paling umum adalah mengira NP berarti \"Non-Polynomial\". NP adalah singkatan dari Nondeterministic Polynomial Time, yaitu kelas masalah keputusan (YA/TIDAK) yang solusinya dapat DIVERIFIKASI dalam waktu polinomial (atau diselesaikan dalam waktu polinomial oleh mesin Turing non-deterministik).",
          "optionExplain": [
            "Salah. Ini miskonsepsi paling umum; semua masalah di P justru merupakan bagian dari NP (`P subseteq NP`).",
            "Salah. Tidak ada definisi \"New Polynomial\" dalam teori kompleksitas komputasi.",
            "Salah. Kelas NP tidak berkaitan dengan masalah yang tak dapat dibuktikan (undecidable).",
            "Benar. NP berarti Nondeterministic Polynomial, ditandai dengan verifikasi solusi yang berjalan dalam waktu polinomial."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Manakah dua syarat yang HARUS dipenuhi sekaligus agar suatu masalah keputusan `X` diklasifikasikan sebagai **NP-Complete**?",
          "options": [
            "`X` berada di kelas NP DAN setiap masalah di dalam NP dapat direduksi dalam waktu polinomial ke `X` (`X` adalah NP-Hard)",
            "`X` berada di kelas P DAN `X` tidak memiliki solusi eksponensial",
            "`X` berada di luar NP DAN `X` dapat direduksi ke masalah SAT",
            "`X` merupakan masalah optimasi DAN hanya dapat diselesaikan dengan Backtracking"
          ],
          "answer": 0,
          "explain": "Suatu masalah `X` adalah NP-Complete jika dan hanya jika: (1) `X in NP` (solusinya dapat diverifikasi dalam waktu polinomial), dan (2) `X in NP-Hard` (semua masalah `Y in NP` dapat direduksi polinomial ke `X`, yakni `Y <=_P X`).",
          "optionExplain": [
            "Benar. NP-Complete adalah irisan antara NP dan NP-Hard (`NPC = NP intersect NP-Hard`).",
            "Salah. Jika `X` di P dan sekaligus NP-Complete, maka `P = NP` (yang belum terbukti).",
            "Salah. Syaratnya `X` harus di dalam NP, dan arah reduksinya adalah `SAT <=_P X`, bukan `X <=_P SAT`.",
            "Salah. Teori NP-Complete didefinisikan pada masalah keputusan (decision problem), bukan masalah optimasi."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Untuk membuktikan bahwa suatu masalah baru `B` adalah NP-Complete, setelah menunjukkan bahwa `B in NP`, langkah reduksi polinomial yang BENAR dengan memanfaatkan masalah NP-Complete lama `A` (misalnya 3-SAT) adalah ...",
          "options": [
            "Mereduksi `B <=_P A` (mengubah instance `B` menjadi instance `A`)",
            "Membuktikan bahwa `A` dapat diselesaikan dalam waktu polinomial",
            "Mereduksi `A <=_P B` (mengubah setiap instance `A` menjadi instance `B` dalam waktu polinomial)",
            "Menunjukkan bahwa `B` tidak memiliki algoritma Greedy"
          ],
          "answer": 2,
          "explain": "Notasi `A <=_P B` berarti `B` minimal sama sulitnya dengan `A`. Jika kita mereduksi masalah NP-Complete yang sudah dikenal `A` ke `B` (`A <=_P B`), maka karena semua masalah di NP tereduksi ke `A`, secara transitif semua masalah di NP juga tereduksi ke `B` sehingga `B` terbukti NP-Hard.",
          "optionExplain": [
            "Salah. Arah reduksi terbalik. Mereduksi `B <=_P A` hanya menunjukkan `B` tidak lebih sulit dari `A`, yang bahkan berlaku untuk masalah mudah di P.",
            "Salah. Membuktikan `A in P` justru membuktikan `P = NP`, bukan membuktikan `B` adalah NP-Complete.",
            "Benar. Arah yang sahih untuk membuktikan `B` adalah NP-Hard adalah dari masalah NPC lama `A` menuju `B` (`A <=_P B`).",
            "Salah. Tidak adanya algoritma Greedy tidak cukup untuk membuktikan suatu masalah NP-Complete (contohnya 0/1 Knapsack bisa diselesaikan DP pseudo-polinomial, dan banyak masalah P tidak pakai Greedy)."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Manakah urutan kelas persoalan berdasarkan tingkat kesulitan dari yang paling mudah hingga paling sulit (inklusif/ekstrem) sesuai materi kuliah Kompleksitas?",
          "options": [
            "`NP, P, NP-Hard, NP-Complete`",
            "`P, NP, NP-Complete, NP-Hard`",
            "`P, NP-Hard, NP, NP-Complete`",
            "`NP-Complete, NP, P, NP-Hard`"
          ],
          "answer": 1,
          "explain": "Kelas `P` adalah himpunan bagian dari `NP` (`P subseteq NP`). `NP-Complete` adalah masalah-masalah tersulit di dalam `NP`. Sementara `NP-Hard` mencakup seluruh `NP-Complete` ditambah masalah yang bahkan bisa lebih sulit lagi (berada di luar `NP`, seperti Halting Problem). Urutannya: `P, NP, NP-Complete, NP-Hard`.",
          "optionExplain": [
            "Salah. `P` lebih mudah daripada `NP`, dan `NP-Complete` berada di dalam `NP` sedangkan `NP-Hard` bisa melampaui `NP`.",
            "Benar. Urutan tingkat kesulitan dari paling mudah ke paling sulit adalah `P, NP, NP-Complete, NP-Hard`.",
            "Salah. `NP-Hard` bukan berada di antara `P` dan `NP`.",
            "Salah. `NP-Complete` bukan kelas yang paling mudah."
          ]
        },
        {
          "id": 16,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Pada reduksi polinomial dari Hamiltonian Cycle Problem (HCP) ke Traveling Salesman Problem versi keputusan (`HCP <=_P TSP`), bagaimana cara mengonstruksi instance graf lengkap berbobot TSP dari graf tak berbobot `G` berjumlah `n` simpul?",
          "options": [
            "Beri bobot `0` pada semua sisi yang tidak ada di `G`, lalu cari tur dengan total bobot `>= n`",
            "Beri bobot acak pada seluruh sisi `G`, lalu jalankan algoritma Dijkstra",
            "Hapus semua sisi berderajat genap pada `G`, lalu cari MST dengan bobot `<= n - 1`",
            "Beri bobot `1` pada setiap sisi yang ada di `G` dan bobot lebih besar (misalnya `2` atau tak hingga) pada sisi yang tidak ada di `G`, lalu tanya apakah ada tur TSP dengan total bobot `<= n`"
          ],
          "answer": 3,
          "explain": "Jika setiap sisi yang ada di `G` diberi bobot `1` dan sisi yang tidak ada diberi bobot `2` (atau `> 1`), maka graf lengkap hasil konstruksi memiliki tur TSP berpanjang `n` sisi dengan total bobot `<= n` jika dan hanya jika seluruh `n` sisi tur tersebut berbobot `1` (artinya semua ada di `G`, membentuk Hamiltonian Cycle).",
          "optionExplain": [
            "Salah. Memberi bobot `0` pada sisi yang tidak ada di `G` justru membuat tur memilih sisi yang bukan milik `G`.",
            "Salah. Bobot acak dan Dijkstra tidak menghubungkan keberadaan siklus Hamilton dengan tur TSP.",
            "Salah. MST bukan siklus Hamilton dan menghapus sisi mengubah struktur graf asli.",
            "Benar. Tur TSP berbobot `<= n` pada `n` simpul memaksa setiap sisi tur berbobot `1`, yang ekuivalen 1-to-1 dengan Hamiltonian Cycle pada `G`."
          ]
        },
        {
          "id": 17,
          "type": "pg",
          "bab": "13",
          "points": 4,
          "q": "Masalah keputusan pertama yang dibuktikan sebagai NP-Complete secara langsung dari definisi mesin Turing melalui Teorema Cook-Levin adalah ...",
          "options": [
            "Boolean Satisfiability Problem (SAT)",
            "Shortest Path Problem",
            "Minimum Spanning Tree (MST)",
            "Matrix Chain Multiplication (MCM)"
          ],
          "answer": 0,
          "explain": "Teorema Cook-Levin (1971) membuktikan bahwa Boolean Satisfiability Problem (SAT) adalah masalah NP-Complete pertama. Dari SAT kemudian direduksi ke 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, TSP, Subset Sum, dan ratusan masalah NPC lainnya.",
          "optionExplain": [
            "Benar. Teorema Cook-Levin menetapkan SAT sebagai masalah NP-Complete pertama yang menjadi akar pohon reduksi NP-Completeness.",
            "Salah. Shortest Path berada di kelas `P` (dapat diselesaikan polinomial dengan Dijkstra/Bellman-Ford).",
            "Salah. MST berada di kelas `P` (diselesaikan polinomial oleh Prim/Kruskal).",
            "Salah. Matrix Chain Multiplication berada di kelas `P` (diselesaikan polinomial `O(n^3)` dengan DP)."
          ]
        },
        {
          "id": 18,
          "type": "bs",
          "bab": "11",
          "points": 4,
          "q": "Pada masalah N-Queens, pengecekan apakah suatu posisi `(r, c)` aman dari serangan ratu lain dapat dioptimalkan menjadi `O(1)` menggunakan tiga array boolean untuk kolom (`col[c]`), diagonal utama (`r - c + N`), dan diagonal sekunder (`r + c`).",
          "answer": true,
          "explain": "Benar. Sel-sel pada diagonal utama yang sama memiliki nilai `r - c` yang konstan (digeser `+ N` agar indeks tidak negatif), sedangkan sel pada diagonal sekunder yang sama memiliki nilai `r + c` yang konstan. Dengan tiga array penanda tersebut, pengecekan keamanan cukup `O(1)`.",
          "optionExplain": {
            "true": "Tepat. Menyimpan status pemakaian kolom, diagonal `r - c + N`, dan anti-diagonal `r + c` menghindari loop `O(N)` saat mengecek konflik.",
            "false": "Keliru. Teknik tiga array boolean tersebut adalah optimasi standar `O(1)` pada Backtracking N-Queens."
          }
        },
        {
          "id": 19,
          "type": "bs",
          "bab": "12",
          "points": 4,
          "q": "Pada algoritma Floyd-Warshall, urutan tiga perulangan bersarang `for k`, `for i`, `for j` boleh ditukar secara bebas (misalnya `for i` di paling luar dan `for k` di paling dalam) tanpa mengubah kebenaran hasil jarak terpendek semua pasangan.",
          "answer": false,
          "explain": "Salah. Loop simpul perantara `k` WAJIB berada di posisi paling luar (`for k -> for i -> for j`). Hal ini karena transisi DP `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])` membutuhkan seluruh jarak terpendek yang hanya memakai simpul perantara `{1..k-1}` sudah selesai dihitung terlebih dahulu.",
          "optionExplain": {
            "true": "Keliru. Jika `k` diletakkan di dalam, jarak `dist[i][k]` dan `dist[k][j]` mungkin belum final sehingga banyak jalur multi-hop terlewat.",
            "false": "Tepat. Loop perantara `k` harus selalu menjadi loop terluar pada Floyd-Warshall."
          }
        },
        {
          "id": 20,
          "type": "bs",
          "bab": "12",
          "points": 4,
          "q": "Algoritma Bellman-Ford dapat mendeteksi adanya negative-weight cycle yang terjangkau dari simpul sumber dengan melakukan satu kali pengecekan relaksasi tambahan (iterasi ke-`|V|`); jika masih ada jarak yang dapat diperpendek, berarti terdapat negative-weight cycle.",
          "answer": true,
          "explain": "Benar. Pada graf tanpa siklus negatif, jalur terpendek sederhana paling panjang memiliki `|V| - 1` sisi sehingga setelah `|V| - 1` iterasi seluruh jarak pasti sudah konvergen. Jika pada iterasi ke-`|V|` masih terjadi relaksasi, hal itu hanya mungkin disebabkan oleh negative-weight cycle.",
          "optionExplain": {
            "true": "Tepat. Relaksasi yang masih berhasil pada iterasi ke-`|V|` merupakan bukti eksistensi negative-weight cycle.",
            "false": "Keliru. Justru deteksi negative-weight cycle melalui iterasi ke-`|V|` adalah keunggulan utama Bellman-Ford dibanding Dijkstra."
          }
        },
        {
          "id": 21,
          "type": "bs",
          "bab": "13",
          "points": 4,
          "q": "Setiap masalah yang termasuk dalam kelas NP-Hard pasti juga termasuk dalam kelas NP.",
          "answer": false,
          "explain": "Salah. Masalah NP-Hard tidak harus berada di dalam NP (bahkan bisa berupa masalah yang tidak dapat diverifikasi dalam waktu polinomial atau masalah undecidable seperti Halting Problem). Hanya masalah NP-Hard yang juga berada di dalam NP yang disebut NP-Complete.",
          "optionExplain": {
            "true": "Keliru. Itu adalah definisi NP-Complete (`NP intersect NP-Hard`), bukan NP-Hard secara umum.",
            "false": "Tepat. NP-Hard mencakup masalah di luar NP; syarat berada di NP hanya wajib untuk NP-Complete."
          }
        },
        {
          "id": 22,
          "type": "bs",
          "bab": "13",
          "points": 4,
          "q": "Potongan algoritme `Search(A, x)` yang menjalankan `k = Pilih(1, n)` lalu `if (A[k] == x) then Sukses() else Gagal()` merupakan contoh algoritme non-deterministik yang terdiri dari tahap menebak (guessing) dan tahap memverifikasi (verifying).",
          "answer": true,
          "explain": "Benar. Algoritme non-deterministik memiliki operasi pilihan (`Pilih`) yang diasumsikan mampu menebak opsi yang tepat (guessing stage), diikuti pengecekan kondisi `A[k] == x` dalam waktu polinomial (verifying stage).",
          "optionExplain": {
            "true": "Tepat. Contoh klasik Horowitz-Sahni ini menunjukkan dua fase utama algoritme non-deterministik: guessing (`Pilih`) dan verifying (`if A[k] == x`).",
            "false": "Keliru. Operasi `Pilih(1, n)` yang memilih indeks secara non-deterministik justru ciri khas algoritme non-deterministik."
          }
        },
        {
          "id": 23,
          "type": "isian",
          "bab": "11",
          "points": 4,
          "q": "Pada masalah N-Queens dengan papan berukuran `4 x 4` (`N = 4`), berapakah jumlah solusi valid berbeda yang dapat ditemukan oleh algoritma Backtracking? (Tulis angkanya saja)",
          "accepted": [
            "2",
            "2 solusi"
          ],
          "displayAnswer": "2",
          "explain": "Untuk papan `4 x 4`, terdapat tepat 2 solusi valid peletakan 4 ratu tanpa saling menyerang (saling pencerminan): posisi kolom per baris `(2, 4, 1, 3)` dan `(3, 1, 4, 2)` pada penomoran 1..4.",
          "wrongTraps": [
            "Menjawab `1`: lupa menghitung solusi pencerminan horizontal/vertikalnya.",
            "Menjawab `4` atau `0`: `0` solusi berlaku untuk `N = 2` dan `N = 3`, sedangkan `N = 4` tepat memiliki `2` solusi."
          ]
        },
        {
          "id": 24,
          "type": "isian",
          "bab": "12",
          "points": 4,
          "q": "Berdasarkan Rumus Cayley (`n^(n-2)`), berapakah jumlah seluruh spanning tree yang berbeda pada graf lengkap `K_5` (5 simpul)? (Tulis angkanya saja)",
          "accepted": [
            "125",
            "125 pohon",
            "125 spanning tree"
          ],
          "displayAnswer": "125",
          "explain": "Menurut Rumus Cayley, graf lengkap `K_n` memiliki tepat `n^(n-2)` spanning tree berlabel. Untuk `n = 5`, hasilnya adalah `5^(5-2) = 5^3 = 125`.",
          "wrongTraps": [
            "Menjawab `625` (`5^4`): salah memakai pangkat `n - 1`, padahal rumus Cayley berpangkat `n - 2`.",
            "Menjawab `10` (`C(5,2)`): itu adalah jumlah sisi pada graf lengkap `K_5`, bukan jumlah spanning tree-nya."
          ]
        },
        {
          "id": 25,
          "type": "isian",
          "bab": "13",
          "points": 4,
          "q": "Jika suatu hari ditemukan satu saja algoritma polinomial untuk menyelesaikan masalah 3-SAT, maka secara teoritis hubungan antara kelas P dan kelas NP yang akan terbukti benar adalah ... (tulis dalam bentuk persamaan singkat seperti `P = NP`)",
          "accepted": [
            "P = NP",
            "P=NP",
            "p = np",
            "p=np"
          ],
          "displayAnswer": "P = NP",
          "explain": "Karena 3-SAT adalah masalah NP-Complete, setiap masalah di kelas NP dapat direduksi dalam waktu polinomial ke 3-SAT. Jika 3-SAT memiliki solusi polinomial, maka seluruh masalah di NP juga dapat diselesaikan dalam waktu polinomial sehingga terbukti `P = NP`.",
          "wrongTraps": [
            "Menjawab `P != NP`: penemuan algoritma polinomial untuk satu masalah NP-Complete justru membuktikan kesamaan `P = NP`, bukan ketidaksamaan.",
            "Menjawab `NP = NP-Hard`: penemuan solusi polinomial untuk 3-SAT tidak membuat masalah undecidable di luar NP masuk ke NP."
          ]
        }
      ]
    },
    {
      "id": "analgor-uas-p3",
      "title": "Paket 3: Simulasi Exam IPB (Asli 2021/2022 + FigJam Bang Syafiq)",
      "subtitle": "Pertemuan 8–13 • 15 PG + 5 Benar/Salah • 35 Menit • Tanpa Kalkulator",
      "durationSec": 2100,
      "questions": [
        {
          "id": 1,
          "type": "pg",
          "bab": "08",
          "points": 5,
          "q": "Pada Quick Sort, jika pivot yang dipilih selalu tepat berada pada kuartil ke-3 ($Q_3$) dari data yang sedang dipartisi, manakah pernyataan yang BENAR mengenai ukuran kedua partisi?",
          "options": [
            "Partisi kiri memiliki elemen lebih sedikit (25%) dan partisi kanan lebih banyak (75%)",
            "Partisi kiri memiliki elemen lebih banyak (75%) dan partisi kanan lebih sedikit (25%)",
            "Kedua partisi selalu sama besar (50% vs 50%)",
            "Kompleksitas waktu menjadi Theta(n^2) karena partisi tidak seimbang 50-50"
          ],
          "answer": 1,
          "explain": "Kuartil ke-3 (Q3) adalah nilai yang membagi data sehingga 75% data bernilai <= Q3 dan 25% data bernilai > Q3. Karena Quick Sort meletakkan elemen <= pivot di sebelah kiri, maka partisi kiri justru lebih banyak (75%) dan partisi kanan lebih sedikit (25%). Meski tidak 50-50, rasio konstan 3:1 tetap menghasilkan kompleksitas O(n log n).",
          "optionExplain": [
            "Salah (Jebakan UAS 2021!). 75% data berada di bawah Q3, sehingga partisi kiri (<= pivot) justru lebih banyak, bukan lebih sedikit.",
            "Benar. Elemen <= Q3 mencakup 75% data dan masuk ke partisi kiri, sedangkan 25% sisanya masuk ke partisi kanan.",
            "Salah. Partisi 50%-50% hanya terjadi jika pivot adalah median (Q2), bukan Q3.",
            "Salah. Pembagian dengan rasio konstan apa pun (bahkan 99:1 atau 75:25) tetap menghasilkan kedalaman pohon rekursi O(log n) sehingga total waktu tetap Theta(n log n)."
          ]
        },
        {
          "id": 2,
          "type": "pg",
          "bab": "08",
          "points": 5,
          "q": "Untuk mencari nilai minimum dan maksimum sekaligus pada array berukuran `n = 8` menggunakan Divide and Conquer (`MinMax`), jumlah perbandingan eksak yang diperlukan adalah ...",
          "options": [
            "8 perbandingan",
            "10 perbandingan",
            "14 perbandingan",
            "16 perbandingan"
          ],
          "answer": 1,
          "explain": "Rumus eksak jumlah perbandingan MinMax Divide & Conquer untuk n = 2^k adalah (3n/2) - 2. Untuk n = 8: (3 * 8 / 2) - 2 = 12 - 2 = 10 perbandingan (4 pasang base case x 1 cmp + 2 combine level 1 x 2 cmp + 1 combine root x 2 cmp = 10). Lebih hemat dari metode naif yang butuh 2n - 2 = 14 perbandingan.",
          "optionExplain": [
            "Salah. 8 perbandingan belum cukup karena 4 pasangan base case saja butuh 4 perbandingan, lalu masih butuh 6 perbandingan saat menggabungkan (combine).",
            "Benar. Sesuai rumus (3n/2) - 2 = 12 - 2 = 10 perbandingan.",
            "Salah. 14 = 2n - 2 adalah jumlah perbandingan algoritma iteratif naif (tanpa Divide & Conquer).",
            "Salah. 16 = 2n terlalu besar; bahkan metode naif pun hanya butuh 2n - 2 = 14."
          ]
        },
        {
          "id": 3,
          "type": "pg",
          "bab": "08",
          "points": 5,
          "q": "Menghitung jumlah inversi (pasangan indeks `i < j` dengan `A[i] > A[j]`) secara efisien dapat diselesaikan dalam waktu `O(n log n)` dengan memodifikasi algoritma ...",
          "options": [
            "Binary Search",
            "Merge Sort",
            "Insertion Sort",
            "Counting Sort"
          ],
          "answer": 1,
          "explain": "Saat tahap Combine (merge) pada Merge Sort, jika elemen dari subarray kanan R[j] lebih kecil dari elemen subarray kiri L[i], maka R[j] membentuk inversi dengan L[i] dan seluruh elemen tersisa di subarray kiri (sebanyak mid - i + 1). Total waktu tetap O(n log n).",
          "optionExplain": [
            "Salah. Binary Search hanya bekerja pada array yang sudah terurut, sedangkan inversi mengukur ketidakterurutan.",
            "Benar. Modifikasi tahap merge pada Merge Sort menghitung seluruh cross-inversion dalam O(n) per level sehingga total O(n log n).",
            "Salah. Insertion Sort memang melakukan swap sebanyak jumlah inversi, tetapi kompleksitas worst-case-nya O(n^2), bukan O(n log n).",
            "Salah. Counting Sort hanya mengurutkan bilangan bulat berdasarkan frekuensi tanpa melacak posisi relatif antar pasangan indeks."
          ]
        },
        {
          "id": 4,
          "type": "pg",
          "bab": "09",
          "points": 5,
          "q": "Diketahui 4 matriks `A1(10 x 5)`, `A2(5 x 8)`, `A3(8 x 2)`, dan `A4(2 x 4)`. Menggunakan Dynamic Programming Matrix Chain Multiplication, nilai `m[1,3]` dan `m[2,4]` berturut-turut adalah ...",
          "options": [
            "180 dan 120",
            "560 dan 224",
            "180 dan 224",
            "400 dan 80"
          ],
          "answer": 0,
          "explain": "Vektor dimensi p = [10, 5, 8, 2, 4]. Panjang 2: m[1,2]=10*5*8=400, m[2,3]=5*8*2=80, m[3,4]=8*2*4=64. Untuk m[1,3]: min(k=1: 0+80+10*5*2 = 180, k=2: 400+0+10*8*2 = 560) = 180. Untuk m[2,4]: min(k=2: 0+64+5*8*4 = 224, k=3: 80+0+5*2*4 = 120) = 120.",
          "optionExplain": [
            "Benar. m[1,3] = 180 (titik potong k=1) dan m[2,4] = 120 (titik potong k=3).",
            "Salah. 560 dan 224 adalah nilai maksimum (pilihan k yang lebih buruk), bukan minimum.",
            "Salah. m[1,3] benar 180, tetapi m[2,4] bisa lebih kecil lagi yaitu 120 saat k=3 (bukan 224 saat k=2).",
            "Salah. 400 dan 80 adalah nilai m[1,2] dan m[2,3] (panjang rantai 2), bukan m[1,3] dan m[2,4]."
          ]
        },
        {
          "id": 5,
          "type": "pg",
          "bab": "09",
          "points": 5,
          "q": "Pada soal 0/1 Knapsack (UAS 2022) dengan kapasitas `W = 9 kg` dan 3 item: Item 1 `(w=3, p=10)`, Item 2 `(w=2, p=12)`, Item 3 `(w=5, p=8)`. Item yang terpilih dan profit maksimumnya adalah ...",
          "options": [
            "Item 1 dan Item 3, profit = 18",
            "Item 2 dan Item 3, profit = 20",
            "Item 1 dan Item 2, profit = 22",
            "Item 1, Item 2, dan Item 3, profit = 30"
          ],
          "answer": 2,
          "explain": "Total bobot semua item adalah 3 + 2 + 5 = 10 kg > 9 kg, jadi tidak bisa diambil semua. Kombinasi layak: Item 1+2 (bobot 5, profit 22), Item 2+3 (bobot 7, profit 20), Item 1+3 (bobot 8, profit 18). Nilai maksimum adalah 22 dengan Item 1 dan Item 2.",
          "optionExplain": [
            "Salah. Bobot 8 <= 9 layak, tetapi profit 18 masih kalah dari kombinasi Item 1 + Item 2 (22).",
            "Salah. Bobot 7 <= 9 layak, tetapi profit 20 masih kalah dari 22.",
            "Benar. Item 1 (w=3, p=10) + Item 2 (w=2, p=12) memberi bobot 5 <= 9 dan profit maksimum 22.",
            "Salah. Total bobot 3 + 2 + 5 = 10 kg melebihi kapasitas maksimum 9 kg (tidak layak)."
          ]
        },
        {
          "id": 6,
          "type": "pg",
          "bab": "10",
          "points": 5,
          "q": "Diketahui mata uang: 1 Galleon = 17 Sickle, 1 Sickle = 29 Knut. Dengan strategi Greedy untuk menukar uang `2017 Knut` menjadi jumlah koin paling sedikit, hasil penukarannya adalah ...",
          "options": [
            "4 Galleon, 1 Sickle, 16 Knut (total 21 koin)",
            "3 Galleon, 18 Sickle, 16 Knut (total 37 koin)",
            "4 Galleon, 2 Sickle, 0 Knut (total 6 koin)",
            "5 Galleon, 0 Sickle, 0 Knut (total 5 koin)"
          ],
          "answer": 0,
          "explain": "Konversi ke Knut: 1 Galleon = 17 * 29 = 493 Knut, 1 Sickle = 29 Knut, 1 Knut = 1 Knut. Langkah Greedy: floor(2017 / 493) = 4 Galleon (4 * 493 = 1972), sisa = 2017 - 1972 = 45 Knut. Lalu floor(45 / 29) = 1 Sickle (29), sisa = 16 Knut. Total = 4 + 1 + 16 = 21 koin.",
          "optionExplain": [
            "Benar. 4*493 + 1*29 + 16*1 = 1972 + 29 + 16 = 2017 Knut dengan total 21 koin (optimal karena sistem koin kanonik).",
            "Salah. 18 Sickle bisa ditukar menjadi 1 Galleon + 1 Sickle sehingga jumlah koin berkurang 16 buah.",
            "Salah. 4*493 + 2*29 = 1972 + 58 = 2030 Knut (kelebihan 13 Knut dari 2017).",
            "Salah. 5*493 = 2465 Knut (jauh melebihi 2017 Knut)."
          ]
        },
        {
          "id": 7,
          "type": "pg",
          "bab": "10",
          "points": 5,
          "q": "Pada masalah Fractional Knapsack dengan kapasitas `W = 50`, tersedia 3 barang: A `(w=10, p=6000)`, B `(w=20, p=10000)`, C `(w=30, p=12000)`. Profit maksimum dengan strategi Greedy adalah ...",
          "options": [
            "22.000",
            "24.000",
            "28.000",
            "30.000"
          ],
          "answer": 1,
          "explain": "Hitung rasio p/w: A = 6000/10 = 600, B = 10000/20 = 500, C = 12000/30 = 400. Urutan Greedy: ambil A penuh (w=10, p=6000, sisa 40), ambil B penuh (w=20, p=10000, sisa 20), lalu ambil 20/30 = 2/3 bagian dari C (p = 2/3 * 12000 = 8000). Total profit = 6000 + 10000 + 8000 = 24.000.",
          "optionExplain": [
            "Salah. 22.000 adalah profit jika hanya mengambil B + C penuh (bobot 50, tanpa A yang justru punya rasio tertinggi).",
            "Benar. A penuh (6.000) + B penuh (10.000) + 2/3 dari C (8.000) = 24.000.",
            "Salah. 28.000 melebihi kapasitas 50 (total semua barang saja 28.000 butuh bobot 60).",
            "Salah. 30.000 bahkan melebihi jumlah profit seluruh barang yang ada (6000+10000+12000 = 28.000)."
          ]
        },
        {
          "id": 8,
          "type": "pg",
          "bab": "10",
          "points": 5,
          "q": "Pada masalah Activity Selection (memilih sebanyak mungkin aktivitas yang tidak saling tumpang tindih), kriteria Greedy yang PASTI menghasilkan solusi optimal adalah memilih aktivitas yang ...",
          "options": [
            "Waktu mulainya (start time) paling awal",
            "Durasinya paling singkat",
            "Waktu selesainya (finish time) paling awal",
            "Jumlah bentroknya paling sedikit"
          ],
          "answer": 2,
          "explain": "Mengurutkan dan memilih aktivitas dengan waktu selesai (finish time) paling awal selalu menyisakan rentang waktu paling panjang bagi aktivitas-aktivitas berikutnya. Ketiga kriteria lainnya memiliki counterexample yang gagal optimal.",
          "optionExplain": [
            "Salah. Aktivitas yang mulai paling awal bisa berdurasi sangat panjang sehingga memblokir banyak aktivitas pendek lainnya.",
            "Salah. Aktivitas berdurasi terpendek bisa berada tepat di tengah dua aktivitas lain sehingga hanya bisa ambil 1 alih-alih 2.",
            "Benar. Finish time paling awal memenuhi Greedy Choice Property dan dijamin optimal dalam O(n log n).",
            "Salah. Kriteria bentrok paling sedikit juga memiliki counterexample pada kasus tertentu sehingga tidak menjamin optimal."
          ]
        },
        {
          "id": 9,
          "type": "pg",
          "bab": "11",
          "points": 5,
          "q": "Pada Backtracking 0/1 Knapsack menggunakan Bounding Function `B = CurrProfit + GreedyRK(i+1, W - CurrW)` (seperti latihan Bab 11 Bang Syafiq), syarat utama sebelum menelusuri pohon ruang status dan aturan pemangkasan (pruning) yang benar adalah ...",
          "options": [
            "Item diurutkan berdasarkan bobot terkecil; pangkas cabang jika B >= MaxProfit",
            "Item diurutkan berdasarkan rasio Profit/Bobot (V/W) menurun; pangkas cabang jika CurrW > W atau B <= MaxProfit",
            "Item diurutkan berdasarkan profit terbesar; pangkas cabang hanya jika CurrW == W",
            "Item tidak perlu diurutkan; pangkas cabang jika CurrProfit < MaxProfit"
          ],
          "answer": 1,
          "explain": "Fungsi GreedyRK menghitung batas atas (upper bound) profit memakai relaksasi Fractional Knapsack, yang hanya valid jika item sudah terurut berdasarkan rasio V/W menurun. Cabang dipangkas (pruned) jika kapasitas terlampaui (CurrW > W) atau potensi profit maksimumnya tidak bisa mengalahkan rekor terbaik saat ini (B <= MaxProfit).",
          "optionExplain": [
            "Salah. Urutan harus berdasarkan rasio V/W menurun, dan pruning dilakukan saat B <= MaxProfit (bukan B >= MaxProfit).",
            "Benar. Urutkan V/W menurun agar GreedyRK menghasilkan upper bound valid; pangkas jika melebihi kapasitas atau B <= MaxProfit.",
            "Salah. Urutan profit terbesar tidak menjamin upper bound Fractional Knapsack yang valid, dan tidak memangkas cabang tidak menjanjikan.",
            "Salah. Jika item tidak diurutkan V/W menurun, nilai GreedyRK bukan batas atas sejati sehingga pruning bisa keliru membuang solusi optimal."
          ]
        },
        {
          "id": 10,
          "type": "pg",
          "bab": "11",
          "points": 5,
          "q": "Diberikan 5 item untuk Backtracking 0/1 Knapsack (`W = 11`): B `(w=3, v=12)`, E `(w=5, v=10)`, D `(w=3, v=5)`, A `(w=4, v=6)`, C `(w=7, v=8)` (sudah terurut rasio `V/W` menurun). Berapakah nilai batas atas `B` pada simpul akar (root) dan profit maksimum optimalnya?",
          "options": [
            "B_root = 27 dan profit optimal = 27 (item B, E, D)",
            "B_root = 28 dan profit optimal = 26 (item B, E, A)",
            "B_root = 25 dan profit optimal = 22 (item B, E)",
            "B_root = 30 dan profit optimal = 27 (item B, E, D)"
          ],
          "answer": 0,
          "explain": "Dari urutan rasio V/W: B (w=3, v=12, r=4), E (w=5, v=10, r=2), D (w=3, v=5, r=1.67). Jumlah bobot B+E+D = 3 + 5 + 3 = 11 kg (pas dengan W=11 tanpa perlu pecahan!), sehingga B_root = 12 + 10 + 5 = 27. Karena solusi bulat (B, E, D) mencapai 27 yang sama dengan batas atas root, otomatis semua cabang lain (B <= 27) langsung ter-prune dan 27 adalah profit optimal.",
          "optionExplain": [
            "Benar. B+E+D tepat berbobot 11 dengan profit 27, sehingga B_root = 27 dan langsung menjadi profit optimal.",
            "Salah. Bobot B+E+A = 3+5+4 = 12 > 11 (melebihi kapasitas).",
            "Salah. B+E baru berbobot 8, masih tersisa kapasitas 3 yang pas diisi item D (profit +5 menjadi 27).",
            "Salah. Dengan urutan V/W menurun, 11 kg penuh terisi oleh B(3)+E(5)+D(3) = 27, tidak bisa mencapai 30."
          ]
        },
        {
          "id": 11,
          "type": "pg",
          "bab": "11",
          "points": 5,
          "q": "Pada masalah N-Queens, dua ratu yang diletakkan pada baris dan kolom `(r1, c1)` dan `(r2, c2)` saling menyerang pada diagonal jika dan hanya jika ...",
          "options": [
            "r1 + r2 == c1 + c2",
            "|r1 - r2| == |c1 - c2|",
            "r1 * c1 == r2 * c2",
            "|r1 - c1| == |r2 + c2|"
          ],
          "answer": 1,
          "explain": "Dua petak papan catur berada pada diagonal yang sama (baik diagonal utama maupun anti-diagonal) jika selisih baris sama dengan selisih kolomnya: |r1 - r2| == |c1 - c2|.",
          "optionExplain": [
            "Salah. Contoh: (1,1) dan (2,2) ada di diagonal yang sama, tapi r1+r2 = 3 sedangkan c1+c2 = 3; namun (1,2) dan (2,1) punya r1+r2=3, c1+c2=3 juga, padahal (1,2) dan (3,2) tidak se-diagonal meski cek kolom berbeda. Rumus umum diagonal adalah |r1 - r2| == |c1 - c2|.",
            "Benar. Persamaan |r1 - r2| == |c1 - c2| mencakup kedua arah diagonal (gradien +1 dan -1).",
            "Salah. Perkalian koordinat tidak merepresentasikan garis diagonal papan catur.",
            "Salah. Ekspresi ini tidak mewakili kondisi diagonal pada grid."
          ]
        },
        {
          "id": 12,
          "type": "pg",
          "bab": "12",
          "points": 5,
          "q": "Pada graf lengkap tak berarah `K_n` (setiap pasang simpul dihubungkan tepat satu sisi), berapakah jumlah sisi total dan jumlah Minimum Spanning Tree (spanning tree) yang mungkin terbentuk?",
          "options": [
            "Jumlah sisi = n(n-1), jumlah spanning tree = n!",
            "Jumlah sisi = n(n-1)/2, jumlah spanning tree = n^(n-2)",
            "Jumlah sisi = n-1, jumlah spanning tree = 2^n",
            "Jumlah sisi = n^2/2, jumlah spanning tree = (n-1)!"
          ],
          "answer": 1,
          "explain": "Graf lengkap tak berarah K_n memiliki kombinasi C(n,2) = n(n-1)/2 sisi (misalnya K_5 punya 10 sisi). Menurut Rumus Cayley, jumlah spanning tree berbeda pada graf lengkap berlabel K_n adalah n^(n-2) (misalnya K_5 punya 5^3 = 125 spanning tree).",
          "optionExplain": [
            "Salah. n(n-1) adalah jumlah sisi graf lengkap BERARAH (tanpa loop), dan jumlah spanning tree bukan n!.",
            "Benar. Jumlah sisi K_n adalah n(n-1)/2 dan jumlah spanning tree berdasarkan Teorema Cayley adalah n^(n-2).",
            "Salah. n-1 adalah jumlah sisi pada sebuah pohon (tree), bukan graf lengkap.",
            "Salah. Kedua rumus tidak sesuai dengan sifat graf lengkap maupun Teorema Cayley."
          ]
        },
        {
          "id": 13,
          "type": "pg",
          "bab": "12",
          "points": 5,
          "q": "Manakah perbandingan yang PALING TEPAT antara algoritma Kruskal dan Prim untuk mencari Minimum Spanning Tree (MST)?",
          "options": [
            "Kruskal selalu menghasilkan total bobot MST lebih kecil dibanding Prim",
            "Kruskal memilih sisi termurah secara global yang tidak membentuk siklus (cocok untuk graf sparse), sedangkan Prim menumbuhkan satu pohon dari satu simpul awal (cocok untuk graf dense)",
            "Prim dapat menangani siklus negatif, sedangkan Kruskal tidak",
            "Kruskal hanya bisa dipakai untuk graf berarah, sedangkan Prim untuk graf tak berarah"
          ],
          "answer": 1,
          "explain": "Baik Kruskal maupun Prim selalu menghasilkan total bobot MST yang sama (optimal). Bedanya: Kruskal berbasis sisi (mengurutkan semua sisi O(E log E), cek siklus pakai Union-Find, cocok untuk graf sparse), sedangkan Prim berbasis simpul (menumbuhkan satu pohon tunggal, cocok untuk graf dense).",
          "optionExplain": [
            "Salah. Total bobot MST yang dihasilkan Kruskal dan Prim PASTI sama (keduanya optimal).",
            "Benar. Kruskal berbasis sisi (edge-based, cocok sparse) dan Prim berbasis simpul (vertex-based, cocok dense).",
            "Salah. Keduanya bekerja untuk MST (boleh bobot negatif sekalipun); isu negative cycle adalah pada Shortest Path (Dijkstra vs Bellman-Ford).",
            "Salah. MST didefinisikan untuk graf tak berarah berbobot; keduanya sama-sama bekerja pada graf tak berarah."
          ]
        },
        {
          "id": 14,
          "type": "pg",
          "bab": "12",
          "points": 5,
          "q": "Pada algoritma Floyd-Warshall untuk All-Pairs Shortest Path (`O(V^3)`), urutan loop yang WAJIB benar agar hasil matriks jarak terpendek `D[i][j]` valid adalah ...",
          "options": [
            "for i -> for j -> for k (simpul perantara k di loop terdalam)",
            "for k -> for i -> for j (simpul perantara k di loop terluar)",
            "for i -> for k -> for j (simpul asal i di loop terluar)",
            "Urutan loop i, j, k bebas dan tidak memengaruhi hasil akhir"
          ],
          "answer": 1,
          "explain": "Rumus DP Floyd-Warshall adalah D^(k)[i,j] = min(D^(k-1)[i,j], D^(k-1)[i,k] + D^(k-1)[k,j]). Agar seluruh jarak dengan simpul perantara {1..k-1} sudah terhitung sebelum masuk tahap k, loop k WAJIB berada di paling luar.",
          "optionExplain": [
            "Salah. Jika k di dalam, jalur yang melewati beberapa simpul perantara tidak akan ter-update secara berantai.",
            "Benar. Loop k wajib paling luar agar submasalah DP bertahap dari perantara 1 hingga V.",
            "Salah. Menaruh i di luar membuat D[k][j] belum selesai dihitung untuk tahap k sebelumnya.",
            "Salah. Urutan loop sangat krusial dalam DP Floyd-Warshall; salah urut menghasilkan jarak yang belum optimal."
          ]
        },
        {
          "id": 15,
          "type": "pg",
          "bab": "13",
          "points": 5,
          "q": "Untuk membuktikan bahwa suatu masalah keputusan baru `B` termasuk kelas **NP-Complete**, dua langkah yang harus dilakukan adalah ...",
          "options": [
            "Buktikan B ada di P, lalu reduksi B <=_p A (dengan A masalah NPC)",
            "Buktikan B ada di NP, lalu reduksi A <=_p B (dari masalah NPC yang sudah dikenal A ke B)",
            "Buktikan B ada di NP, lalu reduksi B <=_p A (dari B ke masalah NPC yang sudah dikenal A)",
            "Buktikan bahwa tidak ada algoritma polinomial yang bisa menyelesaikan B"
          ],
          "answer": 1,
          "explain": "Definisi NP-Complete adalah B in NP dan B in NP-Hard. Untuk membuktikan B NP-Hard, kita mereduksi masalah NPC yang sudah diketahui A ke B dalam waktu polinomial (A <=_p B), yang artinya B minimal sesulit A. Arah reduksi TIDAK BOLEH terbalik!",
          "optionExplain": [
            "Salah. Jika B ada di P, itu justru membuktikan B mudah (kecuali P=NP), dan arah reduksinya juga terbalik.",
            "Benar. Langkah 1: verifikasi B in NP. Langkah 2: reduksi polinomial dari NPC lama A ke B (A <=_p B).",
            "Salah (Jebakan klasik!). Mereduksi B <=_p A hanya membuktikan B tidak lebih sulit dari A (semua masalah di P juga bisa direduksi ke A!).",
            "Salah. Sampai sekarang belum ada bukti bahwa P != NP, jadi kita tidak membuktikan ketiadaan algoritma polinomial secara langsung."
          ]
        },
        {
          "id": 16,
          "type": "tf",
          "bab": "11",
          "points": 5,
          "q": "Pada pseudocode Backtracking `boolean solve(Node n)` (UAS 2022 & Kuis LMS), jika `n` adalah simpul daun (`leaf node`) yang BUKAN `goal node`, maka fungsi langsung mengembalikan `false` untuk memicu proses backtrack ke simpul induk.",
          "answer": true,
          "explain": "Benar! Baris (2)-(4) pada pseudocode standar Backtracking mengecek `if n is a leaf node { if the leaf is a goal node, return true; else return false; }`. Mengembalikan `false` memberi sinyal jalan buntu sehingga induknya mencoba cabang anak berikutnya.",
          "optionExplain": [
            "Benar. Jika simpul daun bukan solusi (goal node), fungsi mengembalikan false agar pencarian mundur (backtrack) dan mencoba cabang lain.",
            "Salah. Justru itulah mekanisme base case yang menghentikan cabang buntu dan memicu backtracking."
          ]
        },
        {
          "id": 17,
          "type": "tf",
          "bab": "12",
          "points": 5,
          "q": "Algoritma Dijkstra selalu menghasilkan jarak terpendek yang benar pada graf berarah meskipun graf tersebut memiliki sisi berbobot negatif, asalkan tidak terdapat negative-weight cycle.",
          "answer": false,
          "explain": "Salah! Dijkstra bersifat Greedy: begitu sebuah simpul ditandai final, jaraknya dianggap sudah minimum dan tidak pernah diperbarui lagi. Jika ada bobot sisi negatif (meski tanpa siklus negatif), jalur lain di masa depan bisa menghasilkan jarak lebih pendek sehingga Dijkstra gagal. Untuk bobot negatif, gunakan Bellman-Ford.",
          "optionExplain": [
            "Salah. Dijkstra dapat gagal walau hanya ada satu sisi berbobot negatif tanpa siklus negatif.",
            "Benar (pernyataan salah). Syarat mutlak Dijkstra adalah semua bobot sisi non-negatif (>= 0); untuk bobot negatif wajib memakai Bellman-Ford."
          ]
        },
        {
          "id": 18,
          "type": "tf",
          "bab": "10",
          "points": 5,
          "q": "Algoritma Greedy untuk Coin Change selalu menghasilkan jumlah koin minimum untuk SEMUA jenis himpunan denominasi koin.",
          "answer": false,
          "explain": "Salah! Greedy hanya optimal pada sistem koin kanonik (seperti rupiah/dolar atau Galleon-Sickle-Knut). Pada sistem koin non-kanonik seperti {1, 3, 4} dengan target 6, Greedy memilih 4 + 1 + 1 (3 koin), sedangkan solusi optimal (DP) adalah 3 + 3 (2 koin).",
          "optionExplain": [
            "Salah. Ada banyak counterexample sistem koin non-kanonik seperti {1, 3, 4} untuk target 6.",
            "Benar (pernyataan salah). Untuk denominasi sembarang, wajib menggunakan Dynamic Programming agar dijamin optimal."
          ]
        },
        {
          "id": 19,
          "type": "tf",
          "bab": "13",
          "points": 5,
          "q": "Dalam teori kompleksitas komputasi, singkatan \"NP\" berarti \"Non-Polynomial\" yaitu masalah yang tidak dapat diselesaikan dalam waktu polinomial.",
          "answer": false,
          "explain": "Salah (Jebakan paling terkenal di Bab 13!). NP adalah singkatan dari \"Nondeterministic Polynomial\" — himpunan masalah keputusan yang solusinya dapat diverifikasi dalam waktu polinomial (atau diselesaikan dalam waktu polinomial oleh mesin Turing nondeterministik). Semua masalah di P juga berada di NP (P subseteq NP).",
          "optionExplain": [
            "Salah. NP bukan \"Non-Polynomial\"; bahkan seluruh masalah polinomial (kelas P) termasuk di dalam NP.",
            "Benar (pernyataan salah). NP berarti Nondeterministic Polynomial."
          ]
        },
        {
          "id": 20,
          "type": "tf",
          "bab": "08",
          "points": 5,
          "q": "Merge Sort memiliki kompleksitas waktu worst-case `Theta(n log n)` dan bersifat `stable`, sedangkan Quick Sort standar bersifat `in-place` tetapi memiliki worst-case `Theta(n^2)`.",
          "answer": true,
          "explain": "Benar! Merge Sort selalu membagi array tepat dua sama besar sehingga worst-case tetap Theta(n log n) dan menjaga urutan elemen bernilai sama (stable), namun butuh array bantu O(n). Quick Sort standar melakukan partisi langsung di tempat (in-place) tetapi jatuh ke Theta(n^2) jika partisi selalu timpang (misalnya array terurut dengan pivot ujung).",
          "optionExplain": [
            "Benar. Semua sifat Merge Sort (worst-case Theta(n log n), stable) dan Quick Sort standar (in-place, worst-case Theta(n^2)) pada pernyataan ini tepat.",
            "Salah. Pernyataan tersebut sepenuhnya benar sesuai analisis Merge Sort dan Quick Sort."
          ]
        }
      ]
    }
  ],
  "drills": [],
  "simulations": [],
  "cheatsheet": [
    {
      "bab": "08",
      "file": "Pertemuan 8 · Divide & Conquer",
      "title": "P8 — Divide and Conquer & Master Theorem",
      "badge": "Rekurensi, MinMaks, Sort, Closest Pair",
      "items": [
        {
          "cmd": "Paradigma 3 Tahap",
          "desc": "Divide (pecah masalah jadi submasalah lebih kecil) -> Conquer (selesaikan rekursif / base case) -> Combine (gabungkan solusi)."
        },
        {
          "cmd": "Master Theorem: T(n) = aT(n/b) + f(n)",
          "desc": "Bandingkan f(n) dengan n^(log_b a): Kasus 1 f(n) lebih kecil polinomial -> Theta(n^(log_b a)); Kasus 2 sama -> Theta(n^(log_b a) log n); Kasus 3 lebih besar + regularity -> Theta(f(n))."
        },
        {
          "cmd": "MinMaks Simultan D&C",
          "desc": "T(n) = 2T(n/2) + 2 -> tepat 3n/2 - 2 perbandingan (lebih hemat dari naif 2n - 2), kompleksitas Theta(n)."
        },
        {
          "cmd": "Merge Sort vs Quick Sort",
          "desc": "Merge Sort: selalu Theta(n log n), stabil, butuh ruang O(n). Quick Sort: rata-rata O(n log n) in-place, worst-case O(n^2) jika pivot ekstrem (Lomuto/Hoare partition)."
        },
        {
          "cmd": "Binary Search, Karatsuba, Strassen",
          "desc": "Binary Search: T(n)=T(n/2)+1 -> O(log n). Karatsuba: T(n)=3T(n/2)+n -> O(n^1.585). Strassen: T(n)=7T(n/2)+n^2 -> O(n^2.807)."
        },
        {
          "cmd": "Closest Pair of Points & Tromino",
          "desc": "Closest Pair: O(n log n) dengan cek strip selebar 2d di sekitar garis tengah (maks 7 titik dicek per titik). Tromino Tiling: 2^k x 2^k kurang 1 kotak selalu dapat ditutup L-tromino."
        }
      ],
      "trap": "Jebakan: Di Quick Sort Lomuto 1 pass, pivot adalah elemen terakhir; elemen <= pivot ditukar ke kiri lalu pivot ditempatkan di indeks i+1. Master Theorem tidak berlaku jika gap f(n) vs n^(log_b a) bukan polinomial."
    },
    {
      "bab": "09",
      "file": "Pertemuan 9 · Dynamic Programming",
      "title": "P9 — Dynamic Programming (Pemrograman Dinamis)",
      "badge": "Optimal Substructure, Knapsack, MCM, LCS",
      "items": [
        {
          "cmd": "2 Syarat DP & Memoization vs Tabulation",
          "desc": "Syarat: Optimal Substructure + Overlapping Subproblems. Top-Down (Memoization: rekursif + cache) vs Bottom-Up (Tabulation: iteratif isi tabel dari base case)."
        },
        {
          "cmd": "0/1 Knapsack — O(nW)",
          "desc": "dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]) jika wt[i] <= w. Item tidak boleh dipecah -> Greedy TIDAK menjamin optimal!"
        },
        {
          "cmd": "Matrix Chain Multiplication (MCM) — O(n^3)",
          "desc": "m[i,j] = min_{i<=k<j} (m[i,k] + m[k+1,j] + p_{i-1} * p_k * p_j). Base case m[i,i] = 0. Diisi diagonal per panjang rantai l = 2..n."
        },
        {
          "cmd": "Longest Common Subsequence (LCS) — O(mn)",
          "desc": "Jika X[i]==Y[j]: c[i][j] = c[i-1][j-1] + 1; else: max(c[i-1][j], c[i][j-1]). Subsequence tidak harus bersebelahan (beda dengan substring)."
        },
        {
          "cmd": "Coin Change (Minimum Koin) & Rod Cutting",
          "desc": "Coin Change: dp[a] = 1 + min_{c<=a} dp[a-c], O(n*A). Rod Cutting: r[n] = max_{1<=i<=n} (p[i] + r[n-i]), O(n^2)."
        },
        {
          "cmd": "Grid Path Sum & Edit Distance",
          "desc": "Grid Max Path Sum: dp[i][j] = grid[i][j] + max(dp[i-1][j], dp[i][j-1]). Edit Distance (Levenshtein): insert, delete, replace dalam O(mn)."
        }
      ],
      "trap": "Jebakan: Pada MCM, dimensi matriks A_i adalah p_{i-1} x p_i — jangan salah indeks p_{i-1}! Pada 0/1 Knapsack, backtracking item dilihat dari apakah dp[i][w] != dp[i-1][w]."
    },
    {
      "bab": "10",
      "file": "Pertemuan 10 · Greedy & PBL 2",
      "title": "P10 — Algoritma Greedy",
      "badge": "Greedy Choice, Activity, Huffman, Fractional",
      "items": [
        {
          "cmd": "Prinsip Greedy & Pembuktian",
          "desc": "Memilih keputusan terbaik secara LOKAL pada tiap langkah tanpa menoleh balik. Valid jika memenuhi Greedy-Choice Property + Optimal Substructure (dibuktikan dgn Exchange Argument)."
        },
        {
          "cmd": "Activity Selection — O(n log n)",
          "desc": "Urutkan berdasarkan WAKTU SELESAI (finish time) paling awal, lalu pilih aktivitas yang s_i >= f_terakhir."
        },
        {
          "cmd": "Fractional Knapsack — O(n log n)",
          "desc": "Urutkan berdasarkan rasio profit/weight (v_i / w_i) terbesar -> ambil penuh, sisa kapasitas diambil sebagian (fraksi). Optimal oleh Greedy!"
        },
        {
          "cmd": "Huffman Coding & Connect Ropes — O(n log n)",
          "desc": "Pakai Min-Heap: selalu gabungkan 2 frekuensi/tali terkecil, masukkan kembali jumlahnya hingga tersisa 1 pohon (prefix-free optimal code)."
        },
        {
          "cmd": "Coin Change Greedy vs Counterexample",
          "desc": "Optimal untuk koin kanonik (mis. 1, 5, 10, 25 atau Harry Potter 1, 29, 493). GAGAL pada koin {1, 3, 4} target 6: Greedy pilih 4+1+1 (3 koin), optimal DP 3+3 (2 koin)!"
        },
        {
          "cmd": "Minimum Refueling Stops",
          "desc": "Selalu melaju sejauh mungkin dan isi bensin di stasiun terjauh yang masih terjangkau (atau pakai Max-Heap untuk kapasitas bahan bakar)."
        }
      ],
      "trap": "Jebakan: Activity Selection HARUS diurutkan berdasarkan FINISH TIME terkecil (bukan start time, bukan durasi terpendek!). 0/1 Knapsack pakai DP, Fractional Knapsack pakai Greedy."
    },
    {
      "bab": "11",
      "file": "Pertemuan 11 · Complete Search & Backtracking",
      "title": "P11 — Complete Search, Backtracking & Branch-and-Bound",
      "badge": "State-Space Tree, Pruning, N-Queens, Subset Sum",
      "items": [
        {
          "cmd": "Complete Search (Brute Force)",
          "desc": "Menjelajahi seluruh ruang solusi (mis. Bitmask 0..2^N - 1 untuk 0/1 Knapsack dalam O(N * 2^N)). Dijamin benar tapi eksponensial."
        },
        {
          "cmd": "Pola Backtracking",
          "desc": "DFS pada State-Space Tree dengan pola: choose -> explore (rekursi) -> undo (backtrack). Memangkas (pruning) cabang yang sudah melanggar constraint."
        },
        {
          "cmd": "Soundness of Pruning",
          "desc": "Pruning sahih jika dan hanya jika cabang yang dipangkas dijamin TIDAK mengandung solusi valid."
        },
        {
          "cmd": "N-Queens Problem",
          "desc": "Letakkan N ratu tanpa saling serang (baris, kolom, diagonal). Optimasi cek O(1) pakai 3 array boolean: col[c], diag1[r-c+N], diag2[r+c]."
        },
        {
          "cmd": "Subset Sum & Jebakan Negatif",
          "desc": "Pruning \"jika current_sum > target, stop\" HANYA sahih jika semua bilangan NON-NEGATIF! Jika ada bilangan negatif, pruning ini bisa membuang solusi valid."
        },
        {
          "cmd": "Graph Coloring, Maze, Sudoku & Branch-and-Bound",
          "desc": "Graph Coloring (m-coloring) & Sudoku pakai backtracking constraint. Branch & Bound menambah fungsi UPPER/LOWER BOUND (mis. relaksasi Fractional Knapsack) untuk memangkas cabang suboptimal pada optimasi."
        }
      ],
      "trap": "Jebakan: Backtracking untuk masalah keputusan/semua solusi (pakai DFS), sedangkan Branch & Bound untuk masalah optimasi (memangkas pakai bound, sering pakai Best-First / Priority Queue)."
    },
    {
      "bab": "12",
      "file": "Pertemuan 12 · Algoritma Graf",
      "title": "P12 — Algoritma Graf (MST & Shortest Path)",
      "badge": "Prim, Kruskal, Dijkstra, Bellman-Ford, Floyd-Warshall",
      "items": [
        {
          "cmd": "Representasi Graf & MST vs SPT",
          "desc": "Adjacency List O(V+E) utk graf jarang; Adjacency Matrix O(V^2) utk graf padat. MST meminimalkan total bobot seluruh pohon (V-1 sisi, jumlah pohon spanning K_n = n^(n-2) Cayley); SPT meminimalkan jarak dari 1 sumber s."
        },
        {
          "cmd": "MST — Prim",
          "desc": "Tumbuhkan pohon dari 1 simpul, pilih sisi termurah ke simpul luar. Kompleksitas: O((V+E) log V) dengan Binary Heap atau O(V^2) dengan array."
        },
        {
          "cmd": "MST — Kruskal + Union-Find (DSU)",
          "desc": "Urutkan semua sisi dari bobot terkecil, tambahkan sisi jika tidak membentuk siklus (cek pakai DSU find/union). Kompleksitas: O(E log E)."
        },
        {
          "cmd": "Shortest Path — Dijkstra",
          "desc": "Single-Source Shortest Path (Greedy + Priority Queue). Kompleksitas O((V+E) log V). SYARAT MUTLAK: semua bobot sisi HARUS NON-NEGATIF (>= 0)!"
        },
        {
          "cmd": "Shortest Path — Bellman-Ford",
          "desc": "Relaksasi semua sisi sebanyak V-1 kali -> O(VE). Mampu menangani BOBOT NEGATIF dan mendeteksi negative-weight cycle (jika iterasi ke-V masih bisa relaksasi)."
        },
        {
          "cmd": "All-Pairs Shortest Path — Floyd-Warshall",
          "desc": "DP O(V^3), ruang O(V^2). Rumus: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]). Loop perantara k WAJIB di paling luar!"
        }
      ],
      "trap": "Jebakan: Dijkstra GAGAL pada bobot negatif (pakai Bellman-Ford). Di Floyd-Warshall, loop k harus terluar (for k -> for i -> for j). Rumus Cayley jumlah spanning tree graf lengkap K_n = n^(n-2) (K_5 = 125)."
    },
    {
      "bab": "13",
      "file": "Pertemuan 13 · Kompleksitas & P vs NP",
      "title": "P13 — Kompleksitas Komputasi & P vs NP",
      "badge": "P, NP, NP-Complete, NP-Hard, Reduksi",
      "items": [
        {
          "cmd": "Decision vs Optimization Problem",
          "desc": "Teori kelas kompleksitas P/NP didefinisikan pada Decision Problem (jawaban YA/TIDAK). Optimization problem diubah ke decision dengan menambah batas ambang k."
        },
        {
          "cmd": "Kelas P & Kelas NP",
          "desc": "P = masalah keputusan yang dapat DISELESAIKAN dalam waktu polinomial (deterministic TM). NP = masalah keputusan yang solusinya dapat DIVERIFIKASI dalam waktu polinomial (non-deterministic TM). Diketahui P subseteq NP."
        },
        {
          "cmd": "Polynomial-Time Reduction (A <=_P B)",
          "desc": "Mengubah setiap instance A menjadi instance B dalam waktu polinomial sehingga jawaban YA(A) <-> YA(B). Artinya: B minimal SAMA SULITNYA dengan A."
        },
        {
          "cmd": "NP-Hard & NP-Complete (NPC)",
          "desc": "NP-Hard: semua masalah di NP dapat direduksi ke X (X tidak harus di NP). NP-Complete: X berada di NP DAN X adalah NP-Hard (masalah tersulit di dalam NP)."
        },
        {
          "cmd": "Teorema Cook-Levin & Cara Bukti NPC",
          "desc": "SAT adalah masalah NP-Complete pertama. Membuktikan B adalah NPC: (1) tunjukkan B in NP, (2) pilih masalah NPC yang sudah dikenal A lalu reduksi A <=_P B (JANGAN terbalik!)."
        },
        {
          "cmd": "Daftar Masalah Klasik NPC",
          "desc": "SAT, 3-SAT, Clique, Independent Set, Vertex Cover, Hamiltonian Cycle/Path, TSP (decision), 0/1 Knapsack (decision), Subset Sum, 3-Coloring."
        }
      ],
      "trap": "Jebakan: NP BUKAN \"Non-Polynomial\" melainkan \"Nondeterministic Polynomial\"! Arah reduksi bukti B adalah NPC: reduksi dari masalah NPC lama A ke B (A <=_P B), BUKAN B <=_P A!"
    }
  ],
  "checklist": [
    "Menyelesaikan rekurensi Divide & Conquer dengan Master Theorem (Kasus 1, 2, 3) dan analisis MinMaks.",
    "Mengisi tabel Dynamic Programming: 0/1 Knapsack, Matrix Chain Multiplication (m[i,j]), LCS, Rod Cutting, dan Coin Change.",
    "Membedakan kasus yang optimal oleh Greedy (Activity Selection, Fractional Knapsack, Huffman) vs butuh DP (0/1 Knapsack, koin non-kanonik).",
    "Menjelaskan alur Backtracking (choose-explore-undo), pruning, N-Queens, dan bedanya dengan Branch & Bound.",
    "Menjalankan manual Prim, Kruskal (DSU), Dijkstra, Bellman-Ford, dan Floyd-Warshall beserta syarat bobot & kompleksitasnya.",
    "Membedakan P, NP, NP-Complete, NP-Hard, arah reduksi A <=_P B, dan daftar masalah NPC klasik."
  ]
};
