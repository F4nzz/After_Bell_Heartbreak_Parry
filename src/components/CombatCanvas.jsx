import React, { useEffect, useRef, useState } from 'react';
import { Flame, FlaskConical, HelpCircle, Heart, Home, Pause, Play, RotateCcw, Settings, Shield, Sparkles, Swords, Volume2, VolumeX, Wind, Zap } from 'lucide-react';
import { DIFFICULTY_LEVELS } from '../utils/settingsManager';
import {
  getMuted,
  playCounterCrit,
  playDangerGlint,
  playDodgeWhoosh,
  playFeintGlitch,
  playHurt,
  playParryClang,
  playStrikeHit,
  playSupportChime,
  setMuted,
  startBgm,
} from '../utils/soundSynth';

const BASE_MAX_HP = 100;
const BASE_ATTACK_DMG = 12;
const COUNTER_DMG = Math.round(BASE_ATTACK_DMG * 2.5); // 30 DMG (45 DMG saat Focus Kapur Silat)
const FINISHER_DMG = 65; // Jurus Pamungkas saat Kuda-Kuda (Posture) musuh pecah!
const GUARD_DMG = Math.round(BASE_ATTACK_DMG * 0.25); // 3 DMG (75% reduction)
const BLOCK_CHIP_RATIO = 0.25; // Block biasa tetap menerima 25% chip damage
const PARRY_WINDOW_SEC = 0.16;
const DODGE_INVULN_SEC = 0.24;
const WHIFF_COOLDOWN_SEC = 0.52;
const HIT_STOP_SEC = 0.083;
const STUN_SHORT_SEC = 0.95; // Celah singkat 1-2 pukulan setelah Perfect Parry/Dodge biasa
const POSTURE_BREAK_STUN_SEC = 2.5; // Celah besar untuk Jurus Pamungkas saat Posture pecah
const POSTURE_REGEN_DELAY_SEC = 2.35; // Jeda sebelum Posture musuh mulai pulih lagi
const CINEMATIC_KO_HP_RATIO = 0.22; // Perfect Parry/Dodge saat HP musuh <= 22% memicu Cinematic KO

/**
 * Zona timing bar:
 * - Outer (Hijau = Block / Merah = Dodge)
 * - Inner Gold (Emas = Perfect Parry / Perfect Dodge)
 */
import { BRIAN_ACTIVE_SKILLS } from '../utils/saveManager';

function getTimingZones(isHeavy, nadiaBuffActive, difficulty = 'normal', bonusParryWindow = 0) {
  let z;
  if (nadiaBuffActive) {
    if (difficulty === 'story') z = { outerStart: 0.50, outerEnd: 0.99, goldStart: 0.68, goldEnd: 0.96 };
    else if (difficulty === 'hard') z = { outerStart: 0.58, outerEnd: 0.97, goldStart: 0.75, goldEnd: 0.92 };
    else if (difficulty === 'master') z = { outerStart: 0.60, outerEnd: 0.96, goldStart: 0.77, goldEnd: 0.90 };
    else z = { outerStart: 0.56, outerEnd: 0.98, goldStart: 0.74, goldEnd: 0.93 };
  } else if (difficulty === 'story') {
    z = { outerStart: 0.54, outerEnd: 0.98, goldStart: 0.72, goldEnd: 0.94 };
  } else if (difficulty === 'hard') {
    z = { outerStart: 0.64, outerEnd: 0.96, goldStart: 0.79, goldEnd: 0.895 };
  } else if (difficulty === 'master') {
    z = { outerStart: 0.66, outerEnd: 0.95, goldStart: 0.805, goldEnd: 0.885 };
  } else {
    z = { outerStart: 0.62, outerEnd: 0.96, goldStart: 0.78, goldEnd: 0.90 };
  }
  if (bonusParryWindow > 0) {
    const expand = Math.min(0.06, bonusParryWindow * 0.18);
    return {
      outerStart: Math.max(0.46, z.outerStart - expand),
      outerEnd: Math.min(0.99, z.outerEnd + expand * 0.4),
      goldStart: Math.max(0.62, z.goldStart - expand),
      goldEnd: Math.min(0.97, z.goldEnd + expand),
    };
  }
  return z;
}

/**
 * Konfigurasi musuh Hari 1 - Hari 7 (HP lebih tebal + Posture + Multi-Wave untuk Duo).
 */
export function getEncounterConfig(day = 1) {
  switch (day) {
    case 1:
      return { style: 'brawler', maxHp: 140, maxPosture: 100, damage: 17, telegraphSec: 0.96, accent: '#F43F5E', scale: 1.0 };
    case 2:
      return {
        style: 'brawler',
        maxHp: 115,
        maxPosture: 100,
        damage: 18,
        telegraphSec: 0.92,
        accent: '#F43F5E',
        scale: 1.0,
        waves: [
          { name: 'Brawler Taruna Hitam #1', maxHp: 115, maxPosture: 100, scale: 1.0 },
          { name: 'Brawler Taruna Hitam #2', maxHp: 130, maxPosture: 105, scale: 1.05 },
        ],
      };
    case 3:
      return { style: 'striker', maxHp: 195, maxPosture: 110, damage: 20, telegraphSec: 0.72, accent: '#FBBF24', scale: 0.97 };
    case 4:
      return {
        style: 'miniboss',
        maxHp: 280,
        maxPosture: 135,
        damage: 22,
        heavyDamage: 28,
        telegraphSec: 0.68,
        accent: '#F59E0B',
        scale: 1.02,
      };
    case 5:
      return { style: 'bruiser', maxHp: 275, maxPosture: 130, damage: 28, telegraphSec: 1.12, accent: '#EF4444', scale: 1.14 };
    case 6:
      return {
        style: 'bruiser',
        maxHp: 195,
        maxPosture: 125,
        damage: 29,
        telegraphSec: 1.08,
        accent: '#EF4444',
        scale: 1.13,
        waves: [
          { name: 'Algojo Taruna Hitam #1', maxHp: 195, maxPosture: 125, scale: 1.13 },
          { name: 'Algojo Taruna Hitam #2', maxHp: 215, maxPosture: 135, scale: 1.18 },
        ],
      };
    case 7:
    default:
      return { style: 'boss', maxHp: 460, maxPosture: 150, damage: 24, heavyDamage: 34, telegraphSec: 0.76, accent: '#A855F7', scale: 1.08 };
  }
}

export function getDailyChallenge(day = 1) {
  switch (day) {
    case 1:
      return {
        id: 'ch_d1',
        label: 'Lakukan 2x Perfect Parry',
        bonusCoins: 25,
        check: (sim) => sim.perfectParries >= 2,
      };
    case 2:
      return {
        id: 'ch_d2',
        label: 'Tumbangkan 2 Wave dengan HP ≥ 60%',
        bonusCoins: 25,
        check: (sim) => sim.playerHp / sim.maxPlayerHp >= 0.6,
      };
    case 3:
      return {
        id: 'ch_d3',
        label: 'Pecahkan Kuda-Kuda (Posture Break) 1x',
        bonusCoins: 25,
        check: (sim) => sim.postureBreaks >= 1,
      };
    case 4:
      return {
        id: 'ch_d4',
        label: 'Capai 4x Combo beruntun',
        bonusCoins: 25,
        check: (sim) => sim.maxCombo >= 4,
      };
    case 5:
      return {
        id: 'ch_d5',
        label: 'Lakukan 2x Perfect Dodge',
        bonusCoins: 25,
        check: (sim) => sim.perfectDodges >= 2,
      };
    case 6:
      return {
        id: 'ch_d6',
        label: 'Menang tanpa memakai Item taktis',
        bonusCoins: 30,
        check: (sim) => sim.itemsUsed === 0,
      };
    case 7:
    default:
      return {
        id: 'ch_d7',
        label: 'Posture Break 2x atau Cinematic KO',
        bonusCoins: 40,
        check: (sim) => sim.postureBreaks >= 2 || sim.cinematicKo,
      };
  }
}

/**
 * Arena pertarungan 2D HTML5 Canvas (60 FPS) dengan AI State Machine,
 * Hit-Stop, Shockwave Ring, Afterimage Trail, dan Skill Support Nadia/Salsa.
 */
