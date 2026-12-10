import React, { useEffect, useMemo, useState } from 'react';
import { Lock, RotateCcw, Shield, Sparkles, Swords, Users, X, ZoomIn, ZoomOut } from 'lucide-react';
import CharacterPortrait from './CharacterPortrait';
import { CHARACTER_CODEX, CODEX_CATEGORIES } from '../data/characterCodex';

const CHARACTER_EXPRESSIONS = {
  brian: ['normal', 'happy', 'serious', 'smirk', 'injured', 'shocked'],
  nadia: ['normal', 'happy', 'serious', 'worried', 'blush', 'camera'],
  salsa: ['normal', 'happy', 'serious', 'blush', 'injured'],
  raka: ['normal', 'serious', 'tense', 'defeated'],
  bara: ['normal', 'serious', 'tense', 'defeated'],
  damar: ['normal', 'serious', 'tense', 'defeated'],
  reza: ['normal', 'happy', 'serious', 'injured'],
  arga: ['normal', 'serious', 'tense', 'defeated'],
  fahri: ['normal', 'happy', 'camera', 'serious'],
  diva: ['normal', 'happy', 'blush', 'worried'],
};

/**
 * Ensiklopedia Karakter Fullscreen — Trilogi 2024 (37 Karakter)
 * - 100% Fullscreen tanpa ruang kosong (3-kolom: Daftar Karakter | Panggung Showcase Besar | Biodata & Biografi)
 * - Mode Zoom / Lightbox interaktif (1x – 3x) + Switcher Ekspresi untuk karakter multi-ekspresi
 * - Karakter yang belum ditemui tampil sebagai siluet hitam terkunci ("???")
 */
