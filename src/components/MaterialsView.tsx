import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Eye, Play, Volume2 } from 'lucide-react';
import { AppScreen, GameModeId, VocabItem } from '../types';
import { CORE_SYLLABLE_IDS, VOCAB_LIST } from '../data/vocab';
import { playCorrect, playPop, playTilePlace, speakIndonesian } from '../utils/audio';
import { WordIllustration } from './WordIllustrations';

interface MaterialsViewProps {
  initialTab?: GameModeId;
  onStartGame: (screen: AppScreen) => void;
  onBack: () => void;
}

const TABS: { id: GameModeId; label: string; gameScreen: AppScreen; activeClass: string }[] = [
  {
    id: 'letter',
    label: '1. Huruf Awal',
    gameScreen: 'PLAY_LETTER',
    activeClass: 'border-[#0284C7] bg-[#0EA5E9] text-white shadow-[0_4px_0_#0284C7]',
  },
  {
    id: 'syllable',
    label: '2. Suku Kata',
    gameScreen: 'PLAY_SYLLABLE',
    activeClass: 'border-[#D97706] bg-[#F59E0B] text-white shadow-[0_4px_0_#D97706]',
  },
  {
    id: 'match',
    label: '3. Kamus Kata',
    gameScreen: 'PLAY_MATCH',
    activeClass: 'border-[#16A34A] bg-[#22C55E] text-white shadow-[0_4px_0_#16A34A]',
  },
  {
    id: 'missing',
    label: '4. Lengkapi Kata',
    gameScreen: 'PLAY_MISSING',
    activeClass: 'border-[#E11D48] bg-[#F43F5E] text-white shadow-[0_4px_0_#E11D48]',
  },
];

const CATEGORIES = ['Semua', 'Mainan', 'Buah', 'Hewan', 'Benda', 'Tubuh', 'Alam', 'Keluarga'] as const;

const GAME_CTA_LABEL: Record<GameModeId, string> = {
  letter: 'Mainkan Game Tebak Huruf!',
  syllable: 'Mainkan Game Susun Suku Kata!',
  match: 'Mainkan Game Cari Kata & Gambar!',
  missing: 'Mainkan Game Lengkapi Suku Kata!',
};

// Interactive syllable join card
const SyllableLessonCard: React.FC<{ item: VocabItem }> = ({ item }) => {
  const [joined, setJoined] = useState(false);

  const handleToggle = () => {
    const next = !joined;
    setJoined(next);
    if (next) {
      playCorrect();
      speakIndonesian(`${item.syllables.join(', ')}. Dibaca: ${item.display}`);
    } else {
      playPop();
    }
  };

  return (
    <div className="flex flex-col items-center rounded-3xl border-3 border-[#FBBF24] bg-[#FFFBEB] p-5 shadow-[0_5px_0_#FDE68A]">
      <button
        type="button"
        onClick={() => {
          playPop();
          speakIndonesian(item.display);
        }}
        className="mb-3 flex h-28 w-28 cursor-pointer items-center justify-center rounded-2xl bg-white p-2 shadow-sm transition-transform hover:scale-105"
        aria-label={`Dengarkan kata ${item.display}`}
      >
        <WordIllustration id={item.id} className="h-24 w-24" />
      </button>

      <div className="my-2 flex flex-wrap items-center justify-center gap-2">
        {item.syllables.map((syl, idx) => (
          <React.Fragment key={`${item.id}_${idx}`}>
            <button
              type="button"
              onClick={() => {
                playTilePlace();
                speakIndonesian(syl.toLowerCase());
              }}
              className={`toy-btn font-display cursor-pointer rounded-2xl border-3 px-4 py-2 text-2xl font-bold transition-transform ${
                joined
                  ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_3px_0_#15803D]'
                  : idx % 2 === 0
                  ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0C4A6E] shadow-[0_3px_0_#38BDF8]'
                  : 'border-[#E11D48] bg-[#FFE4E6] text-[#881337] shadow-[0_3px_0_#FB7185]'
              }`}
            >
              {syl}
            </button>
            {idx < item.syllables.length - 1 && (
              <span className="font-display text-xl font-bold text-[#92400E]">+</span>
            )}
          </React.Fragment>
        ))}
      </div>

      <button
        type="button"
        onClick={handleToggle}
        className={`toy-btn font-display mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-lg font-bold ${
          joined
            ? 'border-[#16A34A] bg-[#DCFCE7] text-[#14532D]'
            : 'border-[#D97706] bg-[#F59E0B] text-white shadow-[0_3px_0_#D97706]'
        }`}
      >
        <Volume2 className="h-5 w-5" />
        <span>{joined ? `= ${item.word}` : 'Gabungkan!'}</span>
      </button>
    </div>
  );
};

