const CATEGORY_BANKS = {
  "Tecnologia": [
    "código", "lógica", "navegador", "teclado", "monitor", "internet", "servidor", "cliente", "requisição", "resposta",
    "arquivo", "pasta", "software", "hardware", "programa", "aplicativo", "terminal", "sintaxe", "depuração", "variável",
    "função", "algoritmo", "sistema", "comando", "janela", "interface", "processador", "memória", "placamãe", "renderização",
    "compilador", "framework", "biblioteca", "banco", "rede", "dados", "script", "frontend", "backend", "desempenho"
  ],
  "Escola": [
    "professor", "aluno", "caderno", "quadro", "borracha", "caneta", "lapiseira", "atividade", "pesquisa", "trabalho",
    "matéria", "disciplina", "conteúdo", "prova", "resumo", "revisão", "explicação", "exercício", "aprendizado", "presença",
    "frequência", "boletim", "anotação", "intervalo", "turma", "carteira", "biblioteca", "laboratório", "seminário", "interpretação",
    "leitura", "redação", "geografia", "história", "ciências", "matemática", "gramática", "literatura", "avaliação", "concentração"
  ],
  "Objetos": [
    "garrafa", "mochila", "cadeira", "mesa", "relógio", "celular", "janela", "chave", "travesseiro", "almofada",
    "cobertor", "espelho", "ventilador", "televisão", "controle", "carregador", "tesoura", "martelo", "parafuso", "tomada",
    "lâmpada", "caneca", "colher", "garfo", "prato", "panela", "escova", "vassoura", "balde", "cortina",
    "armário", "gaveta", "tapete", "caderno", "notebook", "fone", "óculos", "pulseira", "cadeado", "envelope"
  ],
  "Esportes": [
    "futebol", "basquete", "vôlei", "xadrez", "corrida", "atleta", "treino", "partida", "campeonato", "gol",
    "drible", "chuteira", "raquete", "natação", "judô", "karatê", "ginástica", "ciclismo", "maratona", "resistência",
    "agilidade", "velocidade", "estratégia", "torcida", "uniforme", "medalha", "pódio", "cronômetro", "competição", "arbitragem",
    "alongamento", "preparação", "desempenho", "adversário", "finalização", "contraataque", "levantamento", "passe", "defesa", "ataque"
  ],
  "Música": [
    "melodia", "harmonia", "ritmo", "bateria", "guitarra", "violão", "teclado", "microfone", "playlist", "refrão",
    "estrofe", "cantor", "banda", "palco", "show", "ensaio", "composição", "acorde", "partitura", "arranjo",
    "batida", "afinação", "mixagem", "produção", "fones", "álbum", "single", "turnê", "grave", "agudo",
    "sintetizador", "percussão", "orquestra", "improviso", "indie", "rock", "kpop", "balada", "vinil", "streaming"
  ],
  "Cinema": [
    "roteiro", "diretor", "ator", "atriz", "câmera", "edição", "trilha", "estreia", "cartaz", "plateia",
    "sessão", "pipoca", "ingresso", "drama", "comédia", "terror", "suspense", "animação", "documentário", "franquia",
    "personagem", "enredo", "fotografia", "montagem", "sequência", "bastidores", "premiação", "bilheteria", "legendado", "dublado",
    "protagonista", "antagonista", "figurino", "cenário", "trailer", "curtametragem", "longametragem", "adaptação", "episódio", "universo"
  ],
  "Palavras Difíceis": [
    "extraordinário", "responsabilidade", "desenvolvimento", "reconhecimento", "interdisciplinar", "otimização", "configuração", "característica", "acessibilidade", "indispensável",
    "inconstitucional", "extraoficialmente", "paralelepípedo", "inconfundivelmente", "desproporcional", "redirecionamento", "questionamento", "aperfeiçoamento", "imprevisibilidade", "extraordinariamente",
    "simultaneamente", "incompatibilidade", "internacionalização", "descentralização", "irreversibilidade", "especificamente", "incondicionalmente", "representatividade", "conscientização", "multidisciplinar",
    "eletrodoméstico", "otorrinolaringologista", "anticonstitucional", "impressionantemente", "intencionalidade", "profissionalizante", "transdisciplinar", "incompreensível", "sustentabilidade", "excepcionalmente"
  ]
};

