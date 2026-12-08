const SETTINGS_KEY = 'after_bell_settings_v1';

export const DEFAULT_SETTINGS = {
  bgmVolume: 80,        // 0 - 100
  sfxVolume: 100,       // 0 - 100
  textSpeed: 'normal',  // 'slow' | 'normal' | 'fast' | 'instant'
  reduceShake: false,   // Matikan/kurangi getaran layar saat combat
};

export const TEXT_SPEED_MS = {
  slow: 34,
  normal: 20,
  fast: 9,
  instant: 0,
};

export const DIFFICULTY_LEVELS = {
  story: {
    id: 'story',
    label: 'Santai',
    shortTag: 'Santai',
    coinMult: 1,
    damageMult: 0.75,
    telegraphMult: 1.16,
    badgeClass: 'border-sky-400/70 bg-sky-500/20 text-sky-200',
    desc: 'Zona Parry & Emas lebih lebar (+20%), serangan lawan 16% lebih lambat & damage -25%. Cocok untuk fokus cerita.',
  },
  normal: {
    id: 'normal',
    label: 'Normal',
    shortTag: 'Normal',
    coinMult: 1,
    damageMult: 1.0,
    telegraphMult: 1.0,
    badgeClass: 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200',
    desc: 'Pengalaman standar yang seimbang untuk menikmati cerita & melatih refleks Perfect Parry. Hadiah Koin 1x.',
  },
  hard: {
    id: 'hard',
    label: 'Keras',
    shortTag: 'Keras • 1.5x',
    coinMult: 1.5,
    damageMult: 1.15,
    telegraphMult: 0.92,
    badgeClass: 'border-amber-400/70 bg-amber-500/20 text-amber-200',
    desc: 'Zona Emas lebih sempit, serangan +8% lebih cepat & damage +15%. Hadiah Koin 1.5x!',
  },
  master: {
    id: 'master',
    label: 'Master Silat',
    shortTag: 'Master • 2x',
    coinMult: 2,
    damageMult: 1.25,
    telegraphMult: 0.86,
    badgeClass: 'border-rose-400/70 bg-rose-500/20 text-rose-200',
    desc: 'Zona Emas sangat ketat, serangan +14% lebih cepat & damage +25%. Khusus petarung berpengalaman — Koin 2x lipat!',
  },
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

