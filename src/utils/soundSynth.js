/**
 * Generator efek suara & BGM (musik latar) berbasis Web Audio API (tanpa file audio eksternal).
 * Mendukung SFX (bel sekolah, ketikan, parry, strike, dodge, chat) dan BGM adaptif per layar.
 */

let audioCtx = null;
let isMuted = false;
let bgmVolume = 0.8;
let sfxVolume = 1.0;
let bgmTimer = null;
let currentBgmTrack = null;
let currentBgmTempo = 1;
let bgmStep = 0;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  getCtx();
}

export function setMuted(muted) {
  isMuted = Boolean(muted);
  if (isMuted && bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  } else if (!isMuted && currentBgmTrack) {
    const track = currentBgmTrack;
    currentBgmTrack = null;
    startBgm(track);
  }
}

export function getMuted() {
  return isMuted;
}

export function setBgmVolume(pct) {
  bgmVolume = Math.max(0, Math.min(1, Number(pct) / 100));
}

export function setSfxVolume(pct) {
  sfxVolume = Math.max(0, Math.min(1, Number(pct) / 100));
}

function playTone({ freq = 440, endFreq = null, type = 'sine', duration = 0.1, gain = 0.12, delay = 0, channel = 'sfx' }) {
  if (isMuted) return;
  const volMult = channel === 'bgm' ? bgmVolume : sfxVolume;
  const finalGain = gain * volMult;
  if (finalGain <= 0.001) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const vol = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(type === 'sawtooth' ? 1650 : 3200, now);
  filter.Q.setValueAtTime(0.8, now);

  vol.gain.setValueAtTime(0.001, now);
  vol.gain.linearRampToValueAtTime(finalGain, now + 0.012);
  vol.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(filter);
  filter.connect(vol);
  vol.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// === BGM SEQUENCER RINGAN ===
const BGM_PATTERNS = {
  // Ceria hangat untuk Main Menu & Visual Novel
  story: {
    tempoMs: 360,
    notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 783.99],
    bass: [261.63, 0, 196.0, 0, 220.0, 0, 174.61, 0],
    leadType: 'triangle',
    leadGain: 0.028,
  },
  // Ritmis cepat & tegang untuk After Bell Combat
  combat: {
    tempoMs: 190,
    notes: [220, 220, 261.63, 293.66, 329.63, 293.66, 261.63, 246.94],
    bass: [110, 110, 130.81, 110, 98.0, 98.0, 123.47, 110],
    leadType: 'sawtooth',
    leadGain: 0.024,
  },
  // Lembut malam hari untuk Phone Chat
  chat: {
    tempoMs: 520,
    notes: [392.0, 493.88, 587.33, 493.88, 349.23, 440.0, 523.25, 440.0],
    bass: [196.0, 0, 0, 0, 174.61, 0, 0, 0],
    leadType: 'sine',
    leadGain: 0.025,
  },
};

export function startBgm(trackName, tempoMultiplier = 1) {
  if (!trackName || !BGM_PATTERNS[trackName]) return;
  if (currentBgmTrack === trackName && bgmTimer && currentBgmTempo === tempoMultiplier) return;

  stopBgm();
  currentBgmTrack = trackName;
  currentBgmTempo = tempoMultiplier;
  bgmStep = 0;

  if (isMuted) return;

  const pattern = BGM_PATTERNS[trackName];
  const intervalMs = Math.max(90, Math.round(pattern.tempoMs / tempoMultiplier));
  bgmTimer = setInterval(() => {
    if (isMuted) return;
    const idx = bgmStep % pattern.notes.length;
    const note = pattern.notes[idx];
    const bass = pattern.bass[idx];

    if (note > 0) {
      playTone({
        freq: note,
        type: pattern.leadType,
        duration: (intervalMs / 1000) * 0.85,
        gain: pattern.leadGain,
        channel: 'bgm',
      });
    }
    if (bass > 0) {
      playTone({
        freq: bass,
        type: 'sine',
        duration: (intervalMs / 1000) * 0.9,
        gain: pattern.leadGain * 1.15,
        channel: 'bgm',
      });
    }
    bgmStep += 1;
  }, intervalMs);
}

export function stopBgm() {
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
  currentBgmTrack = null;
  currentBgmTempo = 1;
}

// === SFX ===
export function playTypeBlip() {
  playTone({ freq: 520 + Math.random() * 80, type: 'triangle', duration: 0.035, gain: 0.03 });
}

export function playSchoolBell() {
  playTone({ freq: 880, type: 'sine', duration: 0.45, gain: 0.1, delay: 0 });
  playTone({ freq: 1108.73, type: 'sine', duration: 0.55, gain: 0.09, delay: 0.22 });
  playTone({ freq: 1318.51, type: 'sine', duration: 0.7, gain: 0.08, delay: 0.45 });
}

export function playStrikeHit() {
  playTone({ freq: 190, endFreq: 65, type: 'sawtooth', duration: 0.11, gain: 0.12 });
}

export function playCounterCrit() {
  playTone({ freq: 320, endFreq: 90, type: 'square', duration: 0.15, gain: 0.14 });
  playTone({ freq: 740, endFreq: 1120, type: 'triangle', duration: 0.18, gain: 0.1, delay: 0.03 });
}

export function playParryClang() {
  playTone({ freq: 1250, endFreq: 1680, type: 'triangle', duration: 0.18, gain: 0.16 });
  playTone({ freq: 1980, endFreq: 1420, type: 'sine', duration: 0.24, gain: 0.12, delay: 0.02 });
}

export function playDodgeWhoosh() {
  playTone({ freq: 420, endFreq: 160, type: 'sine', duration: 0.14, gain: 0.1 });
}

export function playHurt() {
  playTone({ freq: 130, endFreq: 55, type: 'sawtooth', duration: 0.2, gain: 0.16 });
}

export function playSupportChime() {
  playTone({ freq: 523.25, type: 'sine', duration: 0.16, gain: 0.1, delay: 0 });
  playTone({ freq: 659.25, type: 'sine', duration: 0.18, gain: 0.1, delay: 0.08 });
  playTone({ freq: 783.99, type: 'sine', duration: 0.26, gain: 0.11, delay: 0.16 });
}

export function playChatPop() {
  playTone({ freq: 660, endFreq: 880, type: 'sine', duration: 0.08, gain: 0.08 });
}

export function playFeintGlitch() {
  playTone({ freq: 720, endFreq: 420, type: 'triangle', duration: 0.07, gain: 0.11, delay: 0 });
  playTone({ freq: 980, endFreq: 640, type: 'sine', duration: 0.08, gain: 0.09, delay: 0.05 });
}

export function playDangerGlint() {
  playTone({ freq: 920, endFreq: 680, type: 'sawtooth', duration: 0.12, gain: 0.11, delay: 0 });
  playTone({ freq: 1180, endFreq: 860, type: 'triangle', duration: 0.14, gain: 0.1, delay: 0.06 });
}
