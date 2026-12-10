import React, { useState } from 'react';
import { Clock, Coins, Download, FolderOpen, Save, Trash2, X } from 'lucide-react';
import { TOTAL_SAVE_SLOTS } from '../utils/saveManager';

const SCENE_THUMBS = {
  home_morning: '/assets/bg-home-morning.jpg',
  classroom: '/assets/bg-classroom.jpg',
  hallway: '/assets/bg-hallway.jpg',
  library: '/assets/bg-library.jpg',
  canteen: '/assets/bg-canteen.jpg',
  front_gate_day: '/assets/bg-front-gate-day.jpg',
  silat_yard: '/assets/bg-silat-yard.jpg',
  uks: '/assets/bg-uks.jpg',
  dojo: '/assets/bg-dojo.jpg',
  sunset_gate: '/assets/bg-sunset-gate.jpg',
  sunset_gate_rain: '/assets/bg-sunset-gate-rain.jpg',
  rooftop_sunset: '/assets/bg-rooftop-sunset.jpg',
  rooftop_night: '/assets/bg-rooftop-night.jpg',
  festival_yard: '/assets/bg-festival-yard.jpg',
  festival_night: '/assets/bg-festival-night.jpg',
  station_alley: '/assets/bg-station-alley.jpg',
  gor_plaza: '/assets/bg-gor-plaza.jpg',
  gor_arena: '/assets/bg-gor-arena.jpg',
  gor_parking: '/assets/bg-gor-parking.jpg',
  gor_corridor: '/assets/bg-gor-corridor.jpg',
  pasar_malam: '/assets/bg-pasar-malam.jpg',
  gor_balcony_night: '/assets/bg-gor-balcony-night.jpg',
  border_bridge: '/assets/bg-border-bridge.jpg',
  archive_room: '/assets/bg-archive-room.jpg',
  taruna_yard: '/assets/bg-taruna-yard.jpg',
  flyover_dusk: '/assets/bg-flyover-dusk.jpg',
  final_clash_field: '/assets/bg-final-clash-field.jpg',
  graduation_gate: '/assets/bg-graduation-gate.jpg',
  cg_nadia_bonding: '/assets/cg-nadia-bonding.jpg',
  cg_salsa_bonding: '/assets/cg-salsa-bonding.jpg',
  cg_mading_couple_fd: '/assets/cg-mading-couple-fd.jpg',
};

