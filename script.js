/* TypeFlow: lógica principal. Depende de words.js e icons.js (carregados antes). */

const TIMED_DURATIONS = [15, 30, 60, 120];
const FULL_MODE = "full";
const MIN_WORDS = 100;
const WORDS_PER_SECOND = 3;
const ROW_GAP = 12; // mesmo valor do "gap" vertical de .words-wrap
const TICK_MS = 200;
const LOADING_MS = 220;
const WARNING_MS = 700;
const PREFS_KEY = "typeflow:prefs";
const BEST_KEY = "typeflow:best";
const DEFAULT_WARNING = "Complete a palavra corretamente para avançar.";
const CARET = '<span class="caret"></span>';

/* ---------- Armazenamento ---------- */

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function loadPrefs() {
  const p = loadJSON(PREFS_KEY, {});
  const validDuration = p.durationMode === FULL_MODE || TIMED_DURATIONS.includes(p.durationMode);
  return {
    category: CATEGORY_BANKS[p.category] ? p.category : "Tecnologia",
    durationMode: validDuration ? p.durationMode : 30,
    ignoreAccents: p.ignoreAccents === true
  };
}

/* ---------- Palavras e métricas ---------- */

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Modo cronometrado: sacolas embaralhadas em sequência (sem repetir a mesma
// palavra em seguida) e quantidade proporcional à duração.
function getWordsForSession(category, durationMode) {
  const bank = CATEGORY_BANKS[category] || CATEGORY_BANKS["Tecnologia"];
  if (durationMode === FULL_MODE) return shuffleArray(bank);

  const total = Math.max(MIN_WORDS, durationMode * WORDS_PER_SECOND);
  const words = [];
  while (words.length < total) {
    const bag = shuffleArray(bank);
    if (words.length && bag[0] === words[words.length - 1]) bag.push(bag.shift());
    words.push(...bag);
  }
  return words.slice(0, total);
}

function stripAccents(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
}

function displayWord(value) {
  return (value ?? "").normalize("NFC").toLocaleLowerCase("pt-BR");
}

// Texto que o jogador precisa digitar (sem acentos quando a opção está ligada).
function normalizeWord(value) {
  const clean = displayWord(value).replace(/\s/g, "");
  return state.ignoreAccents ? stripAccents(clean) : clean;
}

function calculateWpm(chars, elapsedSeconds) {
  if (elapsedSeconds < 1) return 0;
  return Math.round(chars / 5 / (elapsedSeconds / 60));
}

function calculateAccuracy(correctKeys, totalKeys) {
  if (!totalKeys) return 100;
  return Math.max(0, Math.round((correctKeys / totalKeys) * 100));
}

function formatDurationLabel(value) {
  return value === FULL_MODE ? "Até o fim" : `${value}s`;
}

/* ---------- Estado ---------- */

const prefs = loadPrefs();

const state = {
  category: prefs.category,
  durationMode: prefs.durationMode,
  ignoreAccents: prefs.ignoreAccents,
  words: getWordsForSession(prefs.category, prefs.durationMode),
  input: "",
  inputBuffer: "",
  isComposing: false,
  started: false,
  finished: false,
  bootLoading: true,
  bootProgress: 0,
  loading: false,
  loadingText: "Preparando o teste...",
  startedAt: 0,
  finalElapsed: 0,
  timeLeft: prefs.durationMode === FULL_MODE ? 0 : prefs.durationMode,
  currentIndex: 0,
  submittedWords: [],
  correctChars: 0, // caracteres das palavras concluídas (incluindo espaços)
  correctKeys: 0,
  totalKeys: 0,
  submitWarning: false,
  warningText: DEFAULT_WARNING,
  result: null
};

const refs = {
  app: document.getElementById("app"),
  hiddenInput: document.getElementById("hiddenInput"),
  dom: {},
  wordEls: [],
  bootInterval: null,
  timerInterval: null,
  loadingTimeout: null,
  warningTimeout: null
};

function currentWordRaw() {
  return state.words[state.currentIndex] ?? "";
}

function currentWord() {
  return normalizeWord(currentWordRaw());
}

function isFullMode() {
  return state.durationMode === FULL_MODE;
}

function completedCount() {
  return state.submittedWords.length;
}

function canType() {
  return !state.loading && !state.bootLoading && !state.finished;
}

function activePrefixCorrect() {
  return currentWord().startsWith(state.input);
}

function isCurrentExact() {
  return state.input === currentWord() && currentWord().length > 0;
}

function elapsedNow() {
  if (state.finished) return state.finalElapsed;
  if (!state.startedAt) return 0;
  return (performance.now() - state.startedAt) / 1000;
}

function statSnapshot() {
  const elapsed = elapsedNow();
  const chars = state.correctChars + state.input.length;
  return {
    time: isFullMode() ? Math.floor(elapsed) : state.timeLeft,
    wpm: calculateWpm(chars, elapsed),
    accuracy: calculateAccuracy(state.correctKeys, state.totalKeys),
    chars
  };
}

function recordKey() {
  return `${state.category}|${state.durationMode}`;
}

function bestFor() {
  return loadJSON(BEST_KEY, {})[recordKey()] || 0;
}

function saveRecord(wpm) {
  const all = loadJSON(BEST_KEY, {});
  const previous = all[recordKey()] || 0;
  const isRecord = wpm > previous;
  if (isRecord) {
    all[recordKey()] = wpm;
    saveJSON(BEST_KEY, all);
  }
  return { best: Math.max(previous, wpm), isRecord };
}

function savePrefs() {
  saveJSON(PREFS_KEY, {
    category: state.category,
    durationMode: state.durationMode,
    ignoreAccents: state.ignoreAccents
  });
}

function focusInput() {
  if (!refs.hiddenInput || !canType()) return;
  refs.hiddenInput.focus({ preventScroll: true });
  const len = refs.hiddenInput.value.length;
  try {
    refs.hiddenInput.setSelectionRange(len, len);
  } catch (e) {}
}

/* ---------- Timer (baseado em performance.now) ---------- */

function startTest() {
  state.started = true;
  state.startedAt = performance.now();
  if (!refs.timerInterval) refs.timerInterval = setInterval(tick, TICK_MS);
}

function stopTimer() {
  clearInterval(refs.timerInterval);
  refs.timerInterval = null;
}

function tick() {
  if (!state.started || state.finished) return;
  const elapsed = elapsedNow();
  if (!isFullMode()) {
    state.timeLeft = Math.max(0, Math.ceil(state.durationMode - elapsed));
    if (elapsed >= state.durationMode) {
      finishTest();
      return;
    }
  }
  updateStats();
}

function finishTest() {
  if (state.finished) return;
  stopTimer();
  clearTimeout(refs.warningTimeout);
  state.finalElapsed = isFullMode() ? elapsedNow() : state.durationMode;
  state.finished = true;
  state.started = false;
  state.submitWarning = false;
  if (!isFullMode()) state.timeLeft = 0;
  const snap = statSnapshot();
  state.result = { ...snap, ...saveRecord(snap.wpm) };
  renderFull();
}

/* ---------- Fluxo do teste ---------- */

function prepareTest(label = "Preparando o teste...", { keepWords = false } = {}) {
  clearTimeout(refs.loadingTimeout);
  clearTimeout(refs.warningTimeout);
  stopTimer();

  state.loadingText = label;
  state.loading = true;
  if (!keepWords) state.words = getWordsForSession(state.category, state.durationMode);

  Object.assign(state, {
    input: "",
    inputBuffer: "",
    isComposing: false,
    started: false,
    finished: false,
    startedAt: 0,
    finalElapsed: 0,
    timeLeft: isFullMode() ? 0 : state.durationMode,
    currentIndex: 0,
    submittedWords: [],
    correctChars: 0,
    correctKeys: 0,
    totalKeys: 0,
    submitWarning: false,
    warningText: DEFAULT_WARNING,
    result: null
  });
  refs.hiddenInput.value = "";

  renderFull({ resetScroll: true });

  refs.loadingTimeout = setTimeout(() => {
    state.loading = false;
    renderFull({ resetScroll: true });
  }, LOADING_MS);
}

// Reiniciar / Esc: palavras novas.
function restartTest() {
  prepareTest(`Carregando palavras de ${state.category.toLowerCase()}...`);
}

// Tentar novamente: as mesmas palavras.
function retryTest() {
  prepareTest("Repetindo as mesmas palavras...", { keepWords: true });
}

function changeDuration(value) {
  state.durationMode = value;
  savePrefs();
  prepareTest(value === FULL_MODE ? "Carregando modo até o fim..." : `Ajustando sessão para ${value} segundos...`);
}

function changeCategory(value) {
  state.category = value;
  savePrefs();
  prepareTest(`Carregando categoria ${value.toLowerCase()}...`);
}

function toggleAccents() {
  state.ignoreAccents = !state.ignoreAccents;
  savePrefs();
  prepareTest(state.ignoreAccents ? "Acentos opcionais ativados..." : "Acentos obrigatórios...", { keepWords: true });
}

function showWarning(message) {
  clearTimeout(refs.warningTimeout);
  state.warningText = message;
  state.submitWarning = true;
  updateWordEl(state.currentIndex);
  triggerShake();
  updateBadges();
  refs.warningTimeout = setTimeout(() => {
    state.submitWarning = false;
    updateWordEl(state.currentIndex);
    updateBadges();
  }, WARNING_MS);
}

function triggerShake() {
  const el = refs.wordEls[state.currentIndex];
  if (!el) return;
  el.classList.remove("shake");
  void el.offsetWidth; // força reflow para reiniciar a animação
  el.classList.add("shake");
}

function completeWord(typedWord) {
  const previousIndex = state.currentIndex;
  state.submittedWords[previousIndex] = typedWord;
  state.correctChars += typedWord.length + 1; // +1 pelo espaço
  state.correctKeys += 1;
  state.totalKeys += 1;
  state.currentIndex += 1;
  state.input = "";
  state.inputBuffer = "";
  state.submitWarning = false;
  clearTimeout(refs.warningTimeout);
  refs.hiddenInput.value = "";

  if (state.currentIndex >= state.words.length) {
    finishTest();
    return;
  }

  updateWordEl(previousIndex);
  updateWordEl(state.currentIndex);
  scrollToActive();
  updateLive();
}

function trySubmitWord() {
  if (!canType() || state.isComposing) return;
  const typedWord = normalizeWord(state.input);

  if (!typedWord) {
    if (state.started) state.totalKeys += 1;
    showWarning("Digite a palavra atual para continuar.");
    return;
  }

  if (typedWord !== currentWord()) {
    state.totalKeys += 1;
    showWarning("A palavra precisa estar totalmente correta para avançar.");
    updateStats();
    return;
  }

  completeWord(typedWord);
}

function applyInputValue(rawValue) {
  const value = normalizeWord(rawValue);
  const target = currentWord();
  const delta = value.length - state.input.length;

  if (delta < 0) {
    state.submitWarning = false;
    state.input = value;
    state.inputBuffer = rawValue;
    updateLive();
    return;
  }

  const tooLong = value.length > target.length;
  const wrong = !target.startsWith(value);

  if (tooLong || wrong) {
    state.totalKeys += Math.max(1, delta);
    state.inputBuffer = state.input;
    refs.hiddenInput.value = state.input;
    showWarning(tooLong
      ? "Essa palavra não aceita mais letras além do tamanho correto."
      : "Letra incorreta. Digite apenas a próxima letra certa.");
    updateStats();
    return;
  }

  // Só inicia o cronômetro com uma tecla aceita.
  if (!state.started && value.length > 0) startTest();

  if (delta > 0) {
    state.totalKeys += delta;
    state.correctKeys += delta;
  }
  clearTimeout(refs.warningTimeout);
  state.submitWarning = false;
  state.input = value;
  state.inputBuffer = rawValue;
  updateLive();
}

/* ---------- Marcação ---------- */

function wordClass(index) {
  const isActive = index === state.currentIndex;
  const classes = ["word"];
  if (index > state.currentIndex) classes.push("future");
  if (index < state.currentIndex) classes.push("past");
  if (isActive) {
    classes.push("active");
    if (state.submitWarning) classes.push("warning");
    else if (activePrefixCorrect()) classes.push("prefix");
    else classes.push("invalid");
  }
  return classes.join(" ");
}

function wordChars(index) {
  const word = state.words[index];
  const shown = Array.from(displayWord(word));
  const target = normalizeWord(word);
  const isActive = index === state.currentIndex;
  const isPast = index < state.currentIndex;
  const submitted = state.submittedWords[index];
  const showCaret = isActive && canType();

  let html = "";
  shown.forEach((char, i) => {
    const expected = target[i];
    let cls = "char";
    if (isPast) {
      cls += submitted?.[i] === expected ? " past-correct" : " future";
    } else if (isActive) {
      const typed = state.input[i];
      if (typed == null) cls += " default-active";
      else if (typed === expected) cls += " current-correct";
      else cls += " current-wrong";
    } else {
      cls += " future";
    }
    const caret = showCaret && i === state.input.length ? CARET : "";
    html += `<span class="${cls}">${caret}${char}</span>`;
  });

  // Palavra completa: o caret fica logo depois da última letra.
  if (showCaret && state.input.length >= shown.length) {
    html += `<span class="char caret-slot">${CARET}&#8203;</span>`;
  }
  return html;
}

function badgeClass() {
  if (state.submitWarning) return "warning";
  if (isCurrentExact()) return "exact";
  if (activePrefixCorrect()) return "prefix-correct";
  return "";
}

function warningMessage() {
  if (state.submitWarning) return state.warningText;
  return isCurrentExact()
    ? "Palavra correta. Pressione espaço para avançar."
    : "Digite apenas a próxima letra correta da palavra.";
}

function statusInfo() {
  if (state.loading) return { cls: "loading", text: "carregando..." };
  if (state.finished) return { cls: "finished", text: "teste concluído" };
  if (state.started) return { cls: "started", text: "digitando..." };
  return { cls: "", text: "comece a digitar para iniciar" };
}

function createStatCard(iconSvg, label, value, role, accent = false) {
  return `
    <div class="stat-card ${accent ? "accent" : ""}">
      <div class="stat-head">
        ${iconSvg}
        <span class="stat-label">${label}</span>
      </div>
      <div class="stat-value" data-role="${role}">${value}</div>
    </div>
  `;
}

function createResultCard(label, value) {
  return `
    <div class="result-card">
      <div class="result-label">${label}</div>
      <div class="result-value">${value}</div>
    </div>
  `;
}

/* ---------- Renderização ---------- */

// Reconstrói a interface inteira. Só é usado em mudanças estruturais
// (boot, troca de modo/categoria, carregamento, fim do teste).
function renderFull({ resetScroll = false } = {}) {
  const meta = CATEGORY_META[state.category];
  const previousScroll = resetScroll ? 0 : (refs.dom.viewport ? refs.dom.viewport.scrollTop : 0);
  const snap = statSnapshot();
  const best = bestFor();
  const result = state.result || snap;
  const status = statusInfo();

  refs.app.innerHTML = `
    ${state.bootLoading ? `
      <div class="boot-overlay">
        <div class="boot-brand">
          <div class="boot-icon">${icon("keyboard", 30)}</div>
          <div>
            <h1 class="boot-title">TypeFlow</h1>
            <p class="boot-subtitle">inicializando a página do jogo</p>
          </div>
        </div>
        <div class="boot-bar-box">
          <div class="boot-row"><span>Carregando interface</span><span data-role="boot-pct">${state.bootProgress}%</span></div>
          <div class="boot-bar"><div class="boot-bar-fill" style="width:${state.bootProgress}%"></div></div>
        </div>
      </div>
    ` : ""}

    <div class="app-shell">
      <header class="header">
        <div class="brand">
          <div class="brand-icon">${icon("keyboard", 22)}</div>
          <div>
            <h1>TypeFlow</h1>
            <p>teste de digitação no navegador</p>
          </div>
        </div>
        <div class="pill-group" role="group" aria-label="Duração do teste">
          ${TIMED_DURATIONS.map(item => `<button class="pill-button ${state.durationMode === item ? "active" : ""}" data-duration="${item}" aria-pressed="${state.durationMode === item}">${item}s</button>`).join("")}
          <button class="pill-button ${isFullMode() ? "active" : ""}" data-duration="${FULL_MODE}" aria-pressed="${isFullMode()}">Até o fim</button>
        </div>
      </header>

      <section class="section-card">
        <div class="category-header">
          <div class="category-chip">
            <div class="category-chip-icon">${icon(meta.icon, 18)}</div>
            <div>
              <div class="category-title">Categoria atual: ${state.category}</div>
              <div class="category-desc">${meta.description}</div>
            </div>
          </div>
          <div class="mode-chip">modo: <strong class="strong">${formatDurationLabel(state.durationMode)}</strong></div>
          <div class="mode-chip">recorde: <strong class="strong">${best ? `${best} PPM` : "—"}</strong></div>
          <button class="category-button ${state.ignoreAccents ? "active" : ""}" data-action="toggle-accents" aria-pressed="${state.ignoreAccents}">Ignorar acentos</button>
        </div>
        <div class="category-list" role="group" aria-label="Categoria">
          ${Object.keys(CATEGORY_BANKS).map(item => `
            <button class="category-button ${state.category === item ? "active" : ""}" data-category="${item}" aria-pressed="${state.category === item}">
              ${icon(CATEGORY_META[item].icon, 16)}
              <span>${item}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="stats-grid" aria-label="Estatísticas">
        ${createStatCard(icon("timer", 18), "tempo", `${snap.time}s`, "stat-time", true)}
        ${createStatCard(icon("gauge", 18), "ppm", String(snap.wpm), "stat-wpm")}
        ${createStatCard(icon("crosshair", 18), "precisão", `${snap.accuracy}%`, "stat-accuracy")}
        ${createStatCard(icon("keyboard", 18), isFullMode() ? "progresso" : "caracteres", isFullMode() ? `${completedCount()}/${state.words.length}` : String(snap.chars), "stat-chars")}
      </section>

      <main>
        <div class="game-card ${state.started ? "is-typing" : ""}">
          <div class="game-top">
            <div class="status-row">
              <span class="status-dot ${status.cls}" data-role="status-dot"></span>
              <span class="status-text" data-role="status-text" role="status">${status.text}</span>
            </div>
            <button class="restart-button" data-action="restart">${icon("rotate", 16)} Reiniciar</button>
          </div>

          <div class="badges-row">
            <div class="current-word-badge ${badgeClass()}" data-role="badge-current">
              palavra atual: <strong data-role="badge-word">${currentWordRaw() || "—"}</strong>
            </div>
            <div class="typing-badge">digitando: <strong class="strong" data-role="badge-typing">${state.input || "..."}</strong></div>
            <div class="warning-badge ${state.submitWarning ? "warning" : ""}" data-role="badge-warning" aria-live="polite">${warningMessage()}</div>
          </div>

          <div class="viewport" data-role="viewport">
            <div class="words-wrap">
              ${state.words.map((word, i) => `<span class="${wordClass(i)}" data-word-index="${i}">${wordChars(i)}</span>`).join("")}
            </div>

            ${state.loading ? `
              <div class="loading-overlay">
                <div class="loader-ring">
                  <div class="loading-category-icon">${icon(meta.icon, 24)}</div>
                </div>
                <div>
                  <div class="loading-title">${state.loadingText}</div>
                  <div class="loading-subtitle">Organizando palavras da categoria ${state.category.toLowerCase()}.</div>
                </div>
              </div>
            ` : ""}
          </div>

          <div class="help-row">
            <p>Pressione <span class="strong">espaço</span> apenas quando a palavra estiver correta. <span class="strong">Esc</span> reinicia com palavras novas.</p>
            <p>Categoria: <span class="strong">${state.category}</span></p>
          </div>
        </div>
      </main>
    </div>

    <div class="modal-overlay ${state.finished ? "show" : ""}" ${state.finished ? "" : 'aria-hidden="true"'}>
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="resultTitle">
        <div class="modal-head">
          <div class="result-icon">${icon("trophy", 24)}</div>
          <div>
            <h2 class="result-title" id="resultTitle">Resultado final</h2>
            <p class="modal-subtitle">Sessão encerrada em ${isFullMode() ? `${state.finalElapsed.toFixed(1)}s` : formatDurationLabel(state.durationMode)} • ${state.category}</p>
          </div>
        </div>
        ${state.result ? (state.result.isRecord
          ? '<p class="record-note">Novo recorde nesta combinação!</p>'
          : `<p class="record-note muted">Seu recorde nesta combinação: ${state.result.best} PPM</p>`) : ""}
        <div class="result-grid">
          ${createResultCard("PPM", String(result.wpm))}
          ${createResultCard("Precisão", `${result.accuracy}%`)}
          ${createResultCard(isFullMode() ? "Palavras" : "Caracteres", isFullMode() ? `${completedCount()}/${state.words.length}` : String(result.chars))}
        </div>
        <div class="modal-actions">
          <button class="primary-button" data-action="retry">${icon("rotate", 18)} Tentar novamente</button>
          <button class="secondary-button" data-action="new-session">${icon("timer", 18)} Novas palavras</button>
        </div>
      </div>
    </div>
  `;

  cacheDom();
  if (refs.dom.viewport) refs.dom.viewport.scrollTop = previousScroll;

  if (state.finished) {
    const primary = refs.app.querySelector(".primary-button");
    if (primary) primary.focus();
  } else if (canType()) {
    requestAnimationFrame(focusInput);
  }
}

function cacheDom() {
  const q = (role) => refs.app.querySelector(`[data-role="${role}"]`);
  refs.dom = {
    viewport: q("viewport"),
    gameCard: refs.app.querySelector(".game-card"),
    time: q("stat-time"),
    wpm: q("stat-wpm"),
    accuracy: q("stat-accuracy"),
    chars: q("stat-chars"),
    statusDot: q("status-dot"),
    statusText: q("status-text"),
    badgeCurrent: q("badge-current"),
    badgeWord: q("badge-word"),
    badgeTyping: q("badge-typing"),
    badgeWarning: q("badge-warning")
  };
  refs.wordEls = Array.from(refs.app.querySelectorAll("[data-word-index]"));
}

/* ---------- Atualizações pontuais (sem reconstruir o DOM) ---------- */

function updateWordEl(index) {
  const el = refs.wordEls[index];
  if (!el) return;
  el.className = wordClass(index);
  el.innerHTML = wordChars(index);
}

function updateStats() {
  const d = refs.dom;
  if (!d.time) return;
  const s = statSnapshot();
  d.time.textContent = `${s.time}s`;
  d.wpm.textContent = String(s.wpm);
  d.accuracy.textContent = `${s.accuracy}%`;
  d.chars.textContent = isFullMode() ? `${completedCount()}/${state.words.length}` : String(s.chars);
}

function updateBadges() {
  const d = refs.dom;
  if (!d.badgeCurrent) return;
  d.badgeCurrent.className = `current-word-badge ${badgeClass()}`;
  d.badgeWord.textContent = currentWordRaw() || "—";
  d.badgeTyping.textContent = state.input || "...";
  d.badgeWarning.className = `warning-badge ${state.submitWarning ? "warning" : ""}`;
  d.badgeWarning.textContent = warningMessage();
}

function updateStatus() {
  const d = refs.dom;
  if (!d.statusDot) return;
  const status = statusInfo();
  d.statusDot.className = `status-dot ${status.cls}`;
  if (d.statusText.textContent !== status.text) d.statusText.textContent = status.text;
  d.gameCard.classList.toggle("is-typing", state.started);
}

function updateLive() {
  updateWordEl(state.currentIndex);
  updateBadges();
  updateStats();
  updateStatus();
}

// Mantém a palavra ativa sempre na segunda linha visível.
function scrollToActive() {
  const viewport = refs.dom.viewport;
  const el = refs.wordEls[state.currentIndex];
  const first = refs.wordEls[0];
  if (!viewport || !el || !first) return;
  const target = Math.max(0, el.offsetTop - first.offsetTop - (el.offsetHeight + ROW_GAP));
  if (Math.abs(target - viewport.scrollTop) > 1) viewport.scrollTop = target;
}

/* ---------- Boot ---------- */

function bootSequence() {
  refs.bootInterval = setInterval(() => {
    state.bootProgress = Math.min(100, state.bootProgress + 10);
    const fill = refs.app.querySelector(".boot-bar-fill");
    const pct = refs.app.querySelector('[data-role="boot-pct"]');
    if (fill) fill.style.width = `${state.bootProgress}%`;
    if (pct) pct.textContent = `${state.bootProgress}%`;

    if (state.bootProgress >= 100) {
      clearInterval(refs.bootInterval);
      setTimeout(() => {
        state.bootLoading = false;
        renderFull();
      }, 120);
    }
  }, 40);
}

/* ---------- Eventos ---------- */

function bindGlobalEvents() {
  window.addEventListener("keydown", (e) => {
    if (state.bootLoading) return;

    if (e.key === "Escape") {
      e.preventDefault();
      restartTest();
      return;
    }
    if (e.key === "Enter" && state.finished) {
      e.preventDefault();
      retryTest();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // Tab e Ctrl+R seguem o comportamento normal do navegador.
    const active = document.activeElement;
    const onButton = active && active.tagName === "BUTTON";
    if (e.key.length === 1 && !(e.key === " " && onButton) && canType() && !state.isComposing && active !== refs.hiddenInput) {
      focusInput();
    }
  });
}

function bindAppEvents() {
  refs.app.addEventListener("click", (e) => {
    const el = e.target.closest("[data-duration], [data-category], [data-action], [data-role='viewport']");
    if (!el) return;

    if (el.dataset.duration !== undefined) {
      changeDuration(el.dataset.duration === FULL_MODE ? FULL_MODE : Number(el.dataset.duration));
    } else if (el.dataset.category) {
      changeCategory(el.dataset.category);
    } else if (el.dataset.action === "restart" || el.dataset.action === "new-session") {
      restartTest();
    } else if (el.dataset.action === "retry") {
      retryTest();
    } else if (el.dataset.action === "toggle-accents") {
      toggleAccents();
    } else if (el.dataset.role === "viewport") {
      focusInput();
    }
  });
}

function bindInputEvents() {
  const input = refs.hiddenInput;

  input.addEventListener("input", (e) => {
    if (!canType()) return;
    const rawValue = e.target.value;
    state.inputBuffer = rawValue;
    if (state.isComposing) return;
    applyInputValue(rawValue);
  });

  input.addEventListener("keydown", (e) => {
    if (!canType()) return;
    if (e.key === " ") {
      e.preventDefault();
      trySubmitWord();
    } else if (e.key === "Backspace") {
      state.submitWarning = false;
    }
  });

  input.addEventListener("compositionstart", () => {
    state.isComposing = true;
  });

  input.addEventListener("compositionend", (e) => {
    state.isComposing = false;
    state.inputBuffer = e.currentTarget.value;
    if (canType()) applyInputValue(e.currentTarget.value);
  });

  // Colar não deve valer como digitação.
  input.addEventListener("paste", (e) => e.preventDefault());
  input.addEventListener("drop", (e) => e.preventDefault());

  // Devolve o foco ao campo, exceto quando o usuário foi para um botão (teclado).
  input.addEventListener("blur", (e) => {
    if (!canType()) return;
    const next = e.relatedTarget;
    if (next && next.closest && next.closest("button, a, [tabindex]")) return;
    requestAnimationFrame(focusInput);
  });
}

bindGlobalEvents();
bindAppEvents();
bindInputEvents();
renderFull();
bootSequence();
