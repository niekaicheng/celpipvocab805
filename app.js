// =========================================================================
// CELPIP 语境阅读与词汇闯关 — 核心交互与功能引擎 (app.js)
// 依赖：content.js 提供的 PASSAGES 与 EXTRA_SENTENCES
// =========================================================================

window.CELPIP_CONTENT = window.CELPIP_CONTENT || {};
if (!window.CELPIP_CONTENT.PASSAGES) window.CELPIP_CONTENT.PASSAGES = [];
if (!window.CELPIP_CONTENT.EXTRA_SENTENCES) window.CELPIP_CONTENT.EXTRA_SENTENCES = {};
const STORAGE_KEY = 'celpip_reading_mastered_v1';
const GAME_STATS_KEY = 'celpip_vocab_game_stats_v1';

let masteredSet = new Set();
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) masteredSet = new Set(JSON.parse(saved));
} catch (e) { }

let gameStats = {
  bestStreak: 0,
  totalCorrect: 0,
  totalAnswered: 0
};
try {
  const savedStats = localStorage.getItem(GAME_STATS_KEY);
  if (savedStats) gameStats = { ...gameStats, ...JSON.parse(savedStats) };
} catch (e) { }

let state = {
  mode: 'read', // 'read' | 'game'
  activeTab: 'p1',
  accent: 'en-US',
  rate: 1.0,
  hideMeanings: false,
  showTranslation: false,
  speakingId: null
};

// 全文朗读状态管理
let fullReadState = {
  status: 'idle', // 'idle' | 'playing' | 'paused'
  sentences: [],  // [{ text, idx }]
  currentIdx: 0
};

// 词汇闯关状态管理（语境盲填 + 听音辨词）
let gameAutoSpeakTimer = null;

function clearGameAutoSpeakTimer() {
  if (gameAutoSpeakTimer !== null) {
    clearTimeout(gameAutoSpeakTimer);
    gameAutoSpeakTimer = null;
  }
}

function scheduleGameAutoSpeak(fn, delayMs) {
  clearGameAutoSpeakTimer();
  gameAutoSpeakTimer = setTimeout(() => {
    gameAutoSpeakTimer = null;
    try {
      fn();
    } catch (err) {
      console.warn('Auto speak skipped:', err);
    }
  }, delayMs);
}

let gameState = {
  subType: 'mixed',      // 'mixed' | 'cloze' | 'listen'
  scope: 'unmastered',   // 'unmastered' | 'passage' | 'all'
  questions: [],         // 题目队列
  currentIndex: 0,
  score: 0,
  streak: 0,
  correctCount: 0,
  answered: false,
  selectedOption: null,
  isCorrect: false,
  retryQueue: [],        // 答错词加入本轮巩固队列
  completed: false
};

let voices = [];
function loadVoices() {
  if ('speechSynthesis' in window) {
    voices = window.speechSynthesis.getVoices();
  }
}
if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function getPreferredVoice() {
  const langNorm = state.accent.toLowerCase();
  return voices.find(v => v.lang.toLowerCase() === langNorm && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Enhanced') || v.name.includes('Premium') || v.name.includes('Siri'))) ||
    voices.find(v => v.lang.toLowerCase() === langNorm) ||
    voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(langNorm.split('-')[0])) ||
    voices.find(v => v.lang.toLowerCase().startsWith('en'));
}

// =========================================================================
// 句子级配图切换与自动降级逻辑
// =========================================================================
function getPassageNumber() {
  return state.activeTab.replace('p', '');
}

function getSentenceImageSrc(sentIdx) {
  const pNum = getPassageNumber();
  return `images/passage_${pNum}_s${sentIdx + 1}.jpg`;
}

function getFallbackImageSrc() {
  const pNum = getPassageNumber();
  return `images/passage_${pNum}.jpg`;
}

function handleHeroImageError(img) {
  const stage = img.dataset.stage || 'sentence';
  if (stage === 'sentence') {
    img.dataset.stage = 'passage';
    img.src = getFallbackImageSrc();
  } else {
    if (img.parentElement) img.parentElement.style.display = 'none';
  }
}

function updatePassageImage(sentIdx) {
  const img = document.getElementById('passage-hero-img');
  const wrap = document.getElementById('passage-hero-wrap');
  const badge = document.getElementById('hero-img-badge');
  if (!img || !wrap) return;

  const total = fullReadState.sentences.length;
  if (badge) {
    badge.textContent = total > 0
      ? `配图 · 第 ${sentIdx + 1} / ${total} 句`
      : '文章配图';
  }

  const targetSrc = getSentenceImageSrc(sentIdx);
  if (img.getAttribute('src') === targetSrc && wrap.style.display !== 'none') return;

  wrap.style.display = 'block';
  img.style.opacity = '0.35';
  img.dataset.stage = 'sentence';
  img.onload = () => { img.style.opacity = '1'; };
  img.src = targetSrc;
}

function preloadPassageImages() {
  const total = fullReadState.sentences.length;
  for (let i = 0; i < total; i++) {
    const preImg = new Image();
    preImg.src = getSentenceImageSrc(i);
  }
}

// =========================================================================
// 语音朗读逻辑（支持单词、整句、听音辨词）
// =========================================================================
function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function speakFromButton(btn) {
  if (!btn) return;
  const text = btn.getAttribute('data-text') || '';
  const id = btn.getAttribute('data-speak-id') || null;
  speak(text, id);
}

function speak(text, btnId = null, customRate = null) {
  if (!('speechSynthesis' in window) || !text) return;
  const wasSameBtn = btnId && state.speakingId === btnId;
  stopSpeech(false);
  if (wasSameBtn) {
    state.speakingId = null;
    updateSpeakingUI();
    return;
  }
  state.speakingId = btnId;
  updateSpeakingUI();

  setTimeout(() => {
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = state.accent;
    utt.rate = customRate !== null ? customRate : state.rate;
    const preferred = getPreferredVoice();
    if (preferred) utt.voice = preferred;
    utt.onend = () => { state.speakingId = null; updateSpeakingUI(); };
    utt.onerror = () => { state.speakingId = null; updateSpeakingUI(); };
    window.speechSynthesis.speak(utt);
  }, 40);
}

