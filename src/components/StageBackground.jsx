import React from 'react';

const SCENE_BACKGROUNDS = {
  classroom: '/assets/bg-classroom.jpg',
  library: '/assets/bg-library.jpg',
  canteen: '/assets/bg-canteen.jpg',
  sunset_gate: '/assets/bg-sunset-gate.jpg',
  front_gate_day: '/assets/bg-front-gate-day.jpg',
  hallway: '/assets/bg-hallway.jpg',
  festival_yard: '/assets/bg-festival-yard.jpg',
  cg_nadia_bonding: '/assets/cg-nadia-bonding.jpg',
  cg_salsa_bonding: '/assets/cg-salsa-bonding.jpg',
};

const AMBIENT_PARTICLES = [
  { left: '12%', top: '72%', delay: '0s', duration: '5.8s' },
  { left: '28%', top: '80%', delay: '1.2s', duration: '6.4s' },
  { left: '48%', top: '68%', delay: '0.6s', duration: '5.2s' },
  { left: '66%', top: '78%', delay: '2.1s', duration: '6.8s' },
  { left: '84%', top: '70%', delay: '1.5s', duration: '5.5s' },
];

/**
 * Latar belakang adegan Visual Novel dengan:
 * - Soft depth-of-field (blur tipis 1.5px) saat ada karakter di depan agar sprite menyatu & tidak bertabrakan dengan detail latar.
 * - 100% tajam tanpa blur pada adegan CG Bonding.
 * - Gradasi vignette sinematik & partikel atmosfer.
 */
export default function StageBackground({ scene = 'classroom', hasCharacters = true }) {
  const bgSrc = SCENE_BACKGROUNDS[scene] || SCENE_BACKGROUNDS.classroom;
  const isCg = scene.startsWith('cg_');
  const isWarmScene = scene === 'sunset_gate' || scene === 'hallway' || scene === 'festival_yard' || isCg;

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-950">
      <img
        key={bgSrc}
        src={bgSrc}
        alt={scene}
        draggable={false}
        className={`h-full w-full object-cover object-center transition-all duration-500 ${
          !isCg && hasCharacters
            ? 'scale-[1.03] blur-[1.5px] brightness-[0.88] saturate-[1.05]'
            : 'scale-100 blur-0 brightness-100'
        }`}
      />

      {/* Partikel Cahaya / Debu Senja Melayang */}
      <div className="pointer-events-none absolute inset-0">
        {AMBIENT_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`animate-ember absolute h-2 w-2 rounded-full blur-[0.5px] ${
              isWarmScene
                ? 'bg-amber-300/75 shadow-[0_0_10px_rgba(251,191,36,0.85)]'
                : 'bg-white/45 shadow-[0_0_8px_rgba(255,255,255,0.5)]'
            }`}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Vignette Sinematik agar fokus mata tertuju ke karakter & dialog */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,6,23,0.65)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
    </div>
  );
}
