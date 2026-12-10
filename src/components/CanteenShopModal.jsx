import React, { useState } from 'react';
import { Coins, Flame, FlaskConical, Heart, MessageCircle, Shield, ShoppingBag, Sparkles, Swords, X, Zap } from 'lucide-react';

const SHOP_ITEMS = [
  {
    id: 'isotonic',
    name: 'Es Teh Jumbo / Isotonik',
    cost: 25,
    desc: 'Stok item duel: Pulihkan +30 HP secara instan.',
    icon: <FlaskConical className="h-4 w-4 text-emerald-300" />,
    type: 'item',
  },
  {
    id: 'chalk',
    name: 'Kapur Silat',
    cost: 35,
    desc: 'Stok item duel: Focus Mode 6s (+50% Counter DMG).',
    icon: <Flame className="h-4 w-4 text-amber-300" />,
    type: 'item',
  },
  {
    id: 'flash',
    name: 'Bom Kapur',
    cost: 40,
    desc: 'Stok item duel: Batalkan serangan lawan & Stun 1.6s.',
    icon: <Zap className="h-4 w-4 text-sky-300" />,
    type: 'item',
  },
];

const DOJO_SKILLS = [
  {
    id: 'parryHeal',
    name: 'Napas Silat (Parry Heal)',
    cost: 80,
    desc: 'Setiap berhasil Perfect Parry memulihkan +6 HP Brian.',
    icon: <Heart className="h-4 w-4 text-emerald-400" />,
  },
  {
    id: 'heavyCounter',
    name: 'Pukulan Balik Tajam',
    cost: 90,
    desc: 'Menambah +8 DMG permanen pada setiap Counter Critical.',
    icon: <Swords className="h-4 w-4 text-amber-400" />,
  },
  {
    id: 'ironWill',
    name: 'Tekad Baja (Iron Will)',
    cost: 100,
    desc: 'Menambah +20 Max HP secara permanen di semua duel.',
    icon: <Shield className="h-4 w-4 text-sky-400" />,
  },
];

const MANG_UJANG_LINES = [
  '"Risol Mayo sama Es Teh Jumbo lagi laris manis nih, A! Scan QRIS-nya pelan-pelan ya, sinyal kantin suka malu-malu!"',
  '"Katanya anak baru 11-A kemarin ngusir preman di gerbang belakang? Mantap atuh, tapi jangan lupa makan biar nggak masuk angin!"',
  '"Eh, A Brian! Karena kamu sering mampir ngobrol, Mang Ujang mau kasih titipan spesial dari Kak Fahri buat Kak Diva — Gantungan Kunci Couple F & D! Bawa ini pas duel, refleks & semangat kamu bakal makin menyala!"',
];

/**
 * Modal Kantin Mang Ujang (Item Duel + Easter Egg Ngobrol 3x) & Dojo Kang Asep (Upgrade Skill Pasif).
 */
