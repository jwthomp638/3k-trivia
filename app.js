// ============================================================================
// 3K TRIVIA — RETRO-MODERN GAME ENGINE
// ============================================================================
(() => {
  // --- Application State ---
  let questionBank = Storage.getQuestions();
  let playerCount = 2;
  let savedPlayerNames = ["Player 1", "Player 2", "Player 3", "Player 4", "Player 5", "Player 6"];

  let match = null;
  let slotTimerIds = [];
  let countdownInterval = null;

  // --- DOM Helpers ---
  const $ = (id) => document.getElementById(id);

  const views = {
    setup: $("view-setup"),
    play: $("view-play"),
    gameover: $("view-gameover"),
    manager: $("view-manager"),
    leaderboard: $("view-leaderboard")
  };

  const navBtns = document.querySelectorAll(".nav-btn[data-view]");
  const sfxToggleBtn = $("sfx-toggle-btn");
  const musicToggleBtn = $("music-toggle-btn");
  const nextTrackBtn = $("next-track-btn");
  const volumeSlider = $("volume-slider");
  const navQCount = $("nav-q-count");
  const celebrationCanvas = $("celebration-canvas");

  // Setup DOM
  const playerCountPicker = $("player-count-picker");
  const playerNamesList = $("player-names-list");
  const deckSelect = $("deck-select");
  const roundsSelect = $("rounds-select");
  const timerSelect = $("timer-select");
  const stealSelect = $("steal-select");
  const startGameBtn = $("start-game-btn");

  // Play DOM
  const roundIndicator = $("round-indicator");
  const scoreboardPlayers = $("scoreboard-players");
  const activePlayerName = $("active-player-name");
  const turnInstruction = $("turn-instruction");
  const quitMatchBtn = $("quit-match-btn");

  // Slot Machine DOM
  const phaseSlot = $("phase-slot");
  const jokerStatusBanner = $("joker-status-banner");
  const reelButtons = Array.from(document.querySelectorAll(".reel-window"));
  const pullLeverBtn = $("pull-lever-btn");
  const slotLeverHandle = $("slot-lever-handle");
  const slotHelperText = $("slot-helper-text");

  // Question DOM
  const phaseQuestion = $("phase-question");
  const stealBanner = $("steal-banner");
  const stealBannerText = $("steal-banner-text");
  const qCategoryBadge = $("q-category-badge");
  const qJokerBadge = $("q-joker-badge");
  const qStealBadge = $("q-steal-badge");
  const qPointsValue = $("q-points-value");
  const timerBox = $("timer-box");
  const timerText = $("timer-text");
  const timerTrack = $("timer-track");
  const timerFill = $("timer-fill");
  const qText = $("q-text");
  const blanksMeta = $("blanks-meta");
  const letterBoard = $("letter-board");
  const answerForm = $("answer-form");
  const answerInput = $("answer-input");
  const submitAnswerBtn = $("submit-answer-btn");
  const qActionRow = $("q-action-row");
  const buyHintBtn = $("buy-hint-btn");
  const giveUpBtn = $("give-up-btn");
  const turnFeedback = $("turn-feedback");
  const feedbackMessage = $("feedback-message");
  const feedbackSub = $("feedback-sub");
  const nextTurnBtn = $("next-turn-btn");

  // Inline miss notice right below the answer form
  const inlineNotice = document.createElement("p");
  inlineNotice.className = "helper-text";
  inlineNotice.style.color = "var(--pink)";
  inlineNotice.style.fontWeight = "700";
  inlineNotice.style.marginBottom = "12px";
  inlineNotice.hidden = true;
  answerForm.insertAdjacentElement("afterend", inlineNotice);

  // Game Over DOM
  const winnerHeadline = $("winner-headline");
  const winnerSubtext = $("winner-subtext");
  const finalStandings = $("final-standings");
  const playAgainBtn = $("play-again-btn");
  const newSetupBtn = $("new-setup-btn");
  const gotoLeaderboardBtn = $("goto-leaderboard-btn");

  // Question Manager DOM
  const qmForm = $("qm-form");
  const qmFormTitle = $("qm-form-title");
  const qmCancelEdit = $("qm-cancel-edit");
  const qmEditId = $("qm-edit-id");
  const qmCategory = $("qm-category");
  const qmQuestion = $("qm-question");
  const qmAnswer = $("qm-answer");
  const qmAliases = $("qm-aliases");
  const qmSaveBtn = $("qm-save-btn");
  const qmFilterCategory = $("qm-filter-category");
  const qmSearch = $("qm-search");
  const qmFilteredCount = $("qm-filtered-count");
  const qmList = $("qm-list");
  const qmExportBtn = $("qm-export-btn");
  const qmImportInput = $("qm-import-input");
  const qmResetBtn = $("qm-reset-btn");

  // Leaderboard DOM
  const leaderboardTableWrap = $("leaderboard-table-wrap");
  const clearLeaderboardBtn = $("clear-leaderboard-btn");

  // ==========================================================================
  // NAVIGATION & SOUND
  // ==========================================================================
  function showView(name) {
    if (name !== "play") {
      clearTimers();
    }
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
    navBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === name);
    });
    if (name === "manager") renderQuestionManager();
    if (name === "leaderboard") renderLeaderboard();
  }

  function updateAudioControls() {
    const sfxOn = SoundFX.isSfxEnabled();
    const musicOn = SoundFX.isMusicEnabled();
    const track = SoundFX.getCurrentTrack();

    sfxToggleBtn.textContent = sfxOn ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    sfxToggleBtn.classList.toggle("is-on", sfxOn);

    musicToggleBtn.textContent = musicOn ? `🎷 ${track.title}` : "🎷 Lounge: OFF";
    musicToggleBtn.title = musicOn
      ? `Now Playing: ${track.title} by ${track.artist} (Click to pause)`
      : `Click to play Vegas Lounge Jukebox (${track.title})`;
    musicToggleBtn.classList.toggle("is-on", musicOn);

    nextTrackBtn.title = `Skip to next lounge track (Currently: ${track.title} ${track.index + 1}/${track.total})`;
    volumeSlider.value = String(SoundFX.getVolume());
  }

  function updateQuestionCountBadge() {
    navQCount.textContent = String(questionBank.length);
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.click();
      showView(btn.dataset.view);
    });
  });

  $("brand-home").addEventListener("click", () => {
    SoundFX.click();
    showView("setup");
  });

  sfxToggleBtn.addEventListener("click", () => {
    SoundFX.toggleSfx();
    updateAudioControls();
  });

  musicToggleBtn.addEventListener("click", () => {
    SoundFX.toggleMusic();
    updateAudioControls();
  });

  nextTrackBtn.addEventListener("click", () => {
    SoundFX.nextTrack();
    updateAudioControls();
  });

  SoundFX.onTrackChange(() => {
    updateAudioControls();
  });

  volumeSlider.addEventListener("input", () => {
    SoundFX.setVolume(volumeSlider.value);
  });

  // ==========================================================================
  // FALLING GOLD CASINO COINS & VEGAS CONFETTI ANIMATION
  // ==========================================================================
  let celebrationAnimId = null;

  function triggerCelebration(intensity = "jackpot") {
    const ctx = celebrationCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    celebrationCanvas.width = width * dpr;
    celebrationCanvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (celebrationAnimId) cancelAnimationFrame(celebrationAnimId);

    const count = intensity === "podium" ? 110 : 65;
    const confettiColors = ["#ff4f8b", "#2ee6d6", "#ffe285", "#34e08a", "#ffffff"];
    const particles = [];

    for (let i = 0; i < count; i++) {
      const isCoin = i % 2 === 0;
      particles.push({
        isCoin,
        x: Math.random() * width,
        y: -20 - Math.random() * (height * 0.45),
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.5 + Math.random() * 4.2,
        gravity: 0.08 + Math.random() * 0.05,
        size: isCoin ? 12 + Math.random() * 7 : 7 + Math.random() * 6,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: 0.08 + Math.random() * 0.14,
        color: confettiColors[i % confettiColors.length],
        symbol: i % 4 === 0 ? "★" : "$"
      });
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      let active = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.spin += p.spinSpeed;

        if (p.y < height + 40) {
          active += 1;
          ctx.save();
          ctx.translate(p.x, p.y);

          if (p.isCoin) {
            const scaleX = Math.max(0.18, Math.abs(Math.cos(p.spin)));
            ctx.scale(scaleX, 1);

            // Outer gold rim
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fillStyle = "#f5bf42";
            ctx.fill();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = "#fff3b0";
            ctx.stroke();

            // Inner shiny face
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.72, 0, Math.PI * 2);
            ctx.fillStyle = "#ffd966";
            ctx.fill();

            // Coin stamp
            ctx.fillStyle = "#8a5204";
            ctx.font = `bold ${Math.round(p.size * 0.95)}px sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(p.symbol, 0, 1);
          } else {
            ctx.rotate(p.spin);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          }

          ctx.restore();
        }
      }

      if (active > 0) {
        celebrationAnimId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
        celebrationAnimId = null;
      }
    }

    celebrationAnimId = requestAnimationFrame(frame);
  }

  // ==========================================================================
  // SETUP SCREEN
  // ==========================================================================
  function renderPlayerInputs() {
    playerNamesList.innerHTML = "";
    for (let i = 0; i < playerCount; i++) {
      const row = document.createElement("div");
      row.className = "player-name-row";

      const tag = document.createElement("span");
      tag.className = "player-tag";
      tag.textContent = `P${i + 1}`;

      const input = document.createElement("input");
      input.type = "text";
      input.className = "input-field";
      input.maxLength = 24;
      input.value = savedPlayerNames[i] || `Player ${i + 1}`;
      input.placeholder = `Player ${i + 1} / Team Name`;
      input.addEventListener("input", () => {
        savedPlayerNames[i] = input.value;
      });

      row.append(tag, input);
      playerNamesList.appendChild(row);
    }
  }

  playerCountPicker.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    SoundFX.click();
    playerCount = Number(btn.dataset.count);
    playerCountPicker.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.count) === playerCount);
    });
    renderPlayerInputs();
  });

  startGameBtn.addEventListener("click", () => {
    SoundFX.click();
    startNewMatch();
  });

  // ==========================================================================
  // MATCH LIFECYCLE
  // ==========================================================================
  function clearTimers() {
    slotTimerIds.forEach((id) => clearTimeout(id));
    slotTimerIds = [];
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }

  function startNewMatch() {
    if (questionBank.length === 0) {
      alert("Your question bank is empty! Add at least one question in the Question Manager.");
      showView("manager");
      return;
    }

    const inputs = playerNamesList.querySelectorAll("input");
    const players = Array.from({ length: playerCount }, (_, idx) => {
      const raw = inputs[idx] ? inputs[idx].value.trim() : savedPlayerNames[idx];
      const name = raw || `Player ${idx + 1}`;
      savedPlayerNames[idx] = name;
      return { name, score: 0, correct: 0, steals: 0, hintsUsed: 0, turns: 0 };
    });

    match = {
      players,
      deckMode: deckSelect.value, // "all" | "vegas" | "classic"
      totalRounds: Number(roundsSelect.value),
      timerSeconds: Number(timerSelect.value),
      stealEnabled: stealSelect.value === "on",
      currentRound: 1,
      currentPlayerIndex: 0,
      usedQuestionIds: new Set(),
      phase: "slot-ready", // slot-ready | slot-spinning | slot-pick | question | turn-end
      slotResult: null,
      turn: null
    };

    showView("play");
    beginTurn();
  }

  function getActivePlayer() {
    return match.players[match.currentPlayerIndex];
  }

  function renderScoreboard() {
    roundIndicator.textContent = `ROUND ${match.currentRound} / ${match.totalRounds}`;
    scoreboardPlayers.innerHTML = "";

    const isSteal = Boolean(match.turn && match.turn.isSteal && !match.turn.finished);
    const stealerIdx = isSteal ? match.turn.stealerIndex : -1;

    match.players.forEach((player, idx) => {
      const pill = document.createElement("div");
      let cls = "score-pill";
      if (isSteal && idx === stealerIdx) {
        cls += " stealing-player";
      } else if (!isSteal && idx === match.currentPlayerIndex) {
        cls += " active-player";
      }
      pill.className = cls;

      const nameSpan = document.createElement("span");
      nameSpan.textContent = player.name;

      const scoreSpan = document.createElement("span");
      scoreSpan.className = "p-score" + (player.score < 0 ? " negative" : "");
      scoreSpan.textContent = `${player.score}`;

      pill.append(nameSpan, scoreSpan);
      scoreboardPlayers.appendChild(pill);
    });

    if (isSteal) {
      activePlayerName.textContent = `${match.players[stealerIdx].name} (STEAL!)`;
    } else {
      activePlayerName.textContent = getActivePlayer().name;
    }
  }

  function beginTurn() {
    clearTimers();
    match.phase = "slot-ready";
    match.slotResult = null;
    match.turn = null;

    renderScoreboard();
    turnInstruction.textContent = "Pull the lever to spin the 3-reel category slot machine!";

    phaseSlot.hidden = false;
    phaseQuestion.hidden = true;
    jokerStatusBanner.hidden = true;

    pullLeverBtn.disabled = false;
    pullLeverBtn.hidden = false;
    slotLeverHandle.disabled = false;
    slotLeverHandle.classList.remove("pulled");
    slotHelperText.innerHTML =
      "Click the red handle on the right (or hit Space) — watch for <strong>JOKERS</strong>!";

    reelButtons.forEach((btn, i) => {
      btn.disabled = true;
      btn.className = "reel-window";
      btn.querySelector(".reel-num").textContent = `REEL ${i + 1}`;
      btn.querySelector(".reel-value").textContent = "READY";
      btn.querySelector(".reel-sub").textContent = "Pull the handle!";
    });
  }

  quitMatchBtn.addEventListener("click", () => {
    if (confirm("Exit the current match and return to Game Setup?")) {
      clearTimers();
      showView("setup");
    }
  });

  // ==========================================================================
  // 3-REEL SLOT MACHINE & JOKER MECHANIC
  // ==========================================================================
  function getAvailableCategories() {
    let pool = CATEGORIES;
    if (match && match.deckMode === "vegas") {
      pool = VEGAS_CATEGORIES;
    } else if (match && match.deckMode === "classic") {
      pool = CLASSIC_CATEGORIES;
    }
    const withQuestions = pool.filter((cat) =>
      questionBank.some((q) => q.category === cat)
    );
    return withQuestions.length > 0 ? withQuestions : [...new Set(questionBank.map((q) => q.category))];
  }

  function rollSlotOutcome() {
    const available = getAvailableCategories();
    const shuffled = [...available].sort(() => Math.random() - 0.5);

    // Determine Joker count (classic 3-K Trivia feel: ~28% 1 Joker, ~5% 2 Jokers)
    const r = Math.random();
    let jokerCount = 0;
    if (r < 0.05 && available.length >= 1) {
      jokerCount = 2;
    } else if (r < 0.33 && available.length >= 2) {
      jokerCount = 1;
    }

    const categorySlotsNeeded = 3 - jokerCount;
    const reels = [];

    for (let i = 0; i < categorySlotsNeeded; i++) {
      const cat = shuffled[i % shuffled.length];
      reels.push({ type: "category", label: cat });
    }
    for (let j = 0; j < jokerCount; j++) {
      reels.push({ type: "joker", label: "★ JOKER ★" });
    }

    // Shuffle reel positions so Jokers can appear on any reel
    reels.sort(() => Math.random() - 0.5);

    const multiplier = jokerCount === 2 ? 3 : jokerCount === 1 ? 2 : 1;
    return { reels, jokerCount, multiplier };
  }

  function pullLever() {
    if (!match || match.phase !== "slot-ready") return;

    match.phase = "slot-spinning";
    pullLeverBtn.disabled = true;
    slotLeverHandle.disabled = true;
    slotLeverHandle.classList.add("pulled");
    SoundFX.leverPull();
    turnInstruction.textContent = "Reels are spinning — good luck!";

    // Spring the red ball-top handle back upright after the pull
    const springTimeout = setTimeout(() => {
      slotLeverHandle.classList.remove("pulled");
    }, 440);
    slotTimerIds.push(springTimeout);

    const outcome = rollSlotOutcome();
    match.slotResult = outcome;

    const allLabels = [...getAvailableCategories(), "★ JOKER ★"];
    const lockTimes = [650, 1120, 1580];
    const spinIntervals = [];

    reelButtons.forEach((btn, idx) => {
      btn.className = "reel-window spinning";
      btn.querySelector(".reel-sub").textContent = "Spinning...";

      const intervalId = setInterval(() => {
        const randomLabel = allLabels[Math.floor(Math.random() * allLabels.length)];
        btn.querySelector(".reel-value").textContent = randomLabel;
        if (idx === 2) SoundFX.reelTick();
      }, 75);
      spinIntervals.push(intervalId);

      const lockTimeout = setTimeout(() => {
        clearInterval(intervalId);
        const result = outcome.reels[idx];
        btn.classList.remove("spinning");
        btn.querySelector(".reel-value").textContent = result.label;

        if (result.type === "joker") {
          btn.classList.add("is-joker");
          btn.querySelector(".reel-sub").textContent =
            outcome.jokerCount === 2 ? "TRIPLE POINTS!" : "DOUBLE POINTS!";
        } else {
          btn.querySelector(".reel-sub").textContent = "Locked in";
        }

        SoundFX.reelLock(idx);

        // Once the 3rd reel locks, unlock category selection
        if (idx === 2) {
          finishSlotSpin(outcome);
        }
      }, lockTimes[idx]);

      slotTimerIds.push(lockTimeout);
    });
  }

  function finishSlotSpin(outcome) {
    match.phase = "slot-pick";
    pullLeverBtn.hidden = true;

    const basePts = 100 * outcome.multiplier;

    if (outcome.jokerCount > 0) {
      SoundFX.jokerFanfare();
      jokerStatusBanner.hidden = false;
      jokerStatusBanner.textContent =
        outcome.jokerCount === 2
          ? `★ DOUBLE JOKER — TRIPLE POINTS (${basePts} PTS)! ★`
          : `★ JOKER ACTIVE — DOUBLE POINTS (${basePts} PTS)! ★`;
    }

    reelButtons.forEach((btn, idx) => {
      const slot = outcome.reels[idx];
      if (slot.type === "category") {
        btn.disabled = false;
        btn.classList.add("selectable");
        btn.querySelector(".reel-sub").textContent = `Play for ${basePts} pts [Key ${idx + 1}]`;
      } else {
        btn.disabled = true;
      }
    });

    turnInstruction.textContent =
      outcome.jokerCount === 2
        ? `Double Joker! Click your category reel to play for ${basePts} points!`
        : `Choose one of the glowing categories (or press 1, 2, or 3)!`;

    slotHelperText.innerHTML =
      outcome.jokerCount > 0
        ? `<strong>Joker Bonus:</strong> Fewer choices, but worth <strong>${basePts} points</strong>!`
        : `Click a category reel to start the clock for <strong>${basePts} points</strong>.`;
  }

  pullLeverBtn.addEventListener("click", pullLever);
  slotLeverHandle.addEventListener("click", pullLever);

  reelButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      if (!match || match.phase !== "slot-pick") return;
      const slot = match.slotResult.reels[idx];
      if (slot && slot.type === "category") {
        SoundFX.click();
        startQuestionTurn(slot.label, match.slotResult.multiplier);
      }
    });
  });

  // ==========================================================================
  // QUESTION, LETTER BLANKS, HINTS & COUNTDOWN
  // ==========================================================================
  function pickQuestionForCategory(category) {
    const inCat = questionBank.filter((q) => q.category === category);
    let unused = inCat.filter((q) => !match.usedQuestionIds.has(q.id));

    // If all questions in this category were played during this match, recycle this category
    if (unused.length === 0) {
      inCat.forEach((q) => match.usedQuestionIds.delete(q.id));
      unused = inCat;
    }

    const picked = unused[Math.floor(Math.random() * unused.length)];
    match.usedQuestionIds.add(picked.id);
    return picked;
  }

  function startQuestionTurn(category, multiplier) {
    const q = pickQuestionForCategory(category);
    const basePoints = 100 * multiplier;
    const hintCost = 20 * multiplier;
    const minPoints = 20 * multiplier;

    // Identify which character positions in the answer are letters/digits
    const maskIndices = [];
    for (let i = 0; i < q.answer.length; i++) {
      if (/[a-zA-Z0-9]/.test(q.answer[i])) {
        maskIndices.push(i);
      }
    }

    match.phase = "question";
    match.turn = {
      question: q,
      multiplier,
      basePoints,
      currentPoints: basePoints,
      hintCost,
      minPoints,
      maskIndices,
      revealedIndices: new Set(),
      finished: false,
      isSteal: false,
      stealerIndex: -1
    };

    phaseSlot.hidden = true;
    phaseQuestion.hidden = false;
    stealBanner.hidden = true;
    stealBannerText.textContent = "";
    qStealBadge.hidden = true;
    turnFeedback.hidden = true;
    inlineNotice.hidden = true;
    answerForm.hidden = false;
    qActionRow.hidden = false;
    buyHintBtn.hidden = false;
    giveUpBtn.textContent = "Pass Safely (0 pts)";

    turnInstruction.textContent = `Answer for +${basePoints} pts — careful, a wrong guess loses the points!`;

    qCategoryBadge.textContent = category.toUpperCase();
    if (multiplier > 1) {
      qJokerBadge.hidden = false;
      qJokerBadge.textContent = `★ ${multiplier}X JOKER`;
    } else {
      qJokerBadge.hidden = true;
    }

    qText.textContent = q.question;
    answerInput.value = "";
    answerInput.disabled = false;
    submitAnswerBtn.disabled = false;

    updatePointsAndHintUI();
    renderLetterBoard("playing");
    startCountdownTimer(match.timerSeconds);

    // Focus input immediately so player can start typing
    setTimeout(() => answerInput.focus(), 40);
  }

  function updatePointsAndHintUI() {
    const t = match.turn;
    qPointsValue.textContent = `${t.currentPoints} PTS`;

    const remainingHidden = t.maskIndices.length - t.revealedIndices.size;
    const canBuyHint =
      !t.finished &&
      remainingHidden > 1 &&
      t.currentPoints - t.hintCost >= t.minPoints;

    buyHintBtn.disabled = !canBuyHint;
    buyHintBtn.textContent = canBuyHint
      ? `💡 Buy Letter Hint (-${t.hintCost} pts)`
      : remainingHidden <= 1
      ? "💡 Max Hints Reached"
      : `💡 Min Points Floor (${t.minPoints} pts)`;
  }

  function renderLetterBoard(mode, newlyRevealedIndex = -1) {
    // mode: "playing" | "solved" | "missed"
    const t = match.turn;
    const ans = t.question.answer;

    const wordCount = ans.trim().split(/\s+/).length;
    const letterCount = t.maskIndices.length;
    blanksMeta.textContent = `${wordCount} ${wordCount === 1 ? "word" : "words"} • ${letterCount} tiles`;

    letterBoard.innerHTML = "";
    let currentWordEl = document.createElement("div");
    currentWordEl.className = "word-group";
    let waveIndex = 0;

    for (let i = 0; i < ans.length; i++) {
      const ch = ans[i];

      if (ch === " ") {
        if (currentWordEl.childNodes.length > 0) {
          letterBoard.appendChild(currentWordEl);
          currentWordEl = document.createElement("div");
          currentWordEl.className = "word-group";
        }
        continue;
      }

      const tile = document.createElement("span");
      tile.className = "letter-tile";

      const isMaskChar = /[a-zA-Z0-9]/.test(ch);
      if (!isMaskChar) {
        tile.classList.add("punct");
        tile.textContent = ch;
      } else if (mode === "solved") {
        tile.classList.add("solved");
        tile.textContent = ch;
        if (!t.revealedIndices.has(i)) {
          tile.classList.add("flip-in");
          tile.style.animationDelay = `${waveIndex * 45}ms`;
          waveIndex += 1;
        }
      } else if (mode === "missed") {
        tile.classList.add(t.revealedIndices.has(i) ? "hinted" : "missed");
        tile.textContent = ch;
        if (!t.revealedIndices.has(i)) {
          tile.classList.add("flip-in");
          tile.style.animationDelay = `${waveIndex * 45}ms`;
          waveIndex += 1;
        }
      } else if (t.revealedIndices.has(i)) {
        tile.classList.add("hinted");
        tile.textContent = ch;
        if (i === newlyRevealedIndex) {
          tile.classList.add("flip-in");
        }
      } else {
        tile.textContent = "";
      }

      currentWordEl.appendChild(tile);
    }

    if (currentWordEl.childNodes.length > 0) {
      letterBoard.appendChild(currentWordEl);
    }
  }

  function buyHint() {
    if (!match || match.phase !== "question" || match.turn.finished) return;
    const t = match.turn;
    const hidden = t.maskIndices.filter((idx) => !t.revealedIndices.has(idx));

    if (hidden.length <= 1 || t.currentPoints - t.hintCost < t.minPoints) return;

    const revealIdx = hidden[Math.floor(Math.random() * hidden.length)];
    t.revealedIndices.add(revealIdx);
    t.currentPoints = Math.max(t.minPoints, t.currentPoints - t.hintCost);
    getActivePlayer().hintsUsed += 1;

    SoundFX.hintReveal();
    updatePointsAndHintUI();
    renderLetterBoard("playing", revealIdx);
    answerInput.focus();
  }

  buyHintBtn.addEventListener("click", buyHint);

  function startCountdownTimer(seconds) {
    clearTimers();
    const totalSec = seconds;

    if (totalSec <= 0) {
      timerText.textContent = "OFF";
      timerBox.classList.remove("urgent");
      timerTrack.hidden = true;
      return;
    }

    timerTrack.hidden = false;
    timerBox.classList.remove("urgent");
    timerFill.className = "timer-fill";
    timerFill.style.width = "100%";

    const endTime = Date.now() + totalSec * 1000;
    let lastBeepSecond = -1;

    function tick() {
      const remainingMs = Math.max(0, endTime - Date.now());
      const remainingSec = Math.ceil(remainingMs / 1000);
      const pct = (remainingMs / (totalSec * 1000)) * 100;

      timerText.textContent = `00:${String(remainingSec).padStart(2, "0")}`;
      timerFill.style.width = `${pct}%`;

      if (remainingSec <= 5 && remainingSec > 0) {
        timerBox.classList.add("urgent");
        timerFill.className = "timer-fill danger";
        if (remainingSec !== lastBeepSecond) {
          lastBeepSecond = remainingSec;
          SoundFX.timerTick(remainingSec % 2 === 0);
        }
      } else if (remainingSec <= 10) {
        timerFill.className = "timer-fill warn";
      }

      if (remainingMs <= 0) {
        clearTimers();
        handleNoGuessOutcome("timeout");
      }
    }

    tick();
    countdownInterval = setInterval(tick, 200);
  }

  // ==========================================================================
  // FORGIVING ANSWER CHECKER (Normalizes + Allows Small Typos)
  // ==========================================================================
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .trim()
      .replace(/^(the|a|an)\s+/i, "")
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  function isAnswerMatch(userInput, question) {
    const guess = normalizeText(userInput);
    if (!guess) return false;

    const accepted = [question.answer, ...(question.aliases || [])]
      .map(normalizeText)
      .filter(Boolean);

    for (const target of accepted) {
      if (guess === target) return true;

      // Never fuzzy-match numbers (so 1989 doesn't count as 1988)
      const guessDigits = guess.replace(/\D/g, "");
      const targetDigits = target.replace(/\D/g, "");
      if (guessDigits !== targetDigits) continue;

      // Allow 1 typo for words of length 5–8, and 2 typos for length 9+
      const maxDist = target.length >= 9 ? 2 : target.length >= 5 ? 1 : 0;
      if (maxDist > 0 && levenshtein(guess, target) <= maxDist) {
        return true;
      }
    }

    return false;
  }

  function canOfferSteal() {
    return (
      match &&
      match.stealEnabled &&
      match.players.length > 1 &&
      match.turn &&
      !match.turn.isSteal
    );
  }

  function beginStealPhase(reasonText) {
    clearTimers();
    const t = match.turn;
    t.isSteal = true;
    t.stealerIndex = (match.currentPlayerIndex + 1) % match.players.length;

    const stealer = match.players[t.stealerIndex];
    const stealSeconds = match.timerSeconds > 0 ? 12 : 0;

    SoundFX.stealAlert();
    renderScoreboard();

    stealBanner.hidden = false;
    stealBannerText.textContent = `${reasonText} ${stealer.name} can STEAL for +${t.currentPoints} pts (wrong guess = -${t.currentPoints} pts)!`;
    qStealBadge.hidden = false;

    turnInstruction.textContent =
      stealSeconds > 0
        ? `⚡ ${stealer.name} has ${stealSeconds} seconds to steal the board — or Decline safely!`
        : `⚡ ${stealer.name} can steal the board — or Decline safely!`;

    buyHintBtn.hidden = true;
    giveUpBtn.textContent = "Decline Steal (0 pts)";
    inlineNotice.hidden = true;

    answerInput.value = "";
    answerInput.disabled = false;
    submitAnswerBtn.disabled = false;

    startCountdownTimer(stealSeconds);
    setTimeout(() => answerInput.focus(), 40);
  }

  function handleNoGuessOutcome(kind) {
    const t = match.turn;
    const responder = t.isSteal ? match.players[t.stealerIndex] : getActivePlayer();

    if (canOfferSteal()) {
      const reason =
        kind === "timeout"
          ? `${responder.name} ran out of time (0 pts).`
          : `${responder.name} passed safely (0 pts).`;
      beginStealPhase(reason);
      return;
    }

    const headline = t.isSteal
      ? kind === "timeout"
        ? "STEAL CLOCK EXPIRED!"
        : "STEAL DECLINED"
      : kind === "timeout"
      ? "TIME'S UP!"
      : "PASSED SAFELY (0 PTS)";

    concludeTurn({
      wasCorrect: false,
      headline,
      subtext: `The answer was: ${t.question.answer}`
    });
  }

  answerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!match || match.phase !== "question" || match.turn.finished) return;

    const guess = answerInput.value.trim();
    if (!guess) return;

    const t = match.turn;
    const responder = t.isSteal ? match.players[t.stealerIndex] : getActivePlayer();

    if (isAnswerMatch(guess, t.question)) {
      responder.score += t.currentPoints;
      if (t.isSteal) {
        responder.steals += 1;
        concludeTurn({
          wasCorrect: true,
          celebration: "steal",
          headline: `⚡ STOLEN BY ${responder.name.toUpperCase()}! +${t.currentPoints} PTS! ⚡`,
          subtext: `${responder.name} snatched "${t.question.answer}" right off the board!`
        });
      } else {
        responder.correct += 1;
        const isJokerWin = t.multiplier > 1;
        concludeTurn({
          wasCorrect: true,
          celebration: isJokerWin ? "jackpot" : "none",
          headline: isJokerWin
            ? `🎰 JOKER JACKPOT! +${t.currentPoints} POINTS! 🎰`
            : `★ DING DING DING! +${t.currentPoints} POINTS! ★`,
          subtext: `${responder.name} nailed "${t.question.answer}"!`
        });
      }
    } else {
      // High-stakes Vegas rule: a wrong guess loses the question's current point value!
      responder.score -= t.currentPoints;
      renderScoreboard();

      if (canOfferSteal()) {
        beginStealPhase(`${responder.name} guessed "${guess}" and LOST ${t.currentPoints} pts!`);
      } else {
        concludeTurn({
          wasCorrect: false,
          headline: t.isSteal
            ? `STEAL MISSED! ${responder.name} LOSES ${t.currentPoints} PTS!`
            : `WRONG GUESS! -${t.currentPoints} POINTS!`,
          subtext: `"${guess}" wasn't it — the answer was: ${t.question.answer}`
        });
      }
    }
  });

  giveUpBtn.addEventListener("click", () => {
    if (!match || match.phase !== "question" || match.turn.finished) return;
    handleNoGuessOutcome("pass");
  });

  function concludeTurn({ wasCorrect, headline, subtext, celebration = "none" }) {
    clearTimers();
    const t = match.turn;
    t.finished = true;
    match.phase = "turn-end";

    // Regular turn count increments once for the player whose turn it originally was
    getActivePlayer().turns += 1;

    stealBanner.hidden = true;
    stealBannerText.textContent = "";
    qStealBadge.hidden = true;
    inlineNotice.hidden = true;
    answerForm.hidden = true;
    qActionRow.hidden = true;

    if (wasCorrect) {
      if (celebration === "jackpot" || celebration === "steal") {
        SoundFX.jackpot();
        triggerCelebration(celebration);
      } else {
        SoundFX.correct();
      }
      renderLetterBoard("solved");
      turnFeedback.className = "turn-feedback is-correct";
    } else {
      SoundFX.sadTrombone();
      renderLetterBoard("missed");
      turnFeedback.className = "turn-feedback is-wrong";
    }

    feedbackMessage.textContent = headline;
    feedbackSub.textContent = subtext;

    renderScoreboard();

    // Determine next button label
    const isLastTurnOfMatch =
      match.currentRound === match.totalRounds &&
      match.currentPlayerIndex === match.players.length - 1;

    if (isLastTurnOfMatch) {
      nextTurnBtn.textContent = "🏆 See Final Results [ENTER]";
    } else {
      const nextIdx = (match.currentPlayerIndex + 1) % match.players.length;
      nextTurnBtn.textContent = `Next Turn: ${match.players[nextIdx].name} → [ENTER]`;
    }

    turnFeedback.hidden = false;
    nextTurnBtn.focus();
  }

  function advanceTurn() {
    if (!match || match.phase !== "turn-end") return;
    SoundFX.click();

    const isLastPlayerInRound = match.currentPlayerIndex === match.players.length - 1;
    if (isLastPlayerInRound) {
      if (match.currentRound >= match.totalRounds) {
        finishMatch();
        return;
      }
      match.currentRound += 1;
      match.currentPlayerIndex = 0;
    } else {
      match.currentPlayerIndex += 1;
    }

    beginTurn();
  }

  nextTurnBtn.addEventListener("click", advanceTurn);

  // ==========================================================================
  // GAME OVER & HALL OF FAME SAVING
  // ==========================================================================
  function finishMatch() {
    clearTimers();
    SoundFX.gameOver();
    triggerCelebration("podium");

    const sorted = [...match.players].sort((a, b) => b.score - a.score || b.correct - a.correct);
    const topScore = sorted[0].score;
    const winners = sorted.filter((p) => p.score === topScore);

    if (winners.length > 1) {
      winnerHeadline.textContent = `🤝 It's a Tie! (${winners.map((w) => w.name).join(" & ")})`;
    } else {
      winnerHeadline.textContent = `🏆 ${winners[0].name} Wins!`;
    }

    winnerSubtext.textContent = `Completed ${match.totalRounds} rounds • Scores saved to the Hall of Fame.`;

    finalStandings.innerHTML = "";
    sorted.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "standing-row" + (idx === 0 ? " rank-1" : "");

      const left = document.createElement("div");
      left.className = "standing-left";

      const rank = document.createElement("span");
      rank.className = "standing-rank";
      rank.textContent = `#${idx + 1}`;

      const info = document.createElement("div");
      const nameEl = document.createElement("strong");
      nameEl.textContent = p.name;
      const meta = document.createElement("div");
      meta.className = "standing-meta";
      const stealStr = p.steals > 0 ? ` • ${p.steals} ${p.steals === 1 ? "steal" : "steals"}` : "";
      meta.textContent = `${p.correct}/${p.turns} correct${stealStr} • ${p.hintsUsed} hints used`;
      info.append(nameEl, meta);

      left.append(rank, info);

      const scoreEl = document.createElement("span");
      scoreEl.className = "standing-score";
      scoreEl.textContent = `${p.score} PTS`;

      row.append(left, scoreEl);
      finalStandings.appendChild(row);
    });

    // Save to browser Hall of Fame leaderboard
    const dateStr = new Date().toLocaleDateString();
    const entries = sorted.map((p) => ({
      name: p.name,
      score: p.score,
      correct: p.correct,
      turns: p.turns,
      rounds: match.totalRounds,
      date: dateStr
    }));
    Storage.addLeaderboardEntries(entries);

    showView("gameover");
  }

  playAgainBtn.addEventListener("click", () => {
    SoundFX.click();
    startNewMatch();
  });

  newSetupBtn.addEventListener("click", () => {
    SoundFX.click();
    showView("setup");
  });

  gotoLeaderboardBtn.addEventListener("click", () => {
    SoundFX.click();
    showView("leaderboard");
  });

  // ==========================================================================
  // KEYBOARD SHORTCUTS (Slot Machine Space/Enter + Reel 1/2/3)
  // ==========================================================================
  document.addEventListener("keydown", (e) => {
    if (!views.play.classList.contains("active") || !match) return;

    // Ignore shortcuts while typing in the answer input
    if (document.activeElement === answerInput) return;

    if (match.phase === "slot-ready" && (e.code === "Space" || e.key === "Enter")) {
      e.preventDefault();
      pullLever();
    } else if (match.phase === "slot-pick" && ["1", "2", "3"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const slot = match.slotResult.reels[idx];
      if (slot && slot.type === "category") {
        e.preventDefault();
        SoundFX.click();
        startQuestionTurn(slot.label, match.slotResult.multiplier);
      }
    } else if (match.phase === "turn-end" && e.key === "Enter") {
      e.preventDefault();
      advanceTurn();
    }
  });

  // ==========================================================================
  // CUSTOM QUESTION MANAGER (ADD / EDIT / DELETE / SEARCH / EXPORT / IMPORT)
  // ==========================================================================
  function populateCategorySelects() {
    qmCategory.innerHTML = "";
    qmFilterCategory.innerHTML = '<option value="ALL">All Categories</option>';

    CATEGORIES.forEach((cat) => {
      const opt1 = document.createElement("option");
      opt1.value = cat;
      opt1.textContent = cat;
      qmCategory.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = cat;
      opt2.textContent = cat;
      qmFilterCategory.appendChild(opt2);
    });
  }

  function resetManagerForm() {
    qmEditId.value = "";
    qmForm.reset();
    qmFormTitle.textContent = "Add New Trivia Question";
    qmSaveBtn.textContent = "+ Save Question";
    qmCancelEdit.hidden = true;
  }

  function renderQuestionManager() {
    const catFilter = qmFilterCategory.value;
    const search = qmSearch.value.trim().toLowerCase();

    const filtered = questionBank.filter((q) => {
      const matchCat = catFilter === "ALL" || q.category === catFilter;
      const matchSearch =
        !search ||
        q.question.toLowerCase().includes(search) ||
        q.answer.toLowerCase().includes(search) ||
        (q.aliases || []).some((a) => a.toLowerCase().includes(search));
      return matchCat && matchSearch;
    });

    qmFilteredCount.textContent = String(filtered.length);
    qmList.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No questions match your filter.";
      qmList.appendChild(empty);
      return;
    }

    filtered.forEach((q) => {
      const item = document.createElement("div");
      item.className = "qm-item";

      const top = document.createElement("div");
      top.className = "qm-item-top";

      const badge = document.createElement("span");
      badge.className = "pill pill-teal";
      badge.textContent = q.category;

      const actions = document.createElement("div");
      actions.className = "qm-item-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-arcade-teal btn-small";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        qmEditId.value = q.id;
        qmCategory.value = q.category;
        qmQuestion.value = q.question;
        qmAnswer.value = q.answer;
        qmAliases.value = (q.aliases || []).join(", ");
        qmFormTitle.textContent = "Edit Trivia Question";
        qmSaveBtn.textContent = "✓ Update Question";
        qmCancelEdit.hidden = false;
        qmQuestion.focus();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-arcade-red btn-small";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        if (!confirm(`Delete this question?\n\n"${q.question}"`)) return;
        questionBank = questionBank.filter((entry) => entry.id !== q.id);
        Storage.saveQuestions(questionBank);
        updateQuestionCountBadge();
        renderQuestionManager();
      });

      actions.append(editBtn, delBtn);
      top.append(badge, actions);

      const qEl = document.createElement("p");
      qEl.className = "qm-item-q";
      qEl.textContent = q.question;

      const aEl = document.createElement("p");
      aEl.className = "qm-item-a";
      const aliasStr = q.aliases && q.aliases.length > 0 ? `  (also accepts: ${q.aliases.join(", ")})` : "";
      aEl.textContent = `Answer: ${q.answer}${aliasStr}`;

      item.append(top, qEl, aEl);
      qmList.appendChild(item);
    });
  }

  qmForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = qmCategory.value;
    const question = qmQuestion.value.trim();
    const answer = qmAnswer.value.trim();
    const aliases = qmAliases.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!question || !answer) return;

    const editId = qmEditId.value;
    if (editId) {
      const target = questionBank.find((q) => q.id === editId);
      if (target) {
        target.category = category;
        target.question = question;
        target.answer = answer;
        target.aliases = aliases;
      }
    } else {
      questionBank.unshift({
        id: `custom-${Date.now()}`,
        category,
        question,
        answer,
        aliases
      });
    }

    Storage.saveQuestions(questionBank);
    SoundFX.click();
    updateQuestionCountBadge();
    resetManagerForm();
    renderQuestionManager();
  });

  qmCancelEdit.addEventListener("click", resetManagerForm);
  qmFilterCategory.addEventListener("change", renderQuestionManager);
  qmSearch.addEventListener("input", renderQuestionManager);

  qmExportBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(questionBank, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "3k-trivia-questions.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  qmImportInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error("Expected a JSON list of questions.");
        const valid = parsed.filter(
          (item) => item && typeof item.question === "string" && typeof item.answer === "string"
        );
        if (valid.length === 0) throw new Error("No valid questions found in that file.");

        const normalized = valid.map((item, idx) => ({
          id: item.id || `import-${Date.now()}-${idx}`,
          category: CATEGORIES.includes(item.category) ? item.category : "General",
          question: item.question.trim(),
          answer: item.answer.trim(),
          aliases: Array.isArray(item.aliases) ? item.aliases : []
        }));

        if (confirm(`Import ${normalized.length} questions? Click OK to replace your current bank (Cancel to abort).`)) {
          questionBank = normalized;
          Storage.saveQuestions(questionBank);
          updateQuestionCountBadge();
          renderQuestionManager();
        }
      } catch (err) {
        alert(`Could not import file: ${err.message}`);
      }
    };
    reader.readAsText(file);
    qmImportInput.value = "";
  });

  qmResetBtn.addEventListener("click", () => {
    if (!confirm(`Reset your question bank back to the ${DEFAULT_QUESTIONS.length} built-in starter questions?`)) return;
    questionBank = Storage.resetQuestions();
    updateQuestionCountBadge();
    resetManagerForm();
    renderQuestionManager();
  });

  // ==========================================================================
  // HALL OF FAME LEADERBOARD
  // ==========================================================================
  function renderLeaderboard() {
    const entries = Storage.getLeaderboard();
    leaderboardTableWrap.innerHTML = "";

    if (entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No scores recorded yet. Finish a match to claim the #1 spot!";
      leaderboardTableWrap.appendChild(empty);
      return;
    }

    const table = document.createElement("table");
    table.className = "lb-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>Rank</th>
          <th>Player / Team</th>
          <th>Score</th>
          <th>Accuracy</th>
          <th>Rounds</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    entries.forEach((entry, idx) => {
      const tr = document.createElement("tr");

      const tdRank = document.createElement("td");
      tdRank.textContent = `#${idx + 1}`;

      const tdName = document.createElement("td");
      tdName.textContent = entry.name;

      const tdScore = document.createElement("td");
      tdScore.className = "score-col";
      tdScore.textContent = `${entry.score} PTS`;

      const tdAcc = document.createElement("td");
      tdAcc.textContent = `${entry.correct}/${entry.turns}`;

      const tdRounds = document.createElement("td");
      tdRounds.textContent = String(entry.rounds);

      const tdDate = document.createElement("td");
      tdDate.textContent = entry.date || "";

      tr.append(tdRank, tdName, tdScore, tdAcc, tdRounds, tdDate);
      tbody.appendChild(tr);
    });

    leaderboardTableWrap.appendChild(table);
  }

  clearLeaderboardBtn.addEventListener("click", () => {
    if (!confirm("Clear all saved Hall of Fame scores?")) return;
    Storage.clearLeaderboard();
    renderLeaderboard();
  });

  // ==========================================================================
  // INITIALIZE APP
  // ==========================================================================
  populateCategorySelects();
  renderPlayerInputs();
  updateAudioControls();
  updateQuestionCountBadge();
  renderLeaderboard();
})();
