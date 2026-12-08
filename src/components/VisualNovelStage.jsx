import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Dumbbell, FastForward, Heart, History, Home, Settings, ShoppingBag, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import CharacterPortrait from './CharacterPortrait';
import StageBackground from './StageBackground';
import { getMuted, playSchoolBell, playTypeBlip, setMuted } from '../utils/soundSynth';

/**
 * Layar Visual Novel dengan tata letak simetris, kotak dialog transparan gelap,
 * efek teks mengetik, bar Affinity, dan pilihan dialog.
 */
export default function VisualNovelStage({
  node,
  affinity,
  coins = 0,
  prepDone = false,
  textSpeedMs = 20,
  isModalOpen = false,
  onAdvance,
  onSelectChoice,
  onOpenShop,
  onOpenPrep,
  onOpenSettings,
  onSkip,
  onBackToMenu,
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [muted, setLocalMuted] = useState(() => getMuted());
  const [showLog, setShowLog] = useState(false);
  const [dialogHistory, setDialogHistory] = useState([]);
  const tapHandlerRef = useRef(null);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setLocalMuted(next);
  };

  useEffect(() => {
    if (!node) return;
    if (node.triggerCombatDay) {
      playSchoolBell();
    }
    setDisplayedText('');
    setIsTyping(true);
    setDialogHistory((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.id === node.id && last.text === node.text) return prev;
      const next = [
        ...prev,
        {
          id: node.id,
          dayLabel: node.dayLabel,
          speaker: node.speaker,
          speakerId: node.speakerId,
          text: node.text,
        },
      ];
      return next.slice(-40);
    });

    const fullText = node.text || '';
    if (textSpeedMs <= 0) {
      setDisplayedText(fullText);
      setIsTyping(false);
      return undefined;
    }

    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setDisplayedText(fullText.slice(0, index));
      if (index % 3 === 1 && fullText[index - 1] !== ' ') {
        playTypeBlip();
      }
      if (index >= fullText.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, textSpeedMs);

    return () => clearInterval(timer);
  }, [node, textSpeedMs]);

  if (!node) return null;

  const handleDialogTap = () => {
    if (isTyping) {
      setDisplayedText(node.text);
      setIsTyping(false);
      return;
    }
    if (!node.choices) {
      onAdvance();
    }
  };

  tapHandlerRef.current = handleDialogTap;

  // Global keyboard shortcut di Visual Novel: Spasi/Enter untuk lanjut dialog, Esc tutup Log
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && showLog) {
        setShowLog(false);
        return;
      }
      if (showLog || isModalOpen) return;
      const tag = e.target?.tagName;
      if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        tapHandlerRef.current?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLog, isModalOpen]);

  const speakerBadgeColor =
    node.speakerId === 'nadia'
      ? 'bg-indigo-600/90 border-indigo-300/60 text-white'
      : node.speakerId === 'salsa'
      ? 'bg-orange-600/90 border-orange-300/60 text-white'
      : node.speakerId === 'brian'
      ? 'bg-sky-600/90 border-sky-300/60 text-white'
      : node.speakerId === 'teacher'
      ? 'bg-emerald-700/90 border-emerald-300/60 text-white'
      : node.speakerId === 'mom'
      ? 'bg-amber-700/90 border-amber-300/60 text-white'
      : node.speakerId === 'junior'
      ? 'bg-teal-700/90 border-teal-300/60 text-white'
      : node.speakerId === 'raka' ||
        node.speakerId === 'brawler' ||
        node.speakerId === 'striker' ||
        node.speakerId === 'elite_striker' ||
        node.speakerId === 'bruiser'
      ? 'bg-rose-700/90 border-rose-300/60 text-white'
      : 'bg-slate-700/90 border-slate-400/50 text-slate-100';

  const characters = node.characters || [];
  const isSingleChar = characters.length === 1;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden select-none">
      {/* Latar Belakang Adegan */}
      <StageBackground scene={node.scene} hasCharacters={characters.length > 0} />

      {/* Top HUD (Responsif: 1 baris super ringkas di HP Landscape & Desktop) */}
      <header className="compact-landscape-hud relative z-20 mx-auto flex w-full max-w-5xl flex-col gap-1.5 px-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:pt-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3 rounded-xl border border-slate-300/20 bg-slate-950/80 px-2.5 py-1.5 sm:px-3 sm:py-2 backdrop-blur-md">
          <button
            type="button"
            onClick={onBackToMenu}
            className="flex shrink-0 items-center gap-1 rounded-lg border border-slate-600/60 bg-slate-900/90 px-2 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-800 sm:px-2.5 sm:py-1.5"
            title="Kembali ke Menu Utama"
          >
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
          </button>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[10px] sm:text-[11px] font-bold tracking-wider text-orange-400 uppercase">
              Ch.1 • {node.dayLabel}
            </p>
            <p className="truncate text-[11px] sm:text-xs font-medium text-slate-200">{node.phaseLabel}</p>
          </div>
        </div>

        {/* Bar Affinity Nadia & Salsa + Akses Cepat Persiapan/Dojo + Log/Mute/Skip */}
        <div className="flex items-center justify-between gap-1 sm:justify-end sm:gap-2 rounded-xl border border-slate-300/20 bg-slate-950/80 px-2.5 py-1.5 sm:px-3 sm:py-2 backdrop-blur-md">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <AffinityBadge name="Nadia" value={affinity.nadia} />
            <div className="h-3.5 w-px bg-slate-700" />
            <AffinityBadge name="Salsa" value={affinity.salsa} />
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            {onOpenPrep && (
              <button
                type="button"
                disabled={prepDone}
                onClick={onOpenPrep}
                className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                  prepDone
                    ? 'cursor-default text-emerald-400/80'
                    : 'bg-sky-500/20 text-sky-200 hover:bg-sky-500/35'
                }`}
                title={prepDone ? 'Persiapan Harian sudah selesai' : 'Persiapan Harian (1x) & Intel Lawan'}
              >
                <Dumbbell className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{prepDone ? 'Siap ✓' : 'Persiapan'}</span>
              </button>
            )}
            {onOpenShop && (
              <button
                type="button"
                onClick={onOpenShop}
                className="flex items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/30"
                title="Buka Kantin & Dojo Silat"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="text-[10px] sm:text-[11px]">{coins}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowLog(true)}
              className="flex items-center gap-1 rounded-lg p-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white sm:px-2 sm:py-1"
              title="Riwayat Dialog (Log)"
            >
              <History className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Log</span>
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-lg p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white sm:p-1"
              title={muted ? 'Nyalakan Suara' : 'Matikan Suara'}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5 text-slate-400" /> : <Volume2 className="h-3.5 w-3.5 text-orange-300" />}
            </button>
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="rounded-lg p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white sm:p-1"
                title="Pengaturan Aplikasi"
              >
                <Settings className="h-3.5 w-3.5 text-amber-300" />
              </button>
            )}
            {onSkip && !node.choices && !node.triggerCombatDay && (
              <button
                type="button"
                onClick={onSkip}
                className="flex items-center gap-1 rounded-lg p-1.5 text-[11px] font-semibold text-sky-300 transition hover:bg-slate-800 sm:px-2 sm:py-1"
                title="Lompati dialog sampai pilihan berikutnya"
              >
                <FastForward className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Skip</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Area Panggung Karakter */}
      <div className="compact-landscape-stage relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-end justify-center px-2 pb-1 sm:px-4 sm:pb-3 pointer-events-none">
        {isSingleChar ? (
          <div className="relative flex h-full max-h-[260px] sm:max-h-[340px] items-end justify-center py-1 sm:py-2">
            {characters[0].active && (
              <div className="absolute inset-x-4 bottom-6 h-40 sm:h-48 rounded-full bg-orange-400/20 blur-3xl" />
            )}
            <CharacterPortrait
              characterId={characters[0].id}
              expression={characters[0].expression}
              isActive={characters[0].active}
              isSpeaking={Boolean(characters[0].active && isTyping && node.speakerId === characters[0].id)}
              className="compact-landscape-portrait h-full max-h-[245px] sm:max-h-[320px] w-auto"
            />
          </div>
        ) : (
          <div className="grid w-full grid-cols-2 items-end gap-1 sm:gap-10">
            {['left', 'right'].map((slot) => {
              const charData = characters.find((c) => c.position === slot);
              return (
                <div
                  key={slot}
                  className={`relative flex h-full max-h-[250px] sm:max-h-[330px] items-end overflow-visible ${
                    slot === 'left' ? 'justify-center sm:justify-end' : 'justify-center sm:justify-start'
                  }`}
                >
                  {charData && charData.active && (
                    <div className="absolute bottom-4 h-32 w-32 sm:h-44 sm:w-44 rounded-full bg-orange-400/20 blur-3xl" />
                  )}
                  {charData && (
                    <CharacterPortrait
                      characterId={charData.id}
                      expression={charData.expression}
                      isActive={charData.active}
                      isSpeaking={Boolean(charData.active && isTyping && node.speakerId === charData.id)}
                      className="compact-landscape-portrait h-[32dvh] max-h-[235px] min-h-[145px] sm:h-[36vh] sm:max-h-[310px] sm:min-h-[190px] w-auto"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Area Bawah: Pilihan Jawaban Dialog + Kotak Dialog */}
      <div className="compact-landscape-hud relative z-20 mx-auto w-full max-w-4xl px-2.5 pb-2 sm:px-4 sm:pb-3">
        {node.choices && !isTyping && (
          <div className="compact-landscape-choices mb-2 flex max-h-[32dvh] flex-col gap-1.5 overflow-y-auto sm:mb-3 sm:max-h-none sm:gap-2">
            {node.choices.map((choice, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectChoice(choice)}
                className="group flex items-center justify-between rounded-xl border border-[#CBD5E1]/60 bg-slate-900/92 px-3 py-2 text-left text-xs font-medium text-slate-100 shadow-lg backdrop-blur-md transition hover:border-orange-400 hover:bg-slate-800 active:scale-[0.99] sm:px-4 sm:py-3 sm:text-sm"
              >
                <span className="leading-snug">{choice.label}</span>
                <Sparkles className="ml-2.5 h-4 w-4 shrink-0 text-orange-400 opacity-75 transition group-hover:opacity-100" />
              </button>
            ))}
          </div>
        )}

        {/* Kotak Dialog Transparan Gelap */}
        <div
          onClick={handleDialogTap}
          role="button"
          tabIndex={0}
          className="compact-landscape-dialog relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#CBD5E1]/75 p-3.5 sm:p-4 shadow-2xl backdrop-blur-md transition hover:border-white"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.90)' }}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-sky-400/70 via-orange-400/80 to-rose-400/70" />
          <div className="mb-1 sm:mb-1.5 flex items-center justify-between gap-2">
            <span
              className={`inline-block rounded-lg border px-2.5 py-0.5 text-[11px] sm:px-3 sm:text-xs font-bold tracking-wide uppercase ${speakerBadgeColor}`}
            >
              {node.speaker}
            </span>
            {!node.choices && (
              <span className="flex items-center gap-1 text-[10px] sm:text-[11px] font-medium text-slate-400">
                {isTyping
                  ? 'Ketuk cepat'
                  : node.triggerCombatDay
                  ? '⚔ Mulai Duel!'
                  : 'Ketuk lanjut'}
                {!isTyping && <ChevronRight className="h-3.5 w-3.5 animate-pulse text-orange-400" />}
              </span>
            )}
          </div>

          <p className="compact-landscape-dialog-text min-h-[3rem] sm:min-h-[3.5rem] text-[13px] leading-relaxed text-slate-100 sm:text-base">
            {displayedText}
            {isTyping && (
              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-orange-400 align-middle" />
            )}
          </p>
        </div>
      </div>

      {/* Modal Riwayat Dialog (Dialog Log) */}
      {showLog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setShowLog(false)}
        >
          <div
            className="flex max-h-[82dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-amber-300" />
                <h3 className="text-sm font-extrabold text-white">Riwayat Dialog ({dialogHistory.length})</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-2.5 overflow-y-auto p-4">
              {dialogHistory.map((entry, idx) => (
                <div
                  key={`${entry.id}-${idx}`}
                  className="rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5"
                >
                  <div className="mb-1 flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-extrabold tracking-wide text-amber-300 uppercase">
                      {entry.speaker}
                    </span>
                    <span className="text-slate-500">{entry.dayLabel}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-200">{entry.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AffinityBadge({ name, value }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="flex items-center gap-1.5 px-1">
      <Heart className="h-3.5 w-3.5 fill-[#F43F5E] text-[#F43F5E]" />
      <span className="text-xs font-semibold text-slate-200">{name}</span>
      <span className="text-xs font-bold text-[#F43F5E]">{clamped}</span>
    </div>
  );
}