export default function CombatCanvas({
  chapter = 1,
  day = 1,
  enemyName = 'Brawler Taruna Hitam',
  affinity = { nadia: 15, salsa: 15 },
  preferredPartner = null,
  supportMode = 'none', // 'none' | 'nadia' | 'salsa' | 'raka' | 'both' | 'raka_salsa' | 'triple'
  supportNote = null,
  hasCounterParry = false,
  isTrioSubBoss = false,
  hasFinalClash = false,
  dailyBuff = { bonusHp: 0, bonusParryWindow: 0, bonusCounterDmg: 0, bonusSupport: 0 },
  skills = { parryHeal: false, heavyCounter: false, ironWill: false },
  activeSkillId = 'kuda_kuda_baja',
  unlockedActiveSkills = ['kuda_kuda_baja'],
  coupleKeychain = false,
  initialInventory = { isotonic: 2, chalk: 1, flash: 1 },
  initialPlayerHp = null,
  stageBadge = null,
  difficulty = 'normal',
  reduceShake = false,
  showTutorial = false,
  externalPaused = false,
  onOpenSettings,
  onVictory,
  onDefeat,
  onRetry,
  onExitToMenu,
}) {
  const diffCfg = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.normal;
  const baseCfg = getEncounterConfig(day);
  const cfg = {
    ...baseCfg,
    damage: Math.max(6, Math.round(baseCfg.damage * diffCfg.damageMult)),
    heavyDamage: baseCfg.heavyDamage ? Math.max(10, Math.round(baseCfg.heavyDamage * diffCfg.damageMult)) : undefined,
    telegraphSec: Math.max(0.52, +(baseCfg.telegraphSec * diffCfg.telegraphMult).toFixed(2)),
  };
  const challenge = getDailyChallenge(day);
  const initialWaves = isTrioSubBoss
    ? [
        { name: 'Kael — Trio Elit Gerhana (1/3)', maxHp: 175, maxPosture: 115, scale: 1.0 },
        { name: 'Bima — Trio Elit Gerhana (2/3)', maxHp: 195, maxPosture: 125, scale: 1.08 },
        { name: 'Zaki — Trio Elit Gerhana (3/3)', maxHp: 215, maxPosture: 135, scale: 1.14 },
      ]
    : cfg.waves || [
        { name: enemyName, maxHp: cfg.maxHp, maxPosture: cfg.maxPosture || 100, scale: cfg.scale },
      ];
  const firstWave = initialWaves[0];
  const maxPlayerHp = BASE_MAX_HP + (dailyBuff?.bonusHp || 0) + (skills?.ironWill ? 20 : 0);
  const startHp = initialPlayerHp !== null ? Math.min(maxPlayerHp, Math.max(1, initialPlayerHp)) : maxPlayerHp;
  const startSupport = Math.min(100, 15 + (dailyBuff?.bonusSupport || 0));
  const canvasRef = useRef(null);
  const bgImgRef = useRef(null);
  const spritesRef = useRef({});

  // Latar belakang arena dinamis sesuai Chapter & Hari agar konsisten dengan cerita
  useEffect(() => {
    const ch2Bgs = {
      1: '/assets/bg-station-alley.jpg',
      2: '/assets/bg-sunset-gate.jpg',
      3: '/assets/bg-gor-plaza.jpg',
      4: '/assets/bg-sunset-gate.jpg',
      5: '/assets/bg-gor-parking.jpg',
      6: '/assets/bg-pasar-malam.jpg',
      7: '/assets/bg-gor-corridor.jpg',
    };
    const ch3Bgs = {
      1: '/assets/bg-sunset-gate.jpg',
      2: '/assets/bg-border-bridge.jpg',
      3: '/assets/bg-hallway.jpg',
      4: '/assets/bg-taruna-yard.jpg',
      5: '/assets/bg-flyover-dusk.jpg',
      6: '/assets/bg-rooftop-night.jpg',
      7: '/assets/bg-final-clash-field.jpg',
    };
    const bgSrc =
      chapter === 3
        ? ch3Bgs[day] || '/assets/bg-final-clash-field.jpg'
        : chapter === 2
        ? ch2Bgs[day] || '/assets/bg-gor-corridor.jpg'
        : day === 1
        ? '/assets/bg-sunset-gate-rain.jpg'
        : '/assets/bg-sunset-gate.jpg';

    const img = new Image();
    img.src = bgSrc;
    img.onload = () => {
      bgImgRef.current = img;
    };
  }, [chapter, day]);

  // Preload 2D Anime Combat Sprites (Brian, Partner Tag-Team, & Lawan jika aset sudah tersedia)
  useEffect(() => {
    // Tambahkan enemyKey di sini begitu sprite combat musuh (idle/windup/strike/hurt) sudah tersedia di public/assets/combat/
    const AVAILABLE_ENEMY_COMBAT_SPRITES = new Set();
    const enemyKey = cfg.style === 'boss' ? 'raka' : cfg.style;
    const manifest = {
      'brian-idle': '/assets/combat/brian-idle.png',
      'brian-parry': '/assets/combat/brian-parry.png',
      'brian-dodge': '/assets/combat/brian-dodge.png',
      'brian-strike': '/assets/combat/brian-strike.png',
      'brian-jurus': '/assets/combat/brian-jurus.png',
      'brian-finisher': '/assets/combat/brian-finisher.png',
      'brian-hurt': '/assets/combat/brian-hurt.png',
      'nadia-shutter': '/assets/combat/nadia-shutter.png',
      'salsa-kick': '/assets/combat/salsa-kick.png',
      'raka-ironfist': '/assets/combat/raka-ironfist.png',
    };
    if (AVAILABLE_ENEMY_COMBAT_SPRITES.has(enemyKey)) {
      manifest['enemy-idle'] = `/assets/combat/${enemyKey}-idle.png`;
      manifest['enemy-windup'] = `/assets/combat/${enemyKey}-windup.png`;
      manifest['enemy-strike'] = `/assets/combat/${enemyKey}-strike.png`;
      manifest['enemy-hurt'] = `/assets/combat/${enemyKey}-hurt.png`;
      if (enemyKey === 'raka') {
        manifest['enemy-enrage'] = '/assets/combat/raka-enrage.png';
      }
    } else {
      delete spritesRef.current['enemy-idle'];
      delete spritesRef.current['enemy-windup'];
      delete spritesRef.current['enemy-strike'];
      delete spritesRef.current['enemy-hurt'];
      delete spritesRef.current['enemy-enrage'];
    }

    Object.entries(manifest).forEach(([key, src]) => {
      const im = new Image();
      im.src = src;
      im.onload = () => {
        spritesRef.current[key] = im;
      };
    });
  }, [cfg.style]);

  const hasSupport = supportMode !== 'none';
  const supportPartner =
    supportMode === 'triple'
      ? 'triple'
      : supportMode === 'raka_salsa'
      ? 'raka_salsa'
      : supportMode === 'both'
      ? 'both'
      : supportMode === 'raka'
      ? 'raka'
      : supportMode === 'nadia'
      ? 'nadia'
      : supportMode === 'salsa'
      ? 'salsa'
      : preferredPartner || 'salsa';
  const partnerName =
    supportPartner === 'triple'
      ? 'TRIPLE TAG-TEAM'
      : supportPartner === 'raka_salsa'
      ? 'Raka & Salsa'
      : supportPartner === 'both'
      ? 'Nadia & Salsa'
      : supportPartner === 'raka'
      ? 'Raka'
      : supportPartner === 'nadia'
      ? 'Nadia'
      : 'Salsa';

  const [selectedSkillId, setSelectedSkillId] = useState(
    unlockedActiveSkills.includes(activeSkillId) ? activeSkillId : unlockedActiveSkills[0] || 'kuda_kuda_baja'
  );
  const selectedSkillIdRef = useRef(selectedSkillId);
  useEffect(() => {
    selectedSkillIdRef.current = selectedSkillId;
  }, [selectedSkillId]);
  const activeSkillCfg = BRIAN_ACTIVE_SKILLS[selectedSkillId] || BRIAN_ACTIVE_SKILLS.kuda_kuda_baja;

  const [isPaused, setIsPaused] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(showTutorial);
  const [finalClashActive, setFinalClashActive] = useState(false);
  const finalClashDoneRef = useRef(false);
  const [muted, setLocalMuted] = useState(() => getMuted());
  const pausedRef = useRef(showTutorial || externalPaused);
  const finishTimerRef = useRef(null);
  const onVictoryRef = useRef(onVictory);
  const onDefeatRef = useRef(onDefeat);

  useEffect(() => {
    onVictoryRef.current = onVictory;
    onDefeatRef.current = onDefeat;
  }, [onVictory, onDefeat]);

  useEffect(() => {
    startBgm('combat', 1); // Pastikan tempo BGM selalu normal (1.0x) saat duel baru / retry dimulai
    return () => {
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    };
  }, []);

  useEffect(() => {
    pausedRef.current = isPaused || isGuideOpen || externalPaused || finalClashActive;
  }, [isPaused, isGuideOpen, externalPaused, finalClashActive]);

  useEffect(() => {
    if (simRef.current) simRef.current.reduceShake = reduceShake;
  }, [reduceShake]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setLocalMuted(next);
  };

  const [items, setItems] = useState({
    isotonic: initialInventory?.isotonic ?? 2,
    chalk: initialInventory?.chalk ?? 1,
    flash: initialInventory?.flash ?? 1,
  });
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  const [hud, setHud] = useState({
    playerHp: startHp,
    enemyHp: firstWave.maxHp,
    enemyMaxHp: firstWave.maxHp,
    enemyDisplayName: firstWave.name,
    enemyPosture: 0,
    enemyMaxPosture: firstWave.maxPosture,
    postureBroken: false,
    waveIndex: 0,
    totalWaves: initialWaves.length,
    challengeDone: false,
    supportCharge: startSupport,
    combo: 0,
    bossPhase: 1,
    enraged: false,
    focusActive: false,
    activeSkillCd: 0,
    kudaBajaActive: false,
    feedback:
      dailyBuff?.label
        ? `Buff Harian: ${dailyBuff.label}! Tekan [Q] untuk Skill Aktif Brian!`
        : !hasSupport
        ? `${supportNote || 'Duel Solo'}! Tekan [Q] untuk Skill Aktif Brian & incar ZONA EMAS!`
        : `⚡ TAG-TEAM! ${partnerName} siap membantu saat Gauge 100%!`,
    feedbackTone: 'neutral',
  });

  const simRef = useRef({
    chapter,
    day,
    hasCounterParry,
    hasFinalClash,
    comboParryStreak: 0,
    overdriveTimer: 0,
    difficulty: diffCfg.id,
    cfg: { ...cfg, scale: firstWave.scale },
    skills,
    dailyBuff,
    coupleKeychain,
    activeSkillCd: 0,
    kudaBajaTimer: 0,
    waves: initialWaves,
    waveIndex: 0,
    playerHp: startHp,
    maxPlayerHp,
    enemyHp: firstWave.maxHp,
    maxEnemyHp: firstWave.maxHp,
    enemyPosture: 0,
    maxPosture: firstWave.maxPosture,
    postureRegenDelay: 0,
    postureBroken: false,
    supportCharge: startSupport,
    combo: 0,
    maxCombo: 0,
    perfectParries: 0,
    perfectDodges: 0,
    postureBreaks: 0,
    itemsUsed: 0,
    cinematicKo: false,
    damageTaken: 0,
    counterHitsTaken: 0,
    guardHitsInRow: 0,
    focusBuffTimer: 0,
    finished: false,
    bossPhase: 1,
    enraged: false,
    banter: null, // { side: 'player'|'enemy', text, timer }

    // Animasi & Status Pemain
    playerState: 'idle',
    playerTimer: 0,
    actionLock: 0,
    parryWindowTimer: 0,
    dodgeInvulnTimer: 0,

    // Animasi & Status Musuh
    enemyState: 'idle',
    enemyTimer: 0,
    stunTimer: 0,
    attackCooldown: 1.0,
    activeAttack: null, // { type: 'normal'|'heavy', isFeint, feintPaused, feintTimer, progress, telegraphSec, comboQueue: [] }
    sabitTimer: 12.0, // Jurus Tendangan Sabit Raka Fase 3 tiap 12 detik

    // Support Skill Nadia, Salsa, & Raka
    nadiaBuffTimer: 0,
    nadiaAnimTimer: 0,
    salsaAnimTimer: 0,
    rakaAnimTimer: 0,

    // Juice & Polish
    hitStopTimer: 0,
    superFlash: null, // { title, subtitle, color, timer, maxTimer }
    shakeTimer: 0,
    shakeIntensity: 0,
    flashColor: null,
    flashAlpha: 0,
    particles: [],
    shockwaves: [], // { x, y, r, maxR, alpha, color }
    afterimages: [], // { x, y, dir, state, alpha, color }
    floatingTexts: [], // { x, y, text, color, scale, life, maxLife }
  });

  const spawnFloatingText = (x, y, text, color = '#FFFFFF', scale = 1) => {
    simRef.current.floatingTexts.push({
      x,
      y,
      text,
      color,
      scale,
      life: 0.9,
      maxLife: 0.9,
    });
  };

  const triggerSuperFlash = (title, subtitle, color = '#FACC15') => {
    const sim = simRef.current;
    sim.hitStopTimer = Math.max(sim.hitStopTimer, 0.48); // Micro-freeze 0.48s agar jurus terbaca jelas tanpa kena pukul
    sim.superFlash = {
      title,
      subtitle,
      color,
      timer: 0.85,
      maxTimer: 0.85,
    };
  };

  const triggerBanter = (side, text) => {
    simRef.current.banter = { side, text, timer: 1.5 };
  };

  const finishVictory = (sim) => {
    if (sim.finished) return;
    sim.finished = true;
    const hpRatio = sim.playerHp / sim.maxPlayerHp;
    const rank =
      sim.damageTaken === 0 || (hpRatio >= 0.8 && sim.perfectParries >= 3)
        ? 'S'
        : hpRatio >= 0.55
        ? 'A'
        : hpRatio >= 0.3
        ? 'B'
        : 'C';
    const challengeCompleted = challenge.check(sim);
    const stats = {
      rank,
      hpLeft: Math.round(sim.playerHp),
      maxHp: sim.maxPlayerHp,
      perfectParries: sim.perfectParries,
      perfectDodges: sim.perfectDodges,
      postureBreaks: sim.postureBreaks,
      cinematicKo: sim.cinematicKo,
      maxCombo: sim.maxCombo,
      damageTaken: Math.round(sim.damageTaken),
      challengeLabel: challenge.label,
      challengeCompleted,
      challengeBonusCoins: challengeCompleted ? challenge.bonusCoins : 0,
      remainingInventory: { ...itemsRef.current },
    };
    const exitDelay = sim.cinematicKo ? 1300 : 800;
    finishTimerRef.current = setTimeout(() => onVictoryRef.current?.(stats), exitDelay);
  };

  const handleEnemyDefeated = (sim) => {
    if (sim.waveIndex + 1 < sim.waves.length) {
      sim.waveIndex += 1;
      const nextWave = sim.waves[sim.waveIndex];
      sim.cfg = { ...sim.cfg, scale: nextWave.scale };
      sim.enemyHp = nextWave.maxHp;
      sim.maxEnemyHp = nextWave.maxHp;
      sim.enemyPosture = 0;
      sim.maxPosture = nextWave.maxPosture;
      sim.postureBroken = false;
      sim.postureRegenDelay = 0;
      sim.activeAttack = null;
      sim.stunTimer = 0;
      sim.hitStopTimer = 0;
      sim.enemyState = 'idle';
      sim.attackCooldown = 1.25;
      sim.flashColor = '#F97316';
      sim.flashAlpha = 0.28;
      sim.shakeTimer = 0.2;
      sim.shakeIntensity = 6;
      playSupportChime();
      spawnParticles(560, 210, '#FB923C', 24);
      spawnShockwave(560, 210, '#FACC15');
      spawnFloatingText(400, 120, `WAVE ${sim.waveIndex + 1}/${sim.waves.length} MASUK!`, '#FDE047', 1.35);
      triggerBanter('enemy', 'Jangan senang dulu! Giliranku!');
      pushFeedback(`WAVE ${sim.waveIndex + 1}/${sim.waves.length}: ${nextWave.name} menerjang masuk!`, 'orange');
      syncHud();
      return;
    }
    finishVictory(sim);
  };

  const addEnemyPosture = (sim, amount) => {
    if (sim.finished || sim.postureBroken) return false;
    sim.postureRegenDelay = POSTURE_REGEN_DELAY_SEC;
    sim.enemyPosture = Math.min(sim.maxPosture, sim.enemyPosture + amount);
    if (sim.enemyPosture >= sim.maxPosture) {
      sim.postureBroken = true;
      sim.postureBreaks += 1;
      sim.activeAttack = null;
      sim.enemyState = 'stunned';
      sim.stunTimer = POSTURE_BREAK_STUN_SEC;
      sim.hitStopTimer = HIT_STOP_SEC * 1.4;
      sim.shakeTimer = 0.22;
      sim.shakeIntensity = 8;
      sim.flashColor = '#FACC15';
      sim.flashAlpha = 0.34;
      playParryClang();
      spawnParticles(560, 200, '#FACC15', 30);
      spawnShockwave(560, 200, '#FDE047');
      spawnFloatingText(480, 110, 'KUDA-KUDA PECAH!', '#FDE047', 1.4);
      pushFeedback('KUDA-KUDA PECAH! Tekan STRIKE (A) untuk JURUS PAMUNGKAS!', 'amber');
      return true;
    }
    return false;
  };

  const triggerCinematicKo = (sim, triggerLabel) => {
    sim.activeAttack = null;
    sim.enemyHp = 0;
    sim.enemyPosture = sim.maxPosture;
    sim.postureBroken = false;
    sim.cinematicKo = true;
    sim.playerState = 'finisher';
    sim.playerTimer = 0.72;
    sim.enemyState = 'hurt';
    sim.enemyTimer = 0.6;
    sim.hitStopTimer = 0.16;
    sim.shakeTimer = 0.3;
    sim.shakeIntensity = 10;
    sim.flashColor = '#FEF08A';
    sim.flashAlpha = 0.45;
    playCounterCrit();
    spawnAfterimages(380, 288, 1, 'finisher', '#FACC15', 'brian-finisher');
    spawnParticles(560, 195, '#FACC15', 36);
    spawnShockwave(560, 195, '#FEF08A');
    spawnFloatingText(400, 112, 'CINEMATIC KO!', '#FEF08A', 1.5);
    triggerSuperFlash(
      '★ PAMUNGKAS GERBANG SENJA! ★',
      `${triggerLabel} • CINEMATIC KO!`,
      '#FACC15'
    );
    pushFeedback('CINEMATIC KO! Jurus Pamungkas menutup duel dengan sempurna!', 'amber');
    syncHud();
    finishVictory(sim);
  };

  const pushFeedback = (text, tone = 'neutral') => {
    setHud((prev) => ({
      ...prev,
      feedback: text,
      feedbackTone: tone,
    }));
  };

  const spawnParticles = (x, y, color, count = 14) => {
    const sim = simRef.current;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 110 + Math.random() * 230;
      sim.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 45,
        life: 0.4 + Math.random() * 0.3,
        maxLife: 0.7,
        size: 3 + Math.random() * 4,
        color,
      });
    }
  };

  const spawnShockwave = (x, y, color = '#FDE047') => {
    simRef.current.shockwaves.push({
      x,
      y,
      r: 12,
      maxR: 92,
      alpha: 0.95,
      color,
    });
  };

  const spawnAfterimages = (x, y, dir, state, color, spriteKey = null) => {
    const sim = simRef.current;
    for (let i = 1; i <= 3; i += 1) {
      sim.afterimages.push({
        x: x - dir * i * 18,
        y,
        dir,
        state,
        spriteKey,
        alpha: 0.28 - i * 0.05,
        color,
      });
    }
  };

  const syncHud = () => {
    const sim = simRef.current;
    const activeWave = sim.waves[sim.waveIndex] || sim.waves[0];
    setHud((prev) => ({
      ...prev,
      playerHp: Math.max(0, Math.round(sim.playerHp)),
      enemyHp: Math.max(0, Math.round(sim.enemyHp)),
      enemyMaxHp: sim.maxEnemyHp,
      enemyDisplayName: activeWave?.name || enemyName,
      enemyPosture: Math.max(0, Math.round(sim.enemyPosture)),
      enemyMaxPosture: sim.maxPosture,
      postureBroken: sim.postureBroken,
      waveIndex: sim.waveIndex,
      totalWaves: sim.waves.length,
      challengeDone: challenge.check(sim),
      supportCharge: Math.min(100, Math.round(sim.supportCharge)),
      combo: sim.combo,
      bossPhase: sim.bossPhase,
      enraged: sim.enraged,
      focusActive: sim.focusBuffTimer > 0,
      activeSkillCd: Math.ceil(sim.activeSkillCd || 0),
      kudaBajaActive: (sim.kudaBajaTimer || 0) > 0,
    }));
  };

  const checkPhaseTransitions = (sim) => {
    const hpRatio = sim.enemyHp / sim.maxEnemyHp;
    if (sim.cfg.style === 'miniboss') {
      if (hpRatio <= 0.5 && sim.bossPhase < 2) {
        sim.bossPhase = 2;
        sim.enraged = true;
        sim.flashColor = '#F59E0B';
        sim.flashAlpha = 0.2;
        sim.shakeTimer = 0.18;
        sim.shakeIntensity = 4;
        startBgm('combat', 1.1);
        triggerBanter('enemy', 'Jangan remehkan Garda ELITE!');
        triggerSuperFlash('★ ELITE OVERDRIVE! ★', 'Fase 2 • 2-Hit Combo Feint → Merah!', '#F59E0B');
        pushFeedback('MINI BOSS FASE 2: ELITE OVERDRIVE! Waspada 2-Hit Combo Feint → Merah!', 'amber');
      }
      return;
    }
    if (sim.cfg.style !== 'boss') return;
    if (hpRatio <= 0.3 && sim.bossPhase < 3) {
      sim.bossPhase = 3;
      sim.enraged = true;
      sim.flashColor = '#DC2626';
      sim.flashAlpha = 0.22;
      sim.shakeTimer = 0.2;
      sim.shakeIntensity = 4;
      startBgm('combat', 1.15); // Tempo BGM +15%
      triggerBanter('enemy', 'Jaket ini bikin gerah! Rasakan kekuatan penuhku!');
      triggerSuperFlash('★ RAKA: ENRAGE MODE! ★', 'Fase 3 • Tendangan Sabit & Kombo Penuh!', '#FB7185');
      pushFeedback('RAKA ENRAGE MODE! "Jangan harap bisa menjatuhkanku semudah itu!"', 'red');
    } else if (hpRatio <= 0.65 && sim.bossPhase < 2) {
      sim.bossPhase = 2;
      sim.flashColor = '#A855F7';
      sim.flashAlpha = 0.18;
      triggerBanter('enemy', 'Lumayan! Sekarang lihat kombo Taruna Hitam!');
      pushFeedback('FASE 2: Kombo Taruna Hitam (2-Hit Hijau → Merah)!', 'indigo');
    }
  };

  const queueNextAttack = (sim, forceType = null, forceFeint = false, customTelegraph = null, comboQueue = []) => {
    const style = sim.cfg.style;
    const hpRatio = sim.enemyHp / sim.maxEnemyHp;
    let type = forceType || 'normal';
    let isFeint = forceFeint;
    let telegraphSec = customTelegraph || sim.cfg.telegraphSec;

    if (!forceType) {
      const r = Math.random();
      if (style === 'brawler') {
        type = hpRatio < 0.5 && r < 0.15 ? 'heavy' : 'normal';
      } else if (style === 'striker') {
        if (r < 0.15) type = 'heavy';
        else if (r < 0.45) isFeint = true;
      } else if (style === 'miniboss') {
        if (sim.bossPhase === 1) {
          telegraphSec = 0.68;
          if (r < 0.2) type = 'heavy';
          else if (r < 0.65) isFeint = true;
        } else {
          // Mini Boss Fase 2: Elite Overdrive (2-Hit Combo Feint -> Merah)
          telegraphSec = 0.62;
          if (Math.random() < 0.45) {
            type = 'normal';
            isFeint = true;
            comboQueue = [{ type: 'heavy', isFeint: false, telegraphSec: 0.62 }];
          } else if (r < 0.25) {
            type = 'heavy';
          } else if (r < 0.65) {
            isFeint = true;
          }
        }
      } else if (style === 'bruiser') {
        type = r < 0.6 ? 'heavy' : 'normal';
      } else if (style === 'boss') {
        if (sim.bossPhase === 1) {
          telegraphSec = 0.9;
          if (r < 0.25) type = 'heavy';
          else if (r < 0.4) isFeint = true;
        } else if (sim.bossPhase === 2) {
          telegraphSec = 0.75;
          // 50% peluang 2-Hit Combo (Hijau -> Merah)
          if (Math.random() < 0.5) {
            type = 'normal';
            comboQueue = [{ type: 'heavy', isFeint: false, telegraphSec: 0.6 }];
          } else if (r < 0.3) {
            type = 'heavy';
          }
        } else {
          // Fase 3 Enrage
          telegraphSec = 0.72;
          if (r < 0.3) type = 'heavy';
          else if (r < 0.65) isFeint = true;
        }
      }
    }

    sim.activeAttack = {
      type,
      isFeint,
      feintPaused: false,
      feintTimer: 0,
      progress: 0,
      telegraphSec,
      comboQueue,
      resolved: false,
    };
    sim.enemyState = 'windup';

    if (type === 'heavy') {
      playDangerGlint();
      spawnShockwave(560, 200, '#EF4444');
    }

    pushFeedback(
      type === 'heavy'
        ? 'SERANGAN BERAT (Merah)! DODGE di zona merah — ZONA EMAS untuk Perfect Dodge!'
        : isFeint
        ? 'Awas FEINT (tipuan ritme)! Tunggu masuk zona hijau / EMAS!'
        : 'Serangan datang! Hijau = BLOCK (chip dmg) • EMAS = PERFECT PARRY!',
      type === 'heavy' ? 'red' : 'amber'
    );
  };

  // === AKSI PEMAIN ===
  const handleStrike = () => {
    const sim = simRef.current;
    if (sim.finished || pausedRef.current || sim.actionLock > 0) return;

    sim.playerState = 'strike';
    sim.playerTimer = 0.24;
    sim.actionLock = 0.26;

    const isFocused = sim.focusBuffTimer > 0;

    // JURUS PAMUNGKAS (Finisher) saat Kuda-Kuda (Posture) musuh pecah!
    if (sim.postureBroken && sim.stunTimer > 0) {
      sim.playerState = 'jurus';
      sim.playerTimer = 0.55;
      sim.postureBroken = false;
      sim.enemyPosture = 0;
      sim.stunTimer = 0;
      sim.guardHitsInRow = 0;
      const baseFinisher = FINISHER_DMG + (sim.skills?.heavyCounter ? 12 : 0);
      const dmg = isFocused ? Math.round(baseFinisher * 1.3) : baseFinisher;
      sim.enemyHp = Math.max(0, sim.enemyHp - dmg);
      sim.enemyState = 'hurt';
      sim.enemyTimer = 0.4;
      sim.attackCooldown = 1.05;
      sim.combo += 2;
      sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
      sim.supportCharge = Math.min(100, sim.supportCharge + 14);
      sim.hitStopTimer = 0.14;
      sim.shakeTimer = 0.26;
      sim.shakeIntensity = 9;
      sim.flashColor = '#FACC15';
      sim.flashAlpha = 0.36;
      playCounterCrit();
      spawnAfterimages(360, 288, 1, 'strike', '#FACC15');
      spawnParticles(560, 195, '#FACC15', 32);
      spawnShockwave(560, 195, '#FEF08A');
      spawnFloatingText(555, 118, `-${dmg} PAMUNGKAS!`, '#FEF08A', 1.45);
      triggerSuperFlash(
        '★ JURUS PAMUNGKAS: SAPUAN NAGA! ★',
        `Posture Break Finisher • -${dmg} Damage`,
        '#FACC15'
      );
      pushFeedback(`JURUS PAMUNGKAS! (-${dmg} HP) Kuda-kuda musuh hancur total!`, 'amber');

      checkPhaseTransitions(sim);
      syncHud();
      if (sim.enemyHp <= 0 && !sim.finished) {
        handleEnemyDefeated(sim);
      }
      return;
    }

    const isCounter = sim.stunTimer > 0;
    if (isCounter) {
      sim.guardHitsInRow = 0;
      const baseCounter = COUNTER_DMG + (sim.skills?.heavyCounter ? 8 : 0);
      const buffMult = 1 + (sim.dailyBuff?.bonusCounterDmg || 0);
      const dmg = Math.round(baseCounter * buffMult * (isFocused ? 1.5 : 1));
      sim.enemyHp = Math.max(0, sim.enemyHp - dmg);
      sim.enemyState = 'hurt';
      sim.enemyTimer = 0.22;
      sim.stunTimer = Math.max(0, sim.stunTimer - 0.52);
      sim.combo += 1;
      sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
      sim.counterHitsTaken += 1;
      sim.supportCharge = Math.min(100, sim.supportCharge + 8);
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.15;
      sim.shakeIntensity = 6;
      playCounterCrit();
      spawnParticles(560, 200, isFocused ? '#FACC15' : '#10B981', 18);
      spawnFloatingText(565, 130, `-${dmg} CRIT!`, isFocused ? '#FACC15' : '#34D399', 1.25);
      addEnemyPosture(sim, 14);
      if (sim.combo % 3 === 0) {
        triggerBanter('player', 'Rasakan silat Nusantara!');
      }
      if (!sim.postureBroken) {
        pushFeedback(
          isFocused ? `FOCUS COUNTER CRITICAL! (-${dmg} HP)` : `COUNTER CRITICAL! (-${dmg} HP)`,
          'emerald'
        );
      }

      // Boss Fase 1: Backstep otomatis setelah menerima 3x Counter
      if (!sim.postureBroken && sim.cfg.style === 'boss' && sim.bossPhase === 1 && sim.counterHitsTaken >= 3) {
        sim.counterHitsTaken = 0;
        sim.stunTimer = 0;
        sim.enemyState = 'dodge';
        sim.enemyTimer = 0.3;
        sim.attackCooldown = 0.55;
        pushFeedback('Raka melakukan backstep cepat!', 'indigo');
      }
    } else {
      const gDmg = isFocused ? 10 : GUARD_DMG;
      sim.enemyHp = Math.max(0, sim.enemyHp - gDmg);
      sim.guardHitsInRow += 1;
      sim.shakeTimer = 0.08;
      sim.shakeIntensity = 2;
      playStrikeHit();
      spawnParticles(545, 210, '#94A3B8', 6);
      spawnFloatingText(555, 150, `GUARD -${gDmg}`, '#CBD5E1', 0.9);
      addEnemyPosture(sim, 6);

      if (sim.guardHitsInRow >= 2 && !sim.activeAttack && !sim.postureBroken) {
        sim.guardHitsInRow = 0;
        if (sim.hasCounterParry) {
          // Mekanik Chapter 2+: Enemy Counter-Parry!
          sim.flashColor = '#A855F7';
          sim.flashAlpha = 0.28;
          sim.shakeTimer = 0.14;
          sim.shakeIntensity = 5;
          playParryClang();
          spawnParticles(540, 200, '#A855F7', 20);
          spawnFloatingText(530, 120, '⚡ ENEMY COUNTER-PARRY!', '#C084FC', 1.25);
          queueNextAttack(sim, 'normal', false, 0.50);
          pushFeedback('AWAS! Lawan melakukan COUNTER-PARRY! Tangkis serangan kilatnya!', 'red');
        } else {
          queueNextAttack(sim, 'normal', false, 0.58);
          pushFeedback('AWAS! Musuh membalas spam pukulan dengan Serangan Kilat!', 'red');
        }
      } else if (!sim.postureBroken) {
        pushFeedback(`Ditahan GUARD musuh (-${gDmg} HP). Hati-hati serangan balik!`, 'amber');
      }
    }

    checkPhaseTransitions(sim);
    syncHud();
    if (sim.enemyHp <= 0 && !sim.finished) {
      handleEnemyDefeated(sim);
    }
  };

  const resolvePerfectParry = (sim) => {
    sim.activeAttack.resolved = true;
    sim.activeAttack = null;
    sim.attackCooldown = 1.05;
    sim.actionLock = 0.1;
    sim.combo += 1;
    sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
    sim.perfectParries += 1;
    const tagGain = sim.coupleKeychain ? 18 : 15;
    sim.supportCharge = Math.min(100, sim.supportCharge + tagGain);
    if (sim.skills?.parryHeal) {
      sim.playerHp = Math.min(sim.maxPlayerHp, sim.playerHp + 6);
      spawnFloatingText(220, 145, '+6 HP', '#34D399', 0.95);
    }

    // Opsi A: Cinematic KO / Final Clash QTE (Ch. 3 Damar Wijaya) jika Wave terakhir & HP musuh kritis <= 22%
    const isFinalWave = sim.waveIndex + 1 >= sim.waves.length;
    if (isFinalWave && sim.enemyHp / sim.maxEnemyHp <= CINEMATIC_KO_HP_RATIO) {
      if (sim.hasFinalClash && !finalClashDoneRef.current) {
        finalClashDoneRef.current = true;
        setFinalClashActive(true);
        return;
      }
      triggerCinematicKo(sim, 'PERFECT PARRY FINISH');
      return;
    }

    const parryQuotes = ['Terbaca!', 'Terlalu lambat!', 'Kena kau!'];
    triggerBanter('player', parryQuotes[sim.perfectParries % parryQuotes.length]);
    sim.enemyState = 'stunned';
    sim.stunTimer = STUN_SHORT_SEC;
    sim.hitStopTimer = HIT_STOP_SEC;
    sim.shakeTimer = 0.15;
    sim.shakeIntensity = 6;
    sim.flashColor = sim.coupleKeychain ? '#F472B6' : '#FACC15';
    sim.flashAlpha = 0.28;
    playParryClang();
    spawnParticles(420, 205, '#FACC15', 22);
    if (sim.coupleKeychain) {
      spawnParticles(420, 205, '#F472B6', 14);
      spawnShockwave(410, 205, '#F472B6');
    }
    spawnShockwave(410, 205, '#FDE047');
    spawnFloatingText(400, 122, sim.coupleKeychain ? '★ PERFECT PARRY! ♥' : 'PERFECT PARRY!', '#FDE047', 1.38);

    const broke = addEnemyPosture(sim, 38);
    // Mekanik Chapter 3: Tangkisan Nusantara (Parry Overdrive) -> auto counter burst setiap Perfect Parry!
    if (sim.overdriveTimer > 0 && !sim.finished) {
      const ovDmg = Math.round(28 * (1 + (sim.dailyBuff?.bonusCounterDmg || 0)));
      sim.enemyHp = Math.max(0, sim.enemyHp - ovDmg);
      playCounterCrit();
      spawnParticles(550, 200, '#F43F5E', 24);
      spawnFloatingText(480, 95, `★ OVERDRIVE -${ovDmg}!`, '#FDA4AF', 1.4);
      addEnemyPosture(sim, 24);
      pushFeedback(`★ TANGKISAN NUSANTARA! Pukulan balik otomatis (-${ovDmg} DMG + 24 Posture)!`, 'amber');
      checkPhaseTransitions(sim);
      if (sim.enemyHp <= 0 && !sim.finished) {
        handleEnemyDefeated(sim);
        return;
      }
    }
    // Mekanik Chapter 2+: Combo Parry (3x Gold Perfect Parry beruntun -> Instant Counter!)
    sim.comboParryStreak = (sim.comboParryStreak || 0) + 1;
    if (sim.chapter >= 2 && sim.comboParryStreak >= 3 && !sim.finished) {
      sim.comboParryStreak = 0;
      const comboDmg = Math.round(25 * (1 + (sim.dailyBuff?.bonusCounterDmg || 0)));
      sim.enemyHp = Math.max(0, sim.enemyHp - comboDmg);
      playCounterCrit();
      spawnParticles(545, 195, '#38BDF8', 24);
      spawnFloatingText(480, 100, `⚡ COMBO PARRY! -${comboDmg}`, '#38BDF8', 1.35);
      addEnemyPosture(sim, 25);
      pushFeedback(`⚡ COMBO PARRY 3x! Instant Counter otomatis (-${comboDmg} DMG + 25 Posture)!`, 'sky');
      checkPhaseTransitions(sim);
      if (sim.enemyHp <= 0 && !sim.finished) {
        handleEnemyDefeated(sim);
        return;
      }
    } else if (!broke) {
      pushFeedback('PERFECT PARRY (EMAS)! Celah singkat + Kuda-Kuda musuh terisi!', 'amber');
    }
    syncHud();
  };

  const resolveBlock = (sim) => {
    const atk = sim.activeAttack;
    if (!atk) return;
    atk.resolved = true;
    const baseDmg = sim.cfg.damage;
    const rawChip = Math.max(3, Math.round(baseDmg * BLOCK_CHIP_RATIO));
    const chipDmg = sim.kudaBajaTimer > 0 ? Math.max(1, Math.round(rawChip * 0.5)) : rawChip;

    sim.enemyState = 'strike';
    sim.enemyTimer = 0.26;
    sim.playerHp = Math.max(0, sim.playerHp - chipDmg);
    sim.damageTaken += chipDmg;
    sim.actionLock = 0.14;
    sim.supportCharge = Math.min(100, sim.supportCharge + 5);
    sim.shakeTimer = 0.09;
    sim.shakeIntensity = 3;
    sim.flashColor = '#10B981';
    sim.flashAlpha = 0.14;
    playStrikeHit();
    spawnParticles(300, 205, '#94A3B8', 12);
    spawnFloatingText(240, 130, `BLOCK -${chipDmg}`, '#CBD5E1', 1.05);
    addEnemyPosture(sim, 10);

    const nextCombo = atk.comboQueue?.shift();
    sim.activeAttack = null;
    if (nextCombo && !sim.postureBroken) {
      queueNextAttack(sim, nextCombo.type, nextCombo.isFeint, nextCombo.telegraphSec, atk.comboQueue);
    } else if (!sim.postureBroken) {
      sim.attackCooldown = 0.85;
    }
    if (!sim.postureBroken) {
      pushFeedback(`BLOCK! Damage tertahan (-${chipDmg} HP). Incar ZONA EMAS untuk 0 DMG & Posture!`, 'emerald');
    }
    syncHud();

    if (sim.playerHp <= 0 && !sim.finished) {
      sim.finished = true;
      finishTimerRef.current = setTimeout(() => onDefeatRef.current?.(), 650);
    }
  };

  const handleParry = () => {
    const sim = simRef.current;
    if (sim.finished || pausedRef.current || sim.actionLock > 0) return;

    sim.playerState = 'parry';
    sim.playerTimer = 0.22;
    sim.parryWindowTimer = PARRY_WINDOW_SEC;

    const atk = sim.activeAttack;
    if (atk && !atk.resolved && atk.type === 'normal') {
      const parryBonus = (sim.dailyBuff?.bonusParryWindow || 0) + (sim.kudaBajaTimer > 0 ? 0.12 : 0);
      const zones = getTimingZones(false, sim.nadiaBuffTimer > 0, sim.difficulty, parryBonus);
      if (atk.progress >= zones.goldStart && atk.progress <= zones.goldEnd) {
        resolvePerfectParry(sim);
        return;
      }
      if (atk.progress >= zones.outerStart && atk.progress <= zones.outerEnd) {
        resolveBlock(sim);
        return;
      }
    }

    // Penalti whiffCooldown (0.52s) jika menekan Block/Parry di luar zona hijau & emas
    sim.parryWindowTimer = 0;
    sim.actionLock = WHIFF_COOLDOWN_SEC;
    pushFeedback('Whiff! Tangkis terlalu cepat — tunggu masuk zona hijau atau EMAS!', 'red');

    // Striker / Mini Boss: langsung melancarkan serangan susulan instan jika terpancing Feint
    if ((sim.cfg.style === 'striker' || sim.cfg.style === 'miniboss') && atk && atk.isFeint) {
      atk.feintPaused = false;
      atk.progress = Math.max(atk.progress, 0.62);
      atk.telegraphSec = 0.48;
      pushFeedback('Terpancing FEINT Striker! Serangan susulan instan!', 'red');
    }
  };

  const handleDodge = () => {
    const sim = simRef.current;
    if (sim.finished || pausedRef.current || sim.actionLock > 0) return;

    sim.playerState = 'dodge';
    sim.playerTimer = 0.3;
    sim.actionLock = 0.32;
    sim.dodgeInvulnTimer = DODGE_INVULN_SEC;
    playDodgeWhoosh();
    spawnAfterimages(220, 288, 1, 'dodge', '#38BDF8');

    const atk = sim.activeAttack;
    if (atk && !atk.resolved && atk.type === 'heavy') {
      const zones = getTimingZones(true, sim.nadiaBuffTimer > 0, sim.difficulty);
      if (atk.progress >= zones.goldStart && atk.progress <= zones.goldEnd) {
        atk.resolved = true;
        sim.activeAttack = null;
        sim.attackCooldown = 1.05;
        sim.actionLock = 0.1;
        sim.combo += 1;
        sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
        sim.perfectDodges += 1;
        sim.supportCharge = Math.min(100, sim.supportCharge + 12);

        // Opsi A: Cinematic KO Finisher jika Wave terakhir & HP musuh kritis <= 22%
        const isFinalWave = sim.waveIndex + 1 >= sim.waves.length;
        if (isFinalWave && sim.enemyHp / sim.maxEnemyHp <= CINEMATIC_KO_HP_RATIO) {
          triggerCinematicKo(sim, 'PERFECT DODGE FINISH');
          return;
        }

        sim.enemyState = 'stunned';
        sim.stunTimer = STUN_SHORT_SEC;
        sim.hitStopTimer = HIT_STOP_SEC;
        sim.flashColor = '#FACC15';
        sim.flashAlpha = 0.24;
        playSupportChime();
        spawnParticles(240, 230, '#FACC15', 22);
        spawnShockwave(240, 230, '#FDE047');
        spawnFloatingText(240, 125, 'PERFECT DODGE!', '#FDE047', 1.32);
        const broke = addEnemyPosture(sim, 34);
        if (!broke) {
          pushFeedback('PERFECT DODGE (EMAS)! Celah singkat + Kuda-Kuda musuh terisi!', 'amber');
        }
        syncHud();
        return;
      }
      if (atk.progress >= zones.outerStart && atk.progress <= zones.outerEnd) {
        atk.resolved = true;
        const nextCombo = atk.comboQueue?.shift();
        sim.activeAttack = null;
        sim.enemyState = 'strike';
        sim.enemyTimer = 0.3;
        sim.supportCharge = Math.min(100, sim.supportCharge + 4);
        spawnParticles(240, 230, '#38BDF8', 12);
        spawnFloatingText(240, 130, 'DODGE!', '#38BDF8', 1.15);
        if (nextCombo) {
          queueNextAttack(sim, nextCombo.type, nextCombo.isFeint, nextCombo.telegraphSec, atk.comboQueue);
        } else {
          sim.attackCooldown = 0.85;
        }
        pushFeedback('DODGE aman! Tepat di ZONA EMAS untuk membuat musuh STUNNED!', 'sky');
        syncHud();
        return;
      }
    }

    pushFeedback('Dodge aktif (i-frames)!', 'neutral');
  };

  const handleSupport = () => {
    const sim = simRef.current;
    if (!hasSupport || sim.finished || pausedRef.current || sim.supportCharge < 100) return;

    sim.supportCharge = 0;
    playSupportChime();

    // Triple Tag-Team (Ch. 3 Damar Wijaya): Fase 1 Nadia -> Fase 2 Salsa -> Fase 3 Raka
    const resolvedSupport =
      supportPartner === 'triple'
        ? sim.bossPhase === 1
          ? 'nadia'
          : sim.bossPhase === 2
          ? 'salsa'
          : 'raka'
        : supportPartner;

    if (resolvedSupport === 'raka_salsa') {
      // Raka & Salsa Gabungan: Iron Fist + Twin Jurus (-52 DMG, +45 Posture, +20 HP, Stun 2s)
      sim.salsaAnimTimer = 0.55;
      sim.rakaAnimTimer = 0.6;
      sim.playerHp = Math.min(sim.maxPlayerHp, sim.playerHp + 20);
      sim.enemyHp = Math.max(0, sim.enemyHp - 52);
      sim.enemyState = 'stunned';
      sim.stunTimer = 2.0;
      sim.activeAttack = null;
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.24;
      sim.shakeIntensity = 9;
      sim.flashColor = '#F97316';
      sim.flashAlpha = 0.34;
      spawnParticles(555, 205, '#EF4444', 28);
      spawnParticles(555, 205, '#FB923C', 28);
      spawnShockwave(555, 215, '#F97316');
      spawnFloatingText(510, 118, '⚡ RAKA & SALSA! -52', '#FB923C', 1.45);
      spawnFloatingText(220, 135, '+20 HP', '#34D399', 1.1);
      addEnemyPosture(sim, 45);
      triggerSuperFlash(
        '⚡ TAG-TEAM! RAKA & SALSA!',
        'Iron Fist + Twin Jurus (-52 DMG • +45 Posture • +20 HP)',
        '#F97316'
      );
      pushFeedback('⚡ TAG-TEAM! Raka & Salsa menyerang serentak! (-52 DMG, +45 Posture, +20 HP!)', 'orange');
    } else if (resolvedSupport === 'both') {
      // DUO TAG-TEAM! Nadia (Shutter Flash) + Salsa (Twin Jurus)
      sim.nadiaBuffTimer = 4.5;
      sim.nadiaAnimTimer = 0.65;
      sim.salsaAnimTimer = 0.55;
      sim.playerHp = Math.min(sim.maxPlayerHp, sim.playerHp + 20);
      sim.enemyHp = Math.max(0, sim.enemyHp - 38);
      sim.enemyState = 'stunned';
      sim.stunTimer = 1.6;
      sim.activeAttack = null;
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.2;
      sim.shakeIntensity = 8;
      sim.flashColor = '#F43F5E';
      sim.flashAlpha = 0.28;
      spawnAfterimages(430, 288, 1, 'strike', '#FB923C', 'salsa-kick');
      spawnParticles(420, 195, '#818CF8', 22);
      spawnParticles(560, 210, '#FB923C', 24);
      spawnShockwave(560, 220, '#F43F5E');
      spawnFloatingText(520, 120, '⚡ DUO TAG-TEAM! -38', '#FB923C', 1.4);
      spawnFloatingText(220, 135, '+20 HP • SLOW-MO', '#A5B4FC', 1.1);
      addEnemyPosture(sim, 32);
      triggerSuperFlash(
        '⚡ TAG-TEAM! NADIA & SALSA!',
        'Shutter Flash Slow-Mo + Twin Jurus (-38 DMG • +20 HP)',
        '#F43F5E'
      );
      pushFeedback('⚡ TAG-TEAM! Nadia & Salsa menyerang bersama! (-38 DMG, +20 HP, Slow-Mo!)', 'orange');
    } else if (resolvedSupport === 'raka') {
      // Raka Mahendra: Iron Fist (40 DMG, +55 Posture Break, Stun 1.8s)
      sim.rakaAnimTimer = 0.6;
      sim.enemyHp = Math.max(0, sim.enemyHp - 40);
      sim.enemyState = 'stunned';
      sim.stunTimer = 1.8;
      sim.activeAttack = null;
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.22;
      sim.shakeIntensity = 9;
      sim.flashColor = '#DC2626';
      sim.flashAlpha = 0.32;
      spawnParticles(560, 205, '#EF4444', 32);
      spawnShockwave(560, 215, '#DC2626');
      spawnFloatingText(530, 120, '⚡ RAKA • IRON FIST! -40', '#FCA5A5', 1.4);
      addEnemyPosture(sim, 55);
      triggerSuperFlash(
        '⚡ TAG-TEAM! RAKA — IRON FIST!',
        '40 DMG • +55 Posture Break • STUNNED 1.8s',
        '#EF4444'
      );
      pushFeedback('⚡ TAG-TEAM! Raka: "Minggir semua! IRON FIST!" (-40 DMG, +55 Posture!)', 'red');
    } else if (resolvedSupport === 'nadia') {
      sim.nadiaBuffTimer = 6.0;
      sim.nadiaAnimTimer = 0.65;
      sim.flashColor = '#C7D2FE';
      sim.flashAlpha = 0.16; // Kilatan kamera lembut (tidak menyilaukan)
      sim.shakeTimer = 0.12;
      sim.shakeIntensity = 4;
      spawnParticles(280, 180, '#818CF8', 24);
      spawnFloatingText(400, 115, 'SHUTTER FLASH!', '#A5B4FC', 1.3);
      triggerSuperFlash(
        'NADIA • SHUTTER FLASH!',
        'Musuh Melambat 45% & Zona Emas Melebar',
        '#818CF8'
      );
      pushFeedback('Nadia: SHUTTER FLASH! Gerakan musuh melambat 45% & zona Parry melebar!', 'indigo');
    } else {
      // Salsa: Twin Jurus: Sapuan Senja (45 Fixed DMG, 2.0s Stun, +25 HP Heal)
      sim.salsaAnimTimer = 0.55;
      sim.playerHp = Math.min(sim.maxPlayerHp, sim.playerHp + 25);
      sim.enemyHp = Math.max(0, sim.enemyHp - 45);
      sim.enemyState = 'stunned';
      sim.stunTimer = 2.0;
      sim.activeAttack = null;
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.18;
      sim.shakeIntensity = 7;
      sim.flashColor = '#F97316';
      sim.flashAlpha = 0.3;
      spawnAfterimages(430, 288, 1, 'strike', '#FB923C', 'salsa-kick');
      spawnParticles(560, 210, '#FB923C', 28);
      spawnShockwave(560, 220, '#FB923C');
      spawnFloatingText(560, 125, '-45 TWIN JURUS!', '#FB923C', 1.35);
      spawnFloatingText(220, 135, '+25 HP', '#34D399', 1.1);
      addEnemyPosture(sim, 25);
      triggerSuperFlash(
        'SALSA • TWIN JURUS: SAPUAN SENJA!',
        '45 DMG • +25 HP Heal • STUNNED 2s',
        '#FB923C'
      );
      pushFeedback('Salsa: TWIN JURUS SAPUAN SENJA! (-45 DMG, +25 HP, STUNNED 2s)', 'orange');
    }

    checkPhaseTransitions(sim);
    syncHud();
    if (sim.enemyHp <= 0 && !sim.finished) {
      handleEnemyDefeated(sim);
    }
  };

  // === SKILL AKTIF BRIAN ([Q] Kuda-Kuda Baja / Sabetan Kilat) ===
  const handleActiveSkill = () => {
    const sim = simRef.current;
    if (sim.finished || pausedRef.current || sim.activeSkillCd > 0) return;

    const skillId = selectedSkillIdRef.current;
    const sk = BRIAN_ACTIVE_SKILLS[skillId] || BRIAN_ACTIVE_SKILLS.kuda_kuda_baja;
    const cdSec = (sk.cooldownMs / 1000) * (sim.coupleKeychain ? 0.85 : 1.0);
    sim.activeSkillCd = cdSec;
    playSupportChime();

    if (skillId === 'tangkisan_nusantara') {
      // Tangkisan Nusantara (Chapter 3): Parry Overdrive 5s (setiap Perfect Parry auto-counter!)
      sim.overdriveTimer = 5.0;
      sim.playerState = 'parry';
      sim.playerTimer = 0.3;
      sim.flashColor = '#F43F5E';
      sim.flashAlpha = 0.28;
      spawnParticles(225, 205, '#F43F5E', 28);
      spawnShockwave(225, 215, '#FACC15');
      spawnFloatingText(235, 118, '★ TANGKISAN NUSANTARA (5s)!', '#FDA4AF', 1.35);
      triggerBanter('player', 'Tangkisan Nusantara!');
      pushFeedback('SKILL PUNCAK: TANGKISAN NUSANTARA (5s)! Setiap Perfect Parry memicu Counter otomatis!', 'amber');
    } else if (skillId === 'langkah_bayangan') {
      // Langkah Bayangan (Chapter 2): Kebal 1.2s + Shadow Step counter + Stun 1.5s
      const dmg = Math.round(22 * (1 + (sim.dailyBuff?.bonusCounterDmg || 0)));
      sim.dodgeInvulnTimer = 1.2;
      sim.playerState = 'dodge';
      sim.playerTimer = 0.35;
      sim.enemyHp = Math.max(0, sim.enemyHp - dmg);
      sim.enemyState = 'stunned';
      sim.stunTimer = Math.max(sim.stunTimer, 1.5);
      sim.activeAttack = null;
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.14;
      sim.shakeIntensity = 5;
      sim.flashColor = '#8B5CF6';
      sim.flashAlpha = 0.24;
      playDodgeWhoosh();
      spawnParticles(400, 200, '#A78BFA', 26);
      spawnShockwave(400, 205, '#8B5CF6');
      spawnFloatingText(460, 118, `⚡ LANGKAH BAYANGAN -${dmg}!`, '#C4B5FD', 1.35);
      addEnemyPosture(sim, 30);
      triggerBanter('player', 'Langkah Bayangan!');
      pushFeedback(`SKILL AKTIF: LANGKAH BAYANGAN! Kebal 1.2s + lawan STUNNED 1.5s (-${dmg} DMG)!`, 'indigo');
      checkPhaseTransitions(sim);
      if (sim.enemyHp <= 0 && !sim.finished) {
        handleEnemyDefeated(sim);
      }
    } else if (skillId === 'sabetan_kilat') {
      // Quick Counter instan: mematahkan Feint / menghajar lawan
      const dmg = Math.round(28 * (1 + (sim.dailyBuff?.bonusCounterDmg || 0)));
      sim.playerState = 'strike';
      sim.playerTimer = 0.28;
      sim.enemyHp = Math.max(0, sim.enemyHp - dmg);
      sim.enemyState = 'stunned';
      sim.stunTimer = Math.max(sim.stunTimer, 1.15);
      sim.activeAttack = null;
      sim.hitStopTimer = HIT_STOP_SEC;
      sim.shakeTimer = 0.16;
      sim.shakeIntensity = 6;
      sim.flashColor = '#F59E0B';
      sim.flashAlpha = 0.24;
      playCounterCrit();
      spawnParticles(545, 200, '#F59E0B', 24);
      spawnShockwave(545, 205, '#FDE047');
      spawnFloatingText(540, 120, `⚡ SABETAN KILAT -${dmg}!`, '#FDE047', 1.35);
      addEnemyPosture(sim, 35);
      triggerBanter('player', 'Sabetan Kilat!');
      pushFeedback(`SKILL AKTIF: SABETAN KILAT! (-${dmg} DMG, +35 Posture, lawan STUNNED!)`, 'amber');
      checkPhaseTransitions(sim);
      if (sim.enemyHp <= 0 && !sim.finished) {
        handleEnemyDefeated(sim);
      }
    } else {
      // Kuda-Kuda Baja: Stance defensif 5s (-50% DMG masuk, +12% Parry Window, +10 HP)
      sim.kudaBajaTimer = 5.0;
      sim.playerHp = Math.min(sim.maxPlayerHp, sim.playerHp + 10);
      sim.playerState = 'parry';
      sim.playerTimer = 0.3;
      sim.flashColor = '#38BDF8';
      sim.flashAlpha = 0.2;
      spawnParticles(225, 210, '#38BDF8', 22);
      spawnShockwave(225, 215, '#38BDF8');
      spawnFloatingText(225, 125, 'KUDA-KUDA BAJA! +10 HP', '#38BDF8', 1.25);
      triggerBanter('player', 'Kuda-Kuda Baja!');
      pushFeedback('SKILL AKTIF: KUDA-KUDA BAJA (5s)! Damage masuk -50%, Zona Emas melebar, +10 HP!', 'sky');
    }
    syncHud();
  };

  // === ITEM TAKTIS (1: Isotonik, 2: Kapur Silat, 3: Bom Kapur) ===
  const handleUseItem = (itemKey) => {
    const sim = simRef.current;
    if (sim.finished || pausedRef.current || (itemsRef.current[itemKey] || 0) <= 0) return;

    if (itemKey === 'isotonic' && sim.playerHp >= sim.maxPlayerHp) {
      pushFeedback('HP Brian sudah penuh! Simpan Isotonik untuk nanti.', 'neutral');
      return;
    }

    sim.itemsUsed += 1;
    setItems((prev) => ({ ...prev, [itemKey]: prev[itemKey] - 1 }));
    playSupportChime();

    if (itemKey === 'isotonic') {
      sim.playerHp = Math.min(sim.maxPlayerHp, sim.playerHp + 30);
      sim.flashColor = '#10B981';
      sim.flashAlpha = 0.22;
      spawnParticles(220, 220, '#34D399', 16);
      pushFeedback('Item: Minuman Isotonik! (+30 HP Pulih)', 'emerald');
    } else if (itemKey === 'chalk') {
      sim.focusBuffTimer = 6.0;
      sim.flashColor = '#FACC15';
      sim.flashAlpha = 0.22;
      spawnParticles(220, 200, '#FACC15', 18);
      pushFeedback('Item: Kapur Silat! Focus Mode 6s (+50% Counter DMG)!', 'amber');
    } else if (itemKey === 'flash') {
      sim.activeAttack = null;
      sim.enemyState = 'stunned';
      sim.stunTimer = 1.6;
      sim.flashColor = '#BAE6FD';
      sim.flashAlpha = 0.18;
      sim.shakeTimer = 0.14;
      sim.shakeIntensity = 5;
      spawnParticles(560, 195, '#E2E8F0', 26);
      spawnShockwave(560, 195, '#FFFFFF');
      pushFeedback('Item: Bom Kapur! Serangan musuh batal & STUNNED 1.6s!', 'sky');
    }
    syncHud();
  };

  // === KEYBOARD (1x listener stabil via actionsRef, tidak re-bind saat HUD update) ===
  const actionsRef = useRef({});
  actionsRef.current = {
    handleStrike,
    handleParry,
    handleDodge,
    handleSupport,
    handleActiveSkill,
    handleUseItem,
    isGuideOpen,
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      const act = actionsRef.current;
      if (e.key === 'Escape' || key === 'p') {
        if (act.isGuideOpen) setIsGuideOpen(false);
        else setIsPaused((prev) => !prev);
        return;
      }
      if (pausedRef.current) return;
      if (key === 'a' || e.key === 'ArrowLeft') act.handleStrike();
      else if (key === 's' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        act.handleParry();
      } else if (key === 'd' || e.key === 'ArrowRight') act.handleDodge();
      else if (key === 'w' || e.key === 'ArrowUp') act.handleSupport();
      else if (key === 'q' || key === 'e') act.handleActiveSkill();
      else if (key === '1') act.handleUseItem('isotonic');
      else if (key === '2') act.handleUseItem('chalk');
      else if (key === '3') act.handleUseItem('flash');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // === 60 FPS GAME LOOP ===
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let lastTime = performance.now();
    let postureHudTimer = 0;

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const sim = simRef.current;

      if (pausedRef.current) {
        drawArena(ctx, canvas.width, canvas.height, sim, now / 1000, bgImgRef.current, spritesRef.current);
        animId = requestAnimationFrame(loop);
        return;
      }

      if (sim.superFlash) {
        sim.superFlash.timer -= dt;
        if (sim.superFlash.timer <= 0) sim.superFlash = null;
      }
      if (sim.flashAlpha > 0) {
        sim.flashAlpha = Math.max(0, sim.flashAlpha - dt * 2.2);
      }
      if (sim.shakeTimer > 0) {
        sim.shakeTimer = Math.max(0, sim.shakeTimer - dt);
      }

      if (sim.hitStopTimer > 0) {
        sim.hitStopTimer = Math.max(0, sim.hitStopTimer - dt);
        drawArena(ctx, canvas.width, canvas.height, sim, now / 1000, bgImgRef.current, spritesRef.current);
        animId = requestAnimationFrame(loop);
        return;
      }

      if (sim.actionLock > 0) sim.actionLock = Math.max(0, sim.actionLock - dt);
      if (sim.playerTimer > 0) {
        sim.playerTimer -= dt;
        if (sim.playerTimer <= 0) sim.playerState = 'idle';
      }
      if (sim.enemyTimer > 0) {
        sim.enemyTimer -= dt;
        if (sim.enemyTimer <= 0 && sim.stunTimer <= 0) sim.enemyState = 'idle';
      }
      if (sim.stunTimer > 0) {
        sim.stunTimer -= dt;
        if (sim.stunTimer <= 0) {
          sim.enemyState = 'idle';
          if (sim.postureBroken) {
            sim.postureBroken = false;
            sim.enemyPosture = Math.round(sim.maxPosture * 0.35);
            syncHud();
          }
        }
      }

      // Regenerasi Kuda-Kuda (Posture) musuh jika tidak terus ditekan
      if (!sim.finished && !sim.postureBroken && sim.enemyPosture > 0) {
        if (sim.postureRegenDelay > 0) {
          sim.postureRegenDelay = Math.max(0, sim.postureRegenDelay - dt);
        } else {
          // Semakin rendah HP musuh, semakin lambat regenerasi Posture (ala Sekiro)
          const hpFactor = 0.45 + 0.55 * (sim.enemyHp / Math.max(1, sim.maxEnemyHp));
          const regenPerSec = 11 * hpFactor;
          sim.enemyPosture = Math.max(0, sim.enemyPosture - regenPerSec * dt);
          postureHudTimer += dt;
          if (postureHudTimer >= 0.1 || sim.enemyPosture <= 0) {
            postureHudTimer = 0;
            syncHud();
          }
        }
      }
      if (sim.nadiaBuffTimer > 0) sim.nadiaBuffTimer = Math.max(0, sim.nadiaBuffTimer - dt);
      if (sim.activeSkillCd > 0) {
        const prevSec = Math.ceil(sim.activeSkillCd);
        sim.activeSkillCd = Math.max(0, sim.activeSkillCd - dt);
        if (Math.ceil(sim.activeSkillCd) !== prevSec) syncHud();
      }
      if (sim.kudaBajaTimer > 0) {
        sim.kudaBajaTimer = Math.max(0, sim.kudaBajaTimer - dt);
        if (sim.kudaBajaTimer === 0) syncHud();
      }
      if (sim.overdriveTimer > 0) {
        sim.overdriveTimer = Math.max(0, sim.overdriveTimer - dt);
        if (sim.overdriveTimer === 0) syncHud();
      }
      if (sim.focusBuffTimer > 0) {
        sim.focusBuffTimer = Math.max(0, sim.focusBuffTimer - dt);
        if (sim.focusBuffTimer === 0) syncHud();
      }
      if (sim.nadiaAnimTimer > 0) sim.nadiaAnimTimer = Math.max(0, sim.nadiaAnimTimer - dt);
      if (sim.salsaAnimTimer > 0) sim.salsaAnimTimer = Math.max(0, sim.salsaAnimTimer - dt);
      if (sim.rakaAnimTimer > 0) sim.rakaAnimTimer = Math.max(0, sim.rakaAnimTimer - dt);
      if (sim.banter) {
        sim.banter.timer -= dt;
        if (sim.banter.timer <= 0) sim.banter = null;
      }
      if (sim.parryWindowTimer > 0) sim.parryWindowTimer -= dt;
      if (sim.dodgeInvulnTimer > 0) sim.dodgeInvulnTimer -= dt;

      // Update partikel, shockwave, & afterimages
      sim.particles = sim.particles.filter((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        p.life -= dt;
        return p.life > 0;
      });
      sim.shockwaves = sim.shockwaves.filter((s) => {
        s.r += 340 * dt;
        s.alpha -= 3.2 * dt;
        return s.alpha > 0 && s.r < s.maxR;
      });
      sim.afterimages = sim.afterimages.filter((a) => {
        a.alpha -= 0.9 * dt;
        return a.alpha > 0;
      });
      sim.floatingTexts = sim.floatingTexts.filter((ft) => {
        ft.y -= 48 * dt;
        ft.life -= dt;
        return ft.life > 0;
      });

      // Partikel api saat Raka Enrage Mode
      if (sim.enraged && Math.random() < 0.35) {
        sim.particles.push({
          x: 560 + (Math.random() - 0.5) * 44,
          y: 280 - Math.random() * 110,
          vx: (Math.random() - 0.5) * 30,
          vy: -40 - Math.random() * 60,
          life: 0.45,
          maxLife: 0.45,
          size: 3,
          color: '#FB7185',
        });
      }

      // Partikel aura emas saat Brian Focus Mode (Kapur Silat)
      if (sim.focusBuffTimer > 0 && Math.random() < 0.4) {
        sim.particles.push({
          x: 225 + (Math.random() - 0.5) * 46,
          y: 285 - Math.random() * 105,
          vx: (Math.random() - 0.5) * 20,
          vy: -55 - Math.random() * 55,
          life: 0.45,
          maxLife: 0.45,
          size: 3,
          color: '#FDE047',
        });
      }

      // AI State Machine Musuh
      if (!sim.finished && sim.stunTimer <= 0) {
        if (!sim.activeAttack) {
          sim.attackCooldown -= dt;
          if (sim.cfg.style === 'boss' && sim.bossPhase === 3) {
            sim.sabitTimer -= dt;
          }

          if (sim.attackCooldown <= 0) {
            // Jurus Pamungkas "Tendangan Sabit" setiap 12 detik di Fase 3 Boss
            if (sim.cfg.style === 'boss' && sim.bossPhase === 3 && sim.sabitTimer <= 0) {
              sim.sabitTimer = 12.0;
              pushFeedback('JURUS PAMUNGKAS: TENDANGAN SABIT (3-Hit Combo)!', 'red');
              queueNextAttack(sim, 'normal', false, 0.7, [
                { type: 'normal', isFeint: true, telegraphSec: 0.72 },
                { type: 'heavy', isFeint: false, telegraphSec: 0.62 },
              ]);
            } else {
              queueNextAttack(sim);
            }
          }
        } else {
          const atk = sim.activeAttack;
          const timeScale = sim.nadiaBuffTimer > 0 ? 0.55 : 1.0;

          // Mekanik FEINT: berhenti di 0.55 selama 0.25s lalu melesat ke 1.0
          if (atk.isFeint && !atk.feintPaused && atk.progress >= 0.55 && atk.feintTimer === 0) {
            atk.feintPaused = true;
            atk.feintTimer = 0.25;
            playFeintGlitch();
            spawnParticles(560, 195, '#C084FC', 12);
            spawnShockwave(560, 195, '#C084FC');
          } else if (atk.feintPaused) {
            atk.feintTimer -= dt * timeScale;
            if (atk.feintTimer <= 0) {
              atk.feintPaused = false;
            }
          } else {
            const speedBoostAfterFeint = atk.isFeint && atk.progress > 0.55 ? 1.45 : 1.0;
            atk.progress += ((1 / atk.telegraphSec) * timeScale * speedBoostAfterFeint) * dt;
          }

          const parryBonus = (sim.dailyBuff?.bonusParryWindow || 0) + (sim.kudaBajaTimer > 0 ? 0.12 : 0);
          const zones = getTimingZones(atk.type === 'heavy', sim.nadiaBuffTimer > 0, sim.difficulty, parryBonus);

          if (
            !atk.resolved &&
            atk.type === 'normal' &&
            sim.parryWindowTimer > 0 &&
            atk.progress >= zones.goldStart &&
            atk.progress <= zones.goldEnd
          ) {
            resolvePerfectParry(sim);
          } else if (!atk.resolved && atk.progress >= 0.97) {
            // Cek Dodge i-frames (hindar biasa tanpa stun; Perfect Dodge hanya di zona EMAS)
            if (sim.dodgeInvulnTimer > 0) {
              atk.resolved = true;
              const nextCombo = atk.comboQueue?.shift();
              sim.activeAttack = null;
              sim.playerState = 'dodge';
              sim.playerTimer = 0.34;
              sim.enemyState = 'strike';
              sim.enemyTimer = 0.3;
              spawnFloatingText(220, 130, 'DODGED!', '#38BDF8', 1.15);

              if (nextCombo) {
                queueNextAttack(sim, nextCombo.type, nextCombo.isFeint, nextCombo.telegraphSec, atk.comboQueue);
              } else {
                sim.attackCooldown = 0.9;
                pushFeedback('Berhasil menghindar! Incar ZONA EMAS untuk Perfect Dodge & Stun!', 'sky');
              }
              syncHud();
            } else if (sim.parryWindowTimer > 0 && atk.type === 'normal') {
              resolveBlock(sim);
            } else {
              // Terkena serangan!
              const baseDmg = atk.type === 'heavy' ? (sim.cfg.heavyDamage || sim.cfg.damage) : sim.cfg.damage;
              const rawHit = sim.cfg.style === 'bruiser' && atk.type === 'normal' && sim.playerState === 'parry' ? 5 : baseDmg;
              const chipOrFull = sim.kudaBajaTimer > 0 ? Math.max(2, Math.round(rawHit * 0.5)) : rawHit;

              sim.enemyState = 'strike';
              sim.enemyTimer = 0.28;
              sim.playerHp = Math.max(0, sim.playerHp - chipOrFull);
              sim.damageTaken += chipOrFull;
              sim.playerState = 'hurt';
              sim.playerTimer = 0.28;
              sim.combo = 0;
              sim.comboParryStreak = 0;
              sim.shakeTimer = 0.15;
              sim.shakeIntensity = atk.type === 'heavy' ? 7 : 5;
              sim.flashColor = '#EF4444';
              sim.flashAlpha = 0.32;
              playHurt();
              spawnParticles(220, 210, '#EF4444', 18);
              spawnFloatingText(220, 130, `-${chipOrFull} HP`, '#F87171', 1.2);

              const nextCombo = atk.comboQueue?.shift();
              sim.activeAttack = null;
              if (nextCombo) {
                queueNextAttack(sim, nextCombo.type, nextCombo.isFeint, nextCombo.telegraphSec, atk.comboQueue);
              } else {
                sim.attackCooldown = 0.95;
              }
              pushFeedback(`Terkena serangan! (-${chipOrFull} HP)`, 'red');
              syncHud();

              if (sim.playerHp <= 0 && !sim.finished) {
                sim.finished = true;
                finishTimerRef.current = setTimeout(() => onDefeatRef.current?.(), 650);
              }
            }
          }
        }
      }

      drawArena(ctx, canvas.width, canvas.height, sim, now / 1000, bgImgRef.current, spritesRef.current);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const feedbackColor =
    hud.feedbackTone === 'emerald'
      ? 'text-emerald-300 border-emerald-400/50 bg-emerald-950/70'
      : hud.feedbackTone === 'red'
      ? 'text-rose-300 border-rose-400/50 bg-rose-950/70'
      : hud.feedbackTone === 'sky'
      ? 'text-sky-300 border-sky-400/50 bg-sky-950/70'
      : hud.feedbackTone === 'indigo'
      ? 'text-indigo-300 border-indigo-400/50 bg-indigo-950/70'
      : hud.feedbackTone === 'orange'
      ? 'text-orange-300 border-orange-400/50 bg-orange-950/70'
      : hud.feedbackTone === 'amber'
      ? 'text-amber-200 border-amber-400/50 bg-amber-950/70'
      : 'text-slate-200 border-slate-500/40 bg-slate-900/80';

  return (
    <div className="flex h-full w-full flex-col justify-between bg-slate-950 select-none">
      {/* Top Combat HUD + Tombol QoL (Responsif: 1 baris super ringkas di HP Landscape & Desktop) */}
      <header className="compact-landscape-hud mx-auto w-full max-w-4xl px-2.5 pt-2 sm:px-4 sm:pt-3">
        {/* Baris Mobile-Only: Info Fase/Combo + Tombol Kontrol */}
        <div className="mb-1.5 flex items-center justify-between gap-2 sm:hidden">
          <div className="flex items-center gap-1.5 min-w-0">
            {diffCfg.id !== 'normal' && (
              <span className={`rounded-full border px-1.5 py-0.5 text-[9px] font-black uppercase ${diffCfg.badgeClass}`}>
                {diffCfg.shortTag}
              </span>
            )}
            <span className="truncate text-[10px] font-bold tracking-wider text-orange-400 uppercase">
              {stageBadge ||
                (hud.totalWaves > 1
                  ? `WAVE ${hud.waveIndex + 1}/${hud.totalWaves}`
                  : cfg.style === 'miniboss'
                  ? `MINI BOSS • F${hud.bossPhase}`
                  : hud.enraged
                  ? 'ENRAGE!'
                  : cfg.style === 'boss'
                  ? `FASE ${hud.bossPhase}`
                  : 'After Bell')}
            </span>
            {hud.combo > 1 && (
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-black text-amber-300">
                {hud.combo}x
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-slate-300"
              title={muted ? 'Nyalakan Suara' : 'Matikan Suara'}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5 text-slate-400" /> : <Volume2 className="h-3.5 w-3.5 text-orange-300" />}
            </button>
            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-sky-300"
              title="Panduan Duel"
            >
              <HelpCircle className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused(true)}
              className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-slate-200"
              title="Pause"
            >
              <Pause className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Baris Utama: HP Brian vs HP & Posture Musuh */}
        <div className="grid grid-cols-2 items-start gap-2.5 sm:flex sm:items-start sm:justify-between sm:gap-3">
          <HpBar label="Brian (Silat)" current={hud.playerHp} max={maxPlayerHp} color="bg-emerald-500" />

          <div className="hidden flex-col items-center pt-0.5 sm:flex">
            {diffCfg.id !== 'normal' && (
              <span className={`mb-0.5 rounded-full border px-2 py-0.5 text-[9px] font-black tracking-wider uppercase ${diffCfg.badgeClass}`}>
                {diffCfg.shortTag}
              </span>
            )}
            <span className="text-[10px] font-bold tracking-widest text-orange-400 uppercase">
              {stageBadge ||
                (hud.totalWaves > 1
                  ? `WAVE ${hud.waveIndex + 1}/${hud.totalWaves}`
                  : cfg.style === 'miniboss'
                  ? `MINI BOSS • FASE ${hud.bossPhase}`
                  : hud.enraged
                  ? 'ENRAGE!'
                  : cfg.style === 'boss'
                  ? `FASE ${hud.bossPhase}`
                  : 'After Bell')}
            </span>
            <span className="text-sm font-black text-white">
              {hud.combo > 1 ? `${hud.combo}x COMBO` : 'VS'}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <HpBar label={hud.enemyDisplayName} current={hud.enemyHp} max={hud.enemyMaxHp} color="bg-rose-500" alignRight />
            {/* Bar Kuda-Kuda / Posture Musuh (Bisa Regenerasi) */}
            <div className="mt-1">
              <div className="mb-0.5 flex items-center justify-between text-[9px] sm:text-[10px] font-bold">
                <span className={`truncate ${hud.postureBroken ? 'animate-pulse text-amber-300' : 'text-amber-200/80'}`}>
                  {hud.postureBroken ? '★ PECAH! (STRIKE!)' : `Posture: ${hud.enemyPosture}/${hud.enemyMaxPosture}`}
                </span>
                <span className="hidden text-slate-400 sm:inline">Kuda-Kuda</span>
              </div>
              <div className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full border border-amber-500/40 bg-slate-900">
                <div
                  className={`h-full transition-all duration-100 ${
                    hud.postureBroken
                      ? 'animate-pulse bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-200'
                      : 'bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300'
                  }`}
                  style={{
                    width: `${Math.min(100, (hud.enemyPosture / Math.max(1, hud.enemyMaxPosture)) * 100)}%`,
                    marginLeft: 'auto',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-1.5 pt-1 sm:flex">
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              title={muted ? 'Nyalakan Suara' : 'Matikan Suara'}
            >
              {muted ? <VolumeX className="h-4 w-4 text-slate-400" /> : <Volume2 className="h-4 w-4 text-orange-300" />}
            </button>
            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-sky-300 transition hover:bg-slate-800"
              title="Panduan Duel"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused(true)}
              className="rounded-lg border border-slate-700 bg-slate-900/90 p-1.5 text-slate-200 transition hover:bg-slate-800"
              title="Pause (Esc / P)"
            >
              <Pause className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Bar Status Ringkas: Feedback Singkat, Misi Tantangan, & Focus Mode (disembunyikan di layar landscape sangat pendek agar arena maksimal) */}
      <div className="compact-landscape-hide mx-auto mt-1 flex w-full max-w-4xl flex-wrap items-center justify-center gap-1 px-2.5 sm:gap-1.5 sm:px-4">
        <div className={`max-w-full sm:max-w-md truncate rounded-full border px-2.5 py-0.5 text-center text-[10px] sm:text-[11px] font-semibold backdrop-blur-sm ${feedbackColor}`}>
          {hud.feedback}
        </div>
        <div
          className={`rounded-full border px-2 py-0.5 text-[9px] sm:px-2.5 sm:text-[10px] font-bold transition ${
            hud.challengeDone
              ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200'
              : 'border-amber-400/40 bg-slate-900/80 text-amber-200/90'
          }`}
          title={`Bonus +${challenge.bonusCoins} Koin jika tercapai`}
        >
          {hud.challengeDone ? '✓ ' : '★ '}
          Misi: {challenge.label} (+{challenge.bonusCoins})
        </div>
        {hud.focusActive && (
          <div className="animate-pulse rounded-full border border-yellow-300/80 bg-amber-500/25 px-2 py-0.5 text-[9px] sm:px-2.5 sm:text-[10px] font-black text-yellow-200 shadow-[0_0_12px_rgba(250,204,21,0.5)]">
            ★ FOCUS (+50%)
          </div>
        )}
      </div>

      {/* HTML5 Canvas Arena */}
      <div className="relative mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center overflow-hidden px-2 py-1 sm:px-3 sm:py-1.5">
        <canvas
          ref={canvasRef}
          width={800}
          height={360}
          className="h-full max-h-full w-auto max-w-full rounded-xl sm:rounded-2xl border border-[#CBD5E1]/30 bg-slate-900 shadow-2xl object-contain"
        />
      </div>

      {/* Kontrol Item Taktis + Aksi Utama (Touch-First untuk HP Landscape) */}
      <footer className="compact-landscape-hud mx-auto w-full max-w-4xl px-2.5 pb-2 sm:px-4 sm:pb-3">
        <div className="compact-landscape-itembar mb-1.5 sm:mb-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5 truncate">
            {hasSupport ? (
              <span>
                ⚡ TAG-TEAM ({partnerName}): <strong className="text-[#F43F5E]">{hud.supportCharge}%</strong>
              </span>
            ) : (
              <span className="truncate text-sky-300 font-semibold">
                {supportNote || 'Duel Solo • Skill Aktif Brian'}
              </span>
            )}
          </div>

          {/* Slot Skill Aktif Brian [Q] + Item Taktis [1] [2] [3] */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {unlockedActiveSkills.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const idx = unlockedActiveSkills.indexOf(selectedSkillId);
                  setSelectedSkillId(unlockedActiveSkills[(idx + 1) % unlockedActiveSkills.length]);
                }}
                className="rounded-lg border border-slate-600 bg-slate-900 px-1.5 py-1 text-[10px] font-bold text-slate-300 hover:border-amber-400 hover:text-amber-200"
                title="Ganti Skill Aktif Brian"
              >
                ⇄
              </button>
            )}
            <button
              type="button"
              disabled={hud.activeSkillCd > 0}
              onClick={handleActiveSkill}
              className={`flex items-center gap-1 rounded-lg sm:rounded-xl border px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-extrabold transition active:scale-95 ${
                hud.activeSkillCd > 0
                  ? 'cursor-not-allowed border-slate-700 bg-slate-900 text-slate-500'
                  : selectedSkillId === 'sabetan_kilat'
                  ? 'border-amber-400 bg-amber-500/25 text-amber-100 shadow-sm shadow-amber-900/40 hover:bg-amber-500/40'
                  : 'border-sky-400 bg-sky-500/25 text-sky-100 shadow-sm shadow-sky-900/40 hover:bg-sky-500/40'
              }`}
              title={`[Q] ${activeSkillCfg.name}: ${activeSkillCfg.desc}`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>
                {hud.activeSkillCd > 0 ? `${activeSkillCfg.shortName} (${hud.activeSkillCd}s)` : activeSkillCfg.shortName}
              </span>
              <span className="hidden rounded bg-slate-950/60 px-1 text-[9px] opacity-80 sm:inline">Q</span>
            </button>
            <button
              type="button"
              disabled={items.isotonic <= 0}
              onClick={() => handleUseItem('isotonic')}
              className={`flex items-center gap-1 rounded-lg sm:rounded-xl border px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold transition active:scale-95 ${
                items.isotonic > 0
                  ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/30'
                  : 'cursor-not-allowed border-slate-800 bg-slate-900 text-slate-600'
              }`}
              title="[1] Minuman Isotonik (+30 HP)"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Isotonik ({items.isotonic})</span>
              <span className="hidden rounded bg-slate-950/60 px-1 text-[9px] text-emerald-300/80 sm:inline">1</span>
            </button>
            <button
              type="button"
              disabled={items.chalk <= 0}
              onClick={() => handleUseItem('chalk')}
              className={`flex items-center gap-1 rounded-lg sm:rounded-xl border px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold transition active:scale-95 ${
                items.chalk > 0
                  ? 'border-amber-400/60 bg-amber-500/15 text-amber-200 hover:bg-amber-500/30'
                  : 'cursor-not-allowed border-slate-800 bg-slate-900 text-slate-600'
              }`}
              title="[2] Kapur Silat (+50% Counter DMG 6s)"
            >
              <Flame className="h-3.5 w-3.5" />
              <span>Kapur ({items.chalk})</span>
              <span className="hidden rounded bg-slate-950/60 px-1 text-[9px] text-amber-300/80 sm:inline">2</span>
            </button>
            <button
              type="button"
              disabled={items.flash <= 0}
              onClick={() => handleUseItem('flash')}
              className={`flex items-center gap-1 rounded-lg sm:rounded-xl border px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-bold transition active:scale-95 ${
                items.flash > 0
                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-200 hover:bg-sky-500/30'
                  : 'cursor-not-allowed border-slate-800 bg-slate-900 text-slate-600'
              }`}
              title="[3] Bom Kapur (Batalkan serangan & Stun)"
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Bom ({items.flash})</span>
              <span className="hidden rounded bg-slate-950/60 px-1 text-[9px] text-sky-300/80 sm:inline">3</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
          <ActionButton
            onClick={handleStrike}
            label={hud.postureBroken ? 'JURUS!' : 'Strike'}
            hotkey="A"
            icon={hud.postureBroken ? <Flame className="h-5 w-5" /> : <Swords className="h-5 w-5" />}
            styleClass={
              hud.postureBroken
                ? 'animate-pulse border-yellow-300 bg-gradient-to-r from-amber-500/40 via-yellow-400/40 to-amber-500/40 text-yellow-100 shadow-[0_0_18px_rgba(250,204,21,0.55)] hover:brightness-110'
                : 'border-amber-400/60 bg-amber-500/20 text-amber-200 hover:bg-amber-500/35'
            }
          />
          <ActionButton
            onClick={handleParry}
            label="Parry"
            hotkey="S"
            icon={<Shield className="h-5 w-5" />}
            styleClass="border-[#10B981]/80 bg-[#10B981]/25 text-emerald-200 hover:bg-[#10B981]/40"
          />
          <ActionButton
            onClick={handleDodge}
            label="Dodge"
            hotkey="D"
            icon={<Wind className="h-5 w-5" />}
            styleClass="border-sky-400/60 bg-sky-500/20 text-sky-200 hover:bg-sky-500/35"
          />
          <button
            type="button"
            disabled={hasSupport ? hud.supportCharge < 100 : hud.activeSkillCd > 0}
            onClick={hasSupport ? handleSupport : handleActiveSkill}
            className={`compact-landscape-btn relative flex flex-col items-center justify-center gap-0.5 sm:gap-1 rounded-xl sm:rounded-2xl border-2 py-2.5 sm:py-3 text-[11px] sm:text-xs font-bold transition active:scale-95 ${
              !hasSupport
                ? hud.activeSkillCd > 0
                  ? 'cursor-not-allowed border-slate-700 bg-slate-900/70 text-slate-500'
                  : 'border-sky-400/80 bg-sky-500/25 text-sky-100 hover:bg-sky-500/40'
                : hud.supportCharge >= 100
                ? 'animate-pulse border-[#F43F5E] bg-[#F43F5E]/30 text-rose-100 shadow-lg shadow-rose-900/40 hover:bg-[#F43F5E]/45'
                : 'cursor-not-allowed border-slate-700 bg-slate-900/70 text-slate-500'
            }`}
            title={
              hasSupport
                ? `[W] ⚡ TAG-TEAM! ${partnerName}`
                : `[Q] Skill Aktif Brian: ${activeSkillCfg.name}`
            }
          >
            <span className="absolute right-2 top-1.5 hidden rounded bg-slate-950/60 px-1.5 py-0.5 text-[9px] font-mono opacity-75 sm:inline">
              {hasSupport ? 'W' : 'Q'}
            </span>
            {!hasSupport ? (
              <Zap className="h-5 w-5" />
            ) : supportPartner === 'nadia' ? (
              <Sparkles className="h-5 w-5" />
            ) : (
              <Heart className="h-5 w-5" />
            )}
            <span>
              {hasSupport
                ? `⚡ TAG-TEAM!`
                : hud.activeSkillCd > 0
                ? `${hud.activeSkillCd}s`
                : activeSkillCfg.shortName}
            </span>
          </button>
        </div>
      </footer>

      {/* Modal Final Clash QTE (Chapter 3 Final Boss: Damar Wijaya) */}
      {finalClashActive && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 p-4 text-center backdrop-blur-md">
          <p className="text-xs font-black tracking-[0.3em] text-amber-300 uppercase animate-pulse">
            ★ BEL TERAKHIR • JANJI NUSANTARA ★
          </p>
          <h3 className="mt-2 bg-gradient-to-r from-amber-200 via-white to-rose-300 bg-clip-text text-2xl sm:text-4xl font-black text-transparent">
            ⚡ FINAL CLASH!
          </h3>
          <p className="mt-2 max-w-md text-xs sm:text-sm text-slate-200">
            Damar Wijaya melancarkan jurus terlarang terakhirnya! Klik tombol di bawah ini untuk melepaskan <strong>Tangkisan Nusantara Pamungkas</strong>!
          </p>
          <button
            type="button"
            onClick={() => {
              setFinalClashActive(false);
              const sim = simRef.current;
              triggerCinematicKo(sim, 'FINAL CLASH • JANJI NUSANTARA');
            }}
            className="mt-6 animate-bounce rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 px-8 py-4 text-base sm:text-lg font-black text-slate-950 shadow-[0_0_35px_rgba(251,191,36,0.75)] transition hover:scale-105 active:scale-95"
          >
            ⚡ TANGKISAN NUSANTARA!
          </button>
        </div>
      )}

      {/* Modal Pause */}
      {isPaused && !isGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xs rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 p-5 text-center shadow-2xl">
            <h3 className="text-lg font-extrabold text-white">Pertarungan Dijeda</h3>
            <p className="mt-1 text-xs text-slate-400">{enemyName}</p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setIsPaused(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <Play className="h-4 w-4 fill-current" />
                Lanjutkan Duel
              </button>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  Ulangi Duel
                </button>
              )}
              {onOpenSettings && (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="flex items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-500/25"
                >
                  <Settings className="h-4 w-4" />
                  Pengaturan Aplikasi
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/25"
              >
                <HelpCircle className="h-4 w-4" />
                Panduan Timing &amp; Parry
              </button>
              {onExitToMenu && (
                <button
                  type="button"
                  onClick={onExitToMenu}
                  className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/25"
                >
                  <Home className="h-4 w-4" />
                  Keluar ke Menu
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Tutorial Duel */}
      {isGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 p-5 sm:p-6 shadow-2xl">
            <h3 className="text-lg font-extrabold text-white">Panduan Pertarungan Pencak Silat</h3>
            <p className="mt-1 text-xs text-slate-400">Kuasai ritme tangkisan untuk mengalahkan lawan!</p>

            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-200">
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                <strong className="text-emerald-300">1. BLOCK / PERFECT PARRY (Tombol S / Spasi)</strong>
                <p className="mt-0.5 text-slate-300">
                  Tekan di <strong>zona hijau</strong> untuk <em>BLOCK</em> (damage ditahan, tetap kena chip damage kecil ~25%). Tekan tepat di <strong className="text-amber-300">zona EMAS</strong> untuk <strong>PERFECT PARRY</strong> (0 DMG + musuh <em>STUNNED</em>)!
                </p>
              </div>
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
                <strong className="text-rose-300">2. DODGE / PERFECT DODGE (Tombol D / Panah Kanan)</strong>
                <p className="mt-0.5 text-slate-300">
                  Serangan berat (<strong>zona merah</strong>) tidak bisa ditangkis! Tekan di zona merah untuk menghindar aman, atau tepat di <strong className="text-amber-300">zona EMAS</strong> untuk <strong>PERFECT DODGE</strong> (musuh <em>STUNNED</em>)!
                </p>
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
                <strong className="text-amber-300">3. KUDA-KUDA (POSTURE) &amp; JURUS PAMUNGKAS (Tombol A)</strong>
                <p className="mt-0.5 text-slate-300">
                  Isi bar <strong>Kuda-Kuda (Posture)</strong> musuh lewat Perfect Parry/Dodge &amp; Counter sebelum pulih kembali! Saat penuh (<em>PECAH</em>), tekan <strong>A</strong> untuk melancarkan <strong>Jurus Pamungkas</strong>! Jika HP musuh ≤ 22%, Perfect Parry/Dodge langsung memicu <strong>Cinematic KO</strong>!
                </p>
              </div>
              <div className="rounded-xl border border-pink-500/40 bg-pink-500/10 p-3">
                <strong className="text-pink-300">4. SUPPORT (Tombol W / Panah Atas)</strong>
                <p className="mt-0.5 text-slate-300">Saat bar 100%, panggil <strong>{partnerName}</strong> untuk membantu di arena.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsGuideOpen(false);
                setIsPaused(false);
              }}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-500"
            >
              <Swords className="h-4 w-4" />
              Siap Bertarung!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function HpBar({ label, current, max, color, alignRight = false }) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100));
  return (
    <div className={`min-w-0 flex-1 ${alignRight ? 'text-right' : 'text-left'}`}>
      <div className="mb-1 flex items-center justify-between gap-1.5 text-[11px] sm:text-xs font-bold text-amber-50">
        {!alignRight && <span className="font-display truncate uppercase tracking-wider">{label}</span>}
        <span className="font-display shrink-0 text-amber-200/90">{current}/{max}</span>
        {alignRight && <span className="font-display truncate uppercase tracking-wider">{label}</span>}
      </div>
      <div
        className={`relative h-3 sm:h-3.5 w-full overflow-hidden border border-amber-200/35 bg-[#120A14] shadow-inner ${
          alignRight ? 'skew-x-12' : '-skew-x-12'
        }`}
      >
        <div
          className={`h-full transition-all duration-200 ${color}`}
          style={{ width: `${pct}%`, marginLeft: alignRight ? 'auto' : 0 }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/30" />
      </div>
    </div>
  );
}

