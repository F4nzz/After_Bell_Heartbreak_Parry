import React, { useEffect, useRef, useState } from 'react';
import { Award, Coins, Flame, Maximize2, MessageCircle, Minimize2, Play, RotateCcw, Settings, Shield, ShoppingBag, Swords, Trophy, Users, Volume2, VolumeX, X } from 'lucide-react';
import CanteenShopModal from './components/CanteenShopModal';
import CharacterPortrait from './components/CharacterPortrait';
import CombatCanvas from './components/CombatCanvas';
import EndingGallery from './components/EndingGallery';
import PhoneChatModal from './components/PhoneChatModal';
import PrepActivityModal from './components/PrepActivityModal';
import RotatePhoneOverlay from './components/RotatePhoneOverlay';
import SettingsModal from './components/SettingsModal';
import VisualNovelStage from './components/VisualNovelStage';
import {
  DAY_COMBAT_ENCOUNTERS,
  DAY_START_NODE,
  NIGHT_CHATS,
  STORY_NODES,
  evaluateEnding,
} from './data/storyScript';
import { DEFAULT_SAVE, clearSave, loadGame, saveGame } from './utils/saveManager';
import { DIFFICULTY_LEVELS, TEXT_SPEED_MS, loadSettings, saveSettings } from './utils/settingsManager';
import { getMuted, setBgmVolume, setMuted, setSfxVolume, startBgm, stopBgm, unlockAudio } from './utils/soundSynth';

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
    classGrade: 'Kelas 11-A',
    age: '17 Tahun',
    height: '162 cm',
    fightingStyle: 'Support: Shutter Flash (Viewfinder Slow-Mo)',
    hobby: 'Fotografi dokumenter, menyusun liputan investigasi mading',
    quote: '“Fakta nggak pernah bohong—dan lewat lensa ini, setiap celah lawan pasti kelihatan.”',
    bio: 'Teman sekelas Brian sekaligus Ketua Tim Mading SMA Nusantara Jaya. Di permukaan, Nadia tampak tegas, perfeksionis, dan selalu sibuk membawa kamera DSLR serta tumpukan jadwal panitia Festival Sekolah. Di balik sikapnya yang kadang tsundere, ia adalah orang pertama yang menelusuri jejak sabotase Taruna Hitam demi melindungi nama baik sekolah. Pengamatannya yang tajam membantu Brian membaca celah serangan musuh di arena.',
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
    classGrade: 'Kelas 11-B',
    age: '17 Tahun',
    height: '165 cm',
    fightingStyle: 'Support: Twin Jurus (Tag-Team Strike & Pemulihan)',
    hobby: 'Sparring di lapangan belakang, traktir es teh di kantin',
    quote: '“Sekolah ini pernah jadi juara distrik. Selama gue masih berdiri, nggak ada yang boleh injak-injak nama Nusantara Jaya!”',
    bio: 'Kapten Ekskul Pencak Silat SMA Nusantara Jaya yang enerjik, blak-blakan, dan cepat akrab dengan siapa saja. Meski terlihat ceria dan santai di kantin, Salsa memikul beban besar untuk membangkitkan kembali pamor ekskul silat yang meredup setelah generasi senior lulus. Ia langsung mengenali keahlian silat tersembunyi Brian dan menjadi rekan latihan sekaligus partner tempur yang tak pernah mundur selangkah pun.',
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
  const [showEndings, setShowEndings] = useState(false);
  const [showShopModal, setShowShopModal] = useState(false);
  const [showPrepModal, setShowPrepModal] = useState(false);
  const [showPracticeModal, setShowPracticeModal] = useState(false);
  const [showNewGameModal, setShowNewGameModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [appSettings, setAppSettings] = useState(() => loadSettings());
  const [practiceTab, setPracticeTab] = useState('modes'); // 'modes' | 'records'
  const [stageReplayDay, setStageReplayDay] = useState(null);
  const [practiceConfig, setPracticeConfig] = useState({
    day: 3,
    enemyName: 'Striker Taruna Hitam',
    partner: 'salsa',
  });
  const [bossRush, setBossRush] = useState({ active: false, stageIdx: 0, hp: null });
  const [endless, setEndless] = useState({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
  const [lastCombatMode, setLastCombatMode] = useState('story'); // 'story' | 'practice' | 'stage_replay' | 'boss_rush' | 'endless'
  const [lastCombatStats, setLastCombatStats] = useState(null);
  const [muted, setLocalMuted] = useState(() => getMuted());
  const [isFullscreen, setIsFullscreen] = useState(false);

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
    if (item.type === 'gift') {
      if (screen !== 'story') return;
      if (gameState.giftDoneDay === gameState.day) return;
    }
    setGameState((prev) => {
      if ((prev.coins || 0) < item.cost) return prev;
      const next = { ...prev, coins: prev.coins - item.cost };
      if (item.type === 'item') {
        next.inventory = {
          ...(prev.inventory || {}),
          [item.id]: ((prev.inventory || {})[item.id] || 0) + 1,
        };
      } else if (item.type === 'gift' && item.target) {
        if (prev.giftDoneDay === prev.day) return prev;
        next.affinity = {
          ...(prev.affinity || {}),
          [item.target]: Math.min(100, ((prev.affinity || {})[item.target] || 0) + 10),
        };
        next.giftDoneDay = prev.day;
      }
      saveGame(next);
      return next;
    });
    pushToast(item.type === 'gift' ? `Hadiah diberikan! +10 Affinity ♥ (1x/Hari)` : `${item.name} ditambahkan ke tas!`);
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

  const currentNode =
    STORY_NODES[gameState.nodeId] ||
    STORY_NODES[DAY_START_NODE[gameState.day]] ||
    STORY_NODES.d1_class_1;
  const currentEncounter = DAY_COMBAT_ENCOUNTERS[gameState.day] || DAY_COMBAT_ENCOUNTERS[1];

  const handleAdvance = () => {
    if (currentNode.triggerEndingWin) {
      unlockAndShowEnding(true);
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
          ? 'MINI BOSS • HARI 4'
          : `AFTER BELL • HARI ${gameState.day}`,
        `VS ${currentEncounter.enemyName}`,
        currentEncounter.supportNote || 'Siapkan refleks Parry & Dodge!'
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
    while (cursor && !cursor.choices && !cursor.triggerCombatDay && cursor.next && guard < 20) {
      cursor = STORY_NODES[cursor.next];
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
    if (choice.unlockContact) {
      parts.push(`Kontak ${choice.unlockContact === 'nadia' ? 'Nadia' : 'Salsa'} tersimpan! 📱`);
    }
    if (choice.affinityDelta) {
      Object.entries(choice.affinityDelta).forEach(([k, v]) => {
        const label = k === 'nadia' ? 'Nadia' : 'Salsa';
        if (v > 0) parts.push(`+${v} Affinity ${label} ♥`);
        else if (v < 0) parts.push(`${v} Affinity ${label} 💔`);
      });
    }
    if (choice.combatBuff?.bonusHp) parts.push(`+${choice.combatBuff.bonusHp} Max HP`);
    if (choice.combatBuff?.bonusSupport) parts.push(`+${choice.combatBuff.bonusSupport}% Support`);
    if (parts.length > 0) {
      pushToast(parts.join('  •  '));
    }

    if (choice.preferredRoute) {
      setDayRoute(choice.preferredRoute);
    }
    if (choice.combatBuff) {
      setDailyBuff((prev) => ({
        bonusHp: (prev.bonusHp || 0) + (choice.combatBuff.bonusHp || 0),
        bonusSupport: (prev.bonusSupport || 0) + (choice.combatBuff.bonusSupport || 0),
      }));
    }

    const targetNext = choice.next || DAY_START_NODE[gameState.day] || 'd1_class_1';

    setGameState((prev) => {
      const nextAffinity = { ...prev.affinity };
      const nextMet = { ...(prev.metCharacters || { nadia: false, salsa: false }) };
      const nextContacts = { ...(prev.contacts || { nadia: false, salsa: false }) };

      if (choice.unlockContact) {
        nextContacts[choice.unlockContact] = true;
        nextMet[choice.unlockContact] = true;
      }

      if (choice.affinityDelta) {
        Object.entries(choice.affinityDelta).forEach(([charKey, delta]) => {
          nextAffinity[charKey] = Math.max(
            0,
            Math.min(100, (nextAffinity[charKey] || 0) + delta)
          );
          if (charKey === 'nadia' || charKey === 'salsa') {
            nextMet[charKey] = true;
          }
        });
      }
      return {
        ...prev,
        affinity: nextAffinity,
        metCharacters: nextMet,
        contacts: nextContacts,
        nodeId: targetNext,
      };
    });
  };

  const unlockAndShowEnding = (wonFinal) => {
    const ending = evaluateEnding(gameState.affinity, wonFinal);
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
          ? `d_${stageReplayDay}`
          : isPracticeMode
          ? `p_${practiceConfig.day}`
          : `d_${gameState.day}`;
        if ((rankOrder[stats.rank] || 0) > (rankOrder[nextBestRanks[key]] || 0)) {
          nextBestRanks[key] = stats.rank;
        }
      }

      // Cek Medali All Rank S (Hari 1 - Hari 7 semua Rank S)
      const allDaysS = [1, 2, 3, 4, 5, 6, 7].every((d) => nextBestRanks[`d_${d}`] === 'S');
      if (allDaysS && !nextAch.includes('all_rank_s')) {
        nextAch.push('all_rank_s');
      }

      const nextState = {
        ...prev,
        coins: (prev.coins || 0) + totalCoinsEarned,
        inventory: !isPracticeMode && !bossRush.active && !stageReplayDay && stats.remainingInventory
          ? stats.remainingInventory
          : prev.inventory,
        bestRanks: nextBestRanks,
        achievements: nextAch,
      };
      saveGame(nextState);
      return nextState;
    });

    // Mode Boss Rush: Lanjut ke ronde berikutnya (5 ronde beruntun)
    if (bossRush.active) {
      const clearedCount = bossRush.stageIdx + 1;
      setGameState((prev) => {
        const nextBest = Math.max(prev.bossRushBest || 0, clearedCount);
        const nextAch = [...(prev.achievements || [])];
        if (clearedCount >= PRACTICE_OPPONENTS.length && !nextAch.includes('boss_rush_champ')) {
          nextAch.push('boss_rush_champ');
        }
        const updated = { ...prev, bossRushBest: nextBest, achievements: nextAch };
        saveGame(updated);
        return updated;
      });

      if (clearedCount < PRACTICE_OPPONENTS.length) {
        const nextOpp = PRACTICE_OPPONENTS[clearedCount];
        setBossRush({ active: true, stageIdx: clearedCount, hp: stats.hpLeft || 50 });
        setCombatKey((k) => k + 1);
        showTransitionCard(
          `BOSS RUSH • RONDE ${clearedCount + 1}/${PRACTICE_OPPONENTS.length}`,
          `VS ${nextOpp.name}`,
          `HP tersisa dibawa ke ronde ini!`
        );
        return;
      }
      // Semua 5 ronde Boss Rush selesai!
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

  const handleCompleteDayChat = (affinityDelta) => {
    const nextDay = Math.min(7, gameState.day + 1);
    setDayRoute(null);
    setDailyBuff({ bonusHp: 0, bonusSupport: 0 });
    setGameState((prev) => {
      const nextAffinity = { ...prev.affinity };
      if (affinityDelta) {
        Object.entries(affinityDelta).forEach(([charKey, delta]) => {
          nextAffinity[charKey] = Math.max(
            0,
            Math.min(100, (nextAffinity[charKey] || 0) + delta)
          );
        });
      }
      return {
        ...prev,
        day: nextDay,
        nodeId: DAY_START_NODE[nextDay],
        affinity: nextAffinity,
      };
    });
    setScreen('story');
    showTransitionCard(`Chapter 1 • Hari ${nextDay}`, DAY_TITLES[nextDay], 'SMA Nusantara Jaya');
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
                <p className="text-xs text-slate-400">Pilih gaya bermain untuk mengejar 5 Ending!</p>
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
          affinity={gameState.affinity}
          coins={gameState.coins || 0}
          prepDone={gameState.prepDoneDay === gameState.day}
          textSpeedMs={TEXT_SPEED_MS[appSettings.textSpeed] ?? 20}
          isModalOpen={showShopModal || showPrepModal || showSettingsModal || Boolean(titleCard)}
          onAdvance={handleAdvance}
          onSelectChoice={handleSelectChoice}
          onOpenShop={() => setShowShopModal(true)}
          onOpenPrep={() => setShowPrepModal(true)}
          onOpenSettings={() => setShowSettingsModal(true)}
          onSkip={handleSkipStory}
          onBackToMenu={() => setScreen('menu')}
        />
        {showShopModal && (
          <CanteenShopModal
            coins={gameState.coins || 0}
            inventory={gameState.inventory || {}}
            skills={gameState.skills || {}}
            canGiveGift={gameState.giftDoneDay !== gameState.day}
            giftLockReason={
              gameState.giftDoneDay === gameState.day
                ? 'Sudah beri hadiah hari ini (1x/Hari)'
                : null
            }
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
    const rushOpp = bossRush.active ? PRACTICE_OPPONENTS[bossRush.stageIdx] : null;
    const endlessOpp = endless.active
      ? PRACTICE_OPPONENTS[(endless.wave - 1) % PRACTICE_OPPONENTS.length]
      : null;
    const replayEncounter = stageReplayDay ? DAY_COMBAT_ENCOUNTERS[stageReplayDay] : null;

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
    const combatAffinity = isSideMode
      ? practiceConfig.partner === 'nadia'
        ? { nadia: 100, salsa: 0 }
        : { nadia: 0, salsa: 100 }
      : gameState.affinity;

    const effectiveDifficulty =
      endless.active && endless.wave >= 5 ? 'master' : gameState.difficulty || 'normal';

    return (
      <main className="h-dvh w-full overflow-hidden bg-slate-950">
        {renderGlobalOverlays()}
        <CombatCanvas
          key={combatKey}
          day={encounter.day}
          enemyName={encounter.enemyName}
          affinity={combatAffinity}
          preferredPartner={isSideMode ? practiceConfig.partner : dayRoute}
          supportMode={isSideMode ? 'auto' : currentEncounter.supportMode || 'auto'}
          supportNote={isSideMode ? null : currentEncounter.supportNote || null}
          dailyBuff={isSideMode ? { bonusHp: 0, bonusSupport: 0 } : dailyBuff}
          skills={gameState.skills || {}}
          initialInventory={isSideMode ? { isotonic: 2, chalk: 1, flash: 1 } : gameState.inventory}
          initialPlayerHp={endless.active ? endless.hp : bossRush.active ? bossRush.hp : null}
          stageBadge={
            endless.active
              ? `ENDLESS WAVE ${endless.wave}`
              : bossRush.active
              ? `BOSS RUSH ${bossRush.stageIdx + 1}/${PRACTICE_OPPONENTS.length}`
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
                    setGameState((prev) => ({ ...prev, nodeId: 'd7_post_duel_raka' }));
                    setScreen('story');
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
                >
                  <Trophy className="h-4 w-4" />
                  Lanjut ke Epilog Chapter 1
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setScreen('chat')}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Lanjut ke Chat Malam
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
    const contacts = gameState.contacts || { nadia: false, salsa: false };
    const dayChats = NIGHT_CHATS[gameState.day] || NIGHT_CHATS[1];

    return (
      <PhoneChatModal
        key={gameState.day}
        day={gameState.day}
        dayChats={dayChats}
        contacts={contacts}
        affinity={gameState.affinity}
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
                  Ini adalah <strong>True Ending (Canon) Chapter 1</strong> — perjalanan Brian, Nadia, dan Salsa berlanjut langsung ke <strong>Chapter 2 (Segera Hadir)</strong>!
                </>
              ) : (
                <>
                  Jalur alternatif terbuka! Capai <strong>True Ending Chapter 1</strong> (Affinity 50–79 + Menang) untuk jalur resmi menuju <strong>Chapter 2</strong>.
                </>
              )}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-950/70 p-3.5 text-left text-xs">
              <div>
                <span className="text-slate-400">Affinity Nadia</span>
                <p className="mt-0.5 text-base font-bold text-[#F43F5E]">
                  {gameState.affinity.nadia} / 100
                </p>
              </div>
              <div>
                <span className="text-slate-400">Affinity Salsa</span>
                <p className="mt-0.5 text-base font-bold text-[#F43F5E]">
                  {gameState.affinity.salsa} / 100
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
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
      {/* Warm Sunset Vignette agar tombol menyatu alami */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14090F]/75 via-[#14090F]/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-[#0D060A]/85 to-transparent" />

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

      {/* Top Bar: Chapter 1, Fullscreen & Audio (Warm Glass) */}
      <div className="relative z-20 flex w-full items-center justify-between gap-2">
        <span className="rounded-full border border-amber-200/25 bg-[#1A0E14]/70 px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold tracking-widest text-amber-200/95 uppercase backdrop-blur-md">
          Chapter 1 • Gerbang Senja
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center gap-1 rounded-full border border-amber-200/25 bg-[#1A0E14]/70 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/60 hover:bg-[#2A141E]/80"
            title={isFullscreen ? 'Keluar Fullscreen' : 'Layar Penuh (Fullscreen)'}
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5 text-amber-300" /> : <Maximize2 className="h-3.5 w-3.5 text-amber-300" />}
            <span>{isFullscreen ? 'Normal' : 'Fullscreen'}</span>
          </button>
          <button
            type="button"
            onClick={toggleMenuMute}
            className="flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-[#1A0E14]/70 px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/60 hover:bg-[#2A141E]/80"
            title={muted ? 'Nyalakan Audio' : 'Matikan Audio'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-slate-400" /> : <Volume2 className="h-3.5 w-3.5 text-amber-300" />}
            <span>{muted ? 'Mati' : 'Audio'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSettingsModal(true)}
            className="flex items-center gap-1 rounded-full border border-amber-200/25 bg-[#1A0E14]/70 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/60 hover:bg-[#2A141E]/80"
            title="Pengaturan Aplikasi"
          >
            <Settings className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden sm:inline">Setting</span>
          </button>
        </div>
      </div>

      {/* Menu Ringkas & Menyatu Tepat di Bawah Logo Kiri (Landscape HP & Desktop) */}
      <div className="relative z-10 my-auto flex w-full flex-1 items-end pb-1 sm:block sm:pb-0">
        <div className="compact-landscape-menu mx-auto flex w-full max-w-[268px] flex-col gap-1.5 sm:absolute sm:left-[21%] sm:top-[50%] sm:-translate-x-1/2 sm:gap-2">
          {hasSave ? (
            <button
              type="button"
              onClick={handleContinue}
              className="flex items-center justify-center gap-2 rounded-lg border border-amber-300/80 bg-gradient-to-r from-[#7C2D12]/90 via-[#9A3412]/90 to-[#7C2D12]/90 px-4 py-2.5 text-[13px] font-extrabold tracking-wide text-amber-50 shadow-[0_6px_22px_rgba(234,88,12,0.35)] backdrop-blur-md transition hover:scale-[1.02] hover:border-amber-200 hover:brightness-110 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-amber-200 text-amber-200" />
              <span>Lanjutkan Ch.1 (Hari {gameState.day})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartNew}
              className="flex items-center justify-center gap-2 rounded-lg border border-amber-300/80 bg-gradient-to-r from-[#991B1B]/90 via-[#C2410C]/90 to-[#991B1B]/90 px-4 py-2.5 text-[13px] font-extrabold tracking-wide text-amber-50 shadow-[0_6px_22px_rgba(234,88,12,0.35)] backdrop-blur-md transition hover:scale-[1.02] hover:border-amber-200 hover:brightness-110 active:scale-[0.98]"
            >
              <Swords className="h-4 w-4 text-amber-200" />
              <span>Mulai Chapter 1</span>
            </button>
          )}

          {hasSave && (
            <button
              type="button"
              onClick={handleStartNew}
              className="flex items-center justify-center gap-2 rounded-lg border border-amber-200/25 bg-[#1A0E14]/65 px-4 py-2 text-xs font-bold text-amber-100/95 backdrop-blur-md transition hover:border-amber-300/70 hover:bg-[#2C141E]/85 active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-orange-300" />
              <span>Mulai Ulang Chapter 1</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              unlockAudio();
              setShowPracticeModal(true);
            }}
            className="flex items-center justify-center gap-2 rounded-lg border border-amber-200/25 bg-[#1A0E14]/65 px-4 py-2 text-xs font-bold text-amber-100/95 backdrop-blur-md transition hover:border-amber-300/70 hover:bg-[#2C141E]/85 active:scale-[0.98]"
          >
            <Shield className="h-3.5 w-3.5 text-amber-300" />
            <span>Arena Tantangan &amp; Rekor S</span>
          </button>

          {/* Baris Ringkas: Karakter, Dojo, Ending */}
          <div className="mt-0.5 grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setShowProfiles(true)}
              className="flex flex-col items-center justify-center gap-1 rounded-lg border border-amber-200/20 bg-[#1A0E14]/60 py-2 text-[10px] font-bold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/65 hover:bg-[#2C141E]/85"
            >
              <Users className="h-3.5 w-3.5 text-amber-300" />
              <span>Karakter</span>
            </button>

            <button
              type="button"
              onClick={() => setShowShopModal(true)}
              className="flex flex-col items-center justify-center gap-1 rounded-lg border border-amber-200/20 bg-[#1A0E14]/60 py-2 text-[10px] font-bold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/65 hover:bg-[#2C141E]/85"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-orange-300" />
              <span>Dojo ({gameState.coins || 0})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowEndings(true)}
              className="flex flex-col items-center justify-center gap-1 rounded-lg border border-amber-200/20 bg-[#1A0E14]/60 py-2 text-[10px] font-bold text-amber-100/90 backdrop-blur-md transition hover:border-amber-300/65 hover:bg-[#2C141E]/85"
            >
              <Award className="h-3.5 w-3.5 text-amber-300" />
              <span>Galeri ({(gameState.unlockedEndings || []).length}/5)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info Minimalis */}
      <div className="compact-landscape-hide relative z-20 flex w-full items-center justify-between text-[11px] font-semibold text-amber-100/70">
        <span>v1.0.0-PROD</span>
        <span className="hidden sm:inline">[A] Strike • [S / Spasi] Parry • [D] Dodge • [1/2/3] Item</span>
      </div>

      {/* Modal Profil & Biografi Karakter */}
      {showProfiles && (() => {
        const activeChar =
          CHARACTER_PROFILES.find((c) => c.id === selectedProfileId) || CHARACTER_PROFILES[0];
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-4 backdrop-blur-sm">
            <div className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 shadow-2xl">
              {/* Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6 sm:py-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    Profil &amp; Biografi Karakter
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-400">
                    SMA Nusantara Jaya &amp; SMK Taruna Karya — Chapter 1: Gerbang Senja
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowProfiles(false)}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Tab Pemilih Karakter */}
              <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-slate-800/80 bg-slate-950/60 px-4 py-2.5 sm:px-6">
                {CHARACTER_PROFILES.map((char) => {
                  const isActive = char.id === activeChar.id;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => setSelectedProfileId(char.id)}
                      className={`shrink-0 rounded-xl border px-3 py-1.5 text-left transition ${
                        isActive
                          ? `${char.badgeColor} shadow-md`
                          : 'border-slate-700/70 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold leading-tight">{char.name}</div>
                      <div className="text-[10px] opacity-80">{char.classGrade} • {char.school}</div>
                    </button>
                  );
                })}
              </div>

              {/* Konten Detail Biografi */}
              <div className="overflow-y-auto p-4 sm:p-6">
                <div className="grid gap-5 sm:grid-cols-[200px_1fr] md:grid-cols-[230px_1fr] items-start">
                  {/* Kolom Kiri: Portrait & Kutipan */}
                  <div className={`flex flex-col items-center rounded-xl border ${activeChar.accentBorder} bg-slate-950/70 p-4 text-center`}>
                    <CharacterPortrait
                      characterId={activeChar.id}
                      expression={activeChar.defaultExpression || 'happy'}
                      className="w-32 sm:w-40"
                    />
                    <h3 className="mt-3 text-base sm:text-lg font-extrabold text-white">
                      {activeChar.name}
                    </h3>
                    <span className="text-[11px] text-slate-400">
                      Panggilan: <strong className="text-slate-200">{activeChar.nickname}</strong>
                    </span>
                    <span
                      className={`mt-2 rounded-full border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold ${activeChar.badgeColor}`}
                    >
                      {activeChar.role}
                    </span>
                  </div>

                  {/* Kolom Kanan: Biodata & Biografi Lengkap */}
                  <div className="space-y-4">
                    {/* Grid Biodata */}
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">Sekolah</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">{activeChar.school}</div>
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">Kelas</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">{activeChar.classGrade}</div>
                      </div>
                      <div className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">Usia / Tinggi</div>
                        <div className="mt-0.5 text-xs font-semibold text-white">
                          {activeChar.age} • {activeChar.height}
                        </div>
                      </div>
                      <div className="col-span-2 sm:col-span-3 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">Gaya Bertarung / Peran Arena</div>
                        <div className="mt-0.5 text-xs font-semibold text-amber-300">{activeChar.fightingStyle}</div>
                      </div>
                      <div className="col-span-2 sm:col-span-3 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">Hobi &amp; Kebiasaan</div>
                        <div className="mt-0.5 text-xs text-slate-200">{activeChar.hobby}</div>
                      </div>
                    </div>

                    {/* Kutipan Khas */}
                    <blockquote className="rounded-xl border-l-4 border-amber-400/80 bg-slate-950/80 px-3.5 py-2.5 text-xs italic leading-relaxed text-amber-100/95">
                      {activeChar.quote}
                    </blockquote>

                    {/* Biografi */}
                    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                      <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Biografi Singkat
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
                        {activeChar.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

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

      {/* Modal Kantin & Dojo Silat */}
      {showShopModal && (
        <CanteenShopModal
          coins={gameState.coins || 0}
          inventory={gameState.inventory || {}}
          skills={gameState.skills || {}}
          canGiveGift={false}
          giftLockReason="Hanya bisa diberikan di Story (1x/Hari)"
          onBuyItem={handleBuyItem}
          onBuySkill={handleBuySkill}
          onClose={() => setShowShopModal(false)}
        />
      )}

      {/* Modal Arena Tantangan, Endless Survival, & Papan Rekor All Rank S */}
      {showPracticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 p-5 sm:p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-bold text-white">Arena Tantangan &amp; Papan Rekor</h2>
                <p className="text-xs text-slate-400">
                  Latihan, Boss Rush, Endless Survival, &amp; Misi All Rank S Hari 1–7
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPracticeModal(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Pilihan 4 Tingkat Kesulitan */}
            {(() => {
              const activeDiff = DIFFICULTY_LEVELS[gameState.difficulty] || DIFFICULTY_LEVELS.normal;
              return (
                <div className="mb-3 rounded-xl border border-slate-800 bg-slate-950/80 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white">Tingkat Kesulitan Duel</p>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${activeDiff.badgeClass}`}>
                      {activeDiff.shortTag}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                    {Object.values(DIFFICULTY_LEVELS).map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => handleChangeDifficulty(lvl.id)}
                        className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                          gameState.difficulty === lvl.id
                            ? lvl.badgeClass
                            : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-400">{activeDiff.desc}</p>
                </div>
              );
            })()}

            {/* Tab Switcher */}
            <div className="mb-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPracticeTab('modes')}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
                  practiceTab === 'modes'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                    : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-white'
                }`}
              >
                <Swords className="h-4 w-4" />
                Mode Tantangan &amp; Survival
              </button>
              <button
                type="button"
                onClick={() => setPracticeTab('records')}
                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
                  practiceTab === 'records'
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-white'
                }`}
              >
                <Trophy className="h-4 w-4" />
                Rekor Hari 1–7 ({[1, 2, 3, 4, 5, 6, 7].filter((d) => gameState.bestRanks?.[`d_${d}`] === 'S').length}/7 S)
              </button>
            </div>

            {/* Pilih Partner Support */}
            <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <span className="text-xs font-semibold text-slate-300">Partner Support:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPracticeConfig((p) => ({ ...p, partner: 'nadia' }))}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    practiceConfig.partner === 'nadia'
                      ? 'border-indigo-400 bg-indigo-500/25 text-indigo-100'
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Nadia (Slow-Mo)
                </button>
                <button
                  type="button"
                  onClick={() => setPracticeConfig((p) => ({ ...p, partner: 'salsa' }))}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    practiceConfig.partner === 'salsa'
                      ? 'border-orange-400 bg-orange-500/25 text-orange-100'
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Salsa (Twin Jurus)
                </button>
              </div>
            </div>

            {practiceTab === 'modes' ? (
              <>
                {/* Grid Pilihan 5 Tipe Lawan */}
                <div className="grid gap-3 sm:grid-cols-2">
                  {PRACTICE_OPPONENTS.map((opp) => (
                    <button
                      key={opp.id}
                      type="button"
                      onClick={() => {
                        setBossRush({ active: false, stageIdx: 0, hp: null });
                        setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
                        setStageReplayDay(null);
                        setPracticeConfig((prev) => ({
                          ...prev,
                          day: opp.day,
                          enemyName: opp.name,
                        }));
                        setShowPracticeModal(false);
                        setIsPracticeMode(true);
                        setCombatKey((k) => k + 1);
                        setScreen('combat');
                        showTransitionCard('MODE LATIHAN', `VS ${opp.name}`, opp.tag);
                      }}
                      className="group flex flex-col items-start rounded-xl border border-slate-700/80 bg-slate-950/75 p-4 text-left transition hover:border-amber-400/70 hover:bg-slate-900"
                    >
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${opp.badge}`}>
                        {opp.tag}
                      </span>
                      <h3 className="mt-2 text-sm font-extrabold text-white group-hover:text-amber-300">
                        {opp.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{opp.desc}</p>
                    </button>
                  ))}
                </div>

                {/* Mode Boss Rush & Endless Survival */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPracticeModal(false);
                      setIsPracticeMode(false);
                      setStageReplayDay(null);
                      setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
                      setBossRush({ active: true, stageIdx: 0, hp: null });
                      setCombatKey((k) => k + 1);
                      setScreen('combat');
                      showTransitionCard(
                        `BOSS RUSH • RONDE 1/${PRACTICE_OPPONENTS.length}`,
                        `VS ${PRACTICE_OPPONENTS[0].name}`,
                        '5 Lawan Beruntun (termasuk Mini Boss) dengan 1 Bar HP!'
                      );
                    }}
                    className="flex items-center justify-between gap-2 rounded-xl border-2 border-rose-500/70 bg-gradient-to-r from-rose-950/90 via-purple-950/90 to-slate-950 p-3.5 text-left transition hover:border-rose-400 hover:brightness-110"
                  >
                    <div>
                      <p className="text-[10px] font-black tracking-wider text-rose-300 uppercase">
                        Rekor: {gameState.bossRushBest || 0}/{PRACTICE_OPPONENTS.length} Ronde
                      </p>
                      <h3 className="mt-0.5 text-sm font-black text-white">BOSS RUSH (5 Ronde)</h3>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        Brawler → Striker → Mini Boss → Algojo → Raka!
                      </p>
                    </div>
                    <Flame className="h-6 w-6 shrink-0 text-orange-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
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
                    className="flex items-center justify-between gap-2 rounded-xl border-2 border-amber-400/70 bg-gradient-to-r from-amber-950/90 via-orange-950/85 to-slate-950 p-3.5 text-left transition hover:border-amber-300 hover:brightness-110"
                  >
                    <div>
                      <p className="text-[10px] font-black tracking-wider text-amber-300 uppercase">
                        High Score: {gameState.endlessBest || 0} Wave
                      </p>
                      <h3 className="mt-0.5 text-sm font-black text-white">ENDLESS SURVIVAL</h3>
                      <p className="mt-0.5 text-[11px] text-slate-300">
                        Gelombang tanpa batas (+18 HP tiap Wave)!
                      </p>
                    </div>
                    <Trophy className="h-6 w-6 shrink-0 text-amber-300" />
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => {
                  const enc = DAY_COMBAT_ENCOUNTERS[dayNum];
                  const rank = gameState.bestRanks?.[`d_${dayNum}`] || null;
                  return (
                    <div
                      key={dayNum}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold tracking-wider text-orange-400 uppercase">
                          Hari {dayNum} • {DAY_TITLES[dayNum]}
                        </p>
                        <p className="truncate text-xs font-bold text-white">{enc.enemyName}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-black ${
                            rank === 'S'
                              ? 'border-amber-300 bg-amber-500/25 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.45)]'
                              : rank
                              ? 'border-slate-600 bg-slate-800 text-slate-200'
                              : 'border-slate-800 bg-slate-900 text-slate-600'
                          }`}
                        >
                          {rank || '—'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setShowPracticeModal(false);
                            setIsPracticeMode(false);
                            setBossRush({ active: false, stageIdx: 0, hp: null });
                            setEndless({ active: false, wave: 1, hp: null, cleared: 0, coinsEarned: 0 });
                            setStageReplayDay(dayNum);
                            setCombatKey((k) => k + 1);
                            setScreen('combat');
                            showTransitionCard(
                              `REKOR HARI ${dayNum}`,
                              `VS ${enc.enemyName}`,
                              'Incar Rank S untuk Medali Master Gerbang Senja!'
                            );
                          }}
                          className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400"
                        >
                          Tantang
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {renderGlobalOverlays()}
    </main>
  );
}
