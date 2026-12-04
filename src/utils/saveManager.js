const SAVE_KEY = 'after_bell_heartbreak_parry_save_v1';

export const DEFAULT_SAVE = {
  chapter: 1,
  day: 1,
  phase: 'morning',
  nodeId: 'd1_class_1',
  dayRoute: null,
  metCharacters: {
    nadia: false,
    salsa: false,
  },
  contacts: {
    nadia: false,
    salsa: false,
  },
  dailyBuff: {
    bonusHp: 0,
    bonusSupport: 0,
  },
  affinity: {
    nadia: 15,
    salsa: 15,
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
  giftDoneDay: null,
  difficulty: 'normal', // 'normal' | 'master'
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
      affinity: {
        ...DEFAULT_SAVE.affinity,
        ...(parsed.affinity || {}),
      },
      metCharacters: {
        ...DEFAULT_SAVE.metCharacters,
        ...(parsed.metCharacters || {}),
      },
      contacts: {
        ...DEFAULT_SAVE.contacts,
        ...(parsed.contacts || {}),
      },
      dailyBuff: {
        ...DEFAULT_SAVE.dailyBuff,
        ...(parsed.dailyBuff || {}),
      },
      inventory: {
        ...DEFAULT_SAVE.inventory,
        ...(parsed.inventory || {}),
      },
      skills: {
        ...DEFAULT_SAVE.skills,
        ...(parsed.skills || {}),
      },
      bestRanks: parsed.bestRanks || {},
      achievements: parsed.achievements || [],
      unlockedEndings: parsed.unlockedEndings || [],
    };
  } catch {
    return null;
  }
}

export function saveGame(state) {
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
