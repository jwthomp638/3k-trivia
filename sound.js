// ============================================================================
// VEGAS CASINO SOUND EFFECTS + RETRO LOUNGE MUSIC ENGINE (Web Audio API)
// Zero external MP3 files required — 100% browser-native synthesis!
// ============================================================================
const SoundFX = (() => {
  let audioCtx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;

  let sfxEnabled = Storage.getSfxEnabled();
  let musicEnabled = Storage.getMusicEnabled();
  let masterVolume = Storage.getVolume();

  let loungeInterval = null;
  let loungeStep = 0;

  function ensureContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();

      masterGain = audioCtx.createGain();
      masterGain.gain.value = masterVolume;
      masterGain.connect(audioCtx.destination);

      sfxGain = audioCtx.createGain();
      sfxGain.gain.value = 1.0;
      sfxGain.connect(masterGain);

      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0.28;
      musicGain.connect(masterGain);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Helper: simple musical note oscillator routed to SFX or Music bus
  function playOsc({
    freq,
    endFreq = null,
    duration = 0.15,
    type = "triangle",
    volume = 0.15,
    delay = 0,
    bus = "sfx"
  }) {
    const ctx = ensureContext();
    if (!ctx) return;
    if (bus === "sfx" && !sfxEnabled) return;
    if (bus === "music" && !musicEnabled) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(bus === "music" ? musicGain : sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Helper: short filtered noise burst (for mechanical clunks, coin clinks, brushed snare)
  function playNoise({ duration = 0.06, filterFreq = 1800, volume = 0.08, delay = 0, bus = "sfx" }) {
    const ctx = ensureContext();
    if (!ctx) return;
    if (bus === "sfx" && !sfxEnabled) return;
    if (bus === "music" && !musicEnabled) return;

    const now = ctx.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(bus === "music" ? musicGain : sfxGain);

    src.start(now);
    src.stop(now + duration + 0.02);
  }

  // ==========================================================================
  // RETRO VEGAS COCKTAIL LOUNGE MUSIC LOOP (Smooth Organ Chords + Walking Bass)
  // ==========================================================================
  // 16-step laid-back jazz/lounge progression: Cmaj7 -> Am7 -> Dm7 -> G7
  const LOUNGE_BASS = [
    130.81, 0, 164.81, 0, 196.0, 0, 164.81, 0, // C - E - G - E
    110.0, 0, 130.81, 0, 164.81, 0, 130.81, 0, // A - C - E - C
    146.83, 0, 174.61, 0, 220.0, 0, 174.61, 0, // D - F - A - F
    196.0, 0, 146.83, 0, 164.81, 0, 185.0, 0   // G - D - E - F#
  ];

  const LOUNGE_CHORDS = {
    0: [261.63, 329.63, 392.0, 493.88],   // Cmaj7
    8: [220.0, 261.63, 329.63, 392.0],    // Am7
    16: [293.66, 349.23, 440.0, 523.25],  // Dm7
    24: [246.94, 293.66, 349.23, 392.0]   // G7
  };

  // Subtle retro vibes / bell melody sparkles
  const LOUNGE_SPARKLE = {
    4: 659.25,
    10: 587.33,
    14: 523.25,
    20: 698.46,
    26: 659.25,
    30: 587.33
  };

  function playLoungeStep() {
    if (!musicEnabled) return;
    const step = loungeStep % 32;
    loungeStep += 1;

    // Soft walking upright bass
    const bassFreq = LOUNGE_BASS[step];
    if (bassFreq) {
      playOsc({ freq: bassFreq, duration: 0.36, type: "triangle", volume: 0.24, bus: "music" });
    }

    // Warm Hammond-style organ chord comping
    if (LOUNGE_CHORDS[step]) {
      LOUNGE_CHORDS[step].forEach((n) => {
        playOsc({ freq: n, duration: 1.55, type: "sine", volume: 0.08, bus: "music" });
      });
    } else if (step % 8 === 5) {
      // Syncopated lounge chord stab
      const rootIdx = Math.floor(step / 8) * 8;
      LOUNGE_CHORDS[rootIdx].forEach((n) => {
        playOsc({ freq: n, duration: 0.32, type: "sine", volume: 0.055, bus: "music" });
      });
    }

    // Brushed lounge hi-hat swing
    if (step % 2 === 0) {
      playNoise({ duration: 0.045, filterFreq: 5500, volume: 0.04, bus: "music" });
    }
    if (step % 4 === 2) {
      playNoise({ duration: 0.07, filterFreq: 2800, volume: 0.045, bus: "music" });
    }

    // Occasional vibraphone melody chime
    if (LOUNGE_SPARKLE[step]) {
      playOsc({ freq: LOUNGE_SPARKLE[step], duration: 0.5, type: "sine", volume: 0.07, bus: "music" });
    }
  }

  function startMusicLoop() {
    if (loungeInterval || !musicEnabled) return;
    ensureContext();
    playLoungeStep();
    loungeInterval = setInterval(playLoungeStep, 260);
  }

  function stopMusicLoop() {
    if (loungeInterval) {
      clearInterval(loungeInterval);
      loungeInterval = null;
    }
  }

  // Unlock lounge music on first user click/keypress if user had music left ON
  function unlockOnGesture() {
    if (musicEnabled && !loungeInterval) {
      startMusicLoop();
    }
    window.removeEventListener("pointerdown", unlockOnGesture);
    window.removeEventListener("keydown", unlockOnGesture);
  }
  window.addEventListener("pointerdown", unlockOnGesture);
  window.addEventListener("keydown", unlockOnGesture);

  // ==========================================================================
  // PUBLIC API — VEGAS CASINO SOUND EFFECTS & CONTROLS
  // ==========================================================================
  return {
    isSfxEnabled() {
      return sfxEnabled;
    },
    isMusicEnabled() {
      return musicEnabled;
    },
    getVolume() {
      return masterVolume;
    },

    toggleSfx() {
      sfxEnabled = !sfxEnabled;
      Storage.setSfxEnabled(sfxEnabled);
      if (sfxEnabled) this.click();
      return sfxEnabled;
    },

    toggleMusic() {
      musicEnabled = !musicEnabled;
      Storage.setMusicEnabled(musicEnabled);
      if (musicEnabled) {
        startMusicLoop();
      } else {
        stopMusicLoop();
      }
      return musicEnabled;
    },

    setVolume(val) {
      masterVolume = Math.min(1, Math.max(0, Number(val)));
      Storage.setVolume(masterVolume);
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(masterVolume, audioCtx.currentTime, 0.02);
      }
    },

    // Tactile arcade button press
    click() {
      playOsc({ freq: 620, endFreq: 420, duration: 0.045, type: "triangle", volume: 0.12 });
    },

    // Chunky mechanical slot lever pull + spring release
    leverPull() {
      playNoise({ duration: 0.09, filterFreq: 650, volume: 0.22, delay: 0 });
      playOsc({ freq: 210, endFreq: 85, duration: 0.16, type: "sawtooth", volume: 0.16, delay: 0.02 });
      playOsc({ freq: 140, endFreq: 310, duration: 0.14, type: "triangle", volume: 0.12, delay: 0.18 });
    },

    // Rapid slot drum ratchet click
    reelTick() {
      playNoise({ duration: 0.025, filterFreq: 2200 + Math.random() * 800, volume: 0.09 });
      playOsc({ freq: 380 + Math.random() * 120, duration: 0.028, type: "square", volume: 0.05 });
    },

    // Heavy mechanical casino reel stop clunk + rising chime
    reelLock(reelIndex) {
      const notes = [392.0, 493.88, 587.33]; // G4, B4, D5
      playNoise({ duration: 0.07, filterFreq: 500, volume: 0.2 });
      playOsc({ freq: 130, endFreq: 55, duration: 0.1, type: "triangle", volume: 0.22 });
      playOsc({ freq: notes[reelIndex % notes.length], duration: 0.16, type: "triangle", volume: 0.14, delay: 0.02 });
    },

    // Brassy Vegas Joker fanfare!
    jokerFanfare() {
      const notes = [
        { f: 523.25, d: 0.1, t: 0.0 },
        { f: 659.25, d: 0.1, t: 0.09 },
        { f: 783.99, d: 0.1, t: 0.18 },
        { f: 1046.5, d: 0.34, t: 0.27 }
      ];
      notes.forEach(({ f, d, t }) => {
        playOsc({ freq: f, duration: d, type: "sawtooth", volume: 0.11, delay: t });
        playOsc({ freq: f * 0.5, duration: d, type: "triangle", volume: 0.12, delay: t });
      });
    },

    // Classic TV puzzle-board letter flip "DING!"
    hintReveal() {
      playOsc({ freq: 1046.5, duration: 0.18, type: "sine", volume: 0.16, delay: 0 });
      playOsc({ freq: 1567.98, duration: 0.22, type: "triangle", volume: 0.11, delay: 0.04 });
    },

    // Suspenseful countdown tick-tock
    timerTick(isEvenSecond) {
      const freq = isEvenSecond ? 980 : 760;
      playOsc({ freq, duration: 0.05, type: "square", volume: 0.08 });
    },

    // Bright game-show "DING DING DING!" correct answer
    correct() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playOsc({ freq: f, duration: 0.2, type: "triangle", volume: 0.16, delay: i * 0.07 });
      });
    },

    // Vegas Slot Machine COIN-SHOWER JACKPOT CASCADE!
    jackpot() {
      // Big brassy triumph chord
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playOsc({ freq: f, duration: 0.35, type: "sawtooth", volume: 0.09, delay: i * 0.06 });
      });
      // Tumbling metallic coins hitting the metal hopper tray!
      for (let i = 0; i < 16; i++) {
        const delay = 0.12 + i * 0.055 + Math.random() * 0.025;
        const coinFreq = 2400 + Math.random() * 1400;
        playOsc({ freq: coinFreq, endFreq: coinFreq * 1.06, duration: 0.08, type: "sine", volume: 0.08, delay });
        playNoise({ duration: 0.03, filterFreq: 4800, volume: 0.06, delay });
      }
    },

    // Dramatic Question Steal alert sting!
    stealAlert() {
      playOsc({ freq: 440, endFreq: 880, duration: 0.14, type: "sawtooth", volume: 0.12, delay: 0 });
      playOsc({ freq: 587.33, endFreq: 1174.66, duration: 0.18, type: "sawtooth", volume: 0.12, delay: 0.14 });
    },

    // Campy "Wah-Wah-Wah-Waaaah" sad game-show trombone!
    sadTrombone() {
      const slides = [
        { f: 311.13, ef: 300, d: 0.26, t: 0.0 },   // Eb4
        { f: 293.66, ef: 282, d: 0.26, t: 0.28 },  // D4
        { f: 277.18, ef: 266, d: 0.26, t: 0.56 },  // Db4
        { f: 261.63, ef: 232, d: 0.62, t: 0.84 }   // C4 sliding down!
      ];
      slides.forEach(({ f, ef, d, t }) => {
        playOsc({ freq: f, endFreq: ef, duration: d, type: "sawtooth", volume: 0.11, delay: t });
        playOsc({ freq: f * 0.5, endFreq: ef * 0.5, duration: d, type: "triangle", volume: 0.1, delay: t });
      });
    },

    // Grand Vegas Finale fanfare + coin shower
    gameOver() {
      this.jackpot();
    }
  };
})();
