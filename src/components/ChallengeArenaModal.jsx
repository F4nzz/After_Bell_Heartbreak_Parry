import React, { useState } from 'react';
import { Flame, Lock, Shield, Swords, Trophy, X, Zap } from 'lucide-react';
import CharacterPortrait from './CharacterPortrait';
import { DAY_COMBAT_ENCOUNTERS } from '../data/storyScript';
import { CH2_COMBAT_ENCOUNTERS, CH2_DAY_TITLES } from '../data/chapter2Script';
import { CH3_COMBAT_ENCOUNTERS, CH3_DAY_TITLES } from '../data/chapter3Script';
import { BRIAN_ACTIVE_SKILLS } from '../utils/saveManager';
import { DIFFICULTY_LEVELS } from '../utils/settingsManager';

const CH1_DAY_TITLES = {
  1: 'Senin: Murid Baru & Gerbang Senja',
  2: 'Selasa: Rumor di Papan Mading',
  3: 'Rabu: Serangan Kilat & Jejak Sabotase',
  4: 'Kamis: Peringatan dari Sang Ketua',
  5: 'Jumat: Badai di Lapangan Belakang',
  6: 'Sabtu: Tenang Sebelum Panggung Berdiri',
  7: 'Minggu: Lampion, Bel Sore, dan Garis Terakhir',
};