// Interactive missing-syllable reveal card
const MissingLessonCard: React.FC<{ item: VocabItem; missingIdx: number }> = ({
  item,
  missingIdx,
}) => {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    const next = !revealed;
    setRevealed(next);
    if (next) {
      playCorrect();
      speakIndonesian(`${item.syllables[missingIdx]} untuk melengkapi ${item.display}`);
    } else {
      playPop();
    }
  };

  return (
    <div className="flex flex-col items-center rounded-3xl border-3 border-[#FB7185] bg-[#FFF1F2] p-5 shadow-[0_5px_0_#FECDD3]">
      <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
        <WordIllustration id={item.id} className="h-20 w-20" />
      </div>

      <div className="my-2 flex items-center justify-center gap-2">
        {item.syllables.map((syl, idx) => {
          const isBlank = idx === missingIdx;
          return (
            <React.Fragment key={idx}>
              <span
                className={`font-display flex h-14 min-w-[68px] items-center justify-center rounded-2xl border-3 px-3 text-2xl font-bold ${
                  isBlank && !revealed
                    ? 'border-dashed border-[#E11D48] bg-white text-[#E11D48]'
                    : isBlank && revealed
                    ? 'animate-pop-in border-[#15803D] bg-[#22C55E] text-white'
                    : 'border-[#F59E0B] bg-[#FEF3C7] text-[#78350F]'
                }`}
              >
                {isBlank && !revealed ? '?' : syl}
              </span>
              {idx < item.syllables.length - 1 && (
                <span className="font-display text-lg font-bold text-[#881337]">+</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleReveal}
        className={`toy-btn font-display mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2 text-base font-bold ${
          revealed
            ? 'border-[#16A34A] bg-[#DCFCE7] text-[#14532D]'
            : 'border-[#E11D48] bg-white text-[#BE123C] shadow-[0_3px_0_#FDA4AF]'
        }`}
      >
        <Eye className="h-4 w-4" />
        <span>{revealed ? `Jadi: ${item.word}` : 'Lihat Jawabannya'}</span>
      </button>
    </div>
  );
};

export const MaterialsView: React.FC<MaterialsViewProps> = ({
  initialTab = 'letter',
  onStartGame,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<GameModeId>(initialTab);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Semua');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const currentTabMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const letterItems = VOCAB_LIST.filter((v) =>
    ['apel', 'bola', 'buku', 'daun', 'gigi', 'guru', 'ikan', 'kucing', 'meja', 'pisang', 'rumah', 'sapi', 'topi'].includes(v.id)
  );

  const syllableItems = VOCAB_LIST.filter((v) => CORE_SYLLABLE_IDS.slice(0, 12).includes(v.id));

  const missingExamples = [
    { item: VOCAB_LIST.find((v) => v.id === 'bola')!, missingIdx: 1 },
    { item: VOCAB_LIST.find((v) => v.id === 'buku')!, missingIdx: 0 },
    { item: VOCAB_LIST.find((v) => v.id === 'sapi')!, missingIdx: 1 },
    { item: VOCAB_LIST.find((v) => v.id === 'meja')!, missingIdx: 0 },
    { item: VOCAB_LIST.find((v) => v.id === 'kuda')!, missingIdx: 1 },
    { item: VOCAB_LIST.find((v) => v.id === 'topi')!, missingIdx: 0 },
  ];

  const filteredDict =
    category === 'Semua'
      ? VOCAB_LIST
      : VOCAB_LIST.filter((v) => v.category === category);

  const handleTapVocab = (item: VocabItem, speech: string) => {
    playPop();
    setActiveCardId(item.id);
    speakIndonesian(speech);
    window.setTimeout(() => setActiveCardId((prev) => (prev === item.id ? null : prev)), 650);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header Row */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-5 py-2.5 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Kembali</span>
        </button>

        <button
          type="button"
          onClick={() => onStartGame(currentTabMeta.gameScreen)}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#C2410C] bg-[#F97316] px-6 py-2.5 text-base font-bold text-white shadow-[0_4px_0_#C2410C]"
        >
          <Play className="h-5 w-5 fill-white" />
          <span>Langsung Main</span>
        </button>
      </div>

      {/* Title Banner */}
      <div className="mb-6 flex flex-col gap-3 rounded-[2rem] border-3 border-[#C4B5FD] bg-[#F5F3FF] p-6 shadow-[0_7px_0_#DDD6FE] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white text-[#7C3AED] shadow-sm">
            <BookOpen className="h-9 w-9" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-[#4C1D95] sm:text-4xl">
              Materi Belajar TK B
            </h1>
            <p className="mt-1 text-base font-semibold text-[#5B21B6]">
              Yuk kenalan dengan huruf, suku kata, dan kata Bahasa Indonesia sebelum bermain!
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-7 flex flex-wrap gap-3" role="tablist" aria-label="Pilih topik materi">
        {TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                playPop();
                setActiveTab(tab.id);
              }}
              className={`toy-btn font-display cursor-pointer rounded-2xl border-3 px-5 py-3 text-lg font-bold whitespace-nowrap shrink-0 ${
                active
                  ? tab.activeClass
                  : 'border-[#E5DAC5] bg-white text-[#5C4B42] shadow-[0_3px_0_#E5DAC5] hover:bg-[#FFF8E7]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: HURUF AWAL */}
      {activeTab === 'letter' && (
        <section className="animate-pop-in">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0C4A6E]">
                Mengenal Huruf Awal Kata
              </h2>
              <p className="text-sm font-semibold text-[#5C4B42]">
                Ketuk kartu gambar untuk mendengar huruf awal dan nama bendanya!
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakIndonesian(
                  'Setiap kata dimulai dengan satu huruf pertama. Contohnya, B untuk Bola, A untuk Apel, dan S untuk Sapi. Ayo ketuk kartunya!'
                )
              }
              className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#0284C7] bg-[#E0F2FE] px-4 py-2 text-sm font-bold text-[#0369A1]"
            >
              <Volume2 className="h-4 w-4" />
              <span>Dengarkan Penjelasan</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {letterItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  handleTapVocab(item, `${item.firstLetter} untuk ${item.display}`)
                }
                className={`toy-btn flex cursor-pointer flex-col items-center rounded-3xl border-3 border-[#7DD3FC] bg-white p-4 shadow-[0_5px_0_#BAE6FD] ${
                  activeCardId === item.id ? 'animate-celebrate border-[#0284C7]' : ''
                }`}
              >
                <div className="flex w-full items-start justify-between">
                  <span className="font-display flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-3xl font-bold text-[#0284C7]">
                    {item.firstLetter}
                  </span>
                  <Volume2 className="h-5 w-5 text-[#38BDF8]" />
                </div>
                <WordIllustration id={item.id} className="my-2 h-24 w-24" />
                <p className="font-display text-2xl font-bold text-[#2C221E]">
                  <span className="text-[#0284C7]">{item.firstLetter}</span>
                  {item.display.slice(1)}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: SUKU KATA */}
      {activeTab === 'syllable' && (
        <section className="animate-pop-in">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#78350F]">
                Belajar Menggabungkan Suku Kata
              </h2>
              <p className="text-sm font-semibold text-[#5C4B42]">
                Ketuk tiap kotak untuk mendengar bunyi suku katanya, lalu tekan Gabungkan!
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakIndonesian(
                  'Dua suku kata bisa digabung menjadi satu kata. Contohnya, BU dan KU dibaca BUKU. BO dan LA dibaca BOLA.'
                )
              }
              className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D97706] bg-[#FEF3C7] px-4 py-2 text-sm font-bold text-[#B45309]"
            >
              <Volume2 className="h-4 w-4" />
              <span>Dengarkan Penjelasan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {syllableItems.map((item) => (
              <SyllableLessonCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: KAMUS GAMBAR & KATA */}
      {activeTab === 'match' && (
        <section className="animate-pop-in">
          <div className="mb-4">
            <h2 className="font-display text-2xl font-bold text-[#14532D]">
              Kamus Gambar & Kata Ceria
            </h2>
            <p className="text-sm font-semibold text-[#5C4B42]">
              Ketuk kartu untuk mendengar kata dan contoh kalimat singkatnya!
            </p>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playPop();
                  setCategory(cat);
                }}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                  category === cat
                    ? 'bg-[#16A34A] text-white'
                    : 'bg-white text-[#5C4B42] border-2 border-[#E5DAC5] hover:bg-[#DCFCE7]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredDict.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  handleTapVocab(item, `${item.display}. ${item.hintSentence}`)
                }
                className={`toy-btn flex cursor-pointer flex-col items-center rounded-3xl border-3 border-[#86EFAC] bg-white p-4 text-center shadow-[0_5px_0_#BBF7D0] ${
                  activeCardId === item.id ? 'animate-celebrate border-[#16A34A]' : ''
                }`}
              >
                <div className="flex w-full items-center justify-between text-xs font-bold text-[#15803D]">
                  <span>{item.category}</span>
                  <Volume2 className="h-4 w-4" />
                </div>
                <WordIllustration id={item.id} className="my-2 h-24 w-24" />
                <p className="font-display text-2xl font-bold text-[#14532D]">{item.word}</p>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[#5C4B42]">
                  {item.hintSentence}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: LENGKAPI SUKU KATA */}
      {activeTab === 'missing' && (
        <section className="animate-pop-in">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#881337]">
                Cara Melengkapi Suku Kata yang Hilang
              </h2>
              <p className="text-sm font-semibold text-[#5C4B42]">
                Lihat gambarnya, tebak suku kata di kotak tanda tanya, lalu tekan Lihat Jawabannya!
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakIndonesian(
                  'Lihat gambarnya terlebih dahulu, lalu cari suku kata yang hilang untuk melengkapi kata tersebut!'
                )
              }
              className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#E11D48] bg-[#FFE4E6] px-4 py-2 text-sm font-bold text-[#BE123C]"
            >
              <Volume2 className="h-4 w-4" />
              <span>Dengarkan Penjelasan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {missingExamples.map((ex) => (
              <MissingLessonCard key={ex.item.id} item={ex.item} missingIdx={ex.missingIdx} />
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA into matching Game */}
      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[2rem] border-3 border-[#FBBF24] bg-[#FFF8E7] p-6 text-center shadow-[0_7px_0_#FDE68A] sm:flex-row sm:text-left">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#2C221E]">
            Sudah siap mencoba permainannya?
          </h3>
          <p className="text-sm font-semibold text-[#6B574C]">
            Sekarang ayo praktikkan materi tadi dan kumpulkan banyak bintang!
          </p>
        </div>
        <button
          type="button"
          onClick={() => onStartGame(currentTabMeta.gameScreen)}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#15803D] bg-[#22C55E] px-7 py-3.5 text-xl font-bold text-white shadow-[0_5px_0_#15803D] whitespace-nowrap shrink-0"
        >
          <Play className="h-5 w-5 fill-white" />
          <span>{GAME_CTA_LABEL[activeTab]}</span>
        </button>
      </div>
    </div>
  );
};