function jumpToSentence(sentIdx) {
  if (!('speechSynthesis' in window)) return;
  if (sentIdx < 0 || sentIdx >= fullReadState.sentences.length) return;

  if (fullReadState.status === 'playing') {
    fullReadState.status = 'paused';
    window.speechSynthesis.cancel();
  } else {
    window.speechSynthesis.cancel();
  }
  state.speakingId = null;
  updateSpeakingUI();

  fullReadState.status = 'playing';
  fullReadState.currentIdx = sentIdx;
  speakSentenceAt(sentIdx);
  updateFullReadButtons();
}

function toggleFullRead() {
  if (!('speechSynthesis' in window)) return;

  if (fullReadState.status === 'idle') {
    window.speechSynthesis.cancel();
    state.speakingId = null;
    fullReadState.status = 'playing';
    fullReadState.currentIdx = 0;
    speakSentenceAt(0);
  } else if (fullReadState.status === 'playing') {
    fullReadState.status = 'paused';
    window.speechSynthesis.cancel();
  } else if (fullReadState.status === 'paused') {
    fullReadState.status = 'playing';
    speakSentenceAt(fullReadState.currentIdx);
  }
  updateFullReadButtons();
}

function speakSentenceAt(idx) {
  if (fullReadState.status !== 'playing' || idx >= fullReadState.sentences.length) {
    stopSpeech();
    return;
  }

  fullReadState.currentIdx = idx;
  const sentObj = fullReadState.sentences[idx];
  highlightSentenceUI(idx);
  updatePassageImage(idx);
  updateFullReadButtons();

  const utt = new SpeechSynthesisUtterance(sentObj.text);
  utt.lang = state.accent;
  utt.rate = state.rate;
  const preferred = getPreferredVoice();
  if (preferred) utt.voice = preferred;

  utt.onboundary = (event) => {
    if (event.name === 'word') {
      highlightWordByCharIndex(idx, event.charIndex);
    }
  };

  utt.onend = () => {
    if (fullReadState.status === 'playing') {
      speakSentenceAt(idx + 1);
    }
  };

  utt.onerror = () => {
    if (fullReadState.status === 'playing') {
      stopSpeech();
    }
  };

  window.speechSynthesis.speak(utt);
}

function highlightSentenceUI(sentIdx) {
  document.querySelectorAll('.sentence-span').forEach(el => el.classList.remove('sentence-active'));
  document.querySelectorAll('.word-span').forEach(el => el.classList.remove('word-speaking'));

  const target = document.querySelector(`.sentence-span[data-sent-idx="${sentIdx}"]`);
  if (target) {
    target.classList.add('sentence-active');
    target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function highlightWordByCharIndex(sentIdx, charIndex) {
  const sentEl = document.querySelector(`.sentence-span[data-sent-idx="${sentIdx}"]`);
  if (!sentEl) return;

  sentEl.querySelectorAll('.word-span').forEach(el => el.classList.remove('word-speaking'));
  const words = sentEl.querySelectorAll('.word-span');
  for (const w of words) {
    const start = parseInt(w.dataset.start, 10);
    const end = parseInt(w.dataset.end, 10);
    if (charIndex >= start && charIndex < end) {
      w.classList.add('word-speaking');
      break;
    }
  }
}

function stopSpeech(resetImage = true) {
  clearGameAutoSpeakTimer();
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch (err) {
    console.warn('Speech cancel skipped:', err);
  }
  state.speakingId = null;
  fullReadState.status = 'idle';
  fullReadState.currentIdx = 0;
  document.querySelectorAll('.sentence-span').forEach(el => el.classList.remove('sentence-active'));
  document.querySelectorAll('.word-span').forEach(el => el.classList.remove('word-speaking'));
  if (resetImage) updatePassageImage(0);
  updateSpeakingUI();
  updateFullReadButtons();
}

function prevSentence() {
  if (!('speechSynthesis' in window)) return;
  if (fullReadState.status === 'idle' || fullReadState.currentIdx <= 0) return;

  const targetIdx = fullReadState.currentIdx - 1;
  fullReadState.currentIdx = targetIdx;

  if (fullReadState.status === 'playing') {
    fullReadState.status = 'paused';
    window.speechSynthesis.cancel();
    fullReadState.status = 'playing';
    speakSentenceAt(targetIdx);
  } else if (fullReadState.status === 'paused') {
    highlightSentenceUI(targetIdx);
    updatePassageImage(targetIdx);
  }
  updateFullReadButtons();
}

function updateFullReadButtons() {
  const playBtn = document.getElementById('full-read-btn');
  const stopBtn = document.getElementById('full-stop-btn');
  const prevBtn = document.getElementById('prev-sent-btn');
  const progEl = document.getElementById('sent-progress');
  if (!playBtn || !stopBtn) return;

  if (progEl) {
    if (fullReadState.status === 'idle' || fullReadState.sentences.length === 0) {
      progEl.textContent = '';
    } else {
      progEl.textContent = `第 ${fullReadState.currentIdx + 1} / ${fullReadState.sentences.length} 句`;
    }
  }

  if (prevBtn) {
    const canPrev = fullReadState.status !== 'idle' && fullReadState.currentIdx > 0;
    prevBtn.disabled = !canPrev;
    prevBtn.className = canPrev
      ? 'px-3 py-2 rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 text-xs font-semibold transition-all'
      : 'px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-semibold cursor-not-allowed transition-all';
  }

  if (fullReadState.status === 'idle') {
    playBtn.innerHTML = '<span>🔊 朗读全文 <kbd class="ml-1 px-1.5 py-0.5 text-[10px] bg-indigo-500/50 rounded">空格</kbd></span>';
    playBtn.className = 'px-3.5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5';
    stopBtn.disabled = true;
    stopBtn.className = 'px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-semibold cursor-not-allowed transition-all';
  } else if (fullReadState.status === 'playing') {
    playBtn.innerHTML = '<span>⏸ 暂停 <kbd class="ml-1 px-1.5 py-0.5 text-[10px] bg-amber-600/50 rounded">空格</kbd></span>';
    playBtn.className = 'px-3.5 py-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5';
    stopBtn.disabled = false;
    stopBtn.className = 'px-3 py-2 rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 text-xs font-semibold transition-all';
  } else if (fullReadState.status === 'paused') {
    playBtn.innerHTML = '<span>▶ 继续 <kbd class="ml-1 px-1.5 py-0.5 text-[10px] bg-emerald-700/50 rounded">空格</kbd></span>';
    playBtn.className = 'px-3.5 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5';
    stopBtn.disabled = false;
    stopBtn.className = 'px-3 py-2 rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300 text-xs font-semibold transition-all';
  }
}

function updateSpeakingUI() {
  document.querySelectorAll('[data-speak-id]').forEach(el => {
    if (el.dataset.speakId === state.speakingId) {
      el.classList.add('speaking-active');
    } else {
      el.classList.remove('speaking-active');
    }
  });
}

function setAccent(acc) {
  state.accent = acc;
  ['us', 'ca', 'gb'].forEach(k => {
    const btn = document.getElementById('acc-' + k);
    const active = (k === 'us' && acc === 'en-US') || (k === 'ca' && acc === 'en-CA') || (k === 'gb' && acc === 'en-GB');
    btn.className = active
      ? 'px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-indigo-600 shadow-sm'
      : 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900';
  });
}

function setRate(r) {
  state.rate = r;
  const map = { '075': 0.75, '1': 1.0, '12': 1.2 };
  Object.entries(map).forEach(([k, val]) => {
    const btn = document.getElementById('rate-' + k);
    btn.className = val === r
      ? 'px-2 py-1 rounded-lg text-xs font-semibold bg-white text-indigo-600 shadow-sm'
      : 'px-2 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900';
  });
}

function toggleTranslation() {
  state.showTranslation = !state.showTranslation;
  const btn = document.getElementById('toggle-trans-btn');
  btn.textContent = state.showTranslation ? '隐藏全文翻译' : '显示全文翻译';
  btn.className = state.showTranslation
    ? 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white shadow-sm'
    : 'px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
  if (state.mode === 'read') renderPassage();
}

function toggleHideMeanings() {
  state.hideMeanings = !state.hideMeanings;
  const btn = document.getElementById('toggle-hide-btn');
  btn.textContent = state.hideMeanings ? '显示中文释义' : '隐藏中文释义';
  btn.className = state.hideMeanings
    ? 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-sm'
    : 'px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
  if (state.mode === 'read') renderPassage();
}

function toggleMastered(wordKey, rerenderView = true) {
  if (masteredSet.has(wordKey)) masteredSet.delete(wordKey);
  else masteredSet.add(wordKey);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredSet])); } catch (e) { }
  updateProgress();
  if (rerenderView) {
    if (state.mode === 'read') renderPassage();
    else renderGame();
  }
}

