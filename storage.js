// Browser local storage layer (acts like two small local tables: Questions & Hall of Fame)
const STORAGE_KEYS = {
  QUESTIONS: "3k_trivia_questions_v1",
  LEADERBOARD: "3k_trivia_leaderboard_v1",
  SOUND: "3k_trivia_sound_v1"
};

const Storage = {
  // Load active question bank (falls back to DEFAULT_QUESTIONS on first launch)
  getQuestions() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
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
    } catch (err) {
      console.warn("Could not save questions:", err);
    }
  },

  resetQuestions() {
    localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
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
