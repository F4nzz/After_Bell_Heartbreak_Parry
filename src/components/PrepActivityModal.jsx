import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Coins, Dumbbell, Shield, Sparkles, Utensils, X } from 'lucide-react';
import { playCounterCrit, playParryClang, playStrikeHit, playSupportChime } from '../utils/soundSynth';

const DAILY_INTEL = {
  1: {
    enemy: 'Brawler Taruna Hitam',
    tip: 'Pukulan lurus berirama stabil. Cocok untuk melatih Perfect Parry di Zona Emas dan mengisi Kuda-Kuda musuh.',
  },
  2: {
    enemy: 'Duo Brawler Taruna Hitam (2 Wave)',
    tip: 'Waspada 2 lawan bergantian! Hemat HP di Wave 1, simpan Support atau Item untuk Wave 2.',
  },
  3: {
    enemy: 'Striker Taruna Hitam',
    tip: 'Sering melakukan FEINT (berhenti sejenak di tengah bar lalu melesat). Jangan terburu-buru menekan Block!',
  },
  4: {
    enemy: 'Elite Striker Taruna Hitam (MINI BOSS)',
    tip: 'MINI BOSS 2 Fase! Fase 2 (HP ≤ 50%) masuk Elite Overdrive dengan 2-Hit Combo Feint → Serangan Merah!',
  },
  5: {
    enemy: 'Algojo Taruna Hitam (Bruiser)',
    tip: 'Dominan serangan berat (Zona Merah). Wajib DODGE — incar Zona Emas untuk Perfect Dodge + Stun!',
  },
  6: {
    enemy: 'Duo Algojo Taruna Hitam (2 Wave)',
    tip: 'Dua petarung raksasa beruntun dengan serangan merah berat. Gunakan Kapur Silat atau Bom Kapur di saat kritis.',
  },
  7: {
    enemy: 'Raka Mahendra — Ketua Taruna Hitam (Final Boss)',
    tip: '3 Fase + Enrage Mode + Tendangan Sabit 3-Hit. Jaga tempo Perfect Parry & incar Cinematic KO di HP ≤ 22%!',
  },
};

/**
 * Modal Slot Aktivitas Persiapan Harian (1x per hari sebelum After Bell):
 * 1. Mini-Game Latihan Refleks Matras Silat (3 ketukan timing cepat)
 * 2. Bantu Kantin Bu Sri (+35 Koin)
 * 3. Piket & Riset Intel Mading (+20 Koin & +20% Support Gauge)
 */
