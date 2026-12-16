import React from 'react';
import { ArrowLeft, BookOpen, Star } from 'lucide-react';
import { AppScreen, GameModeId, StoredProgress } from '../types';
import { WordIllustration } from './WordIllustrations';

interface SoloHubProps {
  progress: StoredProgress;
  onSelectGame: (screen: AppScreen) => void;
  onOpenMaterials: (tab: GameModeId) => void;
  onBack: () => void;
}

const SOLO_GAMES: {
  id: GameModeId;
  screen: AppScreen;
  title: string;
  desc: string;
  sampleId: string;
  exampleText: string;
  bgClass: string;
  borderClass: string;
  accentClass: string;
}[] = [
  {
    id: 'letter',
    screen: 'PLAY_LETTER',
    title: '1. Tebak Huruf',
    desc: 'Lihat gambar lalu pilih huruf awal katanya yang tepat.',
    sampleId: 'bola',
    exampleText: 'Bola dimulai dari huruf B',
    bgClass: 'bg-[#E0F2FE]',
    borderClass: 'border-[#38BDF8]',
    accentClass: 'text-[#0369A1]',
  },
  {
    id: 'syllable',
    screen: 'PLAY_SYLLABLE',
    title: '2. Susun Suku Kata',
    desc: 'Geser atau ketuk suku kata supaya menjadi kata yang benar.',
    sampleId: 'buku',
    exampleText: 'BU + KU = BUKU',
    bgClass: 'bg-[#FEF3C7]',
    borderClass: 'border-[#FBBF24]',
    accentClass: 'text-[#B45309]',
  },
  {
    id: 'match',
    screen: 'PLAY_MATCH',
    title: '3. Cari Kata & Gambar',
    desc: 'Cocokkan gambar lucu dengan kata Bahasa Indonesia yang tepat.',
    sampleId: 'kucing',
    exampleText: 'Pilih kata atau gambar yang sesuai',
    bgClass: 'bg-[#DCFCE7]',
    borderClass: 'border-[#4ADE80]',
    accentClass: 'text-[#15803D]',
  },
  {
    id: 'missing',
    screen: 'PLAY_MISSING',
    title: '4. Lengkapi Suku Kata',
    desc: 'Temukan suku kata yang hilang agar kata menjadi lengkap.',
    sampleId: 'sapi',
    exampleText: 'SA + ? = SAPI',
    bgClass: 'bg-[#FFE4E6]',
    borderClass: 'border-[#FB7185]',
    accentClass: 'text-[#BE123C]',
  },
];

export const SoloHub: React.FC<SoloHubProps> = ({
  progress,
  onSelectGame,
  onOpenMaterials,
  onBack,
}) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-5 py-2.5 text-lg font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="inline-flex items-center gap-2 text-base font-bold text-[#B45309] tabular-nums">
          <Star className="h-5 w-5 fill-[#F59E0B] text-[#D97706]" />
          <span>Total: {progress.totalStars} Bintang</span>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#2C221E] sm:text-4xl">
            Bermain Sendiri
          </h1>
          <p className="mt-1.5 text-base font-semibold text-[#6B574C]">
            Pilih materi dulu untuk belajar, atau langsung pilih satu permainan seru!
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenMaterials('letter')}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#6D28D9] bg-[#F5F3FF] px-5 py-2.5 text-base font-bold text-[#5B21B6] shadow-[0_4px_0_#C4B5FD] whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-5 w-5" />
          <span>Buka Semua Materi</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SOLO_GAMES.map((game) => {
          const best = progress.bestScores[game.id] ?? 0;
          return (
            <div
              key={game.id}
              className={`flex flex-col gap-4 rounded-[2rem] border-3 ${game.borderClass} ${game.bgClass} p-6 shadow-[0_7px_0_rgba(92,75,66,0.12)]`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-white/90 p-2 shadow-sm">
                  <WordIllustration id={game.sampleId} className="h-24 w-24" />
                </div>
                <div className="flex-1">
                  <h2 className={`font-display text-2xl font-bold ${game.accentClass}`}>
                    {game.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#4A3A32]">
                    {game.desc}
                  </p>
                  <p className="mt-2 font-display text-sm font-bold text-[#5C4B42]">
                    Contoh: {game.exampleText}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-white/70 pt-3">
                <span className="text-sm font-bold text-[#5C4B42] tabular-nums">
                  Terbaik: {best}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenMaterials(game.id)}
                    className="toy-btn font-display flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#475569] shadow-[0_2px_0_#CBD5E1]"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Materi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectGame(game.screen)}
                    className="toy-btn font-display cursor-pointer rounded-xl border-2 border-[#15803D] bg-[#22C55E] px-4 py-2 text-sm font-bold text-white shadow-[0_2px_0_#15803D]"
                  >
                    Main →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
