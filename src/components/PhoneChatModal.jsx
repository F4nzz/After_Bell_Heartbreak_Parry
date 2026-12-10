import React, { useState } from 'react';
import { CheckCheck, MessageCircle, Moon, Send, Users } from 'lucide-react';
import { playChatPop } from '../utils/soundSynth';

/**
 * Fase Malam (Hari 1–6) — Trilogi 2024:
 * - Menampilkan obrolan singkat Grup WA "11-A ANTI REMEDIAL"
 * - Dilanjutkan pesan masuk pribadi (DM) dari Nadia / Salsa tanpa sistem Affinity.
 */
export default function PhoneChatModal({ day, dayChats, onCompleteDay }) {
  const [selectedReply, setSelectedReply] = useState(null);

  if (!dayChats) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-slate-950 p-4">
        <button
          type="button"
          onClick={() => onCompleteDay()}
          className="rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white"
        >
          Lanjut ke Hari {day + 1}
        </button>
      </div>
    );
  }

  const dm = dayChats.dm;

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-slate-950 via-[#0F172A] to-[#1E1B4B] px-3 py-4 sm:px-4 sm:py-6">
      <div className="flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[#CBD5E1]/35 bg-slate-900/95 shadow-2xl backdrop-blur-md">
        {/* Header Ponsel */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="h-5 w-5 text-emerald-400" />
            <div>
              <h3 className="text-sm font-extrabold text-white">Ponsel Brian • Malam Hari {day}</h3>
              <p className="text-[11px] text-slate-400">Grup Kelas &amp; Pesan Masuk</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
            Online
          </span>
        </div>

        {/* Isi Chat */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
          {/* Grup WA 11-A ANTI REMEDIAL */}
          {dayChats.groupMessages?.length > 0 && (
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-3">
              <div className="mb-2 flex items-center gap-1.5 border-b border-slate-800 pb-1.5 text-[11px] font-extrabold text-sky-300">
                <Users className="h-3.5 w-3.5" />
                Grup WA: {dayChats.groupTitle || '11-A ANTI REMEDIAL'}
              </div>
              <div className="space-y-1.5">
                {dayChats.groupMessages.map((msg, idx) => (
                  <div key={idx} className="text-xs leading-relaxed text-slate-200">
                    <strong className="text-amber-300">{msg.sender}:</strong> {msg.text}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DM Pribadi */}
          {dm && (
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-end justify-center overflow-hidden rounded-full border border-white/20 bg-slate-950">
                  <img src={dm.avatar} alt={dm.senderName} className="h-10 w-auto object-contain object-bottom" />
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-700/80 bg-slate-800/90 px-3.5 py-2.5">
                  <p className="text-[11px] font-bold text-indigo-300">{dm.senderName}</p>
                  <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-100">{dm.message}</p>
                </div>
              </div>

              {selectedReply && (
                <>
                  {/* Balasan Brian */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-sky-600/90 px-3.5 py-2.5 text-xs sm:text-sm text-white shadow">
                      <p>{selectedReply.label}</p>
                      <div className="mt-1 flex justify-end">
                        <CheckCheck className="h-3.5 w-3.5 text-sky-200" />
                      </div>
                    </div>
                  </div>
                  {/* Reaksi Partner */}
                  <div className="flex items-start gap-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-end justify-center overflow-hidden rounded-full border border-white/20 bg-slate-950">
                      <img src={dm.avatar} alt={dm.senderName} className="h-10 w-auto object-contain object-bottom" />
                    </div>
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-700/80 bg-slate-800/90 px-3.5 py-2.5">
                      <p className="text-[11px] font-bold text-indigo-300">{dm.senderName}</p>
                      <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-slate-100">
                        {selectedReply.reaction}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Pilihan Balasan / Tombol Tidur */}
        <div className="shrink-0 border-t border-slate-800 bg-slate-950/90 p-3.5 sm:p-4">
          {!selectedReply && dm?.replies ? (
            <div className="space-y-2">
              {dm.replies.map((rep, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playChatPop();
                    setSelectedReply(rep);
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium text-slate-100 transition hover:border-sky-400/70 hover:bg-slate-800 active:scale-[0.99]"
                >
                  <span>{rep.label}</span>
                  <Send className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onCompleteDay()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 active:scale-[0.99]"
            >
              <Moon className="h-4 w-4" />
              {day < 7 ? `Tidur & Lanjut ke Hari ${day + 1}` : 'Lanjut ke Hari Festival'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
