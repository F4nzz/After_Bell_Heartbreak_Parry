import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Dumbbell, FastForward, Heart, History, Home, ShoppingBag, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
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
  isModalOpen = false,
  onAdvance,
  onSelectChoice,
  onOpenShop,
  onOpenPrep,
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

    let index = 0;
    const fullText = node.text || '';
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
    }, 20);

    return () => clearInterval(timer);
  }, [node]);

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

      {/* Top HUD */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pt-3">
        <div className="flex items-center gap-3 rounded-xl border border-slate-300/20 bg-slate-950/75 px-3 py-2 backdrop-blur-md">
          <button
            type="button"
            onClick={onBackToMenu}
            className="flex items-center gap-1.5 rounded-lg border border-slate-600/60 bg-slate-900/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
            title="Kembali ke Menu Utama"
          >
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
          </button>
          <div className="leading-tight">
            <p className="text-[11px] font-bold tracking-wider text-orange-400 uppercase">
              Ch.1 • {node.dayLabel}
            </p>
            <p className="text-xs font-medium text-slate-200">{node.phaseLabel}</p>
          </div>
        </div>

        {/* Bar Affinity Nadia & Salsa + Akses Cepat Persiapan/Dojo + Mute */}
        <div className="flex items-center gap-1.5 sm:gap-2 rounded-xl border border-slate-300/20 bg-slate-950/75 px-2.5 sm:px-3 py-2 backdrop-blur-md">
          <AffinityBadge name="Nadia" value={affinity.nadia} />
          <div className="h-4 w-px bg-slate-700" />
          <AffinityBadge name="Salsa" value={affinity.salsa} />
          {onOpenPrep && (
            <>
              <div className="h-4 w-px bg-slate-700" />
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
            </>
          )}
          {onOpenShop && (
            <button
              type="button"
              onClick={onOpenShop}
              className="flex items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/30"
              title="Buka Kantin & Dojo Silat"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{coins}</span>
            </button>
          )}
          <div className="h-4 w-px bg-slate-700" />
          <button
            type="button"
            onClick={() => setShowLog(true)}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
            title="Riwayat Dialog (Log)"
          >
            <History className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Log</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            className="rounded-lg p-1 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            title={muted ? 'Nyalakan Suara' : 'Matikan Suara'}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5 text-slate-400" /> : <Volume2 className="h-3.5 w-3.5 text-orange-300" />}
          </button>
          {onSkip && !node.choices && !node.triggerCombatDay && (
            <>
              <div className="h-4 w-px bg-slate-700" />
              <button
                type="button"
                onClick={onSkip}
                className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-sky-300 transition hover:bg-slate-800"
                title="Lompati dialog sampai pilihan berikutnya"
              >
                <FastForward className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Skip</span>
              </button>
            </>
          )}
        </div>
      </header>

      {/* Area Panggung Karakter */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 items-end justify-center px-4 pb-3 pointer-events-none">
        {isSingleChar ? (
          <div className="relative flex h-full max-h-[340px] items-end justify-center py-2">
            {characters[0].active && (
              <div className="absolute inset-x-4 bottom-6 h-48 rounded-full bg-orange-400/20 blur-3xl" />
            )}
            <CharacterPortrait
              characterId={characters[0].id}
              expression={characters[0].expression}
              isActive={characters[0].active}
              isSpeaking={Boolean(characters[0].active && isTyping && node.speakerId === characters[0].id)}
              className="h-full max-h-[320px] w-auto"
            />
          </div>
        ) : (
          <div className="grid w-full grid-cols-2 items-end gap-4 sm:gap-10">
            {['left', 'right'].map((slot) => {
              const charData = characters.find((c) => c.position === slot);
              return (
                <div
                  key={slot}
                  className={`relative flex h-full max-h-[330px] items-end ${
                    slot === 'left' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {charData && charData.active && (
                    <div className="absolute bottom-6 h-44 w-44 rounded-full bg-orange-400/20 blur-3xl" />
                  )}
                  {charData && (
                    <CharacterPortrait
                      characterId={charData.id}
                      expression={charData.expression}
                      isActive={charData.active}
                      isSpeaking={Boolean(charData.active && isTyping && node.speakerId === charData.id)}
                      className="h-[36vh] max-h-[310px] min-h-[190px] w-auto"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Area Bawah: Pilihan Jawaban Dialog + Kotak Dialog */}
      <div className="relative z-20 mx-auto w-full max-w-4xl px-3 pb-4 sm:px-4">
        {node.choices && !isTyping && (
          <div className="mb-3 flex flex-col gap-2">
            {node.choices.map((choice, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectChoice(choice)}
                className="group flex items-center justify-between rounded-xl border border-[#CBD5E1]/60 bg-slate-900/90 px-4 py-3 text-left text-sm font-medium text-slate-100 shadow-lg backdrop-blur-md transition hover:border-orange-400 hover:bg-slate-800 active:scale-[0.99]"
              >
                <span>{choice.label}</span>
                <Sparkles className="ml-3 h-4 w-4 shrink-0 text-orange-400 opacity-75 transition group-hover:opacity-100" />
              </button>
            ))}
          </div>
        )}

        {/* Kotak Dialog Transparan Gelap */}
        <div
          onClick={handleDialogTap}
          role="button"
          tabIndex={0}
          className="relative cursor-pointer overflow-hidden rounded-2xl border-2 border-[#CBD5E1]/75 p-4 sm:p-5 shadow-2xl backdrop-blur-md transition hover:border-white"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.88)' }}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-sky-400/70 via-orange-400/80 to-rose-400/70" />
          <div className="mb-2 flex items-center justify-between gap-2">
            <span
              className={`inline-block rounded-lg border px-3 py-0.5 text-xs font-bold tracking-wide uppercase ${speakerBadgeColor}`}
            >
              {node.speaker}
            </span>
            {!node.choices && (
              <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                {isTyping
                  ? 'Ketuk untuk percepat'
                  : node.triggerCombatDay
                  ? '⚔ Mulai Duel After Bell!'
                  : 'Ketuk untuk lanjut'}
                {!isTyping && <ChevronRight className="h-3.5 w-3.5 animate-pulse text-orange-400" />}
              </span>
            )}
          </div>

          <p className="min-h-[3.5rem] text-sm leading-relaxed text-slate-100 sm:text-base">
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
