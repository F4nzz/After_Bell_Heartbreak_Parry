import React, { useEffect, useRef, useState } from 'react';
import { Award, Coins, Flame, FolderOpen, Maximize2, MessageCircle, Minimize2, Play, RotateCcw, Settings, Shield, ShoppingBag, Swords, Trophy, Users, Volume2, VolumeX, X } from 'lucide-react';
import CanteenShopModal from './components/CanteenShopModal';
import ChallengeArenaModal from './components/ChallengeArenaModal';
import CharacterCodexModal from './components/CharacterCodexModal';
import CharacterPortrait from './components/CharacterPortrait';
import CombatCanvas from './components/CombatCanvas';
import EndingGallery from './components/EndingGallery';
import PhoneChatModal from './components/PhoneChatModal';
import PrepActivityModal from './components/PrepActivityModal';
import RotatePhoneOverlay from './components/RotatePhoneOverlay';
import SaveLoadModal from './components/SaveLoadModal';
import SettingsModal from './components/SettingsModal';
import VisualNovelStage from './components/VisualNovelStage';
import {
  DAY_COMBAT_ENCOUNTERS,
  DAY_START_NODE,
  ENDINGS,
  NIGHT_CHATS,
  STORY_NODES,
  evaluateEnding,
} from './data/storyScript';
import {
  CH2_COMBAT_ENCOUNTERS,
  CH2_DAY_START_NODE,
  CH2_DAY_TITLES,
  CH2_ENDINGS,
  CH2_NIGHT_CHATS,
  CH2_STORY_NODES,
  evaluateCh2Ending,
} from './data/chapter2Script';
import {
  CH3_COMBAT_ENCOUNTERS,
  CH3_DAY_START_NODE,
  CH3_DAY_TITLES,
  CH3_ENDINGS,
  CH3_NIGHT_CHATS,
  CH3_STORY_NODES,
  evaluateCh3Ending,
} from './data/chapter3Script';
import { CHARACTER_CODEX } from './data/characterCodex';
import {
  BRIAN_ACTIVE_SKILLS,
  DEFAULT_SAVE,
  clearSave,
  deleteSaveSlot,
  loadAllSaveSlots,
  loadGame,
  saveGame,
  saveToSlot,
  setSaveSuspended,
} from './utils/saveManager';
import { DIFFICULTY_LEVELS, TEXT_SPEED_MS, loadSettings, saveSettings } from './utils/settingsManager';
import { getMuted, setBgmVolume, setMuted, setSfxVolume, startBgm, stopBgm, unlockAudio } from './utils/soundSynth';

const BOSS_RUSH_ROSTER = [
  { id: 'br_gilang', chapter: 1, day: 4, name: 'Gilang "Kapak" (Mini Boss Ch. 1)', hasCounterParry: false, hasFinalClash: false },
  { id: 'br_raka', chapter: 1, day: 7, name: 'Raka Mahendra (Boss Ch. 1)', hasCounterParry: false, hasFinalClash: false },
  { id: 'br_hendri', chapter: 2, day: 4, name: 'Hendri "Kobra" (Mini Boss Ch. 2)', hasCounterParry: true, hasFinalClash: false },
  { id: 'br_bara', chapter: 2, day: 7, name: 'Bara Kusuma (Boss Ch. 2)', hasCounterParry: true, hasFinalClash: false },
  { id: 'br_arga', chapter: 3, day: 4, name: 'Arga (Mini Boss Ch. 3)', hasCounterParry: true, hasFinalClash: false },
  { id: 'br_damar', chapter: 3, day: 7, name: 'Damar Wijaya (Final Boss Trilogi)', hasCounterParry: true, hasFinalClash: true },
];

const PRACTICE_OPPONENTS = [
  {
    id: 'brawler',
    day: 1,
    name: 'Brawler Taruna Hitam',
    tag: 'Normal • 140 HP',
    desc: 'Ritme serangan stabil, cocok untuk melatih Perfect Parry & Posture Break.',
    badge: 'border-rose-400/50 bg-rose-500/15 text-rose-200',
  },
  {
    id: 'striker',
    day: 3,
    name: 'Striker Taruna Hitam',
    tag: 'Cepat & Feint • 195 HP',
    desc: 'Serangan cepat dengan tipuan ritme (Feint) yang memancing whiff.',
    badge: 'border-amber-400/50 bg-amber-500/15 text-amber-200',
  },
  {
    id: 'miniboss',
    day: 4,
    name: 'Elite Striker (Mini Boss)',
    tag: 'MINI BOSS 2 Fase • 280 HP',
    desc: 'Garda Depan ELITE! Fase 2 Overdrive dengan 2-Hit Combo Feint → Merah.',
    badge: 'border-yellow-300/70 bg-yellow-500/20 text-yellow-200',
  },
  {
    id: 'bruiser',
    day: 5,
    name: 'Algojo Taruna Hitam (Bruiser)',
    tag: 'Berat • 275 HP',
    desc: 'Dominan serangan merah (Unblockable) yang wajib di-Dodge di zona emas.',
    badge: 'border-red-500/50 bg-red-500/15 text-red-200',
  },
  {
    id: 'boss',
    day: 7,
    name: 'Raka Mahendra (Ketua Taruna Hitam)',
    tag: '3 Fase + Enrage • 460 HP',
    desc: 'Kombo Taruna Hitam, Enrage Mode, Posture tinggi, dan Tendangan Sabit 3-Hit.',
    badge: 'border-purple-400/60 bg-purple-500/20 text-purple-200',
  },
];

const DAY_TITLES = {
  1: 'Senin: Janji di Gerbang Depan, Masalah di Gerbang Belakang',
  2: 'Selasa: Bisik-Bisik Koridor dan Kejayaan yang Padam',
  3: 'Rabu: Sabotase dan Langkah Cepat',
  4: 'Kamis: Tatapan Sang Ketua',
  5: 'Jumat: Tembok Besar di Bawah Mendung',
  6: 'Sabtu: Tenang Sebelum Panggung Berdiri',
  7: 'Minggu: Lampion, Bel Sore, dan Garis Terakhir',
};

