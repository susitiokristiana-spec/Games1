import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { GameModeId } from '../../types';
import { CORE_SYLLABLE_IDS, getRandomVocab, VOCAB_LIST } from '../../data/vocab';
import { playFanfare, playPop } from '../../utils/audio';
import { QuestionCard, QuestionOutcome } from './QuestionWidgets';
import { PreGameLesson } from './PreGameLesson';
import { RoundSummary } from '../RoundSummary';

interface SoloGameViewProps {
  mode: GameModeId;
  onFinishSession: (result: {
    gameId: GameModeId;
    modeLabel: string;
    score: number;
    maxScore: number;
    stars: number;
  }) => void;
  onCelebrate: () => void;
  onOpenMaterials: (tab: GameModeId) => void;
  onBack: () => void;
}

const MODE_META: Record<GameModeId, { title: string; count: number }> = {
  letter: { title: 'Tebak Huruf', count: 6 },
  syllable: { title: 'Susun Suku Kata', count: 6 },
  match: { title: 'Cari Kata & Gambar', count: 6 },
  missing: { title: 'Lengkapi Suku Kata', count: 6 },
};

export const SoloGameView: React.FC<SoloGameViewProps> = ({
  mode,
  onFinishSession,
  onCelebrate,
  onOpenMaterials,
  onBack,
}) => {
  const meta = MODE_META[mode];
  const [roundSeed, setRoundSeed] = useState(0);
  const [showLesson, setShowLesson] = useState(true);

  const questions = useMemo(() => {
    if (mode === 'syllable') {
      // Ensure prompt examples (BUKU, BOLA, SAPI, MEJA) appear frequently!
      const corePool = VOCAB_LIST.filter((v) => CORE_SYLLABLE_IDS.includes(v.id));
      return getRandomVocab(meta.count, corePool);
    }
    return getRandomVocab(meta.count, VOCAB_LIST);
  }, [mode, meta.count, roundSeed]);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answeredCurrent, setAnsweredCurrent] = useState(false);
  const [finished, setFinished] = useState(false);

  const maxScore = meta.count * 10;

  const handleAnswered = (outcome: QuestionOutcome) => {
    setScore((prev) => prev + outcome.pointsEarned);
    setAnsweredCurrent(true);
  };

  const handleNext = () => {
    playPop();
    if (index + 1 >= questions.length) {
      const ratio = score / maxScore;
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
      playFanfare();
      onCelebrate();
      onFinishSession({
        gameId: mode,
        modeLabel: meta.title,
        score,
        maxScore,
        stars,
      });
      setFinished(true);
    } else {
      setIndex((prev) => prev + 1);
      setAnsweredCurrent(false);
    }
  };

  const handleReplay = () => {
    playPop();
    setRoundSeed((s) => s + 1);
    setIndex(0);
    setScore(0);
    setAnsweredCurrent(false);
    setFinished(false);
    setShowLesson(false);
  };

  if (showLesson) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
        <div className="mb-5">
          <button
            type="button"
            onClick={onBack}
            className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-4 py-2 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>
        </div>
        <PreGameLesson
          mode={mode}
          onStartPlay={() => {
            playPop();
            setShowLesson(false);
          }}
          onOpenFullMaterials={() => onOpenMaterials(mode)}
        />
      </div>
    );
  }

  if (finished) {
    const ratio = score / maxScore;
    const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <RoundSummary
          title={meta.title}
          score={score}
          maxScore={maxScore}
          stars={stars}
          onReplay={handleReplay}
          onMenu={onBack}
        />
      </div>
    );
  }

  const currentItem = questions[index];
  const progressPct = ((index + (answeredCurrent ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
      {/* Top Game HUD */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-4 py-2 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Keluar</span>
        </button>

        <div className="flex items-center gap-4 text-base font-bold text-[#5C4B42] tabular-nums">
          <span>
            Soal {index + 1} / {questions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-[#B45309]">
            <Star className="h-5 w-5 fill-[#F59E0B] text-[#D97706]" />
            Skor {score}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 h-4 w-full overflow-hidden rounded-full border-2 border-[#EFE2C6] bg-white">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FBBF24] to-[#22C55E] transition-transform duration-300 origin-left"
          style={{ transform: `scaleX(${Math.max(0.05, progressPct / 100)})` }}
        />
      </div>

      {/* Active Question Stage */}
      <div className="animate-pop-in rounded-[2.25rem] border-3 border-[#EFE2C6] bg-white p-6 shadow-[0_8px_0_rgba(92,75,66,0.1)] sm:p-8">
        <QuestionCard
          key={`${roundSeed}_${index}_${currentItem.id}`}
          mode={mode}
          item={currentItem}
          onAnswered={handleAnswered}
          onCelebrate={onCelebrate}
        />

        {answeredCurrent && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleNext}
              className="toy-btn font-display animate-pop-in flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#C2410C] bg-[#F97316] px-9 py-4 text-2xl font-bold text-white shadow-[0_5px_0_#C2410C]"
            >
              <span>{index + 1 >= questions.length ? 'Lihat Hasil!' : 'Soal Berikutnya'}</span>
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
