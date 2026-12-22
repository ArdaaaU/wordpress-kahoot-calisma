/* =========================================================================
   İçerik Yönetim Sistemleri — Kahoot Arena Engine
   Timers, streaks, Web Audio SFX, spaced-repetition wrong pool, flashcards,
   puzzle ordering game, confetti, JSON/pipe importer, localStorage.
   ========================================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'wp_kahoot_2026_v1';

  const DEFAULT_STATE = {
    sound: true,
    bestScore: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    topicStats: {}, // { topicId: { right: number, total: number } }
    wrongIds: [],   // ids of questions answered wrong or timed out
    fcReviewIds: [],
    fcKnownIds: []
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredCloneSafe(DEFAULT_STATE), parsed);
    } catch {
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or disabled — fail silently
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getAllQuestions() {
    return window.QUESTION_BANK.slice();
  }

  function getTopicLabel(topicId) {
    const found = window.STUDY_TOPICS.find(t => t.id === topicId);
    return found ? found.short : topicId;
  }

  function getTopicFullLabel(topicId) {
    const found = window.STUDY_TOPICS.find(t => t.id === topicId);
    return found ? `${found.icon} ${found.label}` : topicId;
  }

  /* ==================== WEB AUDIO SFX ==================== */
  let audioCtx = null;

  function ensureAudio() {
    if (!state.sound) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, duration = 0.14, type = 'triangle', volume = 0.11, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const sfx = {
    tick(urgent) { playTone(urgent ? 940 : 620, 0.055, 'sine', urgent ? 0.075 : 0.04); },
    correct(streak) {
      const shift = Math.min(streak, 6) * 24;
      playTone(523.25 + shift, 0.13, 'triangle', 0.12, 0);
      playTone(659.25 + shift, 0.15, 'triangle', 0.12, 0.07);
      playTone(783.99 + shift, 0.24, 'triangle', 0.13, 0.14);
    },
    wrong() {
      playTone(230, 0.18, 'sawtooth', 0.08, 0);
      playTone(170, 0.28, 'sawtooth', 0.09, 0.11);
    },
    flip() { playTone(440, 0.06, 'sine', 0.05); },
    fanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(f, 0.28, 'triangle', 0.11, idx * 0.095);
      });
    }
  };

  /* ==================== CONFETTI ==================== */
  function fireConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ffc400', '#e21b3c', '#1368ce', '#26890c', '#ffffff'];
    const particles = Array.from({ length: 110 }, () => ({
      x: window.innerWidth * (0.2 + Math.random() * 0.6),
      y: window.innerHeight * 0.25,
      vx: (Math.random() - 0.5) * 12,
      vy: -6 - Math.random() * 9,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    let frame;
    function step() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.rot += p.vrot;
        p.life -= 0.0085;
        if (p.life > 0 && p.y < window.innerHeight + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62);
          ctx.restore();
        }
      }
      if (alive) {
        frame = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        cancelAnimationFrame(frame);
      }
    }
    requestAnimationFrame(step);
  }

  /* ==================== NAVIGATION ==================== */
  let currentView = 'lobby';

  function showView(viewId) {
    if (viewId !== 'quiz') stopTimer();
    currentView = viewId;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });

    if (viewId === 'lobby') refreshLobby();
    if (viewId === 'flashcards') renderFlashcard();
    if (viewId === 'order') renderOrderChallenge();

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
  });

  document.getElementById('brand-home').addEventListener('click', () => showView('lobby'));
  document.getElementById('brand-home').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showView('lobby'); }
  });

  const soundBtn = document.getElementById('sound-toggle');
  function syncSoundButton() {
    soundBtn.textContent = state.sound ? '🔊' : '🔇';
    soundBtn.setAttribute('aria-pressed', String(state.sound));
  }
  syncSoundButton();
  soundBtn.addEventListener('click', () => {
    state.sound = !state.sound;
    saveState();
    syncSoundButton();
    if (state.sound) playTone(660, 0.08, 'sine', 0.07);
  });

  document.getElementById('btn-wrong-quick').addEventListener('click', () => {
    if (state.wrongIds.length === 0) {
      showView('lobby');
      return;
    }
    config.mode = 'wrong';
    syncConfigChips();
    startQuiz();
  });

  /* ==================== LOBBY & CONFIG ==================== */
  const config = {
    mode: 'all',
    count: 20,
    timePerQ: 20,
    selectedTopics: new Set(window.STUDY_TOPICS.map(t => t.id)),
    shuffleAnswers: true,
    autoNext: false
  };

  const topicChipsEl = document.getElementById('topic-chips');
  function buildTopicChips() {
    topicChipsEl.innerHTML = '';
    for (const t of window.STUDY_TOPICS) {
      const btn = document.createElement('button');
      btn.className = 'chip' + (config.selectedTopics.has(t.id) ? ' selected' : '');
      btn.dataset.topic = t.id;
      btn.textContent = `${t.icon} ${t.short}`;
      btn.addEventListener('click', () => {
        if (config.selectedTopics.has(t.id)) {
          if (config.selectedTopics.size > 1) config.selectedTopics.delete(t.id);
        } else {
          config.selectedTopics.add(t.id);
        }
        buildTopicChips();
        updatePoolMeta();
      });
      topicChipsEl.appendChild(btn);
    }
  }

  document.getElementById('btn-topics-all').addEventListener('click', () => {
    config.selectedTopics = new Set(window.STUDY_TOPICS.map(t => t.id));
    buildTopicChips();
    updatePoolMeta();
  });

  document.querySelectorAll('#mode-chips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      config.mode = btn.dataset.mode;
      syncConfigChips();
      updatePoolMeta();
    });
  });

  document.querySelectorAll('#count-chips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      config.count = Number(btn.dataset.count);
      syncConfigChips();
      updatePoolMeta();
    });
  });

  document.querySelectorAll('#time-chips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      config.timePerQ = Number(btn.dataset.time);
      syncConfigChips();
    });
  });

  document.getElementById('opt-shuffle-answers').addEventListener('change', e => {
    config.shuffleAnswers = e.target.checked;
  });

  document.getElementById('opt-auto-next').addEventListener('change', e => {
    config.autoNext = e.target.checked;
  });

  function syncConfigChips() {
    document.querySelectorAll('#mode-chips .chip').forEach(b => b.classList.toggle('selected', b.dataset.mode === config.mode));
    document.querySelectorAll('#count-chips .chip').forEach(b => b.classList.toggle('selected', Number(b.dataset.count) === config.count));
    document.querySelectorAll('#time-chips .chip').forEach(b => b.classList.toggle('selected', Number(b.dataset.time) === config.timePerQ));
  }

  function getFilteredPool() {
    const all = getAllQuestions();
    if (config.mode === 'wrong') {
      const wrongSet = new Set(state.wrongIds);
      return all.filter(q => wrongSet.has(q.id));
    }
    return all.filter(q => {
      if (!config.selectedTopics.has(q.topic)) return false;
      if (config.mode === 'tf') return q.type === 'tf';
      if (config.mode === 'trap') return (q.tags || []).includes('trap');
      if (config.mode === 'shortcut') return (q.tags || []).includes('shortcut') || (q.tags || []).includes('number');
      return true;
    });
  }

  function updatePoolMeta() {
    const pool = getFilteredPool();
    const startBtn = document.getElementById('btn-start-quiz');
    const meta = document.getElementById('pool-meta');
    if (pool.length === 0) {
      meta.textContent = config.mode === 'wrong' ? 'Yanlış havuzu temiz 🎉' : 'Bu filtrede soru yok';
      startBtn.disabled = true;
    } else {
      const planned = Math.min(config.count, pool.length);
      meta.textContent = `${planned} / ${pool.length} soru seçili`;
      startBtn.disabled = false;
    }
  }

  function refreshLobby() {
    buildTopicChips();
    syncConfigChips();

    const wrongCount = state.wrongIds.length;
    document.getElementById('wrong-icon-label').textContent = wrongCount;
    document.getElementById('lobby-wrong-count').textContent = wrongCount;
    document.getElementById('stat-wrong-pool').textContent = wrongCount;

    document.getElementById('stat-best').textContent = state.bestScore.toLocaleString('tr-TR');
    document.getElementById('stat-answered').textContent = state.totalAnswered;
    document.getElementById('stat-acc').textContent =
      state.totalAnswered > 0 ? `%${Math.round((state.totalCorrect / state.totalAnswered) * 100)}` : '—';

    const masteryEl = document.getElementById('mastery-list');
    masteryEl.innerHTML = '';
    for (const t of window.STUDY_TOPICS) {
      const s = state.topicStats[t.id] || { right: 0, total: 0 };
      const pct = s.total > 0 ? Math.round((s.right / s.total) * 100) : 0;
      const cls = s.total === 0 ? '' : pct >= 75 ? 'good' : pct < 50 ? 'weak' : '';
      const row = document.createElement('div');
      row.className = 'mastery-row';
      row.innerHTML = `
        <div class="mastery-head">
          <span class="mastery-name">${escapeHtml(t.icon)} ${escapeHtml(t.short)}</span>
          <span class="mastery-pct">${s.total > 0 ? `%${pct} (${s.right}/${s.total})` : '—'}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${cls}" style="transform:scaleX(${s.total > 0 ? Math.max(pct / 100, 0.04) : 0});"></div>
        </div>`;
      masteryEl.appendChild(row);
    }

    updatePoolMeta();
  }

  document.getElementById('btn-reset-stats').addEventListener('click', () => {
    if (!confirm('Tüm skor, konu ustalık ve yanlış havuzu sıfırlansın mı?')) return;
    state.bestScore = 0;
    state.totalAnswered = 0;
    state.totalCorrect = 0;
    state.topicStats = {};
    state.wrongIds = [];
    saveState();
    refreshLobby();
  });

  document.getElementById('btn-start-quiz').addEventListener('click', () => startQuiz());
  document.getElementById('btn-quick-flashcards').addEventListener('click', () => showView('flashcards'));

  /* ==================== QUIZ ENGINE ==================== */
  const SHAPE_SVGS = {
    red: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,3 22,21 2,21"/></svg>',
    blue: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2 22,12 12,22 2,12"/></svg>',
    yellow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>',
    green: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>'
  };

  const COLOR_ORDER = ['red', 'blue', 'yellow', 'green'];
  const KEY_LABELS = ['A', 'B', 'C', 'D'];

  let quiz = null;
  let timerId = null;
  let autoNextTimeout = null;

  function stopTimer() {
    if (timerId) { cancelAnimationFrame(timerId); timerId = null; }
    if (autoNextTimeout) { clearTimeout(autoNextTimeout); autoNextTimeout = null; }
  }

  function startQuiz(overrideQuestions = null) {
    ensureAudio();
    const hasOverride = Array.isArray(overrideQuestions);
    const pool = hasOverride ? overrideQuestions.slice() : getFilteredPool();
    if (pool.length === 0) return;

    const chosen = shuffle(pool).slice(0, hasOverride ? pool.length : Math.min(config.count, pool.length));
    quiz = {
      questions: chosen,
      index: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      answered: false,
      results: [], // { q, pickedText, correctText, isCorrect, timeTaken, points }
      lastDisplayedSec: null,
      qStartTime: 0,
      deadline: 0,
      durationMs: config.timePerQ * 1000,
      displayOptions: [],
      correctDisplayIdx: 0
    };

    showView('quiz');
    renderQuestion();
  }

  function renderQuestion() {
    stopTimer();
    quiz.answered = false;
    const q = quiz.questions[quiz.index];

    document.getElementById('hud-score').textContent = quiz.score.toLocaleString('tr-TR');
    document.getElementById('hud-streak').textContent = quiz.streak;
    document.getElementById('hud-streak-pill').classList.toggle('hot', quiz.streak >= 3);
    document.getElementById('hud-progress-label').textContent = `Soru ${quiz.index + 1} / ${quiz.questions.length}`;
    document.getElementById('hud-topic-label').textContent = getTopicLabel(q.topic);
    document.getElementById('hud-progress-bar').style.transform = `scaleX(${(quiz.index + 1) / quiz.questions.length})`;

    const badgesEl = document.getElementById('q-badges');
    const tags = [`<span class="q-tag">${escapeHtml(getTopicFullLabel(q.topic))}</span>`];
    if (q.type === 'tf') tags.push('<span class="q-tag tf">Doğru / Yanlış</span>');
    if ((q.tags || []).includes('trap')) tags.push('<span class="q-tag trap">🪤 Tuzak Soru</span>');
    if ((q.tags || []).includes('shortcut')) tags.push('<span class="q-tag">⌨️ Kısayol</span>');
    if ((q.tags || []).includes('number')) tags.push('<span class="q-tag">🔢 Kritik Rakam</span>');
    badgesEl.innerHTML = tags.join('');

    document.getElementById('q-text').textContent = q.question;
    document.getElementById('feedback-banner').classList.add('hidden');
    document.getElementById('feedback-banner').classList.remove('correct', 'wrong');

    // Seçenekleri hazırla (D/Y sırasını bozmadan tut)
    const optionItems = q.options.map((text, origIdx) => ({ text, origIdx }));
    const ordered = (q.type === 'tf' || !config.shuffleAnswers) ? optionItems : shuffle(optionItems);
    quiz.displayOptions = ordered;
    quiz.correctDisplayIdx = ordered.findIndex(item => item.origIdx === q.answerIndex);

    const grid = document.getElementById('options-grid');
    grid.classList.toggle('is-tf', q.type === 'tf');
    grid.innerHTML = '';

    ordered.forEach((item, idx) => {
      const color = q.type === 'tf' ? (idx === 0 ? 'blue' : 'red') : COLOR_ORDER[idx % 4];
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.dataset.color = color;
      btn.dataset.idx = idx;
      btn.innerHTML = `
        <span class="opt-shape">${SHAPE_SVGS[color]}</span>
        <span class="opt-label">${escapeHtml(item.text)}</span>
        <span class="opt-key">${idx + 1} / ${KEY_LABELS[idx] || ''}</span>
        <span class="opt-status" aria-hidden="true"></span>`;
      btn.addEventListener('click', () => handleAnswer(idx));
      grid.appendChild(btn);
    });

    // Zamanlayıcı
    const timerBadge = document.getElementById('timer-badge');
    const timerBar = document.getElementById('timer-bar');
    const timerBarWrap = document.getElementById('timer-bar-wrap');
    timerBadge.classList.remove('warn');
    timerBar.classList.remove('warn');

    quiz.qStartTime = performance.now();

    if (quiz.durationMs <= 0) {
      timerBadge.textContent = '∞';
      timerBarWrap.style.visibility = 'hidden';
      return;
    }

    timerBarWrap.style.visibility = 'visible';
    timerBar.style.transform = 'scaleX(1)';
    quiz.deadline = quiz.qStartTime + quiz.durationMs;
    quiz.lastDisplayedSec = config.timePerQ;
    timerBadge.textContent = config.timePerQ;

    function tick(now) {
      if (!quiz || quiz.answered) return;
      const remainMs = Math.max(0, quiz.deadline - now);
      const ratio = remainMs / quiz.durationMs;
      timerBar.style.transform = `scaleX(${ratio})`;

      const sec = Math.ceil(remainMs / 1000);
      if (sec !== quiz.lastDisplayedSec) {
        quiz.lastDisplayedSec = sec;
        timerBadge.textContent = sec;
        if (sec <= 5 && sec > 0) {
          timerBadge.classList.add('warn');
          timerBar.classList.add('warn');
          sfx.tick(sec <= 3);
        }
      }

      if (remainMs <= 0) {
        handleAnswer(-1); // süre bitti
        return;
      }
      timerId = requestAnimationFrame(tick);
    }
    timerId = requestAnimationFrame(tick);
  }

  function handleAnswer(pickedIdx) {
    if (!quiz || quiz.answered) return;
    quiz.answered = true;
    stopTimer();

    const now = performance.now();
    const timeTaken = Math.min(
      quiz.durationMs > 0 ? quiz.durationMs : 60000,
      Math.max(0, now - quiz.qStartTime)
    );
    const q = quiz.questions[quiz.index];
    const isTimeout = pickedIdx === -1;
    const isCorrect = !isTimeout && pickedIdx === quiz.correctDisplayIdx;

    let earned = 0;
    let streakBonus = 0;
    if (isCorrect) {
      quiz.streak += 1;
      quiz.maxStreak = Math.max(quiz.maxStreak, quiz.streak);
      const speedFactor = quiz.durationMs > 0 ? Math.max(0, (quiz.durationMs - timeTaken) / quiz.durationMs) : 0.6;
      earned = Math.round(500 + 500 * speedFactor);
      if (quiz.streak >= 8) streakBonus = 300;
      else if (quiz.streak >= 5) streakBonus = 200;
      else if (quiz.streak >= 3) streakBonus = 100;
      quiz.score += earned + streakBonus;
      sfx.correct(quiz.streak);
    } else {
      quiz.streak = 0;
      sfx.wrong();
    }

    // Kalıcı istatistik & yanlış havuzu güncelle
    state.totalAnswered += 1;
    if (isCorrect) state.totalCorrect += 1;
    if (!state.topicStats[q.topic]) state.topicStats[q.topic] = { right: 0, total: 0 };
    state.topicStats[q.topic].total += 1;
    if (isCorrect) state.topicStats[q.topic].right += 1;

    const wrongSet = new Set(state.wrongIds);
    if (isCorrect) wrongSet.delete(q.id);
    else wrongSet.add(q.id);
    state.wrongIds = Array.from(wrongSet);
    document.getElementById('wrong-icon-label').textContent = state.wrongIds.length;
    saveState();

    // Şık stillerini güncelle
    const buttons = document.querySelectorAll('#options-grid .opt-btn');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const statusEl = btn.querySelector('.opt-status');
      if (idx === quiz.correctDisplayIdx) {
        btn.classList.add('reveal-correct');
        statusEl.textContent = '✓';
      } else if (idx === pickedIdx) {
        btn.classList.add('reveal-wrong');
        statusEl.textContent = '✕';
      } else {
        btn.classList.add('dimmed');
      }
    });

    // HUD güncelle
    document.getElementById('hud-score').textContent = quiz.score.toLocaleString('tr-TR');
    document.getElementById('hud-streak').textContent = quiz.streak;
    document.getElementById('hud-streak-pill').classList.toggle('hot', quiz.streak >= 3);

    // Geri bildirim bannerı
    const banner = document.getElementById('feedback-banner');
    const fbTitle = document.getElementById('fb-title');
    const fbPts = document.getElementById('fb-pts');
    const fbExp = document.getElementById('fb-explanation');
    const nextBtn = document.getElementById('btn-next-q');

    banner.classList.remove('hidden', 'correct', 'wrong');
    if (isCorrect) {
      banner.classList.add('correct');
      fbTitle.textContent = quiz.streak >= 3 ? `🔥 Süper Seri! (${quiz.streak} üst üste)` : '✓ Doğru Cevap!';
      fbPts.textContent = streakBonus > 0 ? `+${earned} +${streakBonus} seri` : `+${earned} puan`;
      fbPts.classList.remove('hidden');
    } else {
      banner.classList.add('wrong');
      fbTitle.textContent = isTimeout ? '⏱ Süre Doldu!' : '✕ Yanlış — Doğrusu Vurgulandı';
      fbPts.classList.add('hidden');
    }
    fbExp.textContent = q.explanation || '';
    nextBtn.textContent = quiz.index + 1 >= quiz.questions.length ? 'Sonuçları Gör 🏆' : 'Sonraki Soru →';

    quiz.results.push({
      q,
      pickedText: isTimeout ? 'Süre doldu' : quiz.displayOptions[pickedIdx].text,
      correctText: quiz.displayOptions[quiz.correctDisplayIdx].text,
      isCorrect,
      timeTaken,
      points: earned + streakBonus
    });

    if (isCorrect && config.autoNext) {
      autoNextTimeout = setTimeout(() => {
        if (currentView === 'quiz' && quiz && quiz.answered) nextQuestion();
      }, 1800);
    }
  }

  function nextQuestion() {
    if (!quiz) return;
    stopTimer();
    if (quiz.index + 1 >= quiz.questions.length) {
      finishQuiz();
      return;
    }
    quiz.index += 1;
    renderQuestion();
  }

  document.getElementById('btn-next-q').addEventListener('click', nextQuestion);
  document.getElementById('btn-quit-quiz').addEventListener('click', () => {
    stopTimer();
    showView('lobby');
  });

  /* ==================== RESULTS / PODIUM ==================== */
  let onlyWrongReview = false;

  function finishQuiz() {
    const total = quiz.results.length;
    const rightCount = quiz.results.filter(r => r.isCorrect).length;
    const acc = total > 0 ? Math.round((rightCount / total) * 100) : 0;
    const avgSec = total > 0
      ? (quiz.results.reduce((s, r) => s + r.timeTaken, 0) / total / 1000).toFixed(1)
      : '—';

    let isRecord = false;
    if (quiz.score > state.bestScore) {
      state.bestScore = quiz.score;
      isRecord = true;
      saveState();
    }

    document.getElementById('res-score').textContent = quiz.score.toLocaleString('tr-TR');
    document.getElementById('res-acc').textContent = `✅ %${acc} (${rightCount}/${total})`;
    document.getElementById('res-streak').textContent = `🔥 Maks Seri: ${quiz.maxStreak}`;
    document.getElementById('res-avg-time').textContent = `⏱ Ort. Süre: ${avgSec} sn`;
    document.getElementById('res-new-record').classList.toggle('hidden', !isRecord);

    let emoji = '💪';
    let title = 'İyi Isınma — Bir Tur Daha!';
    if (acc >= 90) { emoji = '🏆'; title = 'Kahoot Şampiyonu Hazır!'; }
    else if (acc >= 75) { emoji = '🥇'; title = 'Harika Performans!'; }
    else if (acc >= 55) { emoji = '⚡'; title = 'İyi Gidiyorsun, Tuzaklara Dikkat!'; }
    document.getElementById('res-emoji').textContent = emoji;
    document.getElementById('res-title').textContent = title;

    const wrongInRound = quiz.results.filter(r => !r.isCorrect).map(r => r.q);
    const retryBtn = document.getElementById('btn-retry-wrong');
    retryBtn.disabled = wrongInRound.length === 0;
    retryBtn.textContent = wrongInRound.length > 0
      ? `🔥 Yanlışları Tekrarla (${wrongInRound.length})`
      : '✓ Bu Turda Yanlış Yok!';

    // Konu bazlı analiz
    const breakdownMap = {};
    for (const r of quiz.results) {
      const tid = r.q.topic;
      if (!breakdownMap[tid]) breakdownMap[tid] = { right: 0, total: 0 };
      breakdownMap[tid].total += 1;
      if (r.isCorrect) breakdownMap[tid].right += 1;
    }
    const breakdownEl = document.getElementById('res-topic-breakdown');
    breakdownEl.innerHTML = '';
    Object.entries(breakdownMap).forEach(([tid, s]) => {
      const pct = Math.round((s.right / s.total) * 100);
      const cls = pct >= 75 ? 'good' : pct < 50 ? 'weak' : '';
      const row = document.createElement('div');
      row.className = 'mastery-row';
      row.innerHTML = `
        <div class="mastery-head">
          <span class="mastery-name">${escapeHtml(getTopicFullLabel(tid))}</span>
          <span class="mastery-pct">%${pct} (${s.right}/${s.total})</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${cls}" style="transform:scaleX(${Math.max(pct / 100, 0.05)});"></div>
        </div>`;
      breakdownEl.appendChild(row);
    });

    onlyWrongReview = false;
    document.getElementById('btn-toggle-only-wrong').textContent = 'Sadece Yanlışları Göster';
    renderReviewList();

    showView('results');
    if (acc >= 70 || isRecord) {
      sfx.fanfare();
      fireConfetti();
    }
  }

  function renderReviewList() {
    const listEl = document.getElementById('review-list');
    listEl.innerHTML = '';
    const items = onlyWrongReview ? quiz.results.filter(r => !r.isCorrect) : quiz.results;
    if (items.length === 0) {
      listEl.innerHTML = '<p class="source-note">Harika! Bu filtrede yanlış soru yok.</p>';
      return;
    }
    for (const r of items) {
      const div = document.createElement('div');
      div.className = 'review-item' + (r.isCorrect ? '' : ' wrong');
      div.innerHTML = `
        <div class="review-q">${escapeHtml(r.q.question)}</div>
        <div class="review-ans">
          <span class="is-ok">Doğru: ${escapeHtml(r.correctText)}</span>
          ${r.isCorrect ? '' : `<span class="is-bad">Senin cevabın: ${escapeHtml(r.pickedText)}</span>`}
        </div>
        ${r.q.explanation ? `<div class="review-exp">${escapeHtml(r.q.explanation)}</div>` : ''}`;
      listEl.appendChild(div);
    }
  }

  document.getElementById('btn-toggle-only-wrong').addEventListener('click', e => {
    onlyWrongReview = !onlyWrongReview;
    e.currentTarget.textContent = onlyWrongReview ? 'Tümünü Göster' : 'Sadece Yanlışları Göster';
    renderReviewList();
  });

  document.getElementById('btn-retry-wrong').addEventListener('click', () => {
    if (!quiz) return;
    const wrongQs = quiz.results.filter(r => !r.isCorrect).map(r => r.q);
    if (wrongQs.length > 0) startQuiz(wrongQs);
  });

  document.getElementById('btn-play-again').addEventListener('click', () => startQuiz());
  document.getElementById('btn-back-lobby').addEventListener('click', () => showView('lobby'));

  /* ==================== SIRALAMA MINI OYUNU ==================== */
  let activeOrderIdx = 0;
  let orderPicked = [];
  let orderPool = [];
  let orderChecked = false;

  function buildOrderChips() {
    const row = document.getElementById('order-challenge-chips');
    row.innerHTML = '';
    window.ORDER_CHALLENGES.forEach((ch, idx) => {
      const b = document.createElement('button');
      b.className = 'chip' + (idx === activeOrderIdx ? ' selected' : '');
      b.textContent = ch.shortTitle || ch.title;
      b.addEventListener('click', () => {
        activeOrderIdx = idx;
        resetOrderChallenge();
      });
      row.appendChild(b);
    });
  }

  function resetOrderChallenge() {
    const ch = window.ORDER_CHALLENGES[activeOrderIdx];
    orderPicked = [];
    orderPool = shuffle(ch.steps);
    orderChecked = false;
    document.getElementById('order-feedback').classList.add('hidden');
    renderOrderChallenge();
  }

  function renderOrderChallenge() {
    buildOrderChips();
    const ch = window.ORDER_CHALLENGES[activeOrderIdx];
    if (orderPool.length === 0 && orderPicked.length === 0) {
      orderPool = shuffle(ch.steps);
    }

    document.getElementById('order-title').textContent = ch.title;
    document.getElementById('order-desc').textContent = ch.description;
    document.getElementById('order-progress').textContent = `${orderPicked.length} / ${ch.steps.length}`;

    const slotsEl = document.getElementById('order-slots');
    slotsEl.innerHTML = '';
    if (orderPicked.length === 0) {
      slotsEl.innerHTML = '<div class="source-note" style="padding:0.75rem;border:1px dashed var(--border-strong);border-radius:var(--r-md);text-align:center;">Aşağıdan 1. adımı seçerek başla</div>';
    } else {
      orderPicked.forEach((step, idx) => {
        const b = document.createElement('button');
        b.className = 'order-item chosen';
        if (orderChecked) {
          b.classList.remove('chosen');
          b.classList.add(step.id === idx + 1 ? 'ok' : 'bad');
        }
        b.innerHTML = `<span class="order-num">${idx + 1}</span><span>${escapeHtml(step.text)}</span>`;
        b.addEventListener('click', () => {
          if (orderChecked) return;
          orderPicked.splice(idx, 1);
          orderPool.push(step);
          renderOrderChallenge();
        });
        slotsEl.appendChild(b);
      });
    }

    const poolEl = document.getElementById('order-pool');
    poolEl.innerHTML = '';
    orderPool.forEach((step, idx) => {
      const b = document.createElement('button');
      b.className = 'order-item';
      b.innerHTML = `<span>+ ${escapeHtml(step.text)}</span>`;
      b.addEventListener('click', () => {
        if (orderChecked) return;
        orderPool.splice(idx, 1);
        orderPicked.push(step);
        sfx.flip();
        renderOrderChallenge();
      });
      poolEl.appendChild(b);
    });

    document.getElementById('btn-check-order').disabled = orderPicked.length !== ch.steps.length || orderChecked;
  }

  document.getElementById('btn-check-order').addEventListener('click', () => {
    const ch = window.ORDER_CHALLENGES[activeOrderIdx];
    orderChecked = true;
    const allRight = orderPicked.every((step, idx) => step.id === idx + 1);
    renderOrderChallenge();

    const fb = document.getElementById('order-feedback');
    fb.classList.remove('hidden', 'ok', 'bad');
    if (allRight) {
      fb.classList.add('ok');
      fb.textContent = '🎉 Kusursuz sıralama! Tüm adımlar birebir doğru.';
      sfx.correct(4);
      fireConfetti();
    } else {
      fb.classList.add('bad');
      const correctOrderText = ch.steps.map(s => `${s.id}) ${s.text}`).join(' → ');
      fb.innerHTML = `Bazı adımlar yer değiştirmiş. <strong>Doğru sıra:</strong> ${escapeHtml(correctOrderText)}`;
      sfx.wrong();
    }
  });

  document.getElementById('btn-reset-order').addEventListener('click', resetOrderChallenge);

  /* ==================== FLASHCARDS ==================== */
  let fcCategory = 'all';
  let fcDeck = window.FLASHCARDS.slice();
  let fcIndex = 0;

  function buildFlashcardDeck(doShuffle = false) {
    if (fcCategory === 'all') fcDeck = window.FLASHCARDS.slice();
    else if (fcCategory === 'review') {
      const rset = new Set(state.fcReviewIds);
      fcDeck = window.FLASHCARDS.filter(c => rset.has(c.id));
    } else {
      fcDeck = window.FLASHCARDS.filter(c => c.category === fcCategory);
    }
    if (doShuffle) fcDeck = shuffle(fcDeck);
    fcIndex = 0;
  }

  const FC_CAT_LABELS = {
    sozluk: 'Terimler Sözlüğü',
    sinav: 'Kısa Cevaplı Sınav Sorusu',
    kisayol: 'Kısayol & Kritik Rakamlar'
  };

  function renderFlashcard() {
    document.getElementById('fc-review-count').textContent = state.fcReviewIds.length;
    const cardEl = document.getElementById('fc-card');
    cardEl.classList.remove('flipped');

    if (fcDeck.length === 0) {
      document.getElementById('fc-counter').textContent = '0 / 0';
      document.getElementById('fc-known-label').textContent = 'Boş deste';
      document.getElementById('fc-tag').textContent = 'Bilgi';
      document.getElementById('fc-front').textContent = 'Tekrar listesi tertemiz 🎉';
      document.getElementById('fc-back').textContent = 'Başka bir kategori seçebilirsin.';
      return;
    }

    if (fcIndex >= fcDeck.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = fcDeck.length - 1;
    const c = fcDeck[fcIndex];

    document.getElementById('fc-counter').textContent = `Kart ${fcIndex + 1} / ${fcDeck.length}`;
    const isKnown = state.fcKnownIds.includes(c.id);
    const isReview = state.fcReviewIds.includes(c.id);
    document.getElementById('fc-known-label').textContent = isKnown ? '✓ Biliyorum' : isReview ? '↻ Tekrar edilecek' : 'Yeni kart';
    document.getElementById('fc-tag').textContent = FC_CAT_LABELS[c.category] || 'Kart';
    document.getElementById('fc-front').textContent = c.front;
    document.getElementById('fc-back').textContent = c.back;
  }

  function flipCard() {
    if (fcDeck.length === 0) return;
    document.getElementById('fc-card').classList.toggle('flipped');
    sfx.flip();
  }

  document.getElementById('fc-card').addEventListener('click', flipCard);
  document.getElementById('fc-card').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); }
  });

  document.querySelectorAll('#fc-cat-chips .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      fcCategory = btn.dataset.cat;
      document.querySelectorAll('#fc-cat-chips .chip').forEach(b => b.classList.toggle('selected', b === btn));
      buildFlashcardDeck(false);
      renderFlashcard();
    });
  });

  document.getElementById('btn-fc-shuffle').addEventListener('click', () => {
    fcDeck = shuffle(fcDeck);
    fcIndex = 0;
    renderFlashcard();
  });

  document.getElementById('btn-fc-prev').addEventListener('click', () => { fcIndex -= 1; renderFlashcard(); });
  document.getElementById('btn-fc-next').addEventListener('click', () => { fcIndex += 1; renderFlashcard(); });

  document.getElementById('btn-fc-again').addEventListener('click', () => {
    if (fcDeck.length === 0) return;
    const c = fcDeck[fcIndex];
    state.fcKnownIds = state.fcKnownIds.filter(id => id !== c.id);
    if (!state.fcReviewIds.includes(c.id)) state.fcReviewIds.push(c.id);
    saveState();
    fcIndex += 1;
    renderFlashcard();
  });

  document.getElementById('btn-fc-know').addEventListener('click', () => {
    if (fcDeck.length === 0) return;
    const c = fcDeck[fcIndex];
    state.fcReviewIds = state.fcReviewIds.filter(id => id !== c.id);
    if (!state.fcKnownIds.includes(c.id)) state.fcKnownIds.push(c.id);
    saveState();
    sfx.tick(false);
    if (fcCategory === 'review') buildFlashcardDeck(false);
    else fcIndex += 1;
    renderFlashcard();
  });

  /* ==================== SYNTHESIS ACCORDIONS ==================== */
  function buildSynthesisQuestions() {
    const el = document.getElementById('synthesis-list');
    el.innerHTML = '';
    window.SYNTHESIS_QUESTIONS.forEach((sq, idx) => {
      const det = document.createElement('details');
      det.className = 'accordion-item';
      const pts = sq.points.map(p => `<li>${escapeHtml(p)}</li>`).join('');
      det.innerHTML = `
        <summary>${idx + 1}. ${escapeHtml(sq.q)}</summary>
        <div class="accordion-body"><ul>${pts}</ul></div>`;
      el.appendChild(det);
    });
  }

  /* ==================== KEYBOARD SHORTCUTS ==================== */
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'textarea' || tag === 'input') return;

    if (currentView === 'quiz' && quiz) {
      if (!quiz.answered) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const k = e.key.toLowerCase();
        if (k in keyMap && keyMap[k] < quiz.displayOptions.length) {
          e.preventDefault();
          handleAnswer(keyMap[k]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextQuestion();
      }
    } else if (currentView === 'flashcards') {
      if (e.key === ' ') { e.preventDefault(); flipCard(); }
      else if (e.key === 'ArrowRight') { document.getElementById('btn-fc-know').click(); }
      else if (e.key === 'ArrowLeft') { fcIndex -= 1; renderFlashcard(); }
      else if (e.key === 'ArrowDown') { document.getElementById('btn-fc-again').click(); }
    }
  });

  /* ==================== INIT ==================== */
  buildSynthesisQuestions();
  refreshLobby();
  renderFlashcard();
  renderOrderChallenge();
})();
