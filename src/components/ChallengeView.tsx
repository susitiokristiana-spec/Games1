import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Star, Trophy } from 'lucide-react';
import { GameModeId, StoredProgress, VocabItem } from '../types';
import { CORE_SYLLABLE_IDS, getRandomVocab, VOCAB_LIST } from '../data/vocab';
import { playFanfare, playPop } from '../utils/audio';
import { QuestionCard, QuestionOutcome } from './games/QuestionWidgets';
import { RoundSummary } from './RoundSummary';

interface ChallengeViewProps {
  progress: StoredProgress;
  onFinishChallenge: (result: {
    modeLabel: string;
    score: number;
    maxScore: number;
    stars: number;
    challengeLevel: number;
  }) => void;
  onCelebrate: () => void;
  onBack: () => void;
}

interface LevelDef {
  level: number;
  title: string;
  desc: string;
  count: number;
  modes: GameModeId[];
  bgClass: string;
  borderClass: string;
  accentClass: string;
}

const LEVELS: LevelDef[] = [
  {
    level: 1,
    title: 'Level 1: Pemula Ceria',
    desc: '6 soal mudah Tebak Huruf dan Susun Suku Kata dasar.',
    count: 6,
    modes: ['letter', 'syllable'],
    bgClass: 'bg-[#DCFCE7]',
    borderClass: 'border-[#4ADE80]',
    accentClass: 'text-[#15803D]',
  },
  {
    level: 2,
    title: 'Level 2: Sahabat Kata',
    desc: '8 soal campuran Tebak Huruf, Susun Suku Kata, dan Cari Kata.',
    count: 8,
    modes: ['letter', 'syllable', 'match'],
    bgClass: 'bg-[#E0F2FE]',
    borderClass: 'border-[#38BDF8]',
    accentClass: 'text-[#0369A1]',
  },
  {
    level: 3,
    title: 'Level 3: Jagoan Bahasa',
    desc: '10 soal seru dari semua jenis permainan Bahasa Indonesia!',
    count: 10,
    modes: ['letter', 'syllable', 'match', 'missing'],
    bgClass: 'bg-[#FEF3C7]',
    borderClass: 'border-[#FBBF24]',
    accentClass: 'text-[#B45309]',
  },
];

interface ChallengeStep {
  item: VocabItem;
  mode: GameModeId;
}

export const ChallengeView: React.FC<ChallengeViewProps> = ({
  progress,
  onFinishChallenge,
  onCelebrate,
  onBack,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<LevelDef | null>(null);
  const [steps, setSteps] = useState<ChallengeStep[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const startLevel = (lvl: LevelDef) => {
    playPop();
    const pool =
      lvl.level === 1
        ? VOCAB_LIST.filter((v) => CORE_SYLLABLE_IDS.slice(0, 12).includes(v.id))
        : VOCAB_LIST;
    const picked = getRandomVocab(lvl.count, pool);
    const built = picked.map((item, i) => ({
      item,
      mode: lvl.modes[i % lvl.modes.length],
    }));
    setSelectedLevel(lvl);
    setSteps(built);
    setIndex(0);
    setScore(0);
    setStreak(0);
    setAnswered(false);
    setFinished(false);
  };

  if (!selectedLevel) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <button
          type="button"
          onClick={onBack}
          className="toy-btn font-display mb-6 flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-5 py-2.5 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-[#FEF3C7] text-[#D97706]">
            <Trophy className="h-9 w-9" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-[#2C221E] sm:text-4xl">
              Tantangan Bahasa Indonesia
            </h1>
            <p className="mt-1 text-base font-semibold text-[#6B574C]">
              Selesaikan setiap level dan raih 3 bintang emas untuk menjadi Jagoan Bahasa!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {LEVELS.map((lvl) => {
            const starsEarned = progress.challengeStars[lvl.level] ?? 0;
            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => startLevel(lvl)}
                className={`toy-btn flex cursor-pointer flex-col justify-between rounded-[2rem] border-3 ${lvl.borderClass} ${lvl.bgClass} p-6 text-left shadow-[0_7px_0_rgba(92,75,66,0.12)]`}
              >
                <div>
                  <div className="mb-4 flex items-center gap-1.5" aria-label={`${starsEarned} bintang`}>
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-8 w-8 ${
                          s <= starsEarned
                            ? 'fill-[#FACC15] text-[#D97706]'
                            : 'fill-white/70 text-[#CBD5E1]'
                        }`}
                      />
                    ))}
                  </div>
                  <h2 className={`font-display text-2xl font-bold ${lvl.accentClass}`}>
                    {lvl.title}
                  </h2>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-[#4A3A32]">
                    {lvl.desc}
                  </p>
                </div>

                <div className="mt-6 border-t-2 border-white/70 pt-3">
                  <span className={`font-display text-lg font-bold ${lvl.accentClass}`}>
                    Mulai Tantangan →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const maxScore = selectedLevel.count * 10;

  if (finished) {
    const ratio = score / maxScore;
    const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <RoundSummary
          title={selectedLevel.title}
          score={score}
          maxScore={maxScore}
          stars={stars}
          onReplay={() => startLevel(selectedLevel)}
          onMenu={() => setSelectedLevel(null)}
          menuLabel="Pilih Level"
        />
      </div>
    );
  }

  const currentStep = steps[index];

  const handleAnswered = (outcome: QuestionOutcome) => {
    const nextStreak = outcome.correct ? streak + 1 : 0;
    setStreak(nextStreak);
    setScore((prev) => prev + outcome.pointsEarned);
    setAnswered(true);
  };

  const handleNext = () => {
    playPop();
    if (index + 1 >= steps.length) {
      const ratio = score / maxScore;
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : 1;
      playFanfare();
      onCelebrate();
      onFinishChallenge({
        modeLabel: `Tantangan ${selectedLevel.title}`,
        score,
        maxScore,
        stars,
        challengeLevel: selectedLevel.level,
      });
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setAnswered(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setSelectedLevel(null)}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-4 py-2 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Daftar Level</span>
        </button>

        <div className="flex items-center gap-3 text-base font-bold text-[#5C4B42] tabular-nums">
          <span>
            Soal {index + 1} / {steps.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-[#B45309]">
            <Star className="h-5 w-5 fill-[#F59E0B] text-[#D97706]" />
            {score}
          </span>
          {streak >= 2 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#15803D]">Beruntun {streak}x</span>
            </>
          )}
        </div>
      </div>

      <div className="animate-pop-in rounded-[2.25rem] border-3 border-[#EFE2C6] bg-white p-6 shadow-[0_8px_0_rgba(92,75,66,0.1)] sm:p-8">
        <QuestionCard
          key={`ch_${selectedLevel.level}_${index}_${currentStep.item.id}`}
          mode={currentStep.mode}
          item={currentStep.item}
          onAnswered={handleAnswered}
          onCelebrate={onCelebrate}
        />

        {answered && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleNext}
              className="toy-btn font-display animate-pop-in flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#C2410C] bg-[#F97316] px-9 py-4 text-2xl font-bold text-white shadow-[0_5px_0_#C2410C]"
            >
              <span>{index + 1 >= steps.length ? 'Lihat Hasil!' : 'Lanjut!'}</span>
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
