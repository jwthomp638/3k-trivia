// Browser local storage layer (Questions, Hall of Fame, and Audio Settings)
const STORAGE_KEYS = {
  QUESTIONS: "3k_trivia_questions_v1",
  KNOWN_DEFAULTS: "3k_trivia_known_defaults_v1",
  LEADERBOARD: "3k_trivia_leaderboard_v1",
  SFX: "3k_trivia_sound_v1",
  MUSIC: "3k_trivia_music_v1",
  VOLUME: "3k_trivia_volume_v1"
};

const Storage = {
  // Load active question bank (automatically merges any newly added built-in questions)
  getQuestions() {
    const allDefaultIds = DEFAULT_QUESTIONS.map((q) => q.id);
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const knownRaw = localStorage.getItem(STORAGE_KEYS.KNOWN_DEFAULTS);
          const knownIds = new Set(knownRaw ? JSON.parse(knownRaw) : parsed.map((q) => q.id));
          const existingIds = new Set(parsed.map((q) => q.id));
          const brandNewDefaults = DEFAULT_QUESTIONS.filter(
            (q) => !knownIds.has(q.id) && !existingIds.has(q.id)
          ).map((q) => ({ ...q, aliases: [...(q.aliases || [])] }));

          if (brandNewDefaults.length > 0) {
            const merged = [...parsed, ...brandNewDefaults];
            this.saveQuestions(merged);
            localStorage.setItem(STORAGE_KEYS.KNOWN_DEFAULTS, JSON.stringify(allDefaultIds));
            return merged;
          }
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Could not read saved questions:", err);
    }
    return DEFAULT_QUESTIONS.map((q) => ({ ...q, aliases: [...(q.aliases || [])] }));
  },

  saveQuestions(questions) {
    try {
      localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
      localStorage.setItem(
        STORAGE_KEYS.KNOWN_DEFAULTS,
        JSON.stringify(DEFAULT_QUESTIONS.map((q) => q.id))
      );
    } catch (err) {
      console.warn("Could not save questions:", err);
    }
  },

  resetQuestions() {
    localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
    localStorage.removeItem(STORAGE_KEYS.KNOWN_DEFAULTS);
    return this.getQuestions();
  },

  // Hall of Fame Leaderboard
  getLeaderboard() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.warn("Could not read leaderboard:", err);
    }
    return [];
  },

  addLeaderboardEntries(entries) {
    const current = this.getLeaderboard();
    const combined = [...current, ...entries]
      .sort((a, b) => b.score - a.score || b.correct - a.correct)
      .slice(0, 25);
    try {
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(combined));
    } catch (err) {
      console.warn("Could not save leaderboard:", err);
    }
    return combined;
  },

  clearLeaderboard() {
    localStorage.removeItem(STORAGE_KEYS.LEADERBOARD);
  },

  // Audio Settings
  getSfxEnabled() {
    const saved = localStorage.getItem(STORAGE_KEYS.SFX);
    return saved === null ? true : saved === "true";
  },

  setSfxEnabled(enabled) {
    localStorage.setItem(STORAGE_KEYS.SFX, String(enabled));
  },

  getMusicEnabled() {
    const saved = localStorage.getItem(STORAGE_KEYS.MUSIC);
    // Default lounge music OFF until toggled on (browser autoplay friendly, one click to turn on!)
    return saved === null ? false : saved === "true";
  },

  setMusicEnabled(enabled) {
    localStorage.setItem(STORAGE_KEYS.MUSIC, String(enabled));
  },

  getVolume() {
    const saved = localStorage.getItem(STORAGE_KEYS.VOLUME);
    const num = saved === null ? 0.85 : Number(saved);
    return Number.isFinite(num) ? Math.min(1, Math.max(0, num)) : 0.85;
  },

  setVolume(val) {
    localStorage.setItem(STORAGE_KEYS.VOLUME, String(val));
  }
};
