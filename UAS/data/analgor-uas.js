window.UAS_DATA_STORE = window.UAS_DATA_STORE || {};
window.UAS_DATA_STORE.analgor = {
  packages: [],
  drills: [],
  simulations: [],
  cheatsheet: [
    {
      bab: '08',
      file: 'Pertemuan 8 · Divide & Conquer',
      title: 'P8 — Divide and Conquer & Master Theorem',
      badge: 'Rekurensi, MinMaks, Sort, Closest Pair',
      items: [
        { cmd: 'Paradigma 3 Tahap', desc: 'Divide (pecah masalah jadi submasalah lebih kecil) -> Conquer (selesaikan rekursif / base case) -> Combine (gabungkan solusi).' },
        { cmd: 'Master Theorem: T(n) = aT(n/b) + f(n)', desc: 'Bandingkan f(n) dengan n^(log_b a): Kasus 1 f(n) lebih kecil polinomial -> Theta(n^(log_b a)); Kasus 2 sama -> Theta(n^(log_b a) log n); Kasus 3 lebih besar + regularity -> Theta(f(n)).' },
        { cmd: 'MinMaks Simultan D&C', desc: 'T(n) = 2T(n/2) + 2 -> tepat 3n/2 - 2 perbandingan (lebih hemat dari naif 2n - 2), kompleksitas Theta(n).' },
        { cmd: 'Merge Sort vs Quick Sort', desc: 'Merge Sort: selalu Theta(n log n), stabil, butuh ruang O(n). Quick Sort: rata-rata O(n log n) in-place, worst-case O(n^2) jika pivot ekstrem (Lomuto/Hoare partition).' },
        { cmd: 'Binary Search, Karatsuba, Strassen', desc: 'Binary Search: T(n)=T(n/2)+1 -> O(log n). Karatsuba: T(n)=3T(n/2)+n -> O(n^1.585). Strassen: T(n)=7T(n/2)+n^2 -> O(n^2.807).' },
        { cmd: 'Closest Pair of Points & Tromino', desc: 'Closest Pair: O(n log n) dengan cek strip selebar 2d di sekitar garis tengah (maks 7 titik dicek per titik). Tromino Tiling: 2^k x 2^k kurang 1 kotak selalu dapat ditutup L-tromino.' }
      ],
      trap: 'Jebakan: Di Quick Sort Lomuto 1 pass, pivot adalah elemen terakhir; elemen <= pivot ditukar ke kiri lalu pivot ditempatkan di indeks i+1. Master Theorem tidak berlaku jika gap f(n) vs n^(log_b a) bukan polinomial.'
    },
    {
      bab: '09',
      file: 'Pertemuan 9 · Dynamic Programming',
      title: 'P9 — Dynamic Programming (Pemrograman Dinamis)',
      badge: 'Optimal Substructure, Knapsack, MCM, LCS',
      items: [
        { cmd: '2 Syarat DP & Memoization vs Tabulation', desc: 'Syarat: Optimal Substructure + Overlapping Subproblems. Top-Down (Memoization: rekursif + cache) vs Bottom-Up (Tabulation: iteratif isi tabel dari base case).' },
        { cmd: '0/1 Knapsack — O(nW)', desc: 'dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]) jika wt[i] <= w. Item tidak boleh dipecah -> Greedy TIDAK menjamin optimal!' },
        { cmd: 'Matrix Chain Multiplication (MCM) — O(n^3)', desc: 'm[i,j] = min_{i<=k<j} (m[i,k] + m[k+1,j] + p_{i-1} * p_k * p_j). Base case m[i,i] = 0. Diisi diagonal per panjang rantai l = 2..n.' },
        { cmd: 'Longest Common Subsequence (LCS) — O(mn)', desc: 'Jika X[i]==Y[j]: c[i][j] = c[i-1][j-1] + 1; else: max(c[i-1][j], c[i][j-1]). Subsequence tidak harus bersebelahan (beda dengan substring).' },
        { cmd: 'Coin Change (Minimum Koin) & Rod Cutting', desc: 'Coin Change: dp[a] = 1 + min_{c<=a} dp[a-c], O(n*A). Rod Cutting: r[n] = max_{1<=i<=n} (p[i] + r[n-i]), O(n^2).' },
        { cmd: 'Grid Path Sum & Edit Distance', desc: 'Grid Max Path Sum: dp[i][j] = grid[i][j] + max(dp[i-1][j], dp[i][j-1]). Edit Distance (Levenshtein): insert, delete, replace dalam O(mn).' }
      ],
      trap: 'Jebakan: Pada MCM, dimensi matriks A_i adalah p_{i-1} x p_i — jangan salah indeks p_{i-1}! Pada 0/1 Knapsack, backtracking item dilihat dari apakah dp[i][w] != dp[i-1][w].'
    },
    {
      bab: '10',
      file: 'Pertemuan 10 · Greedy & PBL 2',
      title: 'P10 — Algoritma Greedy',
      badge: 'Greedy Choice, Activity, Huffman, Fractional',
      items: [
        { cmd: 'Prinsip Greedy & Pembuktian', desc: 'Memilih keputusan terbaik secara LOKAL pada tiap langkah tanpa menoleh balik. Valid jika memenuhi Greedy-Choice Property + Optimal Substructure (dibuktikan dgn Exchange Argument).' },
        { cmd: 'Activity Selection — O(n log n)', desc: 'Urutkan berdasarkan WAKTU SELESAI (finish time) paling awal, lalu pilih aktivitas yang s_i >= f_terakhir.' },
        { cmd: 'Fractional Knapsack — O(n log n)', desc: 'Urutkan berdasarkan rasio profit/weight (v_i / w_i) terbesar -> ambil penuh, sisa kapasitas diambil sebagian (fraksi). Optimal oleh Greedy!' },
        { cmd: 'Huffman Coding & Connect Ropes — O(n log n)', desc: 'Pakai Min-Heap: selalu gabungkan 2 frekuensi/tali terkecil, masukkan kembali jumlahnya hingga tersisa 1 pohon (prefix-free optimal code).' },
        { cmd: 'Coin Change Greedy vs Counterexample', desc: 'Optimal untuk koin kanonik (mis. 1, 5, 10, 25 atau Harry Potter 1, 29, 493). GAGAL pada koin {1, 3, 4} target 6: Greedy pilih 4+1+1 (3 koin), optimal DP 3+3 (2 koin)!' },
        { cmd: 'Minimum Refueling Stops', desc: 'Selalu melaju sejauh mungkin dan isi bensin di stasiun terjauh yang masih terjangkau (atau pakai Max-Heap untuk kapasitas bahan bakar).' }
      ],
      trap: 'Jebakan: Activity Selection HARUS diurutkan berdasarkan FINISH TIME terkecil (bukan start time, bukan durasi terpendek!). 0/1 Knapsack pakai DP, Fractional Knapsack pakai Greedy.'
    },
    {
      bab: '11',
      file: 'Pertemuan 11 · Complete Search & Backtracking',
      title: 'P11 — Complete Search, Backtracking & Branch-and-Bound',
      badge: 'State-Space Tree, Pruning, N-Queens, Subset Sum',
      items: [
        { cmd: 'Complete Search (Brute Force)', desc: 'Menjelajahi seluruh ruang solusi (mis. Bitmask 0..2^N - 1 untuk 0/1 Knapsack dalam O(N * 2^N)). Dijamin benar tapi eksponensial.' },
        { cmd: 'Pola Backtracking', desc: 'DFS pada State-Space Tree dengan pola: choose -> explore (rekursi) -> undo (backtrack). Memangkas (pruning) cabang yang sudah melanggar constraint.' },
        { cmd: 'Soundness of Pruning', desc: 'Pruning sahih jika dan hanya jika cabang yang dipangkas dijamin TIDAK mengandung solusi valid.' },
        { cmd: 'N-Queens Problem', desc: 'Letakkan N ratu tanpa saling serang (baris, kolom, diagonal). Optimasi cek O(1) pakai 3 array boolean: col[c], diag1[r-c+N], diag2[r+c].' },
        { cmd: 'Subset Sum & Jebakan Negatif', desc: 'Pruning "jika current_sum > target, stop" HANYA sahih jika semua bilangan NON-NEGATIF! Jika ada bilangan negatif, pruning ini bisa membuang solusi valid.' },
        { cmd: 'Graph Coloring, Maze, Sudoku & Branch-and-Bound', desc: 'Graph Coloring (m-coloring) & Sudoku pakai backtracking constraint. Branch & Bound menambah fungsi UPPER/LOWER BOUND (mis. relaksasi Fractional Knapsack) untuk memangkas cabang suboptimal pada optimasi.' }
      ],
      trap: 'Jebakan: Backtracking untuk masalah keputusan/semua solusi (pakai DFS), sedangkan Branch & Bound untuk masalah optimasi (memangkas pakai bound, sering pakai Best-First / Priority Queue).'
    },
    {
      bab: '12',
      file: 'Pertemuan 12 · Algoritma Graf',
      title: 'P12 — Algoritma Graf (MST & Shortest Path)',
      badge: 'Prim, Kruskal, Dijkstra, Bellman-Ford, Floyd-Warshall',
      items: [
        { cmd: 'Representasi Graf & MST vs SPT', desc: 'Adjacency List O(V+E) utk graf jarang; Adjacency Matrix O(V^2) utk graf padat. MST meminimalkan total bobot seluruh pohon (V-1 sisi, jumlah pohon spanning K_n = n^(n-2) Cayley); SPT meminimalkan jarak dari 1 sumber s.' },
        { cmd: 'MST — Prim', desc: 'Tumbuhkan pohon dari 1 simpul, pilih sisi termurah ke simpul luar. Kompleksitas: O((V+E) log V) dengan Binary Heap atau O(V^2) dengan array.' },
        { cmd: 'MST — Kruskal + Union-Find (DSU)', desc: 'Urutkan semua sisi dari bobot terkecil, tambahkan sisi jika tidak membentuk siklus (cek pakai DSU find/union). Kompleksitas: O(E log E).' },
        { cmd: 'Shortest Path — Dijkstra', desc: 'Single-Source Shortest Path (Greedy + Priority Queue). Kompleksitas O((V+E) log V). SYARAT MUTLAK: semua bobot sisi HARUS NON-NEGATIF (>= 0)!' },
        { cmd: 'Shortest Path — Bellman-Ford', desc: 'Relaksasi semua sisi sebanyak V-1 kali -> O(VE). Mampu menangani BOBOT NEGATIF dan mendeteksi negative-weight cycle (jika iterasi ke-V masih bisa relaksasi).' },
        { cmd: 'All-Pairs Shortest Path — Floyd-Warshall', desc: 'DP O(V^3), ruang O(V^2). Rumus: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]). Loop perantara k WAJIB di paling luar!' }
      ],
      trap: 'Jebakan: Dijkstra GAGAL pada bobot negatif (pakai Bellman-Ford). Di Floyd-Warshall, loop k harus terluar (for k -> for i -> for j). Rumus Cayley jumlah spanning tree graf lengkap K_n = n^(n-2) (K_5 = 125).'
    },
    {
      bab: '13',
      file: 'Pertemuan 13 · Kompleksitas & P vs NP',
      title: 'P13 — Kompleksitas Komputasi & P vs NP',
      badge: 'P, NP, NP-Complete, NP-Hard, Reduksi',
      items: [
        { cmd: 'Decision vs Optimization Problem', desc: 'Teori kelas kompleksitas P/NP didefinisikan pada Decision Problem (jawaban YA/TIDAK). Optimization problem diubah ke decision dengan menambah batas ambang k.' },
        { cmd: 'Kelas P & Kelas NP', desc: 'P = masalah keputusan yang dapat DISELESAIKAN dalam waktu polinomial (deterministic TM). NP = masalah keputusan yang solusinya dapat DIVERIFIKASI dalam waktu polinomial (non-deterministic TM). Diketahui P subseteq NP.' },
        { cmd: 'Polynomial-Time Reduction (A <=_P B)', desc: 'Mengubah setiap instance A menjadi instance B dalam waktu polinomial sehingga jawaban YA(A) <-> YA(B). Artinya: B minimal SAMA SULITNYA dengan A.' },
        { cmd: 'NP-Hard & NP-Complete (NPC)', desc: 'NP-Hard: semua masalah di NP dapat direduksi ke X (X tidak harus di NP). NP-Complete: X berada di NP DAN X adalah NP-Hard (masalah tersulit di dalam NP).' },
        { cmd: 'Teorema Cook-Levin & Cara Bukti NPC', desc: 'SAT adalah masalah NP-Complete pertama. Membuktikan B adalah NPC: (1) tunjukkan B in NP, (2) pilih masalah NPC yang sudah dikenal A lalu reduksi A <=_P B (JANGAN terbalik!).' },
        { cmd: 'Daftar Masalah Klasik NPC', desc: 'SAT, 3-SAT, Clique, Independent Set, Vertex Cover, Hamiltonian Cycle/Path, TSP (decision), 0/1 Knapsack (decision), Subset Sum, 3-Coloring.' }
      ],
      trap: 'Jebakan: NP BUKAN "Non-Polynomial" melainkan "Nondeterministic Polynomial"! Arah reduksi bukti B adalah NPC: reduksi dari masalah NPC lama A ke B (A <=_P B), BUKAN B <=_P A!'
    }
  ],
  checklist: [
    'Menyelesaikan rekurensi Divide & Conquer dengan Master Theorem (Kasus 1, 2, 3) dan analisis MinMaks.',
    'Mengisi tabel Dynamic Programming: 0/1 Knapsack, Matrix Chain Multiplication (m[i,j]), LCS, Rod Cutting, dan Coin Change.',
    'Membedakan kasus yang optimal oleh Greedy (Activity Selection, Fractional Knapsack, Huffman) vs butuh DP (0/1 Knapsack, koin non-kanonik).',
    'Menjelaskan alur Backtracking (choose-explore-undo), pruning, N-Queens, dan bedanya dengan Branch & Bound.',
    'Menjalankan manual Prim, Kruskal (DSU), Dijkstra, Bellman-Ford, dan Floyd-Warshall beserta syarat bobot & kompleksitasnya.',
    'Membedakan P, NP, NP-Complete, NP-Hard, arah reduksi A <=_P B, dan daftar masalah NPC klasik.'
  ]
};
