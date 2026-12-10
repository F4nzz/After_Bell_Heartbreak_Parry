import React, { useEffect, useState } from 'react';
import { Award, Lock, Medal, Sparkles, Trophy, X, ZoomIn } from 'lucide-react';
import { ENDINGS } from '../data/storyScript';
import { CH2_ENDINGS } from '../data/chapter2Script';
import { CH3_ENDINGS } from '../data/chapter3Script';

export const ACHIEVEMENTS_LIST = [
  {
    id: 'untouchable',
    title: 'Untouchable',
    desc: 'Menangkan sebuah duel tanpa menerima damage sama sekali (Rank S).',
  },
  {
    id: 'parry_master',
    title: 'Parry Master',
    desc: 'Lakukan minimal 5x Perfect Parry dalam satu pertarungan.',
  },
  {
    id: 'dojo_master',
    title: 'Master Dojo Silat',
    desc: 'Buka seluruh 3 Upgrade Jurus Pencak Silat di Dojo.',
  },
  {
    id: 'boss_rush_champ',
    title: 'Juara Boss Rush',
    desc: 'Selesaikan seluruh 6 ronde Mode Boss Rush Trilogi (Master Silat).',
  },
  {
    id: 'ending_collector',
    title: 'Kolektor Kisah',
    desc: 'Buka minimal 3 Ending berbeda di Chapter 1.',
  },
  {
    id: 'all_rank_s',
    title: 'Master Gerbang Senja',
    desc: 'Raih Rank S pada seluruh 7 hari (Hari 1–7) di Chapter 1.',
  },
];

/**
 * Daftar 5 Ending & Medali Prestasi (Achievements) yang tersimpan di LocalStorage.
 */