function ActionButton({ onClick, label, hotkey, icon, styleClass }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`compact-landscape-btn font-display relative flex flex-col items-center justify-center gap-0.5 sm:gap-1 rounded-xl border-2 py-2.5 sm:py-3 text-[11px] sm:text-xs font-extrabold tracking-wider uppercase shadow-lg transition hover:brightness-110 active:scale-95 ${styleClass}`}
    >
      <span className="pointer-events-none absolute right-1.5 top-1 hidden rounded bg-black/50 px-1.5 py-0.5 text-[9px] font-mono opacity-80 sm:inline">
        {hotkey}
      </span>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function drawImageCover(ctx, img, w, h) {
  const imgRatio = img.width / img.height;
  const canvasRatio = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > canvasRatio) {
    sw = img.height * canvasRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / canvasRatio;
    sy = (img.height - sh) * 0.62; // Fokus ke gerbang & lantai lapangan
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
}

function drawFighterSprite(ctx, img, x, groundY, targetHeight, flipX, state, t, glowColor = null) {
  const aspect = img.width / Math.max(1, img.height);
  const drawH = targetHeight;
  const drawW = drawH * aspect;

  const bob = state === 'idle' ? Math.sin(t * 4.5) * 3 : 0;
  const stunShake = state === 'stunned' ? Math.sin(t * 24) * 3 : 0;

  ctx.save();
  ctx.translate(x + stunShake, groundY + bob);
  if (flipX) {
    ctx.scale(-1, 1);
  }

  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 18;
  }

  ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
  ctx.restore();

  if (state === 'stunned') {
    ctx.save();
    ctx.fillStyle = '#FACC15';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.9)';
    ctx.strokeText('★ ★', x + stunShake, groundY - drawH - 10);
    ctx.fillText('★ ★', x + stunShake, groundY - drawH - 10);
    ctx.restore();
  }
}

