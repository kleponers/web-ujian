(function () {
  const THEME_KEY = 'uas_hub_theme_v1';
  const STATS_KEY = 'uas_hub_stats_v1';
  const CHECKLIST_KEY = 'uas_hub_checklist_v1';

  const state = {
    view: 'dashboard', // 'dashboard' | 'course'
    courseId: null,
    subtab: 'sim',     // 'sim' | 'cs' | 'a4' | 'drill'
    csBabFilter: 'all',
    csSearch: '',
    exam: null,        // { courseId, pkg, mode, idx, answers, flagged, checked, timeLeft, timerId, startedAt }
    writtenExam: null, // { courseId, sim, simIdx, mode, idx, answers, scores, revealed, timeLeft, timerId, startedAt }
    writtenReview: null,
    lastReview: null   // { courseId, pkg, score, correct, total, elapsedSec, autoTimeout, details, best }
  };

  // --- UTILS ---
  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function fmtCode(str) {
    return esc(str).replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }
  function loadJSON(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}'); }
    catch { return {}; }
  }
  function saveJSON(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch {}
  }
  function normalizeAns(s) {
    return String(s || '')
      .trim()
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .replace(/ *\n */g, '\n');
  }
  function typeLabel(t) {
    if (t === 'pg') return 'Pilihan Ganda';
    if (t === 'multi') return 'PG Multi-Jawaban';
    if (t === 'match') return 'Menjodohkan';
    if (t === 'order') return 'Mengurutkan';
    if (t === 'multi_isian') return 'Isian Panjang (Multi-Angka)';
    if (t === 'bs') return 'Benar / Salah';
    if (t === 'isian') return 'Isian Angka / Singkat';
    return 'Tebak Output';
  }
  function isQuestionAnswered(q, val) {
    if (val === undefined || val === null) return false;
    if (q.type === 'multi') return Array.isArray(val) && val.length > 0;
    if (q.type === 'match') return typeof val === 'object' && Object.values(val).some(v => v !== '');
    if (q.type === 'order') return Array.isArray(val) && val.length === q.steps.length;
    if (q.type === 'multi_isian') return typeof val === 'object' && Object.values(val).some(v => String(v || '').trim() !== '');
    return String(val).trim() !== '';
  }
  function formatKeyDisplay(q) {
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    if (q.type === 'pg') return letters[q.answer] + '. ' + q.options[q.answer];
    if (q.type === 'bs') return q.answer ? 'Benar' : 'Salah';
    if (q.type === 'multi') return q.answers.map(i => letters[i]).join(', ');
    if (q.type === 'match') return q.pairs.map(p => p.left + ' = ' + p.right).join(' | ');
    if (q.type === 'order') return q.correctOrder.map((idx, pos) => (pos + 1) + ') ' + q.steps[idx]).join(' -> ');
    if (q.type === 'multi_isian') return q.fields.map(f => f.label + ': ' + f.display).join(' | ');
    return q.displayAnswer;
  }
  function formatUserDisplay(q, userAns, empty) {
    if (empty) return '(Tidak dijawab)';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    if (q.type === 'pg') return letters[userAns] + '. ' + q.options[userAns];
    if (q.type === 'bs') return userAns ? 'Benar' : 'Salah';
    if (q.type === 'multi') return Array.isArray(userAns) && userAns.length ? userAns.slice().sort((a, b) => a - b).map(i => letters[i]).join(', ') : '(Kosong)';
    if (q.type === 'match') return q.pairs.map((p, i) => p.left + ' = ' + ((userAns && userAns[i]) || '—')).join(' | ');
    if (q.type === 'order') return Array.isArray(userAns) ? userAns.map((idx, pos) => (pos + 1) + ') ' + q.steps[idx]).join(' -> ') : '(Belum diurutkan)';
    if (q.type === 'multi_isian') return q.fields.map(f => f.label + ': ' + ((userAns && userAns[f.key]) || '—')).join(' | ');
    return String(userAns);
  }
  function gradeQuestion(q, userAns) {
    if (!isQuestionAnswered(q, userAns)) {
      return { isCorrect: false, earned: 0, empty: true };
    }
    if (q.type === 'pg') {
      const ok = Number(userAns) === Number(q.answer);
      return { isCorrect: ok, earned: ok ? q.points : 0 };
    }
    if (q.type === 'bs') {
      const ok = Boolean(userAns) === Boolean(q.answer);
      return { isCorrect: ok, earned: ok ? q.points : 0 };
    }
    if (q.type === 'multi') {
      const picked = new Set(Array.isArray(userAns) ? userAns.map(Number) : []);
      const truth = new Set(q.answers.map(Number));
      let right = 0, wrong = 0;
      picked.forEach(v => { if (truth.has(v)) right++; else wrong++; });
      const ratio = Math.max(0, (right - wrong) / truth.size);
      const earned = Math.round(ratio * q.points * 10) / 10;
      const ok = right === truth.size && wrong === 0;
      return { isCorrect: ok, earned, partial: !ok && earned > 0 };
    }
    if (q.type === 'match') {
      let hits = 0;
      q.pairs.forEach((p, i) => { if (userAns && userAns[i] === p.right) hits++; });
      const earned = Math.round((hits / q.pairs.length) * q.points * 10) / 10;
      const ok = hits === q.pairs.length;
      return { isCorrect: ok, earned, partial: !ok && earned > 0 };
    }
    if (q.type === 'order') {
      const arr = Array.isArray(userAns) ? userAns : q.initialOrder;
      const corr = q.correctOrder;
      const corrPairs = new Set();
      for (let i = 0; i < corr.length - 1; i++) corrPairs.add(corr[i] + '-' + corr[i + 1]);
      let hits = 0;
      for (let i = 0; i < arr.length - 1; i++) {
        if (corrPairs.has(arr[i] + '-' + arr[i + 1])) hits++;
      }
      const totalPairs = Math.max(1, corr.length - 1);
      const earned = Math.round((hits / totalPairs) * q.points * 10) / 10;
      const ok = hits === totalPairs && arr[0] === corr[0];
      return { isCorrect: ok, earned, partial: !ok && earned > 0, pairHits: hits, totalPairs };
    }
    if (q.type === 'multi_isian') {
      let hits = 0;
      q.fields.forEach(f => {
        const u = normalizeAns((userAns && userAns[f.key]) || '').toLowerCase();
        if (u && f.accepted.some(acc => normalizeAns(acc).toLowerCase() === u)) hits++;
      });
      const earned = Math.round((hits / q.fields.length) * q.points * 10) / 10;
      const ok = hits === q.fields.length;
      return { isCorrect: ok, earned, partial: !ok && earned > 0, fieldHits: hits };
    }
    const normUser = normalizeAns(userAns);
    if (q.accepted && q.accepted.length > 0) {
      const ok = q.accepted.some(acc => normalizeAns(acc).toLowerCase() === normUser.toLowerCase());
      return { isCorrect: ok, earned: ok ? q.points : 0 };
    }
    if (q.keywords && q.keywords.length > 0) {
      const lower = normUser.toLowerCase();
      let hits = 0;
      q.keywords.forEach(kw => { if (lower.includes(kw.toLowerCase())) hits++; });
      const ratio = hits / q.keywords.length;
      const ok = ratio >= 0.5;
      const earned = ratio >= 0.75 ? q.points : (ratio >= 0.5 ? Math.round(q.points * 0.6) : 0);
      return { isCorrect: ok, earned };
    }
    return { isCorrect: false, earned: 0 };
  }

  // --- THEME ---
  const MOON_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    const btn = document.getElementById('btn-theme-toggle');
    if (btn) btn.innerHTML = dark ? SUN_SVG : MOON_SVG;
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch {}
  }
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === 'dark');
  }

  // --- TOP NAV ---
  function renderTopNav() {
    const nav = document.getElementById('top-course-nav');
    if (!nav) return;
    const courses = window.UAS_COURSES || [];
    const items = [
      `<button type="button" class="nav-pill ${state.view === 'dashboard' ? 'active' : ''}" onclick="uasGoDashboard()">Dashboard</button>`
    ];
    courses.forEach(c => {
      const isAct = state.view === 'course' && state.courseId === c.id;
      const dotCls = c.status === 'ready' ? 'nav-dot ready' : 'nav-dot';
      items.push(
        `<button type="button" class="nav-pill ${isAct ? 'active' : ''}" onclick="uasOpenCourse('${c.id}')">
          <span class="${dotCls}"></span><span>${esc(c.shortName)}</span>
        </button>`
      );
    });
    nav.innerHTML = items.join('');
  }

  // --- NAVIGATION ---
  function clearExamTimer() {
    if (state.exam && state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
    if (state.writtenExam && state.writtenExam.timerId) {
      clearInterval(state.writtenExam.timerId);
      state.writtenExam.timerId = null;
    }
  }

  window.uasGoDashboard = function () {
    clearExamTimer();
    state.exam = null;
    state.writtenExam = null;
    state.writtenReview = null;
    state.lastReview = null;
    state.view = 'dashboard';
    state.courseId = null;
    render();
  };

  window.uasOpenCourse = function (courseId, subtab) {
    clearExamTimer();
    state.exam = null;
    state.writtenExam = null;
    state.writtenReview = null;
    state.lastReview = null;
    state.view = 'course';
    state.courseId = courseId;
    const course = (window.UAS_COURSES || []).find(c => c.id === courseId);
    const data = course && window.UAS_DATA_STORE[course.dataKey];
    const defaultTab = (data && (!data.packages || data.packages.length === 0) && data.cheatsheet && data.cheatsheet.length > 0) ? 'cs' : 'sim';
    state.subtab = subtab || defaultTab;
    state.csBabFilter = 'all';
    state.csSearch = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.uasSwitchSubtab = function (subtab) {
    clearExamTimer();
    state.exam = null;
    state.writtenExam = null;
    state.writtenReview = null;
    state.lastReview = null;
    state.subtab = subtab;
    render();
  };

  // --- DASHBOARD RENDER ---
  function renderDashboard() {
    const courses = window.UAS_COURSES || [];
    const stats = loadJSON(STATS_KEY);
    const readyCourses = courses.filter(c => c.status === 'ready');

    let totalQuestions = 0;
    let totalAttempts = 0;
    let bestOverall = null;

    readyCourses.forEach(c => {
      const data = window.UAS_DATA_STORE[c.dataKey];
      if (data && data.packages) {
        data.packages.forEach(pkg => {
          totalQuestions += pkg.questions.length;
          const st = stats[pkg.id];
          if (st) {
            totalAttempts += st.attempts.length;
            if (st.best !== null && (bestOverall === null || st.best > bestOverall)) {
              bestOverall = st.best;
            }
          }
        });
      }
    });

    const cardsHtml = courses.map(c => {
      const data = window.UAS_DATA_STORE[c.dataKey];
      const isReady = c.status === 'ready' && Boolean(data);
      let pkgSummary = c.examInfo;
      let bestCourse = null;
      if (isReady && data) {
        const qCount = (data.packages || []).reduce((acc, p) => acc + p.questions.length, 0);
        const csCount = (data.cheatsheet || []).length;
        pkgSummary = qCount > 0
          ? `${data.packages.length} Paket · ${qCount} Soal · ${csCount} Bagian Materi`
          : `Materi Siap (${csCount} Bagian) · Soal menyusul`;
        (data.packages || []).forEach(p => {
          const st = stats[p.id];
          if (st && st.best !== null && (bestCourse === null || st.best > bestCourse)) bestCourse = st.best;
        });
      }
      return `
        <div class="course-card ${isReady ? 'ready' : 'upcoming'}">
          <div>
            <div class="course-top">
              <div class="course-ico" style="background:${c.accentSoft}; color:${c.accent};">${esc(c.shortName)}</div>
              <span class="chip ${isReady ? 'ready' : ''}">${isReady ? 'Siap Dipakai' : 'Belum Diisi'}</span>
            </div>
            <div class="course-title">${esc(c.name)} <span style="font-size:0.8rem; color:var(--muted); font-weight:600;">(${esc(c.code)})</span></div>
            <div class="course-sub">${esc(c.subtitle)}</div>
          </div>
          <div class="course-foot">
            <span style="font-size:0.8rem; color:var(--text-2); font-weight:600;">${esc(pkgSummary)}${bestCourse !== null ? ` · Best ${bestCourse}/100` : ''}</span>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              ${c.a4CheatsheetUrl ? `<button type="button" class="btn btn-sm btn-ghost" onclick="uasOpenCourse('${c.id}', 'a4')" title="Buka Cheat Sheet A4 2 Halaman">A4</button>` : ''}
              <button type="button" class="btn btn-sm ${isReady ? 'btn-primary' : 'btn-ghost'}" onclick="uasOpenCourse('${c.id}')">
                ${isReady ? 'Buka' : 'Detail'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="dash-head">
        <div>
          <span class="kicker">Portal Persiapan UAS · Ilmu Komputer IPB</span>
          <h1>Super Web UAS</h1>
          <p>Satu tempat terpusat untuk simulasi ujian, cheat sheet open-book, dan drill seluruh mata kuliah UAS.</p>
        </div>
        <button type="button" class="btn btn-primary" onclick="uasOpenCourse('so-praktikum')">Mulai Belajar SO Praktikum &rarr;</button>
      </div>

      <div class="stats-row">
        <div class="stat-box">
          <div class="stat-label">Matkul Siap</div>
          <div class="stat-val">${readyCourses.length} / ${courses.length}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Bank Soal UAS</div>
          <div class="stat-val">${totalQuestions}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Total Attempt</div>
          <div class="stat-val">${totalAttempts}</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">Nilai Tertinggi</div>
          <div class="stat-val">${bestOverall !== null ? bestOverall + '/100' : '-'}</div>
        </div>
      </div>

      <h2 style="font-size:1.05rem; margin-bottom:14px; color:var(--text-2);">Daftar Mata Kuliah UAS</h2>
      <div class="course-grid">${cardsHtml}</div>
    `;
  }

  // --- COURSE VIEW ---
  function renderCourse() {
    const course = (window.UAS_COURSES || []).find(c => c.id === state.courseId);
    if (!course) return renderDashboard();
    const data = window.UAS_DATA_STORE[course.dataKey];

    if (!data || course.status !== 'ready') {
      return `
        <div class="card empty-state">
          <span class="kicker">${esc(course.code)} &middot; ${esc(course.name)}</span>
          <h2>Materi UAS Belum Ditambahkan</h2>
          <p>Slot untuk mata kuliah <strong>${esc(course.name)}</strong> sudah siap di Super Web ini. Kirimkan materi, kisi-kisi, atau latihan UAS-nya nanti agar langsung terintegrasi di sini.</p>
          <button type="button" class="btn btn-primary" onclick="uasGoDashboard()">&larr; Kembali ke Dashboard</button>
        </div>
      `;
    }

    const repoLink = course.repoUrl
      ? ` &middot; <a href="${esc(course.repoUrl)}" target="_blank" rel="noopener" style="color:var(--primary); font-weight:700; text-decoration:none;">${esc(course.repoLabel || 'Referensi')} &nearr;</a>`
      : '';

    let bodyHtml = '';
    if (state.subtab === 'sim') {
      if (state.writtenExam) bodyHtml = renderWrittenExamRunner();
      else if (state.writtenReview) bodyHtml = renderWrittenExamResults();
      else if (state.exam) bodyHtml = renderExamRunner();
      else if (state.lastReview) bodyHtml = renderExamResults();
      else bodyHtml = renderCourseLobby(course, data);
    } else if (state.subtab === 'cs') {
      bodyHtml = renderCheatSheet(course, data);
    } else if (state.subtab === 'a4' && course.a4CheatsheetUrl) {
      bodyHtml = renderA4Cheatsheet(course);
    } else {
      bodyHtml = renderDrills(course, data);
    }

    return `
      <div class="page-head">
        <div>
          <span class="kicker">${esc(course.code)} &middot; ${esc(course.name)}</span>
          <h1>${esc(course.name)} — UAS</h1>
          <p>${esc(course.examInfo)}${repoLink}</p>
        </div>
        <div class="seg-tabs" role="tablist">
          <button type="button" class="seg-tab ${state.subtab === 'sim' ? 'active' : ''}" onclick="uasSwitchSubtab('sim')">Simulasi Soal</button>
          <button type="button" class="seg-tab ${state.subtab === 'cs' ? 'active' : ''}" onclick="uasSwitchSubtab('cs')">Cheat Sheet</button>
          ${course.a4CheatsheetUrl ? `<button type="button" class="seg-tab ${state.subtab === 'a4' ? 'active' : ''}" onclick="uasSwitchSubtab('a4')">Cheat Sheet A4</button>` : ''}
          <button type="button" class="seg-tab ${state.subtab === 'drill' ? 'active' : ''}" onclick="uasSwitchSubtab('drill')">Drill &amp; Latihan</button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function getTopicGroups(course, data) {
    const csMap = {};
    (data.cheatsheet || []).forEach(c => {
      csMap[String(c.bab)] = c.title;
    });
    const fallbackTitles = {
      '16': 'Bab 16 — Security (Ancaman, Kriptografi & Pertahanan)',
      '17': 'Bab 17 — Protection & Access Matrix',
      'LG': 'Suplemen Leon-Garcia — Multimedia & Kompresi'
    };

    const groupsMap = new Map();
    (data.packages || []).forEach(pkg => {
      (pkg.questions || []).forEach(q => {
        const bab = String(q.bab);
        if (!groupsMap.has(bab)) {
          let title = csMap[bab] || fallbackTitles[bab] || ('Materi Bab ' + bab);
          groupsMap.set(bab, { bab, title, questions: [] });
        }
        groupsMap.get(bab).questions.push(q);
      });
    });

    // Sort naturally: numeric prefix ascending, then suffix (e.g. 8, 9, 10, 12A, 12B, 14A, 14B, LG)
    const list = Array.from(groupsMap.values());
    list.sort((a, b) => {
      const ma = a.bab.match(/^(\d+)(.*)$/);
      const mb = b.bab.match(/^(\d+)(.*)$/);
      if (ma && mb) {
        const diff = Number(ma[1]) - Number(mb[1]);
        return diff !== 0 ? diff : ma[2].localeCompare(mb[2]);
      }
      if (ma) return -1;
      if (mb) return 1;
      return a.bab.localeCompare(b.bab);
    });
    return list;
  }

  function renderCourseLobby(course, data) {
    if (!data.packages || data.packages.length === 0) {
      return `
        <div class="card empty-state">
          <span class="kicker">${esc(course.code)} &middot; ${esc(course.name)}</span>
          <h2>Paket Soal Belum Dibuat</h2>
          <p>Materi <strong>${esc(course.name)}</strong> sudah tersedia di tab <strong>Cheat Sheet</strong>. Paket soal simulasi bisa ditambahkan kapan saja saat kamu siap latihan.</p>
          <button type="button" class="btn btn-primary" onclick="uasSwitchSubtab('cs')">Buka Materi &amp; Cheat Sheet</button>
        </div>
      `;
    }
    const stats = loadJSON(STATS_KEY);
    const pkgsHtml = (data.packages || []).map((pkg, i) => {
      const st = stats[pkg.id] || { attempts: [], best: null };
      const bestText = st.best !== null ? `${st.best}/100` : 'Belum dicoba';
      const icoCls = i % 2 === 0 ? 'p1' : 'p2';
      return `
        <div class="pkg-card">
          <div class="pkg-top">
            <div class="pkg-ico ${icoCls}">P${i + 1}</div>
            <div>
              <div class="pkg-title">${esc(pkg.title)}</div>
              <div class="pkg-sub">${esc(pkg.subtitle)}</div>
            </div>
          </div>
          <div class="pkg-bottom">
            <div class="stat-inline">
              <span>Tertinggi: <strong>${bestText}</strong></span>
              <span>Attempt: <strong>${st.attempts.length}</strong></span>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-primary btn-sm" onclick="uasStartExam('${pkg.id}', 'exam')">Mulai ${Math.round(pkg.durationSec / 60)}:00</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="uasStartExam('${pkg.id}', 'practice')">Latihan</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const topics = getTopicGroups(course, data);
    const topicsHtml = topics.map(t => {
      const topicPkgId = `topic-${course.id}-${t.bab}`;
      const st = stats[topicPkgId] || { attempts: [], best: null };
      const bestText = st.best !== null ? `Best ${st.best}/100` : 'Belum dicoba';
      const durMin = Math.max(5, Math.ceil(t.questions.length * 1.2));
      const pgCnt = t.questions.filter(q => q.type === 'pg').length;
      const bsCnt = t.questions.filter(q => q.type === 'bs').length;
      const isCnt = t.questions.length - pgCnt - bsCnt;
      const mixParts = [];
      if (pgCnt) mixParts.push(`${pgCnt} PG`);
      if (bsCnt) mixParts.push(`${bsCnt} B/S`);
      if (isCnt) mixParts.push(`${isCnt} Isian`);
      return `
        <div class="topic-card">
          <div class="topic-top">
            <span class="chip accent">Bab ${esc(t.bab)}</span>
            <span style="font-size:0.78rem; color:var(--muted); font-weight:600;">${t.questions.length} Soal (${mixParts.join(' · ')})</span>
          </div>
          <div class="topic-title">${esc(t.title)}</div>
          <div class="topic-foot">
            <span style="font-size:0.78rem; color:var(--text-2); font-weight:600;">${bestText}${st.attempts.length ? ` · ${st.attempts.length}x` : ''}</span>
            <div class="btn-row">
              <button type="button" class="btn btn-primary btn-sm" onclick="uasStartTopicExam('${esc(t.bab)}', 'exam')">Ujian ${durMin}:00</button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="uasStartTopicExam('${esc(t.bab)}', 'practice')">Latihan</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const allCourseQs = [];
    (data.packages || []).forEach(p => {
      (p.questions || []).forEach(q => allCourseQs.push(q));
    });
    const totalBank = allCourseQs.length;
    const defaultMixCount = totalBank >= 45 ? 45 : totalBank;
    const mixPkgId = `mixed-${course.id}-${defaultMixCount}`;
    const mixSt = stats[mixPkgId] || { attempts: [], best: null };
    const mixBestTxt = mixSt.best !== null ? `${mixSt.best}/100` : 'Belum dicoba';
    const mixDurMin = Math.max(15, Math.round(defaultMixCount * 0.67));
    const mixPresetBtns = [25, 45, 60]
      .filter(n => n < totalBank)
      .map(n => `<button type="button" class="btn btn-ghost btn-sm" onclick="uasStartMixedExam(${n}, 'exam')">${n} Soal</button>`)
      .join('');

    const mixedCardHtml = totalBank > 0 ? `
      <div class="pkg-card mixed-card" style="margin-bottom:18px;">
        <div class="pkg-top">
          <div class="pkg-ico mixed">MIX</div>
          <div>
            <div class="pkg-title">Simulasi Campuran Seluruh Bab (Random Setiap Test)</div>
            <div class="pkg-sub">Mengambil soal secara acak dari seluruh <strong>${totalBank} soal</strong> lintas semua bab di mata kuliah ini. Setiap mulai / attempt ulang selalu dapat kombinasi soal &amp; urutan baru.</div>
          </div>
        </div>
        <div class="pkg-bottom">
          <div class="stat-inline">
            <span>Tertinggi (${defaultMixCount} soal): <strong>${mixBestTxt}</strong></span>
            <span>Attempt: <strong>${mixSt.attempts.length}</strong></span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" onclick="uasStartMixedExam(${defaultMixCount}, 'exam')">Mulai ${defaultMixCount} Soal (${mixDurMin}:00)</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="uasStartMixedExam(${defaultMixCount}, 'practice')">Latihan ${defaultMixCount} Soal</button>
            ${mixPresetBtns}
            ${totalBank > defaultMixCount ? `<button type="button" class="btn btn-ghost btn-sm" onclick="uasStartMixedExam(${totalBank}, 'exam')">Semua (${totalBank})</button>` : ''}
          </div>
        </div>
      </div>
    ` : '';

    const writtenSims = (data.simulations || []).filter(s => s && Array.isArray(s.tasks) && s.tasks.length > 0 && course.id !== 'so-praktikum');
    const writtenSectionHtml = writtenSims.length > 0 ? `
      <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <h2 class="section-heading" style="margin:0;">Paket Simulasi Ujian Tertulis (Esai &amp; Hitungan &middot; ${writtenSims.length} Paket)</h2>
        <span style="font-size:0.82rem; color:var(--muted);">Format ujian asli dengan timer 120 menit &amp; penilaian mandiri (self-grading)</span>
      </div>
      <div class="pkg-grid" style="margin-bottom:22px;">
        ${writtenSims.map((sim, idx) => {
          const wId = sim.id || `written-${course.id}-${idx + 1}`;
          const st = stats[wId] || { attempts: [], best: null };
          const bestTxt = st.best !== null ? `${st.best}/100` : 'Belum dicoba';
          const durMin = Math.round((sim.durationSec || 7200) / 60);
          return `
            <div class="pkg-card mixed-card">
              <div class="pkg-top">
                <div class="pkg-ico mixed">U${idx + 1}</div>
                <div>
                  <div class="pkg-title">${esc(sim.title)}</div>
                  <div class="pkg-sub">${esc(sim.subtitle || `${sim.tasks.length} soal besar esai & hitungan · ${durMin} menit · 100 poin`)}</div>
                </div>
              </div>
              <div class="pkg-bottom">
                <div class="stat-inline">
                  <span>Tertinggi: <strong>${bestTxt}</strong></span>
                  <span>Attempt: <strong>${st.attempts.length}</strong></span>
                </div>
                <div class="btn-row">
                  <button type="button" class="btn btn-primary btn-sm" onclick="uasStartWrittenExam(${idx}, 'exam')">Mulai ${durMin}:00</button>
                  <button type="button" class="btn btn-ghost btn-sm" onclick="uasStartWrittenExam(${idx}, 'practice')">Latihan</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : '';

    return `
      ${writtenSectionHtml}
      <h2 class="section-heading">Paket Campuran Acak (Seluruh Bab)</h2>
      ${mixedCardHtml}

      <h2 class="section-heading">Paket Simulasi Lengkap (Semua Materi)</h2>
      <div class="pkg-grid">${pkgsHtml}</div>

      ${topics.length > 0 ? `
        <div style="display:flex; justify-content:space-between; align-items:baseline; flex-wrap:wrap; gap:8px; margin:24px 0 12px;">
          <h2 class="section-heading" style="margin:0;">Ujian Per Materi / Per Bab (${topics.length} Materi)</h2>
          <span style="font-size:0.82rem; color:var(--muted);">Fokus latihan 1 bab saja — urutan soal otomatis diacak</span>
        </div>
        <div class="topic-grid">${topicsHtml}</div>
      ` : ''}

      <div class="card" style="margin-top:20px;">
        <h3 style="font-size:1rem; margin-bottom:8px;">Strategi Pengerjaan Cepat</h3>
        <ul style="padding-left:18px; color:var(--text-2); line-height:1.7; font-size:0.9rem;">
          <li><strong>Fokus Per Materi:</strong> pakai menu <strong>Ujian Per Materi</strong> di atas untuk ngebut latihan bab yang masih lemah sebelum masuk paket campuran penuh.</li>
          <li><strong>Pembahasan Langsung:</strong> setiap jawaban langsung menampilkan kunci, penjelasan lengkap, dan alasan kenapa opsi lain salah.</li>
          <li><strong>Urutan Acak:</strong> setiap mulai ujian atau attempt ulang, urutan soal otomatis diacak.</li>
        </ul>
      </div>
    `;
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function startSessionWithPkg(course, pkg, mode) {
    const shuffledPkg = {
      ...pkg,
      questions: shuffleArray(pkg.questions || [])
    };

    clearExamTimer();
    state.lastReview = null;
    state.exam = {
      courseId: course.id,
      pkg: shuffledPkg,
      mode,
      idx: 0,
      answers: {},
      flagged: {},
      checked: {},
      timeLeft: shuffledPkg.durationSec,
      timerId: null,
      startedAt: Date.now()
    };

    if (mode === 'exam') {
      state.exam.timerId = setInterval(() => {
        if (!state.exam) return;
        state.exam.timeLeft--;
        const valEl = document.getElementById('uas-timer-val');
        const boxEl = document.getElementById('uas-timer-box');
        if (valEl) valEl.textContent = fmtTime(Math.max(0, state.exam.timeLeft));
        if (boxEl) boxEl.classList.toggle('warn', state.exam.timeLeft <= 300);
        if (state.exam.timeLeft <= 0) {
          clearExamTimer();
          window.uasFinishExam(true);
        }
      }, 1000);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- WRITTEN EXAM RUNNER (TIMED ESSAY & CALCULATION SIMULATOR) ---
  window.uasStartWrittenExam = function (simIdx, mode) {
    const course = (window.UAS_COURSES || []).find(c => c.id === state.courseId);
    if (!course) return;
    const data = window.UAS_DATA_STORE[course.dataKey];
    const writtenSims = (data.simulations || []).filter(s => s && Array.isArray(s.tasks) && s.tasks.length > 0 && course.id !== 'so-praktikum');
    const sim = writtenSims[simIdx];
    if (!sim) return;

    clearExamTimer();
    state.exam = null;
    state.lastReview = null;
    state.writtenReview = null;
    state.writtenExam = {
      courseId: course.id,
      sim,
      simIdx,
      mode,
      idx: 0,
      answers: {},
      scores: {},
      revealed: {},
      timeLeft: sim.durationSec || 7200,
      timerId: null,
      startedAt: Date.now()
    };

    if (mode === 'exam') {
      state.writtenExam.timerId = setInterval(() => {
        if (!state.writtenExam) return;
        state.writtenExam.timeLeft--;
        const valEl = document.getElementById('uas-written-timer-val');
        const boxEl = document.getElementById('uas-written-timer-box');
        if (valEl) valEl.textContent = fmtTime(Math.max(0, state.writtenExam.timeLeft));
        if (boxEl) boxEl.classList.toggle('warn', state.writtenExam.timeLeft <= 600);
        if (state.writtenExam.timeLeft <= 0) {
          clearExamTimer();
          window.uasFinishWrittenExam(true);
        }
      }, 1000);
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.uasWrittenInput = function (taskNo, val) {
    if (!state.writtenExam) return;
    state.writtenExam.answers[taskNo] = val;
  };
  window.uasWrittenToggleKey = function (taskNo) {
    if (!state.writtenExam) return;
    state.writtenExam.revealed[taskNo] = !state.writtenExam.revealed[taskNo];
    render();
  };
  window.uasWrittenSetScore = function (taskNo, pts) {
    if (!state.writtenExam) return;
    state.writtenExam.scores[taskNo] = Number(pts);
    render();
  };
  window.uasWrittenJump = function (newIdx) {
    if (!state.writtenExam) return;
    if (newIdx >= 0 && newIdx < state.writtenExam.sim.tasks.length) {
      state.writtenExam.idx = newIdx;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  window.uasExitWrittenExam = function () {
    clearExamTimer();
    state.writtenExam = null;
    state.writtenReview = null;
    render();
  };
  window.uasFinishWrittenExam = function (autoTimeout) {
    if (!state.writtenExam) return;
    clearExamTimer();
    const { courseId, sim, simIdx, mode, answers, scores, startedAt } = state.writtenExam;
    let earned = 0;
    let maxPts = 0;
    const details = sim.tasks.map((t, i) => {
      const pts = Number(t.points || Math.round(100 / sim.tasks.length));
      const sc = scores[t.no] !== undefined ? Number(scores[t.no]) : 0;
      earned += sc;
      maxPts += pts;
      return { task: t, maxPts: pts, score: sc, userAns: answers[t.no] || '' };
    });
    const finalScore = maxPts > 0 ? Math.round((earned / maxPts) * 100) : 0;
    const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
    const wId = sim.id || `written-${courseId}-${simIdx + 1}`;
    const stats = loadJSON(STATS_KEY);
    if (!stats[wId]) stats[wId] = { attempts: [], best: null };
    stats[wId].attempts.push({ score: finalScore, mode, elapsedSec, date: new Date().toLocaleString('id-ID') });
    if (stats[wId].best === null || finalScore > stats[wId].best) stats[wId].best = finalScore;
    saveJSON(STATS_KEY, stats);

    state.writtenReview = {
      courseId, sim, simIdx, mode, score: finalScore, earned, maxPts, elapsedSec, autoTimeout, details, best: stats[wId].best
    };
    state.writtenExam = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function renderWrittenExamRunner() {
    const { sim, mode, idx, answers, scores, revealed, timeLeft } = state.writtenExam;
    const task = sim.tasks[idx];
    const total = sim.tasks.length;
    const maxPts = Number(task.points || Math.round(100 / total));
    const curScore = scores[task.no];
    const isRev = Boolean(revealed[task.no]);
    const pct = Math.round(((idx + 1) / total) * 100);
    const gradedTotal = sim.tasks.reduce((acc, t) => acc + (scores[t.no] !== undefined ? Number(scores[t.no]) : 0), 0);
    const scoreSteps = [0, Math.round(maxPts * 0.25), Math.round(maxPts * 0.5), Math.round(maxPts * 0.75), maxPts];

    const navBtns = sim.tasks.map((t, i) => {
      let cls = 'nav-num';
      if (i === idx) cls += ' current';
      else if (scores[t.no] !== undefined) cls += (scores[t.no] >= (Number(t.points || 20) * 0.7) ? ' rev-ok' : ' rev-bad');
      else if (answers[t.no] && answers[t.no].trim()) cls += ' answered';
      return `<button type="button" class="${cls}" onclick="uasWrittenJump(${i})">${t.no}</button>`;
    }).join('');

    return `
      <div class="exam-layout">
        <div class="q-card">
          <div class="q-top">
            <div class="q-meta">
              <span class="chip accent">Soal ${idx + 1} / ${total}</span>
              <span class="chip">Esai &amp; Hitungan</span>
              <span class="chip">${maxPts} Poin</span>
            </div>
            <span style="font-size:0.82rem; font-weight:700; color:var(--muted);">${esc(sim.title)}</span>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
          ${task.title ? `<div style="font-size:0.9rem; font-weight:800; color:var(--primary); margin-bottom:6px;">${esc(task.title)}</div>` : ''}
          <div class="q-text" style="white-space:pre-line; line-height:1.6;">${fmtCode(task.prompt)}</div>
          <textarea rows="8" class="text-area" style="margin-top:12px;"
            placeholder="Tulis langkah kerja, pembuktian, atau jawaban esaimu di sini (atau kerjakan di kertas lalu cek kunci di bawah)..."
            oninput="uasWrittenInput(${task.no}, this.value)">${esc(answers[task.no] || '')}</textarea>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-top:14px;">
            <button type="button" class="btn btn-ghost btn-sm" onclick="uasWrittenToggleKey(${task.no})">
              ${isRev ? 'Sembunyikan Kunci' : 'Buka Kunci &amp; Nilai Mandiri'}
            </button>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span style="font-size:0.8rem; font-weight:700; color:var(--muted);">Skor Soal Ini:</span>
              ${scoreSteps.map(v => `
                <button type="button" class="btn btn-sm ${curScore === v ? 'btn-primary' : 'btn-ghost'}" onclick="uasWrittenSetScore(${task.no}, ${v})">${v}</button>
              `).join('')}
            </div>
          </div>

          ${isRev ? `
            <div class="explain-box ok" style="margin-top:14px;">
              <div style="font-weight:800; margin-bottom:8px;">Kunci Jawaban, Langkah Kerja &amp; Rubrik (Maks ${maxPts} Poin)</div>
              <pre class="code-block" style="margin:0; white-space:pre-wrap; line-height:1.55;">${esc(task.answer)}</pre>
            </div>
          ` : ''}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:22px; flex-wrap:wrap; gap:10px;">
            <button type="button" class="btn btn-ghost btn-sm" ${idx === 0 ? 'disabled' : ''} onclick="uasWrittenJump(${idx - 1})">&larr; Soal Sebelumnya</button>
            <div class="btn-row">
              ${idx < total - 1
                ? `<button type="button" class="btn btn-primary btn-sm" onclick="uasWrittenJump(${idx + 1})">Soal Berikutnya &rarr;</button>`
                : `<button type="button" class="btn btn-primary btn-sm" onclick="uasFinishWrittenExam(false)">Selesai &amp; Simpan Nilai</button>`
              }
            </div>
          </div>
        </div>

        <div class="side-card">
          ${mode === 'exam' ? `
            <div id="uas-written-timer-box" class="timer-box ${timeLeft <= 600 ? 'warn' : ''}">
              <span class="timer-label">SISA WAKTU</span>
              <span id="uas-written-timer-val" class="timer-val">${fmtTime(timeLeft)}</span>
            </div>
          ` : `
            <div class="timer-box">
              <span class="timer-label">MODE LATIHAN</span>
              <span class="timer-val" style="font-size:0.9rem;">Tanpa Timer</span>
            </div>
          `}
          <div style="font-size:0.82rem; font-weight:700; color:var(--text-2);">Skor Sementara: ${gradedTotal} / 100</div>
          <div class="nav-grid">${navBtns}</div>
          <div style="display:grid; gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="uasFinishWrittenExam(false)">Selesai &amp; Simpan Nilai</button>
            <button type="button" class="btn btn-ghost btn-sm" style="width:100%;" onclick="uasExitWrittenExam()">Keluar ke Daftar Paket</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderWrittenExamResults() {
    const r = state.writtenReview;
    return `
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
          <div>
            <h2 style="font-size:1.3rem;">${r.autoTimeout ? 'Waktu Habis — ' : ''}Hasil ${esc(r.sim.title)}</h2>
            <div style="font-size:0.86rem; color:var(--muted); margin-top:4px;">Durasi ${fmtTime(r.elapsedSec)} &middot; Skor Mandiri ${r.earned}/${r.maxPts} &middot; Rekor Tertinggi: <strong>${r.best}/100</strong></div>
          </div>
          <div style="font-size:2.2rem; font-weight:800; color:var(--primary); font-family:var(--font-mono);">${r.score}<span style="font-size:1rem; color:var(--muted);">/100</span></div>
        </div>
        <div class="btn-row" style="margin-top:16px;">
          <button type="button" class="btn btn-primary btn-sm" onclick="uasStartWrittenExam(${r.simIdx}, '${r.mode}')">Kerjakan Ulang</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="uasExitWrittenExam()">Kembali ke Daftar Paket</button>
        </div>
      </div>
      ${r.details.map(d => `
        <div class="review-item ${d.score >= d.maxPts * 0.7 ? 'ok' : 'bad'}">
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px; font-size:0.88rem;">
            <strong>Soal ${d.task.no}${d.task.title ? ' — ' + esc(d.task.title) : ''}</strong>
            <span style="font-weight:700;">Skor Mandiri: ${d.score}/${d.maxPts}</span>
          </div>
          <div class="q-text" style="font-size:0.93rem; white-space:pre-line; margin-bottom:8px;">${fmtCode(d.task.prompt)}</div>
          ${d.userAns ? `<div style="font-size:0.85rem; margin-bottom:8px;"><strong>Jawabanmu:</strong><pre class="code-block" style="margin-top:4px; white-space:pre-wrap;">${esc(d.userAns)}</pre></div>` : ''}
          <div style="font-size:0.85rem;"><strong>Kunci &amp; Pembahasan:</strong><pre class="code-block" style="margin-top:4px; white-space:pre-wrap;">${esc(d.task.answer)}</pre></div>
        </div>
      `).join('')}
    `;
  }

  // --- EXAM ACTIONS ---
  window.uasStartExam = function (pkgId, mode) {
    const course = (window.UAS_COURSES || []).find(c => c.id === state.courseId);
    if (!course) return;
    const data = window.UAS_DATA_STORE[course.dataKey];
    const pkg = (data.packages || []).find(p => p.id === pkgId);
    if (!pkg) return;
    startSessionWithPkg(course, pkg, mode);
  };

  window.uasStartMixedExam = function (count, mode) {
    const course = (window.UAS_COURSES || []).find(c => c.id === state.courseId);
    if (!course) return;
    const data = window.UAS_DATA_STORE[course.dataKey];
    const pool = [];
    (data.packages || []).forEach(p => {
      (p.questions || []).forEach(q => pool.push(q));
    });
    if (pool.length === 0) return;

    const take = Math.min(Number(count) || 45, pool.length);
    const sampled = shuffleArray(pool).slice(0, take).map((q, idx) => ({ ...q, id: idx + 1 }));
    const durSec = Math.max(15, Math.round(take * 0.67)) * 60;
    const virtualPkg = {
      id: `mixed-${course.id}-${take}`,
      title: `Simulasi Campuran Acak (${take} dari ${pool.length} Soal)`,
      subtitle: `Campuran seluruh bab — diacak ulang setiap kali test`,
      durationSec: durSec,
      mixedCount: take,
      questions: sampled
    };
    startSessionWithPkg(course, virtualPkg, mode);
  };

  window.uasStartTopicExam = function (bab, mode) {
    const course = (window.UAS_COURSES || []).find(c => c.id === state.courseId);
    if (!course) return;
    const data = window.UAS_DATA_STORE[course.dataKey];
    const topics = getTopicGroups(course, data);
    const topic = topics.find(t => t.bab === String(bab));
    if (!topic || topic.questions.length === 0) return;

    const durSec = Math.max(5, Math.ceil(topic.questions.length * 1.2)) * 60;
    const uniqueQuestions = topic.questions.map((q, idx) => ({ ...q, id: idx + 1 }));
    const virtualPkg = {
      id: `topic-${course.id}-${topic.bab}`,
      title: `Ujian Per Materi — ${topic.title}`,
      subtitle: `${uniqueQuestions.length} soal khusus Bab ${topic.bab}`,
      durationSec: durSec,
      topicBab: topic.bab,
      questions: uniqueQuestions
    };
    startSessionWithPkg(course, virtualPkg, mode);
  };

  function renderOptionBreakdown(q, userAns) {
    if (q.type === 'pg' && Array.isArray(q.optionExplain) && q.optionExplain.length > 0) {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      const rows = q.options.map((opt, i) => {
        const isRight = i === q.answer;
        const isPicked = userAns !== undefined && userAns !== null && Number(userAns) === i;
        const badgeCls = isRight ? 'opt-exp-badge ok' : (isPicked ? 'opt-exp-badge picked-bad' : 'opt-exp-badge bad');
        const badgeTxt = isRight ? 'Benar' : (isPicked ? 'Pilihanmu · Salah' : 'Salah');
        const reason = q.optionExplain[i] || '';
        return `
          <div class="opt-exp-row ${isRight ? 'is-right' : (isPicked ? 'is-picked-bad' : '')}">
            <div class="opt-exp-head">
              <span class="opt-exp-letter">${letters[i]}</span>
              <span class="${badgeCls}">${badgeTxt}</span>
              <span class="opt-exp-text">${fmtCode(opt)}</span>
            </div>
            ${reason ? `<div class="opt-exp-reason">${fmtCode(reason)}</div>` : ''}
          </div>
        `;
      }).join('');
      return `
        <div class="opt-exp-wrap">
          <div class="opt-exp-title">Kenapa yang Benar &amp; Kenapa Opsi Lain Salah</div>
          ${rows}
        </div>
      `;
    }
    if (q.type === 'bs' && q.optionExplain && (q.optionExplain.true || q.optionExplain.false)) {
      const opts = [
        { val: true, lbl: 'Benar', reason: q.optionExplain.true },
        { val: false, lbl: 'Salah', reason: q.optionExplain.false }
      ];
      const rows = opts.map(o => {
        const isRight = o.val === q.answer;
        const isPicked = userAns === o.val;
        const badgeCls = isRight ? 'opt-exp-badge ok' : (isPicked ? 'opt-exp-badge picked-bad' : 'opt-exp-badge bad');
        const badgeTxt = isRight ? 'Tepat' : (isPicked ? 'Pilihanmu · Keliru' : 'Keliru');
        return `
          <div class="opt-exp-row ${isRight ? 'is-right' : (isPicked ? 'is-picked-bad' : '')}">
            <div class="opt-exp-head">
              <span class="opt-exp-letter">${o.val ? 'B' : 'S'}</span>
              <span class="${badgeCls}">${badgeTxt}</span>
              <span class="opt-exp-text">${o.lbl}</span>
            </div>
            ${o.reason ? `<div class="opt-exp-reason">${fmtCode(o.reason)}</div>` : ''}
          </div>
        `;
      }).join('');
      return `
        <div class="opt-exp-wrap">
          <div class="opt-exp-title">Kenapa Benar / Salah</div>
          ${rows}
        </div>
      `;
    }
    if ((q.type === 'isian' || q.type === 'output') && Array.isArray(q.wrongTraps) && q.wrongTraps.length > 0) {
      const items = q.wrongTraps.map(t => `<li>${fmtCode(t)}</li>`).join('');
      return `
        <div class="opt-exp-wrap">
          <div class="opt-exp-title">Kesalahan Umum &amp; Kenapa Jawaban Lain Salah</div>
          <ul class="opt-exp-traps">${items}</ul>
        </div>
      `;
    }
    return '';
  }

  function renderExplainBlock(q, grade, curAns) {
    const keyDisplay = formatKeyDisplay(q);
    const statusText = grade.isCorrect ? 'Benar Sempurna' : (grade.partial ? 'Benar Sebagian (Nilai Parsial)' : 'Kurang Tepat');
    return `
      <div class="explain-box ${grade.isCorrect ? 'ok' : 'bad'}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong>${statusText}</strong>
          <span style="font-size:0.82rem; font-weight:700;">Poin ${grade.earned}/${q.points}</span>
        </div>
        <div style="margin-top:6px;"><strong>Kunci:</strong> <code>${esc(keyDisplay).replace(/\n/g, ' / ')}</code></div>
        <div style="margin-top:6px; line-height:1.55;"><strong>Penjelasan:</strong> ${fmtCode(q.explain)}</div>
        ${renderOptionBreakdown(q, curAns)}
      </div>
    `;
  }

  function renderExamRunner() {
    const { pkg, mode, idx, answers, flagged, checked, timeLeft } = state.exam;
    const q = pkg.questions[idx];
    const total = pkg.questions.length;
    const answeredCount = pkg.questions.filter(item => isQuestionAnswered(item, answers[item.id])).length;
    const pct = Math.round(((idx + 1) / total) * 100);
    const isChecked = Boolean(checked[q.id]);
    const curAns = answers[q.id];
    const grade = isChecked ? gradeQuestion(q, curAns) : null;

    let inputHtml = '';
    if (q.type === 'pg') {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      inputHtml = '<div class="opt-list">' + q.options.map((opt, i) => {
        let cls = 'opt-btn';
        if (isChecked) {
          if (i === q.answer) cls += ' correct';
          else if (Number(curAns) === i) cls += ' wrong';
        } else if (curAns !== undefined && Number(curAns) === i) {
          cls += ' selected';
        }
        return `<button type="button" class="${cls}" onclick="uasSelectOption(${q.id}, ${i})">
          <span class="opt-letter">${letters[i]}</span>
          <span>${fmtCode(opt)}</span>
        </button>`;
      }).join('') + '</div>';
    } else if (q.type === 'multi') {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      const picked = new Set(Array.isArray(curAns) ? curAns.map(Number) : []);
      const truth = new Set(q.answers.map(Number));
      inputHtml = `<div class="q-hint-banner">Pilih SEMUA pernyataan yang benar (bisa lebih dari 1). Opsi salah mengurangi nilai! Lalu klik <strong>Cek Jawaban</strong>.</div>`
        + '<div class="opt-list">' + q.options.map((opt, i) => {
          let cls = 'opt-btn';
          const isSel = picked.has(i);
          if (isChecked) {
            if (truth.has(i)) cls += ' correct';
            else if (isSel) cls += ' wrong';
          } else if (isSel) {
            cls += ' selected';
          }
          return `<button type="button" class="${cls}" onclick="uasToggleMulti(${q.id}, ${i})">
            <span class="opt-letter">${isSel ? '✓' : letters[i]}</span>
            <span>${fmtCode(opt)}</span>
          </button>`;
        }).join('') + '</div>';
    } else if (q.type === 'match') {
      const curMap = (curAns && typeof curAns === 'object') ? curAns : {};
      inputHtml = `<div class="q-hint-banner">Pasangkan setiap komponen di kiri dengan fungsi/pasangan yang tepat di kanan.</div>`
        + '<div class="match-grid">' + q.pairs.map((p, i) => {
          const val = curMap[i] || '';
          let cls = 'match-row';
          if (isChecked) cls += (val === p.right ? ' correct' : ' wrong');
          const opts = ['<option value="">-- Pilih pasangan --</option>'].concat(
            q.choices.map(c => `<option value="${esc(c)}" ${val === c ? 'selected' : ''}>${esc(c)}</option>`)
          ).join('');
          return `<div class="${cls}">
            <div class="match-left">${fmtCode(p.left)}</div>
            <select class="match-select" onchange="uasSelectMatch(${q.id}, ${i}, this.value)">${opts}</select>
          </div>`;
        }).join('') + '</div>';
    } else if (q.type === 'order') {
      const orderArr = Array.isArray(curAns) ? curAns : q.initialOrder.slice();
      inputHtml = `<div class="q-hint-banner">Urutkan langkah dari <strong>1 (paling awal)</strong> sampai <strong>${orderArr.length} (paling akhir)</strong> pakai tombol ▲ / ▼. Nilai parsial per pasangan berdampingan yang benar.</div>`
        + '<div class="order-list">' + orderArr.map((stepIdx, pos) => {
          let cls = 'order-item';
          if (isChecked) cls += (q.correctOrder[pos] === stepIdx ? ' correct' : ' wrong');
          return `<div class="${cls}">
            <span class="order-pos">${pos + 1}</span>
            <span class="order-text">${fmtCode(q.steps[stepIdx])}</span>
            <div class="order-btns">
              <button type="button" class="order-btn" ${pos === 0 ? 'disabled' : ''} onclick="uasMoveOrder(${q.id}, ${pos}, -1)" title="Naik">▲</button>
              <button type="button" class="order-btn" ${pos === orderArr.length - 1 ? 'disabled' : ''} onclick="uasMoveOrder(${q.id}, ${pos}, 1)" title="Turun">▼</button>
            </div>
          </div>`;
        }).join('') + '</div>';
    } else if (q.type === 'multi_isian') {
      const curMap = (curAns && typeof curAns === 'object') ? curAns : {};
      inputHtml = `<div class="q-hint-banner">Soal hitungan panjang (${esc(q.estMin || '8–10 mnt')}). Isi <strong>bilangan bulat tanpa satuan</strong> di setiap kotak.</div>`
        + '<div class="multi-isian-grid">' + q.fields.map(f => {
          const val = curMap[f.key] || '';
          let cls = 'mi-row';
          if (isChecked) {
            const ok = f.accepted.some(acc => normalizeAns(acc).toLowerCase() === normalizeAns(val).toLowerCase());
            cls += ok ? ' correct' : ' wrong';
          }
          return `<div class="${cls}">
            <label class="mi-label">${fmtCode(f.label)}</label>
            <input type="text" inputmode="numeric" class="mi-input" value="${esc(val)}"
              placeholder="Angka bulat..."
              oninput="uasInputMultiIsian(${q.id}, '${esc(f.key)}', this.value)"
              onkeydown="if(event.key==='Enter') uasCheckCurrent()" />
          </div>`;
        }).join('') + '</div>';
    } else if (q.type === 'bs') {
      const opts = [{ val: true, lbl: 'Benar' }, { val: false, lbl: 'Salah' }];
      inputHtml = '<div class="opt-list">' + opts.map((o, i) => {
        let cls = 'opt-btn';
        if (isChecked) {
          if (o.val === q.answer) cls += ' correct';
          else if (curAns === o.val) cls += ' wrong';
        } else if (curAns === o.val) {
          cls += ' selected';
        }
        return `<button type="button" class="${cls}" onclick="uasSelectBS(${q.id}, ${o.val})">
          <span class="opt-letter">${i === 0 ? 'B' : 'S'}</span>
          <span>${o.lbl}</span>
        </button>`;
      }).join('') + '</div>';
    } else if (q.type === 'isian') {
      inputHtml = `<input type="text" class="text-input" value="${esc(curAns || '')}"
        placeholder="Ketik jawaban di sini lalu klik Cek Jawaban / tekan Enter..."
        oninput="uasInputText(${q.id}, this.value)"
        onkeydown="if(event.key==='Enter') uasCheckCurrent()" />`;
    } else {
      inputHtml = `<textarea rows="3" class="text-area"
        placeholder="Ketik keluaran / jawaban singkat di sini..."
        oninput="uasInputText(${q.id}, this.value)">${esc(curAns || '')}</textarea>`;
    }

    let explainHtml = '';
    if (isChecked) {
      explainHtml = renderExplainBlock(q, grade, curAns);
    }

    const navBtns = pkg.questions.map((item, i) => {
      let cls = 'nav-num';
      if (i === idx) cls += ' current';
      else if (flagged[item.id]) cls += ' flagged';
      else if (checked[item.id]) {
        const g = gradeQuestion(item, answers[item.id]);
        cls += g.isCorrect ? ' rev-ok' : ' rev-bad';
      } else if (isQuestionAnswered(item, answers[item.id])) {
        cls += ' answered';
      }
      return `<button type="button" class="${cls}" onclick="uasJumpTo(${i})">${i + 1}</button>`;
    }).join('');

    const timeCls = q.estMin ? (q.estMin.includes('8') || q.estMin.includes('10') ? 'time-long' : (q.estMin.includes('2') || q.estMin.includes('3') ? 'time-med' : 'time-fast')) : '';

    return `
      <div class="exam-layout">
        <div class="q-card">
          <div class="q-top">
            <div class="q-meta">
              <span class="chip accent">Soal ${idx + 1} / ${total}</span>
              <span class="chip">${typeLabel(q.type)}</span>
              ${q.estMin ? `<span class="chip ${timeCls}">⏱ ${esc(q.estMin)}</span>` : ''}
              <span class="chip">Bab ${esc(q.bab)}</span>
              <span class="chip">${q.points} Poin</span>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" onclick="uasToggleFlag(${q.id})">
              ${flagged[q.id] ? 'Hapus Ragu' : 'Tandai Ragu'}
            </button>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
          <div class="q-text">${fmtCode(q.q)}</div>
          ${q.code ? `<pre class="code-block">${esc(q.code)}</pre>` : ''}
          ${inputHtml}
          ${explainHtml}
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:22px; flex-wrap:wrap; gap:10px;">
            <button type="button" class="btn btn-ghost btn-sm" ${idx === 0 ? 'disabled' : ''} onclick="uasJumpTo(${idx - 1})">&larr; Sebelumnya</button>
            <div class="btn-row">
              ${(q.type !== 'pg' && q.type !== 'bs' || !isChecked) ? `<button type="button" class="btn btn-ghost btn-sm" onclick="uasCheckCurrent()">Cek Jawaban</button>` : ''}
              ${idx < total - 1
                ? `<button type="button" class="btn btn-primary btn-sm" onclick="uasJumpTo(${idx + 1})">Berikutnya &rarr;</button>`
                : `<button type="button" class="btn btn-primary btn-sm" onclick="uasFinishExam(false)">Kumpulkan</button>`
              }
            </div>
          </div>
        </div>

        <div class="side-card">
          ${mode === 'exam' ? `
            <div id="uas-timer-box" class="timer-box ${timeLeft <= 300 ? 'warn' : ''}">
              <span class="timer-label">SISA WAKTU</span>
              <span id="uas-timer-val" class="timer-val">${fmtTime(timeLeft)}</span>
            </div>
          ` : `
            <div class="timer-box">
              <span class="timer-label">MODE LATIHAN</span>
              <span class="timer-val" style="font-size:0.9rem;">Cek Instan</span>
            </div>
          `}
          <div style="font-size:0.82rem; font-weight:700; color:var(--text-2);">Navigasi Soal (${answeredCount}/${total} Terjawab)</div>
          <div class="nav-grid">${navBtns}</div>
          <div style="display:grid; gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="uasFinishExam(false)">Selesai &amp; Nilai</button>
            <button type="button" class="btn btn-ghost btn-sm" style="width:100%;" onclick="uasExitExam()">Keluar ke Daftar Paket</button>
          </div>
        </div>
      </div>
    `;
  }

  window.uasSelectOption = function (qId, optIdx) {
    if (!state.exam) return;
    state.exam.answers[qId] = optIdx;
    state.exam.checked[qId] = true;
    render();
  };
  window.uasSelectBS = function (qId, val) {
    if (!state.exam) return;
    state.exam.answers[qId] = val;
    state.exam.checked[qId] = true;
    render();
  };
  window.uasInputText = function (qId, val) {
    if (!state.exam) return;
    state.exam.answers[qId] = val;
  };
  window.uasToggleMulti = function (qId, optIdx) {
    if (!state.exam) return;
    const cur = Array.isArray(state.exam.answers[qId]) ? state.exam.answers[qId].slice() : [];
    const pos = cur.indexOf(optIdx);
    if (pos >= 0) cur.splice(pos, 1); else cur.push(optIdx);
    state.exam.answers[qId] = cur;
    delete state.exam.checked[qId];
    render();
  };
  window.uasSelectMatch = function (qId, pairIdx, val) {
    if (!state.exam) return;
    const cur = (state.exam.answers[qId] && typeof state.exam.answers[qId] === 'object') ? Object.assign({}, state.exam.answers[qId]) : {};
    cur[pairIdx] = val;
    state.exam.answers[qId] = cur;
    delete state.exam.checked[qId];
    render();
  };
  window.uasMoveOrder = function (qId, pos, delta) {
    if (!state.exam) return;
    const q = state.exam.pkg.questions.find(item => item.id === qId);
    if (!q) return;
    const arr = Array.isArray(state.exam.answers[qId]) ? state.exam.answers[qId].slice() : q.initialOrder.slice();
    const target = pos + delta;
    if (target < 0 || target >= arr.length) return;
    const tmp = arr[pos]; arr[pos] = arr[target]; arr[target] = tmp;
    state.exam.answers[qId] = arr;
    delete state.exam.checked[qId];
    render();
  };
  window.uasInputMultiIsian = function (qId, fieldKey, val) {
    if (!state.exam) return;
    const cur = (state.exam.answers[qId] && typeof state.exam.answers[qId] === 'object') ? Object.assign({}, state.exam.answers[qId]) : {};
    cur[fieldKey] = val;
    state.exam.answers[qId] = cur;
  };
  window.uasCheckCurrent = function () {
    if (!state.exam) return;
    const q = state.exam.pkg.questions[state.exam.idx];
    state.exam.checked[q.id] = true;
    render();
  };
  window.uasToggleFlag = function (qId) {
    if (!state.exam) return;
    state.exam.flagged[qId] = !state.exam.flagged[qId];
    render();
  };
  window.uasJumpTo = function (newIdx) {
    if (!state.exam) return;
    if (newIdx >= 0 && newIdx < state.exam.pkg.questions.length) {
      state.exam.idx = newIdx;
      render();
    }
  };
  window.uasExitExam = function () {
    clearExamTimer();
    state.exam = null;
    state.lastReview = null;
    render();
  };

  window.uasFinishExam = function (autoTimeout) {
    if (!state.exam) return;
    clearExamTimer();
    const { pkg, answers, startedAt, mode, courseId } = state.exam;
    let earnedPoints = 0;
    let maxPoints = 0;
    let correctCount = 0;
    const details = pkg.questions.map((q, idx) => {
      const g = gradeQuestion(q, answers[q.id]);
      earnedPoints += g.earned;
      maxPoints += Number(q.points || 0);
      if (g.isCorrect) correctCount++;
      return { q, orderNo: idx + 1, userAns: answers[q.id], ...g };
    });
    const totalScore = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

    const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
    const stats = loadJSON(STATS_KEY);
    if (!stats[pkg.id]) stats[pkg.id] = { attempts: [], best: null };
    stats[pkg.id].attempts.push({ score: totalScore, correct: correctCount, mode, elapsedSec, date: new Date().toLocaleString('id-ID') });
    if (stats[pkg.id].best === null || totalScore > stats[pkg.id].best) stats[pkg.id].best = totalScore;
    saveJSON(STATS_KEY, stats);

    state.lastReview = {
      courseId,
      pkg,
      score: totalScore,
      correct: correctCount,
      total: pkg.questions.length,
      elapsedSec,
      autoTimeout,
      details,
      best: stats[pkg.id].best,
      filter: 'all'
    };
    state.exam = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.uasSetReviewFilter = function (f) {
    if (!state.lastReview) return;
    state.lastReview.filter = f;
    render();
  };

  function renderExamResults() {
    const r = state.lastReview;
    const filtered = r.details.filter(d => r.filter === 'all' ? true : (r.filter === 'ok' ? d.isCorrect : !d.isCorrect));
    const itemsHtml = filtered.map(d => {
      const q = d.q;
      const userStr = formatUserDisplay(q, d.userAns, d.empty);
      const keyStr = formatKeyDisplay(q);
      return `
        <div class="review-item ${d.isCorrect ? 'ok' : 'bad'}">
          <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:6px; font-size:0.86rem;">
            <strong>Soal #${d.orderNo || q.id} &middot; Bab ${esc(q.bab)}</strong>
            <span style="font-weight:700; color:${d.isCorrect ? 'var(--success-text)' : 'var(--danger-text)'};">${d.isCorrect ? 'Benar' : 'Salah'} (${d.earned}/${q.points})</span>
          </div>
          <div class="q-text" style="font-size:0.96rem; margin-bottom:8px;">${fmtCode(q.q)}</div>
          ${q.code ? `<pre class="code-block" style="margin-bottom:8px;">${esc(q.code)}</pre>` : ''}
          <div style="font-size:0.86rem; margin-bottom:4px;"><strong>Jawabanmu:</strong> <code>${esc(userStr).replace(/\n/g, ' / ')}</code></div>
          <div style="font-size:0.86rem; margin-bottom:6px;"><strong>Kunci:</strong> <code>${esc(keyStr).replace(/\n/g, ' / ')}</code></div>
          <div style="font-size:0.86rem; color:var(--text-2); line-height:1.55;"><strong>Penjelasan:</strong> ${fmtCode(q.explain)}</div>
          ${renderOptionBreakdown(q, d.userAns)}
        </div>
      `;
    }).join('') || '<div class="card">Tidak ada soal pada filter ini.</div>';

    return `
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
          <div>
            <h2 style="font-size:1.3rem;">${r.autoTimeout ? 'Waktu Habis — ' : ''}Hasil ${esc(r.pkg.title)}</h2>
            <div style="font-size:0.86rem; color:var(--muted); margin-top:4px;">Benar ${r.correct}/${r.total} &middot; Durasi ${fmtTime(r.elapsedSec)} &middot; Nilai Tertinggi: <strong>${r.best}/100</strong></div>
          </div>
          <div style="font-size:2.2rem; font-weight:800; color:var(--primary); font-family:var(--font-mono);">${r.score}<span style="font-size:1rem; color:var(--muted);">/100</span></div>
        </div>
        <div class="btn-row" style="margin-top:16px;">
          ${r.pkg.mixedCount
            ? `<button type="button" class="btn btn-primary btn-sm" onclick="uasStartMixedExam(${r.pkg.mixedCount}, 'exam')">Test Ulang (Acak Baru)</button>`
            : r.pkg.topicBab
            ? `<button type="button" class="btn btn-primary btn-sm" onclick="uasStartTopicExam('${esc(r.pkg.topicBab)}', 'exam')">Attempt Ulang</button>`
            : `<button type="button" class="btn btn-primary btn-sm" onclick="uasStartExam('${r.pkg.id}', 'exam')">Attempt Ulang</button>`
          }
          <button type="button" class="btn btn-ghost btn-sm" onclick="uasExitExam()">Kembali ke Daftar Paket</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="uasSetReviewFilter('all')">Semua (${r.total})</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="uasSetReviewFilter('wrong')">Salah Saja (${r.total - r.correct})</button>
          <button type="button" class="btn btn-ghost btn-sm" onclick="uasSetReviewFilter('ok')">Benar Saja (${r.correct})</button>
        </div>
      </div>
      ${itemsHtml}
    `;
  }

  // --- CHEAT SHEET ---
  window.uasSetCsFilter = function (bab) {
    state.csBabFilter = bab;
    render();
  };
  window.uasOnCsSearch = function (val) {
    state.csSearch = val;
    const grid = document.getElementById('uas-cs-grid');
    if (grid) {
      const course = (window.UAS_COURSES || []).find(c => c.id === state.courseId);
      const data = course && window.UAS_DATA_STORE[course.dataKey];
      if (data) grid.innerHTML = buildCheatSheetCards(data);
    }
  };
  window.uasToggleChecklist = function (courseId, idx, checked) {
    const saved = loadJSON(CHECKLIST_KEY);
    if (!saved[courseId]) saved[courseId] = {};
    saved[courseId][idx] = checked;
    saveJSON(CHECKLIST_KEY, saved);
    render();
  };

  function buildCheatSheetCards(data) {
    const kw = (state.csSearch || '').trim().toLowerCase();
    const cards = (data.cheatsheet || []).filter(sec => {
      if (state.csBabFilter !== 'all' && sec.bab !== state.csBabFilter) return false;
      if (!kw) return true;
      const blob = (sec.title + ' ' + sec.file + ' ' + sec.trap + ' ' + sec.items.map(i => i.cmd + ' ' + i.desc).join(' ')).toLowerCase();
      return blob.includes(kw);
    });

    return cards.map(sec => {
      const rows = sec.items.filter(item => {
        if (!kw) return true;
        return (item.cmd + ' ' + item.desc).toLowerCase().includes(kw) || sec.title.toLowerCase().includes(kw) || sec.file.toLowerCase().includes(kw);
      }).map(item => `
        <tr>
          <td><span class="cs-cmd">${esc(item.cmd)}</span></td>
          <td>${esc(item.desc)}</td>
        </tr>
      `).join('');

      return `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <h3 style="font-size:1rem;">${esc(sec.title)}</h3>
            <span class="chip">${esc(sec.file)}</span>
          </div>
          <table class="cs-table"><tbody>${rows}</tbody></table>
          ${sec.trap ? `<div class="trap-box">${esc(sec.trap)}</div>` : ''}
        </div>
      `;
    }).join('') || '<div class="card">Tidak ditemukan perintah yang cocok.</div>';
  }

  function renderCheatSheet(course, data) {
    const babs = ['all', ...(data.cheatsheet || []).map(s => s.bab)];
    const filterHtml = babs.map(b => `
      <button type="button" class="filter-pill ${state.csBabFilter === b ? 'active' : ''}" onclick="uasSetCsFilter('${b}')">${b === 'all' ? 'Semua' : 'Bab ' + b}</button>
    `).join('');

    const saved = loadJSON(CHECKLIST_KEY)[course.id] || {};
    const checklistHtml = (data.checklist || []).map((txt, idx) => `
      <label class="checklist-item">
        <input type="checkbox" ${saved[idx] ? 'checked' : ''} onchange="uasToggleChecklist('${course.id}', ${idx}, this.checked)" style="margin-top:3px;">
        <span style="${saved[idx] ? 'text-decoration:line-through; opacity:0.6;' : ''}">${esc(txt)}</span>
      </label>
    `).join('');

    return `
      <div class="search-bar">
        <input type="text" class="search-input" value="${esc(state.csSearch)}"
          placeholder="Cari command, opsi, atau topik (chmod, find, sed, nice, $?, tar, regex)..."
          oninput="uasOnCsSearch(this.value)">
        <div style="display:flex; flex-wrap:wrap; gap:6px;">${filterHtml}</div>
      </div>
      <div id="uas-cs-grid" class="cs-grid">${buildCheatSheetCards(data)}</div>
      ${checklistHtml ? `
        <div class="card" style="margin-top:20px;">
          <h3 style="font-size:1rem; margin-bottom:4px;">Checklist Skill Kisi-Kisi</h3>
          <p style="font-size:0.85rem; color:var(--muted); margin-bottom:10px;">Centang topik yang sudah dikuasai tanpa perlu membuka referensi:</p>
          ${checklistHtml}
        </div>
      ` : ''}
    `;
  }

  // --- A4 CHEAT SHEET EMBED ---
  window.uasPrintA4Frame = function () {
    const frame = document.getElementById('uas-a4-iframe');
    if (frame && frame.contentWindow) {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    }
  };

  function renderA4Cheatsheet(course) {
    return `
      <div class="a4-embed-bar">
        <div>
          <strong>Cheat Sheet A4 (2 Halaman Bolak-Balik · 210&times;297 mm)</strong>
          <div style="font-size:0.82rem; color:var(--muted); margin-top:2px;">Ukuran fisik A4 asli lengkap dengan rumus KaTeX, pengatur font A&minus;/A+, dan A4 Capacity Gauge.</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="uasPrintA4Frame()">Cetak / Save PDF A4</button>
          <a href="${esc(course.a4CheatsheetUrl)}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" style="text-decoration:none;">Buka Tab Penuh &nearr;</a>
        </div>
      </div>
      <div class="a4-embed-wrap">
        <iframe id="uas-a4-iframe" class="a4-embed-frame" src="${esc(course.a4CheatsheetUrl)}" title="Cheat Sheet A4 ${esc(course.name)}"></iframe>
      </div>
    `;
  }

  // --- DRILLS ---
  function renderDrills(course, data) {
    if ((!data.drills || data.drills.length === 0) && (!data.simulations || data.simulations.length === 0)) {
      return `
        <div class="card empty-state">
          <span class="kicker">${esc(course.code)} &middot; ${esc(course.name)}</span>
          <h2>Drill Belum Ditambahkan</h2>
          <p>Untuk saat ini, materi ringkas <strong>${esc(course.name)}</strong> sudah siap dipelajari di tab <strong>Cheat Sheet</strong>.</p>
          <button type="button" class="btn btn-primary" onclick="uasSwitchSubtab('cs')">Buka Materi &amp; Cheat Sheet</button>
        </div>
      `;
    }
    const isCliCourse = course.id === 'so-praktikum';
    const inputPlaceholder = isCliCourse ? 'Ketik latihan command di sini...' : 'Tulis jawaban / langkah perhitunganmu di sini...';
    const simPlaceholder = isCliCourse ? 'Tulis rangkaian command untuk Soal' : 'Tulis jawaban lengkap & langkah kerjamu untuk Soal';
    const introTitle = data.drillIntroTitle || (isCliCourse ? 'Latihan Tulis Command Tanpa Terminal' : 'Latihan Esai & Hitungan Terbimbing');
    const introDesc = data.drillIntroDesc || (isCliCourse
      ? 'Ketik rangkaian command di kotak latihan, lalu klik Lihat Kunci untuk mencocokkan sintaks dan rubrik penilaian.'
      : 'Tulis jawaban dan langkah kerjamu di kotak latihan, lalu klik Lihat Kunci & Rubrik untuk mencocokkan hasilnya.');
    const drillSecTitle = data.drillSectionTitle || `${(data.drills || []).length} Soal Drill Bertingkat`;
    const simSecTitle = data.simSectionTitle || `${(data.simulations || []).length} Paket Simulasi Tertulis`;

    const drillsHtml = (data.drills || []).map((d, i) => `
      <div class="drill-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <strong>${esc(d.id)}</strong>
          <span class="chip">${esc(d.level)}</span>
        </div>
        <div style="margin-bottom:10px; font-size:0.93rem; white-space:pre-line; line-height:1.55;">${fmtCode(d.prompt)}</div>
        <textarea class="text-area" rows="${isCliCourse ? 2 : 4}" placeholder="${inputPlaceholder}"></textarea>
        <div style="margin-top:10px;">
          <button type="button" class="btn btn-ghost btn-sm" onclick="const el=document.getElementById('uas-drill-ans-${i}'); el.style.display=el.style.display==='none'?'block':'none';">Lihat Kunci &amp; Rubrik</button>
        </div>
        <div id="uas-drill-ans-${i}" style="display:none; margin-top:10px;">
          <pre class="code-block" style="margin-bottom:6px; white-space:pre-wrap;">${esc(d.answer)}</pre>
          <div style="font-size:0.84rem; color:var(--muted); line-height:1.5;"><strong>Rubrik:</strong> ${esc(d.rubric)}</div>
        </div>
      </div>
    `).join('');

    const simsHtml = (data.simulations || []).map((sim, si) => `
      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:1rem; margin-bottom:12px;">${esc(sim.title)}</h3>
        ${sim.tasks.map((t, ti) => `
          <div style="padding:12px 0; border-top:1px solid var(--border);">
            <div style="font-size:0.93rem; margin-bottom:8px; white-space:pre-line; line-height:1.55;"><strong>Soal ${t.no}:</strong> ${fmtCode(t.prompt)}</div>
            <textarea class="text-area" rows="${isCliCourse ? 2 : 5}" placeholder="${simPlaceholder} ${t.no}..."></textarea>
            <div style="margin-top:8px;">
              <button type="button" class="btn btn-ghost btn-sm" onclick="const el=document.getElementById('uas-sim-ans-${si}-${ti}'); el.style.display=el.style.display==='none'?'block':'none';">Lihat Kunci &amp; Langkah Kerja</button>
            </div>
            <div id="uas-sim-ans-${si}-${ti}" style="display:none; margin-top:8px;">
              <pre class="code-block" style="margin:0; white-space:pre-wrap;">${esc(t.answer)}</pre>
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    return `
      <div class="card" style="margin-bottom:18px;">
        <h3 style="font-size:1rem; margin-bottom:4px;">${esc(introTitle)}</h3>
        <p style="font-size:0.86rem; color:var(--muted);">${esc(introDesc)}</p>
      </div>
      ${drillsHtml ? `<h3 style="font-size:1rem; color:var(--text-2); margin-bottom:12px;">${esc(drillSecTitle)}</h3>${drillsHtml}` : ''}
      ${simsHtml ? `<h3 style="font-size:1rem; color:var(--text-2); margin:24px 0 12px;">${esc(simSecTitle)}</h3>${simsHtml}` : ''}
    `;
  }

  // --- MAIN RENDER ---
  function render() {
    renderTopNav();
    const root = document.getElementById('app-root');
    if (!root) return;
    root.innerHTML = state.view === 'dashboard' ? renderDashboard() : renderCourse();
  }

  // --- INIT ---
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    document.getElementById('btn-go-dashboard')?.addEventListener('click', window.uasGoDashboard);
    document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
      applyTheme(!document.documentElement.classList.contains('dark'));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 't' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        applyTheme(!document.documentElement.classList.contains('dark'));
      }
    });
    render();
  });
})();
