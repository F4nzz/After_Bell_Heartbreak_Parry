const SAVE_KEY = 'after_bell_trilogy_save_v2';
const SLOTS_KEY = 'after_bell_trilogy_slots_v2';
export const TOTAL_SAVE_SLOTS = 6;

export const BRIAN_ACTIVE_SKILLS = {
  kuda_kuda_baja: {
    id: 'kuda_kuda_baja',
    name: 'Kuda-Kuda Baja',
    shortName: 'Kuda-Kuda',
    chapter: 1,
    unlockDay: 1,
    desc: 'Stance defensif 5s: mengurangi damage masuk 50%, memulihkan +25 Stamina, dan memperlebar timing Parry.',
    cooldownMs: 11000,
    color: 'sky',
  },
  sabetan_kilat: {
    id: 'sabetan_kilat',
    name: 'Sabetan Kilat',
    shortName: 'Sabetan Kilat',
    chapter: 1,
    unlockDay: 3,
    desc: 'Quick Counter instan: melesatkan tebasan balik cepat (28 DMG + 35 Posture) dan mematahkan Feint musuh.',
    cooldownMs: 10000,
    color: 'amber',
  },
  langkah_bayangan: {
    id: 'langkah_bayangan',
    name: 'Langkah Bayangan',
    shortName: 'Bayangan',
    chapter: 2,
    unlockDay: 2,
    desc: '(Chapter 2) Shadow Step: kebal dari serangan & kuncian sesaat lalu memicu Stun pada lawan.',
    cooldownMs: 12000,
    color: 'violet',
  },
  tangkisan_nusantara: {
    id: 'tangkisan_nusantara',
    name: 'Tangkisan Nusantara',
    shortName: 'Overdrive',
    chapter: 3,
    unlockDay: 2,
    desc: '(Chapter 3) Parry Overdrive 5s: setiap Perfect Parry otomatis memicu pukulan balik beruntun.',
    cooldownMs: 14000,
    color: 'rose',
  },
};

export const DEFAULT_SAVE = {
  chapter: 1,
  day: 1,
  phase: 'morning',
  nodeId: 'd1_home_1',
  dayRoute: null,
  dailyBuff: {
    bonusHp: 0,
    bonusParryWindow: 0, // e.g. 0.15 (+15% Parry Window)
    bonusCounterDmg: 0,  // e.g. 0.15 (+15% Counter Damage)
    bonusSupport: 0,
    label: null,
  },
  storyFlags: {
    day6Choice: null,      // 'team' | 'solo'
    day7TeamMode: 'team',  // 'team' | 'solo'
    ch1Ending: null,       // 'gerbang_senja_utuh' | 'langkah_sendiri' | 'detention_bad'
  },
  unlockedActiveSkills: ['kuda_kuda_baja'],
  equippedActiveSkill: 'kuda_kuda_baja',
  easterEggs: {
    mangUjangTalks: 0,
    coupleKeychain: false, // Gantungan Kunci Couple F & D (+15% Stamina Recovery + kilatan emas-merah muda)
    madingSecret: false,
  },
  coins: 50,
  inventory: {
    isotonic: 2,
    chalk: 1,
    flash: 1,
  },
  skills: {
    parryHeal: false,    // +6 HP setiap Perfect Parry
    heavyCounter: false, // +8 DMG setiap Counter Critical
    ironWill: false,     // +20 Max HP permanen
  },
  bestRanks: {},
  bossRushBest: 0,
  endlessBest: 0,
  prepDoneDay: null,
  unlockedCharacters: ['brian'],
  defeatedEnemies: [],
  achievements: [],
  unlockedEndings: [],
  updatedAt: null,
};

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      dailyBuff: {
        ...DEFAULT_SAVE.dailyBuff,
        ...(parsed.dailyBuff || {}),
      },
      storyFlags: {
        ...DEFAULT_SAVE.storyFlags,
        ...(parsed.storyFlags || {}),
      },
      easterEggs: {
        ...DEFAULT_SAVE.easterEggs,
        ...(parsed.easterEggs || {}),
      },
      unlockedActiveSkills: Array.isArray(parsed.unlockedActiveSkills) && parsed.unlockedActiveSkills.length > 0
        ? parsed.unlockedActiveSkills
        : DEFAULT_SAVE.unlockedActiveSkills,
      inventory: {
        ...DEFAULT_SAVE.inventory,
        ...(parsed.inventory || {}),
      },
      skills: {
        ...DEFAULT_SAVE.skills,
        ...(parsed.skills || {}),
      },
      bestRanks: parsed.bestRanks || {},
      unlockedCharacters:
        Array.isArray(parsed.unlockedCharacters) && parsed.unlockedCharacters.length > 0
          ? parsed.unlockedCharacters
          : ['brian'],
      defeatedEnemies: Array.isArray(parsed.defeatedEnemies) ? parsed.defeatedEnemies : [],
      achievements: parsed.achievements || [],
      unlockedEndings: parsed.unlockedEndings || [],
    };
  } catch {
    return null;
  }
}

let saveSuspended = false;

export function setSaveSuspended(flag) {
  saveSuspended = Boolean(flag);
}

export function saveGame(state) {
  if (saveSuspended) return false;
  try {
    const payload = {
      ...state,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // Abaikan error storage
  }
}

export function loadAllSaveSlots() {
  try {
    const raw = localStorage.getItem(SLOTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveToSlot(slotNum, meta, stateSnapshot) {
  try {
    const slots = loadAllSaveSlots();
    slots[`slot_${slotNum}`] = {
      slotNum,
      savedAt: new Date().toISOString(),
      chapter: stateSnapshot.chapter || 1,
      day: stateSnapshot.day || 1,
      coins: stateSnapshot.coins || 0,
      scene: meta?.scene || 'classroom',
      dayLabel: meta?.dayLabel || `Chapter ${stateSnapshot.chapter || 1} • Hari ${stateSnapshot.day || 1}`,
      phaseLabel: meta?.phaseLabel || 'Visual Novel',
      speaker: meta?.speaker || '',
      previewText: (meta?.previewText || '').slice(0, 90),
      state: stateSnapshot,
    };
    localStorage.setItem(SLOTS_KEY, JSON.stringify(slots));
    return slots;
  } catch {
    return loadAllSaveSlots();
  }
}

export function deleteSaveSlot(slotNum) {
  try {
    const slots = loadAllSaveSlots();
    delete slots[`slot_${slotNum}`];
    localStorage.setItem(SLOTS_KEY, JSON.stringify(slots));
    return slots;
  } catch {
    return loadAllSaveSlots();
  }
}