function drawArena(ctx, w, h, sim, t, bgImg, sprites = {}) {
  ctx.save();
  if (sim.shakeTimer > 0 && !sim.reduceShake) {
    const capped = Math.min(4.5, sim.shakeIntensity);
    ctx.translate((Math.random() - 0.5) * capped * 1.4, (Math.random() - 0.5) * capped * 1.4);
  }

  // Background Gerbang Senja proporsional (tanpa gepeng/stretched)
  if (bgImg) {
    drawImageCover(ctx, bgImg, w, h);
    ctx.fillStyle = sim.enraged ? 'rgba(127, 29, 29, 0.55)' : 'rgba(15, 23, 42, 0.28)';
    ctx.fillRect(0, 0, w, h);
  } else {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    if (sim.enraged) {
      bg.addColorStop(0, '#450A0A');
      bg.addColorStop(0.55, '#991B1B');
      bg.addColorStop(1, '#DC2626');
    } else {
      bg.addColorStop(0, '#1E1B4B');
      bg.addColorStop(0.65, '#9A3412');
      bg.addColorStop(1, '#F97316');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }

  // Gradasi lantai menyatu halus (bukan blok hitam kaku)
  const floorGrad = ctx.createLinearGradient(0, h - 100, 0, h);
  floorGrad.addColorStop(0, 'rgba(9, 13, 22, 0)');
  floorGrad.addColorStop(0.35, 'rgba(9, 13, 22, 0.72)');
  floorGrad.addColorStop(1, 'rgba(2, 6, 23, 0.96)');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, h - 100, w, 100);

  const py = h - 46;

  // Afterimage Trail (Brian Dodge/Jurus & Salsa Twin Jurus)
  sim.afterimages.forEach((a) => {
    const resolvedKey = a.spriteKey || (a.state === 'dodge' ? 'brian-dodge' : 'brian-strike');
    const trailSprite = sprites[resolvedKey];
    const isSalsaTrail = resolvedKey === 'salsa-kick';
    ctx.save();
    ctx.globalAlpha = a.alpha;
    if (trailSprite) {
      drawFighterSprite(
        ctx,
        trailSprite,
        a.x,
        isSalsaTrail ? py - 34 : py,
        isSalsaTrail ? 136 : 176,
        !isSalsaTrail && a.state !== 'dodge',
        a.state,
        t,
        a.color
      );
    } else {
      drawFighterSilhouette(ctx, a.x, a.y, a.dir, a.state, a.color, a.color, t, 1, false);
    }
    ctx.restore();
  });

  let px = 225;
  if (sim.playerState === 'strike') px += 72;
  if (sim.playerState === 'jurus' || sim.playerState === 'finisher') px += 105;
  if (sim.playerState === 'dodge') px -= 62;
  if (sim.playerState === 'hurt') px -= 24;

  // Bayangan pijakan Brian
  ctx.fillStyle = 'rgba(2, 6, 23, 0.58)';
  ctx.beginPath();
  ctx.ellipse(px, py + 2, 42, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  if (sim.playerState === 'parry') {
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.9)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px + 28, py - 95, 66, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.stroke();
  } else if (sim.playerState === 'strike') {
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(px + 46, py - 106, 52, -Math.PI * 0.35, Math.PI * 0.25);
    ctx.stroke();
  }

  // Render Sprite 2D Anime Brian (fallback ke siluet jika belum selesai load)
  const brianSpriteKey =
    sim.playerState === 'finisher'
      ? 'brian-finisher'
      : sim.playerState === 'jurus'
      ? 'brian-jurus'
      : sim.playerState === 'strike'
      ? 'brian-strike'
      : sim.playerState === 'parry'
      ? 'brian-parry'
      : sim.playerState === 'dodge'
      ? 'brian-dodge'
      : sim.playerState === 'hurt'
      ? 'brian-hurt'
      : 'brian-idle';
  const brianImg = sprites[brianSpriteKey] || sprites['brian-idle'];
  if (brianImg) {
    // parry, dodge, jurus, & finisher sudah menghadap kanan (flipX=false); idle/strike/hurt di-flip ke kanan
    const brianFlip =
      sim.playerState !== 'parry' &&
      sim.playerState !== 'dodge' &&
      sim.playerState !== 'jurus' &&
      sim.playerState !== 'finisher';
    const brianHeight =
      sim.playerState === 'finisher'
        ? 196
        : sim.playerState === 'jurus'
        ? 174
        : sim.playerState === 'parry' || sim.playerState === 'dodge'
        ? 174
        : 190;
    const brianGlow =
      sim.playerState === 'finisher' || sim.playerState === 'jurus'
        ? 'rgba(56, 189, 248, 0.85)'
        : sim.focusBuffTimer > 0
        ? 'rgba(250, 204, 21, 0.7)'
        : sim.playerState === 'parry'
        ? 'rgba(16, 185, 129, 0.65)'
        : null;
    drawFighterSprite(ctx, brianImg, px, py, brianHeight, brianFlip, sim.playerState, t, brianGlow);
  } else {
    drawFighterSilhouette(ctx, px, py - 24, 1, sim.playerState, '#090D16', '#38BDF8', t, 1, sim.combo % 2 === 1);
  }

  // Sprite Partner Tag-Team: Nadia (Shutter Flash), Salsa (Twin Jurus), Raka (Iron Fist)
  if (sim.nadiaAnimTimer > 0) {
    const nx = 140 + (0.65 - sim.nadiaAnimTimer) * 95;
    const nadiaImg = sprites['nadia-shutter'];
    if (nadiaImg) {
      drawFighterSprite(ctx, nadiaImg, nx, py - 10, 172, false, 'strike', t, 'rgba(129, 140, 248, 0.9)');
    }
  }
  if (sim.salsaAnimTimer > 0) {
    const sx = 475 - sim.salsaAnimTimer * 190;
    const salsaImg = sprites['salsa-kick'];
    if (salsaImg) {
      drawFighterSprite(ctx, salsaImg, sx, py - 34, 152, false, 'strike', t, 'rgba(251, 146, 60, 0.85)');
    } else {
      drawFighterSilhouette(ctx, sx, py - 42, 1, 'strike', '#090D16', '#FB923C', t, 0.94, true);
    }
  }
  if (sim.rakaAnimTimer > 0) {
    const rx = 450 - sim.rakaAnimTimer * 180;
    const rakaImg = sprites['raka-ironfist'];
    if (rakaImg) {
      drawFighterSprite(ctx, rakaImg, rx, py - 6, 186, false, 'strike', t, 'rgba(239, 68, 68, 0.9)');
    }
  }

  // Posisi & Gaya Gerak Musuh
  let ex = 575;
  if (sim.cfg.style === 'striker') ex += Math.sin(t * 7) * 26;
  else if (sim.cfg.style === 'miniboss') ex += Math.sin(t * 6.5) * 22;
  else if (sim.cfg.style === 'bruiser') ex -= 14;
  else if (sim.cfg.style === 'boss') ex += Math.sin(t * 4) * 14;

  if (sim.enemyState === 'windup') ex += sim.cfg.style === 'striker' || sim.cfg.style === 'miniboss' ? -22 : 18;
  if (sim.enemyState === 'strike') ex -= 115; // Musuh maju melancarkan pukulan!
  if (sim.enemyState === 'hurt' || sim.enemyState === 'dodge') ex += 26;

  // Bayangan pijakan Musuh
  ctx.fillStyle = 'rgba(2, 6, 23, 0.58)';
  ctx.beginPath();
  ctx.ellipse(ex, py + 2, 44 * sim.cfg.scale, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Efek ayunan pukulan musuh
  if (sim.enemyState === 'strike') {
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(ex - 48, py - 102, 54, Math.PI * 0.75, Math.PI * 1.35);
    ctx.stroke();
  }

  // Render Sprite 2D Anime Musuh (Brawler / Striker / Mini Boss / Algojo / Raka)
  // Khusus Raka: di Fase 1 & 2 jaket tetap terpakai konsisten (windup pakai stance berjaket);
  // baru di Fase 3 (Enrage) Raka melempar jaketnya!
  const isRakaPreEnrage = sim.cfg.style === 'boss' && !sim.enraged;
  const enemySpriteKey =
    sim.enemyState === 'strike'
      ? 'enemy-strike'
      : sim.enemyState === 'windup'
      ? isRakaPreEnrage
        ? 'enemy-idle'
        : 'enemy-windup'
      : sim.enemyState === 'hurt' || sim.enemyState === 'stunned'
      ? 'enemy-hurt'
      : sim.enraged && sprites['enemy-enrage']
      ? 'enemy-enrage'
      : 'enemy-idle';
  const enemyImg = sprites[enemySpriteKey] || sprites['enemy-idle'];
  if (enemyImg) {
    // Flip windup Raka (Fase 3), Striker, Mini Boss, & Algojo agar kepalan/lutut mengarah ke kiri (ke arah Brian)
    const enemyFlip =
      enemySpriteKey === 'enemy-windup' &&
      (sim.cfg.style === 'boss' ||
        sim.cfg.style === 'striker' ||
        sim.cfg.style === 'miniboss' ||
        sim.cfg.style === 'bruiser');
    const enemyGlow =
      sim.postureBroken
        ? 'rgba(250, 204, 21, 0.9)'
        : sim.activeAttack?.type === 'heavy'
        ? 'rgba(239, 68, 68, 0.9)'
        : sim.activeAttack?.isFeint
        ? 'rgba(192, 132, 252, 0.9)'
        : sim.enraged
        ? 'rgba(244, 63, 94, 0.75)'
        : isRakaPreEnrage && sim.enemyState === 'windup'
        ? 'rgba(168, 85, 247, 0.75)'
        : null;
    const isWideRakaPose =
      sim.cfg.style === 'boss' &&
      (enemySpriteKey === 'enemy-strike' || enemySpriteKey === 'enemy-enrage' || enemySpriteKey === 'enemy-hurt');
    const enemyHeight = 192 * sim.cfg.scale * (isWideRakaPose ? 0.92 : 1);

    // Bayangan ganda tipuan (ghost flicker) saat musuh berhenti mendadak di tengah FEINT!
    if (sim.activeAttack?.feintPaused) {
      const jitter = Math.sin(t * 55) * 14;
      ctx.save();
      ctx.globalAlpha = 0.42;
      drawFighterSprite(
        ctx,
        enemyImg,
        ex + jitter,
        py,
        enemyHeight,
        enemyFlip,
        sim.enemyState,
        t,
        'rgba(192, 132, 252, 0.95)'
      );
      ctx.restore();
    }

    drawFighterSprite(
      ctx,
      enemyImg,
      ex,
      py,
      enemyHeight,
      enemyFlip,
      sim.enemyState,
      t,
      enemyGlow
    );
  } else {
    drawFighterSilhouette(
      ctx,
      ex,
      py - 24,
      -1 * sim.cfg.scale,
      sim.enemyState,
      '#090D16',
      sim.activeAttack?.type === 'heavy' ? '#EF4444' : sim.enraged ? '#FB7185' : sim.cfg.accent,
      t,
      sim.cfg.scale,
      false
    );
  }

  // === EFEK TELEGRAPH LANGSUNG DI TUBUH MUSUH (Tanpa Harus Baca Teks Atas) ===
  const headY = py - 196 * sim.cfg.scale;

  // 1. Telegraph SERANGAN BERAT (Merah / Unblockable): Kilatan Bintang Merah + Cincin Bahaya + Badge ⚠ DODGE!
  if (sim.activeAttack && sim.activeAttack.type === 'heavy') {
    const pulse = 0.75 + Math.sin(t * 22) * 0.25;
    ctx.save();
    // Cincin bahaya berdenyut di tubuh musuh
    ctx.strokeStyle = `rgba(239, 68, 68, ${0.55 * pulse})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ex - 10, py - 110, 44 + Math.sin(t * 18) * 6, 0, Math.PI * 2);
    ctx.stroke();

    // Kilatan bintang 4-sisi (Sekiro-style danger glint) di depan tangan/wajah musuh
    const gx = ex - 22;
    const gy = py - 135;
    const gSize = 20 + Math.sin(t * 28) * 6;
    ctx.fillStyle = '#FEE2E2';
    ctx.shadowColor = '#EF4444';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gSize);
    ctx.lineTo(gx + gSize * 0.24, gy - gSize * 0.24);
    ctx.lineTo(gx + gSize, gy);
    ctx.lineTo(gx + gSize * 0.24, gy + gSize * 0.24);
    ctx.lineTo(gx, gy + gSize);
    ctx.lineTo(gx - gSize * 0.24, gy + gSize * 0.24);
    ctx.lineTo(gx - gSize, gy);
    ctx.lineTo(gx - gSize * 0.24, gy - gSize * 0.24);
    ctx.closePath();
    ctx.fill();

    // Badge peringatan tegas tepat di atas kepala musuh
    ctx.shadowBlur = 8;
    ctx.font = '900 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(127, 29, 29, 0.92)';
    ctx.strokeStyle = '#FCA5A5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(ex - 48, headY - 12, 96, 24, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF2F2';
    ctx.fillText('⚠ DODGE!', ex, headY + 4);
    ctx.restore();
  }

  // 2. Telegraph FEINT (Tipuan Ritme): Aura Kilat Ungu + Badge ⚡ FEINT?! di atas kepala musuh
  if (sim.activeAttack && sim.activeAttack.isFeint) {
    const isPausedFeint = sim.activeAttack.feintPaused;
    const pulse = 0.75 + Math.sin(t * 26) * 0.25;
    ctx.save();
    // Garis petir/kilat kecil di sekitar bahu musuh saat tipuan
    ctx.strokeStyle = isPausedFeint ? '#E9D5FF' : `rgba(192, 132, 252, ${0.75 * pulse})`;
    ctx.lineWidth = isPausedFeint ? 3 : 2;
    ctx.shadowColor = '#A855F7';
    ctx.shadowBlur = isPausedFeint ? 16 : 8;
    ctx.beginPath();
    ctx.moveTo(ex - 44, py - 150);
    ctx.lineTo(ex - 32, py - 134);
    ctx.lineTo(ex - 40, py - 126);
    ctx.lineTo(ex - 26, py - 110);
    ctx.stroke();

    // Badge FEINT di atas kepala musuh
    const badgeW = isPausedFeint ? 104 : 88;
    ctx.font = '900 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = isPausedFeint ? 'rgba(88, 28, 135, 0.96)' : 'rgba(59, 7, 100, 0.88)';
    ctx.strokeStyle = isPausedFeint ? '#F5D0FE' : '#C084FC';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(ex - badgeW / 2, headY - 12, badgeW, 24, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isPausedFeint ? '#FEF08A' : '#F3E8FF';
    ctx.fillText(isPausedFeint ? '⚡ TAHAN! ?!' : '⚡ FEINT', ex, headY + 4);
    ctx.restore();
  }

  // 3. Indikator STUNNED (Bintang Pusing Berputar) & POSTURE BREAK (Target Emas Pamungkas!)
  if (sim.stunTimer > 0 && !sim.finished) {
    ctx.save();
    for (let i = 0; i < 3; i += 1) {
      const angle = t * 5.2 + (i * Math.PI * 2) / 3;
      const sx = ex + Math.cos(angle) * 32;
      const sy = headY + 8 + Math.sin(angle) * 8;
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = sim.postureBroken ? '#FEF08A' : '#FACC15';
      ctx.shadowColor = '#F59E0B';
      ctx.shadowBlur = 8;
      ctx.fillText('✦', sx, sy);
    }

    if (sim.postureBroken) {
      // Cincin target emas berkedip di dada musuh + tombol instruksi [A] PAMUNGKAS!
      const rPulse = 26 + Math.sin(t * 16) * 5;
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#FACC15';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(ex, py - 108, rPulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = '900 12px sans-serif';
      ctx.fillStyle = 'rgba(120, 53, 15, 0.95)';
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ex - 64, headY - 22, 128, 24, 999);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.fillText('★ PAMUNGKAS [A]!', ex, headY - 6);
    }
    ctx.restore();
  }

  // Indikator Timing Bar (Outer: Hijau=BLOCK / Merah=DODGE, Inner: EMAS=PERFECT)
  if (sim.activeAttack) {
    const barW = 380;
    const barH = 20;
    const bx = (w - barW) / 2;
    const by = 34;
    const isHeavy = sim.activeAttack.type === 'heavy';
    const isFeint = sim.activeAttack.isFeint;
    const isFeintPaused = sim.activeAttack.feintPaused;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = isHeavy ? '#EF4444' : isFeint ? '#C084FC' : '#CBD5E1';
    ctx.lineWidth = isHeavy || isFeint ? 2.5 : 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, barW, barH, 10);
    ctx.fill();
    ctx.stroke();

    const zones = getTimingZones(isHeavy, sim.nadiaBuffTimer > 0, sim.difficulty);

    // Zona luar (Block hijau / Dodge merah)
    const outerX = bx + barW * zones.outerStart;
    const outerW = barW * (zones.outerEnd - zones.outerStart);
    ctx.fillStyle = isHeavy ? 'rgba(239, 68, 68, 0.85)' : 'rgba(16, 185, 129, 0.85)';
    ctx.fillRect(outerX, by + 2, outerW, barH - 4);

    // Zona dalam warna EMAS (Perfect Parry / Perfect Dodge)
    const goldX = bx + barW * zones.goldStart;
    const goldW = barW * (zones.goldEnd - zones.goldStart);
    ctx.save();
    ctx.shadowColor = 'rgba(253, 224, 71, 0.95)';
    ctx.shadowBlur = 10;
    const goldGrad = ctx.createLinearGradient(goldX, by, goldX, by + barH);
    goldGrad.addColorStop(0, '#FEF08A');
    goldGrad.addColorStop(0.5, '#FACC15');
    goldGrad.addColorStop(1, '#D97706');
    ctx.fillStyle = goldGrad;
    ctx.fillRect(goldX, by + 1, goldW, barH - 2);
    ctx.restore();

    // Garis pemisah tipis emas
    ctx.strokeStyle = '#FEF9C3';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(goldX, by + 1, goldW, barH - 2);

    // Garis penanda titik jeda FEINT (55%) langsung di Timing Bar
    if (isFeint) {
      const feintX = bx + barW * 0.55;
      ctx.save();
      ctx.strokeStyle = isFeintPaused ? '#FEF08A' : '#C084FC';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(feintX, by - 2);
      ctx.lineTo(feintX, by + barH + 2);
      ctx.stroke();
      ctx.restore();
    }

    // Label tipe serangan di sisi kiri atas bar + Indikator Multi-Hit Combo
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'left';
    if (isHeavy) {
      ctx.fillStyle = '#FCA5A5';
      ctx.fillText('⚠ SERANGAN MERAH (DODGE)', bx + 4, by - 7);
    } else if (isFeint) {
      ctx.fillStyle = isFeintPaused ? '#FEF08A' : '#D8B4FE';
      ctx.fillText(isFeintPaused ? '⚡ FEINT — TAHAN!' : '⚡ TIPUAN FEINT', bx + 4, by - 7);
    }

    // Pip urutan serangan Multi-Hit Combo (misal 2-Hit / 3-Hit Tendangan Sabit)
    if (sim.activeAttack.comboQueue && sim.activeAttack.comboQueue.length > 0) {
      const totalHits = 1 + sim.activeAttack.comboQueue.length;
      ctx.fillStyle = '#FDE047';
      ctx.textAlign = 'left';
      ctx.fillText(`COMBO x${totalHits}:`, bx + 4, by + barH + 14);
      const pipTypes = [
        isHeavy ? 'heavy' : isFeint ? 'feint' : 'normal',
        ...sim.activeAttack.comboQueue.map((c) => (c.type === 'heavy' ? 'heavy' : c.isFeint ? 'feint' : 'normal')),
      ];
      pipTypes.forEach((pt, idx) => {
        const pxPip = bx + 68 + idx * 16;
        const pyPip = by + barH + 10;
        ctx.fillStyle = pt === 'heavy' ? '#EF4444' : pt === 'feint' ? '#C084FC' : '#10B981';
        ctx.beginPath();
        ctx.arc(pxPip, pyPip, idx === 0 ? 5 : 4, 0, Math.PI * 2);
        ctx.fill();
        if (idx === 0) {
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      });
    }

    // Label zona kanan (BLOCK/DODGE + PERFECT)
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = isHeavy ? '#FCA5A5' : '#6EE7B7';
    ctx.fillText(isHeavy ? 'DODGE' : 'BLOCK', outerX, by - 7);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FDE047';
    ctx.fillText('★ PERFECT', goldX + goldW / 2, by - 7);

    const cursorX =
      bx +
      Math.min(1, sim.activeAttack.progress) * barW +
      (isFeintPaused ? Math.sin(t * 60) * 3 : 0);
    ctx.save();
    if (isFeintPaused) {
      ctx.shadowColor = '#C084FC';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#E9D5FF';
    } else {
      ctx.fillStyle = '#FFFFFF';
    }
    ctx.fillRect(cursorX - 3, by - 4, 6, barH + 8);
    ctx.restore();
  }

  // Shockwave Rings
  sim.shockwaves.forEach((s) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, s.alpha);
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  // Partikel
  sim.particles.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Floating Damage & Combat Pop-up Texts
  sim.floatingTexts.forEach((ft) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, (ft.life / ft.maxLife) * 1.4));
    ctx.font = `900 ${Math.round(18 * ft.scale)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.9)';
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  });

  // Gelembung Dialog Banter di Tengah Duel
  if (sim.banter) {
    const bx = sim.banter.side === 'player' ? 230 : 570;
    const by = 92;
    ctx.save();
    ctx.font = 'bold 12px sans-serif';
    const textW = Math.max(96, ctx.measureText(sim.banter.text).width + 24);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = sim.banter.side === 'player' ? '#38BDF8' : '#FB7185';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx - textW / 2, by - 16, textW, 28, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.fillText(sim.banter.text, bx, by + 2);
    ctx.restore();
  }

  if (sim.flashAlpha > 0 && sim.flashColor) {
    ctx.fillStyle = sim.flashColor;
    ctx.globalAlpha = sim.flashAlpha;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
  }

  // Akhiri transformasi camera shake SEBELUM menggambar pita Super Flash agar teks jurus 100% tajam & tidak bergetar
  ctx.restore();

  // Indikator Viewfinder Lensa Kamera saat Nadia Shutter Flash (Slow-Mo) aktif
  if (sim.nadiaBuffTimer > 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.78)';
    ctx.lineWidth = 3;
    const pad = 14;
    const len = 24;
    // 4 sudut viewfinder kamera
    ctx.beginPath();
    ctx.moveTo(pad, pad + len); ctx.lineTo(pad, pad); ctx.lineTo(pad + len, pad);
    ctx.moveTo(w - pad - len, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + len);
    ctx.moveTo(pad, h - pad - len); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + len, h - pad);
    ctx.moveTo(w - pad - len, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - len);
    ctx.stroke();
    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = '#C7D2FE';
    ctx.textAlign = 'left';
    ctx.fillText(`● REC SLOW-MO ${sim.nadiaBuffTimer.toFixed(1)}s`, pad + 8, h - pad - 8);
    ctx.restore();
  }

  // Super Flash In-Canvas (Micro-Freeze + Pita Tipis Stabil di Atas Kepala Karakter)
  if (sim.superFlash) {
    const sf = sim.superFlash;
    const progress = 1 - sf.timer / sf.maxTimer;
    const alpha = progress < 0.12 ? progress / 0.12 : sf.timer < 0.2 ? sf.timer / 0.2 : 1;

    ctx.save();
    // Aura cahaya tipis di sekitar Brian saat micro-freeze
    if (sim.hitStopTimer > 0.05) {
      const aura = ctx.createRadialGradient(px, py - 80, 12, px, py - 80, 120);
      aura.addColorStop(0, `${sf.color}44`);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);
    }

    // Pita tipis elegan di bagian atas arena (y = 58..100), selalu bersih di atas kepala petarung
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    const bandY = 58;
    const bandH = 42;
    const bandGrad = ctx.createLinearGradient(0, bandY, w, bandY);
    bandGrad.addColorStop(0, 'rgba(2, 6, 23, 0)');
    bandGrad.addColorStop(0.2, 'rgba(2, 6, 23, 0.88)');
    bandGrad.addColorStop(0.8, 'rgba(2, 6, 23, 0.88)');
    bandGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = bandGrad;
    ctx.fillRect(0, bandY, w, bandH);

    // Garis aksen atas & bawah pita
    ctx.fillStyle = sf.color;
    ctx.fillRect(w * 0.16, bandY, w * 0.68, 2);
    ctx.fillRect(w * 0.16, bandY + bandH - 2, w * 0.68, 2);

    // Judul & Subjudul Jurus di tengah atas (stabil, tidak ikut bergetar)
    ctx.textAlign = 'center';
    ctx.font = 'italic 900 18px sans-serif';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(2, 6, 23, 0.95)';
    ctx.strokeText(sf.title, w / 2, bandY + 21);
    ctx.fillStyle = sf.color;
    ctx.fillText(sf.title, w / 2, bandY + 21);

    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(sf.subtitle, w / 2, bandY + 36);
    ctx.restore();
  }
}

