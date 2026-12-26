// Synthesized retro-modern sound effects using the browser's built-in Web Audio API
// (No external audio files required!)
const SoundFX = (() => {
  let audioCtx = null;
  let enabled = Storage.getSoundEnabled();

  function getContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioCtx = new AudioCtx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function tone(freq, duration, type = "square", volume = 0.08, delay = 0) {
    if (!enabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      Storage.setSoundEnabled(enabled);
      if (enabled) this.click();
      return enabled;
    },
    click() {
      tone(520, 0.04, "triangle", 0.06);
    },
    reelTick() {
      tone(320 + Math.random() * 140, 0.035, "square", 0.04);
    },
    reelLock(reelIndex) {
      const notes = [440, 554, 659];
      tone(notes[reelIndex % notes.length], 0.11, "triangle", 0.09);
    },
    jokerFanfare() {
      tone(523, 0.09, "square", 0.08, 0.0);
      tone(659, 0.09, "square", 0.08, 0.09);
      tone(784, 0.09, "square", 0.08, 0.18);
      tone(1046, 0.22, "square", 0.09, 0.27);
    },
    hintReveal() {
      tone(740, 0.07, "sine", 0.08, 0);
      tone(988, 0.12, "sine", 0.08, 0.07);
    },
    timerTick() {
      tone(880, 0.05, "square", 0.05);
    },
    correct() {
      tone(523, 0.08, "triangle", 0.1, 0);
      tone(659, 0.08, "triangle", 0.1, 0.08);
      tone(784, 0.18, "triangle", 0.1, 0.16);
    },
    wrong() {
      tone(220, 0.14, "sawtooth", 0.07, 0);
      tone(165, 0.22, "sawtooth", 0.07, 0.13);
    },
    gameOver() {
      const melody = [523, 659, 784, 1046];
      melody.forEach((n, i) => tone(n, 0.15, "triangle", 0.09, i * 0.11));
    }
  };
})();
