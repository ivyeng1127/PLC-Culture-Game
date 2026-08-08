// PLC 文化拼图挑战 — 游戏模式一：记忆配对游戏
// 纯原生 JS 实现，不依赖任何外部库/CDN，可离线运行

let gameState = null; // 当前局的完整状态，每次选支柱时重建

// ---------- 台词库（双语：英文在上，中文在下）----------

const IDLE_MESSAGE = { en: "Press Start when you're ready!", cn: "准备好了就按开始！" };

const START_MESSAGES = [
  { en: "Let's begin!", cn: "我们开始喽！" },
  { en: "Ready, go!", cn: "准备好了，出发！" }
];

const WRONG_MESSAGES = [
  { en: "Oops, not quite!", cn: "哦哦，不对哦～" },
  { en: "So close!", cn: "差一点点！" },
  { en: "Try again!", cn: "再试一次吧！" }
];

const ENCOURAGE_MESSAGES = [
  { en: "Keep going, you got this!", cn: "再接再厉，你可以的！" },
  { en: "Don't give up!", cn: "别灰心，继续加油！" },
  { en: "Almost there, stay focused!", cn: "快找到了，加油专心一点！" }
];

const CORRECT_MESSAGES = [
  { en: "Great job!", cn: "你好棒！" },
  { en: "Nailed it!", cn: "太厉害了！" },
  { en: "Awesome match!", cn: "配对成功，好棒！" },
  { en: "You're on fire!", cn: "你超厉害的！" }
];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function setMessage(msg) {
  const el = document.getElementById("game-message");
  if (!el) return;
  el.hidden = false;
  el.innerHTML = `<span class="line-en">${msg.en}</span><span class="line-cn">${msg.cn}</span>`;
  // 重新触发弹跳动画
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}

