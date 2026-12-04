import React, { useState } from 'react';
import { ArrowLeft, CheckCheck, Heart, MessageCircle, Moon, Send } from 'lucide-react';
import { playChatPop } from '../utils/soundSynth';

/**
 * Fase 3 (Sore/Malam):
 * - Jika belum punya kontak sama sekali: Layar Malam yang Sunyi.
 * - Jika punya kontak Nadia & Salsa: Layar Inbox Pesan Masuk untuk memilih 1 karakter dibalas.
 * - Jika punya 1 kontak: Langsung masuk ke ruang chat 2 putaran.
 */
export default function PhoneChatModal({
  day,
  dayChats,
  contacts = { nadia: false, salsa: false },
  affinity,
  onCompleteDay,
}) {
  const hasNadia = Boolean(contacts?.nadia && dayChats?.nadia);
  const hasSalsa = Boolean(contacts?.salsa && dayChats?.salsa);
  const hasBoth = hasNadia && hasSalsa;
  const hasNone = !hasNadia && !hasSalsa;

  const [selectedSender, setSelectedSender] = useState(() => {
    if (hasBoth || hasNone) return null;
    return hasNadia ? 'nadia' : 'salsa';
  });
  const [firstReply, setFirstReply] = useState(null);
  const [secondReply, setSecondReply] = useState(null);

  // Kasus 1: Belum punya nomor siapa pun (Malam Sunyi / Lone Wolf)
  if (hasNone) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-slate-950 via-[#0F172A] to-[#1E1B4B] px-4 py-6">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-700/70 bg-slate-900/95 p-6 text-center shadow-2xl backdrop-blur-md">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-950 text-sky-300">
            <Moon className="h-7 w-7" />
          </div>
          <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
            Hari {day} Malam • Kamar Brian
          </p>
          <h3 className="mt-1 text-xl font-black text-white">Malam yang Sunyi</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Layar ponselmu tetap gelap—tidak ada pesan masuk karena kamu belum bertukar nomor telepon dengan siapa pun di sekolah baru ini. Kamu merapikan balutan <em>hand wrap</em> silatmu sebelum tidur.
          </p>
          <button
            type="button"
            onClick={() => onCompleteDay({})}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-700 active:scale-[0.99]"
          >
            <Moon className="h-4 w-4 text-sky-300" />
            {day < 7 ? `Tidur & Lanjut ke Hari ${day + 1}` : 'Lanjut ke Hari Festival'}
          </button>
        </div>
      </div>
    );
  }

  // Kasus 2: Punya nomor keduanya -> Tampilkan Inbox Pesan Masuk
  if (!selectedSender) {
    const inboxItems = [
      hasNadia && {
        key: 'nadia',
        data: dayChats.nadia,
        avatar: '/assets/char-nadia-happy.png',
        ring: 'border-indigo-400/50 hover:border-indigo-300 bg-indigo-950/30',
        nameColor: 'text-indigo-200',
      },
      hasSalsa && {
        key: 'salsa',
        data: dayChats.salsa,
        avatar: '/assets/char-salsa-happy.png',
        ring: 'border-orange-400/50 hover:border-orange-300 bg-orange-950/30',
        nameColor: 'text-orange-200',
      },
    ].filter(Boolean);

    return (
      <div className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-slate-950 via-[#0F172A] to-[#1E1B4B] px-4 py-6">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#CBD5E1]/35 bg-slate-900/95 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/85 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="h-5 w-5 text-sky-400" />
              <div>
                <h3 className="text-sm font-extrabold text-white">Pesan Masuk (Inbox)</h3>
                <p className="text-[11px] text-slate-400">Hari {day} Malam • Pilih 1 pesan untuk dibalas</p>
              </div>
            </div>
            <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[11px] font-bold text-rose-300">
              {inboxItems.length} Baru
            </span>
          </div>

          <div className="flex flex-col gap-3 p-4">
            {inboxItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  playChatPop();
                  setSelectedSender(item.key);
                }}
                className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition hover:-translate-y-0.5 ${item.ring}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-end justify-center overflow-hidden rounded-full border border-white/20 bg-slate-950/80">
                  <img src={item.avatar} alt={item.data.senderName} className="h-12 w-auto object-contain object-bottom" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`truncate text-sm font-bold ${item.nameColor}`}>
                      {item.data.senderName}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-[#F43F5E]">
                      <Heart className="h-3 w-3 fill-[#F43F5E]" />
                      {affinity[item.key] ?? 0}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-300">
                    {item.data.message}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="border-t border-slate-800 bg-slate-950/60 p-4">
            <button
              type="button"
              onClick={() => onCompleteDay({})}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 py-2.5 text-xs font-semibold text-slate-400 transition hover:border-slate-500 hover:text-slate-200"
            >
              <Moon className="h-3.5 w-3.5" />
              Matikan HP &amp; Langsung Tidur (Rute Lone Wolf)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Kasus 3: Ruang Chat Aktif (2 Putaran)
  const chatData = dayChats[selectedSender];
  const isNadia = chatData.senderId === 'nadia';
  const senderColor = isNadia ? 'text-indigo-300' : 'text-orange-300';
  const avatarSrc = isNadia ? '/assets/char-nadia-happy.png' : '/assets/char-salsa-happy.png';

  const hasFollowUp = Boolean(chatData.followUpQuestion && chatData.followUpReplies?.length);
  const isChatDone = hasFollowUp ? Boolean(secondReply) : Boolean(firstReply);

  const handleChooseFirst = (reply) => {
    playChatPop();
    setFirstReply(reply);
  };

  const handleChooseSecond = (reply) => {
    playChatPop();
    setSecondReply(reply);
  };

  const handleFinish = () => {
    const combined = {};
    [firstReply?.affinityDelta, secondReply?.affinityDelta].forEach((delta) => {
      if (!delta) return;
      Object.entries(delta).forEach(([k, v]) => {
        combined[k] = (combined[k] || 0) + v;
      });
    });
    onCompleteDay(combined);
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-slate-950 via-[#0F172A] to-[#1E1B4B] px-4 py-6">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#CBD5E1]/35 bg-slate-900/95 shadow-2xl backdrop-blur-md">
        {/* Header HP */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            {hasBoth && !firstReply && (
              <button
                type="button"
                onClick={() => setSelectedSender(null)}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                title="Kembali ke Inbox"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div className="flex h-10 w-10 items-end justify-center overflow-hidden rounded-full border border-white/20 bg-slate-900">
              <img src={avatarSrc} alt={chatData.senderName} className="h-10 w-auto object-contain object-bottom" />
            </div>
            <div>
              <h3 className={`text-sm font-bold ${senderColor}`}>{chatData.senderName}</h3>
              <p className="text-[11px] text-emerald-400">Online • Hari {day} Malam</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-slate-900 px-2.5 py-1 text-xs">
            <Heart className="h-3.5 w-3.5 fill-[#F43F5E] text-[#F43F5E]" />
            <span className="font-bold text-[#F43F5E]">
              {affinity[chatData.senderId] ?? 0}
            </span>
          </div>
        </div>

        {/* Isi Chat */}
        <div className="flex max-h-[52dvh] flex-col gap-3 overflow-y-auto p-5">
          <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800/90 px-4 py-3 text-sm leading-relaxed text-slate-100">
            <p>{chatData.message}</p>
            <span className="mt-1 block text-[10px] text-slate-400">20:14</span>
          </div>

          {firstReply && (
            <>
              <div className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-sky-600/90 px-4 py-3 text-sm leading-relaxed text-white">
                <p>{firstReply.label}</p>
                <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-sky-100/80">
                  20:15 <CheckCheck className="h-3 w-3" />
                </span>
              </div>

              <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800/90 px-4 py-3 text-sm leading-relaxed text-slate-100">
                <p>{firstReply.reaction}</p>
                <span className="mt-1 block text-[10px] text-slate-400">20:16</span>
              </div>

              {hasFollowUp && (
                <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800/90 px-4 py-3 text-sm leading-relaxed text-slate-100">
                  <p>{chatData.followUpQuestion}</p>
                  <span className="mt-1 block text-[10px] text-slate-400">20:17</span>
                </div>
              )}
            </>
          )}

          {secondReply && (
            <>
              <div className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-sky-600/90 px-4 py-3 text-sm leading-relaxed text-white">
                <p>{secondReply.label}</p>
                <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-sky-100/80">
                  20:18 <CheckCheck className="h-3 w-3" />
                </span>
              </div>

              <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm border border-slate-700 bg-slate-800/90 px-4 py-3 text-sm leading-relaxed text-slate-100">
                <p>{secondReply.reaction}</p>
                <span className="mt-1 block text-[10px] text-slate-400">20:19</span>
              </div>
            </>
          )}
        </div>

        {/* Pilihan Balasan atau Tombol Tidur */}
        <div className="border-t border-slate-800 bg-slate-950/60 p-4">
          {!firstReply ? (
            <div className="flex flex-col gap-2">
              <p className="mb-1 text-[11px] font-medium text-slate-400">
                Pilih balasan untuk {chatData.senderName}:
              </p>
              {chatData.replies.map((reply, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChooseFirst(reply)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-left text-xs font-medium text-slate-100 transition hover:border-sky-400 hover:bg-slate-800"
                >
                  <span>{reply.label}</span>
                  <Send className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => onCompleteDay({})}
                className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-900/70 py-2 text-[11px] font-semibold text-slate-400 transition hover:border-slate-500 hover:text-slate-200"
              >
                <Moon className="h-3.5 w-3.5" />
                Abaikan Pesan &amp; Langsung Tidur (Rute Lone Wolf)
              </button>
            </div>
          ) : !isChatDone && hasFollowUp ? (
            <div className="flex flex-col gap-2">
              <p className="mb-1 text-[11px] font-medium text-slate-400">
                Balas pesan lanjutan:
              </p>
              {chatData.followUpReplies.map((reply, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChooseSecond(reply)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-left text-xs font-medium text-slate-100 transition hover:border-sky-400 hover:bg-slate-800"
                >
                  <span>{reply.label}</span>
                  <Send className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-indigo-500 active:scale-[0.99]"
            >
              <Moon className="h-4 w-4" />
              {day < 7 ? `Tidur & Lanjut ke Hari ${day + 1}` : 'Selesaikan Festival & Lihat Ending'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
