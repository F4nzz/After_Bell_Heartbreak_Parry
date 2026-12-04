import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Zap } from 'lucide-react';

const CHARACTER_ASSETS = {
  brian: {
    src: '/assets/char-brian.png',
    isTransparent: true,
    expressions: {
      happy: '/assets/char-brian-happy.png',
      blush: '/assets/char-brian-happy.png',
      smirk: '/assets/char-brian-smirk.png',
      injured: '/assets/char-brian-injured.png',
      serious: '/assets/char-brian-serious.png',
      tense: '/assets/char-brian-serious.png',
    },
    alt: 'Brian - Protagonis SMA Nusantara Jaya',
    ring: 'drop-shadow-[0_12px_24px_rgba(56,189,248,0.35)]',
  },
  nadia: {
    src: '/assets/char-nadia.png',
    isTransparent: true,
    expressions: {
      happy: '/assets/char-nadia-happy.png',
      serious: '/assets/char-nadia-serious.png',
      tense: '/assets/char-nadia-serious.png',
      worried: '/assets/char-nadia-worried.png',
      camera: '/assets/char-nadia-camera.png',
      blush: '/assets/char-nadia-blush.png',
    },
    alt: 'Nadia - Ketua Tim Mading',
    ring: 'drop-shadow-[0_12px_24px_rgba(129,140,248,0.35)]',
  },
  salsa: {
    src: '/assets/char-salsa.png',
    isTransparent: true,
    expressions: {
      happy: '/assets/char-salsa-happy.png',
      serious: '/assets/char-salsa-serious.png',
      tense: '/assets/char-salsa-serious.png',
      injured: '/assets/char-salsa-injured.png',
      blush: '/assets/char-salsa-blush.png',
    },
    alt: 'Salsa - Kapten Ekskul Pencak Silat',
    ring: 'drop-shadow-[0_12px_24px_rgba(251,146,60,0.35)]',
  },
  raka: {
    src: '/assets/char-raka.png',
    isTransparent: true,
    expressions: {
      serious: '/assets/char-raka-serious.png',
      tense: '/assets/char-raka-tense.png',
      defeated: '/assets/char-raka-defeated.png',
    },
    alt: 'Raka - Ketua Geng Taruna Hitam',
    ring: 'drop-shadow-[0_12px_24px_rgba(244,63,94,0.35)]',
  },
  brawler: {
    src: '/assets/char-brawler.png',
    isTransparent: true,
    expressions: {
      serious: '/assets/char-brawler.png',
      tense: '/assets/char-brawler-tense.png',
    },
    alt: 'Brawler Taruna Hitam',
    ring: 'drop-shadow-[0_12px_24px_rgba(244,63,94,0.35)]',
  },
  striker: {
    src: '/assets/char-striker.png',
    isTransparent: true,
    expressions: {
      serious: '/assets/char-striker.png',
      tense: '/assets/char-striker-tense.png',
    },
    alt: 'Striker Taruna Hitam',
    ring: 'drop-shadow-[0_12px_24px_rgba(251,191,36,0.35)]',
  },
  elite_striker: {
    src: '/assets/char-elite-striker.png',
    isTransparent: true,
    expressions: {
      serious: '/assets/char-elite-striker.png',
      tense: '/assets/char-elite-striker-tense.png',
    },
    alt: 'Elite Striker Taruna Hitam',
    ring: 'drop-shadow-[0_12px_24px_rgba(245,158,11,0.45)]',
  },
  bruiser: {
    src: '/assets/char-bruiser.png',
    isTransparent: true,
    expressions: {
      serious: '/assets/char-bruiser.png',
      tense: '/assets/char-bruiser-tense.png',
    },
    alt: 'Algojo Taruna Hitam (Bruiser)',
    ring: 'drop-shadow-[0_12px_24px_rgba(239,68,68,0.45)]',
  },
  teacher: {
    src: '/assets/char-teacher.png',
    isTransparent: true,
    expressions: {
      happy: '/assets/char-teacher.png',
      normal: '/assets/char-teacher.png',
    },
    alt: 'Wali Kelas 11-A SMA Nusantara Jaya',
    ring: 'drop-shadow-[0_12px_24px_rgba(52,211,153,0.35)]',
  },
  junior: {
    src: '/assets/char-junior.png',
    isTransparent: true,
    expressions: {
      normal: '/assets/char-junior.png',
      tense: '/assets/char-junior.png',
      worried: '/assets/char-junior.png',
    },
    alt: 'Adik Kelas 10 SMA Nusantara Jaya',
    ring: 'drop-shadow-[0_12px_24px_rgba(148,163,184,0.35)]',
  },
  mom: {
    src: '/assets/char-mom.png',
    isTransparent: true,
    expressions: {
      normal: '/assets/char-mom.png',
      happy: '/assets/char-mom.png',
      worried: '/assets/char-mom.png',
    },
    alt: 'Ibu Brian',
    ring: 'drop-shadow-[0_12px_24px_rgba(251,191,36,0.35)]',
  },
};