// ---------- 工具函数 ----------

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = (totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function buildValues(pillarKey) {
  if (pillarKey === "all") return PLC_VALUES;
  return PLC_VALUES.filter((v) => v.pillar === pillarKey);
}

function buildDeck(values) {
  const deck = [];
  values.forEach((v) => {
    deck.push({ uid: `${v.id}-name`, valueId: v.id, type: "name" });
    deck.push({ uid: `${v.id}-keyword`, valueId: v.id, type: "keyword" });
  });
  return shuffle(deck);
}

// ---------- 吉祥物（两个模式共用）----------

function buildMascotsHtml(pillarKey) {
  if (pillarKey === "all") {
    return Object.values(PILLARS)
      .map((p) => `<img class="game-mascot is-small" src="${p.mascot}" alt="${p.mascotAlt}" />`)
      .join("");
  }
  const p = PILLARS[pillarKey];
  return `<img class="game-mascot" src="${p.mascot}" alt="${p.mascotAlt}" />`;
}

// ---------- 渲染整局游戏 ----------

function renderGame(pillarKey) {
  if (gameState && gameState.timerId) clearInterval(gameState.timerId); // 避免切换模式/支柱时计时器残留

  const gameArea = document.getElementById("game-area");
  const values = buildValues(pillarKey);
  const deck = buildDeck(values);

  gameState = {
    pillarKey,
    values,
    totalPairs: values.length,
    matchedIds: new Set(),
    flipped: [],
    flipCount: 0,
    mismatchCount: 0,
    seconds: 0,
    timerId: null,
    started: false,
    paused: false,
    locked: true,
    finished: false
  };

  const cardsHtml = deck
    .map((card) => {
      const value = values.find((v) => v.id === card.valueId);
      const colorVar = `var(${PILLARS[value.pillar].colorVar})`;
      const frontContent =
        card.type === "name"
          ? `<span class="line-en">${value.nameEn}</span><span class="line-cn">${value.nameCn}</span>`
          : `<span class="card-type-label">Keyword 关键词</span><span class="keyword-text">${value.keyword}</span>`;

      return `
        <button type="button" class="memory-card" data-uid="${card.uid}" data-value-id="${card.valueId}">
          <div class="card-inner">
            <div class="card-face card-back" aria-hidden="true">🌼</div>
            <div class="card-face card-front type-${card.type}" style="--pillar-color:${colorVar}">
              ${frontContent}
            </div>
          </div>
        </button>
      `;
    })
    .join("");

  gameArea.innerHTML = `
    <div class="game-board">
      <div class="game-mascots">
        ${buildMascotsHtml(pillarKey)}
      </div>

      <div class="scoreboard">
        <div class="score-item">
          <span class="score-label"><span class="line-en">Flips</span><span class="line-cn">翻牌次数</span></span>
          <span class="score-value" id="flip-count">0</span>
        </div>
        <div class="score-item">
          <span class="score-label"><span class="line-en">Time</span><span class="line-cn">用时</span></span>
          <span class="score-value" id="timer-display">00:00</span>
        </div>
        <div class="score-item">
          <span class="score-label"><span class="line-en">Progress</span><span class="line-cn">配对进度</span></span>
          <span class="score-value" id="progress-display">0 / ${gameState.totalPairs}</span>
        </div>
        <button type="button" id="start-pause-btn" class="control-btn">
          <span class="line-en">Start</span>
          <span class="line-cn">开始</span>
        </button>
      </div>

      <div class="game-message bilingual" id="game-message">
        <span class="line-en">${IDLE_MESSAGE.en}</span>
        <span class="line-cn">${IDLE_MESSAGE.cn}</span>
      </div>

      <div class="win-banner bilingual" id="win-banner" hidden>
        <span class="line-en">All matched! Great job.</span>
        <span class="line-cn">全部配对成功！太棒了。</span>
      </div>

      <div class="card-grid is-locked" id="card-grid">
        ${cardsHtml}
      </div>

      <div class="match-log" id="match-log"></div>
    </div>
  `;

  document.getElementById("start-pause-btn").addEventListener("click", onStartPauseClick);

  document.querySelectorAll(".memory-card").forEach((el) => {
    el.addEventListener("click", () => handleCardClick(el.dataset.uid));
  });
}

// ---------- 开始 / 暂停 ----------

function onStartPauseClick() {
  if (!gameState) return;

  if (gameState.finished) {
    renderGame(gameState.pillarKey); // 再玩一次：重新洗牌
    return;
  }

  if (!gameState.started) {
    gameState.started = true;
    gameState.paused = false;
    startTimer();
    setBoardLocked(false);
    setControlLabel("pause");
    setMessage(pickRandom(START_MESSAGES));
    return;
  }

  if (!gameState.paused) {
    gameState.paused = true;
    stopTimer();
    setBoardLocked(true);
    setControlLabel("resume");
  } else {
    gameState.paused = false;
    startTimer();
    setBoardLocked(false);
    setControlLabel("pause");
  }
}

function setControlLabel(state) {
  const btn = document.getElementById("start-pause-btn");
  if (!btn) return;
  const labels = {
    pause: { en: "Pause", cn: "暂停" },
    resume: { en: "Resume", cn: "继续" },
    again: { en: "Play Again", cn: "再玩一次" }
  };
  const l = labels[state];
  btn.innerHTML = `<span class="line-en">${l.en}</span><span class="line-cn">${l.cn}</span>`;
}

function setBoardLocked(locked) {
  gameState.locked = locked;
  const grid = document.getElementById("card-grid");
  if (grid) grid.classList.toggle("is-locked", locked);
}

// ---------- 计时器：按开始/暂停按钮同步 ----------

function startTimer() {
  stopTimer();
  gameState.timerId = setInterval(() => {
    gameState.seconds += 1;
    const el = document.getElementById("timer-display");
    if (el) el.textContent = formatTime(gameState.seconds);
  }, 1000);
}

function stopTimer() {
  if (gameState.timerId) {
    clearInterval(gameState.timerId);
    gameState.timerId = null;
  }
}

// ---------- 翻牌与配对判定 ----------

function handleCardClick(uid) {
  if (!gameState || !gameState.started || gameState.paused || gameState.locked || gameState.finished) return;

  const cardEl = document.querySelector(`.memory-card[data-uid="${uid}"]`);
  if (!cardEl) return;
  if (cardEl.classList.contains("is-flipped") || cardEl.classList.contains("is-matched")) return;
  if (gameState.flipped.length >= 2) return;

  cardEl.classList.add("is-flipped");
  gameState.flipped.push(uid);
  gameState.flipCount += 1;

  const flipCountEl = document.getElementById("flip-count");
  if (flipCountEl) flipCountEl.textContent = gameState.flipCount;

  if (gameState.flipped.length === 2) {
    setBoardLocked(true);
    setTimeout(evaluateFlip, 700);
  }
}

function evaluateFlip() {
  if (!gameState) return;
  const [uidA, uidB] = gameState.flipped;
  const elA = document.querySelector(`.memory-card[data-uid="${uidA}"]`);
  const elB = document.querySelector(`.memory-card[data-uid="${uidB}"]`);
  if (!elA || !elB) return;

  const valueIdA = elA.dataset.valueId;
  const valueIdB = elB.dataset.valueId;

  if (valueIdA === valueIdB) {
    elA.classList.add("is-matched");
    elB.classList.add("is-matched");
    gameState.matchedIds.add(Number(valueIdA));
    appendMatchDetail(Number(valueIdA));
    updateProgress();
    setMessage(pickRandom(CORRECT_MESSAGES));
  } else {
    elA.classList.remove("is-flipped");
    elB.classList.remove("is-flipped");
    gameState.mismatchCount += 1;
    if (gameState.mismatchCount % 5 === 0) {
      setMessage(pickRandom(ENCOURAGE_MESSAGES));
    } else {
      setMessage(pickRandom(WRONG_MESSAGES));
    }
  }

  gameState.flipped = [];

  if (!gameState.finished) {
    checkWin();
    if (!gameState.finished) {
      setBoardLocked(gameState.paused); // 暂停期间不解锁
    }
  }
}

function updateProgress() {
  const el = document.getElementById("progress-display");
  if (el) el.textContent = `${gameState.matchedIds.size} / ${gameState.totalPairs}`;
}

// 两个模式共用：某条价值内容的完整双语说明卡片（英文在上，中文在下）
function buildValueDetailHtml(valueId) {
  const value = PLC_VALUES.find((v) => v.id === valueId);
  if (!value) return "";

  const pillarInfo = PILLARS[value.pillar];
  const colorVar = `var(${pillarInfo.colorVar})`;
  const habitTag = value.habit ? `<span class="tag-habit">${value.habit}</span>` : "";

  return `
    <div class="match-detail" style="--pillar-color:${colorVar}">
      <div class="match-detail-header">
        <span class="tag-pillar">${pillarInfo.nameEn} ${pillarInfo.nameCn}</span>
        ${habitTag}
      </div>
      <p class="detail-name bilingual-left">
        <span class="line-en">${value.nameEn}</span>
        <span class="line-cn">${value.nameCn}</span>
      </p>
      <p class="detail-desc bilingual-left">
        <span class="line-en">${value.descEn}</span>
        <span class="line-cn">${value.descCn}</span>
      </p>
    </div>
  `;
}

function appendMatchDetail(valueId) {
  const log = document.getElementById("match-log");
  if (!log) return;

  const wrapper = document.createElement("div");
  wrapper.innerHTML = buildValueDetailHtml(valueId).trim();
  log.prepend(wrapper.firstElementChild);
}

// ---------- 胜利判定 ----------

function checkWin() {
  if (gameState.matchedIds.size === gameState.totalPairs) {
    gameState.finished = true;
    gameState.paused = false;
    stopTimer();
    setBoardLocked(true);

    // 全部配对成功时只保留胜利横幅，收起台词气泡，避免两段话同时出现
    const message = document.getElementById("game-message");
    if (message) message.hidden = true;

    const banner = document.getElementById("win-banner");
    if (banner) banner.hidden = false;
    setControlLabel("again");
  }
}

// ==========================================================
// 游戏模式二：情境判断题
// ==========================================================

let quizState = null;

function pickRandomN(arr, n) {
  return shuffle(arr).slice(0, n);
}

// 每个支柱题库都比实际作答的题数多，这里每次都重新随机抽3题，
// "全部挑战"则是每个支柱各抽3题、共9题，再打乱顺序
function buildQuestions(pillarKey) {
  if (pillarKey === "all") {
    const picked = Object.keys(PILLARS).flatMap((key) =>
      pickRandomN(QUIZ_QUESTIONS.filter((q) => q.pillar === key), 3)
    );
    return shuffle(picked);
  }
  return pickRandomN(QUIZ_QUESTIONS.filter((q) => q.pillar === pillarKey), 3);
}

function renderQuiz(pillarKey) {
  if (gameState && gameState.timerId) clearInterval(gameState.timerId); // 从配对游戏切过来时清掉残留计时器

  const gameArea = document.getElementById("game-area");
  const questions = buildQuestions(pillarKey);

  quizState = {
    pillarKey,
    questions,
    currentIndex: 0,
    correctCount: 0,
    answered: false
  };

  gameArea.innerHTML = `
    <div class="game-board">
      <div class="game-mascots">
        ${buildMascotsHtml(pillarKey)}
      </div>
      <div class="quiz-body" id="quiz-body"></div>
    </div>
  `;

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const quizBody = document.getElementById("quiz-body");
  if (!quizBody || !quizState) return;

  if (quizState.currentIndex >= quizState.questions.length) {
    renderQuizComplete();
    return;
  }

  const q = quizState.questions[quizState.currentIndex];
  const shuffledOptions = shuffle(q.options.map((opt, idx) => ({ ...opt, idx })));

  quizBody.innerHTML = `
    <div class="scoreboard">
      <div class="score-item">
        <span class="score-label"><span class="line-en">Question</span><span class="line-cn">题目</span></span>
        <span class="score-value">${quizState.currentIndex + 1} / ${quizState.questions.length}</span>
      </div>
      <div class="score-item">
        <span class="score-label"><span class="line-en">Score</span><span class="line-cn">得分</span></span>
        <span class="score-value">${quizState.correctCount} / ${quizState.questions.length}</span>
      </div>
    </div>

    <div class="quiz-question bilingual-left">
      <span class="line-en">${q.en}</span>
      <span class="line-cn">${q.cn}</span>
    </div>

    <div class="quiz-options" id="quiz-options">
      ${shuffledOptions
        .map(
          (opt, i) => `
            <button type="button" class="quiz-option bilingual-left" data-idx="${opt.idx}">
              <span class="line-en">${String.fromCharCode(65 + i)}. ${opt.en}</span>
              <span class="line-cn">${opt.cn}</span>
            </button>
          `
        )
        .join("")}
    </div>

    <div id="quiz-explanation"></div>

    <div class="quiz-footer" id="quiz-footer" hidden>
      <button type="button" class="control-btn" id="quiz-next-btn">
        <span class="line-en">Next</span>
        <span class="line-cn">下一题</span>
      </button>
    </div>
  `;

  document.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => handleOptionClick(Number(btn.dataset.idx)));
  });
}

