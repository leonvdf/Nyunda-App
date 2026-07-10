// NyundaYu - app logic
// Catatan demo: semua state (xp, hearts, streak) hanya disimpan di memori (variabel JS),
// jadi otomatis reset setiap kali halaman di-reload. Cocok untuk demo bergantian di satu device.

let currentLessonId = null;
let activeQuestions = [];
let curQ = 0;
let correctCount = 0;
let placed = [];

const state = {
  hearts: 5,
  maxHearts: 5,
  xp: 350,
  xpGoal: 1000,
  streak: 3
};

const completedLessons = new Set();

function init() {
  renderHome();
  renderVocabPage();
  updateTopbar();
  document.getElementById('navHome').addEventListener('click', () => showTab('home'));
  document.getElementById('navVocab').addEventListener('click', () => showTab('vocab'));
  document.getElementById('navProfile').addEventListener('click', () => showTab('profile'));
  document.getElementById('btnDemoReset').addEventListener('click', resetDemo);
  document.getElementById('btnCloseLesson').addEventListener('click', goHome);
  document.getElementById('btnGoHomeFromComplete').addEventListener('click', goHome);
  document.getElementById('btnRepeatLesson').addEventListener('click', repeatLesson);
  document.getElementById('btnGoHomeFromNoHearts').addEventListener('click', goHome);
}

function resetDemo() {
  state.hearts = 5;
  state.xp = 350;
  state.streak = 3;
  completedLessons.clear();
  updateTopbar();
  renderHome();
  showScreen('home');
  showTab('home');
}

function updateTopbar() {
  document.getElementById('streakCount').textContent = state.streak;
  document.getElementById('xpCount').textContent = state.xp;
  document.getElementById('heartCount').textContent = state.hearts;
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
}

function showTab(tab) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('nav' + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add('active');
  if (tab === 'home') showScreen('home');
  if (tab === 'vocab') showScreen('vocab');
  if (tab === 'profile') showScreen('profile');
}

/* ---------- HOME / PATH RENDERING ---------- */

function renderHome() {
  const path = document.getElementById('lessonPath');
  const ids = Object.keys(LESSONS);
  path.innerHTML = '';

  ids.forEach((id, i) => {
    const lesson = LESSONS[id];
    const done = completedLessons.has(id);
    const isFirst = i === 0;
    const prevDone = i === 0 || completedLessons.has(ids[i - 1]);
    const locked = !done && !prevDone && !isFirst;
    const stateClass = locked ? 'locked' : (done ? 'done' : 'active');
    const icon = locked ? '🔒' : lesson.emoji;

    const row = document.createElement('div');
    row.className = 'path-row';

    const btn = document.createElement('button');
    btn.className = 'lesson-node';
    btn.disabled = locked;
    btn.innerHTML = (done ? '<span class="crown">👑</span>' : '') +
      `<div class="node-btn ${stateClass}">${icon}</div>` +
      `<div class="node-label">${lesson.title}</div>`;

    if (!locked) {
      btn.addEventListener('click', () => startLesson(id));
    }

    row.appendChild(btn);
    path.appendChild(row);
  });

  document.getElementById('heroXpBar').style.width = Math.min((state.xp / state.xpGoal) * 100, 100) + '%';
  document.getElementById('heroXpLabel').textContent = `${state.xp} / ${state.xpGoal} XP`;
}

function renderVocabPage() {
  const wrap = document.getElementById('vocabList');
  wrap.innerHTML = '';
  QUICK_VOCAB.forEach(v => {
    const card = document.createElement('div');
    card.className = 'vocab-card';
    card.innerHTML = `
      <div class="vocab-icon">${v.icon}</div>
      <div>
        <div class="vocab-sunda">${v.sunda}</div>
        <div class="vocab-indo">${v.indo}</div>
      </div>
      <div class="vocab-tag">${v.tag}</div>`;
    wrap.appendChild(card);
  });
}

/* ---------- LESSON FLOW ---------- */

function startLesson(id) {
  if (state.hearts <= 0) {
    showNoHearts();
    return;
  }
  currentLessonId = id;
  activeQuestions = LESSONS[id].questions;
  curQ = 0;
  correctCount = 0;
  showScreen('lesson');
  renderQuestion();
  updateLessonProgress();
}

function showNoHearts() {
  showScreen('noHearts');
}

function goHome() {
  hideFeedback();
  renderHome();
  showScreen('home');
}

function updateLessonProgress() {
  const pct = (curQ / activeQuestions.length) * 100;
  document.getElementById('lessonProgress').style.width = pct + '%';
  document.getElementById('lessonHearts').textContent = state.hearts;
}