const TRILOGY_ARENA_ROSTER = {
  1: [
    {
      id: 'ch1_brawler',
      chapter: 1,
      day: 1,
      charId: 'brawler',
      name: 'Brawler Taruna Hitam',
      tag: 'Normal • 140 HP',
      desc: 'Ritme pukulan stabil untuk melatih Perfect Parry & Posture Break.',
      badge: 'border-rose-400/50 bg-rose-500/15 text-rose-200',
    },
    {
      id: 'ch1_gilang',
      chapter: 1,
      day: 4,
      charId: 'elite_striker',
      name: 'Gilang "Kapak" (Mini Boss)',
      tag: '2 Fase • Feint • 280 HP',
      desc: 'Letnan Taruna Hitam. Fase 2 melancarkan 2-Hit Combo Feint → Merah.',
      badge: 'border-amber-400/60 bg-amber-500/20 text-amber-200',
    },
    {
      id: 'ch1_guntur',
      chapter: 1,
      day: 5,
      charId: 'bruiser',
      name: 'Guntur — Kepala Algojo',
      tag: 'Berat • Unblockable • 275 HP',
      desc: 'Dominasi serangan merah berat yang wajib di-Dodge di zona emas.',
      badge: 'border-red-500/50 bg-red-500/15 text-red-200',
    },
    {
      id: 'ch1_raka',
      chapter: 1,
      day: 7,
      charId: 'raka',
      name: 'Raka Mahendra (Boss Ch. 1)',
      tag: '3 Fase + Enrage • 460 HP',
      desc: 'Ketua Taruna Hitam dengan Tendangan Sabit 3-Hit & Enrage Mode.',
      badge: 'border-purple-400/60 bg-purple-500/20 text-purple-200',
    },
  ],
  2: [
    {
      id: 'ch2_vero',
      chapter: 2,
      day: 5,
      charId: 'vero',
      name: 'Vero — Atlet Bayaran',
      tag: 'Cepat • Combo Parry',
      desc: 'Petarung cepat Rantai Malam di parkiran GOR Kota.',
      badge: 'border-red-400/50 bg-red-500/15 text-red-200',
    },
    {
      id: 'ch2_hendri',
      chapter: 2,
      day: 4,
      charId: 'hendri',
      name: 'Hendri "Kobra" (Mini Boss)',
      tag: 'Counter-Parry • 2 Fase',
      desc: 'Kapten Grappler yang menghukum spam serangan dengan Counter-Parry!',
      badge: 'border-purple-400/60 bg-purple-500/20 text-purple-200',
      hasCounterParry: true,
    },
    {
      id: 'ch2_duo',
      chapter: 2,
      day: 6,
      charId: null,
      name: 'Duo Corrupt Fighter',
      tag: '2-Wave • Berat',
      desc: 'Dua petarung bayaran Rantai Malam bergantian di jalan pulang.',
      badge: 'border-orange-400/50 bg-orange-500/15 text-orange-200',
    },
    {
      id: 'ch2_bara',
      chapter: 2,
      day: 7,
      charId: 'bara',
      name: 'Bara Kusuma (Boss Ch. 2)',
      tag: '3 Fase • Counter-Parry',
      desc: 'Ketua Sindikat Rantai Malam dengan Rantai Pukul 4-Hit & Counter-Parry.',
      badge: 'border-red-500/70 bg-red-600/25 text-red-200',
      hasCounterParry: true,
    },
  ],
  3: [
    {
      id: 'ch3_renoir',
      chapter: 3,
      day: 3,
      charId: 'renoir',
      name: 'Renoir "Bayang"',
      tag: 'Komandan • Counter-Parry',
      desc: 'Komandan intelijen Gerhana dengan serangan sunyi & Counter-Parry.',
      badge: 'border-violet-400/60 bg-violet-500/20 text-violet-200',
      hasCounterParry: true,
    },
    {
      id: 'ch3_arga',
      chapter: 3,
      day: 4,
      charId: 'arga',
      name: 'Arga (Mini Boss Ch. 3)',
      tag: '2 Fase • Counter-Parry',
      desc: 'Panglima Lapangan Gerhana di pengepungan SMK Taruna Karya.',
      badge: 'border-rose-400/60 bg-rose-500/20 text-rose-200',
      hasCounterParry: true,
    },
    {
      id: 'ch3_trio',
      chapter: 3,
      day: 6,
      charId: 'trio_gerhana',
      name: 'Trio Elit Gerhana',
      tag: '★ Sub-Boss 3-Wave',
      desc: 'Kael → Bima → Zaki! Tiga gelombang beruntun sebelum Final Boss.',
      badge: 'border-amber-400/70 bg-amber-500/25 text-amber-200',
      isTrioSubBoss: true,
    },
    {
      id: 'ch3_damar',
      chapter: 3,
      day: 7,
      charId: 'damar',
      name: 'Damar Wijaya (Final Boss)',
      tag: '3 Fase • Final Clash QTE',
      desc: 'Pendiri Aliansi Gerhana! Counter-Parry, 3 Fase & Final Clash penentu.',
      badge: 'border-amber-300/80 bg-gradient-to-r from-rose-600/30 to-amber-500/30 text-amber-100',
      hasCounterParry: true,
      hasFinalClash: true,
    },
  ],
};

const TAG_TEAM_OPTIONS = [
  { id: 'none', label: 'Solo' },
  { id: 'nadia', label: 'Nadia' },
  { id: 'salsa', label: 'Salsa' },
  { id: 'raka', label: 'Raka' },
  { id: 'both', label: 'Nadia & Salsa' },
  { id: 'triple', label: '⚡ Triple' },
];

