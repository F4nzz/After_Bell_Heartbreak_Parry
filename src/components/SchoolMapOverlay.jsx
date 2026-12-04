import React from 'react';
import { BookOpen, CheckCircle2, Coffee, Compass, Dumbbell, MapPin, ShoppingBag, Sparkles } from 'lucide-react';

/**
 * Kartu Pemilihan Lokasi SMA Nusantara Jaya untuk Jam Istirahat
 * beserta akses cepat ke Persiapan Harian (1x) dan Toko Kantin & Dojo.
 */
export default function SchoolMapOverlay({
  choices = [],
  coins = 0,
  prepDone = false,
  onSelectChoice,
  onOpenShop,
  onOpenPrep,
}) {
  const getLocationMeta = (label = '') => {
    const lower = label.toLowerCase();
    if (lower.includes('perpustakaan') || lower.includes('mading') || lower.includes('nadia')) {
      return {
        room: lower.includes('stand') ? 'Stand Mading Festival' : lower.includes('mading') || lower.includes('memotret') ? 'Ruang Mading' : 'Perpustakaan',
        charImg: '/assets/char-nadia-happy.png',
        charName: 'Nadia',
        accent: 'border-indigo-400 bg-indigo-950/90 hover:border-indigo-200',
        badge: 'text-indigo-200',
        icon: <BookOpen className="h-3.5 w-3.5 text-indigo-300" />,
      };
    }
    if (lower.includes('kantin') || lower.includes('atap') || lower.includes('salsa')) {
      const isRooftop = lower.includes('atap');
      const isKoridor = lower.includes('mengepalkan');
      const isDemo = lower.includes('panggung') || lower.includes('demo');
      return {
        room: isDemo ? 'Panggung Demo Silat' : isRooftop ? 'Atap Sekolah' : isKoridor ? 'Koridor Kantin' : 'Kantin Sekolah',
        charImg: '/assets/char-salsa-happy.png',
        charName: 'Salsa',
        accent: 'border-orange-400 bg-orange-950/90 hover:border-orange-200',
        badge: 'text-orange-200',
        icon: <Coffee className="h-3.5 w-3.5 text-orange-300" />,
      };
    }
    return {
      room: lower.includes('patroli') ? 'Patroli Pagar (Solo)' : lower.includes('koridor') ? 'Koridor (Solo)' : 'Kelas 11-A (Solo)',
      charImg: '/assets/char-brian.png',
      charName: 'Fokus Sendiri',
      accent: 'border-sky-400 bg-slate-900/90 hover:border-sky-200',
      badge: 'text-sky-200',
      icon: <Compass className="h-3.5 w-3.5 text-sky-300" />,
    };
  };

  return (
    <div className="mb-3 rounded-2xl border border-[#CBD5E1]/50 bg-slate-950/92 p-3 sm:p-3.5 shadow-2xl backdrop-blur-md">
      {/* Header Lokasi + Tombol Persiapan & Kantin */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-amber-300 uppercase">
          <MapPin className="h-4 w-4" />
          <span>Lokasi SMA Nusantara Jaya — Pilih Tujuan</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {onOpenPrep && (
            <button
              type="button"
              disabled={prepDone}
              onClick={onOpenPrep}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                prepDone
                  ? 'cursor-default border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                  : 'animate-pulse border-sky-400/70 bg-sky-500/20 text-sky-200 hover:bg-sky-500/35'
              }`}
              title="Aktivitas Persiapan Harian (Mini-Game / Koin / Intel)"
            >
              {prepDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Dumbbell className="h-3.5 w-3.5" />}
              <span>{prepDone ? 'Persiapan Selesai ✓' : 'Persiapan Harian (1x)'}</span>
            </button>
          )}
          {onOpenShop && (
            <button
              type="button"
              onClick={onOpenShop}
              className="flex items-center gap-1.5 rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/35"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Kantin &amp; Dojo ({coins} Koin)</span>
            </button>
          )}
        </div>
      </div>

      {/* Tombol Pilihan Lokasi Jam Istirahat */}
      <div className={`grid gap-2.5 ${choices.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {choices.map((choice, idx) => {
          const meta = getLocationMeta(choice.label);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectChoice(choice)}
              className={`group flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition hover:-translate-y-0.5 active:scale-[0.99] ${meta.accent}`}
            >
              <div className="flex h-9 w-9 shrink-0 items-end justify-center overflow-hidden rounded-lg bg-slate-950/70">
                <img
                  src={meta.charImg}
                  alt={meta.room}
                  className="h-9 w-auto object-contain object-bottom"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1">
                  {meta.icon}
                  <span className="truncate text-xs font-extrabold text-white">{meta.room}</span>
                </div>
                <p className={`truncate text-[10px] font-semibold ${meta.badge}`}>{meta.charName}</p>
              </div>
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300 opacity-70 transition group-hover:opacity-100" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
