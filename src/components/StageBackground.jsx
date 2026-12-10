import React from 'react';

const SCENE_BACKGROUNDS = {
  // Chapter 1: Gerbang Senja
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

  // Chapter 2: Gema Gelanggang
  station_alley: '/assets/bg-station-alley.jpg',
  gor_plaza: '/assets/bg-gor-plaza.jpg',
  gor_arena: '/assets/bg-gor-arena.jpg',
  gor_parking: '/assets/bg-gor-parking.jpg',
  gor_corridor: '/assets/bg-gor-corridor.jpg',
  pasar_malam: '/assets/bg-pasar-malam.jpg',
  gor_balcony_night: '/assets/bg-gor-balcony-night.jpg',

  // Chapter 3: Bel Terakhir — Janji Nusantara
  border_bridge: '/assets/bg-border-bridge.jpg',
  archive_room: '/assets/bg-archive-room.jpg',
  taruna_yard: '/assets/bg-taruna-yard.jpg',
  flyover_dusk: '/assets/bg-flyover-dusk.jpg',
  final_clash_field: '/assets/bg-final-clash-field.jpg',
  graduation_gate: '/assets/bg-graduation-gate.jpg',

  // CG Event & Easter Egg (Portrait 3:4 -> ambient blur + object-contain)
  cg_nadia_bonding: '/assets/cg-nadia-bonding.jpg',
  cg_salsa_bonding: '/assets/cg-salsa-bonding.jpg',
  cg_mading_couple_fd: '/assets/cg-mading-couple-fd.jpg',
};

const PORTRAIT_CGS = new Set(['cg_nadia_bonding', 'cg_salsa_bonding', 'cg_mading_couple_fd']);

const AMBIENT_PARTICLES = [
  { left: '12%', top: '72%', delay: '0s', duration: '5.8s' },
  { left: '28%', top: '80%', delay: '1.2s', duration: '6.4s' },
  { left: '48%', top: '68%', delay: '0.6s', duration: '5.2s' },
  { left: '66%', top: '78%', delay: '2.1s', duration: '6.8s' },
  { left: '84%', top: '70%', delay: '1.5s', duration: '5.5s' },
];

export default function StageBackground({ scene = 'classroom', hasCharacters = true }) {
  const [imgFailed, setImgFailed] = React.useState(false);
  const bgSrc = SCENE_BACKGROUNDS[scene] || SCENE_BACKGROUNDS.classroom;
  const isCg = scene.startsWith('cg_');
  const isPortraitCg = PORTRAIT_CGS.has(scene);
  const isWarmScene =
    scene === 'sunset_gate' ||
    scene === 'rooftop_sunset' ||
    scene === 'hallway' ||
    scene === 'festival_yard' ||
    scene === 'festival_night' ||
    scene === 'taruna_yard' ||
    scene === 'final_clash_field' ||
    scene === 'pasar_malam' ||
    isCg;

  React.useEffect(() => {
    setImgFailed(false);
  }, [bgSrc]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${
        isWarmScene
          ? 'bg-gradient-to-b from-slate-950 via-[#1E1B4B] to-[#7C2D12]'
          : 'bg-gradient-to-b from-slate-950 via-[#0F172A] to-[#1E293B]'
      }`}
    >
      {!imgFailed && isPortraitCg ? (
        <>
          {/* Latar blur ambient agar CG portrait 3:4 tetap rapi di layar landscape */}
          <img
            src={bgSrc}
            alt=""
            draggable={false}
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl brightness-[0.45]"
          />
          <img
            key={bgSrc}
            src={bgSrc}
            alt={scene}
            draggable={false}
            onError={() => setImgFailed(true)}
            className="relative z-10 mx-auto h-full w-auto max-w-full object-contain drop-shadow-[0_0_32px_rgba(0,0,0,0.8)]"
          />
        </>
      ) : (
        !imgFailed && (
          <img
            key={bgSrc}
            src={bgSrc}
            alt={scene}
            draggable={false}
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover object-center transition-all duration-500 ${
              !isCg && hasCharacters
                ? 'scale-[1.03] blur-[1.5px] brightness-[0.88] saturate-[1.05]'
                : 'scale-100 blur-0 brightness-100'
            }`}
          />
        )
      )}

      {/* Partikel Cahaya / Debu Senja Melayang */}
      <div className="pointer-events-none absolute inset-0 z-10">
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

      {/* Vignette lembut agar teks dialog & karakter tetap menonjol */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-slate-950/45" />
    </div>
  );
}
