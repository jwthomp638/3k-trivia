// ============================================================================
// VEGAS LOUNGE MP3 JUKEBOX + CASINO SOUND EFFECTS ENGINE
// Real studio-recorded swing/lounge MP3s + Web Audio API casino SFX
// ============================================================================
const SoundFX = (() => {
  // Royalty-free Vegas Swing & Lounge MP3 Playlist (CC BY 4.0 — Kevin MacLeod / incompetech.com)
  const LOUNGE_TRACKS = [
    { title: "Hot Swing", file: "audio/hot-swing.mp3", artist: "Kevin MacLeod" },
    { title: "Backbay Lounge", file: "audio/backbay-lounge.mp3", artist: "Kevin MacLeod" },
    { title: "Airport Lounge", file: "audio/airport-lounge.mp3", artist: "Kevin MacLeod" }
  ];

  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let sfxGain = null;

  let sfxEnabled = Storage.getSfxEnabled();
  let musicEnabled = Storage.getMusicEnabled();
  let masterVolume = Storage.getVolume();

  // HTML5 Audio MP3 Jukebox
  let currentTrackIndex = 0;
  const loungeAudio = new Audio();
  loungeAudio.preload = "none";
  loungeAudio.volume = Math.min(1, masterVolume * 0.65);

  const trackChangeListeners = [];

  function notifyTrackChange() {
    const track = getCurrentTrack();
    trackChangeListeners.forEach((fn) => fn(track));
  }

  function loadCurrentTrack() {
    const track = LOUNGE_TRACKS[currentTrackIndex];
    if (loungeAudio.getAttribute("data-src") !== track.file) {
      loungeAudio.src = track.file;
      loungeAudio.setAttribute("data-src", track.file);
    }
  }

  function playCurrentTrack() {
    loadCurrentTrack();
    loungeAudio.volume = Math.min(1, masterVolume * 0.65);
    const playPromise = loungeAudio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        console.warn("Lounge MP3 waiting for user interaction:", err);
      });
    }
    notifyTrackChange();
  }

  function pauseMusic() {
    loungeAudio.pause();
    notifyTrackChange();
  }

  // Auto-advance to the next lounge track when one finishes!
  loungeAudio.addEventListener("ended", () => {
    currentTrackIndex = (currentTrackIndex + 1) % LOUNGE_TRACKS.length;
    if (musicEnabled) {
      playCurrentTrack();
    } else {
      notifyTrackChange();
    }
  });

  // Unlock MP3 playback on first gesture if user had Lounge Music saved ON
  function unlockOnGesture() {
    if (musicEnabled && loungeAudio.paused) {
      playCurrentTrack();
    }
    window.removeEventListener("pointerdown", unlockOnGesture);
    window.removeEventListener("keydown", unlockOnGesture);
  }
  window.addEventListener("pointerdown", unlockOnGesture);
  window.addEventListener("keydown", unlockOnGesture);

  function getCurrentTrack() {
    const t = LOUNGE_TRACKS[currentTrackIndex];
    return {
      ...t,
      index: currentTrackIndex,
      total: LOUNGE_TRACKS.length
    };
  }

  // ==========================================================================
  // WEB AUDIO API CASINO SFX BUS (Loud & Punchy with Master Compressor)
  // ==========================================================================
  function ensureContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtx = new AudioCtx();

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
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone({
    freq,
    endFreq = null,
    duration = 0.2,
    type = "triangle",
    volume = 0.28,
    delay = 0,
    attack = 0.012,
    filterFreq = null,
    filterEndFreq = null
  }) {
    if (!sfxEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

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
    gain.connect(sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playNoise({
    duration = 0.08,
    filterType = "bandpass",
    filterFreq = 2400,
    q = 1.4,
    volume = 0.18,
    delay = 0
  }) {
    if (!sfxEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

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
    gain.connect(sfxGain);

    src.start(now);
    src.stop(now + duration + 0.03);
  }

  // ==========================================================================
  // PUBLIC API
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
    getCurrentTrack,
    onTrackChange(fn) {
      trackChangeListeners.push(fn);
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
        playCurrentTrack();
      } else {
        pauseMusic();
      }
      return musicEnabled;
    },

    nextTrack() {
      currentTrackIndex = (currentTrackIndex + 1) % LOUNGE_TRACKS.length;
      if (!musicEnabled) {
        musicEnabled = true;
        Storage.setMusicEnabled(true);
      }
      playCurrentTrack();
      return getCurrentTrack();
    },

    setVolume(val) {
      masterVolume = Math.min(1, Math.max(0, Number(val)));
      Storage.setVolume(masterVolume);
      loungeAudio.volume = Math.min(1, masterVolume * 0.65);
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(masterVolume, audioCtx.currentTime, 0.02);
      }
    },

    // Crisp tactile arcade button click
    click() {
      playTone({ freq: 680, endFreq: 440, duration: 0.055, type: "triangle", volume: 0.28 });
    },

    // Chunky mechanical casino slot lever pull + spring return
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

    // Heavy mechanical slot drum lock-in + rising chime
    reelLock(reelIndex) {
      const notes = [466.16, 587.33, 698.46];
      playNoise({ duration: 0.08, filterFreq: 520, volume: 0.42 });
      playTone({ freq: 145, endFreq: 52, duration: 0.12, type: "triangle", volume: 0.48 });
      playTone({ freq: notes[reelIndex % notes.length], duration: 0.22, type: "triangle", volume: 0.34, delay: 0.02 });
    },

    // Brassy Vegas Joker Fanfare
    jokerFanfare() {
      const brass = [
        { f: 466.16, d: 0.12, t: 0.0 },
        { f: 587.33, d: 0.12, t: 0.11 },
        { f: 698.46, d: 0.12, t: 0.22 },
        { f: 932.33, d: 0.46, t: 0.33 }
      ];
      brass.forEach(({ f, d, t }) => {
        playTone({ freq: f, duration: d, type: "sawtooth", volume: 0.26, filterFreq: 2400, filterEndFreq: 1100, delay: t });
        playTone({ freq: f * 0.5, duration: d, type: "triangle", volume: 0.28, delay: t });
      });
      playNoise({ duration: 0.4, filterType: "highpass", filterFreq: 4200, volume: 0.26, delay: 0.33 });
    },

    // TV Puzzle-Board letter flip "DING!"
    hintReveal() {
      playTone({ freq: 1174.66, duration: 0.24, type: "sine", volume: 0.36, delay: 0 });
      playTone({ freq: 1760.0, duration: 0.28, type: "triangle", volume: 0.24, delay: 0.04 });
    },

    // Countdown tick-tock
    timerTick(isEvenSecond) {
      const freq = isEvenSecond ? 1050 : 800;
      playTone({ freq, duration: 0.065, type: "square", volume: 0.22, filterFreq: 2000 });
    },

    // Correct answer brass hit
    correct() {
      const chord = [466.16, 587.33, 698.46, 932.33];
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

    // Coin-shower jackpot cascade + big-band hit
    jackpot() {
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

      for (let i = 0; i < 18; i++) {
        const delay = 0.15 + i * 0.055 + Math.random() * 0.025;
        const coinFreq = 2500 + Math.random() * 1500;
        playTone({ freq: coinFreq, endFreq: coinFreq * 1.07, duration: 0.09, type: "sine", volume: 0.2, delay });
        playNoise({ duration: 0.035, filterFreq: 5200, volume: 0.16, delay });
      }
    },

    // Steal alert sting
    stealAlert() {
      playTone({ freq: 466.16, endFreq: 932.33, duration: 0.16, type: "sawtooth", volume: 0.28, filterFreq: 2400, delay: 0 });
      playTone({ freq: 587.33, endFreq: 1174.66, duration: 0.22, type: "sawtooth", volume: 0.3, filterFreq: 2600, delay: 0.15 });
      playNoise({ duration: 0.18, filterType: "highpass", filterFreq: 4500, volume: 0.2, delay: 0.15 });
    },

    // Campy muted-brass sad trombone
    sadTrombone() {
      const slides = [
        { f: 349.23, ef: 336, d: 0.28, t: 0.0 },
        { f: 329.63, ef: 316, d: 0.28, t: 0.30 },
        { f: 311.13, ef: 298, d: 0.28, t: 0.60 },
        { f: 293.66, ef: 255, d: 0.72, t: 0.90 }
      ];
      slides.forEach(({ f, ef, d, t }) => {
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

    gameOver() {
      this.jackpot();
    }
  };
})();
