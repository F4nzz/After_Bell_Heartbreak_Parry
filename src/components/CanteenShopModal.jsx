import React, { useState } from 'react';
import { Coins, Flame, FlaskConical, Gift, Heart, Shield, ShoppingBag, Sparkles, Swords, X, Zap } from 'lucide-react';

const SHOP_ITEMS = [
  {
    id: 'isotonic',
    name: 'Minuman Isotonik',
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
  {
    id: 'gift_nadia',
    name: 'Roll Film Kamera (Hadiah Nadia)',
    cost: 60,
    desc: 'Langsung menambah +10 Affinity Nadia.',
    icon: <Gift className="h-4 w-4 text-indigo-300" />,
    type: 'gift',
    target: 'nadia',
  },
  {
    id: 'gift_salsa',
    name: 'Hand Wrap Baru (Hadiah Salsa)',
    cost: 60,
    desc: 'Langsung menambah +10 Affinity Salsa.',
    icon: <Gift className="h-4 w-4 text-orange-300" />,
    type: 'gift',
    target: 'salsa',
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

const GIFT_REACTIONS = {
  nadia: {
    name: 'Nadia (Ketua Mading)',
    img: '/assets/char-nadia-blush.png',
    accent: 'border-indigo-400/60 bg-indigo-950/90',
    lines: [
      '"H-hah? Roll film baru buat kameraku?! K-kamu ingat ukuran film yang sering kupakai... makasih banyak, Brian."',
      '"Jangan bilang kamu beli ini cuma biar nggak kusebut keras kepala lagi... tapi jujur, aku senang sekali."',
      '"Kalau begini terus, nanti aku jadi kehabisan alasan buat marahin kamu, tahu! Terima kasih, Brian."',
    ],
  },
  salsa: {
    name: 'Salsa (Kapten Silat)',
    img: '/assets/char-salsa-blush.png',
    accent: 'border-orange-400/60 bg-orange-950/90',
    lines: [
      '"WEH! Hand wrap baru?! Kok kamu peka banget sih tahu punyaku udah mulai robek?! Makasih banyak, Brian!"',
      '"Asli keren banget! Nanti pas sparring aku langsung pakai ini biar makin semangat—kamu emang partner terbaik!"',
      '"E-eh, tiba-tiba ngasih hadiah gini bikin salting tahu! Haha, makasih ya Brian, kuterima dengan senang hati!"',
    ],
  },
};

/**
 * Modal Kantin Sekolah (Beli Item & Hadiah Affinity) + Dojo Silat (Upgrade Skill Pasif).
 */
export default function CanteenShopModal({
  coins = 0,
  inventory = {},
  skills = {},
  canGiveGift = true,
  giftLockReason = null,
  onBuyItem,
  onBuySkill,
  onClose,
}) {
  const [tab, setTab] = useState('shop'); // 'shop' | 'skills'
  const [giftReaction, setGiftReaction] = useState(null);
  const [giftCount, setGiftCount] = useState(0);

  const handlePurchase = (item) => {
    if (coins < item.cost) return;
    if (item.type === 'gift' && !canGiveGift) return;
    onBuyItem(item);
    if (item.type === 'gift' && GIFT_REACTIONS[item.target]) {
      const profile = GIFT_REACTIONS[item.target];
      const line = profile.lines[giftCount % profile.lines.length];
      setGiftCount((c) => c + 1);
      setGiftReaction({
        ...profile,
        line,
        itemName: item.name,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CBD5E1]/40 bg-slate-900 p-5 sm:p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white">Kantin &amp; Dojo Pencak Silat</h2>
            <p className="text-xs text-slate-400">Belanjakan Koin Duel untuk Item, Hadiah, atau Upgrade Jurus</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-xs font-extrabold text-amber-300">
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
        <div className="mb-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTab('shop')}
            className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
              tab === 'shop'
                ? 'border-orange-400 bg-orange-500/20 text-orange-200'
                : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Toko Kantin &amp; Hadiah
          </button>
          <button
            type="button"
            onClick={() => setTab('skills')}
            className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition ${
              tab === 'skills'
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                : 'border-slate-700 bg-slate-950/60 text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Upgrade Jurus Silat
          </button>
        </div>

        {tab === 'shop' ? (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SHOP_ITEMS.map((item) => {
              const isGiftLocked = item.type === 'gift' && !canGiveGift;
              const canAfford = coins >= item.cost && !isGiftLocked;
              const owned = item.type === 'item' ? inventory[item.id] || 0 : null;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-slate-950/75 p-3.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {item.icon}
                        <h3 className="text-xs font-bold text-white">{item.name}</h3>
                      </div>
                      {owned !== null && (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                          Stok: {owned}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{item.desc}</p>
                  </div>

                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => handlePurchase(item)}
                    className={`mt-3 w-full rounded-lg py-1.5 text-xs font-bold transition ${
                      canAfford
                        ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                        : 'cursor-not-allowed bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isGiftLocked
                      ? giftLockReason || 'Terkunci (1x/Hari)'
                      : item.type === 'gift'
                      ? `Beri Hadiah (${item.cost} Koin)`
                      : `Beli (${item.cost} Koin)`}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-3">
            {DOJO_SKILLS.map((skill) => {
              const unlocked = Boolean(skills[skill.id]);
              const canAfford = coins >= skill.cost;
              return (
                <div
                  key={skill.id}
                  className={`flex items-center justify-between gap-4 rounded-xl border p-4 ${
                    unlocked
                      ? 'border-emerald-400/60 bg-emerald-950/30'
                      : 'border-slate-700/80 bg-slate-950/75'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-slate-900 p-2 border border-slate-700">
                      {skill.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{skill.name}</h3>
                      <p className="mt-0.5 text-xs text-slate-300">{skill.desc}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={unlocked || !canAfford}
                    onClick={() => onBuySkill(skill)}
                    className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      unlocked
                        ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-300'
                        : canAfford
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                        : 'cursor-not-allowed bg-slate-800 text-slate-500'
                    }`}
                  >
                    {unlocked ? 'Aktif ✓' : `${skill.cost} Koin`}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pop-up Reaksi Dialog Khusus saat Memberi Hadiah */}
      {giftReaction && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          onClick={() => setGiftReaction(null)}
        >
          <div
            className={`animate-emote-pop relative w-full max-w-md overflow-hidden rounded-2xl border-2 p-5 text-center shadow-2xl ${giftReaction.accent}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-300/60 bg-rose-500/25 px-3 py-1 text-[11px] font-extrabold text-rose-200">
              <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
              +10 Affinity! ({giftReaction.itemName})
            </span>

            <div className="my-3 flex justify-center">
              <img
                src={giftReaction.img}
                alt={giftReaction.name}
                className="h-44 w-auto object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)]"
              />
            </div>

            <p className="text-xs font-extrabold tracking-wide text-amber-300 uppercase">
              {giftReaction.name}
            </p>
            <p className="mt-2 rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-xs leading-relaxed text-slate-100">
              {giftReaction.line}
            </p>

            <button
              type="button"
              onClick={() => setGiftReaction(null)}
              className="mt-4 w-full rounded-xl bg-amber-500 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
            >
              Sama-sama!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