export default function ChallengeArenaModal({
  difficulty = 'normal',
  bestRanks = {},
  unlockedEndings = [],
  defeatedEnemies = [],
  bossRushBest = 0,
  endlessBest = 0,
  bossRushTotal = 6,
  selectedPartner = 'salsa',
  selectedSkill = 'kuda_kuda_baja',
  onChangeDifficulty,
  onChangePartner,
  onChangeSkill,
  onStartPractice,
  onStartBossRush,
  onStartEndless,
  onStartStageReplay,
  onClose,
}) {
  const [tab, setTab] = useState('modes'); // 'modes' | 'records'
  const [chapterFilter, setChapterFilter] = useState(1);

  const activeDiff = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.normal;
  const roster = TRILOGY_ARENA_ROSTER[chapterFilter] || TRILOGY_ARENA_ROSTER[1];

  const chapterUnlocked = {
    1: unlockedEndings.some((id) => ['gerbang_senja_utuh', 'langkah_sendiri'].includes(id)),
    2: unlockedEndings.some((id) => ['aliansi_langit_kota', 'lensa_balik_layar', 'medali_berdua'].includes(id)),
    3: unlockedEndings.some((id) => ['setelah_bel_berbunyi', 'potret_masa_depan', 'langkah_seirama', 'jalan_sunyi'].includes(id)),
  };
  const isCurrentChapterCleared = chapterUnlocked[chapterFilter];

  const getRankKey = (ch, dayNum) => (ch === 1 ? `d_${dayNum}` : `c${ch}_d_${dayNum}`);
  const chSCount = [1, 2, 3, 4, 5, 6, 7].filter((d) => bestRanks?.[getRankKey(chapterFilter, d)] === 'S').length;
  const totalSCount = [1, 2, 3].reduce(
    (acc, ch) => acc + [1, 2, 3, 4, 5, 6, 7].filter((d) => bestRanks?.[getRankKey(ch, d)] === 'S').length,
    0
  );

  const chapterEncounters =
    chapterFilter === 3
      ? CH3_COMBAT_ENCOUNTERS
      : chapterFilter === 2
      ? CH2_COMBAT_ENCOUNTERS
      : DAY_COMBAT_ENCOUNTERS;
  const chapterTitles =
    chapterFilter === 3 ? CH3_DAY_TITLES : chapterFilter === 2 ? CH2_DAY_TITLES : CH1_DAY_TITLES;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2.5 sm:p-4 backdrop-blur-sm">
      <div className="anime-modal-surface relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-amber-300/35 shadow-2xl">
        <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-amber-200/15 px-4 py-3 sm:px-6 sm:py-3.5">
          <div>
            <h2 className="font-display text-base sm:text-xl font-bold tracking-wider text-white uppercase">
              Arena Tantangan &amp; Papan Rekor Trilogi
            </h2>
            <p className="text-[11px] sm:text-xs text-amber-200/75">
              12 Lawan Ch. 1–3 • Boss Rush • Endless Survival • Rekor Rank S ({totalSCount}/21 S)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-amber-100/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-5 space-y-3.5">
          {/* Baris Pengaturan Loadout Ringkas (Kesulitan + Tag-Team + Skill Aktif) */}
          <div className="grid gap-2.5 lg:grid-cols-3">
            {/* Tingkat Kesulitan */}
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-wider text-amber-200 uppercase">
                  Kesulitan
                </span>
                <span className={`rounded-full border px-2 py-0.5 text-[9px] font-extrabold ${activeDiff.badgeClass}`}>
                  {activeDiff.shortTag}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {Object.values(DIFFICULTY_LEVELS).map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => onChangeDifficulty(lvl.id)}
                    className={`rounded-lg border py-1 text-[10px] font-bold transition ${
                      difficulty === lvl.id
                        ? lvl.badgeClass
                        : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Partner Tag-Team */}
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-wider text-rose-300 uppercase">
                  ⚡ Mode Tag-Team
                </span>
                <span className="text-[10px] text-slate-400">Tombol [W]</span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {TAG_TEAM_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangePartner(opt.id)}
                    className={`rounded-lg border py-1 text-[10px] font-bold transition ${
                      selectedPartner === opt.id
                        ? 'border-rose-400 bg-rose-500/25 text-rose-100'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Skill Aktif Brian */}
            <div className="rounded-xl border border-white/10 bg-black/40 p-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-wider text-sky-300 uppercase">
                  <Zap className="mr-1 inline h-3 w-3" />
                  Skill Aktif Brian
                </span>
                <span className="text-[10px] text-slate-400">Tombol [Q]</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {Object.values(BRIAN_ACTIVE_SKILLS).map((sk) => (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => onChangeSkill(sk.id)}
                    className={`truncate rounded-lg border px-1.5 py-1 text-[10px] font-bold transition ${
                      selectedSkill === sk.id
                        ? 'border-sky-400 bg-sky-500/25 text-sky-100'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:text-white'
                    }`}
                    title={sk.desc}
                  >
                    {sk.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Utama + Sub-Filter Chapter */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid grid-cols-2 gap-1.5 sm:w-auto">
              <button
                type="button"
                onClick={() => setTab('modes')}
                className={`font-display flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold uppercase transition ${
                  tab === 'modes'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                    : 'border-white/10 bg-black/40 text-slate-400 hover:text-white'
                }`}
              >
                <Swords className="h-3.5 w-3.5" />
                Latihan &amp; Survival
              </button>
              <button
                type="button"
                onClick={() => setTab('records')}
                className={`font-display flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold uppercase transition ${
                  tab === 'records'
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                    : 'border-white/10 bg-black/40 text-slate-400 hover:text-white'
                }`}
              >
                <Trophy className="h-3.5 w-3.5" />
                Rekor S ({chSCount}/7)
              </button>
            </div>

            {/* Filter Chapter 1 / 2 / 3 */}
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { ch: 1, label: 'Ch. 1 Taruna' },
                { ch: 2, label: 'Ch. 2 Rantai' },
                { ch: 3, label: 'Ch. 3 Gerhana' },
              ].map((item) => (
                <button
                  key={item.ch}
                  type="button"
                  onClick={() => setChapterFilter(item.ch)}
                  className={`font-display rounded-lg border px-2.5 py-1.5 text-[11px] font-bold uppercase transition ${
                    chapterFilter === item.ch
                      ? 'border-amber-300 bg-gradient-to-r from-amber-500/25 to-orange-600/25 text-amber-100'
                      : 'border-white/10 bg-black/40 text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {tab === 'modes' ? (
            <>
              {/* Grid 4 Lawan Genap per Chapter (Terkunci hingga dikalahkan di Story Mode!) */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                {roster.map((opp) => {
                  const defeatKey = `ch${opp.chapter}_d${opp.day}`;
                  const isUnlocked = defeatedEnemies.includes(defeatKey);
                  return (
                    <button
                      key={opp.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => isUnlocked && onStartPractice(opp)}
                      className={`group flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                        isUnlocked
                          ? 'border-white/10 bg-black/45 hover:border-amber-400/70 hover:bg-white/5'
                          : 'cursor-not-allowed border-white/5 bg-black/65 opacity-75'
                      }`}
                    >
                      <div className="relative flex h-16 w-14 shrink-0 items-end justify-center overflow-hidden rounded-lg border border-white/10 bg-black/50">
                        {opp.charId ? (
                          <div className={isUnlocked ? 'h-full flex items-end' : 'h-full flex items-end brightness-0 contrast-200 opacity-70'}>
                            <CharacterPortrait
                              characterId={opp.charId}
                              expression="serious"
                              isActive={false}
                              className="h-16 w-auto"
                            />
                          </div>
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-slate-600">
                            <Swords className="h-5 w-5" />
                          </div>
                        )}
                        {!isUnlocked && (
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/80 text-amber-300">
                              <Lock className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        {isUnlocked ? (
                          <>
                            <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase ${opp.badge}`}>
                              {opp.tag}
                            </span>
                            <h3 className="font-display mt-1 truncate text-sm font-extrabold text-white group-hover:text-amber-300">
                              {opp.name}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">
                              {opp.desc}
                            </p>
                          </>
                        ) : (
                          <>
                            <span className="inline-block rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[9px] font-bold uppercase text-slate-400">
                              Terkunci 🔒
                            </span>
                            <h3 className="font-display mt-1 truncate text-sm font-extrabold text-slate-400">
                              ???
                            </h3>
                            <p className="mt-0.5 text-[11px] leading-snug text-amber-200/75">
                              Kalahkan di <strong>Chapter {opp.chapter} • Hari {opp.day}</strong> untuk membuka latihan!
                            </p>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mode Ekstrem: Boss Rush & Endless Survival */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onStartBossRush}
                  className="flex items-center justify-between gap-2 rounded-xl border-2 border-rose-500/80 bg-gradient-to-r from-rose-950/90 via-purple-950/85 to-black/90 p-3.5 text-left transition hover:border-rose-400 hover:brightness-110"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-display text-[10px] font-black tracking-wider text-rose-300 uppercase">
                        Rekor: {bossRushBest}/{bossRushTotal} Ronde
                      </span>
                      <span className="rounded bg-rose-600/40 border border-rose-400/60 px-1.5 py-0.5 text-[9px] font-black text-rose-100 uppercase">
                        MASTER SILAT
                      </span>
                    </div>
                    <h3 className="font-display mt-0.5 text-sm font-black text-white">
                      BOSS RUSH TRILOGI ({bossRushTotal} Ronde)
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Gilang → Raka → Hendri → Bara → Arga → Damar (1 Bar HP • Master Silat)!
                    </p>
                  </div>
                  <Flame className="h-6 w-6 shrink-0 text-orange-400" />
                </button>

                <button
                  type="button"
                  onClick={onStartEndless}
                  className="flex items-center justify-between gap-2 rounded-xl border-2 border-amber-400/70 bg-gradient-to-r from-amber-950/90 via-orange-950/85 to-black/90 p-3.5 text-left transition hover:border-amber-300 hover:brightness-110"
                >
                  <div>
                    <p className="font-display text-[10px] font-black tracking-wider text-amber-300 uppercase">
                      High Score: {endlessBest} Wave
                    </p>
                    <h3 className="font-display mt-0.5 text-sm font-black text-white">
                      ENDLESS SURVIVAL
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                      Gelombang tanpa batas (+18 HP &amp; +20 Koin tiap Wave)!
                    </p>
                  </div>
                  <Trophy className="h-6 w-6 shrink-0 text-amber-300" />
                </button>
              </div>
            </>
          ) : !isCurrentChapterCleared ? (
            /* Papan Rekor Terkunci jika Chapter belum diselesaikan */
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/45 px-6 py-10 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/40 bg-amber-500/15 text-amber-300">
                <Lock className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-3 text-base font-extrabold tracking-wider text-white uppercase">
                Papan Rekor Chapter {chapterFilter} Terkunci
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-300">
                Selesaikan cerita <strong>Chapter {chapterFilter}</strong> (menangkan duel Final Boss Hari ke-7) terlebih dahulu untuk membuka Papan Rekor &amp; Duel Ulang Rank S Hari 1–7!
              </p>
            </div>
          ) : (
            /* Papan Rekor Rank S per Chapter (Hari 1–7) */
            <div className="space-y-2">
              {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => {
                const enc = chapterEncounters[dayNum];
                const rank = bestRanks?.[getRankKey(chapterFilter, dayNum)] || null;
                return (
                  <div
                    key={`${chapterFilter}-${dayNum}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-[10px] font-bold tracking-wider text-amber-400 uppercase">
                        Ch. {chapterFilter} • Hari {dayNum} — {chapterTitles[dayNum]}
                      </p>
                      <p className="truncate text-xs font-bold text-white">{enc?.enemyName}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`font-display flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-black ${
                          rank === 'S'
                            ? 'border-amber-300 bg-amber-500/25 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.45)]'
                            : rank
                            ? 'border-white/20 bg-white/10 text-slate-200'
                            : 'border-white/10 bg-black/60 text-slate-600'
                        }`}
                      >
                        {rank || '—'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onStartStageReplay(chapterFilter, dayNum, enc)}
                        className="flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1.5 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/30"
                      >
                        <Shield className="h-3 w-3" />
                        Duel
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