function formatTime(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

/**
 * Modal Save & Load Multi-Slot bergaya Visual Novel Anime (Auto-Save + 6 Slot Manual).
 */
export default function SaveLoadModal({
  initialMode = 'load', // 'save' | 'load'
  canSave = false,
  autoSaveData = null,
  slots = {},
  onSaveSlot,
  onLoadSlot,
  onLoadAutoSave,
  onDeleteSlot,
  onClose,
}) {
  const [mode, setMode] = useState(canSave ? initialMode : 'load');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const slotNumbers = Array.from({ length: TOTAL_SAVE_SLOTS }, (_, i) => i + 1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md">
      <div className="anime-modal-surface relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-amber-300/35 shadow-2xl">
        <div className="h-[3px] w-full shrink-0 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />

        {/* Header */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-amber-200/15 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
              {mode === 'save' ? <Save className="h-5 w-5" /> : <FolderOpen className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-black tracking-wider text-white uppercase">
                {mode === 'save' ? 'Simpan Progres (Save)' : 'Muat Progres (Load)'}
              </h2>
              <p className="text-[11px] sm:text-xs text-amber-200/75">
                {mode === 'save'
                  ? 'Pilih salah satu dari 6 slot untuk menyimpan posisi cerita saat ini'
                  : 'Pilih Auto-Save atau salah satu slot tersimpan untuk melanjutkan'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canSave && (
              <div className="flex rounded-xl border border-white/15 bg-black/45 p-1">
                <button
                  type="button"
                  onClick={() => setMode('save')}
                  className={`font-display flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold uppercase transition ${
                    mode === 'save'
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Save className="h-3.5 w-3.5" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setMode('load')}
                  className={`font-display flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold uppercase transition ${
                    mode === 'load'
                      ? 'bg-sky-500 text-slate-950 shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Download className="h-3.5 w-3.5" />
                  Load
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-amber-100 transition hover:border-amber-300/60 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">Tutup</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-5">
          {/* Slot Auto-Save (hanya di mode Load) */}
          {mode === 'load' && (
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-950/20 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="font-display inline-block rounded-md border border-emerald-400/50 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-black tracking-wider text-emerald-200 uppercase">
                    ★ Auto-Save Otomatis
                  </span>
                  {autoSaveData?.updatedAt ? (
                    <>
                      <h3 className="font-display mt-1 text-sm sm:text-base font-extrabold text-white">
                        Chapter {autoSaveData.chapter || 1} • Hari {autoSaveData.day || 1}
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-emerald-300" />
                          {formatTime(autoSaveData.updatedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Coins className="h-3 w-3 text-amber-300" />
                          {autoSaveData.coins || 0} Koin
                        </span>
                      </p>
                    </>
                  ) : (
                    <p className="mt-1 text-xs text-slate-400">Belum ada data Auto-Save tersimpan.</p>
                  )}
                </div>
                <button
                  type="button"
                  disabled={!autoSaveData?.updatedAt}
                  onClick={() => onLoadAutoSave?.()}
                  className={`font-display shrink-0 rounded-xl px-5 py-2.5 text-xs font-black tracking-wider uppercase transition ${
                    autoSaveData?.updatedAt
                      ? 'bg-emerald-500 text-slate-950 shadow-lg hover:bg-emerald-400 active:scale-95'
                      : 'cursor-not-allowed border border-white/10 bg-black/40 text-slate-600'
                  }`}
                >
                  Muat Auto-Save
                </button>
              </div>
            </div>
          )}

          {/* Grid 6 Slot Manual (2 kolom, lega & berjarak) */}
          <div className="grid gap-4 sm:grid-cols-2">
            {slotNumbers.map((num) => {
              const slot = slots[`slot_${num}`];
              const thumb = slot ? SCENE_THUMBS[slot.scene] || '/assets/bg-sunset-gate.jpg' : null;
              const isEmpty = !slot;

              return (
                <div
                  key={num}
                  className={`group relative overflow-hidden rounded-2xl border transition ${
                    isEmpty
                      ? 'border-dashed border-white/15 bg-black/35 hover:border-amber-300/45'
                      : 'border-amber-300/35 bg-black/55 hover:border-amber-300/80 shadow-lg'
                  }`}
                >
                  <div className="flex h-full flex-col sm:flex-row">
                    {/* Thumbnail Lokasi */}
                    <div className="relative h-28 w-full shrink-0 overflow-hidden bg-black/70 sm:h-auto sm:w-36">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={`Slot ${num}`}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-slate-600">
                          <Save className="h-6 w-6 opacity-40" />
                          <span className="mt-1 text-[10px] font-bold uppercase">Kosong</span>
                        </div>
                      )}
                      <span className="font-display absolute left-2 top-2 rounded bg-black/75 px-2 py-0.5 text-[10px] font-black tracking-wider text-amber-300 uppercase backdrop-blur-sm">
                        Slot 0{num}
                      </span>
                    </div>

                    {/* Detail & Tombol Aksi */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5">
                      {slot ? (
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-extrabold text-amber-300 uppercase">
                              Ch. {slot.chapter} • Hari {slot.day}
                            </span>
                            <span className="flex items-center gap-1 text-[10px] text-slate-400">
                              <Clock className="h-3 w-3" />
                              {formatTime(slot.savedAt)}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs font-bold text-white">
                            {slot.phaseLabel}
                          </p>
                          {slot.previewText && (
                            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-300/90">
                              {slot.speaker ? `${slot.speaker}: ` : ''}
                              {slot.previewText}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="my-auto py-2">
                          <p className="font-display text-xs font-bold text-slate-400 uppercase">
                            Slot 0{num} Kosong
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {mode === 'save'
                              ? 'Klik Simpan untuk menyimpan progres di slot ini.'
                              : 'Belum ada data tersimpan di slot ini.'}
                          </p>
                        </div>
                      )}

                      <div className="mt-3 flex items-center gap-2">
                        {mode === 'save' ? (
                          <button
                            type="button"
                            onClick={() => onSaveSlot?.(num)}
                            className="font-display flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2 text-xs font-black tracking-wider text-slate-950 uppercase transition hover:brightness-110 active:scale-95"
                          >
                            <Save className="h-3.5 w-3.5" />
                            {slot ? 'Timpa Slot' : 'Simpan di Sini'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isEmpty}
                            onClick={() => !isEmpty && onLoadSlot?.(slot)}
                            className={`font-display flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-black tracking-wider uppercase transition ${
                              isEmpty
                                ? 'cursor-not-allowed border border-white/10 bg-black/40 text-slate-600'
                                : 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow hover:brightness-110 active:scale-95'
                            }`}
                          >
                            <Download className="h-3.5 w-3.5" />
                            Muat Slot
                          </button>
                        )}

                        {slot && (
                          confirmDelete === num ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteSlot?.(num);
                                setConfirmDelete(null);
                              }}
                              className="rounded-xl bg-rose-600 px-2.5 py-2 text-[10px] font-black text-white hover:bg-rose-500"
                            >
                              Yakin?
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDelete(num)}
                              className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/25"
                              title="Hapus Slot"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

