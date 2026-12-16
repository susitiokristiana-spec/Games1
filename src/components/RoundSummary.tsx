import React from 'react';
import { RotateCcw, Home, Star } from 'lucide-react';
import { ASSETS } from '../types';

interface RoundSummaryProps {
  title: string;
  score: number;
  maxScore: number;
  stars: number;
  onReplay: () => void;
  onMenu: () => void;
  menuLabel?: string;
}

export const RoundSummary: React.FC<RoundSummaryProps> = ({
  title,
  score,
  maxScore,
  stars,
  onReplay,
  onMenu,
  menuLabel = 'Pilih Game Lain',
}) => {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  const praise =
    ratio >= 0.9
      ? 'Luar biasa hebat! Kamu Jagoan Bahasa!'
      : ratio >= 0.65
      ? 'Pintar sekali! Terus semangat bermain ya!'
      : 'Hebat sudah mencoba! Ayo ulangi agar makin jago!';

  return (
    <div className="animate-pop-in mx-auto max-w-xl rounded-[2.25rem] border-3 border-[#FBBF24] bg-white p-7 text-center shadow-[0_10px_0_#FDE68A] sm:p-10">
      <div className="mx-auto mb-3 h-32 w-32 overflow-hidden rounded-full bg-[#FFF8E7]">
        <img
          src={ASSETS.mascot}
          alt="Kancil bangga memberi selamat"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain mix-blend-multiply"
        />
      </div>

      <p className="text-sm font-bold text-[#B45309]">{title}</p>
      <h2 className="font-display mt-1 text-3xl font-bold text-[#2C221E] sm:text-4xl">
        Selesai Bermain!
      </h2>

      <div className="my-5 flex items-center justify-center gap-3" aria-label={`Meraih ${stars} dari 3 bintang`}>
        {[1, 2, 3].map((idx) => (
          <Star
            key={idx}
            className={`h-14 w-14 transition-transform ${
              idx <= stars
                ? 'scale-105 fill-[#FACC15] text-[#D97706]'
                : 'fill-[#E2E8F0] text-[#CBD5E1]'
            }`}
          />
        ))}
      </div>

      <div className="mb-4 text-5xl font-display font-bold text-[#D95D2B] tabular-nums">
        {score} <span className="text-2xl text-[#8C7568]">/ {maxScore}</span>
      </div>

      <p className="mb-8 text-lg font-semibold text-[#5C4B42]">{praise}</p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onReplay}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#15803D] bg-[#22C55E] px-7 py-3.5 text-xl font-bold text-white shadow-[0_5px_0_#15803D] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-5 w-5" />
          <span>Main Lagi</span>
        </button>

        <button
          type="button"
          onClick={onMenu}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#CBD5E1] bg-[#F8FAFC] px-6 py-3.5 text-xl font-bold text-[#334155] shadow-[0_5px_0_#CBD5E1] whitespace-nowrap shrink-0"
        >
          <Home className="h-5 w-5" />
          <span>{menuLabel}</span>
        </button>
      </div>
    </div>
  );
};