const CATEGORY_META = {
  "Tecnologia": { icon: "cpu", description: "termos de informática e web" },
  "Escola": { icon: "graduation-cap", description: "vocabulário escolar e acadêmico" },
  "Objetos": { icon: "package", description: "itens do dia a dia" },
  "Esportes": { icon: "dumbbell", description: "palavras de treino e competição" },
  "Música": { icon: "music", description: "ritmo, instrumentos e produção" },
  "Cinema": { icon: "clapperboard", description: "filmes, séries e produção audiovisual" },
  "Palavras Difíceis": { icon: "brain-circuit", description: "termos longos que exigem atenção" }
};

const TIMED_DURATIONS = [15, 30, 60, 120];
const FULL_MODE = "full";
const WORDS_TO_GENERATE = 120;

function normalizeWord(value) {
  return (value ?? "").normalize("NFC").replace(/\s/g, "").toLocaleLowerCase("pt-BR");
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getWordsForSession(category, durationMode) {
  const bank = CATEGORY_BANKS[category] || CATEGORY_BANKS["Tecnologia"];
  if (durationMode === FULL_MODE) return shuffleArray(bank);
  return Array.from({ length: WORDS_TO_GENERATE }, () => bank[Math.floor(Math.random() * bank.length)]);
}

function calculateWpm(correctChars, elapsedSeconds) {
  if (!elapsedSeconds) return 0;
  return Math.round((correctChars / 5) / (elapsedSeconds / 60));
}

function calculateAccuracy(correctChars, typedChars) {
  if (!typedChars) return 100;
  return Math.max(0, Math.round((correctChars / typedChars) * 100));
}

function formatDurationLabel(value) {
  return value === FULL_MODE ? "Até o fim" : `${value}s`;
}

function icon(name, size = 18) {
  const attrs = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  const paths = {
    keyboard: `<svg ${attrs}><path d="M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z"/><path d="M6 12h.01"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M18 12h.01"/><path d="M8 16h8"/></svg>`,
    rotate: `<svg ${attrs}><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>`,
    timer: `<svg ${attrs}><path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/><path d="M12 6v2"/></svg>`,
    gauge: `<svg ${attrs}><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    crosshair: `<svg ${attrs}><circle cx="12" cy="12" r="10"/><path d="M22 12h-4"/><path d="M6 12H2"/><path d="M12 6V2"/><path d="M12 22v-4"/></svg>`,
    trophy: `<svg ${attrs}><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v3a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3a2 2 0 0 1 0 4h-3"/><path d="M7 5H4a2 2 0 0 0 0 4h3"/></svg>`,
    cpu: `<svg ${attrs}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/></svg>`,
    "graduation-cap": `<svg ${attrs}><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    package: `<svg ${attrs}><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    dumbbell: `<svg ${attrs}><path d="M14.4 14.4 9.6 9.6"/><path d="M18.66 18.66 21 21"/><path d="M3 3l2.34 2.34"/><path d="m10.11 5.05 3.84 3.84"/><path d="m9.6 14.4-3.84-3.84"/><path d="m14.4 9.6 3.84 3.84"/><path d="M5.34 5.34 3 7.68"/><path d="m7.68 3-2.34 2.34"/><path d="m21 16.32-2.34 2.34"/><path d="m18.66 21 2.34-2.34"/></svg>`,
    music: `<svg ${attrs}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    clapperboard: `<svg ${attrs}><path d="M4 11h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2Z"/><path d="m4 11-2-5h4l2 5"/><path d="m10 11-2-5h4l2 5"/><path d="m16 11-2-5h4l2 5"/></svg>`,
    "brain-circuit": `<svg ${attrs}><path d="M12 5a3 3 0 0 1 5.2 2.1A3 3 0 0 1 18 13a3 3 0 0 1-2.8 4h-6.4A3 3 0 0 1 6 13a3 3 0 0 1 .8-5.9A3 3 0 0 1 12 5Z"/><path d="M12 5v4"/><path d="M9 13h6"/><path d="M12 17v2"/><path d="M8 9H6"/><path d="M18 9h-2"/></svg>`
  };
  return paths[name] || paths.keyboard;
}

const state = {
  category: "Tecnologia",
  durationMode: 30,
  words: getWordsForSession("Tecnologia", 30),
  input: "",
  inputBuffer: "",
  isComposing: false,
  started: false,
  finished: false,
  bootLoading: true,
  bootProgress: 0,
  loading: false,
  loadingText: "Preparando o teste...",
  timeLeft: 30,
  elapsedSeconds: 0,
  currentIndex: 0,
  submittedWords: [],
  correctChars: 0,
  typedChars: 0,
  rawChars: 0,
  submitWarning: false,
  warningText: "Complete a palavra corretamente para avançar.",
  shakeWord: false
};

const refs = {
  app: document.getElementById("app"),
  hiddenInput: document.getElementById("hiddenInput"),
  viewport: null,
  activeWord: null,
  bootInterval: null,
  bootTimeout: null,
  timerInterval: null,
  loadingTimeout: null,
  warningTimeout: null,
  shakeTimeout: null,
  lastScrolledIndex: -1,
  lastActiveRowTop: -1,
  preservedScrollTop: 0,
  inputBound: false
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

function activePrefixCorrect() {
  return currentWord().startsWith(state.input);
}

function isCurrentExact() {
  return state.input === currentWord() && currentWord().length > 0;
}

function focusInput() {
  if (refs.hiddenInput && !state.loading && !state.bootLoading && !state.finished) {
    refs.hiddenInput.focus({ preventScroll: true });
    const len = refs.hiddenInput.value.length;
    try {
      refs.hiddenInput.setSelectionRange(len, len);
    } catch (e) {}
  }
}

function triggerShake() {
  clearTimeout(refs.shakeTimeout);
  state.shakeWord = false;
  render();
  requestAnimationFrame(() => {
    state.shakeWord = true;
    render();
    refs.shakeTimeout = setTimeout(() => {
      state.shakeWord = false;
      render();
    }, 280);
  });
}

function clearWarningSoon(message = "Complete a palavra corretamente para avançar.") {
  clearTimeout(refs.warningTimeout);
  state.warningText = message;
  state.submitWarning = true;
  triggerShake();
  render();
  refs.warningTimeout = setTimeout(() => {
    state.submitWarning = false;
    render();
  }, 700);
}

function startTimerIfNeeded() {
  if (refs.timerInterval || !state.started || state.finished || state.loading || state.bootLoading) return;
  refs.timerInterval = setInterval(() => {
    state.elapsedSeconds += 1;
    if (!isFullMode()) {
      state.timeLeft = Math.max(0, state.timeLeft - 1);
      if (state.timeLeft <= 0) {
        state.finished = true;
        state.started = false;
        stopTimer();
      }
    }
    render();
  }, 1000);
}

function stopTimer() {
  clearInterval(refs.timerInterval);
  refs.timerInterval = null;
}

function prepareTest(nextDuration = state.durationMode, nextCategory = state.category, label = "Preparando o teste...") {
  clearTimeout(refs.loadingTimeout);
  clearTimeout(refs.warningTimeout);
  clearTimeout(refs.shakeTimeout);
  stopTimer();

  state.loadingText = label;
  state.loading = true;
  state.words = getWordsForSession(nextCategory, nextDuration);
  state.input = "";
  state.inputBuffer = "";
  state.isComposing = false;
  state.started = false;
  state.finished = false;
  state.timeLeft = nextDuration === FULL_MODE ? 0 : nextDuration;
  state.elapsedSeconds = 0;
  state.currentIndex = 0;
  state.submittedWords = [];
  state.correctChars = 0;
  state.typedChars = 0;
  state.rawChars = 0;
  state.submitWarning = false;
  state.warningText = "Complete a palavra corretamente para avançar.";
  state.shakeWord = false;
  refs.lastScrolledIndex = -1;
  refs.lastActiveRowTop = -1;
  refs.preservedScrollTop = 0;

  render();

  refs.loadingTimeout = setTimeout(() => {
    state.loading = false;
    render();
    focusInput();
  }, 900);
}

function restartTest() {
  prepareTest(state.durationMode, state.category, `Carregando palavras de ${state.category.toLowerCase()}...`);
}

function changeDuration(value) {
  state.durationMode = value;
  prepareTest(value, state.category, value === FULL_MODE ? "Carregando modo até o fim..." : `Ajustando sessão para ${value} segundos...`);
}

function changeCategory(value) {
  state.category = value;
  prepareTest(state.durationMode, value, `Carregando categoria ${value.toLowerCase()}...`);
}

function completeWord(typedWord) {
  state.submittedWords = [...state.submittedWords, typedWord];
  state.correctChars += typedWord.length;
  state.typedChars += typedWord.length;
  state.rawChars += typedWord.length;
  state.currentIndex += 1;
  state.input = "";
  state.inputBuffer = "";
  state.submitWarning = false;
  state.shakeWord = false;

  if (state.currentIndex >= state.words.length) {
    state.finished = true;
    state.started = false;
    stopTimer();
  }

  render();
}

function trySubmitWord() {
  if (state.finished || state.loading || state.bootLoading || state.isComposing) return;
  const typedWord = normalizeWord(state.input);

  if (!typedWord) {
    clearWarningSoon("Digite a palavra atual para continuar.");
    return;
  }

  if (typedWord !== currentWord()) {
    clearWarningSoon("A palavra precisa estar totalmente correta para avançar.");
    return;
  }

  completeWord(typedWord);
}

function applyInputValue(rawValue, showWarning = true) {
  const normalizedValue = normalizeWord(rawValue);
  const targetWord = currentWord();

  if (!state.started && normalizedValue.length > 0) {
    state.started = true;
    startTimerIfNeeded();
  }

  if (normalizedValue.length < state.input.length) {
    state.submitWarning = false;
    state.input = normalizedValue;
    state.inputBuffer = rawValue;
    render();
    return;
  }

  if (normalizedValue.length > targetWord.length) {
    state.inputBuffer = state.input;
    if (refs.hiddenInput) refs.hiddenInput.value = state.input;
    render();
    if (showWarning) clearWarningSoon("Essa palavra não aceita mais letras além do tamanho correto.");
    return;
  }

  if (!targetWord.startsWith(normalizedValue)) {
    state.inputBuffer = state.input;
    if (refs.hiddenInput) refs.hiddenInput.value = state.input;
    render();
    if (showWarning) clearWarningSoon("Letra incorreta. Digite apenas a próxima letra certa.");
    return;
  }

  state.submitWarning = false;
  state.input = normalizedValue;
  state.inputBuffer = rawValue;
  render();
}

function ensureActiveWordVisible() {
  if (!refs.activeWord || !refs.viewport) return;

  const wordEl = refs.activeWord;
  const container = refs.viewport;
  const wordTop = wordEl.offsetTop;
  const wordBottom = wordTop + wordEl.offsetHeight;
  const visibleTop = container.scrollTop;
  const visibleBottom = visibleTop + container.clientHeight;

  const topPadding = 110;
  const bottomPadding = 46;
  let targetTop = visibleTop;

  if (wordBottom > visibleBottom - bottomPadding) {
    targetTop = Math.max(0, wordBottom - container.clientHeight + bottomPadding);
  } else if (wordTop < visibleTop + topPadding) {
    targetTop = Math.max(0, wordTop - topPadding);
  }

  if (Math.abs(targetTop - container.scrollTop) > 1) {
    container.scrollTop = targetTop;
  }

  refs.lastActiveRowTop = wordTop;
  refs.preservedScrollTop = container.scrollTop;
}

function bootSequence() {
  refs.bootInterval = setInterval(() => {
    state.bootProgress = Math.min(state.bootProgress + 5, 100);
    render();
  }, 45);

  refs.bootTimeout = setTimeout(() => {
    clearInterval(refs.bootInterval);
    state.bootProgress = 100;
    state.bootLoading = false;
    render();
    focusInput();
  }, 1300);
}

function bindGlobalEvents() {
  window.addEventListener("keydown", (e) => {
    if (e.key === "Tab") e.preventDefault();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r") {
      e.preventDefault();
      restartTest();
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      restartTest();
      return;
    }
    if (e.key === "Enter" && state.finished) {
      e.preventDefault();
      restartTest();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!state.finished && !state.loading && !state.bootLoading && !state.isComposing && document.activeElement !== refs.hiddenInput) {
      focusInput();
    }
  });
}

function createStatCard(iconSvg, label, value, accent = false) {
  return `
    <div class="stat-card ${accent ? "accent" : ""}">
      <div class="stat-head">
        ${iconSvg}
        <span class="stat-label">${label}</span>
      </div>
      <div class="stat-value">${value}</div>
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

function createWordMarkup(word, wordIndex) {
  const submitted = state.submittedWords[wordIndex];
  const isActive = wordIndex === state.currentIndex;
  const isPast = wordIndex < state.currentIndex;
  const isFuture = wordIndex > state.currentIndex;
  const normalizedWord = normalizeWord(word);
  const activeWordOkay = isActive && normalizedWord.startsWith(state.input);

  const wordClasses = ["word"];
  if (isFuture) wordClasses.push("future");
  if (isPast) wordClasses.push("past");
  if (isActive) wordClasses.push("active");
  if (isActive && state.submitWarning) wordClasses.push("warning");
  else if (isActive && activeWordOkay) wordClasses.push("prefix");
  else if (isActive) wordClasses.push("invalid");
  if (isActive && state.shakeWord) wordClasses.push("shake");

  let chars = "";

  normalizedWord.split("").forEach((char, charIndex) => {
    let charClass = "char";
    if (isPast) {
      const typedChar = submitted?.[charIndex];
      charClass += typedChar === char ? " past-correct" : " future";
    } else if (isActive) {
      const typedChar = state.input[charIndex];
      if (typedChar == null) charClass += " default-active";
      else if (typedChar === char) charClass += " current-correct";
      else charClass += " current-wrong";
    } else {
      charClass += " future";
    }

    const showCaret = isActive && charIndex === state.input.length && !state.finished && !state.loading && !state.bootLoading;

    chars += `<span class="${charClass}">${showCaret ? '<span class="caret"></span>' : ""}${char}</span>`;
  });

  return `<span class="${wordClasses.join(" ")}" data-word-index="${wordIndex}">${chars}</span>`;
}

function render() {
  const meta = CATEGORY_META[state.category];
  const wpm = calculateWpm(state.correctChars, Math.max(1, state.elapsedSeconds));
  const accuracy = calculateAccuracy(state.correctChars, state.typedChars);
  const shouldRestoreFocus = document.activeElement === refs.hiddenInput || (!state.bootLoading && !state.loading && !state.finished);
  const previousScrollTop = refs.viewport ? refs.viewport.scrollTop : refs.preservedScrollTop;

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
          <div class="boot-row"><span>Carregando interface</span><span>${state.bootProgress}%</span></div>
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
        <div class="pill-group">
          ${TIMED_DURATIONS.map(item => `<button class="pill-button ${state.durationMode === item ? "active" : ""}" data-duration="${item}">${item}s</button>`).join("")}
          <button class="pill-button ${state.durationMode === FULL_MODE ? "active" : ""}" data-duration="${FULL_MODE}">Até o fim</button>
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
          <div class="mode-chip">modo: <strong style="color:#e5e7eb">${formatDurationLabel(state.durationMode)}</strong></div>
        </div>
        <div class="category-list">
          ${Object.keys(CATEGORY_BANKS).map(item => `
            <button class="category-button ${state.category === item ? "active" : ""}" data-category="${item}">
              ${icon(CATEGORY_META[item].icon, 16)}
              <span>${item}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="stats-grid">
        ${createStatCard(icon("timer", 18), "tempo", isFullMode() ? `${state.elapsedSeconds}s` : `${state.timeLeft}s`, true)}
        ${createStatCard(icon("gauge", 18), "ppm", String(wpm))}
        ${createStatCard(icon("crosshair", 18), "precisão", `${accuracy}%`)}
        ${createStatCard(icon("keyboard", 18), isFullMode() ? "progresso" : "caracteres", isFullMode() ? `${completedCount()}/${state.words.length}` : String(state.rawChars))}
      </section>

      <main>
        <div class="game-card">
          <div class="game-top">
            <div class="status-row">
              <span class="status-dot ${state.loading ? "loading" : state.finished ? "finished" : state.started ? "started" : ""}"></span>
              <span class="status-text">${state.loading ? "carregando..." : state.finished ? "teste concluído" : state.started ? "digitando..." : "comece a digitar para iniciar"}</span>
            </div>
            <button class="restart-button" data-action="restart">${icon("rotate", 16)} Reiniciar</button>
          </div>

          <div class="viewport" data-role="viewport">
            <div class="badges-row">
              <div class="current-word-badge ${state.submitWarning ? "warning" : isCurrentExact() ? "exact" : activePrefixCorrect() ? "prefix-correct" : ""}">
                palavra atual: <strong>${currentWordRaw() || "—"}</strong>
              </div>
              <div class="typing-badge">digitando: <strong style="color:#e5e7eb">${state.input || "..."}</strong></div>
              <div class="warning-badge ${state.submitWarning ? "warning" : ""}">
                ${state.submitWarning ? state.warningText : isCurrentExact() ? "Palavra correta. Pressione espaço para avançar." : "Digite apenas a próxima letra correta da palavra."}
              </div>
            </div>

            <div class="words-wrap">
              ${state.words.map(createWordMarkup).join("")}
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
            <p>Pressione <span style="color:#e5e7eb">espaço</span> apenas quando a palavra estiver correta.</p>
            <p>Categoria: <span style="color:#e5e7eb">${state.category}</span></p>
          </div>
        </div>
      </main>
    </div>

    <div class="modal-overlay ${state.finished ? "show" : ""}">
      <div class="modal-card">
        <div class="modal-head">
          <div class="result-icon">${icon("trophy", 24)}</div>
          <div>
            <h2 class="result-title">Resultado final</h2>
            <p class="modal-subtitle">Sessão encerrada em ${isFullMode() ? `${state.elapsedSeconds}s` : formatDurationLabel(state.durationMode)} • ${state.category}</p>
          </div>
        </div>
        <div class="result-grid">
          ${createResultCard("PPM", String(calculateWpm(state.correctChars, Math.max(1, state.elapsedSeconds))))}
          ${createResultCard("Precisão", `${calculateAccuracy(state.correctChars, state.typedChars)}%`)}
          ${createResultCard(isFullMode() ? "Palavras" : "Caracteres", isFullMode() ? `${completedCount()}/${state.words.length}` : String(state.rawChars))}
        </div>
        <div class="modal-actions">
          <button class="primary-button" data-action="restart">${icon("rotate", 18)} Tentar novamente</button>
          <button class="secondary-button" data-action="new-session">${icon("timer", 18)} Nova sessão</button>
        </div>
      </div>
    </div>
  `;

  refs.viewport = refs.app.querySelector('[data-role="viewport"]');
  refs.activeWord = refs.app.querySelector(`[data-word-index="${state.currentIndex}"]`);

  if (refs.viewport) {
    refs.viewport.scrollTop = previousScrollTop;
    refs.preservedScrollTop = previousScrollTop;
  }

  if (refs.hiddenInput && refs.hiddenInput.value !== state.inputBuffer) {
    refs.hiddenInput.value = state.inputBuffer;
  }

  bindLocalEvents();

  if (refs.lastScrolledIndex !== state.currentIndex) {
    refs.lastScrolledIndex = state.currentIndex;
    ensureActiveWordVisible();
  } else if (refs.viewport) {
    refs.preservedScrollTop = refs.viewport.scrollTop;
  }

  if (shouldRestoreFocus) {
    requestAnimationFrame(() => focusInput());
  }
}


function bindInputEvents() {
  if (!refs.hiddenInput || refs.inputBound) return;
  refs.inputBound = true;

  refs.hiddenInput.addEventListener("input", (e) => {
    if (state.finished || state.loading || state.bootLoading) return;
    const rawValue = e.target.value;
    state.inputBuffer = rawValue;
    if (state.isComposing) return;
    applyInputValue(rawValue, true);
  });

  refs.hiddenInput.addEventListener("keydown", (e) => {
    if (state.finished || state.loading || state.bootLoading) return;
    if (e.key === " ") {
      e.preventDefault();
      trySubmitWord();
      return;
    }
    if (e.key === "Backspace") {
      state.submitWarning = false;
      return;
    }
  });

  refs.hiddenInput.addEventListener("compositionstart", () => {
    state.isComposing = true;
  });

  refs.hiddenInput.addEventListener("compositionend", (e) => {
    state.isComposing = false;
    state.inputBuffer = e.currentTarget.value;
    applyInputValue(e.currentTarget.value, true);
  });

  refs.hiddenInput.addEventListener("blur", () => {
    if (!state.finished && !state.loading && !state.bootLoading) {
      requestAnimationFrame(() => focusInput());
    }
  });
}

function bindLocalEvents() {
  refs.app.querySelectorAll("[data-duration]").forEach(btn => {
    btn.addEventListener("click", () => changeDuration(btn.dataset.duration === FULL_MODE ? FULL_MODE : Number(btn.dataset.duration)));
  });

  refs.app.querySelectorAll("[data-category]").forEach(btn => {
    btn.addEventListener("click", () => changeCategory(btn.dataset.category));
  });

  refs.app.querySelectorAll("[data-action='restart']").forEach(btn => {
    btn.addEventListener("click", restartTest);
  });

  refs.app.querySelectorAll("[data-action='new-session']").forEach(btn => {
    btn.addEventListener("click", () => prepareTest(state.durationMode, state.category, `Reiniciando categoria ${state.category.toLowerCase()}...`));
  });

  if (refs.viewport) {
    refs.viewport.addEventListener("click", () => {
      if (!state.loading && !state.bootLoading) focusInput();
    });
    refs.viewport.addEventListener("scroll", () => {
      refs.preservedScrollTop = refs.viewport.scrollTop;
    });
  }
}

bindGlobalEvents();
bindInputEvents();
render();
bootSequence();
