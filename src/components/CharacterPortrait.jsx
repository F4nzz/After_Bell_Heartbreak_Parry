import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Zap } from 'lucide-react';

const CHARACTER_ASSETS = {
  // === 4 KARAKTER UTAMA (MULTI-EKSPRESI VN) ===
  brian: {
    src: '/assets/char-brian.png',
    expressions: {
      normal: '/assets/char-brian.png',
      happy: '/assets/char-brian-happy.png',
      serious: '/assets/char-brian-serious.png',
      tense: '/assets/char-brian-serious.png',
      smirk: '/assets/char-brian-smirk.png',
      injured: '/assets/char-brian-injured.png',
      shocked: '/assets/char-brian-shocked.png',
    },
    alt: 'Brian Pratama - Protagonis SMA Nusantara Jaya',
    ring: 'drop-shadow-[0_12px_24px_rgba(56,189,248,0.35)]',
  },
  brian_nobag: {
    src: '/assets/char-brian-nobag.png',
    expressions: {
      normal: '/assets/char-brian-nobag.png',
      happy: '/assets/char-brian-nobag-happy.png',
      serious: '/assets/char-brian-nobag-serious.png',
      tense: '/assets/char-brian-nobag-serious.png',
      smirk: '/assets/char-brian-nobag-smirk.png',
      injured: '/assets/char-brian-nobag-injured.png',
      shocked: '/assets/char-brian-nobag-shocked.png',
    },
    alt: 'Brian Pratama - Dalam Ruangan (Tanpa Tas)',
    ring: 'drop-shadow-[0_12px_24px_rgba(56,189,248,0.35)]',
  },
  nadia: {
    src: '/assets/char-nadia.png',
    expressions: {
      normal: '/assets/char-nadia.png',
      happy: '/assets/char-nadia-happy.png',
      serious: '/assets/char-nadia-serious.png',
      tense: '/assets/char-nadia-serious.png',
      worried: '/assets/char-nadia-worried.png',
      blush: '/assets/char-nadia-blush.png',
      camera: '/assets/char-nadia-camera.png',
    },
    alt: 'Nadia Larasati - Ketua Tim Mading',
    ring: 'drop-shadow-[0_12px_24px_rgba(129,140,248,0.35)]',
  },
  salsa: {
    src: '/assets/char-salsa.png',
    expressions: {
      normal: '/assets/char-salsa.png',
      happy: '/assets/char-salsa-happy.png',
      serious: '/assets/char-salsa-serious.png',
      tense: '/assets/char-salsa-serious.png',
      blush: '/assets/char-salsa-blush.png',
      injured: '/assets/char-salsa-injured.png',
    },
    alt: 'Salsa Kirana Putri - Kapten Ekskul Pencak Silat',
    ring: 'drop-shadow-[0_12px_24px_rgba(251,146,60,0.35)]',
  },
  raka: {
    src: '/assets/char-raka.png',
    expressions: {
      normal: '/assets/char-raka.png',
      serious: '/assets/char-raka-serious.png',
      tense: '/assets/char-raka-tense.png',
      defeated: '/assets/char-raka-defeated.png',
    },
    alt: 'Raka Mahendra - Ketua Geng Taruna Hitam',
    ring: 'drop-shadow-[0_12px_24px_rgba(244,63,94,0.35)]',
  },

  // === ANTAGONIS UTAMA & SEKUTU MULTI-EKSPRESI CH. 2–3 ===
  bara: {
    src: '/assets/char-bara.png',
    expressions: {
      normal: '/assets/char-bara.png',
      serious: '/assets/char-bara-serious.png',
      tense: '/assets/char-bara-tense.png',
      defeated: '/assets/char-bara-defeated.png',
    },
    alt: 'Bara Kusuma - Ketua Sindikat Rantai Malam',
    ring: 'drop-shadow-[0_12px_24px_rgba(220,38,38,0.45)]',
  },
  damar: {
    src: '/assets/char-damar.png',
    expressions: {
      normal: '/assets/char-damar.png',
      serious: '/assets/char-damar-serious.png',
      tense: '/assets/char-damar-tense.png',
      defeated: '/assets/char-damar-defeated.png',
    },
    alt: 'Damar Wijaya - Pendiri Aliansi Gerhana',
    ring: 'drop-shadow-[0_12px_24px_rgba(245,158,11,0.5)]',
  },
  reza: {
    src: '/assets/char-reza.png',
    expressions: {
      normal: '/assets/char-reza.png',
      happy: '/assets/char-reza-happy.png',
      serious: '/assets/char-reza-serious.png',
      injured: '/assets/char-reza-injured.png',
    },
    alt: 'Reza - SMK Taruna Karya',
    ring: 'drop-shadow-[0_12px_24px_rgba(244,63,94,0.35)]',
  },
  arga: {
    src: '/assets/char-arga.png',
    expressions: {
      normal: '/assets/char-arga.png',
      serious: '/assets/char-arga-serious.png',
      tense: '/assets/char-arga-tense.png',
      defeated: '/assets/char-arga-defeated.png',
    },
    alt: 'Arga - Panglima Lapangan Gerhana',
    ring: 'drop-shadow-[0_12px_24px_rgba(220,38,38,0.45)]',
  },
  fahri: {
    src: '/assets/char-fahri.png',
    expressions: {
      normal: '/assets/char-fahri.png',
      happy: '/assets/char-fahri-happy.png',
      camera: '/assets/char-fahri-camera.png',
      serious: '/assets/char-fahri-serious.png',
    },
    alt: 'Fahri Akbar Indratama - Cameo Spesial 2024',
    ring: 'drop-shadow-[0_12px_24px_rgba(251,191,36,0.45)]',
  },
  diva: {
    src: '/assets/char-diva.png',
    expressions: {
      normal: '/assets/char-diva.png',
      happy: '/assets/char-diva-happy.png',
      blush: '/assets/char-diva-blush.png',
      worried: '/assets/char-diva-worried.png',
    },
    alt: 'Diva Rahma Novitasari - Cameo Spesial & Muse 2024',
    ring: 'drop-shadow-[0_12px_24px_rgba(244,114,182,0.45)]',
  },

  // === PENDUKUNG CHAPTER 1–3 ===
  teacher: { src: '/assets/char-teacher.png', alt: 'Bu Ambar - Wali Kelas 11-A', ring: 'drop-shadow-[0_12px_24px_rgba(52,211,153,0.35)]' },
  ujang: { src: '/assets/char-ujang.png', alt: 'Mang Ujang - Penjaga Kantin Sekolah', ring: 'drop-shadow-[0_12px_24px_rgba(251,146,60,0.35)]' },
  asep: { src: '/assets/char-asep.png', alt: 'Kang Asep - Pelatih Ekskul Silat', ring: 'drop-shadow-[0_12px_24px_rgba(245,158,11,0.4)]' },
  hendra: { src: '/assets/char-hendra.png', alt: 'Pak Hendra - Satpam Sekolah', ring: 'drop-shadow-[0_12px_24px_rgba(148,163,184,0.35)]' },
  dimas: { src: '/assets/char-dimas.png', alt: 'Dimas - Teman Sekelas 11-A', ring: 'drop-shadow-[0_12px_24px_rgba(56,189,248,0.35)]' },
  bagas: { src: '/assets/char-bagas.png', alt: 'Bagas - Teman Sekelas 11-A', ring: 'drop-shadow-[0_12px_24px_rgba(56,189,248,0.35)]' },
  junior: { src: '/assets/char-junior.png', alt: 'Reno - Adik Kelas 10', ring: 'drop-shadow-[0_12px_24px_rgba(148,163,184,0.35)]' },
  mom: { src: '/assets/char-mom.png', alt: 'Ibu Brian', ring: 'drop-shadow-[0_12px_24px_rgba(251,191,36,0.35)]' },
  vina: { src: '/assets/char-vina.png', alt: 'Vina Maharani - Ketua OSIS', ring: 'drop-shadow-[0_12px_24px_rgba(16,185,129,0.35)]' },
  tari: { src: '/assets/char-tari.png', alt: 'Tari - Anggota PMR / UKS', ring: 'drop-shadow-[0_12px_24px_rgba(244,63,94,0.35)]' },
  citra: { src: '/assets/char-citra.png', alt: 'Citra - Wakil Ketua Mading', ring: 'drop-shadow-[0_12px_24px_rgba(129,140,248,0.35)]' },
  // brawler & striker belum memiliki PNG khusus sendiri — sengaja dikosongkan (tidak menempel karakter lain)
  elite_striker: { src: '/assets/char-elite-striker.png', alt: 'Gilang "Kapak" - Letnan Taruna Hitam', ring: 'drop-shadow-[0_12px_24px_rgba(245,158,11,0.45)]' },
  bruiser: { src: '/assets/char-bruiser.png', alt: 'Guntur - Kepala Algojo Taruna Hitam', ring: 'drop-shadow-[0_12px_24px_rgba(239,68,68,0.45)]' },
  fajar: { src: '/assets/char-fajar.png', alt: 'Fajar - Atlet Pencak Silat POPDA', ring: 'drop-shadow-[0_12px_24px_rgba(251,146,60,0.35)]' },
  clarissa: { src: '/assets/char-clarissa.png', alt: 'Clarissa Putri - SMA Harapan Bangsa', ring: 'drop-shadow-[0_12px_24px_rgba(6,182,212,0.35)]' },
  bangjek: { src: '/assets/char-bangjek.png', alt: 'Bang Jek - MC Arena POPDA', ring: 'drop-shadow-[0_12px_24px_rgba(250,204,21,0.35)]' },
  dion: { src: '/assets/char-dion.png', alt: 'Dion "Belut" - Bandar Taruhan Rantai Malam', ring: 'drop-shadow-[0_12px_24px_rgba(239,68,68,0.4)]' },
  hendri: { src: '/assets/char-hendri.png', alt: 'Hendri "Kobra" - Kapten Grappler Rantai Malam', ring: 'drop-shadow-[0_12px_24px_rgba(168,85,247,0.45)]' },
  vero: { src: '/assets/char-vero.png', alt: 'Vero - Atlet Bayaran Rantai Malam', ring: 'drop-shadow-[0_12px_24px_rgba(239,68,68,0.4)]' },
  suryo: { src: '/assets/char-suryo.png', alt: 'Pak Suryo - Kepala Sekolah SMA Nusantara Jaya', ring: 'drop-shadow-[0_12px_24px_rgba(16,185,129,0.35)]' },
  ratna: { src: '/assets/char-ratna.png', alt: 'Bu Ratna - Guru BK', ring: 'drop-shadow-[0_12px_24px_rgba(20,184,166,0.35)]' },
  kevin: { src: '/assets/char-kevin.png', alt: 'Kevin Wijaya - SMK Bhakti Utama', ring: 'drop-shadow-[0_12px_24px_rgba(56,189,248,0.35)]' },
  siska: { src: '/assets/char-siska.png', alt: 'Siska Amelia - Sekretaris OSIS SMK Taruna Karya', ring: 'drop-shadow-[0_12px_24px_rgba(99,102,241,0.35)]' },
  renoir: { src: '/assets/char-renoir.png', alt: 'Renoir "Bayang" - Komandan Gerhana', ring: 'drop-shadow-[0_12px_24px_rgba(139,92,246,0.45)]' },
  trio_gerhana: { src: '/assets/char-trio-gerhana.png', alt: 'Trio Elit Gerhana (Kael, Bima, Zaki)', ring: 'drop-shadow-[0_12px_24px_rgba(245,158,11,0.45)]' },

  // === SILUET & FIGURAN ===
  // === KROCO MUSUH TARUNA HITAM ===
  brawler: { src: '/assets/char-brawler.png', alt: 'Brawler Taruna Hitam', ring: 'drop-shadow-[0_12px_24px_rgba(249,115,22,0.45)]' },
  striker: { src: '/assets/char-striker.png', alt: 'Striker Taruna Hitam', ring: 'drop-shadow-[0_12px_24px_rgba(244,63,94,0.45)]' },

  // === SILUET NARATIF & KROCO MUSUH ===
  silhouette_mystery: { src: '/assets/char-silhouette-mystery.png', alt: 'Sosok Misterius', ring: 'drop-shadow-[0_12px_24px_rgba(220,38,38,0.5)]' },
  silhouette_taruna: { src: '/assets/char-silhouette-taruna.png', alt: 'Anggota Taruna Hitam', ring: 'drop-shadow-[0_12px_24px_rgba(249,115,22,0.4)]' },
  silhouette_rantai: { src: '/assets/char-silhouette-rantai.png', alt: 'Penagih Rantai Malam', ring: 'drop-shadow-[0_12px_24px_rgba(220,38,38,0.45)]' },
  silhouette_gerhana: { src: '/assets/char-silhouette-gerhana.png', alt: 'Pasukan Gerhana', ring: 'drop-shadow-[0_12px_24px_rgba(245,158,11,0.45)]' },
  silhouette_crowd: { src: '/assets/char-silhouette-crowd.png', alt: 'Siswa SMA Nusantara Jaya', ring: 'drop-shadow-[0_12px_24px_rgba(148,163,184,0.3)]' },
};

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

  const resolvedSrc = asset.expressions?.[expression] || asset.src;

  return (
    <div
      className={`relative aspect-[3/4] overflow-visible select-none transition-all duration-300 ease-out ${dimClass} ${motionClass} ${className}`}
    >
      <div className={`relative h-full w-full overflow-visible ${asset.ring}`}>
        <img
          key={resolvedSrc}
          src={resolvedSrc}
          alt={asset.alt}
          draggable={false}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain object-bottom"
        />

        {/* Anime Emote Overlay */}
        {isActive && expression === 'blush' && (
          <div className="animate-emote-pop pointer-events-none absolute right-2 top-3 flex items-center gap-1 rounded-full border border-rose-300/80 bg-rose-500/90 px-2 py-1 text-white shadow-lg">
            <Heart className="h-3.5 w-3.5 fill-white" />
          </div>
        )}
        {isActive && expression === 'happy' && (
          <div className="animate-emote-pop pointer-events-none absolute right-2 top-3 flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-400/90 p-1.5 text-slate-950 shadow-lg">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
        )}
        {isActive && (expression === 'tense' || expression === 'serious') && (
          <div className="animate-emote-pop pointer-events-none absolute right-2 top-3 flex items-center gap-1 rounded-full border border-rose-300/80 bg-rose-600/95 px-2 py-0.5 text-[11px] font-black text-white shadow-lg">
            <Zap className="h-3 w-3 fill-amber-300 text-amber-300" />
            <span>!</span>
          </div>
        )}
      </div>
    </div>
  );
}