function renderQuestion() {
  const q = activeQuestions[curQ];
  const area = document.getElementById('questionArea');
  placed = [];
  area.innerHTML = '';

  if (q.type === 'mc') {
    area.innerHTML = `
      <div class="question-type">Pilih Jawaban</div>
      <div class="question-text">${q.q}</div>
      <div class="word-display">${q.emoji} ${q.word}</div>
      <div class="word-latin">${q.latin || ''}</div>
      <div class="choices" id="choices"></div>`;

    const choicesWrap = document.getElementById('choices');
    q.choices.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = c;
      btn.addEventListener('click', () => checkMC(btn, c, q.answer));
      choicesWrap.appendChild(btn);
    });

  } else if (q.type === 'type') {
    area.innerHTML = `
      <div class="question-type">Tulis Jawabannya</div>
      <div class="question-text">${q.q}</div>
      <div class="word-display">${q.emoji} ${q.prompt}</div>
      <div class="word-latin">${q.hint}</div>
      <div class="input-wrap">
        <input class="type-input" id="typeInput" placeholder="Ketik jawaban di sini..." autocomplete="off" />
      </div>
      <button class="btn-primary" id="checkTypeBtn">Periksa</button>`;

    document.getElementById('checkTypeBtn').addEventListener('click', checkType);
    setTimeout(() => {
      const el = document.getElementById('typeInput');
      if (el) {
        el.focus();
        el.addEventListener('keydown', e => { if (e.key === 'Enter') checkType(); });
      }
    }, 50);

  } else if (q.type === 'bank') {
    area.innerHTML = `
      <div class="question-type">Susun Kalimat</div>
      <div class="question-text">${q.q}</div>
      <div class="word-display small">${q.emoji} ${q.prompt}</div>
      <div class="bank-hint">Ketuk kata untuk menempatkan</div>
      <div class="word-bank" id="wordBank"><span class="bank-placeholder">Letakkan kata di sini...</span></div>
      <div class="word-chips" id="wordChips"></div>
      <button class="btn-primary" id="checkBankBtn">Periksa</button>`;

    const chipsWrap = document.getElementById('wordChips');
    q.words.forEach((w, i) => {
      const chip = document.createElement('button');
      chip.className = 'chip';
      chip.id = 'chip' + i;
      chip.textContent = w;
      chip.addEventListener('click', () => placeWord(w, i));
      chipsWrap.appendChild(chip);
    });

    document.getElementById('checkBankBtn').addEventListener('click', () => checkBank(q.answer));
  }
}

function placeWord(w, idx) {
  const chip = document.getElementById('chip' + idx);
  if (chip.classList.contains('placed')) return;
  chip.classList.add('placed');
  placed.push({ w, idx });
  const bank = document.getElementById('wordBank');
  if (bank.querySelector('.bank-placeholder')) bank.innerHTML = '';
  const el = document.createElement('button');
  el.className = 'chip placed';
  el.textContent = w;
  el.addEventListener('click', () => {
    el.remove();
    chip.classList.remove('placed');
    placed = placed.filter(p => p.idx !== idx);
    if (document.getElementById('wordBank').children.length === 0) {
      document.getElementById('wordBank').innerHTML = '<span class="bank-placeholder">Letakkan kata di sini...</span>';
    }
  });
  bank.appendChild(el);
}

function checkBank(answerArr) {
  const userAns = placed.map(p => p.w);
  const correct = answerArr.length === userAns.length && answerArr.every((a, i) => a === userAns[i]);
  if (correct) {
    showFeedback(true, 'Leres pisan! 🎉', 'Susunan kalimatnya benar!');
    correctCount++;
    addXP(10);
  } else {
    showFeedback(false, 'Salah 😅', 'Jawaban benar: ' + answerArr.join(' '));
    loseHeart();
  }
}

function checkMC(btn, choice, answer) {
  document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);
  if (choice === answer) {
    btn.classList.add('correct');
    showFeedback(true, 'Leres pisan! 🎉', 'Jawaban yang benar!');
    correctCount++;
    addXP(10);
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.choice-btn').forEach(b => { if (b.textContent === answer) b.classList.add('correct'); });
    showFeedback(false, 'Salah 😅', 'Jawaban benar: ' + answer);
    loseHeart();
  }
}

function checkType() {
  const input = document.getElementById('typeInput');
  const val = input.value.trim();
  const q = activeQuestions[curQ];
  const correct = val.toLowerCase() === q.answer.toLowerCase();
  input.disabled = true;
  document.getElementById('checkTypeBtn').disabled = true;
  if (correct) {
    input.classList.add('correct');
    showFeedback(true, 'Leres pisan! 🎉', 'Ejaan sempurna!');
    correctCount++;
    addXP(10);
  } else {
    input.classList.add('wrong');
    showFeedback(false, 'Salah 😅', 'Jawaban benar: ' + q.answer);
    loseHeart();
  }
}

function loseHeart() {
  state.hearts = Math.max(0, state.hearts - 1);
  updateTopbar();
  document.getElementById('lessonHearts').textContent = state.hearts;
}

function addXP(n) {
  state.xp += n;
}

function showFeedback(correct, msg, sub) {
  const fb = document.getElementById('feedbackBanner');
  fb.className = 'feedback ' + (correct ? 'correct' : 'wrong');
  document.getElementById('feedbackMsg').textContent = msg;
  document.getElementById('feedbackSub').textContent = sub;
  const btn = document.getElementById('btnContinue');
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  if (!correct && state.hearts <= 0) {
    newBtn.textContent = 'Selesai';
    newBtn.addEventListener('click', () => { hideFeedback(); showNoHearts(); });
  } else {
    newBtn.textContent = 'Teraskeun';
    newBtn.addEventListener('click', nextQuestion);
  }
  setTimeout(() => fb.classList.add('show'), 10);
}

function hideFeedback() {
  document.getElementById('feedbackBanner').classList.remove('show');
}

function nextQuestion() {
  hideFeedback();
  curQ++;
  if (curQ >= activeQuestions.length) {
    finishLesson();
  } else {
    updateLessonProgress();
    setTimeout(renderQuestion, 200);
  }
}

function finishLesson() {
  completedLessons.add(currentLessonId);
  showScreen('complete');
  const acc = Math.round((correctCount / activeQuestions.length) * 100);
  const earned = correctCount * 10;
  document.getElementById('finalXP').textContent = '+' + earned;
  document.getElementById('finalAcc').textContent = acc + '%';
  state.streak++;
  document.getElementById('finalStreak').textContent = state.streak;
  updateTopbar();
}

function repeatLesson() {
  startLesson(currentLessonId);
}

document.addEventListener('DOMContentLoaded', init);