function handleOptionClick(optionIdx) {
  if (!quizState || quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.currentIndex];
  if (q.options[optionIdx].correct) {
    quizState.correctCount += 1;
  }

  document.querySelectorAll(".quiz-option").forEach((btn) => {
    const idx = Number(btn.dataset.idx);
    btn.disabled = true;
    if (q.options[idx].correct) {
      btn.classList.add("is-correct"); // 柠檬黄高亮正确选项
    } else if (idx === optionIdx) {
      btn.classList.add("is-wrong");
    }
  });

  const explanationEl = document.getElementById("quiz-explanation");
  if (explanationEl) explanationEl.innerHTML = buildValueDetailHtml(q.targetId);

  const footer = document.getElementById("quiz-footer");
  if (footer) {
    footer.hidden = false;
    document.getElementById("quiz-next-btn").addEventListener("click", () => {
      quizState.currentIndex += 1;
      quizState.answered = false;
      renderQuizQuestion();
    });
  }
}

function renderQuizComplete() {
  const quizBody = document.getElementById("quiz-body");
  if (!quizBody || !quizState) return;

  quizBody.innerHTML = `
    <div class="win-banner bilingual">
      <span class="line-en">Quiz complete! Score: ${quizState.correctCount} / ${quizState.questions.length}</span>
      <span class="line-cn">测验完成！得分：${quizState.correctCount} / ${quizState.questions.length}</span>
    </div>
    <div class="quiz-footer">
      <button type="button" class="control-btn" id="quiz-restart-btn">
        <span class="line-en">Play Again</span>
        <span class="line-cn">再玩一次</span>
      </button>
    </div>
  `;

  document.getElementById("quiz-restart-btn").addEventListener("click", () => {
    renderQuiz(quizState.pillarKey);
  });
}

// ---------- 入口：模式切换 + 支柱按钮点击 ----------

let currentMode = "match"; // 'match' | 'quiz'
let activePillar = null;

function renderCurrentMode() {
  if (!activePillar) return;
  if (currentMode === "match") {
    renderGame(activePillar);
  } else {
    renderQuiz(activePillar);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const pillarButtons = document.querySelectorAll(".pillar-btn");
  const modeButtons = document.querySelectorAll(".mode-btn");

  pillarButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      pillarButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activePillar = btn.dataset.pillar;
      renderCurrentMode();
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentMode = btn.dataset.mode;
      renderCurrentMode();
    });
  });
});
