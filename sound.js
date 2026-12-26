// ============================================================================
// VEGAS RAT PACK LOUNGE & CASINO SOUND ENGINE (Web Audio API)
// Authentic 1960s Sands Copa Room Swing + Punchy Casino SFX
// ============================================================================
const SoundFX = (() => {
  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let musicGain = null;
  let sfxGain = null;

  let sfxEnabled = Storage.getSfxEnabled();
  let musicEnabled = Storage.getMusicEnabled();
  let masterVolume = Storage.getVolume();

  let loungeTimeout = null;
  let loungeStep = 0;

  function ensureContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();

      // Master compressor keeps laptop speakers loud, punchy, and distortion-free
      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 6;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.14;
      compressor.connect(audioCtx.destination);

      masterGain = audioCtx.createGain();
      masterGain.gain.value = masterVolume;
      masterGain.connect(compressor);

      sfxGain = audioCtx.createGain();
      sfxGain.gain.value = 1.45;
      sfxGain.connect(masterGain);

      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0.78;
      musicGain.connect(masterGain);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Helper: warm oscillator with optional low-pass filter (great for brass, upright bass, Rhodes)
  function playTone({
    freq,
    endFreq = null,
    duration = 0.2,
    type = "triangle",
    volume = 0.28,
    delay = 0,
    attack = 0.012,
    filterFreq = null,
    filterEndFreq = null,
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
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    let lastNode = osc;
    if (filterFreq !== null) {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterFreq, now);
      if (filterEndFreq !== null) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(80, filterEndFreq), now + duration);
      }
      filter.Q.value = 1.8;
      lastNode.connect(filter);
      lastNode = filter;
    }

    lastNode.connect(gain);
    gain.connect(bus === "music" ? musicGain : sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  // Helper: filtered noise burst (swing ride cymbal, brushed hi-hat, slot clunks, coin clinks)
  function playNoise({
    duration = 0.08,
    filterType = "bandpass",
    filterFreq = 2400,
    q = 1.4,
    volume = 0.18,
    delay = 0,
    bus = "sfx"
  }) {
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
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(bus === "music" ? musicGain : sfxGain);

    src.start(now);
    src.stop(now + duration + 0.03);
  }

  // ==========================================================================
  // 1960s SANDS COPA ROOM / RAT PACK BIG-BAND SWING LOUNGE LOOP (Key of Bb!)
  // Uses authentic 2:1 jazz swing timing ("spang-a-lang" ride + walking bass +
  // jazz piano comping + warm muted brass stabs + Vegas vibraphone melody)
  // ==========================================================================
  // 8-bar jazz turnaround (64 swung eighth-note steps, 8 steps per bar):
  // Bar 0: BbMaj7 | Bar 1: G7#5 | Bar 2: Cm7 | Bar 3: F7
  // Bar 4: Dm7    | Bar 5: G7   | Bar 6: Cm7 | Bar 7: F7b9 (turnaround)
  const WALKING_BASS = [
    // Bar 0 (BbMaj7): Bb1 - D2 - F2 - G2
    58.27, 0, 73.42, 0, 87.31, 0, 98.0, 0,
    // Bar 1 (G7): G1 - B1 - D2 - F2
    98.0, 0, 61.74, 0, 73.42, 0, 87.31, 0,
    // Bar 2 (Cm7): C2 - Eb2 - G2 - A2
    65.41, 0, 77.78, 0, 98.0, 0, 110.0, 0,
    // Bar 3 (F7): F1 - A1 - C2 - Eb2
    87.31, 0, 110.0, 0, 65.41, 0, 77.78, 0,
    // Bar 4 (Dm7): D2 - F2 - A2 - C3
    73.42, 0, 87.31, 0, 110.0, 0, 130.81, 0,
    // Bar 5 (G7): G1 - B1 - D2 - F2
    98.0, 0, 61.74, 0, 73.42, 0, 87.31, 0,
    // Bar 6 (Cm7): C2 - G1 - Eb2 - G2
    65.41, 0, 98.0, 0, 77.78, 0, 98.0, 0,
    // Bar 7 (F7): F1 - A1 - C2 - A1 (leads back to Bb!)
    87.31, 0, 110.0, 0, 65.41, 0, 55.0, 0
  ];

  // Rich jazz 7th/9th piano & muted brass voicings per bar
  const BAR_CHORDS = [
    [233.08, 293.66, 349.23, 440.0],  // BbMaj7 (Bb3, D4, F4, A4)
    [246.94, 311.13, 349.23, 392.0],  // G7#5   (B3, D#4, F4, G4)
    [233.08, 261.63, 311.13, 392.0],  // Cm7    (Bb3, C4, Eb4, G4)
    [220.0, 261.63, 311.13, 349.23],  // F7     (A3, C4, Eb4, F4)
    [261.63, 293.66, 349.23, 440.0],  // Dm7    (C4, D4, F4, A4)
    [246.94, 293.66, 349.23, 440.0],  // G9     (B3, D4, F4, A4)
    [233.08, 261.63, 311.13, 392.0],  // Cm7    (Bb3, C4, Eb4, G4)
    [220.0, 277.18, 311.13, 392.0]    // F13b9  (A3, Db4, Eb4, G4)
  ];

  // Smooth Sinatra-era Vegas lounge vibraphone / muted horn melody
  const LOUNGE_MELODY = {
    0: { f: 587.33, d: 0.45 },  // D5
    3: { f: 698.46, d: 0.35 },  // F5
    6: { f: 587.33, d: 0.32 },  // D5
    8: { f: 622.25, d: 0.55 },  // Eb5
    12: { f: 587.33, d: 0.32 }, // D5
    14: { f: 523.25, d: 0.28 }, // C5
    16: { f: 466.16, d: 0.55 }, // Bb4
    20: { f: 523.25, d: 0.35 }, // C5
    24: { f: 587.33, d: 0.45 }, // D5
    27: { f: 523.25, d: 0.3 },  // C5
    32: { f: 698.46, d: 0.48 }, // F5
    35: { f: 783.99, d: 0.35 }, // G5
    38: { f: 698.46, d: 0.32 }, // F5
    40: { f: 587.33, d: 0.52 }, // D5
    46: { f: 523.25, d: 0.3 },  // C5
    48: { f: 622.25, d: 0.48 }, // Eb5
    52: { f: 587.33, d: 0.34 }, // D5
    56: { f: 523.25, d: 0.42 }, // C5
    59: { f: 466.16, d: 0.48 }  // Bb4
  };

  function playSwingPianoChord(notes, duration, vol = 0.14) {
    notes.forEach((n, idx) => {
      playTone({
        freq: n,
        duration,
        type: "triangle",
        volume: vol,
        delay: idx * 0.01,
        attack: 0.008,
        filterFreq: 1900,
        filterEndFreq: 750,
        bus: "music"
      });
    });
  }

  function playMutedBrassStab(notes, duration = 0.28, vol = 0.11) {
    notes.forEach((n) => {
      playTone({
        freq: n,
        duration,
        type: "sawtooth",
        volume: vol,
        attack: 0.025,
        filterFreq: 1550,
        filterEndFreq: 680,
        bus: "music"
      });
    });
  }

  function scheduleNextLoungeStep() {
    if (!musicEnabled) return;

    const step = loungeStep % 64;
    const bar = Math.floor(step / 8);
    const beatStep = step % 8; // 0..7 within the bar (beats on 0, 2, 4, 6; swung upbeats on 1, 3, 5, 7)
    loungeStep += 1;

    // 1. Plucked Acoustic Upright Walking Bass on every quarter note (0, 2, 4, 6)
    const bassFreq = WALKING_BASS[step];
    if (bassFreq) {
      playTone({
        freq: bassFreq * 2, // audible punch on laptop speakers
        duration: 0.42,
        type: "triangle",
        volume: 0.34,
        attack: 0.008,
        filterFreq: 520,
        filterEndFreq: 210,
        bus: "music"
      });
      // Fundamental sub warmth
      playTone({
        freq: bassFreq,
        duration: 0.38,
        type: "sine",
        volume: 0.26,
        attack: 0.01,
        bus: "music"
      });
    }

    // 2. Classic Jazz Swing Ride Cymbal ("Spang-a-lang": 0, 2, 3, 4, 6, 7)
    if (beatStep === 0 || beatStep === 2 || beatStep === 4 || beatStep === 6) {
      playNoise({
        duration: 0.13,
        filterType: "highpass",
        filterFreq: 6200,
        q: 1.0,
        volume: 0.11,
        bus: "music"
      });
    } else if (beatStep === 3 || beatStep === 7) {
      // Swung skip-beat "a-ting!"
      playNoise({
        duration: 0.07,
        filterType: "highpass",
        filterFreq: 7000,
        q: 1.2,
        volume: 0.085,
        bus: "music"
      });
    }

    // Crisp Hi-Hat foot "chick" on beats 2 & 4 (steps 2 and 6)
    if (beatStep === 2 || beatStep === 6) {
      playNoise({
        duration: 0.05,
        filterType: "bandpass",
        filterFreq: 4200,
        q: 2.2,
        volume: 0.12,
        bus: "music"
      });
    }

    // 3. Cocktail Piano Comping (syncopated jazz hits on beat 1 and the "and" of 2 / 4)
    const chord = BAR_CHORDS[bar];
    if (beatStep === 0) {
      playSwingPianoChord(chord, 0.52, 0.14);
    } else if (beatStep === 3) {
      playSwingPianoChord(chord, 0.28, 0.12);
    } else if (beatStep === 6 && bar % 2 === 1) {
      playSwingPianoChord(chord, 0.24, 0.11);
    }

    // 4. Copa Room Muted Big-Band Horn Stabs on bar turnarounds!
    if ((bar === 3 || bar === 7) && (beatStep === 0 || beatStep === 3)) {
      playMutedBrassStab(chord, beatStep === 0 ? 0.34 : 0.24, 0.1);
    }

    // 5. Smooth Vegas Vibraphone Lounge Melody
    const mel = LOUNGE_MELODY[step];
    if (mel) {
      playTone({
        freq: mel.f,
        duration: mel.d,
        type: "sine",
        volume: 0.16,
        attack: 0.006,
        bus: "music"
      });
      // Subtle metallic vibraphone overtone shimmer
      playTone({
        freq: mel.f * 2,
        duration: mel.d * 0.45,
        type: "sine",
        volume: 0.045,
        attack: 0.005,
        bus: "music"
      });
    }

    // Authentic 2:1 swing timing (~138 BPM): long downbeat (285ms), quick swung upbeat (150ms)
    const nextDelayMs = step % 2 === 0 ? 285 : 150;
    loungeTimeout = setTimeout(scheduleNextLoungeStep, nextDelayMs);
  }

  function startMusicLoop() {
    if (loungeTimeout || !musicEnabled) return;
    ensureContext();
    scheduleNextLoungeStep();
  }

  function stopMusicLoop() {
    if (loungeTimeout) {
      clearTimeout(loungeTimeout);
      loungeTimeout = null;
    }
  }

  // Unlock audio on first click/keypress if Lounge music was saved ON
  function unlockOnGesture() {
    if (musicEnabled && !loungeTimeout) {
      startMusicLoop();
    }
    window.removeEventListener("pointerdown", unlockOnGesture);
    window.removeEventListener("keydown", unlockOnGesture);
  }
  window.addEventListener("pointerdown", unlockOnGesture);
  window.addEventListener("keydown", unlockOnGesture);

  // ==========================================================================
  // PUBLIC API — LOUD, PUNCHY VEGAS CASINO & BIG-BAND SFX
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

    // Crisp tactile arcade button click
    click() {
      playTone({ freq: 680, endFreq: 440, duration: 0.055, type: "triangle", volume: 0.28 });
    },

    // Chunky mechanical casino slot lever pull + heavy spring return
    leverPull() {
      playNoise({ duration: 0.11, filterFreq: 750, volume: 0.42, delay: 0 });
      playTone({ freq: 240, endFreq: 85, duration: 0.18, type: "sawtooth", volume: 0.34, filterFreq: 900, delay: 0.02 });
      playTone({ freq: 150, endFreq: 360, duration: 0.15, type: "triangle", volume: 0.28, delay: 0.18 });
    },

    // Rapid mechanical reel ratchet
    reelTick() {
      playNoise({ duration: 0.03, filterFreq: 2500 + Math.random() * 900, volume: 0.2 });
      playTone({ freq: 420 + Math.random() * 140, duration: 0.035, type: "square", volume: 0.13, filterFreq: 1600 });
    },

    // Heavy mechanical slot drum lock-in + jazzy rising note
    reelLock(reelIndex) {
      const notes = [466.16, 587.33, 698.46]; // Bb4, D5, F5 (matches Rat Pack Bb key!)
      playNoise({ duration: 0.08, filterFreq: 520, volume: 0.42 });
      playTone({ freq: 145, endFreq: 52, duration: 0.12, type: "triangle", volume: 0.48 });
      playTone({ freq: notes[reelIndex % notes.length], duration: 0.22, type: "triangle", volume: 0.34, delay: 0.02 });
    },

    // Brassy Rat Pack Big-Band Joker Fanfare! (Bb Major jazz hit)
    jokerFanfare() {
      const brass = [
        { f: 466.16, d: 0.12, t: 0.0 },   // Bb4
        { f: 587.33, d: 0.12, t: 0.11 },  // D5
        { f: 698.46, d: 0.12, t: 0.22 },  // F5
        { f: 932.33, d: 0.46, t: 0.33 }   // Bb5 big finish!
      ];
      brass.forEach(({ f, d, t }) => {
        playTone({ freq: f, duration: d, type: "sawtooth", volume: 0.26, filterFreq: 2400, filterEndFreq: 1100, delay: t });
        playTone({ freq: f * 0.5, duration: d, type: "triangle", volume: 0.28, delay: t });
      });
      // Cymbal crash accent on the final hit!
      playNoise({ duration: 0.4, filterType: "highpass", filterFreq: 4200, volume: 0.26, delay: 0.33 });
    },

    // Bright TV Puzzle-Board letter flip "DING!"
    hintReveal() {
      playTone({ freq: 1174.66, duration: 0.24, type: "sine", volume: 0.36, delay: 0 });
      playTone({ freq: 1760.0, duration: 0.28, type: "triangle", volume: 0.24, delay: 0.04 });
    },

    // Clear game-show countdown tick-tock
    timerTick(isEvenSecond) {
      const freq = isEvenSecond ? 1050 : 800;
      playTone({ freq, duration: 0.065, type: "square", volume: 0.22, filterFreq: 2000 });
    },

    // Big-band Vegas "DING DING DING!" correct answer chord!
    correct() {
      const chord = [466.16, 587.33, 698.46, 932.33]; // BbMaj
      chord.forEach((f, i) => {
        playTone({
          freq: f,
          duration: 0.28,
          type: "sawtooth",
          volume: 0.22,
          filterFreq: 2200,
          filterEndFreq: 1000,
          delay: i * 0.065
        });
        playTone({ freq: f, duration: 0.3, type: "triangle", volume: 0.24, delay: i * 0.065 });
      });
      playNoise({ duration: 0.22, filterType: "highpass", filterFreq: 4800, volume: 0.18, delay: 0.2 });
    },

    // Full Vegas Slot Machine COIN-SHOWER JACKPOT + Big-Band Brass Triumph!
    jackpot() {
      // Swinging big-band brass hit ("ba-da-BAAA!")
      const fanfare = [
        { f: 466.16, d: 0.14, t: 0.0 },
        { f: 587.33, d: 0.14, t: 0.1 },
        { f: 698.46, d: 0.14, t: 0.2 },
        { f: 932.33, d: 0.55, t: 0.3 }
      ];
      fanfare.forEach(({ f, d, t }) => {
        playTone({ freq: f, duration: d, type: "sawtooth", volume: 0.26, filterFreq: 2600, filterEndFreq: 1200, delay: t });
        playTone({ freq: f * 0.5, duration: d, type: "triangle", volume: 0.26, delay: t });
      });
      playNoise({ duration: 0.45, filterType: "highpass", filterFreq: 4000, volume: 0.26, delay: 0.3 });

      // Loud tumbling metallic casino coins pouring into the hopper tray!
      for (let i = 0; i < 18; i++) {
        const delay = 0.15 + i * 0.055 + Math.random() * 0.025;
        const coinFreq = 2500 + Math.random() * 1500;
        playTone({ freq: coinFreq, endFreq: coinFreq * 1.07, duration: 0.09, type: "sine", volume: 0.2, delay });
        playNoise({ duration: 0.035, filterFreq: 5200, volume: 0.16, delay });
      }
    },

    // Dramatic Vegas Brass Steal Alert Sting!
    stealAlert() {
      playTone({ freq: 466.16, endFreq: 932.33, duration: 0.16, type: "sawtooth", volume: 0.28, filterFreq: 2400, delay: 0 });
      playTone({ freq: 587.33, endFreq: 1174.66, duration: 0.22, type: "sawtooth", volume: 0.3, filterFreq: 2600, delay: 0.15 });
      playNoise({ duration: 0.18, filterType: "highpass", filterFreq: 4500, volume: 0.2, delay: 0.15 });
    },

    // Loud, campy muted-brass "Wah-Wah-Wah-Waaaah!" Vegas Trombone
    sadTrombone() {
      const slides = [
        { f: 349.23, ef: 336, d: 0.28, t: 0.0 },   // F4
        { f: 329.63, ef: 316, d: 0.28, t: 0.30 },  // E4
        { f: 311.13, ef: 298, d: 0.28, t: 0.60 },  // Eb4
        { f: 293.66, ef: 255, d: 0.72, t: 0.90 }   // D4 drooping down!
      ];
      slides.forEach(({ f, ef, d, t }) => {
        // Wah-muted trombone horn filter sweep
        playTone({
          freq: f,
          endFreq: ef,
          duration: d,
          type: "sawtooth",
          volume: 0.32,
          attack: 0.02,
          filterFreq: 1450,
          filterEndFreq: 420,
          delay: t
        });
        playTone({ freq: f * 0.5, endFreq: ef * 0.5, duration: d, type: "triangle", volume: 0.24, delay: t });
      });
    },

    // Grand Vegas Finale Fanfare + Coin Shower
    gameOver() {
      this.jackpot();
    }
  };
})();