export default function CanteenShopModal({
  coins = 0,
  inventory = {},
  skills = {},
  mangUjangTalks = 0,
  coupleKeychain = false,
  onTalkMangUjang,
  onBuyItem,
  onBuySkill,
  onClose,
}) {
  const [tab, setTab] = useState('shop'); // 'shop' | 'skills'
  const [ujangDialog, setUjangDialog] = useState(null);

  const handleTalk = () => {
    const nextCount = mangUjangTalks + 1;
    const idx = Math.min(MANG_UJANG_LINES.length - 1, nextCount - 1);
    setUjangDialog({
      line: MANG_UJANG_LINES[idx],
      unlockedNow: !coupleKeychain && nextCount >= 3,
    });
    onTalkMangUjang?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 sm:p-4 backdrop-blur-sm">
      <div className="relative flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-5 sm:py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">Kantin Mang Ujang &amp; Dojo Kang Asep</h2>
              <p className="text-[11px] text-slate-400">Siapkan bekal duel &amp; jurus pasif Pencak Silat</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-extrabold text-amber-300">
              <Coins className="h-3.5 w-3.5" />
              {coins} Koin
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid shrink-0 grid-cols-2 gap-2 border-b border-slate-800 bg-slate-950/60 px-4 py-2.5 sm:px-5">
          <button
            type="button"
            onClick={() => setTab('shop')}
            className={`rounded-xl border py-2 text-xs font-bold transition ${
              tab === 'shop'
                ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Kantin Mang Ujang (Item)
          </button>
          <button
            type="button"
            onClick={() => setTab('skills')}
            className={`rounded-xl border py-2 text-xs font-bold transition ${
              tab === 'skills'
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                : 'border-slate-700 bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Dojo Kang Asep (Skill Pasif)
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 sm:p-5 space-y-3">
          {tab === 'shop' ? (
            <>
              {/* Panel Interaksi Mang Ujang (Easter Egg Gantungan Kunci Couple F & D) */}
              <div className="rounded-xl border border-orange-400/35 bg-gradient-to-r from-orange-950/50 via-slate-900 to-rose-950/40 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {coupleKeychain && (
                      <img
                        src="/assets/cg-keychain-fd.png"
                        alt="Gantungan Kunci Couple F & D"
                        className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_10px_rgba(244,114,182,0.65)]"
                      />
                    )}
                    <div>
                      <p className="text-xs font-extrabold text-orange-200">
                        Mang Ujang • Penjaga Kantin QRIS
                      </p>
                      <p className="text-[11px] text-slate-300">
                        {coupleKeychain
                          ? '★ Gantungan Kunci Couple F & D Aktif! (+15% CD/Gauge & Kilatan Parry Emas-Merah Muda)'
                          : `Ajak ngobrol Mang Ujang (${Math.min(mangUjangTalks, 3)}/3) untuk mendengar cerita rahasia kantin.`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleTalk}
                    className="flex items-center gap-1.5 rounded-lg border border-orange-400/50 bg-orange-500/20 px-3 py-1.5 text-xs font-bold text-orange-100 transition hover:bg-orange-500/35 active:scale-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Ngobrol
                  </button>
                </div>
                {ujangDialog && (
                  <div className="mt-2.5 rounded-lg border border-amber-400/30 bg-slate-950/80 p-2.5 text-xs leading-relaxed text-amber-100">
                    {ujangDialog.line}
                    {ujangDialog.unlockedNow && (
                      <div className="mt-1.5 flex items-center gap-1.5 font-extrabold text-pink-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        EASTER EGG TERBUKA: Gantungan Kunci Couple F &amp; D (Kak Fahri &amp; Kak Diva)!
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Daftar Item */}
              <div className="space-y-2.5">
                {SHOP_ITEMS.map((item) => {
                  const owned = inventory[item.id] ?? 0;
                  const canAfford = coins >= item.cost;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-950/70 p-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900">
                          {item.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-white">{item.name}</h3>
                            <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                              Stok: {owned}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-400">{item.desc}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyItem(item)}
                        className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                          canAfford
                            ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 hover:bg-amber-500/35 active:scale-95'
                            : 'cursor-not-allowed border-slate-800 bg-slate-900 text-slate-600'
                        }`}
                      >
                        {item.cost} Koin
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="space-y-2.5">
              {DOJO_SKILLS.map((sk) => {
                const unlocked = Boolean(skills[sk.id]);
                const canAfford = coins >= sk.cost && !unlocked;
                return (
                  <div
                    key={sk.id}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${
                      unlocked
                        ? 'border-emerald-500/40 bg-emerald-950/20'
                        : 'border-slate-700/80 bg-slate-950/70'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900">
                        {sk.icon}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">{sk.name}</h3>
                        <p className="mt-0.5 text-xs text-slate-400">{sk.desc}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuySkill(sk)}
                      className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                        unlocked
                          ? 'cursor-default border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : canAfford
                          ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/35 active:scale-95'
                          : 'cursor-not-allowed border-slate-800 bg-slate-900 text-slate-600'
                      }`}
                    >
                      {unlocked ? 'Aktif ✓' : `${sk.cost} Koin`}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
