import React, { useEffect, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  RotateCcw,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { DIFFICULTY_LEVELS } from '../utils/settingsManager';
import { playParryClang } from '../utils/soundSynth';

const SPEED_OPTIONS = [
  { id: 'slow', label: 'Lambat' },
  { id: 'normal', label: 'Normal' },
  { id: 'fast', label: 'Cepat' },
  { id: 'instant', label: 'Instan' },
];

/**
 * Modal Pengaturan Aplikasi (Settings Apps) — Audio, Kecepatan Teks VN,
 * Layar Penuh, Efek Getar Combat, Kesulitan, & Manajemen Data Save.
 */
export default function SettingsModal({
  settings,
  muted,
  difficulty = 'normal',
  isFullscreen = false,
  onUpdateSettings,
  onToggleMute,
  onChangeDifficulty,
  onToggleFullscreen,
  onResetAllData,
  onClose,
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const activeDiff = DIFFICULTY_LEVELS[difficulty] || DIFFICULTY_LEVELS.normal;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/85 p-3 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <Settings className="h-4 w-4 text-amber-300" />
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-white">Pengaturan Aplikasi</h2>
              <p className="text-[10px] text-slate-400">After Bell: Heartbreak Parry • v1.0.0-PROD</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Tutup Pengaturan"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body (Scrollable agar aman di HP Landscape pendek) */}
        <div className="flex-1 space-y-3.5 overflow-y-auto p-4 sm:p-5">
          {/* 1. Audio & Suara */}
          <section className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-wide text-amber-300 uppercase">
                Audio &amp; Suara
              </span>
              <button
                type="button"
                onClick={onToggleMute}
                className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  muted
                    ? 'border-slate-700 bg-slate-900 text-slate-400'
                    : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                }`}
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{muted ? 'Audio Mati' : 'Audio Aktif'}</span>
              </button>
            </div>

            <div className="space-y-2.5">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                  <span>Volume Musik (BGM)</span>
                  <span className="font-bold text-amber-300">{settings.bgmVolume}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  disabled={muted}
                  value={settings.bgmVolume}
                  onChange={(e) => onUpdateSettings({ bgmVolume: Number(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-amber-400 disabled:opacity-40"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                  <span>Volume Efek Suara (SFX)</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={muted}
                      onClick={() => playParryClang()}
                      className="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-40"
                    >
                      Tes SFX
                    </button>
                    <span className="font-bold text-amber-300">{settings.sfxVolume}%</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  disabled={muted}
                  value={settings.sfxVolume}
                  onChange={(e) => onUpdateSettings({ sfxVolume: Number(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer accent-amber-400 disabled:opacity-40"
                />
              </div>
            </div>
          </section>

          {/* 2. Tampilan & Visual Novel */}
          <section className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-3">
            <span className="block text-xs font-extrabold tracking-wide text-sky-300 uppercase">
              Tampilan &amp; Visual Novel
            </span>

            {/* Kecepatan Teks Dialog */}
            <div>
              <p className="mb-1.5 text-xs text-slate-300">Kecepatan Teks Dialog</p>
              <div className="grid grid-cols-4 gap-1.5">
                {SPEED_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateSettings({ textSpeed: opt.id })}
                    className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                      settings.textSpeed === opt.id
                        ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                        : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Layar Penuh & Reduce Shake */}
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={onToggleFullscreen}
                className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-400/60"
              >
                <span className="flex items-center gap-1.5">
                  {isFullscreen ? <Minimize2 className="h-3.5 w-3.5 text-amber-300" /> : <Maximize2 className="h-3.5 w-3.5 text-amber-300" />}
                  Layar Penuh
                </span>
                <span className={`text-[10px] font-bold uppercase ${isFullscreen ? 'text-emerald-300' : 'text-slate-400'}`}>
                  {isFullscreen ? 'Aktif' : 'Mati'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUpdateSettings({ reduceShake: !settings.reduceShake })}
                className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/60"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                  Kurangi Getar
                </span>
                <span className={`text-[10px] font-bold uppercase ${settings.reduceShake ? 'text-emerald-300' : 'text-slate-400'}`}>
                  {settings.reduceShake ? 'Aktif' : 'Normal'}
                </span>
              </button>
            </div>
          </section>

          {/* 3. Gameplay & Kesulitan (4 Tingkat) */}
          <section className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-white">
                <Shield className="h-3.5 w-3.5 text-rose-400" />
                Tingkat Kesulitan Duel
              </p>
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${activeDiff.badgeClass}`}>
                {activeDiff.shortTag}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {Object.values(DIFFICULTY_LEVELS).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => onChangeDifficulty?.(lvl.id)}
                  className={`rounded-lg border py-1.5 text-[11px] font-bold transition ${
                    difficulty === lvl.id
                      ? lvl.badgeClass
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

            <p className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
              {activeDiff.desc}
            </p>
          </section>

          {/* 4. Data & Penyimpanan */}
          <section className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-rose-200">Reset Total Data Save</p>
                <p className="text-[10px] text-slate-400">
                  Menghapus progres cerita, koin, skill dojo, galeri ending, &amp; semua rekor.
                </p>
              </div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex items-center gap-1 rounded-lg border border-rose-500/50 bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-bold text-rose-200 transition hover:bg-rose-500/30"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus Save
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetAllData?.();
                    }}
                    className="flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-rose-500"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Yakin Hapus!
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1.5 text-[11px] font-semibold text-slate-300"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