export default function PrepActivityModal({ day = 1, onCompletePrep, onClose }) {
  const [mode, setMode] = useState('select'); // 'select' | 'reflex' | 'result'
  const [round, setRound] = useState(1);
  const [hits, setHits] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [roundFeedback, setRoundFeedback] = useState('Tekan TANGKIS atau Spasi tepat di ZONA EMAS!');
  const [resultData, setResultData] = useState(null);

  const cursorRef = useRef(0);
  const dirRef = useRef(1);
  const roundRef = useRef(1);
  const hitsRef = useRef(0);
  const lockedRef = useRef(false);
  const roundTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (roundTimerRef.current) clearTimeout(roundTimerRef.current);
    };
  }, []);

  const intel = DAILY_INTEL[day] || DAILY_INTEL[1];
  const isSoloDay = day <= 3;
  const goldStart = 0.4;
  const goldEnd = 0.62;

  useEffect(() => {
    if (mode !== 'reflex') return undefined;
    let animId;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!lockedRef.current) {
        const speed = 1.15 + (roundRef.current - 1) * 0.25;
        let next = cursorRef.current + dirRef.current * speed * dt;
        if (next >= 1) {
          next = 1;
          dirRef.current = -1;
        } else if (next <= 0) {
          next = 0;
          dirRef.current = 1;
        }
        cursorRef.current = next;
        setCursor(next);
      }
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [mode]);

  const finishReflex = (finalHits) => {
    const reward =
      finalHits === 3
        ? {
            title: 'Refleks Sempurna! (3/3)',
            desc: 'Kuda-kuda Brian tajam luar biasa! Stamina & fokus meningkat maksimal untuk duel sore ini.',
            coins: isSoloDay ? 20 : 15,
            buff: { bonusHp: isSoloDay ? 25 : 20, bonusSupport: isSoloDay ? 0 : 15 },
          }
        : finalHits === 2
        ? {
            title: 'Latihan Mantap! (2/3)',
            desc: 'Ritme tangkisan makin terasa. Tubuh Brian siap menghadapi duel After Bell.',
            coins: isSoloDay ? 15 : 10,
            buff: { bonusHp: isSoloDay ? 16 : 12, bonusSupport: isSoloDay ? 0 : 10 },
          }
        : {
            title: 'Pemanasan Cukup (1/3)',
            desc: 'Setidaknya otot sudah lemas dan siap bertarung sore nanti.',
            coins: 5,
            buff: { bonusHp: 8, bonusSupport: 0 },
          };
    setResultData(reward);
    setMode('result');
  };

  const handleTapReflex = () => {
    if (mode !== 'reflex' || lockedRef.current) return;
    lockedRef.current = true;
    const pos = cursorRef.current;
    const isHit = pos >= goldStart && pos <= goldEnd;
    if (isHit) {
      hitsRef.current += 1;
      setHits(hitsRef.current);
      playParryClang();
      setRoundFeedback(`Ronde ${roundRef.current}/3: SEMPURNA! ★`);
    } else {
      playStrikeHit();
      setRoundFeedback(`Ronde ${roundRef.current}/3: Meleset sedikit!`);
    }

    roundTimerRef.current = setTimeout(() => {
      if (roundRef.current >= 3) {
        finishReflex(hitsRef.current);
      } else {
        roundRef.current += 1;
        setRound(roundRef.current);
        cursorRef.current = 0;
        dirRef.current = 1;
        setCursor(0);
        lockedRef.current = false;
        setRoundFeedback(`Ronde ${roundRef.current}/3 — Lebih cepat! Incar ZONA EMAS!`);
      }
    }, 520);
  };

  const tapRef = useRef(handleTapReflex);
  tapRef.current = handleTapReflex;

  useEffect(() => {
    if (mode !== 'reflex') return undefined;
    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        tapRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode]);

  const startReflexGame = () => {
    roundRef.current = 1;
    hitsRef.current = 0;
    cursorRef.current = 0;
    dirRef.current = 1;
    lockedRef.current = false;
    setRound(1);
    setHits(0);
    setCursor(0);
    setRoundFeedback('Ronde 1/3 — Tekan TANGKIS atau Spasi tepat di ZONA EMAS!');
    setMode('reflex');
  };

  const chooseCanteenHelp = () => {
    playSupportChime();
    setResultData({
      title: 'Bantu Kantin Bu Sri',
      desc: 'Brian membantu mengangkat nampan bakso dan es teh saat jam ramai. Bu Sri menyelipkan uang jajan ekstra sebagai ucapan terima kasih!',
      coins: 35,
      buff: { bonusHp: 0, bonusSupport: 0 },
    });
    setMode('result');
  };

  const chooseMadingIntel = () => {
    playCounterCrit();
    setResultData({
      title: 'Piket & Riset Intel Mading',
      desc: `Brian mencatat pola lawan hari ini (${intel.enemy}): "${intel.tip}"`,
      coins: isSoloDay ? 25 : 20,
      buff: isSoloDay ? { bonusHp: 10, bonusSupport: 0 } : { bonusHp: 0, bonusSupport: 20 },
    });
    setMode('result');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-amber-400/45 bg-slate-900 p-5 sm:p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-amber-400 uppercase">
              Slot Persiapan Harian • Hari {day}
            </p>
            <h2 className="text-lg font-extrabold text-white">Aktivitas Sebelum After Bell</h2>
          </div>
          {mode === 'select' && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Kartu Intel Lawan Hari Ini */}
        <div className="mb-4 rounded-xl border border-sky-400/35 bg-sky-950/35 px-3.5 py-2.5 text-xs">
          <p className="font-bold text-sky-300">
            Intel Sore Ini: <span className="text-white">{intel.enemy}</span>
          </p>
          <p className="mt-0.5 leading-relaxed text-slate-300">{intel.tip}</p>
        </div>

        {mode === 'select' && (
          <div className="grid gap-2.5">
            <button
              type="button"
              onClick={startReflexGame}
              className="group flex items-center justify-between gap-3 rounded-xl border border-amber-400/50 bg-amber-950/30 p-3.5 text-left transition hover:border-amber-300 hover:bg-amber-950/50"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-amber-500/20 p-2 text-amber-300">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Latihan Refleks Matras Silat (Mini-Game)</h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    3 ketukan timing cepat. Hadiah hingga{' '}
                    <strong className="text-amber-300">
                      {isSoloDay ? '+25 Max HP & +20 Koin' : '+20 Max HP, +15% Support & +15 Koin'}
                    </strong>
                    !
                  </p>
                </div>
              </div>
              <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
            </button>

            <button
              type="button"
              onClick={chooseCanteenHelp}
              className="group flex items-center justify-between gap-3 rounded-xl border border-emerald-400/45 bg-emerald-950/25 p-3.5 text-left transition hover:border-emerald-300 hover:bg-emerald-950/45"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-300">
                  <Utensils className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Bantu Kantin Bu Sri</h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Bantu antrean istirahat untuk mengumpulkan <strong className="text-emerald-300">+35 Koin</strong> (cepat beli Skill Dojo!).
                  </p>
                </div>
              </div>
              <Coins className="h-4 w-4 shrink-0 text-emerald-300" />
            </button>

            <button
              type="button"
              onClick={chooseMadingIntel}
              className="group flex items-center justify-between gap-3 rounded-xl border border-indigo-400/45 bg-indigo-950/25 p-3.5 text-left transition hover:border-indigo-300 hover:bg-indigo-950/45"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-indigo-500/20 p-2 text-indigo-300">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Piket &amp; Riset Intel Mading</h3>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Riset pola musuh hari ini: dapat{' '}
                    <strong className="text-indigo-300">
                      {isSoloDay ? '+10 Max HP & +25 Koin' : '+20% Support Gauge & +20 Koin'}
                    </strong>
                    .
                  </p>
                </div>
              </div>
              <Shield className="h-4 w-4 shrink-0 text-indigo-300" />
            </button>
          </div>
        )}

        {mode === 'reflex' && (
          <div className="rounded-xl border border-slate-700 bg-slate-950/85 p-5 text-center">
            <div className="mb-2 flex items-center justify-between text-xs font-bold">
              <span className="text-amber-300">Ronde {round} / 3</span>
              <span className="text-emerald-300">Tepat Sasaran: {hits}x</span>
            </div>
            <p className="mb-4 text-xs text-slate-300">{roundFeedback}</p>

            {/* Timing Bar Mini-Game */}
            <div className="relative mx-auto h-7 w-full overflow-hidden rounded-full border-2 border-slate-500 bg-slate-900">
              <div
                className="absolute inset-y-0 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500 shadow-[0_0_14px_rgba(250,204,21,0.9)]"
                style={{
                  left: `${goldStart * 100}%`,
                  width: `${(goldEnd - goldStart) * 100}%`,
                }}
              />
              <div
                className="absolute top-0 bottom-0 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_#FFFFFF]"
                style={{ left: `${cursor * 100}%` }}
              />
            </div>

            <button
              type="button"
              onClick={handleTapReflex}
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-black tracking-wide text-slate-950 shadow-lg transition hover:brightness-110 active:scale-[0.98]"
            >
              TANGKIS! (SPASI / KLIK)
            </button>
          </div>
        )}

        {mode === 'result' && resultData && (
          <div className="rounded-xl border border-amber-400/40 bg-slate-950/80 p-5 text-center">
            <h3 className="text-lg font-black text-amber-300">{resultData.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{resultData.desc}</p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
              {resultData.coins > 0 && (
                <span className="rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-amber-200">
                  +{resultData.coins} Koin
                </span>
              )}
              {resultData.buff?.bonusHp > 0 && (
                <span className="rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3 py-1 text-emerald-200">
                  +{resultData.buff.bonusHp} Max HP Hari Ini
                </span>
              )}
              {resultData.buff?.bonusSupport > 0 && (
                <span className="rounded-full border border-indigo-400/50 bg-indigo-500/15 px-3 py-1 text-indigo-200">
                  +{resultData.buff.bonusSupport}% Support Hari Ini
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onCompletePrep(resultData)}
              className="mt-5 w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
            >
              Lanjut ke Jam Istirahat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