function drawLimb(ctx, x1, y1, x2, y2, w1, w2) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const perp = angle + Math.PI / 2;
  const dx1 = Math.cos(perp) * (w1 / 2);
  const dy1 = Math.sin(perp) * (w1 / 2);
  const dx2 = Math.cos(perp) * (w2 / 2);
  const dy2 = Math.sin(perp) * (w2 / 2);

  ctx.beginPath();
  ctx.moveTo(x1 - dx1, y1 - dy1);
  ctx.lineTo(x1 + dx1, y1 + dy1);
  ctx.lineTo(x2 + dx2, y2 + dy2);
  ctx.lineTo(x2 - dx2, y2 - dy2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x2, y2, w2 / 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawFighterSilhouette(ctx, x, groundY, dir, state, bodyColor, accentColor, t, scaleY = 1, useKick = false) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(dir, scaleY);

  const bob = state === 'idle' ? Math.sin(t * 4.5) * 2.8 : 0;
  const sway = state === 'idle' ? Math.cos(t * 2.5) * 1.8 : 0;

  let hipX = 0;
  let hipY = -74 + bob;
  let torsoLean = 0.08;

  if (state === 'strike') {
    hipX = 12;
    hipY = -72;
    torsoLean = useKick ? -0.18 : 0.28;
  } else if (state === 'parry') {
    hipX = -4;
    hipY = -66;
    torsoLean = -0.05;
  } else if (state === 'dodge') {
    hipX = -16;
    hipY = -64;
    torsoLean = -0.34;
  } else if (state === 'windup') {
    hipX = -10;
    hipY = -72;
    torsoLean = -0.2;
  } else if (state === 'hurt') {
    hipX = -12;
    hipY = -70;
    torsoLean = -0.28;
  } else if (state === 'stunned') {
    hipX = -4 + Math.sin(t * 10) * 3;
    hipY = -65;
    torsoLean = 0.24;
  }

  const torsoLen = 54;
  const shoulderX = hipX + Math.sin(torsoLean) * torsoLen + sway;
  const shoulderY = hipY - Math.cos(torsoLean) * torsoLen;

  ctx.fillStyle = bodyColor;
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';

  let bKnee = [hipX - 18, hipY + 34];
  let bFoot = [hipX - 28, 0];
  if (state === 'strike' && !useKick) {
    bKnee = [hipX - 26, hipY + 30];
    bFoot = [hipX - 42, 0];
  } else if (state === 'dodge') {
    bKnee = [hipX - 24, hipY + 32];
    bFoot = [hipX - 36, 0];
  }
  drawLimb(ctx, hipX - 4, hipY, bKnee[0], bKnee[1], 15, 11);
  drawLimb(ctx, bKnee[0], bKnee[1], bFoot[0], bFoot[1], 11, 8);

  let bElbow = [shoulderX - 14, shoulderY + 22];
  let bHand = [shoulderX + 6, shoulderY + 18];
  if (state === 'windup') {
    bElbow = [shoulderX - 28, shoulderY + 8];
    bHand = [shoulderX - 40, shoulderY - 4];
  } else if (state === 'strike') {
    bElbow = [shoulderX - 20, shoulderY + 16];
    bHand = [shoulderX - 28, shoulderY + 26];
  } else if (state === 'parry') {
    bElbow = [shoulderX + 12, shoulderY + 16];
    bHand = [shoulderX + 20, shoulderY - 12];
  }
  drawLimb(ctx, shoulderX - 5, shoulderY + 4, bElbow[0], bElbow[1], 11, 8.5);
  drawLimb(ctx, bElbow[0], bElbow[1], bHand[0], bHand[1], 8.5, 6.5);

  ctx.beginPath();
  ctx.moveTo(shoulderX - 16, shoulderY);
  ctx.lineTo(shoulderX + 16, shoulderY);
  ctx.lineTo(hipX + 11, hipY + 4);
  ctx.lineTo(hipX - 11, hipY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const sashWave = Math.sin(t * 7) * 5;
  ctx.beginPath();
  ctx.moveTo(hipX - 6, hipY);
  ctx.quadraticCurveTo(hipX - 22, hipY + 14 + sashWave, hipX - 30, hipY + 26 + sashWave);
  ctx.lineTo(hipX - 22, hipY + 28 + sashWave);
  ctx.quadraticCurveTo(hipX - 14, hipY + 16, hipX, hipY + 4);
  ctx.closePath();
  ctx.fill();

  let fKnee = [hipX + 22, hipY + 32];
  let fFoot = [hipX + 28, 0];
  if (state === 'strike' && useKick) {
    fKnee = [hipX + 34, hipY - 10];
    fFoot = [hipX + 68, hipY - 26];
  } else if (state === 'strike') {
    fKnee = [hipX + 30, hipY + 28];
    fFoot = [hipX + 38, 0];
  } else if (state === 'parry') {
    fKnee = [hipX + 20, hipY + 28];
    fFoot = [hipX + 26, 0];
  }
  drawLimb(ctx, hipX + 5, hipY, fKnee[0], fKnee[1], 16, 11.5);
  drawLimb(ctx, fKnee[0], fKnee[1], fFoot[0], fFoot[1], 11.5, 8);

  const headX = shoulderX + Math.sin(torsoLean) * 18 + 2;
  const headY = shoulderY - 17;
  ctx.beginPath();
  ctx.arc(headX, headY, 13.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(headX - 13, headY - 3);
  ctx.lineTo(headX - 16, headY - 14);
  ctx.lineTo(headX - 4, headY - 17);
  ctx.lineTo(headX + 6, headY - 19);
  ctx.lineTo(headX + 15, headY - 10);
  ctx.lineTo(headX + 11, headY - 4);
  ctx.closePath();
  ctx.fill();

  let fElbow = [shoulderX + 18, shoulderY + 18];
  let fHand = [shoulderX + 30, shoulderY - 2];
  if (state === 'strike' && !useKick) {
    fElbow = [shoulderX + 32, shoulderY + 2];
    fHand = [shoulderX + 64, shoulderY - 2];
  } else if (state === 'strike' && useKick) {
    fElbow = [shoulderX + 14, shoulderY + 20];
    fHand = [shoulderX + 26, shoulderY + 12];
  } else if (state === 'parry') {
    fElbow = [shoulderX + 22, shoulderY + 8];
    fHand = [shoulderX + 28, shoulderY - 22];
  } else if (state === 'dodge') {
    fElbow = [shoulderX + 14, shoulderY + 16];
    fHand = [shoulderX + 24, shoulderY + 4];
  } else if (state === 'windup') {
    fElbow = [shoulderX + 10, shoulderY + 22];
    fHand = [shoulderX + 20, shoulderY + 10];
  }
  drawLimb(ctx, shoulderX + 6, shoulderY + 4, fElbow[0], fElbow[1], 11.5, 9);
  drawLimb(ctx, fElbow[0], fElbow[1], fHand[0], fHand[1], 9, 7);

  if (state === 'stunned') {
    ctx.fillStyle = '#FACC15';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★ ★', headX, headY - 24);
  }

  ctx.restore();
}