export default function CharacterCodexModal({ unlockedCharacters = ['brian'], onClose }) {
  const [activeCategory, setActiveCategory] = useState('main');
  const [selectedId, setSelectedId] = useState('brian');
  const [activeExpr, setActiveExpr] = useState('normal');
  const [brianNoBag, setBrianNoBag] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.4);

  const unlockedSet = useMemo(() => {
    const set = new Set(unlockedCharacters || []);
    set.add('brian');
    return set;
  }, [unlockedCharacters]);

  const categoryChars = useMemo(
    () => CHARACTER_CODEX.filter((c) => c.category === activeCategory),
    [activeCategory]
  );

  const activeChar =
    CHARACTER_CODEX.find((c) => c.id === selectedId) || categoryChars[0] || CHARACTER_CODEX[0];
  const isSelectedUnlocked = unlockedSet.has(activeChar.id);
  const totalUnlocked = CHARACTER_CODEX.filter((c) => unlockedSet.has(c.id)).length;
  const availableExprs = CHARACTER_EXPRESSIONS[activeChar.id] || [];
  const resolvedCharId =
    activeChar.id === 'brian' && brianNoBag ? 'brian_nobag' : activeChar.id;

  useEffect(() => {
    setActiveExpr(activeChar.defaultExpression || 'normal');
    setBrianNoBag(false);
  }, [activeChar.id, activeChar.defaultExpression]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (zoomOpen) setZoomOpen(false);
        else onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen, onClose]);

  const handleSwitchCategory = (catId) => {
    setActiveCategory(catId);
    const firstInCat = CHARACTER_CODEX.find((c) => c.category === catId);
    if (firstInCat) setSelectedId(firstInCat.id);
  };

  const getTabIcon = (catId) => {
    if (catId === 'main') return <Sparkles className="h-3.5 w-3.5" />;
    if (catId === 'ally') return <Users className="h-3.5 w-3.5" />;
    if (catId === 'npc') return <Shield className="h-3.5 w-3.5" />;
    return <Swords className="h-3.5 w-3.5" />;
  };

  const adjustZoom = (delta) => {
    setZoomScale((z) => Math.max(1, Math.min(3, +(z + delta).toFixed(2))));
  };

  return (
    <div className="anime-modal-surface fixed inset-0 z-50 flex h-dvh w-screen flex-col overflow-hidden">
      {/* Garis Aksen Atas Senja */}
      <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />

      {/* Top Bar Full-Width: Judul + 4 Tab Kategori Sejajar + Tutup */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-amber-200/15 bg-black/50 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="font-display text-sm sm:text-lg font-extrabold tracking-wider text-white uppercase leading-tight">
              Ensiklopedia Karakter
            </h2>
            <p className="text-[10px] sm:text-[11px] text-amber-200/75">
              Terbuka: <strong className="text-amber-300">{totalUnlocked}/{CHARACTER_CODEX.length}</strong> • Trilogi 2024
            </p>
          </div>
        </div>

        {/* 4 Tab Kategori */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          {CODEX_CATEGORIES.map((cat) => {
            const list = CHARACTER_CODEX.filter((c) => c.category === cat.id);
            const count = list.filter((c) => unlockedSet.has(c.id)).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSwitchCategory(cat.id)}
                className={`font-display flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide uppercase transition ${
                  isActive
                    ? 'border-amber-400 bg-gradient-to-r from-amber-500/25 to-orange-600/25 text-amber-200 shadow-md'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-amber-300/40 hover:text-white'
                }`}
              >
                {getTabIcon(cat.id)}
                <span>{cat.label}</span>
                <span className="rounded bg-black/50 px-1.5 py-0.5 text-[10px]">
                  {count}/{list.length}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-bold text-amber-100 transition hover:border-amber-300/60 hover:bg-white/15"
          title="Tutup (Esc)"
        >
          <X className="h-4 w-4" />
          <span className="hidden sm:inline">Tutup</span>
        </button>
      </header>

      {/* Main Full-Height 3-Kolom Tanpa Space Kosong */}
      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto md:grid-cols-[260px_1fr_1fr] lg:grid-cols-[310px_1.05fr_1fr] md:overflow-hidden">
        {/* KOLOM 1: Daftar Karakter (Penuh Tinggi, Terang & Padat) */}
        <aside className="border-b border-amber-200/10 bg-black/35 p-3 sm:p-4 md:overflow-y-auto md:border-b-0 md:border-r">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-3">
            {categoryChars.map((char) => {
              const isUnlocked = unlockedSet.has(char.id);
              const isSelected = activeChar.id === char.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => setSelectedId(char.id)}
                  className={`group relative flex flex-col items-center overflow-hidden rounded-xl border p-2 text-center transition ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_18px_rgba(251,191,36,0.28)]'
                      : isUnlocked
                      ? 'border-white/15 bg-black/45 hover:border-amber-300/50 hover:bg-white/10'
                      : 'border-white/5 bg-black/70 hover:border-white/20'
                  }`}
                >
                  <div className="relative flex h-24 sm:h-28 w-full items-end justify-center overflow-hidden">
                    <div
                      className={`flex h-full w-full items-end justify-center transition ${
                        isUnlocked ? 'group-hover:scale-105' : 'brightness-0 contrast-200 opacity-75'
                      }`}
                    >
                      <CharacterPortrait
                        characterId={char.id}
                        expression={char.defaultExpression || 'normal'}
                        isActive={isUnlocked}
                        className="h-24 sm:h-28 w-auto"
                      />
                    </div>
                    {!isUnlocked && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/80 text-amber-300 shadow">
                          <Lock className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    )}
                  </div>
                  <span
                    className={`mt-1.5 w-full truncate text-[11px] font-bold ${
                      isUnlocked ? 'text-amber-50' : 'text-slate-500'
                    }`}
                  >
                    {isUnlocked ? char.nickname || char.name : '???'}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* KOLOM 2: Panggung Showcase Karakter Full-Height + Zoom & Ekspresi */}
        <section className="relative flex min-h-[320px] flex-col items-center justify-between overflow-hidden border-b border-amber-200/10 bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.16)_0%,rgba(13,10,18,0.92)_72%)] p-4 md:border-b-0 md:border-r">
          {/* Tombol Zoom Kanan Atas */}
          {isSelectedUnlocked && (
            <div className="z-20 flex w-full items-center justify-between">
              <span className="font-display rounded-md border border-amber-300/30 bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-wider text-amber-200 uppercase">
                Klik Karakter Untuk Zoom
              </span>
              <button
                type="button"
                onClick={() => {
                  setZoomScale(1.45);
                  setZoomOpen(true);
                }}
                className="flex items-center gap-1.5 rounded-lg border border-amber-400/60 bg-amber-500/20 px-3 py-1.5 text-xs font-extrabold text-amber-100 shadow-lg transition hover:bg-amber-500/35 active:scale-95"
              >
                <ZoomIn className="h-4 w-4" />
                <span>Zoom Detail</span>
              </button>
            </div>
          )}

          {/* Potret Karakter Besar Penuh Tinggi */}
          <div
            onClick={() => {
              if (isSelectedUnlocked) {
                setZoomScale(1.45);
                setZoomOpen(true);
              }
            }}
            className={`relative my-auto flex flex-1 w-full items-center justify-center py-2 ${
              isSelectedUnlocked ? 'cursor-zoom-in' : ''
            }`}
          >
            <div
              className={`flex h-full max-h-[62dvh] items-center justify-center transition duration-300 ${
                isSelectedUnlocked ? 'hover:scale-[1.03]' : 'brightness-0 contrast-200 opacity-75'
              }`}
            >
              <CharacterPortrait
                characterId={resolvedCharId}
                expression={activeExpr}
                isActive={isSelectedUnlocked}
                className="h-[42dvh] sm:h-[54dvh] md:h-[60dvh] w-auto"
              />
            </div>
            {!isSelectedUnlocked && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/50 bg-black/80 text-amber-300 shadow-2xl">
                  <Lock className="h-6 w-6" />
                </span>
              </div>
            )}
          </div>

          {/* Switcher Ekspresi + Toggle Tas Brian */}
          {isSelectedUnlocked && (availableExprs.length > 0 || activeChar.id === 'brian') && (
            <div className="z-20 flex w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-black/55 px-3 py-2 backdrop-blur-md">
              {activeChar.id === 'brian' && (
                <button
                  type="button"
                  onClick={() => setBrianNoBag((v) => !v)}
                  className={`rounded-md border px-2.5 py-1 text-[10px] font-extrabold uppercase transition ${
                    brianNoBag
                      ? 'border-sky-400 bg-sky-500/25 text-sky-100'
                      : 'border-amber-400/60 bg-amber-500/20 text-amber-100'
                  }`}
                >
                  {brianNoBag ? 'Mode: Tanpa Tas' : 'Mode: Pakai Tas'}
                </button>
              )}
              {availableExprs.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setActiveExpr(ex)}
                  className={`rounded-md border px-2 py-1 text-[10px] font-bold capitalize transition ${
                    activeExpr === ex
                      ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-amber-300/40 hover:text-white'
                  }`}
                >
                  {ex}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* KOLOM 3: Panel Biodata & Biografi Penuh Tinggi */}
        <section className="flex flex-col justify-center p-4 sm:p-6 md:overflow-y-auto bg-black/25">
          {isSelectedUnlocked ? (
            <div className="space-y-4">
              <div>
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-bold ${activeChar.badgeColor}`}
                >
                  {activeChar.role}
                </span>
                <h3 className="font-display mt-2 text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {activeChar.name}
                </h3>
                <p className="text-xs text-amber-200/75">
                  Panggilan: <strong className="text-amber-100">{activeChar.nickname}</strong>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-amber-200/60">Sekolah / Faksi</div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold text-white">{activeChar.school}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-amber-200/60">Kelas / Jabatan</div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold text-white">{activeChar.classGrade}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-amber-200/60">Usia / Tinggi</div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold text-white">
                    {activeChar.age} • {activeChar.height}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-amber-200/60">Status</div>
                  <div className="mt-0.5 text-xs sm:text-sm font-bold text-emerald-300">Terbuka ✓</div>
                </div>
                <div className="col-span-2 rounded-xl border border-amber-400/25 bg-amber-950/20 px-3.5 py-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-amber-200/70">Peran / Gaya Bertarung</div>
                  <div className="mt-0.5 text-xs sm:text-sm font-extrabold text-amber-300">{activeChar.fightingStyle}</div>
                </div>
              </div>

              <blockquote className="rounded-xl border-l-4 border-amber-400 bg-black/55 px-4 py-3 text-xs sm:text-sm italic leading-relaxed text-amber-100/95">
                {activeChar.quote}
              </blockquote>

              <div className="rounded-xl border border-white/10 bg-black/45 p-4">
                <div className="font-display mb-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  Biografi Lengkap
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  {activeChar.bio}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/45 p-8 text-center">
              <h3 className="font-display text-3xl font-black tracking-widest text-slate-300">???</h3>
              <span className="mt-2 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1 text-xs font-semibold text-slate-400">
                Karakter Belum Ditemui (Terkunci)
              </span>
              <p className="mt-4 max-w-md rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200">
                <strong>Cara Membuka:</strong> {activeChar.unlockHint}
              </p>
            </div>
          )}
        </section>
      </div>

      {/* FULLSCREEN LIGHTBOX ZOOM VIEWER (1.0x – 3.0x + Scroll Wheel) */}
      {zoomOpen && isSelectedUnlocked && (
        <div
          className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-md"
          onWheel={(e) => {
            e.preventDefault();
            adjustZoom(e.deltaY < 0 ? 0.2 : -0.2);
          }}
        >
          {/* Zoom Controls Bar */}
          <div className="flex shrink-0 items-center justify-between border-b border-amber-200/15 bg-black/75 px-4 py-2.5 sm:px-6">
            <div>
              <h3 className="font-display text-sm sm:text-base font-extrabold text-white">
                {activeChar.name} <span className="text-amber-300">({activeExpr})</span>
              </h3>
              <p className="text-[10px] text-slate-400">Gunakan tombol +/- atau scroll mouse untuk memperbesar hingga 3x</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => adjustZoom(-0.25)}
                className="rounded-lg border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20"
                title="Perkecil"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="font-display min-w-[54px] text-center text-xs font-bold text-amber-300">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => adjustZoom(0.25)}
                className="rounded-lg border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20"
                title="Perbesar"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(1.25)}
                className="rounded-lg border border-white/15 bg-white/10 p-2 text-amber-200 hover:bg-white/20"
                title="Reset Zoom"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="ml-2 flex items-center gap-1 rounded-lg border border-rose-400/50 bg-rose-600/30 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-600/50"
              >
                <X className="h-4 w-4" />
                Tutup
              </button>
            </div>
          </div>

          {/* Area Zoom Scrollable */}
          <div className="flex flex-1 items-center justify-center overflow-auto p-6">
            <div
              style={{ transform: `scale(${zoomScale})`, transformOrigin: 'center center' }}
              className="transition-transform duration-150 ease-out"
            >
              <CharacterPortrait
                characterId={resolvedCharId}
                expression={activeExpr}
                isActive={true}
                className="h-[68dvh] w-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
