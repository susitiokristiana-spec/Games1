import React from 'react';
import { BookOpen, Play, Volume2 } from 'lucide-react';
import { GameModeId } from '../../types';
import { playPop, speakIndonesian } from '../../utils/audio';
import { WordIllustration } from '../WordIllustrations';

interface PreGameLessonProps {
  mode: GameModeId;
  onStartPlay: () => void;
  onOpenFullMaterials: () => void;
}

interface ExampleCard {
  id: string;
  label: string;
  speech: string;
  highlight: string;
}

const LESSON_DATA: Record<
  GameModeId,
  {
    title: string;
    intro: string;
    audioText: string;
    examples: ExampleCard[];
    accentBorder: string;
    accentBg: string;
    accentText: string;
  }
> = {
  letter: {
    title: 'Yuk Belajar Huruf Awal Dulu!',
    intro: 'Setiap kata dimulai dari satu huruf pertama. Perhatikan huruf berwarna di depan katanya!',
    audioText:
      'Yuk belajar dulu! Setiap kata dimulai dari huruf pertama. Contohnya, Bola dimulai dari huruf B, Apel dari huruf A, dan Sapi dari huruf S.',
    examples: [
      { id: 'bola', label: 'ola', highlight: 'B', speech: 'B untuk Bola' },
      { id: 'apel', label: 'pel', highlight: 'A', speech: 'A untuk Apel' },
      { id: 'sapi', label: 'api', highlight: 'S', speech: 'S untuk Sapi' },
    ],
    accentBorder: 'border-[#38BDF8]',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#0369A1]',
  },
  syllable: {
    title: 'Yuk Belajar Suku Kata Dulu!',
    intro: 'Kita bisa menggabungkan 2 suku kata supaya menjadi satu kata yang utuh!',
    audioText:
      'Yuk belajar dulu! Dua suku kata bisa digabung menjadi kata utuh. BU tambah KU menjadi BUKU. BO tambah LA menjadi BOLA. ME tambah JA menjadi MEJA.',
    examples: [
      { id: 'buku', label: 'BU + KU', highlight: 'BUKU', speech: 'BU dan KU dibaca BUKU' },
      { id: 'bola', label: 'BO + LA', highlight: 'BOLA', speech: 'BO dan LA dibaca BOLA' },
      { id: 'meja', label: 'ME + JA', highlight: 'MEJA', speech: 'ME dan JA dibaca MEJA' },
    ],
    accentBorder: 'border-[#FBBF24]',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#B45309]',
  },
  match: {
    title: 'Yuk Kenalan dengan Kata & Gambar!',
    intro: 'Ketuk gambar di bawah untuk membaca dan mendengarkan nama bendanya sebelum bermain.',
    audioText:
      'Yuk belajar dulu! Lihat gambar lalu ingat namanya. Ini Kucing, ini Ikan, dan ini Pisang. Ayo ketuk gambarnya!',
    examples: [
      { id: 'kucing', label: 'KUCING', highlight: 'Kucing', speech: 'Kucing' },
      { id: 'ikan', label: 'IKAN', highlight: 'Ikan', speech: 'Ikan' },
      { id: 'pisang', label: 'PISANG', highlight: 'Pisang', speech: 'Pisang' },
    ],
    accentBorder: 'border-[#4ADE80]',
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#15803D]',
  },
  missing: {
    title: 'Yuk Belajar Melengkapi Suku Kata!',
    intro: 'Cari potongan suku kata yang hilang supaya nama gambarnya menjadi lengkap.',
    audioText:
      'Yuk belajar dulu! Lengkapi suku kata yang hilang. SA tambah PI menjadi SAPI. KU tambah DA menjadi KUDA. TO tambah PI menjadi TOPI.',
    examples: [
      { id: 'sapi', label: 'SA + PI', highlight: 'SAPI', speech: 'SA tambah PI menjadi SAPI' },
      { id: 'kuda', label: 'KU + DA', highlight: 'KUDA', speech: 'KU tambah DA menjadi KUDA' },
      { id: 'topi', label: 'TO + PI', highlight: 'TOPI', speech: 'TO tambah PI menjadi TOPI' },
    ],
    accentBorder: 'border-[#FB7185]',
    accentBg: 'bg-[#FFE4E6]',
    accentText: 'text-[#BE123C]',
  },
};

export const PreGameLesson: React.FC<PreGameLessonProps> = ({
  mode,
  onStartPlay,
  onOpenFullMaterials,
}) => {
  const data = LESSON_DATA[mode];

  return (
    <div
      className={`animate-pop-in rounded-[2.25rem] border-3 ${data.accentBorder} bg-white p-6 shadow-[0_8px_0_rgba(92,75,66,0.1)] sm:p-8`}
    >
      <div className="mb-6 flex flex-col items-center text-center">
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-2xl ${data.accentBg} px-4 py-1.5 text-sm font-bold ${data.accentText}`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Materi Singkat Sebelum Bermain</span>
        </div>

        <h2 className="font-display text-3xl font-bold text-[#2C221E] sm:text-4xl">
          {data.title}
        </h2>
        <p className="mt-2 max-w-xl text-base font-semibold text-[#5C4B42]">{data.intro}</p>

        <button
          type="button"
          onClick={() => speakIndonesian(data.audioText)}
          className={`toy-btn font-display mt-4 flex cursor-pointer items-center gap-2 rounded-2xl border-2 ${data.accentBorder} ${data.accentBg} px-5 py-2 text-base font-bold ${data.accentText}`}
        >
          <Volume2 className="h-5 w-5" />
          <span>Dengarkan Materi</span>
        </button>
      </div>

      {/* Interactive Example Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {data.examples.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => {
              playPop();
              speakIndonesian(ex.speech);
            }}
            className={`toy-btn flex cursor-pointer flex-col items-center rounded-3xl border-3 border-[#EFE2C6] bg-[#FFFDF7] p-5 shadow-[0_4px_0_#E5D2B0] hover:${data.accentBorder}`}
          >
            <WordIllustration id={ex.id} className="h-28 w-28" />
            {mode === 'letter' ? (
              <p className="mt-2 font-display text-3xl font-bold text-[#2C221E]">
                <span className={`rounded-xl ${data.accentBg} px-2 py-0.5 ${data.accentText}`}>
                  {ex.highlight}
                </span>
                {ex.label}
              </p>
            ) : mode === 'match' ? (
              <p className="mt-2 font-display text-3xl font-bold text-[#15803D]">{ex.label}</p>
            ) : (
              <div className="mt-2 text-center">
                <p className="font-display text-xl font-bold text-[#6B574C]">{ex.label}</p>
                <p className={`font-display text-2xl font-bold ${data.accentText}`}>
                  = {ex.highlight}
                </p>
              </div>
            )}
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#8C7568]">
              <Volume2 className="h-3.5 w-3.5" /> Ketuk untuk dengar
            </span>
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={onStartPlay}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#15803D] bg-[#22C55E] px-10 py-4 text-2xl font-bold text-white shadow-[0_5px_0_#15803D]"
        >
          <Play className="h-6 w-6 fill-white" />
          <span>Siap Bermain!</span>
        </button>

        <button
          type="button"
          onClick={onOpenFullMaterials}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#CBD5E1] bg-white px-6 py-3.5 text-lg font-bold text-[#475569] shadow-[0_4px_0_#CBD5E1]"
        >
          <BookOpen className="h-5 w-5" />
          <span>Lihat Semua Materi</span>
        </button>
      </div>
    </div>
  );
};