/**
 * Potret karakter Visual Novel tanpa bingkai kotak (transparent PNG sprites):
 * - Otomatis berganti sprite sesuai ekspresi (normal, happy, serious, tense, blush)
 * - Animasi bicara (talk bounce) & anime emote overlay dinamis
 */
export default function CharacterPortrait({
  characterId,
  expression = 'normal',
  isActive = true,
  isSpeaking = false,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);
  const asset = CHARACTER_ASSETS[characterId];

  useEffect(() => {
    setImgError(false);
  }, [characterId, expression]);

  if (!asset || imgError) {
    return null;
  }

  const resolvedSrc = asset.expressions?.[expression] || asset.src;

  const dimClass = isActive
    ? 'opacity-100 scale-100 brightness-100'
    : 'opacity-55 scale-[0.95] brightness-70';

  const motionClass = isSpeaking
    ? 'animate-vn-talk'
    : isActive && (expression === 'serious' || expression === 'tense')
    ? 'animate-vn-tense'
    : isActive
    ? 'animate-vn-float'
    : '';

  return (
    <div
      className={`relative aspect-[3/4] overflow-visible select-none transition-all duration-300 ease-out ${dimClass} ${motionClass} ${className}`}
    >
      <div className={`relative h-full w-full overflow-visible ${asset.ring}`}>
        <img
          key={resolvedSrc}
          src={resolvedSrc}
          alt={asset.alt}
          onError={() => setImgError(true)}
          draggable={false}
          className="h-full w-full object-contain object-bottom transition duration-200"
        />
      </div>

      {/* Anime Emote Badges di Sudut Atas Karakter Aktif */}
      {isActive && expression === 'blush' && (
        <div
          key={`blush-${characterId}`}
          className="animate-emote-pop pointer-events-none absolute right-0 top-1 flex items-center gap-1 rounded-full border border-rose-300/70 bg-rose-500/90 px-2.5 py-1 text-[11px] font-black text-white shadow-lg"
        >
          <Heart className="h-3.5 w-3.5 fill-white text-white" />
          <span>///</span>
        </div>
      )}

      {isActive && expression === 'happy' && (
        <div
          key={`happy-${characterId}`}
          className="animate-emote-pop pointer-events-none absolute right-0 top-1 flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-500/90 px-2 py-1 text-white shadow-lg"
        >
          <Sparkles className="h-3.5 w-3.5 fill-white" />
        </div>
      )}

      {isActive && (expression === 'serious' || expression === 'tense') && (
        <div
          key={`serious-${characterId}`}
          className="animate-emote-pop pointer-events-none absolute right-0 top-1 flex items-center gap-1 rounded-full border border-indigo-300/60 bg-slate-900/90 px-2 py-1 text-orange-400 shadow-lg"
        >
          <Zap className="h-3.5 w-3.5 fill-orange-400" />
        </div>
      )}
    </div>
  );
}
