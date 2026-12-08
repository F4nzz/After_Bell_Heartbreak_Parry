import React, { useState } from 'react';
import { Maximize2, RotateCw } from 'lucide-react';

/**
 * Layar pengarah otomatis saat game dibuka di HP dalam posisi Portrait (berdiri).
 * Mendorong pengguna memutar HP ke posisi Landscape (mendatar) agar latar, karakter,
 * dan arena duel 16:9 tampil utuh tanpa bertumpuk.
 */
export default function RotatePhoneOverlay() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleRequestLandscape = async () => {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock('landscape');
      }
    } catch {
      // iOS Safari atau browser tertentu tidak mendukung orientation.lock; pengguna cukup memutar HP manual
    }
  };

  return (
    <div className="rotate-overlay fixed inset-0 z-[100] hidden flex-col items-center justify-center bg-[#0D060A]/96 px-6 text-center backdrop-blur-md">
      <div className="w-full max-w-xs rounded-2xl border border-amber-300/40 bg-gradient-to-b from-[#1E1018] to-slate-950 p-6 shadow-2xl">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/50 bg-amber-500/15 text-amber-300">
          <RotateCw className="h-8 w-8 animate-spin" style={{ animationDuration: '4s' }} />
        </div>
        <p className="text-[10px] font-black tracking-[0.22em] text-orange-400 uppercase">
          After Bell: Heartbreak Parry
        </p>
        <h2 className="mt-1.5 text-lg font-extrabold text-white">
          Putar HP ke Mode Landscape
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          Game ini dirancang untuk layar mendatar (<strong>Landscape</strong>) agar latar sekolah, karakter anime, dan arena duel tampil penuh tanpa bertumpuk.
        </p>

        <button
          type="button"
          onClick={handleRequestLandscape}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:brightness-110 active:scale-95"
        >
          <Maximize2 className="h-4 w-4" />
          Putar Otomatis &amp; Fullscreen
        </button>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="mt-3 text-[11px] font-medium text-slate-500 underline transition hover:text-slate-300"
        >
          Tetap lanjut di Portrait
        </button>
      </div>
    </div>
  );
}

