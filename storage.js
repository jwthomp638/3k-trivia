// Browser local storage layer (acts like two small local tables: Questions & Hall of Fame)
const STORAGE_KEYS = {
  QUESTIONS: "3k_trivia_questions_v1",
  KNOWN_DEFAULTS: "3k_trivia_known_defaults_v1",
  LEADERBOARD: "3k_trivia_leaderboard_v1",
  SOUND: "3k_trivia_sound_v1"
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
      .slice(0, 25); // Keep top 25 scores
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

  getSoundEnabled() {
    const saved = localStorage.getItem(STORAGE_KEYS.SOUND);
    return saved === null ? true : saved === "true";
  },

  setSoundEnabled(enabled) {
    localStorage.setItem(STORAGE_KEYS.SOUND, String(enabled));
  }
};
