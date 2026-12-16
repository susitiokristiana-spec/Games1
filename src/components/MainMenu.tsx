import React from 'react';
import { BookOpen, Volume2, Star, ArrowRight } from 'lucide-react';
import { AppScreen, ASSETS } from '../types';
import { speakIndonesian } from '../utils/audio';

interface MainMenuProps {
  totalStars: number;
  onNavigate: (screen: AppScreen) => void;
}

const WELCOME_MESSAGE =
  'Halo, teman-teman! Ayo bermain dan belajar Bahasa Indonesia bersama! Siap menjadi jagoan bahasa?';

interface MenuCardDef {
  id: AppScreen;
  title: string;
  subtitle: string;
  image: string;
  bgClass: string;
  borderClass: string;
  shadowColor: string;
  textClass: string;
}

const MENU_CARDS: MenuCardDef[] = [
  {
    id: 'SOLO_HUB',
    title: 'Bermain Sendiri',
    subtitle: 'Tebak Huruf, Susun Suku Kata, Cari Kata & Lengkapi Kata',
    image: ASSETS.menuSolo,
    bgClass: 'bg-[#E0F2FE]',
    borderClass: 'border-[#38BDF8]',
    shadowColor: '#0284C7',
    textClass: 'text-[#0C4A6E]',
  },
  {
    id: 'GROUP',
    title: 'Bermain Bersama',
    subtitle: 'Lomba seru beregu di papan tulis atau layar kelas',
    image: ASSETS.menuGroup,
    bgClass: 'bg-[#DCFCE7]',
    borderClass: 'border-[#4ADE80]',
    shadowColor: '#16A34A',
    textClass: 'text-[#14532D]',
  },
  {
    id: 'CHALLENGE',
    title: 'Tantangan Bahasa Indonesia',
    subtitle: 'Kumpulkan bintang di 3 level petualangan kata',
    image: ASSETS.menuChallenge,
    bgClass: 'bg-[#FEF3C7]',
    borderClass: 'border-[#FBBF24]',
    shadowColor: '#D97706',
    textClass: 'text-[#78350F]',
  },
  {
    id: 'SCOREBOARD',
    title: 'Lihat Skor',
    subtitle: 'Piala, bintang terbaik, dan juara kelompok',
    image: ASSETS.menuScoreboard,
    bgClass: 'bg-[#ECFDF5]',
    borderClass: 'border-[#34D399]',
    shadowColor: '#059669',
    textClass: 'text-[#064E3B]',
  },
  {
    id: 'GUIDE',
    title: 'Panduan Bermain',
    subtitle: 'Cara bermain yang mudah untuk anak dan guru',
    image: ASSETS.menuGuide,
    bgClass: 'bg-[#FFE4E6]',
    borderClass: 'border-[#FB7185]',
    shadowColor: '#E11D48',
    textClass: 'text-[#881337]',
  },
];

export const MainMenu: React.FC<MainMenuProps> = ({ totalStars, onNavigate }) => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Mascot Welcome Hero */}
      <section className="animate-pop-in relative mb-8 overflow-hidden rounded-[2rem] border-3 border-[#F5D79A] bg-[#FFF8E7] p-5 shadow-[0_8px_0_#EBD094] sm:p-8">
        <div className="grid items-center gap-6 md:grid-cols-[230px_1fr]">
          <div className="mx-auto flex items-center justify-center">
            <div className="animate-float-slow relative h-48 w-48 overflow-hidden rounded-[2rem] bg-[#FFFBF2] sm:h-56 sm:w-56">
              <img
                src={ASSETS.mascot}
                alt="Kancil ceria melambai menyapa teman-teman"
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain mix-blend-multiply"
              />
            </div>
          </div>

          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#A16207]">
              <span>Fun Bahasa Indonesia Games</span>
              <span aria-hidden="true">·</span>
              <span>TK B (Usia 5–6 Tahun)</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#B45309] tabular-nums">
                <Star className="h-4 w-4 fill-[#F59E0B] text-[#D97706]" />
                {totalStars} Bintang
              </span>
            </div>

            <h1 className="font-display mb-3 text-3xl font-bold leading-tight text-[#2C221E] text-balance sm:text-4xl lg:text-[2.65rem]">
              {WELCOME_MESSAGE}
            </h1>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <button
                type="button"
                onClick={() => onNavigate('MATERIALS')}
                className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#6D28D9] bg-[#8B5CF6] px-7 py-3.5 text-xl font-bold text-white shadow-[0_5px_0_#6D28D9] hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
              >
                <BookOpen className="h-5 w-5" />
                <span>Belajar Materi Dulu</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('SOLO_HUB')}
                className="toy-btn font-display cursor-pointer rounded-2xl border-3 border-[#C2410C] bg-[#F97316] px-7 py-3.5 text-xl font-bold text-white shadow-[0_5px_0_#C2410C] hover:bg-[#EA580C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                Ayo Mulai Bermain!
              </button>

              <button
                type="button"
                onClick={() => speakIndonesian(WELCOME_MESSAGE)}
                className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#0284C7] bg-white px-5 py-3.5 text-lg font-semibold text-[#0369A1] shadow-[0_5px_0_#BAE6FD] hover:bg-[#F0F9FF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <Volume2 className="h-5 w-5" />
                <span>Dengarkan</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Step 1: Materi Belajar Banner (before games!) */}
      <section aria-label="Materi belajar sebelum bermain" className="mb-8">
        <button
          type="button"
          onClick={() => onNavigate('MATERIALS')}
          className="toy-btn group flex w-full cursor-pointer flex-col items-start justify-between gap-4 rounded-[1.75rem] border-3 border-[#C4B5FD] bg-[#F5F3FF] p-5 text-left shadow-[0_6px_0_#DDD6FE] sm:flex-row sm:items-center sm:px-7"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-[#7C3AED] shadow-sm transition-transform group-hover:scale-105">
              <BookOpen className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#6D28D9]">
                Langkah 1 · Sebelum Bermain
              </p>
              <h2 className="font-display text-2xl font-bold text-[#4C1D95] sm:text-3xl">
                Materi Belajar Bahasa Indonesia
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-[#5B21B6]">
                Kenali huruf awal, cara menggabung suku kata, dan kamus gambar bersuara!
              </p>
            </div>
          </div>
          <span className="font-display inline-flex items-center gap-2 rounded-2xl bg-[#7C3AED] px-5 py-3 text-lg font-bold text-white whitespace-nowrap shrink-0">
            <span>Buka Materi</span>
            <ArrowRight className="h-5 w-5" />
          </span>
        </button>
      </section>

      {/* 5 Main Menu Cards */}
      <section aria-label="Pilihan permainan">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-[#2C221E] sm:text-3xl">
            Pilih Permainan Favoritmu
          </h2>
          <p className="hidden text-sm font-medium text-[#6B574C] sm:block">
            Ketuk kartu besar untuk langsung bermain
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_CARDS.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              style={{ boxShadow: `0 7px 0 ${card.shadowColor}33, 0 12px 24px -10px rgba(44,34,30,0.16)` }}
              className={`toy-btn group flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border-3 ${card.borderClass} ${card.bgClass} p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0EA5E9] ${
                index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-[1.2rem] bg-white/80">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <h3 className={`font-display text-2xl font-bold leading-snug ${card.textClass}`}>
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#4A3A32]/85">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