function markWordMasteredDirect(wordKey) {
  masteredSet.add(wordKey);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredSet])); } catch (e) { }
  updateProgress();
  renderGame();
}

function updateProgress() {
  const total = PASSAGES.reduce((acc, p) => acc + p.vocab.length, 0);
  document.getElementById('progress-text').textContent = `${masteredSet.size} / ${total}`;
}

function showWordToast(word, meaning) {
  document.getElementById('toast-word').textContent = word;
  document.getElementById('toast-meaning').textContent = meaning;
  document.getElementById('word-toast').classList.remove('hidden');
  speak(word);
}

// =========================================================================
// 句子拆分与高亮逻辑
// =========================================================================
function splitIntoSentences(text) {
  const DOT = '\uE000';
  let masked = text
    .replace(/\b(?:[A-Za-z]{1,2}\.){2,}/g, m => m.replace(/\./g, DOT))
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|Mt|vs|etc|Inc|Ltd|Co|Corp|No|Fig|Vol|Capt|Col|Gen|Gov|Rev|Hon|Pres|Rep|Sen|Sgt|Lt|Maj|Dept|Est|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\./gi, `$1${DOT}`)
    .replace(/\b([A-Z])\.(?=\s+[A-Z])/g, `$1${DOT}`)
    .replace(/(\d)\.(\d)/g, `$1${DOT}$2`);

  const raw = masked.match(/[^.!?]+[.!?]+["'”’)]*|.+$/g) || [masked];
  return raw.map(s => s.replaceAll(DOT, '.'));
}

function buildInteractiveParagraph(paraText, vocabList, startSentIdx) {
  const sortedVocab = [...vocabList].sort((a, b) => b.word.length - a.word.length);
  const rawSentences = splitIntoSentences(paraText);
  const sentences = [];
  let currentSentIdx = startSentIdx;

  const htmlParts = rawSentences.map(rawSent => {
    const trimmed = rawSent.trim();
    if (!trimmed) return rawSent;

    const leadingSpace = rawSent.match(/^\s*/)[0];
    const trailingSpace = rawSent.match(/\s*$/)[0];
    sentences.push({ text: trimmed, idx: currentSentIdx });

    let cursor = 0;

    const matches = [];
    sortedVocab.forEach(v => {
      const escaped = v.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b(${escaped})\\b`, 'gi');
      let m;
      while ((m = regex.exec(trimmed)) !== null) {
        const overlap = matches.some(existing => !(m.index + m[0].length <= existing.start || m.index >= existing.end));
        if (!overlap) {
          matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], meaning: v.meaning });
        }
      }
    });
    matches.sort((a, b) => a.start - b.start);

    const wrapPlainWords = (str, offset) => {
      return str.replace(/[A-Za-z0-9'’-]+/g, (word, pos) => {
        const absStart = offset + pos;
        const absEnd = absStart + word.length;
        return `<span class="word-span" data-start="${absStart}" data-end="${absEnd}">${word}</span>`;
      });
    };

    let sentHTML = '';
    matches.forEach(m => {
      if (m.start > cursor) {
        sentHTML += wrapPlainWords(trimmed.slice(cursor, m.start), cursor);
      }
      const safeMeaning = m.meaning.replace(/'/g, "\\'");
      const safeMatch = m.text.replace(/'/g, "\\'");
      sentHTML += `<span class="vocab-highlight word-span" data-start="${m.start}" data-end="${m.end}" onclick="event.stopPropagation(); showWordToast('${safeMatch}', '${safeMeaning}')">${m.text}</span>`;
      cursor = m.end;
    });
    if (cursor < trimmed.length) {
      sentHTML += wrapPlainWords(trimmed.slice(cursor), cursor);
    }

    const result = `${leadingSpace}<span class="sentence-span" data-sent-idx="${currentSentIdx}" onclick="jumpToSentence(${currentSentIdx})" title="点击从第 ${currentSentIdx + 1} 句开始朗读并切换配图">${sentHTML}</span>${trailingSpace}`;
    currentSentIdx++;
    return result;
  });

  return {
    html: htmlParts.join(''),
    sentences,
    nextSentIdx: currentSentIdx
  };
}

function getInitialPassageId() {
  const hashId = window.location.hash.replace('#', '').trim().toLowerCase();
  const queryId = (new URLSearchParams(window.location.search).get('p') || '').trim().toLowerCase();
  const targetId = hashId || queryId;
  return PASSAGES.some(p => p.id === targetId) ? targetId : 'p1';
}

function setAppMode(newMode) {
  if (newMode !== 'read' && newMode !== 'game') return;
  stopSpeech();
  document.getElementById('word-toast').classList.add('hidden');
  state.mode = newMode;

  const readBtn = document.getElementById('mode-read-btn');
  const gameBtn = document.getElementById('mode-game-btn');
  const passageEl = document.getElementById('passage-container');
  const gameEl = document.getElementById('game-container');

  if (newMode === 'read') {
    readBtn.className = 'px-3 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white shadow-sm transition-all';
    gameBtn.className = 'px-3 py-1 rounded-lg text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all';
    passageEl.classList.remove('hidden');
    gameEl.classList.add('hidden');
    renderPassage();
  } else {
    gameBtn.className = 'px-3 py-1 rounded-lg text-xs font-bold bg-indigo-600 text-white shadow-sm transition-all';
    readBtn.className = 'px-3 py-1 rounded-lg text-xs font-bold text-indigo-700 hover:bg-indigo-100 transition-all';
    passageEl.classList.add('hidden');
    gameEl.classList.remove('hidden');
    startGameSession();
  }
}

function selectPassage(passageId) {
  if (!PASSAGES.some(p => p.id === passageId)) return;
  stopSpeech();
  state.activeTab = passageId;

  if (window.location.hash !== `#${passageId}`) {
    history.replaceState(null, '', `#${passageId}`);
  }

  renderTabs();
  renderPassage();
  preloadPassageImages();

  if (state.mode === 'game') {
    startGameSession();
  }

  const activeBtn = document.querySelector(`#passage-tabs button[data-id="${passageId}"]`);
  if (activeBtn) {
    activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTabs() {
  const container = document.getElementById('passage-tabs');
  container.innerHTML = PASSAGES.map(p => {
    const active = p.id === state.activeTab;
    return `<button data-id="${p.id}" onclick="selectPassage('${p.id}')" class="shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }">${p.tab}</button>`;
  }).join('');
}

function renderPassage() {
  const p = PASSAGES.find(x => x.id === state.activeTab);
  let sentIdxCounter = 0;
  let allSentences = [];

  const paragraphsHTML = p.paragraphs.map((para, idx) => {
    const built = buildInteractiveParagraph(para, p.vocab, sentIdxCounter);
    sentIdxCounter = built.nextSentIdx;
    allSentences = allSentences.concat(built.sentences);

    const transText = (p.translations && p.translations[idx]) ? p.translations[idx] : '';
    const transBlock = (state.showTranslation && transText)
      ? `<p class="mt-2 text-xs sm:text-sm text-slate-600 bg-slate-50 border-l-4 border-emerald-400 px-3.5 py-2.5 rounded-r-xl leading-relaxed">${transText}</p>`
      : '';
    return `<div><p class="text-slate-700 leading-relaxed text-[15px] sm:text-base">${built.html}</p>${transBlock}</div>`;
  }).join('');

  fullReadState.sentences = allSentences;

  const activeSentIdx = (fullReadState.status !== 'idle' && fullReadState.currentIdx < allSentences.length)
    ? fullReadState.currentIdx
    : 0;

  const vocabHTML = p.vocab.map(v => {
    const key = `${p.id}:${v.word}`;
    const isMastered = masteredSet.has(key);
    const safeW = v.word.replace(/'/g, "\\'");
    return `
      <div class="p-3 rounded-xl border ${isMastered ? 'bg-emerald-50/40 border-emerald-200' : 'bg-white border-slate-200'} flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="font-bold text-sm text-slate-900 truncate">${v.word}</div>
          <div class="text-xs text-slate-600 mt-0.5 ${state.hideMeanings ? 'meaning-hidden' : ''}">${v.meaning}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button data-speak-id="v-${key}" onclick="speak('${safeW}', 'v-${key}')" class="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition-all">🔊</button>
          <button onclick="toggleMastered('${key}')" class="px-2 py-1 rounded-lg text-xs font-semibold transition-all ${isMastered ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
      }">${isMastered ? '✓' : '掌握'}</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('passage-container').innerHTML = `
    <section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-5">
      <div class="pb-4 border-b border-slate-100">
        <h2 class="text-xl font-bold text-slate-900">${p.title}</h2>
        <p class="text-xs text-slate-500 mt-0.5">${p.subtitle}</p>
      </div>

      <div id="passage-hero-wrap" class="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
        <img id="passage-hero-img" data-stage="sentence" src="${getSentenceImageSrc(activeSentIdx)}" alt="${p.title}" class="w-full h-auto block" onerror="handleHeroImageError(this)" />
        <span id="hero-img-badge" class="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-900/70 text-white text-[11px] font-medium backdrop-blur-sm">
          配图 · 第 ${activeSentIdx + 1} / ${allSentences.length} 句
        </span>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1 pb-2 border-b border-slate-100">
        <div class="flex items-center gap-2">
          <button id="prev-sent-btn" onclick="prevSentence()" disabled class="px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-semibold cursor-not-allowed transition-all">
            ⏮ 上一句
          </button>
          <button id="full-read-btn" onclick="toggleFullRead()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5">
            <span>🔊 朗读全文 <kbd class="ml-1 px-1.5 py-0.5 text-[10px] bg-indigo-500/50 rounded">空格</kbd></span>
          </button>
          <button id="full-stop-btn" onclick="stopSpeech()" disabled class="px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-semibold cursor-not-allowed transition-all">
            ⏹ 停止
          </button>
        </div>
        <span id="sent-progress" class="text-xs text-slate-400 font-medium"></span>
      </div>

      <div class="space-y-4">
        ${paragraphsHTML}
      </div>
    </section>

    <section class="space-y-3">
      <h3 class="text-sm font-bold text-slate-700 px-1">本篇核心词汇 (${p.vocab.length} 词)</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${vocabHTML}
      </div>
    </section>
  `;

  if (fullReadState.status !== 'idle') {
    highlightSentenceUI(activeSentIdx);
  }
  updateFullReadButtons();
}

// =========================================================================
// 词汇闯关游戏引擎（语境盲填 + 听音辨词）
// =========================================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// =========================================================================
// 1. 专属非原文例句库（可按 "单词小写": ["例句A", "例句B"] 随时扩充）
// =========================================================================


// =========================================================================
// 2. 为全库所有 804 个词稳定构建【3 组例句】（1 句原文 + 2 句拓展场景）
// =========================================================================
function generateFallbackExamples(word) {
  const lower = word.toLowerCase();
  const templates = [
    `During the quarterly town hall, the coordinator highlighted ${word} as a decisive factor in the department's long-term plan.`,
    `In everyday workplace discussions, a clear understanding of ${word} helps colleagues align their expectations smoothly.`,
    `Local residents carefully evaluated ${word} before casting their votes on the neighborhood's five-year proposal.`,
    `The instructor illustrated ${word} through practical case studies drawn from everyday Canadian life.`
  ];
  let hash = 0;
  for (let i = 0; i < lower.length; i++) {
    hash = (hash * 31 + lower.charCodeAt(i)) >>> 0;
  }
  const first = templates[hash % templates.length];
  const second = templates[(hash + 1) % templates.length];
  return [first, second];
}

function buildThreeSentenceSet(word, meaning, matchedSentences, fallbackSentence) {
  const list = [];
  const seen = new Set();

  const addUnique = (text, sourceLabel, isExtra) => {
    const trimmed = (text || '').trim();
    if (!trimmed || seen.has(trimmed.toLowerCase())) return;
    seen.add(trimmed.toLowerCase());
    list.push({ text: trimmed, sourceLabel, isExtra });
  };

  // 第 1 组：优先放入文章原文例句
  if (matchedSentences && matchedSentences.length > 0) {
    addUnique(matchedSentences[0], '📖 文章原句', false);
  } else if (fallbackSentence) {
    addUnique(fallbackSentence, '📖 篇章语境', false);
  }

  // 第 2、3 组：优先放入专属非原文拓展例句
  const customExtras = EXTRA_SENTENCES[word.toLowerCase()] || [];
  customExtras.forEach(s => {
    if (list.length < 3) addUnique(s, '✨ 拓展例句', true);
  });

  // 若该词在原文中出现多次，也可补充原文第二句
  if (matchedSentences && matchedSentences.length > 1 && list.length < 3) {
    addUnique(matchedSentences[1], '📖 文章原句', false);
  }

  // 不足 3 组时，自动用多场景语境模板补满至 3 组
  const generated = generateFallbackExamples(word);
  generated.forEach(s => {
    if (list.length < 3) addUnique(s, '✨ 拓展例句', true);
  });

  return list.slice(0, 3);
}

function getAllVocabWithPassage() {
  const items = [];
  PASSAGES.forEach(p => {
    const allSents = p.paragraphs.flatMap(para => splitIntoSentences(para).map(s => s.trim()).filter(Boolean));
    p.vocab.forEach(v => {
      const escaped = v.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordRegex = new RegExp(`\\b${escaped}\\b`, 'i');
      const matchedSentences = allSents.filter(s => wordRegex.test(s));
      const primarySentence = matchedSentences[0] || allSents[0] || '';
      const sentenceSet = buildThreeSentenceSet(v.word, v.meaning, matchedSentences, primarySentence);

      items.push({
        key: `${p.id}:${v.word}`,
        passageId: p.id,
        passageTab: p.tab,
        word: v.word,
        meaning: v.meaning,
        sentence: primarySentence,
        sentenceSet
      });
    });
  });
  return items;
}

function pickSentenceFromSet(vocabItem, excludeText = '') {
  const set = vocabItem.sentenceSet || [];
  if (set.length === 0) {
    return { text: vocabItem.sentence || '', sourceLabel: '📖 文章原句', isExtra: false, index: 0 };
  }
  const candidates = set.map((item, index) => ({ ...item, index }));
  const filtered = excludeText
    ? candidates.filter(c => c.text.toLowerCase() !== excludeText.toLowerCase())
    : candidates;
  const pool = filtered.length > 0 ? filtered : candidates;
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildClozeSentence(sentence, targetWord) {
  if (!sentence) return `The speaker used the key term <span class="inline-block px-3 py-0.5 mx-1 rounded-lg bg-indigo-100 text-indigo-800 font-bold border-b-2 border-indigo-500">______</span> in context.`;
  const escaped = targetWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b(${escaped})\\b`, 'gi');
  const blankHtml = `<span class="inline-block min-w-[96px] text-center px-3 py-0.5 mx-1 rounded-lg bg-indigo-100 text-indigo-800 font-bold border-b-2 border-indigo-500">______</span>`;
  if (regex.test(sentence)) {
    return sentence.replace(regex, blankHtml);
  }
  return `${sentence} <span class="text-slate-400 text-xs">（目标词：${blankHtml}）</span>`;
}

function createQuestion(vocabItem, forcedType, fullPool) {
  let type = forcedType;
  if (type === 'mixed') {
    type = Math.random() < 0.55 ? 'cloze' : 'listen';
  }

  // 优先从同一篇章挑干扰项，不足再从全库补齐
  const samePassage = fullPool.filter(x => x.passageId === vocabItem.passageId && x.word.toLowerCase() !== vocabItem.word.toLowerCase());
  const otherPassage = fullPool.filter(x => x.passageId !== vocabItem.passageId && x.word.toLowerCase() !== vocabItem.word.toLowerCase());
  const distractors = [...shuffleArray(samePassage), ...shuffleArray(otherPassage)].slice(0, 3);

  const options = shuffleArray([vocabItem, ...distractors]);
  const picked = pickSentenceFromSet(vocabItem);

  if (type === 'cloze') {
    return {
      type: 'cloze',
      item: vocabItem,
      promptSentenceHtml: buildClozeSentence(picked.text, vocabItem.word),
      originalSentence: picked.text,
      sentenceSourceLabel: picked.sourceLabel,
      sentenceIndex: picked.index,
      isExtraSentence: picked.isExtra,
      options: options.map(o => ({
        label: o.word,
        sub: o.meaning,
        isCorrect: o.word.toLowerCase() === vocabItem.word.toLowerCase()
      })),
      isRetry: false
    };
  } else {
    // 听音辨词：播放目标单词发音，从 4 个中文释义中选出正确含义
    return {
      type: 'listen',
      item: vocabItem,
      promptSentenceHtml: '',
      originalSentence: picked.text,
      sentenceSourceLabel: picked.sourceLabel,
      sentenceIndex: picked.index,
      isExtraSentence: picked.isExtra,
      options: options.map(o => ({
        label: o.meaning,
        sub: o.word,
        isCorrect: o.word.toLowerCase() === vocabItem.word.toLowerCase()
      })),
      isRetry: false
    };
  }
}

function startGameSession() {
  stopSpeech();
  const allPool = getAllVocabWithPassage();
  const currentPassageItems = allPool.filter(x => x.passageId === state.activeTab);

  let candidatePool = [];
  if (gameState.scope === 'unmastered') {
    candidatePool = currentPassageItems.filter(x => !masteredSet.has(x.key));
    if (candidatePool.length < 4) {
      candidatePool = currentPassageItems;
    }
  } else if (gameState.scope === 'passage') {
    candidatePool = currentPassageItems;
  } else {
    const unmasteredGlobal = allPool.filter(x => !masteredSet.has(x.key));
    candidatePool = unmasteredGlobal.length >= 6 ? unmasteredGlobal : allPool;
  }

  const selected = shuffleArray(candidatePool).slice(0, 8);
  gameState.questions = selected.map(item => createQuestion(item, gameState.subType, allPool));
  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.streak = 0;
  gameState.correctCount = 0;
  gameState.answered = false;
  gameState.selectedOption = null;
  gameState.isCorrect = false;
  gameState.retryQueue = [];
  gameState.completed = false;

  renderGame();

  // 若首题是听音辨词，延迟一点点自动朗读方便听辨
  const firstQ = gameState.questions[0];
  if (firstQ && firstQ.type === 'listen') {
    scheduleGameAutoSpeak(() => playGameAudio(false), 260);
  }
}

function setGameSubType(subType) {
  gameState.subType = subType;
  startGameSession();
}

function setGameScope(scope) {
  gameState.scope = scope;
  startGameSession();
}

function playGameAudio(slow = false) {
  const q = gameState.questions[gameState.currentIndex];
  if (!q) return;
  const rate = slow ? Math.max(0.65, state.rate * 0.78) : state.rate;
  speak(q.item.word, 'game-audio-btn', rate);
}

function submitGameAnswer(optionIdx) {
  if (gameState.answered || gameState.completed) return;
  const q = gameState.questions[gameState.currentIndex];
  const chosen = q.options[optionIdx];
  if (!chosen) return;

  gameState.answered = true;
  gameState.selectedOption = optionIdx;
  gameState.isCorrect = !!chosen.isCorrect;
  gameStats.totalAnswered += 1;

  if (gameState.isCorrect) {
    gameState.streak += 1;
    gameState.correctCount += 1;
    const bonus = Math.min(gameState.streak - 1, 5) * 20;
    gameState.score += 100 + bonus;
    if (gameState.streak > gameStats.bestStreak) {
      gameStats.bestStreak = gameState.streak;
    }
    gameStats.totalCorrect += 1;
  } else {
    gameState.streak = 0;
    // 答错时自动从该词的 3 组例句中切换另一组新句子进行二次巩固
    const alt = pickSentenceFromSet(q.item, q.originalSentence);
    gameState.retryQueue.push({
      ...q,
      promptSentenceHtml: q.type === 'cloze' ? buildClozeSentence(alt.text, q.item.word) : '',
      originalSentence: alt.text,
      sentenceSourceLabel: alt.sourceLabel,
      sentenceIndex: alt.index,
      isExtraSentence: alt.isExtra,
      isRetry: true,
      options: shuffleArray(q.options)
    });
  }

  try {
    localStorage.setItem(GAME_STATS_KEY, JSON.stringify(gameStats));
  } catch (e) { }

  renderGame();

  // 答题后朗读正确单词，强化声音与词义绑定
  scheduleGameAutoSpeak(() => {
    speak(q.item.word, null, state.rate);
  }, 150);
}

function nextGameQuestion() {
  if (!gameState.answered) return;
  clearGameAutoSpeakTimer();
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch (err) {
    console.warn('Speech cancel on next question skipped:', err);
  }
  state.speakingId = null;

  if (gameState.currentIndex + 1 < gameState.questions.length) {
    gameState.currentIndex += 1;
  } else if (gameState.retryQueue.length > 0) {
    // 将本轮错题追加到队列末尾进行二次巩固
    const nextRetry = gameState.retryQueue.shift();
    gameState.questions.push(nextRetry);
    gameState.currentIndex += 1;
  } else {
    gameState.completed = true;
    renderGame();
    return;
  }

  gameState.answered = false;
  gameState.selectedOption = null;
  gameState.isCorrect = false;
  renderGame();

  const nextQ = gameState.questions[gameState.currentIndex];
  if (nextQ && nextQ.type === 'listen') {
    scheduleGameAutoSpeak(() => playGameAudio(false), 260);
  }
}

function renderGame() {
  const container = document.getElementById('game-container');
  try {
  const currentPassage = PASSAGES.find(p => p.id === state.activeTab) || PASSAGES[0];

  const subTypeTabs = [
    { id: 'mixed', label: '🔀 混合闯关' },
    { id: 'cloze', label: '✍️ 语境盲填' },
    { id: 'listen', label: '🎧 听音辨词' }
  ];

  const scopeTabs = [
    { id: 'unmastered', label: '本篇未掌握优先' },
    { id: 'passage', label: '本篇全部词汇' },
    { id: 'all', label: '全库随机抽查' }
  ];

  const topBarHtml = `
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4">
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="text-lg sm:text-xl font-bold text-slate-900">🎮 词汇闯关训练场</h2>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">${currentPassage.tab}</span>
          </div>
          <p class="text-xs text-slate-500 mt-1">每个单词配置 3 组不同语境例句随机出题，答错自动切换新例句进入本轮巩固队列。</p>
        </div>

        <div class="flex items-center gap-2 sm:gap-3 flex-wrap text-xs">
          <div class="bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1.5 rounded-xl font-bold">
            🔥 连击: ${gameState.streak} <span class="font-normal text-amber-600">(最高 ${gameStats.bestStreak})</span>
          </div>
          <div class="bg-indigo-50 border border-indigo-200 text-indigo-800 px-3 py-1.5 rounded-xl font-bold">
            ⭐ 得分: ${gameState.score}
          </div>
          <div class="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl font-semibold">
            累计正确: ${gameStats.totalCorrect} / ${gameStats.totalAnswered}
          </div>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-3 border-t border-slate-100">
        <div class="flex items-center gap-1.5 flex-wrap">
          ${subTypeTabs.map(t => {
            const active = gameState.subType === t.id;
            return `<button onclick="setGameSubType('${t.id}')" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }">${t.label}</button>`;
          }).join('')}
        </div>

        <div class="flex items-center gap-1.5 flex-wrap">
          ${scopeTabs.map(s => {
            const active = gameState.scope === s.id;
            return `<button onclick="setGameScope('${s.id}')" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              active ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }">${s.label}</button>`;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  if (gameState.completed || gameState.questions.length === 0) {
    const accuracy = gameState.answered || gameState.correctCount > 0
      ? Math.round((gameState.correctCount / Math.max(1, gameState.questions.length)) * 100)
      : 0;

    container.innerHTML = `
      <div class="space-y-5">
        ${topBarHtml}
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 text-center space-y-5">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-bold">🏆</div>
          <div class="space-y-1">
            <h3 class="text-xl font-bold text-slate-900">本轮词汇闯关完成！</h3>
            <p class="text-sm text-slate-500">你已经完成了本轮多语境盲填与听音辨词挑战，所有易错词也已换句重新巩固。</p>
          </div>

          <div class="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-xs text-slate-500">本轮得分</div>
              <div class="text-lg font-bold text-indigo-600 mt-0.5">${gameState.score}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-xs text-slate-500">最高连击</div>
              <div class="text-lg font-bold text-amber-600 mt-0.5">${gameState.streak}</div>
            </div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-xs text-slate-500">首轮正确率</div>
              <div class="text-lg font-bold text-emerald-600 mt-0.5">${accuracy}%</div>
            </div>
          </div>

          <div class="flex items-center justify-center gap-3 flex-wrap pt-2">
            <button onclick="startGameSession()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-sm font-bold shadow-sm transition-all">
              🔄 再来一局
            </button>
            <button onclick="setAppMode('read')" class="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-sm font-bold transition-all">
              📖 回到文章跟读
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const q = gameState.questions[gameState.currentIndex];
  const totalQ = gameState.questions.length;
  const progressPct = Math.round(((gameState.currentIndex + (gameState.answered ? 1 : 0)) / totalQ) * 100);
  const isWordMastered = masteredSet.has(q.item.key);
  const sentIdxBadge = `例句 ${(q.sentenceIndex || 0) + 1}/3`;
  const sourceBadgeHtml = q.isExtraSentence
    ? `<span class="px-2.5 py-0.5 rounded-md bg-purple-50 text-purple-700 font-semibold">${q.sentenceSourceLabel || '✨ 拓展例句'} · ${sentIdxBadge}</span>`
    : `<span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">${q.sentenceSourceLabel || '📖 文章原句'} · ${sentIdxBadge}</span>`;

  const promptBoxHtml = q.type === 'cloze'
    ? `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
            ✍️ 语境盲填 · 选出最契合句意的词
          </span>
          <div class="flex items-center gap-2 text-xs flex-wrap">
            ${sourceBadgeHtml}
            <span class="text-slate-400">${q.item.passageTab}</span>
          </div>
        </div>
        <div class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-base sm:text-lg text-slate-800 leading-relaxed">
          ${q.promptSentenceHtml}
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button onclick="speakFromButton(this)" data-text="${escapeHtmlAttr(q.originalSentence)}" data-speak-id="game-sent-audio" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-all">
            🔊 听整句语境
          </button>
          ${gameState.answered ? `<span class="text-xs text-emerald-700 font-semibold">中文释义：${q.item.meaning}</span>` : ''}
        </div>
      </div>
    `
    : `
      <div class="space-y-4 text-center py-2">
        <div class="flex items-center justify-between gap-2 flex-wrap text-left">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">
            🎧 听音辨词 · 听发音选出正确中文释义
          </span>
          <span class="text-xs text-slate-400">来源：${q.item.passageTab}</span>
        </div>

        <div class="flex flex-col items-center justify-center gap-3 py-3">
          <button id="game-audio-btn" data-speak-id="game-audio-btn" onclick="playGameAudio(false)"
            class="audio-pulse w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex flex-col items-center justify-center shadow-lg transition-all">
            <span class="text-2xl">🔊</span>
            <span class="text-[11px] font-semibold mt-0.5">播放发音</span>
          </button>
          <div class="flex items-center gap-2">
            <button onclick="playGameAudio(true)" class="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-600 transition-all">
              🐢 慢速再听一遍
            </button>
            ${gameState.answered ? `<span class="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">单词：${q.item.word}</span>` : `<span class="text-xs text-slate-400">先听发音，再选出对应释义</span>`}
          </div>
        </div>
      </div>
    `;

  const optionsHtml = q.options.map((opt, idx) => {
    let btnClass = 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';
    let badgeClass = 'bg-slate-100 text-slate-600';
    let statusNote = '';

    if (gameState.answered) {
      if (opt.isCorrect) {
        btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200';
        badgeClass = 'bg-emerald-600 text-white';
        statusNote = '<span class="text-xs font-bold text-emerald-700">✓ 正确答案</span>';
      } else if (idx === gameState.selectedOption) {
        btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
        badgeClass = 'bg-rose-600 text-white';
        statusNote = '<span class="text-xs font-bold text-rose-600">✕ 你的选择</span>';
      } else {
        btnClass = 'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
      }
    }

    const keyHint = ['A', 'B', 'C', 'D'][idx] || (idx + 1);
    return `
      <button ${gameState.answered ? 'disabled' : ''} onclick="submitGameAnswer(${idx})"
        class="w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${btnClass}">
        <div class="flex items-center gap-3 min-w-0">
          <span class="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${badgeClass}">${keyHint}</span>
          <div class="min-w-0">
            <div class="font-bold text-sm sm:text-base truncate">${opt.label}</div>
            ${gameState.answered ? `<div class="text-xs text-slate-500 mt-0.5 truncate">${q.type === 'cloze' ? opt.sub : `英文：${opt.sub}`}</div>` : ''}
          </div>
        </div>
        ${statusNote}
      </button>
    `;
  }).join('');

  // 答题后展开该词的全部 3 组例句，支持逐句点听对比
  const threeExamplesHtml = (q.item.sentenceSet || []).map((ex, i) => {
    const isCurrent = i === (q.sentenceIndex || 0);
    const safeText = String(ex.text || '').replace(/'/g, "\\'");
    return `
      <div class="flex items-start justify-between gap-2 p-2.5 rounded-xl ${isCurrent ? 'bg-white border border-indigo-200 shadow-2xs' : 'bg-white/70 border border-slate-200/80'}">
        <div class="text-xs text-slate-700 leading-relaxed">
          <span class="inline-block px-1.5 py-0.5 mr-1.5 rounded text-[10px] font-bold ${ex.isExtra ? 'bg-purple-100 text-purple-700' : 'bg-slate-200 text-slate-700'}">
            ${i + 1}. ${ex.isExtra ? '拓展' : '原文'}
          </span>
          ${ex.text}
        </div>
        <button onclick="speakFromButton(this)" data-text="${escapeHtmlAttr(ex.text)}" data-speak-id="game-ex-${i}"
          class="shrink-0 px-2 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-[11px] font-semibold text-slate-600 hover:text-indigo-700 transition-all">
          🔊
        </button>
      </div>
    `;
  }).join('');

  const feedbackHtml = gameState.answered
    ? `
      <div class="p-4 rounded-2xl border ${gameState.isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/90 border-amber-200'} space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div class="text-sm font-bold ${gameState.isCorrect ? 'text-emerald-800' : 'text-amber-900'}">
            ${gameState.isCorrect
              ? `回答正确！当前连击 ${gameState.streak} 次`
              : `这题稍稍卡壳了——已切换新例句加入巩固队列（正确词：${q.item.word} · ${q.item.meaning}）`
            }
          </div>

          <div class="flex items-center gap-2 shrink-0 flex-wrap">
            ${!isWordMastered ? `
              <button onclick="markWordMasteredDirect('${q.item.key}')" class="px-3 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition-all">
                ✓ 标记已掌握
              </button>
            ` : `
              <span class="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-bold">已掌握</span>
            `}
            <button onclick="nextGameQuestion()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-all">
              ${gameState.currentIndex + 1 < totalQ || gameState.retryQueue.length > 0 ? '下一题 →' : '查看本轮结算 →'}
            </button>
          </div>
        </div>

        <div class="space-y-1.5 pt-2 border-t border-slate-200/70">
          <div class="text-[11px] font-bold text-slate-500">📚 该词三组语境例句全览（点击喇叭可逐句朗读）：</div>
          ${threeExamplesHtml}
        </div>
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="space-y-5">
      ${topBarHtml}

      <section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-5">
        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>第 ${gameState.currentIndex + 1} / ${totalQ} 题 ${q.isRetry ? '<span class="ml-1.5 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">错题换句巩固</span>' : ''}</span>
            <span>本轮待巩固错题：${gameState.retryQueue.length} 词</span>
          </div>
          <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full bg-indigo-600 transition-all duration-300" style="width: ${progressPct}%"></div>
          </div>
        </div>

        ${promptBoxHtml}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${optionsHtml}
        </div>

        ${feedbackHtml}
      </section>
    </div>
  `;
  } catch (err) {
    console.error('renderGame error:', err);
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-rose-200 p-6 text-center space-y-3">
        <div class="text-base font-bold text-rose-700">题目渲染遇到异常，请点击下方按钮重新开始本轮</div>
        <button onclick="startGameSession()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">重新开始闯关</button>
      </div>
    `;
  }
}

// 快捷键：阅读模式下按空格暂停/继续；游戏模式下按 1-4 或 A-D 选答案，Enter/空格进下一题
window.addEventListener('keydown', (e) => {
  const tag = e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) return;
  if (e.ctrlKey || e.altKey || e.metaKey) return;

  if (state.mode === 'read') {
    if (e.code === 'Space') {
      e.preventDefault();
      toggleFullRead();
    }
    return;
  }

  if (state.mode === 'game' && !gameState.completed) {
    const keyMap = { 'Digit1': 0, 'KeyA': 0, 'Digit2': 1, 'KeyB': 1, 'Digit3': 2, 'KeyC': 2, 'Digit4': 3, 'KeyD': 3 };
    if (!gameState.answered && Object.prototype.hasOwnProperty.call(keyMap, e.code)) {
      e.preventDefault();
      submitGameAnswer(keyMap[e.code]);
    } else if (gameState.answered && (e.code === 'Enter' || e.code === 'Space')) {
      e.preventDefault();
      nextGameQuestion();
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      playGameAudio(false);
    }
  }
});

window.addEventListener('hashchange', () => {
  const id = window.location.hash.replace('#', '').trim().toLowerCase();
  if (PASSAGES.some(p => p.id === id) && id !== state.activeTab) {
    selectPassage(id);
  }
});

window.addEventListener('DOMContentLoaded', () => {
  updateProgress();
  selectPassage(getInitialPassageId());
});
