import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AppScreen } from '../types';

interface TopBarProps {
  currentScreen: AppScreen;
  musicOn: boolean;
  onNavigate: (screen: AppScreen) => void;
  onToggleMusic: () => void;
}

const NAV_ITEMS: { label: string; screen: AppScreen }[] = [
  { label: 'Beranda', screen: 'HOME' },
  { label: 'Materi', screen: 'MATERIALS' },
  { label: 'Sendiri', screen: 'SOLO_HUB' },
  { label: 'Bersama', screen: 'GROUP' },
  { label: 'Tantangan', screen: 'CHALLENGE' },
  { label: 'Skor', screen: 'SCOREBOARD' },
];

export const TopBar: React.FC<TopBarProps> = ({
  currentScreen,
  musicOn,
  onNavigate,
  onToggleMusic,
}) => {
  const isNavActive = (screen: AppScreen) => {
    if (screen === 'SOLO_HUB') {
      return (
        currentScreen === 'SOLO_HUB' ||
        currentScreen === 'PLAY_LETTER' ||
        currentScreen === 'PLAY_SYLLABLE' ||
        currentScreen === 'PLAY_MATCH' ||
        currentScreen === 'PLAY_MISSING'
      );
    }
    return currentScreen === screen;
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#EFE2C6] bg-[#FFFBF2]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('HOME')}
          className="font-display cursor-pointer text-2xl font-bold tracking-tight text-[#D95D2B] transition-transform hover:scale-105 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95D2B]"
        >
          Ceria Bahasa
        </button>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Menu utama">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.screen);
            return (
              <button
                key={item.screen}
                type="button"
                onClick={() => onNavigate(item.screen)}
                className={`font-display cursor-pointer text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0EA5E9] ${
                  active
                    ? 'border-b-3 border-[#F59E0B] pb-0.5 text-[#2C221E]'
                    : 'text-[#6B574C] hover:text-[#2C221E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            className={`toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9] ${
              musicOn
                ? 'border-[#16A34A] bg-[#DCFCE7] text-[#166534] shadow-[0_3px_0_#16A34A]'
                : 'border-[#CBD5E1] bg-white text-[#475569] shadow-[0_3px_0_#CBD5E1]'
            }`}
          >
            {musicOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            <span>{musicOn ? 'Musik Nyala' : 'Musik Mati'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