export default function EndingGallery({
  unlockedEndings = [],
  achievements = [],
  bossRushBest = 0,
  endlessBest = 0,
  onClose,
}) {
  const [tab, setTab] = useState('endings'); // 'endings' | 'achievements'
  const [previewEnding, setPreviewEnding] = useState(null);
  const endingList = [
    ...Object.values(ENDINGS),
    ...Object.values(CH2_ENDINGS),
    ...Object.values(CH3_ENDINGS),
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (previewEnding) {
          setPreviewEnding(null);
        } else {
          onClose?.();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewEnding, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm">
      <div className="anime-modal-surface relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-amber-300/35 p-5 sm:p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white">Galeri Ending &amp; Medali</h2>
            <p className="text-xs text-slate-400">
              Ending: {unlockedEndings.length}/{endingList.length} • Medali: {achievements.length}/{ACHIEVEMENTS_LIST.length} • Boss Rush: {bossRushBest}/6 • Endless: {endlessBest}W
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="mb-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTab('endings')}
            className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
              tab === 'endings'
                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-white'
            }`}
          >
            <Award className="h-4 w-4" />
            Ending ({unlockedEndings.length}/{endingList.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('achievements')}
            className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
              tab === 'achievements'
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-white'
            }`}
          >
            <Medal className="h-4 w-4" />
            Medali ({achievements.length}/{ACHIEVEMENTS_LIST.length})
          </button>
        </div>

        {tab === 'endings' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {endingList.map((ending) => {
              const isUnlocked = unlockedEndings.includes(ending.id);
              const isTrueShiny = Boolean(ending.isCanon && isUnlocked);
              return (
                <div
                  key={ending.id}
                  className={`relative overflow-hidden rounded-xl border transition ${
                    isTrueShiny
                      ? 'shiny-card border-amber-300/90 bg-gradient-to-br from-amber-950/60 via-slate-950/90 to-yellow-950/40'
                      : isUnlocked
                        ? 'border-amber-400/50 bg-slate-950/80'
                        : ending.isCanon
                          ? 'border-amber-500/35 bg-slate-950/50 opacity-80'
                          : 'border-slate-800 bg-slate-950/40 opacity-70'
                  }`}
                >
                  {isUnlocked && ending.cgImage && (
                    <button
                      type="button"
                      onClick={() => setPreviewEnding(ending)}
                      className={`group relative block aspect-video w-full cursor-zoom-in overflow-hidden border-b border-slate-800 bg-slate-950 text-left focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                        isTrueShiny ? 'shiny-sheen' : ''
                      }`}
                      title="Klik untuk memperbesar ilustrasi"
                    >
                      <img
                        src={ending.cgImage}
                        alt={ending.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      {isTrueShiny && (
                        <>
                          <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-amber-200/70 bg-gradient-to-r from-amber-500/90 via-yellow-400/90 to-amber-500/90 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-slate-950 uppercase shadow-[0_0_12px_rgba(251,191,36,0.85)]">
                            <Sparkles className="h-3 w-3" />
                            True Canon
                          </span>
                          <span
                            className="shiny-sparkle pointer-events-none absolute top-2.5 left-3 text-xs text-amber-200 drop-shadow-[0_0_6px_rgba(253,224,71,1)]"
                            style={{ animationDelay: '0.2s' }}
                          >
                            ✦
                          </span>
                          <span
                            className="shiny-sparkle pointer-events-none absolute bottom-9 left-3 text-[10px] text-yellow-100 drop-shadow-[0_0_6px_rgba(253,224,71,1)]"
                            style={{ animationDelay: '1.1s' }}
                          >
                            ✦
                          </span>
                        </>
                      )}
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-slate-950/60 via-transparent to-transparent p-2 opacity-80 transition group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                          <ZoomIn className="h-3 w-3 text-amber-300" />
                          Perbesar
                        </span>
                      </div>
                    </button>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold tracking-wide uppercase ${
                          isTrueShiny ? 'shiny-text' : 'text-orange-400'
                        }`}
                      >
                        {ending.tag}
                      </span>
                      {isTrueShiny ? (
                        <Sparkles className="h-4 w-4 text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
                      ) : isUnlocked ? (
                        <Award className="h-4 w-4 text-amber-400" />
                      ) : (
                        <Lock className="h-4 w-4 text-slate-500" />
                      )}
                    </div>
                    <h3
                      className={`mt-1.5 text-sm font-bold ${
                        isTrueShiny ? 'shiny-text' : 'text-white'
                      }`}
                    >
                      {isUnlocked ? ending.title : '??? (Belum Terbuka)'}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {isUnlocked ? ending.description : ending.hint}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-2.5">
            {ACHIEVEMENTS_LIST.map((ach) => {
              const unlocked = achievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${
                    unlocked
                      ? 'border-emerald-400/60 bg-emerald-950/30'
                      : 'border-slate-800 bg-slate-950/50 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`rounded-lg p-2 ${
                        unlocked ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {unlocked ? <Trophy className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{ach.title}</h3>
                      <p className="text-xs text-slate-300">{ach.desc}</p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      unlocked ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {unlocked ? 'Terbuka' : 'Terkunci'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Popup untuk Preview CG Lebih Dekat */}
      {previewEnding && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-md"
          onClick={() => setPreviewEnding(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewEnding.title}`}
        >
          <div
            className={`relative flex max-h-[92dvh] w-full max-w-4xl flex-col items-center overflow-hidden rounded-2xl border bg-slate-900/95 shadow-2xl ${
              previewEnding.isCanon
                ? 'shiny-card border-amber-300/90'
                : 'border-amber-400/40'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              {previewEnding.isCanon && (
                <span className="pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-gradient-to-r from-amber-500/95 via-yellow-300/95 to-amber-500/95 px-3 py-1 text-[11px] font-black tracking-wider text-slate-950 uppercase shadow-[0_0_16px_rgba(251,191,36,0.9)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  True Ending • Canon
                </span>
              )}
              <button
                type="button"
                onClick={() => setPreviewEnding(null)}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-amber-400/60 hover:bg-slate-800"
                aria-label="Tutup preview gambar"
              >
                <X className="h-4 w-4" />
                Tutup
              </button>
            </div>

            <div
              className={`relative flex w-full items-center justify-center bg-slate-950 p-2 sm:p-3 ${
                previewEnding.isCanon ? 'shiny-sheen' : ''
              }`}
            >
              <img
                src={previewEnding.cgImage}
                alt={previewEnding.title}
                className="max-h-[72dvh] w-full rounded-xl object-contain"
              />
              {previewEnding.isCanon && (
                <>
                  <span
                    className="shiny-sparkle pointer-events-none absolute top-5 left-6 text-base text-amber-200 drop-shadow-[0_0_8px_rgba(253,224,71,1)]"
                    style={{ animationDelay: '0.1s' }}
                  >
                    ✦
                  </span>
                  <span
                    className="shiny-sparkle pointer-events-none absolute bottom-6 left-8 text-sm text-yellow-100 drop-shadow-[0_0_8px_rgba(253,224,71,1)]"
                    style={{ animationDelay: '0.9s' }}
                  >
                    ✦
                  </span>
                  <span
                    className="shiny-sparkle pointer-events-none absolute bottom-10 right-12 text-xs text-amber-300 drop-shadow-[0_0_8px_rgba(253,224,71,1)]"
                    style={{ animationDelay: '1.6s' }}
                  >
                    ✦
                  </span>
                </>
              )}
            </div>

            <div
              className={`w-full border-t px-5 py-3.5 text-left ${
                previewEnding.isCanon
                  ? 'border-amber-400/40 bg-gradient-to-r from-amber-950/50 via-slate-900 to-amber-950/40'
                  : 'border-slate-800 bg-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-bold tracking-wider uppercase ${
                    previewEnding.isCanon ? 'shiny-text' : 'text-orange-400'
                  }`}
                >
                  {previewEnding.tag}
                </span>
                <span className="text-slate-600">•</span>
                <h3
                  className={`text-sm sm:text-base font-bold ${
                    previewEnding.isCanon ? 'shiny-text' : 'text-white'
                  }`}
                >
                  {previewEnding.title}
                </h3>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {previewEnding.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