const CHARACTER_PROFILES = [
  {
    id: 'brian',
    name: 'Brian Pratama',
    nickname: 'Brian',
    defaultExpression: 'smirk',
    role: 'Protagonis • Siswa Pindahan',
    school: 'SMA Nusantara Jaya',
    classGrade: 'Kelas 11-A',
    age: '17 Tahun',
    height: '174 cm',
    fightingStyle: 'Pencak Silat Defensif (Parry & Counter)',
    hobby: 'Menyendiri di perpustakaan, latihan kuda-kuda ringan',
    quote: '“Gue nggak nyari ribut. Tapi kalau ada yang malak di depan mata, gue juga nggak bakal minggir.”',
    bio: 'Siswa pindahan kelas 11-A di SMA Nusantara Jaya yang dikenal tenang, irit bicara, dan tidak suka mencari perhatian. Ia pindah sekolah dengan satu janji sederhana kepada ibunya: hidup damai dan tidak lagi berurusan dengan ruang BK. Namun buku jarinya yang kapalan menyimpan latihan Pencak Silat bertahun-tahun. Saat geng Taruna Hitam meneror gerbang belakang selepas bel pulang, refleks defensif Brian menjadi benteng terakhir bagi teman-teman barunya.',
    badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
    accentBorder: 'border-sky-400/50',
  },
  {
    id: 'nadia',
    name: 'Nadia Larasati',
    nickname: 'Nadia',
    defaultExpression: 'happy',
    role: 'Ketua Tim Mading & Jurnalis Sekolah',
    school: 'SMA Nusantara Jaya',
    classGrade: 'Kelas 11-B',
    age: '17 Tahun',
    height: '162 cm',
    fightingStyle: 'Support: Shutter Flash (Viewfinder Slow-Mo)',
    hobby: 'Fotografi dokumenter, menyusun liputan investigasi mading',
    quote: '“Fakta nggak pernah bohong—dan lewat lensa ini, setiap celah lawan pasti kelihatan.”',
    bio: 'Siswi kelas 11-B sekaligus Ketua Tim Mading SMA Nusantara Jaya. Di permukaan, Nadia tampak tegas, perfeksionis, dan selalu sibuk membawa kamera DSLR serta tumpukan jadwal panitia Festival Sekolah. Di balik sikapnya yang kadang tsundere, ia adalah orang pertama yang menelusuri jejak sabotase Taruna Hitam demi melindungi nama baik sekolah. Pengamatannya yang tajam membantu Brian membaca celah serangan musuh di arena.',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
    accentBorder: 'border-indigo-400/50',
  },
  {
    id: 'salsa',
    name: 'Salsa Kirana Putri',
    nickname: 'Salsa',
    defaultExpression: 'happy',
    role: 'Kapten Ekskul Pencak Silat',
    school: 'SMA Nusantara Jaya',
    classGrade: 'Kelas 11-C',
    age: '17 Tahun',
    height: '165 cm',
    fightingStyle: 'Support: Twin Jurus (Tag-Team Strike & Pemulihan)',
    hobby: 'Sparring di lapangan belakang, traktir es teh di kantin',
    quote: '“Sekolah ini pernah jadi juara distrik. Selama gue masih berdiri, nggak ada yang boleh injak-injak nama Nusantara Jaya!”',
    bio: 'Siswi kelas 11-C dan Kapten Ekskul Pencak Silat SMA Nusantara Jaya yang enerjik, blak-blakan, dan cepat akrab dengan siapa saja. Meski terlihat ceria dan santai di kantin, Salsa memikul beban besar untuk membangkitkan kembali pamor ekskul silat yang meredup setelah generasi senior lulus. Ia langsung mengenali keahlian silat tersembunyi Brian dan menjadi rekan latihan sekaligus partner tempur yang tak pernah mundur selangkah pun.',
    badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    accentBorder: 'border-orange-400/50',
  },
  {
    id: 'raka',
    name: 'Raka Mahendra',
    nickname: 'Raka',
    defaultExpression: 'serious',
    role: 'Antagonis • Ketua Geng Taruna Hitam',
    school: 'SMK Taruna Karya',
    classGrade: 'Kelas 12',
    age: '18 Tahun',
    height: '181 cm',
    fightingStyle: 'Brawler-Striker Agresif (Feint & Tendangan Sabit 3-Hit)',
    hobby: 'Menguji lawan tangguh, menjaga reputasi distrik',
    quote: '“Festival kalian cuma panggung kosong. Kalau mau diakui di jalanan ini, buktikan pakai kepalan tangan di Gerbang Senja.”',
    bio: 'Pemimpin karismatik sekaligus dingin dari geng Taruna Hitam asal SMK Taruna Karya. Raka menguasai jalanan distrik setelah pamor SMA Nusantara Jaya meredup dua tahun lalu. Baginya, kebangkitan Festival Sekolah Nusantara Jaya adalah tantangan terbuka terhadap wibawanya. Keras kepala dan berbahaya dalam duel jarak dekat, namun diam-diam menghormati petarung sejati yang berani berdiri tegak menghadapi tekanannya.',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-400/40',
    accentBorder: 'border-rose-400/50',
  },
];

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'story' | 'combat' | 'combat_result' | 'chat' | 'ending'
  const [gameState, setGameState] = useState(() => loadGame() || DEFAULT_SAVE);
  const [hasSave, setHasSave] = useState(() => Boolean(loadGame()?.updatedAt));
  const [combatOutcome, setCombatOutcome] = useState(null); // 'win' | 'lose'
  const [combatKey, setCombatKey] = useState(0);
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [dayRoute, setDayRoute] = useState(() => loadGame()?.dayRoute || null);
  const [dailyBuff, setDailyBuff] = useState(() => loadGame()?.dailyBuff || { bonusHp: 0, bonusSupport: 0 });
  const [pendingNodeId, setPendingNodeId] = useState(() => loadGame()?.pendingNodeId || null);
  const [currentEnding, setCurrentEnding] = useState(null);
  const [showProfiles, setShowProfiles] = useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState('brian');
  const [showChapterModal, setShowChapterModal] = useState(false);
  const [showEndings, setShowEndings] = useState(false);
  const [showShopModal, setShowShopModal] = useState(false);
  const [showPrepModal, setShowPrepModal] = useState(false);
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [showNewGameModal, setShowNewGameModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [saveLoadModal, setSaveLoadModal] = useState({ open: false, mode: 'load' });
  const [saveSlots, setSaveSlots] = useState(() => loadAllSaveSlots());
  const [appSettings, setAppSettings] = useState(() => loadSettings());
  const [practiceTab, setPracticeTab] = useState('modes'); // 'modes' | 'records'
  const [stageReplayDay, setStageReplayDay] = useState(null);
  const [stageReplayChapter, setStageReplayChapter] = useState(1);
  const [practiceConfig, setPracticeConfig] = useState({
    chapter: 1,
    day: 1,
    enemyName: 'Brawler Taruna Hitam',
    partner: 'salsa',
    skillId: 'kuda_kuda_baja',
    hasCounterParry: false,
    isTrioSubBoss: false,
    hasFinalClash: false,
  });
  const [bossRush, setBossRush] = useState({ active: false, stageIdx: 0, hp: null });
  const [endless, setEndless] = useState({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
  const [lastCombatMode, setLastCombatMode] = useState('story'); // 'story' | 'practice' | 'stage_replay' | 'boss_rush' | 'endless'
  const [lastCombatStats, setLastCombatStats] = useState(null);
  const [muted, setLocalMuted] = useState(() => getMuted());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [adminBarOpen, setAdminBarOpen] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('admin') === '1';
    } catch {
      return false;
    }
  });
  const [previewMode, setPreviewMode] = useState('real'); // 'real' | 'fresh' | 'admin'
  const versionTapRef = useRef({ count: 0, lastAt: 0 });

  const buildAdminUnlockState = () => {
    const allRanks = {};
    [1, 2, 3, 4, 5, 6, 7].forEach((d) => {
      allRanks[`d_${d}`] = 'S';
      allRanks[`c2_d_${d}`] = 'S';
      allRanks[`c3_d_${d}`] = 'S';
    });
    const allDefeated = [];
    [1, 2, 3].forEach((ch) => {
      [1, 2, 3, 4, 5, 6, 7].forEach((d) => allDefeated.push(`ch${ch}_d${d}`));
    });
    return {
      ...DEFAULT_SAVE,
      coins: 9999,
      inventory: { isotonic: 9, chalk: 9, flash: 9 },
      skills: { parryHeal: true, heavyCounter: true, ironWill: true },
      unlockedActiveSkills: Object.keys(BRIAN_ACTIVE_SKILLS),
      equippedActiveSkill: 'tangkisan_nusantara',
      easterEggs: { mangUjangTalks: 3, coupleKeychain: true, madingSecret: true },
      unlockedCharacters: CHARACTER_CODEX.map((c) => c.id),
      defeatedEnemies: allDefeated,
      bestRanks: allRanks,
      bossRushBest: BOSS_RUSH_ROSTER.length,
      endlessBest: 15,
      achievements: [
        'untouchable',
        'parry_master',
        'dojo_master',
        'boss_rush_champ',
        'ending_collector',
        'all_rank_s',
      ],
      unlockedEndings: [
        ...Object.keys(ENDINGS),
        ...Object.keys(CH2_ENDINGS),
        ...Object.keys(CH3_ENDINGS),
      ],
    };
  };

  const switchPreviewMode = (mode) => {
    if (mode === 'fresh') {
      setSaveSuspended(true);
      setPreviewMode('fresh');
      setGameState({ ...DEFAULT_SAVE });
      setHasSave(false);
      pushToast('Preview: Mode Pemain Baru (Before • Default Terkunci)');
    } else if (mode === 'admin') {
      setSaveSuspended(true);
      setPreviewMode('admin');
      setGameState(buildAdminUnlockState());
      setHasSave(true);
      pushToast('★ Preview: Mode Admin (After • Semua 100% Terbuka!)');
    } else {
      setSaveSuspended(false);
      setPreviewMode('real');
      const realSave = loadGame();
      setGameState(realSave || { ...DEFAULT_SAVE });
      setHasSave(Boolean(realSave?.updatedAt));
      pushToast('Kembali ke Save Asli Anda');
    }
  };

  const handleVersionTap = () => {
    const now = Date.now();
    if (now - versionTapRef.current.lastAt > 2000) {
      versionTapRef.current.count = 0;
    }
    versionTapRef.current.count += 1;
    versionTapRef.current.lastAt = now;
    if (versionTapRef.current.count >= 5) {
      versionTapRef.current.count = 0;
      setAdminBarOpen(true);
      pushToast('★ Panel Admin Preview (Before/After) Aktif!');
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
        await screen.orientation?.lock?.('landscape').catch(() => {});
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Abaikan jika browser membatasi fullscreen API
    }
  };
  const [titleCard, setTitleCard] = useState(null); // { eyebrow, title, subtitle }
  const [toastNotice, setToastNotice] = useState(null);
  const titleCardTimerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showTransitionCard = (eyebrow, title, subtitle) => {
    if (titleCardTimerRef.current) clearTimeout(titleCardTimerRef.current);
    setTitleCard({ eyebrow, title, subtitle });
    titleCardTimerRef.current = setTimeout(() => setTitleCard(null), 1750);
  };

  const pushToast = (text) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastNotice(text);
    toastTimerRef.current = setTimeout(() => setToastNotice(null), 2200);
  };

  useEffect(() => {
    setBgmVolume(appSettings.bgmVolume);
    setSfxVolume(appSettings.sfxVolume);
    saveSettings(appSettings);
  }, [appSettings]);

  const handleUpdateSettings = (patch) => {
    setAppSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleResetAllData = () => {
    clearSave();
    setShowSettingsModal(false);
    setHasSave(false);
    setDayRoute(null);
    setDailyBuff({ bonusHp: 0, bonusSupport: 0 });
    setPendingNodeId(null);
    setGameState({ ...DEFAULT_SAVE });
    setScreen('menu');
    pushToast('Seluruh data save berhasil dihapus bersih!');
  };

  const toggleMenuMute = () => {
    unlockAudio();
    const next = !muted;
    setMuted(next);
    setLocalMuted(next);
  };

  useEffect(() => {
    if (screen === 'story') {
      startBgm('story');
    } else if (screen === 'combat') {
      startBgm('combat');
    } else if (screen === 'chat') {
      startBgm('chat');
    } else {
      stopBgm();
    }
  }, [screen]);

  useEffect(() => {
    if (screen === 'story' || screen === 'chat' || screen === 'ending') {
      saveGame({ ...gameState, dayRoute, dailyBuff, pendingNodeId });
      setHasSave(true);
    }
  }, [gameState, dayRoute, dailyBuff, pendingNodeId, screen]);

  const startFreshRun = (isNewGamePlus = false) => {
    unlockAudio();
    setShowNewGameModal(false);
    setIsPracticeMode(false);
    setStageReplayDay(null);
    setPendingNodeId(null);
    setBossRush({ active: false, stageIdx: 0, hp: null });
    setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
    setDayRoute(null);
    setDailyBuff({ bonusHp: 0, bonusSupport: 0 });
    setGameState((prev) => ({
      ...DEFAULT_SAVE,
      difficulty: prev.difficulty || 'normal',
      unlockedEndings: prev.unlockedEndings || [],
      achievements: prev.achievements || [],
      bossRushBest: prev.bossRushBest || 0,
      endlessBest: prev.endlessBest || 0,
      bestRanks: prev.bestRanks || {},
      ...(isNewGamePlus
        ? {
            skills: prev.skills || DEFAULT_SAVE.skills,
            coins: prev.coins ?? DEFAULT_SAVE.coins,
            inventory: prev.inventory || DEFAULT_SAVE.inventory,
          }
        : {}),
    }));
    setScreen('story');
    showTransitionCard(
      isNewGamePlus ? 'NEW GAME+ • HARI 1' : 'Chapter 1 • Hari 1',
      DAY_TITLES[1],
      isNewGamePlus ? 'Skill Dojo & Koin terbawa!' : 'SMA Nusantara Jaya'
    );
  };

  const handleStartNew = () => {
    const hasProgressForNgPlus =
      (gameState.unlockedEndings || []).length > 0 ||
      Boolean(gameState.skills?.parryHeal || gameState.skills?.heavyCounter || gameState.skills?.ironWill);
    if (hasProgressForNgPlus) {
      setShowNewGameModal(true);
      return;
    }
    startFreshRun(false);
  };

  const handleChangeDifficulty = (nextDiff) => {
    if (!DIFFICULTY_LEVELS[nextDiff]) return;
    setGameState((prev) => {
      const next = { ...prev, difficulty: nextDiff };
      saveGame(next);
      return next;
    });
  };

  const handleBuyItem = (item) => {
    if ((gameState.coins || 0) < item.cost) return;
    setGameState((prev) => {
      if ((prev.coins || 0) < item.cost) return prev;
      const next = {
        ...prev,
        coins: prev.coins - item.cost,
        inventory: {
          ...(prev.inventory || {}),
          [item.id]: ((prev.inventory || {})[item.id] || 0) + 1,
        },
      };
      saveGame(next);
      return next;
    });
    pushToast(`${item.name} ditambahkan ke tas!`);
  };

  const handleTalkMangUjang = () => {
    setGameState((prev) => {
      const prevTalks = prev.easterEggs?.mangUjangTalks || 0;
      const nextTalks = prevTalks + 1;
      const unlocked = Boolean(prev.easterEggs?.coupleKeychain) || nextTalks >= 3;
      const prevChars = prev.unlockedCharacters || ['brian'];
      const nextChars = prevChars.includes('ujang') ? prevChars : [...prevChars, 'ujang'];
      const next = {
        ...prev,
        unlockedCharacters: nextChars,
        easterEggs: {
          ...(prev.easterEggs || {}),
          mangUjangTalks: nextTalks,
          coupleKeychain: unlocked,
        },
      };
      saveGame(next);
      return next;
    });
  };

  const handleBuySkill = (skill) => {
    if ((gameState.coins || 0) < skill.cost || gameState.skills?.[skill.id]) return;
    setGameState((prev) => {
      if ((prev.coins || 0) < skill.cost || prev.skills?.[skill.id]) return prev;
      const nextSkills = { ...(prev.skills || {}), [skill.id]: true };
      const allUnlocked = nextSkills.parryHeal && nextSkills.heavyCounter && nextSkills.ironWill;
      const nextAch = [...(prev.achievements || [])];
      if (allUnlocked && !nextAch.includes('dojo_master')) {
        nextAch.push('dojo_master');
      }
      const next = {
        ...prev,
        coins: prev.coins - skill.cost,
        skills: nextSkills,
        achievements: nextAch,
      };
      saveGame(next);
      return next;
    });
    pushToast(`Jurus baru aktif: ${skill.name}!`);
  };

  const handleContinue = () => {
    unlockAudio();
    setIsPracticeMode(false);
    setStageReplayDay(null);
    setBossRush({ active: false, stageIdx: 0, hp: null });
    setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
    const saved = loadGame();
    if (saved) {
      setGameState(saved);
      setDayRoute(saved.dayRoute || null);
      setDailyBuff(saved.dailyBuff || { bonusHp: 0, bonusSupport: 0 });
      setPendingNodeId(saved.pendingNodeId || null);
    }
    setScreen('story');
  };

  const activeChapter = gameState.chapter || 1;
  const activeNodes =
    activeChapter === 3 ? CH3_STORY_NODES : activeChapter === 2 ? CH2_STORY_NODES : STORY_NODES;
  const activeDayStart =
    activeChapter === 3
      ? CH3_DAY_START_NODE
      : activeChapter === 2
      ? CH2_DAY_START_NODE
      : DAY_START_NODE;
  const activeEncounters =
    activeChapter === 3
      ? CH3_COMBAT_ENCOUNTERS
      : activeChapter === 2
      ? CH2_COMBAT_ENCOUNTERS
      : DAY_COMBAT_ENCOUNTERS;
  const activeNightChats =
    activeChapter === 3
      ? CH3_NIGHT_CHATS
      : activeChapter === 2
      ? CH2_NIGHT_CHATS
      : NIGHT_CHATS;
  const activeDayTitles =
    activeChapter === 3 ? CH3_DAY_TITLES : activeChapter === 2 ? CH2_DAY_TITLES : DAY_TITLES;

  const startChapter3 = () => {
    unlockAudio();
    setShowChapterModal(false);
    setIsPracticeMode(false);
    setStageReplayDay(null);
    setBossRush({ active: false, stageIdx: 0, hp: null });
    setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
    setDailyBuff({ bonusHp: 0, bonusParryWindow: 0, bonusCounterDmg: 0, bonusSupport: 0, label: null });

    const baseSkills = gameState.unlockedActiveSkills || ['kuda_kuda_baja'];
    const carriedSkills = Array.from(
      new Set([...baseSkills, 'kuda_kuda_baja', 'sabetan_kilat', 'langkah_bayangan'])
    );

    const nextState = {
      ...gameState,
      chapter: 3,
      day: 1,
      nodeId: 'c3_d1_start',
      unlockedActiveSkills: carriedSkills,
      equippedActiveSkill: 'langkah_bayangan',
      prepDoneDay: null,
    };
    saveGame(nextState);
    setGameState(nextState);
    setHasSave(true);
    setScreen('story');
    showTransitionCard(
      'Chapter 3 • Bel Terakhir: Janji Nusantara',
      CH3_DAY_TITLES[1],
      'Juni 2024 • Pekan SAT & Kelulusan'
    );
  };

  const startChapter2 = () => {
    unlockAudio();
    setShowChapterModal(false);
    setIsPracticeMode(false);
    setStageReplayDay(null);
    setBossRush({ active: false, stageIdx: 0, hp: null });
    setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
    setDailyBuff({ bonusHp: 0, bonusParryWindow: 0, bonusCounterDmg: 0, bonusSupport: 0, label: null });

    const introNode =
      gameState.storyFlags?.ch1Ending === 'langkah_sendiri'
        ? 'c2_d1_intro_solo'
        : 'c2_d1_intro_team';

    const baseSkills = gameState.unlockedActiveSkills || ['kuda_kuda_baja'];
    const carriedSkills = Array.from(new Set([...baseSkills, 'kuda_kuda_baja', 'sabetan_kilat']));

    const nextState = {
      ...gameState,
      chapter: 2,
      day: 1,
      nodeId: introNode,
      unlockedActiveSkills: carriedSkills,
      equippedActiveSkill: carriedSkills.includes('sabetan_kilat') ? 'sabetan_kilat' : 'kuda_kuda_baja',
      prepDoneDay: null,
    };
    saveGame(nextState);
    setGameState(nextState);
    setHasSave(true);
    setScreen('story');
    showTransitionCard(
      'Chapter 2 • Gema Gelanggang',
      CH2_DAY_TITLES[1],
      'April – Mei 2024 • POPDA Kota'
    );
  };

  const currentNode =
    activeNodes[gameState.nodeId] ||
    activeNodes[activeDayStart[gameState.day]] ||
    (activeChapter === 3
      ? CH3_STORY_NODES.c3_d1_start
      : activeChapter === 2
      ? CH2_STORY_NODES.c2_d1_intro_team
      : STORY_NODES.d1_home_1);
  const currentEncounter = activeEncounters[gameState.day] || activeEncounters[1];

  // Auto-unlock karakter ke Ensiklopedia saat ditemui di cerita
  useEffect(() => {
    if (screen !== 'story' || !currentNode) return;
    const found = new Set();
    if (currentNode.speakerId) found.add(currentNode.speakerId);
    (currentNode.characters || []).forEach((c) => {
      if (c?.id) found.add(c.id);
    });
    const combinedText = `${currentNode.speaker || ''} ${currentNode.text || ''}`.toLowerCase();
    if (combinedText.includes('bagas')) found.add('bagas');
    if (combinedText.includes('citra')) found.add('citra');
    if (combinedText.includes('fajar')) found.add('fajar');
    if (combinedText.includes('dion')) found.add('dion');
    if (combinedText.includes('bu ratna')) found.add('ratna');
    if (combinedText.includes('fahri')) found.add('fahri');
    if (combinedText.includes('diva')) found.add('diva');
    if (found.size === 0) return;

    setGameState((prev) => {
      const existing = prev.unlockedCharacters || ['brian'];
      const additions = [...found].filter((id) => !existing.includes(id));
      if (additions.length === 0) return prev;
      const next = {
        ...prev,
        unlockedCharacters: [...existing, ...additions],
      };
      saveGame(next);
      return next;
    });
  }, [screen, currentNode]);

  const handleAdvance = () => {
    // Terapkan efek node saat melangkah maju (unlock Skill Aktif / Easter Egg)
    if (currentNode.unlockActiveSkill) {
      const skId = currentNode.unlockActiveSkill;
      const sk = BRIAN_ACTIVE_SKILLS[skId];
      setGameState((prev) => {
        const list = prev.unlockedActiveSkills || ['kuda_kuda_baja'];
        const nextList = list.includes(skId) ? list : [...list, skId];
        return {
          ...prev,
          unlockedActiveSkills: nextList,
          equippedActiveSkill: skId,
        };
      });
      if (sk) pushToast(`★ Skill Aktif Baru: ${sk.name} Terbuka!`);
    }
    if (currentNode.setEasterEgg) {
      setGameState((prev) => ({
        ...prev,
        easterEggs: { ...(prev.easterEggs || {}), ...currentNode.setEasterEgg },
      }));
      pushToast('★ Easter Egg Ditemukan: Pojok Nusantara 2024!');
    }

    if (currentNode.triggerEndingWin) {
      unlockAndShowEnding(true);
      return;
    }
    if (currentNode.triggerNightChat) {
      setScreen('chat');
      return;
    }
    if (currentNode.triggerCombatDay) {
      setIsPracticeMode(false);
      setStageReplayDay(null);
      setBossRush({ active: false, stageIdx: 0, hp: null });
      setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
      setCombatKey((k) => k + 1);
      setScreen('combat');
      showTransitionCard(
        gameState.day === 7
          ? 'FINAL BOSS DUEL'
          : gameState.day === 4
          ? '★ MINI BOSS • HARI 4'
          : `AFTER BELL • HARI ${gameState.day}`,
        `VS ${currentEncounter.enemyName}`,
        currentEncounter.supportNote || 'Gunakan Skill Aktif Brian & incar Zona Emas!'
      );
      return;
    }
    if (currentNode.next) {
      setGameState((prev) => ({
        ...prev,
        nodeId: currentNode.next,
      }));
    }
  };

  const handleSkipStory = () => {
    let cursor = currentNode;
    let guard = 0;
    while (
      cursor &&
      !cursor.choices &&
      !cursor.triggerCombatDay &&
      !cursor.triggerNightChat &&
      !cursor.triggerEndingWin &&
      !cursor.unlockActiveSkill &&
      cursor.next &&
      guard < 20
    ) {
      cursor = activeNodes[cursor.next];
      guard += 1;
    }
    if (cursor && cursor.id !== currentNode.id) {
      setGameState((prev) => ({
        ...prev,
        nodeId: cursor.id,
      }));
    }
  };

  const handleSelectChoice = (choice) => {
    const parts = [];
    if (choice.dailyBuff?.label) {
      parts.push(`★ ${choice.dailyBuff.label}`);
    }
    if (choice.setFlag?.day7TeamMode === 'team') {
      parts.push('⚡ TAG-TEAM! Nadia & Salsa Aktif');
    } else if (choice.setFlag?.day7TeamMode === 'solo') {
      parts.push('Mode Solo: Skill Aktif Brian');
    }
    if (parts.length > 0) {
      pushToast(parts.join('  •  '));
    }

    if (choice.dailyBuff) {
      setDailyBuff((prev) => ({
        bonusHp: (prev.bonusHp || 0) + (choice.dailyBuff.bonusHp || 0),
        bonusParryWindow: (prev.bonusParryWindow || 0) + (choice.dailyBuff.bonusParryWindow || 0),
        bonusCounterDmg: (prev.bonusCounterDmg || 0) + (choice.dailyBuff.bonusCounterDmg || 0),
        bonusSupport: (prev.bonusSupport || 0) + (choice.dailyBuff.bonusSupport || 0),
        label: choice.dailyBuff.label || prev.label,
      }));
    }

    const targetNext = choice.next || activeDayStart[gameState.day] || 'd1_home_1';

    setGameState((prev) => ({
      ...prev,
      coins: (prev.coins || 0) + (choice.dailyBuff?.bonusCoins || 0),
      storyFlags: choice.setFlag
        ? { ...(prev.storyFlags || {}), ...choice.setFlag }
        : prev.storyFlags,
      nodeId: targetNext,
    }));
  };

  const unlockAndShowEnding = (wonFinal) => {
    const ending =
      activeChapter === 3
        ? evaluateCh3Ending(gameState.storyFlags, wonFinal)
        : activeChapter === 2
        ? evaluateCh2Ending(gameState.storyFlags, wonFinal)
        : evaluateEnding(gameState.storyFlags, wonFinal);
    setCurrentEnding(ending);
    setGameState((prev) => {
      const existing = prev.unlockedEndings || [];
      const unlockedEndings = existing.includes(ending.id)
        ? existing
        : [...existing, ending.id];
      const nextAch = [...(prev.achievements || [])];
      if (unlockedEndings.length >= 3 && !nextAch.includes('ending_collector')) {
        nextAch.push('ending_collector');
      }
      return {
        ...prev,
        storyFlags: {
          ...(prev.storyFlags || {}),
          ...(activeChapter === 3
            ? { ch3Ending: ending.id }
            : activeChapter === 2
            ? { ch2Ending: ending.id }
            : { ch1Ending: ending.id }),
        },
        unlockedEndings,
        achievements: nextAch,
      };
    });
    setScreen('ending');
  };

  const handleCombatVictory = (stats = {}) => {
    const diffCfg = DIFFICULTY_LEVELS[gameState.difficulty] || DIFFICULTY_LEVELS.normal;
    const isMaster = diffCfg.id === 'master';
    const coinMult = diffCfg.coinMult || 1;

    // Mode Endless Survival: Terus lanjut gelombang tanpa batas (+18 HP heal & +20 Koin/wave)
    if (endless.active) {
      const waveCoins = Math.round(20 * coinMult);
      const clearedWaves = endless.wave;
      const nextWave = endless.wave + 1;
      const nextHp = Math.min(stats.maxHp || 100, (stats.hpLeft || 50) + 18);
      const nextTotalCoins = endless.coinsEarned + waveCoins;
      const nextOpp = PRACTICE_OPPONENTS[(nextWave - 1) % PRACTICE_OPPONENTS.length];

      setGameState((prev) => {
        const nextBest = Math.max(prev.endlessBest || 0, clearedWaves);
        const nextAch = [...(prev.achievements || [])];
        if (stats.damageTaken === 0 && !nextAch.includes('untouchable')) nextAch.push('untouchable');
        if ((stats.perfectParries || 0) >= 5 && !nextAch.includes('parry_master')) nextAch.push('parry_master');
        const updated = {
          ...prev,
          coins: (prev.coins || 0) + waveCoins,
          endlessBest: nextBest,
          achievements: nextAch,
        };
        saveGame(updated);
        return updated;
      });

      setEndless({
        active: true,
        wave: nextWave,
        hp: nextHp,
        cleared: clearedWaves,
        coinsEarned: nextTotalCoins,
      });
      setCombatKey((k) => k + 1);
      showTransitionCard(
        `ENDLESS SURVIVAL • WAVE ${nextWave}`,
        `VS ${nextOpp.name}`,
        `+18 HP Pulih • +${waveCoins} Koin!${nextWave >= 5 ? ' (Mode Master Aktif!)' : ''}`
      );
      return;
    }

    const rankCoins = Math.round((stats.rank === 'S' ? 45 : stats.rank === 'A' ? 35 : stats.rank === 'B' ? 25 : 15) * coinMult);
    const challengeBonus = Math.round((stats.challengeCompleted ? (stats.challengeBonusCoins || 0) : 0) * coinMult);
    const totalCoinsEarned = rankCoins + challengeBonus;
    setLastCombatStats({ ...stats, coinsEarned: totalCoinsEarned, rankCoins, challengeBonus, isMaster });

    setGameState((prev) => {
      const nextAch = [...(prev.achievements || [])];
      if (stats.damageTaken === 0 && !nextAch.includes('untouchable')) {
        nextAch.push('untouchable');
      }
      if ((stats.perfectParries || 0) >= 5 && !nextAch.includes('parry_master')) {
        nextAch.push('parry_master');
      }
      const nextBestRanks = { ...(prev.bestRanks || {}) };
      if (!bossRush.active) {
        const rankOrder = { S: 4, A: 3, B: 2, C: 1 };
        const key = stageReplayDay
          ? stageReplayChapter === 1
            ? `d_${stageReplayDay}`
            : `c${stageReplayChapter}_d_${stageReplayDay}`
          : isPracticeMode
          ? `p_${practiceConfig.day}`
          : activeChapter === 1
          ? `d_${gameState.day}`
          : `c${activeChapter}_d_${gameState.day}`;
        if ((rankOrder[stats.rank] || 0) > (rankOrder[nextBestRanks[key]] || 0)) {
          nextBestRanks[key] = stats.rank;
        }
      }

      // Cek Medali All Rank S (Hari 1 - Hari 7 semua Rank S)
      const allDaysS = [1, 2, 3, 4, 5, 6, 7].every((d) => nextBestRanks[`d_${d}`] === 'S');
      if (allDaysS && !nextAch.includes('all_rank_s')) {
        nextAch.push('all_rank_s');
      }

      const nextDefeated = [...(prev.defeatedEnemies || [])];
      if (!isPracticeMode && !bossRush.active && !endless.active && !stageReplayDay) {
        const dKey = `ch${activeChapter}_d${gameState.day}`;
        if (!nextDefeated.includes(dKey)) nextDefeated.push(dKey);
      }

      const nextState = {
        ...prev,
        coins: (prev.coins || 0) + totalCoinsEarned,
        inventory: !isPracticeMode && !bossRush.active && !stageReplayDay && stats.remainingInventory
          ? stats.remainingInventory
          : prev.inventory,
        bestRanks: nextBestRanks,
        defeatedEnemies: nextDefeated,
        achievements: nextAch,
      };
      saveGame(nextState);
      return nextState;
    });

    // Mode Boss Rush Trilogi: Lanjut ke ronde berikutnya (6 Mini Boss & Boss beruntun • Master Silat)
    if (bossRush.active) {
      const clearedCount = bossRush.stageIdx + 1;
      setGameState((prev) => {
        const nextBest = Math.max(prev.bossRushBest || 0, clearedCount);
        const nextAch = [...(prev.achievements || [])];
        if (clearedCount >= BOSS_RUSH_ROSTER.length && !nextAch.includes('boss_rush_champ')) {
          nextAch.push('boss_rush_champ');
        }
        const updated = { ...prev, bossRushBest: nextBest, achievements: nextAch };
        saveGame(updated);
        return updated;
      });

      if (clearedCount < BOSS_RUSH_ROSTER.length) {
        const nextOpp = BOSS_RUSH_ROSTER[clearedCount];
        setBossRush({ active: true, stageIdx: clearedCount, hp: stats.hpLeft || 50 });
        setCombatKey((k) => k + 1);
        showTransitionCard(
          `BOSS RUSH (MASTER) • RONDE ${clearedCount + 1}/${BOSS_RUSH_ROSTER.length}`,
          `VS ${nextOpp.name}`,
          `HP tersisa dibawa ke ronde ini • Master Silat!`
        );
        return;
      }
      // Semua 6 ronde Boss Rush Trilogi selesai!
      setLastCombatMode('boss_rush');
      setBossRush({ active: false, stageIdx: 0, hp: null });
      setCombatOutcome('win');
      setScreen('combat_result');
      return;
    }

    if (stageReplayDay) {
      setLastCombatMode('stage_replay');
      setCombatOutcome('win');
      setScreen('combat_result');
      return;
    }

    setLastCombatMode(isPracticeMode ? 'practice' : 'story');
    setCombatOutcome('win');
    setScreen('combat_result');
  };

  const handleCombatDefeat = () => {
    if (endless.active) {
      setLastCombatStats({
        endlessCleared: endless.cleared,
        endlessCoins: endless.coinsEarned,
      });
      setLastCombatMode('endless');
      setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
      setCombatOutcome('lose');
      setScreen('combat_result');
      return;
    }

    setLastCombatStats(null);
    if (bossRush.active) {
      setLastCombatMode('boss_rush');
      setBossRush({ active: false, stageIdx: 0, hp: null });
      setCombatOutcome('lose');
      setScreen('combat_result');
      return;
    }
    if (stageReplayDay) {
      setLastCombatMode('stage_replay');
      setCombatOutcome('lose');
      setScreen('combat_result');
      return;
    }
    setLastCombatMode(isPracticeMode ? 'practice' : 'story');
    setCombatOutcome('lose');
    setScreen('combat_result');
  };

  const handleCompleteDayChat = () => {
    const nextDay = Math.min(7, gameState.day + 1);
    setDayRoute(null);
    setDailyBuff({ bonusHp: 0, bonusParryWindow: 0, bonusCounterDmg: 0, bonusSupport: 0, label: null });
    setGameState((prev) => ({
      ...prev,
      day: nextDay,
      nodeId: activeDayStart[nextDay],
    }));
    setScreen('story');
    showTransitionCard(
      `Chapter ${activeChapter} • Hari ${nextDay}`,
      activeDayTitles[nextDay],
      activeChapter === 3
        ? 'Juni 2024 • Bel Terakhir'
        : activeChapter === 2
        ? 'POPDA Kota 2024 • GOR Kota'
        : 'SMA Nusantara Jaya • 2024'
    );
  };

  const handleSaveToSlot = (slotNum) => {
    const snapshot = { ...gameState, dayRoute, dailyBuff, pendingNodeId };
    const updated = saveToSlot(
      slotNum,
      {
        scene: currentNode?.scene || 'classroom',
        dayLabel: currentNode?.dayLabel,
        phaseLabel: currentNode?.phaseLabel,
        speaker: currentNode?.speaker,
        previewText: currentNode?.text,
      },
      snapshot
    );
    setSaveSlots(updated);
    pushToast(`Progres berhasil disimpan ke Slot 0${slotNum}! 💾`);
  };

  const handleLoadFromSlot = (slot) => {
    if (!slot?.state) return;
    unlockAudio();
    if (previewMode !== 'real') {
      setSaveSuspended(false);
      setPreviewMode('real');
    }
    setIsPracticeMode(false);
    setStageReplayDay(null);
    setBossRush({ active: false, stageIdx: 0, hp: null });
    setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
    const loaded = { ...DEFAULT_SAVE, ...slot.state };
    setGameState(loaded);
    setDayRoute(loaded.dayRoute || null);
    setDailyBuff(loaded.dailyBuff || DEFAULT_SAVE.dailyBuff);
    setPendingNodeId(loaded.pendingNodeId || null);
    saveGame(loaded);
    setHasSave(true);
    setSaveLoadModal({ open: false, mode: 'load' });
    setScreen('story');
    pushToast(`Slot 0${slot.slotNum} dimuat (Ch.${loaded.chapter || 1} • Hari ${loaded.day || 1})!`);
  };

  const handleDeleteSlot = (slotNum) => {
    const updated = deleteSaveSlot(slotNum);
    setSaveSlots(updated);
    pushToast(`Slot 0${slotNum} dihapus.`);
  };

  const renderGlobalOverlays = () => (
    <>
      <RotatePhoneOverlay />
      {toastNotice && (
        <div className="animate-emote-pop pointer-events-none fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full border border-rose-300/60 bg-slate-950/90 px-4 py-1.5 text-xs font-bold text-rose-200 shadow-2xl backdrop-blur-md">
          {toastNotice}
        </div>
      )}

      {titleCard && (
        <div
          onClick={() => setTitleCard(null)}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-slate-950/92 px-6 text-center backdrop-blur-md"
        >
          <p className="text-xs font-black tracking-[0.28em] text-orange-400 uppercase">
            {titleCard.eyebrow}
          </p>
          <h2 className="mt-2 bg-gradient-to-r from-amber-200 via-white to-rose-200 bg-clip-text text-2xl font-black text-transparent sm:text-4xl">
            {titleCard.title}
          </h2>
          <p className="mt-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            {titleCard.subtitle}
          </p>
        </div>
      )}
      {/* Modal Pilihan New Game+ vs Reset Penuh (bisa dibuka dari Menu maupun Layar Ending) */}
      {showNewGameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-400/50 bg-slate-900 p-5 sm:p-6 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-white">Mulai Ulang Chapter 1</h2>
                <p className="text-xs text-slate-400">Pilih gaya bermain untuk mengejar 3 Ending Chapter 1!</p>
              </div>
              <button
                type="button"
                onClick={() => setShowNewGameModal(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => startFreshRun(true)}
                className="w-full rounded-xl border-2 border-amber-400/75 bg-gradient-to-r from-amber-950/70 via-orange-950/60 to-slate-950 p-4 text-left transition hover:border-amber-300"
              >
                <p className="text-sm font-black text-amber-300">★ New Game+ (Direkomendasikan)</p>
                <p className="mt-1 text-xs text-slate-300">
                  Mulai dari Hari 1 sambil membawa seluruh <strong>Skill Dojo Silat, Koin, &amp; Item</strong>! Cocok untuk berburu Ending lain &amp; Mode Master Silat.
                </p>
              </button>

              <button
                type="button"
                onClick={() => startFreshRun(false)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950/80 p-4 text-left transition hover:border-slate-500"
              >
                <p className="text-sm font-bold text-white">Mulai Baru (Reset Penuh)</p>
                <p className="mt-1 text-xs text-slate-400">
                  Reset Koin, Item, dan Skill Dojo dari awal. Galeri Ending, Medali, &amp; Rekor tetap tersimpan.
                </p>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal Save & Load Multi-Slot (dapat dibuka dari Menu Utama maupun Visual Novel) */}
      {saveLoadModal.open && (
        <SaveLoadModal
          initialMode={saveLoadModal.mode}
          canSave={screen === 'story'}
          autoSaveData={loadGame()}
          slots={saveSlots}
          onSaveSlot={handleSaveToSlot}
          onLoadSlot={handleLoadFromSlot}
          onLoadAutoSave={() => {
            setSaveLoadModal({ open: false, mode: 'load' });
            handleContinue();
          }}
          onDeleteSlot={handleDeleteSlot}
          onClose={() => setSaveLoadModal({ open: false, mode: 'load' })}
        />
      )}
      {/* Modal Pengaturan Aplikasi (Settings Apps) — dapat dibuka dari Menu, VN, maupun Pause Combat */}
      {showSettingsModal && (
        <SettingsModal
          settings={appSettings}
          muted={muted}
          difficulty={gameState.difficulty || 'normal'}
          isFullscreen={isFullscreen}
          onUpdateSettings={handleUpdateSettings}
          onToggleMute={toggleMenuMute}
          onChangeDifficulty={handleChangeDifficulty}
          onToggleFullscreen={toggleFullscreen}
          onResetAllData={handleResetAllData}
          onClose={() => setShowSettingsModal(false)}
        />
      )}
    </>
  );

  const handleCompletePrep = (resultData) => {
    setShowPrepModal(false);
    const nextBuff = {
      bonusHp: (dailyBuff?.bonusHp || 0) + (resultData?.buff?.bonusHp || 0),
      bonusSupport: (dailyBuff?.bonusSupport || 0) + (resultData?.buff?.bonusSupport || 0),
    };
    setDailyBuff(nextBuff);

    setGameState((prev) => {
      const nextState = {
        ...prev,
        coins: (prev.coins || 0) + (resultData?.coins || 0),
        dailyBuff: nextBuff,
        prepDoneDay: prev.day,
      };
      saveGame(nextState);
      return nextState;
    });

    const parts = [];
    if (resultData?.coins) parts.push(`+${resultData.coins} Koin`);
    if (resultData?.buff?.bonusHp) parts.push(`+${resultData.buff.bonusHp} Max HP`);
    if (resultData?.buff?.bonusSupport) parts.push(`+${resultData.buff.bonusSupport}% Support`);
    if (parts.length > 0) {
      pushToast(`Persiapan Selesai! ${parts.join(' • ')}`);
    }
  };

  if (screen === 'story') {
    return (
      <main className="h-dvh w-full overflow-hidden bg-slate-950">
        {renderGlobalOverlays()}
        <VisualNovelStage
          node={currentNode}
          activeSkillLabel={
            (BRIAN_ACTIVE_SKILLS[gameState.equippedActiveSkill] || BRIAN_ACTIVE_SKILLS.kuda_kuda_baja).name
          }
          dailyBuffLabel={dailyBuff?.label || null}
          coins={gameState.coins || 0}
          prepDone={gameState.prepDoneDay === gameState.day}
          textSpeedMs={TEXT_SPEED_MS[appSettings.textSpeed] ?? 20}
          isModalOpen={showShopModal || showPrepModal || showSettingsModal || saveLoadModal.open || Boolean(titleCard)}
          onAdvance={handleAdvance}
          onSelectChoice={handleSelectChoice}
          onOpenShop={() => setShowShopModal(true)}
          onOpenPrep={() => setShowPrepModal(true)}
          onOpenSaveLoad={() => {
            setSaveSlots(loadAllSaveSlots());
            setSaveLoadModal({ open: true, mode: 'save' });
          }}
          onOpenSettings={() => setShowSettingsModal(true)}
          onSkip={handleSkipStory}
          onBackToMenu={() => setScreen('menu')}
        />
        {showShopModal && (
          <CanteenShopModal
            coins={gameState.coins || 0}
            inventory={gameState.inventory || {}}
            skills={gameState.skills || {}}
            mangUjangTalks={gameState.easterEggs?.mangUjangTalks || 0}
            coupleKeychain={Boolean(gameState.easterEggs?.coupleKeychain)}
            onTalkMangUjang={handleTalkMangUjang}
            onBuyItem={handleBuyItem}
            onBuySkill={handleBuySkill}
            onClose={() => setShowShopModal(false)}
          />
        )}
        {showPrepModal && (
          <PrepActivityModal
            day={gameState.day}
            onCompletePrep={handleCompletePrep}
            onClose={() => setShowPrepModal(false)}
          />
        )}
      </main>
    );
  }

  if (screen === 'combat') {
    const rushOpp = bossRush.active ? BOSS_RUSH_ROSTER[bossRush.stageIdx] : null;
    const endlessOpp = endless.active
      ? PRACTICE_OPPONENTS[(endless.wave - 1) % PRACTICE_OPPONENTS.length]
      : null;
    const replayEncMap =
      stageReplayChapter === 3
        ? CH3_COMBAT_ENCOUNTERS
        : stageReplayChapter === 2
        ? CH2_COMBAT_ENCOUNTERS
        : DAY_COMBAT_ENCOUNTERS;
    const replayEncounter = stageReplayDay ? replayEncMap[stageReplayDay] : null;

    const encounter = endless.active && endlessOpp
      ? { enemyName: endlessOpp.name, day: endlessOpp.day }
      : bossRush.active && rushOpp
      ? { enemyName: rushOpp.name, day: rushOpp.day }
      : stageReplayDay && replayEncounter
      ? { enemyName: replayEncounter.enemyName, day: stageReplayDay }
      : isPracticeMode
      ? { enemyName: `Latihan: ${practiceConfig.enemyName}`, day: practiceConfig.day }
      : { enemyName: currentEncounter.enemyName, day: gameState.day };

    const isSideMode = isPracticeMode || bossRush.active || endless.active || Boolean(stageReplayDay);
    const resolvedTagTeamMode = isSideMode
      ? practiceConfig.partner || 'salsa'
      : currentEncounter.tagTeamMode === 'dynamic_ch2'
      ? gameState.storyFlags?.ch2PartnerChoice || 'raka'
      : currentEncounter.tagTeamMode === 'dynamic'
      ? gameState.storyFlags?.day7TeamMode === 'solo'
        ? 'none'
        : 'both'
      : currentEncounter.tagTeamMode || 'none';

    const effectiveDifficulty =
      bossRush.active || (endless.active && endless.wave >= 5)
        ? 'master'
        : gameState.difficulty || 'normal';

    const resolvedCombatChapter = bossRush.active && rushOpp
      ? rushOpp.chapter
      : isPracticeMode
      ? practiceConfig.chapter || 1
      : stageReplayDay
      ? stageReplayChapter
      : isSideMode
      ? 2
      : activeChapter;

    const resolvedCounterParry = bossRush.active && rushOpp
      ? Boolean(rushOpp.hasCounterParry)
      : isPracticeMode
      ? Boolean(practiceConfig.hasCounterParry)
      : stageReplayDay && replayEncounter
      ? Boolean(replayEncounter.hasCounterParry)
      : !isSideMode && Boolean(currentEncounter.hasCounterParry);

    const resolvedTrioSubBoss = isPracticeMode
      ? Boolean(practiceConfig.isTrioSubBoss)
      : stageReplayDay && replayEncounter
      ? Boolean(replayEncounter.isTrioSubBoss)
      : !isSideMode && Boolean(currentEncounter.isTrioSubBoss);

    const resolvedFinalClash = bossRush.active && rushOpp
      ? Boolean(rushOpp.hasFinalClash)
      : isPracticeMode
      ? Boolean(practiceConfig.hasFinalClash)
      : stageReplayDay && replayEncounter
      ? Boolean(replayEncounter.hasFinalClash)
      : !isSideMode && Boolean(currentEncounter.hasFinalClash);

    return (
      <main className="h-dvh w-full overflow-hidden bg-slate-950">
        {renderGlobalOverlays()}
        <CombatCanvas
          key={combatKey}
          chapter={resolvedCombatChapter}
          day={encounter.day}
          enemyName={encounter.enemyName}
          preferredPartner={isSideMode ? practiceConfig.partner : null}
          supportMode={resolvedTagTeamMode}
          supportNote={isSideMode ? null : currentEncounter.supportNote || null}
          hasCounterParry={resolvedCounterParry}
          isTrioSubBoss={resolvedTrioSubBoss}
          hasFinalClash={resolvedFinalClash}
          dailyBuff={isSideMode ? { bonusHp: 0, bonusParryWindow: 0, bonusCounterDmg: 0, bonusSupport: 0 } : dailyBuff}
          skills={gameState.skills || {}}
          activeSkillId={isSideMode ? practiceConfig.skillId || 'kuda_kuda_baja' : gameState.equippedActiveSkill || 'kuda_kuda_baja'}
          unlockedActiveSkills={
            isSideMode
              ? ['kuda_kuda_baja', 'sabetan_kilat', 'langkah_bayangan', 'tangkisan_nusantara']
              : gameState.unlockedActiveSkills || ['kuda_kuda_baja']
          }
          coupleKeychain={Boolean(gameState.easterEggs?.coupleKeychain)}
          initialInventory={isSideMode ? { isotonic: 2, chalk: 1, flash: 1 } : gameState.inventory}
          initialPlayerHp={endless.active ? endless.hp : bossRush.active ? bossRush.hp : null}
          stageBadge={
            endless.active
              ? `ENDLESS WAVE ${endless.wave}`
              : bossRush.active
              ? `BOSS RUSH ${bossRush.stageIdx + 1}/${BOSS_RUSH_ROSTER.length}`
              : stageReplayDay
              ? `REKOR HARI ${stageReplayDay}`
              : null
          }
          difficulty={effectiveDifficulty}
          reduceShake={appSettings.reduceShake}
          showTutorial={!bossRush.active && !endless.active && !stageReplayDay && (isPracticeMode || gameState.day === 1)}
          externalPaused={Boolean(titleCard) || showSettingsModal}
          onOpenSettings={() => setShowSettingsModal(true)}
          onVictory={handleCombatVictory}
          onDefeat={handleCombatDefeat}
          onRetry={() => setCombatKey((k) => k + 1)}
          onExitToMenu={() => {
            setBossRush({ active: false, stageIdx: 0, hp: null });
            setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
            setStageReplayDay(null);
            setScreen('menu');
          }}
        />
      </main>
    );
  }

  if (screen === 'combat_result') {
    const isWin = combatOutcome === 'win';
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-[#1E1B4B] via-slate-900 to-[#EA580C]/40 px-4 py-8 text-center">
        <div className="w-full max-w-lg rounded-2xl border border-[#CBD5E1]/40 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-md">
          <div
            className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${
              isWin
                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-400'
                : 'border-rose-400/50 bg-rose-500/20 text-rose-400'
            }`}
          >
            {isWin ? <Trophy className="h-7 w-7" /> : <Swords className="h-7 w-7" />}
          </div>
          <p className="text-xs font-bold tracking-widest text-orange-400 uppercase">
            {lastCombatMode === 'endless'
              ? 'Mode Endless Survival'
              : lastCombatMode === 'boss_rush'
              ? 'Mode Boss Rush'
              : lastCombatMode === 'stage_replay'
              ? `Papan Rekor • Hari ${stageReplayDay}`
              : lastCombatMode === 'practice'
              ? 'Mode Latihan'
              : `After Bell • Hari ${gameState.day}`}
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-white">
            {lastCombatMode === 'endless'
              ? `Bertahan ${lastCombatStats?.endlessCleared || 0} Wave!`
              : isWin
              ? lastCombatMode === 'boss_rush'
                ? `Juara Boss Rush (${PRACTICE_OPPONENTS.length}/${PRACTICE_OPPONENTS.length})!`
                : 'Menang Duel!'
              : 'Tumbang di Gerbang...'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {lastCombatMode === 'endless'
              ? `Rekor terbaik Endless Survival kamu: ${gameState.endlessBest || 0} Wave • Total Koin diraih: +${lastCombatStats?.endlessCoins || 0} Koin!`
              : isWin
              ? 'Brian berhasil memukul mundur lawan dengan refleks Pencak Silat!'
              : 'Serangan lawan terlalu keras. Perhatikan zona hijau/emas untuk Parry dan merah/emas untuk Dodge!'}
          </p>

          {isWin && lastCombatStats && (
            <div className="mt-4 space-y-2.5">
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-700/80 bg-slate-950/75 p-3 text-center">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Rank Duel</p>
                  <p className="text-2xl font-black text-amber-300">{lastCombatStats.rank}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Perfect / Break</p>
                  <p className="text-lg font-extrabold text-emerald-300">
                    {lastCombatStats.perfectParries || 0}P • {lastCombatStats.postureBreaks || 0}B
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Total Koin</p>
                  <p className="text-lg font-extrabold text-amber-400">+{lastCombatStats.coinsEarned}</p>
                </div>
              </div>

              {lastCombatStats.challengeLabel && (
                <div
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs ${
                    lastCombatStats.challengeCompleted
                      ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-700/70 bg-slate-950/60 text-slate-400'
                  }`}
                >
                  <span>
                    <strong>{lastCombatStats.challengeCompleted ? '✓ Misi Tercapai:' : 'Misi Tantangan:'}</strong>{' '}
                    {lastCombatStats.challengeLabel}
                  </span>
                  {lastCombatStats.challengeCompleted && (
                    <span className="shrink-0 rounded-full bg-amber-400/20 px-2 py-0.5 font-extrabold text-amber-300">
                      +{lastCombatStats.challengeBonus} Koin
                    </span>
                  )}
                </div>
              )}

              {lastCombatStats.cinematicKo && (
                <div className="rounded-xl border border-amber-300/60 bg-gradient-to-r from-amber-500/20 via-yellow-400/15 to-amber-500/20 px-3 py-1.5 text-xs font-extrabold text-amber-200">
                  ★ CINEMATIC KO: PAMUNGKAS GERBANG SENJA!
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                if (lastCombatMode === 'endless') {
                  setEndless({ active: true, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
                  showTransitionCard(
                    'ENDLESS SURVIVAL • WAVE 1',
                    `VS ${PRACTICE_OPPONENTS[0].name}`,
                    'Bertahan selama mungkin dengan +18 HP tiap Wave!'
                  );
                } else if (lastCombatMode === 'boss_rush') {
                  setBossRush({ active: true, stageIdx: 0, hp: null });
                  showTransitionCard(
                    `BOSS RUSH • RONDE 1/${PRACTICE_OPPONENTS.length}`,
                    `VS ${PRACTICE_OPPONENTS[0].name}`,
                    '5 Lawan Beruntun dengan 1 Bar HP!'
                  );
                }
                setCombatKey((k) => k + 1);
                setScreen('combat');
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
            >
              <RotateCcw className="h-4 w-4" />
              {lastCombatMode === 'endless'
                ? 'Main Endless Lagi'
                : lastCombatMode === 'boss_rush'
                ? 'Ulangi Boss Rush'
                : isWin
                ? 'Ulangi Duel'
                : 'Coba Lagi'}
            </button>

            {isWin && lastCombatMode === 'story' ? (
              gameState.day >= 7 ? (
                <button
                  type="button"
                  onClick={() => {
                    const postFinal =
                      activeChapter === 3
                        ? 'c3_d7_post_duel_damar'
                        : activeChapter === 2
                        ? 'c2_d7_post_duel_bara'
                        : 'd7_post_duel_raka';
                    setGameState((prev) => ({ ...prev, nodeId: postFinal }));
                    setScreen('story');
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
                >
                  <Trophy className="h-4 w-4" />
                  Lanjut ke Epilog Chapter {activeChapter}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const postNodeId =
                      activeChapter === 3
                        ? `c3_d${gameState.day}_post_combat`
                        : activeChapter === 2
                        ? `c2_d${gameState.day}_post_combat`
                        : `d${gameState.day}_post_combat`;
                    if (activeNodes[postNodeId]) {
                      setGameState((prev) => ({ ...prev, nodeId: postNodeId }));
                      setScreen('story');
                    } else {
                      setScreen('chat');
                    }
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Lanjut Cerita Hari {gameState.day}
                </button>
              )
            ) : !isWin && lastCombatMode === 'story' && gameState.day >= 7 ? (
              <button
                type="button"
                onClick={() => unlockAndShowEnding(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600"
              >
                <Award className="h-4 w-4" />
                Terima Kekalahan (Bad Ending)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setStageReplayDay(null);
                  setIsPracticeMode(false);
                  setBossRush({ active: false, stageIdx: 0, hp: null });
                  setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
                  setScreen('menu');
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                Kembali ke Menu
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (screen === 'chat') {
    const dayChats = activeNightChats[gameState.day] || activeNightChats[1];

    return (
      <PhoneChatModal
        key={`${activeChapter}-${gameState.day}`}
        day={gameState.day}
        dayChats={dayChats}
        onCompleteDay={handleCompleteDayChat}
      />
    );
  }

  if (screen === 'ending' && currentEnding) {
    return (
      <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 py-8 text-center">
        {renderGlobalOverlays()}
        {currentEnding.cgImage && (
          <img
            src={currentEnding.cgImage}
            alt={currentEnding.title}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35 blur-sm"
          />
        )}
        <div
          className={`relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border bg-slate-900/95 shadow-2xl backdrop-blur-md ${
            currentEnding.isCanon
              ? 'shiny-card border-amber-300/90'
              : 'border-amber-400/50'
          }`}
        >
          {currentEnding.cgImage && (
            <div
              className={`relative aspect-video w-full overflow-hidden border-b border-slate-800 bg-slate-950 ${
                currentEnding.isCanon ? 'shiny-sheen' : ''
              }`}
            >
              <img
                src={currentEnding.cgImage}
                alt={currentEnding.title}
                className="h-full w-full object-cover"
              />
              {currentEnding.isCanon && (
                <>
                  <span
                    className="shiny-sparkle pointer-events-none absolute top-3 left-4 text-base text-amber-200 drop-shadow-[0_0_8px_rgba(253,224,71,1)]"
                    style={{ animationDelay: '0.15s' }}
                  >
                    ✦
                  </span>
                  <span
                    className="shiny-sparkle pointer-events-none absolute top-5 right-5 text-sm text-yellow-100 drop-shadow-[0_0_8px_rgba(253,224,71,1)]"
                    style={{ animationDelay: '0.95s' }}
                  >
                    ✦
                  </span>
                  <span
                    className="shiny-sparkle pointer-events-none absolute bottom-4 right-8 text-xs text-amber-300 drop-shadow-[0_0_8px_rgba(253,224,71,1)]"
                    style={{ animationDelay: '1.65s' }}
                  >
                    ✦
                  </span>
                </>
              )}
            </div>
          )}
          <div className="p-6">
            <span
              className={`inline-block rounded-full border px-3 py-1 text-xs font-bold tracking-wider uppercase ${
                currentEnding.isCanon
                  ? 'border-amber-300/80 bg-gradient-to-r from-amber-500/25 via-yellow-400/25 to-amber-500/25 text-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.45)]'
                  : 'border-orange-400/40 bg-orange-500/15 text-orange-300'
              }`}
            >
              {currentEnding.isCanon ? '★ TRUE ENDING CHAPTER 1 (CANON) ★' : `Chapter 1 Selesai • ${currentEnding.tag}`}
            </span>
            <h2
              className={`mt-3 text-2xl font-black ${
                currentEnding.isCanon ? 'shiny-text' : 'text-white'
              }`}
            >
              {currentEnding.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {currentEnding.description}
            </p>
            <p
              className={`mt-3 rounded-xl border px-3 py-2 text-xs font-medium ${
                currentEnding.isCanon
                  ? 'border-amber-400/40 bg-amber-500/15 text-amber-100'
                  : 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200'
              }`}
            >
              {currentEnding.isCanon ? (
                <>
                  Ini adalah <strong>True Ending (Canon) Chapter 1</strong> — <em>Carry-Over Flag</em> tersimpan! Perjalanan Brian, Nadia, Salsa, dan Raka berlanjut langsung ke <strong>Chapter 2: Gema Gelanggang</strong>!
                </>
              ) : (
                <>
                  {currentEnding.id === 'detention_bad'
                    ? 'Jangan menyerah! Kamu bisa langsung mengulangi Duel Hari 7 melawan Raka Mahendra.'
                    : 'Jalur Alternate Ending terbuka! Pilih "Maju Bersama Tim" pada Hari 7 & menangkan duel untuk membuka True Ending (Canon).'}
                </>
              )}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-950/70 p-3.5 text-left text-xs">
              <div>
                <span className="text-slate-400">Keputusan Gerbang Senja</span>
                <p className="mt-0.5 text-sm font-bold text-amber-300">
                  {gameState.storyFlags?.day7TeamMode === 'solo' ? 'Hadapi Sendirian (Solo)' : 'Maju Bersama Tim'}
                </p>
              </div>
              <div>
                <span className="text-slate-400">Ending Terbuka</span>
                <p className="mt-0.5 text-sm font-bold text-emerald-300">
                  {(gameState.unlockedEndings || []).length} / 3 Chapter 1
                </p>
              </div>
            </div>

            {/* Layar Special Dedication & Muse (True Ending Trilogi Chapter 3) */}
            {currentEnding.isTrilogyTrue && (
              <div className="mt-4 rounded-2xl border border-pink-400/50 bg-gradient-to-r from-rose-950/70 via-amber-950/60 to-pink-950/70 p-4 text-center shadow-lg">
                <p className="text-[10px] font-black tracking-[0.25em] text-pink-300 uppercase">
                  ♥ Special Dedication &amp; Muse ♥
                </p>
                <p className="mt-1.5 text-base font-black text-amber-200">
                  Diva Rahma Novitasari
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  Terima kasih sudah menjadi inspirasi terbaik di balik seluruh kisah Trilogi <em>After Bell: Heartbreak Parry</em>.
                </p>
                <p className="mt-2 text-[11px] font-bold text-amber-300/90">
                  — Fahri Akbar Indratama (F4nzz)
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              {(currentEnding.id === 'detention_bad' ||
                currentEnding.id === 'diskualifikasi_bad' ||
                currentEnding.id === 'senja_tanpa_esok') && (
                <button
                  type="button"
                  onClick={() => {
                    setCombatKey((k) => k + 1);
                    setScreen('combat');
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-400"
                >
                  <Swords className="h-4 w-4" />
                  Ulangi Duel Hari 7
                </button>
              )}
              {activeChapter === 1 && currentEnding.id !== 'detention_bad' && (
                <button
                  type="button"
                  onClick={startChapter2}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Lanjut ke Chapter 2: Gema Gelanggang
                </button>
              )}
              {activeChapter === 2 && currentEnding.id !== 'diskualifikasi_bad' && (
                <button
                  type="button"
                  onClick={startChapter3}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 via-amber-500 to-orange-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Lanjut ke Chapter 3: Bel Terakhir
                </button>
              )}
              <button
                type="button"
                onClick={handleStartNew}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                <RotateCcw className="h-4 w-4" />
                Main Dari Awal
              </button>
              <button
                type="button"
                onClick={() => setScreen('menu')}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                Menu Utama
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // === MAIN MENU (Full-Bleed Landscape di HP Mendatar & Desktop; Card-Hero fallback jika Portrait) ===
  return (
    <main className="relative flex h-dvh flex-col justify-between overflow-hidden bg-[#120A10] px-3.5 py-2.5 sm:px-8 sm:py-4 lg:px-14 lg:py-5">
      {/* Background Artwork Title Screen HD Asli (Full-Bleed tajam di Landscape & Desktop) */}
      <img
        src="/assets/bg-title-screen.jpg"
        alt="After Bell: Heartbreak Parry Title Background"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Warm Sunset Vignette halus di sisi kiri agar Logo & Menu menyatu alami dengan latar gerbang */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#12080E]/82 via-[#12080E]/38 via-40% to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32 bg-gradient-to-t from-[#0D060A]/90 to-transparent" />

      {/* Partikel Bara Api Senja Melayang */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '14%', top: '76%', delay: '0s', duration: '5.5s' },
          { left: '34%', top: '82%', delay: '1.1s', duration: '6.2s' },
          { left: '58%', top: '70%', delay: '0.5s', duration: '5.0s' },
          { left: '82%', top: '78%', delay: '1.8s', duration: '6.6s' },
        ].map((p, i) => (
          <span
            key={i}
            className="animate-ember absolute h-1.5 w-1.5 rounded-full bg-amber-300/80 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
            style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.duration }}
          />
        ))}
      </div>

      {/* Top Bar: Trilogi Badge, Fullscreen, Audio & Settings */}
      <div className="relative z-20 flex w-full items-center justify-between gap-2">
        <span className="font-display -skew-x-12 border-l-4 border-amber-400 bg-[#140A10]/75 px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold tracking-widest text-amber-200 uppercase shadow-lg backdrop-blur-md">
          <span className="inline-block skew-x-12">Trilogi 2024 • SMA Nusantara Jaya</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center gap-1 rounded-full border border-amber-200/25 bg-[#140A10]/70 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/60 hover:bg-[#2A141E]/85"
            title={isFullscreen ? 'Keluar Fullscreen' : 'Layar Penuh (Fullscreen)'}
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5 text-amber-300" /> : <Maximize2 className="h-3.5 w-3.5 text-amber-300" />}
            <span>{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
          </button>
          <button
            type="button"
            onClick={toggleMenuMute}
            className="flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-[#140A10]/70 px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/60 hover:bg-[#2A141E]/85"
            title={muted ? 'Nyalakan Audio' : 'Matikan Audio'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-slate-400" /> : <Volume2 className="h-3.5 w-3.5 text-amber-300" />}
            <span>{muted ? 'Mati' : 'Audio'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSettingsModal(true)}
            className="flex items-center gap-1 rounded-full border border-amber-200/25 bg-[#140A10]/70 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/60 hover:bg-[#2A141E]/85"
            title="Pengaturan Aplikasi"
          >
            <Settings className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden sm:inline">Setting</span>
          </button>
        </div>
      </div>

      {/* Hero Logo Anime + Menu Gaya Visual Novel (Menyatu Halus di Sisi Kiri, Tanpa Kotak Kaku) */}
      <div className="relative z-10 my-auto flex w-full flex-1 items-center">
        <div className="compact-landscape-menu flex w-full max-w-[330px] sm:max-w-[430px] flex-col gap-2 sm:pl-2 lg:pl-4">
          {/* Tipografi Logo Anime Tajam & Terang */}
          <div className="compact-landscape-logo mb-2 sm:mb-4 text-left">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-amber-400" />
              <span className="font-display text-[10px] sm:text-xs font-bold tracking-[0.26em] text-amber-300 uppercase drop-shadow">
                2D School Action-Romance
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-black italic tracking-tight leading-[0.95] uppercase">
              <span className="anime-title-white block">AFTER BELL</span>
              <span className="anime-title-gold mt-0.5 block text-2xl sm:text-4xl lg:text-[42px]">
                HEARTBREAK PARRY
              </span>
            </h1>
            <p className="mt-2 text-[11px] sm:text-xs font-medium tracking-wide text-amber-100/85 drop-shadow">
              Gerbang Senja • Gema Gelanggang • Bel Terakhir
            </p>
          </div>

          {/* Daftar Menu Slash Transparan (Menyatu ke Background) */}
          <div className="flex w-full max-w-[300px] sm:max-w-[330px] flex-col gap-1.5 sm:gap-2">
            {hasSave ? (
              <button
                type="button"
                onClick={handleContinue}
                className="menu-slash-primary font-display flex items-center justify-between px-4 py-2.5 sm:py-3 text-left text-sm sm:text-[15px] font-bold tracking-wider text-white uppercase backdrop-blur-sm active:scale-[0.98]"
              >
                <span className="flex items-center gap-2.5">
                  <Play className="h-4 w-4 fill-amber-200 text-amber-200" />
                  <span>Lanjutkan Ch.{activeChapter} (Hari {gameState.day})</span>
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStartNew}
                className="menu-slash-primary font-display flex items-center justify-between px-4 py-2.5 sm:py-3 text-left text-sm sm:text-[15px] font-bold tracking-wider text-white uppercase backdrop-blur-sm active:scale-[0.98]"
              >
                <span className="flex items-center gap-2.5">
                  <Swords className="h-4 w-4 text-amber-200" />
                  <span>Mulai Chapter 1</span>
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                setShowChapterModal(true);
              }}
              className="menu-slash-btn font-display flex items-center gap-2.5 px-4 py-2 sm:py-2.5 text-left text-xs sm:text-sm font-bold tracking-wider text-amber-100 uppercase backdrop-blur-sm active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 text-amber-300" />
              <span>Pilih Chapter (Trilogi 1–3)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                setSaveSlots(loadAllSaveSlots());
                setSaveLoadModal({ open: true, mode: 'load' });
              }}
              className="menu-slash-btn font-display flex items-center gap-2.5 px-4 py-2 sm:py-2.5 text-left text-xs sm:text-sm font-bold tracking-wider text-amber-100 uppercase backdrop-blur-sm active:scale-[0.98]"
            >
              <FolderOpen className="h-3.5 w-3.5 text-sky-300" />
              <span>Muat Progres (Load Save)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                setShowPracticeModal(true);
              }}
              className="menu-slash-btn font-display flex items-center gap-2.5 px-4 py-2 sm:py-2.5 text-left text-xs sm:text-sm font-bold tracking-wider text-amber-100 uppercase backdrop-blur-sm active:scale-[0.98]"
            >
              <Shield className="h-3.5 w-3.5 text-amber-300" />
              <span>Arena Tantangan &amp; Rekor S</span>
            </button>

            {/* Sub-Menu Ringkas Horizontal (Pill Transparan) */}
            <div className="mt-1 flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setShowProfiles(true)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-amber-200/25 bg-[#140A10]/70 px-3 py-1.5 text-[11px] font-bold text-amber-100 backdrop-blur-md transition hover:border-amber-300 hover:bg-orange-950/80"
              >
                <Users className="h-3.5 w-3.5 text-amber-300" />
                <span>Karakter</span>
              </button>

              <button
                type="button"
                onClick={() => setShowShopModal(true)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-amber-200/25 bg-[#140A10]/70 px-3 py-1.5 text-[11px] font-bold text-amber-100 backdrop-blur-md transition hover:border-amber-300 hover:bg-orange-950/80"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-orange-300" />
                <span>Dojo ({gameState.coins || 0})</span>
              </button>

              <button
                type="button"
                onClick={() => setShowEndings(true)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-amber-200/25 bg-[#140A10]/70 px-3 py-1.5 text-[11px] font-bold text-amber-100 backdrop-blur-md transition hover:border-amber-300 hover:bg-orange-950/80"
              >
                <Award className="h-3.5 w-3.5 text-amber-300" />
                <span>Galeri ({(gameState.unlockedEndings || []).length}/12)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info Minimalis + Trigger Rahasia Admin (Ketuk 5x) */}
      <div className="compact-landscape-hide relative z-20 flex w-full items-center justify-between text-[11px] font-semibold text-amber-100/75">
        <button
          type="button"
          onClick={handleVersionTap}
          className="font-display cursor-default tracking-wider hover:text-amber-200"
          title="v2.0 • Trilogi 2024"
        >
          v2.0 • TRILOGI 2024 EDITION
        </button>
        <span className="hidden sm:inline">[A] Strike • [S / Spasi] Parry • [D] Dodge • [Q] Skill • [W] Tag-Team</span>
      </div>

      {/* Floating Bar Admin Preview Before/After (Hanya muncul via ?admin=1 atau ketuk 5x versi) */}
      {adminBarOpen && (
        <div className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-amber-400/60 bg-[#120A14]/95 px-3 py-1.5 shadow-2xl backdrop-blur-md">
          <span className="font-display hidden text-[10px] font-black tracking-wider text-amber-300 uppercase sm:inline">
            ★ Preview:
          </span>
          <button
            type="button"
            onClick={() => switchPreviewMode('fresh')}
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
              previewMode === 'fresh'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            Pemain Baru (Before)
          </button>
          <button
            type="button"
            onClick={() => switchPreviewMode('admin')}
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
              previewMode === 'admin'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            Admin Unlock All (After)
          </button>
          <button
            type="button"
            onClick={() => switchPreviewMode('real')}
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
              previewMode === 'real'
                ? 'bg-emerald-400 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            Save Asli
          </button>
          <button
            type="button"
            onClick={() => {
              if (previewMode !== 'real') switchPreviewMode('real');
              setAdminBarOpen(false);
            }}
            className="ml-1 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            title="Tutup Panel Admin Preview"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Modal Pilih Chapter — Trilogi 2024 (Wide 3-Kolom Cinematic Poster Cards) */}
      {showChapterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md">
          <div className="anime-modal-surface relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-amber-300/35 shadow-2xl">
            <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />

            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-amber-200/15 px-5 py-4 sm:px-8 sm:py-5">
              <div>
                <h2 className="font-display text-lg sm:text-2xl font-black tracking-wider text-white uppercase">
                  Pilih Chapter — Trilogi 2024
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-amber-200/75">
                  Carry-Over Flag, Skill Aktif Brian, &amp; Koleksi otomatis terbawa antar chapter
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowChapterModal(false)}
                className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-amber-100 transition hover:border-amber-300/60 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline">Tutup</span>
              </button>
            </div>

            {/* Grid 3 Poster Chapter Besar & Berjarak */}
            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
                {/* CHAPTER 1 */}
                <button
                  type="button"
                  onClick={() => {
                    setShowChapterModal(false);
                    handleStartNew();
                  }}
                  className="group relative flex min-h-[290px] sm:min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-amber-400/55 bg-slate-950 p-5 sm:p-6 text-left shadow-xl transition duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-[0_18px_40px_rgba(245,158,11,0.28)]"
                >
                  <img
                    src="/assets/bg-title-screen.jpg"
                    alt="Chapter 1: Gerbang Senja"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 transition duration-500 group-hover:scale-110 group-hover:opacity-85"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D070C] via-[#0D070C]/65 via-55% to-black/25" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-display rounded-md border border-amber-300/50 bg-black/65 px-2.5 py-1 text-[10px] font-black tracking-widest text-amber-300 uppercase backdrop-blur-sm">
                      Chapter 01
                    </span>
                    <span className="rounded-full border border-emerald-400/50 bg-emerald-500/25 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-200 backdrop-blur-sm">
                      Tersedia
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto space-y-2.5">
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-amber-300/90 uppercase">
                        Januari – Februari 2024
                      </p>
                      <h3 className="font-display mt-0.5 text-xl sm:text-2xl font-black text-white group-hover:text-amber-200">
                        Gerbang Senja
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200/95">
                      Panen Karya P5 &amp; Pentas Seni SMA Nusantara Jaya melawan teror Geng <strong>Taruna Hitam</strong> pimpinan <strong>Raka Mahendra</strong>.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold text-amber-100/90">
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">Kuda-Kuda Baja</span>
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">Sabetan Kilat</span>
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">3 Ending</span>
                    </div>
                    <div className="font-display mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2.5 text-xs font-black tracking-wider text-slate-950 uppercase shadow-lg transition group-hover:brightness-110">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Mainkan Chapter 1
                    </div>
                  </div>
                </button>

                {/* CHAPTER 2 */}
                <button
                  type="button"
                  onClick={startChapter2}
                  className="group relative flex min-h-[290px] sm:min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-indigo-400/60 bg-slate-950 p-5 sm:p-6 text-left shadow-xl transition duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-[0_18px_40px_rgba(99,102,241,0.32)]"
                >
                  <img
                    src="/assets/bg-ch2-banner.jpg"
                    alt="Chapter 2: Gema Gelanggang"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75 transition duration-500 group-hover:scale-110 group-hover:opacity-90"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B18] via-[#0A0B18]/65 via-55% to-black/25" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-display rounded-md border border-sky-300/50 bg-black/65 px-2.5 py-1 text-[10px] font-black tracking-widest text-sky-300 uppercase backdrop-blur-sm">
                      Chapter 02
                    </span>
                    <span className="rounded-full border border-indigo-300/60 bg-indigo-500/30 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-100 backdrop-blur-sm">
                      BARU ★
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto space-y-2.5">
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-sky-300 uppercase">
                        April – Mei 2024
                      </p>
                      <h3 className="font-display mt-0.5 text-xl sm:text-2xl font-black text-white group-hover:text-sky-200">
                        Gema Gelanggang
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200/95">
                      Turnamen <strong>POPDA Kota 2024</strong> &amp; konspirasi taruhan gelap sindikat <strong>Rantai Malam</strong> pimpinan <strong>Bara Kusuma</strong>.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold text-sky-100/90">
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">Combo Parry</span>
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">Counter-Parry</span>
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">4 Ending</span>
                    </div>
                    <div className="font-display mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 py-2.5 text-xs font-black tracking-wider text-white uppercase shadow-lg transition group-hover:brightness-110">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Mainkan Chapter 2
                    </div>
                  </div>
                </button>

                {/* CHAPTER 3 */}
                <button
                  type="button"
                  onClick={startChapter3}
                  className="group relative flex min-h-[290px] sm:min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-rose-400/65 bg-slate-950 p-5 sm:p-6 text-left shadow-xl transition duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-[0_18px_40px_rgba(244,63,94,0.34)]"
                >
                  <img
                    src="/assets/bg-ch3-banner.jpg"
                    alt="Chapter 3: Bel Terakhir — Janji Nusantara"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75 transition duration-500 group-hover:scale-110 group-hover:opacity-90"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14070B] via-[#14070B]/65 via-55% to-black/25" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-display rounded-md border border-rose-300/50 bg-black/65 px-2.5 py-1 text-[10px] font-black tracking-widest text-rose-200 uppercase backdrop-blur-sm">
                      Chapter 03
                    </span>
                    <span className="rounded-full border border-amber-300/60 bg-rose-600/40 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-200 backdrop-blur-sm">
                      FINAL ★
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto space-y-2.5">
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-rose-300 uppercase">
                        Juni 2024 • Pekan SAT &amp; Kelulusan
                      </p>
                      <h3 className="font-display mt-0.5 text-xl sm:text-2xl font-black text-white group-hover:text-amber-200">
                        Bel Terakhir
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200/95">
                      Puncak Trilogi melawan <strong>Aliansi Gerhana</strong> &amp; <strong>Damar Wijaya</strong> demi menepati <strong>Janji Nusantara</strong>.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold text-rose-100/90">
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">Triple Tag-Team</span>
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">Final Clash QTE</span>
                      <span className="rounded bg-black/60 px-2 py-0.5 border border-white/15">5 Ending</span>
                    </div>
                    <div className="font-display mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 py-2.5 text-xs font-black tracking-wider text-slate-950 uppercase shadow-lg transition group-hover:brightness-110">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Mainkan Chapter 3
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Ensiklopedia / Codex Seluruh 37 Karakter (Terkunci / Siluet Hitam hingga ditemui) */}
      {showProfiles && (
        <CharacterCodexModal
          unlockedCharacters={gameState.unlockedCharacters || ['brian']}
          onClose={() => setShowProfiles(false)}
        />
      )}

      {/* Modal Ending Gallery & Medali */}
      {showEndings && (
        <EndingGallery
          unlockedEndings={gameState.unlockedEndings || []}
          achievements={gameState.achievements || []}
          bossRushBest={gameState.bossRushBest || 0}
          endlessBest={gameState.endlessBest || 0}
          onClose={() => setShowEndings(false)}
        />
      )}

      {/* Modal Kantin Mang Ujang & Dojo Kang Asep */}
      {showShopModal && (
        <CanteenShopModal
          coins={gameState.coins || 0}
          inventory={gameState.inventory || {}}
          skills={gameState.skills || {}}
          mangUjangTalks={gameState.easterEggs?.mangUjangTalks || 0}
          coupleKeychain={Boolean(gameState.easterEggs?.coupleKeychain)}
          onTalkMangUjang={handleTalkMangUjang}
          onBuyItem={handleBuyItem}
          onBuySkill={handleBuySkill}
          onClose={() => setShowShopModal(false)}
        />
      )}

      {/* Modal Arena Tantangan, Boss Rush, Endless Survival, & Papan Rekor Trilogi */}
      {showPracticeModal && (
        <ChallengeArenaModal
          difficulty={gameState.difficulty || 'normal'}
          bestRanks={gameState.bestRanks || {}}
          unlockedEndings={gameState.unlockedEndings || []}
          defeatedEnemies={gameState.defeatedEnemies || []}
          bossRushBest={gameState.bossRushBest || 0}
          endlessBest={gameState.endlessBest || 0}
          bossRushTotal={BOSS_RUSH_ROSTER.length}
          selectedPartner={practiceConfig.partner}
          selectedSkill={practiceConfig.skillId || 'kuda_kuda_baja'}
          onChangeDifficulty={handleChangeDifficulty}
          onChangePartner={(partner) => setPracticeConfig((p) => ({ ...p, partner }))}
          onChangeSkill={(skillId) => setPracticeConfig((p) => ({ ...p, skillId }))}
          onStartPractice={(opp) => {
            setBossRush({ active: false, stageIdx: 0, hp: null });
            setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
            setStageReplayDay(null);
            setPracticeConfig((prev) => ({
              ...prev,
              chapter: opp.chapter,
              day: opp.day,
              enemyName: opp.name,
              hasCounterParry: Boolean(opp.hasCounterParry),
              isTrioSubBoss: Boolean(opp.isTrioSubBoss),
              hasFinalClash: Boolean(opp.hasFinalClash),
            }));
            setShowPracticeModal(false);
            setIsPracticeMode(true);
            setCombatKey((k) => k + 1);
            setScreen('combat');
            showTransitionCard(`LATIHAN CH.${opp.chapter}`, `VS ${opp.name}`, opp.tag);
          }}
          onStartBossRush={() => {
            setShowPracticeModal(false);
            setIsPracticeMode(false);
            setStageReplayDay(null);
            setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
            setBossRush({ active: true, stageIdx: 0, hp: null });
            setCombatKey((k) => k + 1);
            setScreen('combat');
            showTransitionCard(
              `BOSS RUSH (MASTER SILAT) • RONDE 1/${BOSS_RUSH_ROSTER.length}`,
              `VS ${BOSS_RUSH_ROSTER[0].name}`,
              '6 Mini Boss & Boss Trilogi Beruntun dengan 1 Bar HP!'
            );
          }}
          onStartEndless={() => {
            setShowPracticeModal(false);
            setIsPracticeMode(false);
            setStageReplayDay(null);
            setBossRush({ active: false, stageIdx: 0, hp: null });
            setEndless({ active: true, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
            setCombatKey((k) => k + 1);
            setScreen('combat');
            showTransitionCard(
              'ENDLESS SURVIVAL • WAVE 1',
              `VS ${PRACTICE_OPPONENTS[0].name}`,
              'Bertahan selama mungkin! +18 HP & +20 Koin/Wave'
            );
          }}
          onStartStageReplay={(ch, dayNum, enc) => {
            setShowPracticeModal(false);
            setIsPracticeMode(false);
            setBossRush({ active: false, stageIdx: 0, hp: null });
            setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
            setStageReplayChapter(ch);
            setStageReplayDay(dayNum);
            setCombatKey((k) => k + 1);
            setScreen('combat');
            showTransitionCard(
              `REKOR CH.${ch} • HARI ${dayNum}`,
              `VS ${enc.enemyName}`,
              'Incar Rank S untuk melengkapi Papan Rekor Trilogi!'
            );
          }}
          onClose={() => setShowPracticeModal(false)}
        />
      )}

      {renderGlobalOverlays()}
    </main>
  );
}
