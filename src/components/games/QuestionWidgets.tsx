import React, { useMemo, useState } from 'react';
import { Volume2, RotateCcw, CheckCircle2, HelpCircle } from 'lucide-react';
import { GameModeId, VocabItem } from '../../types';
import { shuffle, VOCAB_LIST } from '../../data/vocab';
import { playCorrect, playPop, playTilePlace, playWrong, speakIndonesian } from '../../utils/audio';
import { WordIllustration } from '../WordIllustrations';

export interface QuestionOutcome {
  correct: boolean;
  attemptsUsed: number;
  pointsEarned: number;
}

interface CommonCardProps {
  item: VocabItem;
  onAnswered: (outcome: QuestionOutcome) => void;
  onCelebrate?: () => void;
  allowRetry?: boolean;
}

const BUTTON_PALETTES = [
  'border-[#0284C7] bg-[#E0F2FE] text-[#0C4A6E] shadow-[0_6px_0_#38BDF8]',
  'border-[#D97706] bg-[#FEF3C7] text-[#78350F] shadow-[0_6px_0_#FBBF24]',
  'border-[#16A34A] bg-[#DCFCE7] text-[#14532D] shadow-[0_6px_0_#4ADE80]',
  'border-[#E11D48] bg-[#FFE4E6] text-[#881337] shadow-[0_6px_0_#FB7185]',
];

// ============================================================
// GAME 1: TEBAK HURUF (Guess the beginning letter)
// ============================================================
export const GuessLetterCard: React.FC<CommonCardProps> = ({
  item,
  onAnswered,
  onCelebrate,
  allowRetry = true,
}) => {
  const choices = useMemo(() => shuffle(item.letterChoices), [item.id]);
  const [selectedWrong, setSelectedWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<string>('');

  const questionText = `${item.display} dimulai dengan huruf apa?`;

  const handleChoose = (letter: string) => {
    if (solved || selectedWrong.includes(letter)) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (letter === item.firstLetter) {
      setSolved(true);
      setFeedback(`Benar! ${item.display} dimulai dengan huruf ${item.firstLetter}!`);
      playCorrect();
      speakIndonesian(`Hebat! ${item.display} dimulai dengan huruf ${item.firstLetter}`);
      onCelebrate?.();
      const pts = nextAttempts === 1 ? 10 : 7;
      onAnswered({ correct: true, attemptsUsed: nextAttempts, pointsEarned: pts });
    } else {
      playWrong();
      setSelectedWrong((prev) => [...prev, letter]);
      if (allowRetry) {
        setFeedback(`Hampir tepat! Coba lagi ya, huruf awal kata ${item.display}...`);
        speakIndonesian('Hampir tepat, coba lagi ya!');
      } else {
        setSolved(true);
        setFeedback(`Jawabannya adalah huruf ${item.firstLetter} untuk ${item.display}.`);
        onAnswered({ correct: false, attemptsUsed: nextAttempts, pointsEarned: 0 });
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
        <h2 className="font-display text-center text-2xl font-bold text-[#2C221E] sm:text-3xl">
          {questionText}
        </h2>
        <button
          type="button"
          onClick={() => speakIndonesian(questionText)}
          aria-label="Dengarkan pertanyaan"
          className="toy-btn flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#0284C7] bg-[#E0F2FE] text-[#0369A1] shadow-[0_3px_0_#38BDF8]"
        >
          <Volume2 className="h-6 w-6" />
        </button>
      </div>

      <div
        className={`my-4 flex flex-col items-center justify-center rounded-[2rem] border-3 border-[#EFE2C6] bg-[#FFFDF7] px-10 py-6 shadow-inner transition-transform ${
          solved ? 'animate-celebrate' : ''
        }`}
      >
        <WordIllustration id={item.id} className="h-40 w-40 sm:h-48 sm:w-48" />
        <div className="mt-2 font-display text-3xl font-bold tracking-wide text-[#4A3A32]">
          {solved ? (
            <>
              <span className="rounded-lg bg-[#DCFCE7] px-2 py-0.5 text-[#15803D]">
                {item.firstLetter}
              </span>
              {item.display.slice(1)}
            </>
          ) : (
            <>
              <span className="inline-block w-8 border-b-4 border-dashed border-[#F59E0B] text-[#D97706]">
                ?
              </span>
              {item.display.slice(1)}
            </>
          )}
        </div>
      </div>

      {feedback && (
        <p
          className={`mb-4 rounded-2xl px-5 py-2.5 text-center text-lg font-bold ${
            solved && !feedback.startsWith('Jawabannya')
              ? 'bg-[#DCFCE7] text-[#166534]'
              : solved
              ? 'bg-[#FEF3C7] text-[#92400E]'
              : 'bg-[#FFE4E6] text-[#9F1239]'
          }`}
        >
          {feedback}
        </p>
      )}

      <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
        {choices.map((letter, idx) => {
          const isWrong = selectedWrong.includes(letter);
          const isCorrectShown = solved && letter === item.firstLetter;
          return (
            <button
              key={letter}
              type="button"
              disabled={solved || isWrong}
              onClick={() => handleChoose(letter)}
              className={`toy-btn font-display flex h-24 cursor-pointer items-center justify-center rounded-3xl border-3 text-5xl font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0EA5E9] sm:h-28 ${
                isCorrectShown
                  ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_6px_0_#15803D]'
                  : isWrong
                  ? 'animate-wiggle-wrong cursor-not-allowed border-[#CBD5E1] bg-[#F1F5F9] text-[#94A3B8] opacity-60 shadow-none'
                  : BUTTON_PALETTES[idx % BUTTON_PALETTES.length]
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================
// GAME 2: SUSUN SUKU KATA (Drag-and-drop AND tap-to-place!)
// ============================================================
interface SyllableTile {
  uid: string;
  text: string;
}

export const SyllableArrangeCard: React.FC<CommonCardProps> = ({
  item,
  onAnswered,
  onCelebrate,
  allowRetry = true,
}) => {
  const initialPool = useMemo<SyllableTile[]>(() => {
    const tiles = item.syllables.map((s, idx) => ({ uid: `${item.id}_${idx}_${s}`, text: s }));
    // Guarantee scrambled order when possible for 2+ distinct syllables
    let shuffled = shuffle(tiles);
    if (
      tiles.length >= 2 &&
      new Set(tiles.map((t) => t.text)).size > 1 &&
      shuffled.map((t) => t.text).join('') === item.syllables.join('')
    ) {
      shuffled = [...tiles].reverse();
    }
    return shuffled;
  }, [item.id]);

  const [slots, setSlots] = useState<(SyllableTile | null)[]>(() =>
    item.syllables.map(() => null)
  );
  const [draggingUid, setDraggingUid] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [isWrongShake, setIsWrongShake] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');

  const usedUids = new Set(slots.filter(Boolean).map((t) => t!.uid));
  const remainingTiles = initialPool.filter((t) => !usedUids.has(t.uid));
  const allFilled = slots.every((s) => s !== null);

  const placeTileInSlot = (tile: SyllableTile, targetSlotIndex: number) => {
    if (solved) return;
    playTilePlace();
    setIsWrongShake(false);
    setFeedback('');
    setSlots((prev) => {
      const next = [...prev];
      const existingIdx = next.findIndex((s) => s?.uid === tile.uid);
      const displaced = next[targetSlotIndex];
      if (existingIdx !== -1) {
        next[existingIdx] = displaced;
      }
      next[targetSlotIndex] = tile;
      return next;
    });
  };

  const handleTapPoolTile = (tile: SyllableTile) => {
    if (solved) return;
    const firstEmpty = slots.findIndex((s) => s === null);
    if (firstEmpty === -1) return;
    placeTileInSlot(tile, firstEmpty);
  };

  const handleTapSlot = (slotIdx: number) => {
    if (solved || !slots[slotIdx]) return;
    playPop();
    setIsWrongShake(false);
    setFeedback('');
    setSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  };

  const handleClear = () => {
    if (solved) return;
    playPop();
    setSlots(item.syllables.map(() => null));
    setIsWrongShake(false);
    setFeedback('');
  };

  const handleCheck = () => {
    if (solved || !allFilled) return;
    const formed = slots.map((s) => s!.text).join('');
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (formed === item.syllables.join('')) {
      setSolved(true);
      setFeedback(`Hebat! ${item.syllables.join(' + ')} = ${item.word}!`);
      playCorrect();
      speakIndonesian(`${item.syllables.join(' ')}, ${item.display}! Hebat sekali!`);
      onCelebrate?.();
      const pts = nextAttempts === 1 ? 10 : 7;
      onAnswered({ correct: true, attemptsUsed: nextAttempts, pointsEarned: pts });
    } else {
      playWrong();
      setIsWrongShake(true);
      if (allowRetry) {
        setFeedback('Urutannya belum pas, yuk tukar suku katanya!');
        speakIndonesian('Urutannya belum pas, coba tukar ya!');
      } else {
        setSolved(true);
        setSlots(initialPool.sort((a, b) => a.uid.localeCompare(b.uid)));
        setFeedback(`Susunan yang benar adalah ${item.syllables.join(' + ')} = ${item.word}.`);
        onAnswered({ correct: false, attemptsUsed: nextAttempts, pointsEarned: 0 });
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
        <h2 className="font-display text-center text-2xl font-bold text-[#2C221E] sm:text-3xl">
          Susun suku kata menjadi nama gambar ini!
        </h2>
        <button
          type="button"
          onClick={() => speakIndonesian(`Susun suku kata untuk gambar ${item.display}`)}
          aria-label="Dengarkan kata"
          className="toy-btn flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#D97706] bg-[#FEF3C7] text-[#B45309] shadow-[0_3px_0_#FBBF24]"
        >
          <Volume2 className="h-6 w-6" />
        </button>
      </div>

      <p className="mb-3 text-sm font-semibold text-[#6B574C]">
        Geser kotak suku kata ke kotak kosong, atau cukup ketuk kotaknya!
      </p>

      <div
        className={`mb-5 flex items-center justify-center rounded-[2rem] border-3 border-[#EFE2C6] bg-[#FFFDF7] p-5 shadow-inner ${
          solved ? 'animate-celebrate' : ''
        }`}
      >
        <WordIllustration id={item.id} className="h-36 w-36 sm:h-44 sm:w-44" />
      </div>

      {/* Drop / Target Slots */}
      <div
        className={`mb-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4 ${
          isWrongShake ? 'animate-wiggle-wrong' : ''
        }`}
      >
        {slots.map((tile, idx) => (
          <React.Fragment key={idx}>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const uid = e.dataTransfer.getData('text/plain') || draggingUid;
                const found = initialPool.find((t) => t.uid === uid);
                if (found) placeTileInSlot(found, idx);
                setDraggingUid(null);
              }}
              onClick={() => handleTapSlot(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleTapSlot(idx);
              }}
              aria-label={tile ? `Hapus suku kata ${tile.text}` : `Kotak suku kata ${idx + 1}`}
              className={`font-display flex h-24 min-w-[120px] cursor-pointer items-center justify-center rounded-3xl border-4 px-5 text-4xl font-bold transition-all sm:h-28 sm:min-w-[144px] sm:text-5xl ${
                tile
                  ? solved
                    ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_6px_0_#15803D]'
                    : 'border-[#0284C7] bg-[#38BDF8] text-white shadow-[0_6px_0_#0284C7]'
                  : 'border-dashed border-[#D97706] bg-[#FFFBEB] text-[#D97706]/50'
              }`}
            >
              {tile ? tile.text : '?'}
            </div>
            {idx < slots.length - 1 && (
              <span className="font-display text-3xl font-bold text-[#8C7568]">+</span>
            )}
          </React.Fragment>
        ))}

        {solved && (
          <div className="font-display animate-pop-in flex items-center gap-3 text-3xl font-bold text-[#15803D] sm:text-4xl">
            <span>=</span>
            <span className="rounded-2xl bg-[#DCFCE7] px-4 py-2">{item.word}</span>
          </div>
        )}
      </div>

      {/* Scrambled Tile Bank */}
      {!solved && (
        <div className="mb-5 flex min-h-[104px] flex-wrap items-center justify-center gap-4 rounded-3xl border-2 border-[#EFE2C6] bg-[#FFF8E7] px-6 py-4">
          {remainingTiles.length > 0 ? (
            remainingTiles.map((tile, idx) => (
              <button
                key={tile.uid}
                type="button"
                draggable
                onDragStart={(e) => {
                  setDraggingUid(tile.uid);
                  e.dataTransfer.setData('text/plain', tile.uid);
                }}
                onDragEnd={() => setDraggingUid(null)}
                onClick={() => handleTapPoolTile(tile)}
                className={`toy-btn font-display flex h-20 min-w-[116px] cursor-grab items-center justify-center rounded-2xl border-3 px-6 text-4xl font-bold active:cursor-grabbing ${
                  BUTTON_PALETTES[idx % BUTTON_PALETTES.length]
                }`}
              >
                {tile.text}
              </button>
            ))
          ) : (
            <span className="font-display text-lg font-semibold text-[#8C7568]">
              Semua suku kata sudah dipasang! Ayo periksa!
            </span>
          )}
        </div>
      )}

      {feedback && (
        <p
          className={`mb-4 rounded-2xl px-5 py-2.5 text-center text-lg font-bold ${
            solved && !feedback.startsWith('Susunan')
              ? 'bg-[#DCFCE7] text-[#166534]'
              : solved
              ? 'bg-[#FEF3C7] text-[#92400E]'
              : 'bg-[#FFE4E6] text-[#9F1239]'
          }`}
        >
          {feedback}
        </p>
      )}

      {!solved && (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleClear}
            className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#CBD5E1] bg-white px-5 py-3 text-lg font-semibold text-[#475569] shadow-[0_4px_0_#CBD5E1]"
          >
            <RotateCcw className="h-5 w-5" />
            <span>Ulangi</span>
          </button>

          <button
            type="button"
            disabled={!allFilled}
            onClick={handleCheck}
            className={`toy-btn font-display flex items-center gap-2 rounded-2xl border-3 px-8 py-3.5 text-xl font-bold whitespace-nowrap shrink-0 ${
              allFilled
                ? 'cursor-pointer border-[#15803D] bg-[#22C55E] text-white shadow-[0_5px_0_#15803D]'
                : 'cursor-not-allowed border-[#CBD5E1] bg-[#E2E8F0] text-[#94A3B8] shadow-none'
            }`}
          >
            <CheckCircle2 className="h-6 w-6" />
            <span>Periksa Jawaban</span>
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================================
// GAME 3: CARI KATA & GAMBAR (Match Picture & Word)
// ============================================================
export const MatchWordCard: React.FC<CommonCardProps> = ({
  item,
  onAnswered,
  onCelebrate,
  allowRetry = true,
}) => {
  const choices = useMemo(() => {
    const distractors = shuffle(VOCAB_LIST.filter((v) => v.id !== item.id)).slice(0, 2);
    return shuffle([item, ...distractors]);
  }, [item.id]);

  // Alternate between word-from-picture and picture-from-word
  const askPicture = useMemo(() => item.word.length % 2 === 1, [item.id]);

  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleChoose = (picked: VocabItem) => {
    if (solved || wrongIds.includes(picked.id)) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (picked.id === item.id) {
      setSolved(true);
      setFeedback(`Betul sekali! Ini adalah ${item.display}!`);
      playCorrect();
      speakIndonesian(`Betul! Ini adalah ${item.display}`);
      onCelebrate?.();
      const pts = nextAttempts === 1 ? 10 : 7;
      onAnswered({ correct: true, attemptsUsed: nextAttempts, pointsEarned: pts });
    } else {
      playWrong();
      setWrongIds((prev) => [...prev, picked.id]);
      if (allowRetry) {
        setFeedback(`Itu ${picked.display}. Coba cari yang lain ya!`);
        speakIndonesian(`Itu ${picked.display}. Coba lagi ya!`);
      } else {
        setSolved(true);
        setFeedback(`Jawaban yang benar adalah ${item.display}.`);
        onAnswered({ correct: false, attemptsUsed: nextAttempts, pointsEarned: 0 });
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
        <h2 className="font-display text-center text-2xl font-bold text-[#2C221E] sm:text-3xl">
          {askPicture ? `Mana gambar "${item.display}"?` : 'Apa nama gambar ini?'}
        </h2>
        <button
          type="button"
          onClick={() =>
            speakIndonesian(askPicture ? `Mana gambar ${item.display}?` : 'Apa nama gambar ini?')
          }
          aria-label="Dengarkan pertanyaan"
          className="toy-btn flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#16A34A] bg-[#DCFCE7] text-[#15803D] shadow-[0_3px_0_#4ADE80]"
        >
          <Volume2 className="h-6 w-6" />
        </button>
      </div>

      {askPicture ? (
        <div className="mb-6 rounded-3xl border-3 border-[#4ADE80] bg-[#DCFCE7] px-10 py-4 text-center shadow-[0_5px_0_#22C55E]">
          <span className="font-display text-5xl font-bold tracking-wide text-[#14532D]">
            {item.word}
          </span>
        </div>
      ) : (
        <div
          className={`mb-6 flex items-center justify-center rounded-[2rem] border-3 border-[#EFE2C6] bg-[#FFFDF7] p-6 shadow-inner ${
            solved ? 'animate-celebrate' : ''
          }`}
        >
          <WordIllustration id={item.id} className="h-44 w-44 sm:h-52 sm:w-52" />
        </div>
      )}

      {feedback && (
        <p
          className={`mb-4 rounded-2xl px-5 py-2.5 text-center text-lg font-bold ${
            solved && !feedback.startsWith('Jawaban')
              ? 'bg-[#DCFCE7] text-[#166534]'
              : solved
              ? 'bg-[#FEF3C7] text-[#92400E]'
              : 'bg-[#FFE4E6] text-[#9F1239]'
          }`}
        >
          {feedback}
        </p>
      )}

      <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {choices.map((choice, idx) => {
          const isWrong = wrongIds.includes(choice.id);
          const isRight = solved && choice.id === item.id;
          return (
            <button
              key={choice.id}
              type="button"
              disabled={solved || isWrong}
              onClick={() => handleChoose(choice)}
              className={`toy-btn flex cursor-pointer flex-col items-center justify-center rounded-3xl border-3 p-5 transition-all ${
                isRight
                  ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_6px_0_#15803D]'
                  : isWrong
                  ? 'animate-wiggle-wrong cursor-not-allowed border-[#CBD5E1] bg-[#F1F5F9] text-[#94A3B8] opacity-55 shadow-none'
                  : askPicture
                  ? 'border-[#EFE2C6] bg-white shadow-[0_6px_0_#E5D2B0] hover:border-[#38BDF8]'
                  : BUTTON_PALETTES[idx % BUTTON_PALETTES.length]
              }`}
            >
              {askPicture ? (
                <WordIllustration id={choice.id} className="h-32 w-32" />
              ) : (
                <span className="font-display py-4 text-3xl font-bold tracking-wide sm:text-4xl">
                  {choice.word}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================
// GAME 4: LENGKAPI SUKU KATA (Fill in the missing syllable)
// ============================================================
export const MissingSyllableCard: React.FC<CommonCardProps> = ({
  item,
  onAnswered,
  onCelebrate,
  allowRetry = true,
}) => {
  const missingIdx = useMemo(() => (item.word.length % 2 === 0 ? 1 : 0), [item.id]);
  const answerSyllable = item.syllables[missingIdx];
  const choices = useMemo(() => {
    const unique = Array.from(new Set([answerSyllable, ...item.distractorSyllables])).slice(0, 3);
    return shuffle(unique);
  }, [item.id, answerSyllable]);

  const [wrongList, setWrongList] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleChoose = (syl: string) => {
    if (solved || wrongList.includes(syl)) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (syl === answerSyllable) {
      setSolved(true);
      setFeedback(`Keren! ${item.syllables.join(' + ')} = ${item.word}!`);
      playCorrect();
      speakIndonesian(`Keren! ${item.display}`);
      onCelebrate?.();
      const pts = nextAttempts === 1 ? 10 : 7;
      onAnswered({ correct: true, attemptsUsed: nextAttempts, pointsEarned: pts });
    } else {
      playWrong();
      setWrongList((prev) => [...prev, syl]);
      if (allowRetry) {
        setFeedback('Belum tepat, dengarkan katanya lalu coba lagi ya!');
        speakIndonesian('Belum tepat, coba lagi ya!');
      } else {
        setSolved(true);
        setFeedback(`Suku kata yang benar adalah ${answerSyllable} (${item.word}).`);
        onAnswered({ correct: false, attemptsUsed: nextAttempts, pointsEarned: 0 });
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-3">
        <h2 className="font-display text-center text-2xl font-bold text-[#2C221E] sm:text-3xl">
          Lengkapi suku kata yang hilang!
        </h2>
        <button
          type="button"
          onClick={() => speakIndonesian(item.display)}
          aria-label="Dengarkan kata"
          className="toy-btn flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#E11D48] bg-[#FFE4E6] text-[#BE123C] shadow-[0_3px_0_#FB7185]"
        >
          <Volume2 className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="toy-btn flex cursor-pointer items-center gap-1.5 rounded-2xl border-2 border-[#D6C2A3] bg-white px-3.5 py-2 text-sm font-bold text-[#5C4B42] shadow-[0_3px_0_#D6C2A3]"
        >
          <HelpCircle className="h-4 w-4" />
          <span>Petunjuk</span>
        </button>
      </div>

      {showHint && (
        <p className="mb-3 rounded-2xl bg-[#FFF4DC] px-4 py-2 text-center text-sm font-semibold text-[#78350F]">
          {item.hintSentence}
        </p>
      )}

      <div
        className={`my-3 flex items-center justify-center rounded-[2rem] border-3 border-[#EFE2C6] bg-[#FFFDF7] p-5 shadow-inner ${
          solved ? 'animate-celebrate' : ''
        }`}
      >
        <WordIllustration id={item.id} className="h-36 w-36 sm:h-44 sm:w-44" />
      </div>

      <div className="my-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {item.syllables.map((syl, idx) => {
          const isMissing = idx === missingIdx;
          return (
            <React.Fragment key={idx}>
              <div
                className={`font-display flex h-24 min-w-[116px] items-center justify-center rounded-3xl border-4 px-5 text-4xl font-bold sm:h-28 sm:min-w-[136px] sm:text-5xl ${
                  isMissing && !solved
                    ? 'border-dashed border-[#E11D48] bg-[#FFF1F2] text-[#E11D48]'
                    : isMissing && solved
                    ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_6px_0_#15803D]'
                    : 'border-[#F59E0B] bg-[#FEF3C7] text-[#78350F] shadow-[0_5px_0_#FBBF24]'
                }`}
              >
                {isMissing && !solved ? '?' : syl}
              </div>
              {idx < item.syllables.length - 1 && (
                <span className="font-display text-3xl font-bold text-[#8C7568]">+</span>
              )}
            </React.Fragment>
          );
        })}
        {solved && (
          <div className="font-display animate-pop-in flex items-center gap-2 text-3xl font-bold text-[#15803D]">
            <span>=</span>
            <span className="rounded-2xl bg-[#DCFCE7] px-4 py-2">{item.word}</span>
          </div>
        )}
      </div>

      {feedback && (
        <p
          className={`mb-4 rounded-2xl px-5 py-2.5 text-center text-lg font-bold ${
            solved && !feedback.startsWith('Suku kata')
              ? 'bg-[#DCFCE7] text-[#166534]'
              : solved
              ? 'bg-[#FEF3C7] text-[#92400E]'
              : 'bg-[#FFE4E6] text-[#9F1239]'
          }`}
        >
          {feedback}
        </p>
      )}

      <div className="grid w-full max-w-2xl grid-cols-3 gap-4">
        {choices.map((syl, idx) => {
          const isWrong = wrongList.includes(syl);
          const isRight = solved && syl === answerSyllable;
          return (
            <button
              key={syl}
              type="button"
              disabled={solved || isWrong}
              onClick={() => handleChoose(syl)}
              className={`toy-btn font-display flex h-24 cursor-pointer items-center justify-center rounded-3xl border-3 text-4xl font-bold transition-all sm:text-5xl ${
                isRight
                  ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_6px_0_#15803D]'
                  : isWrong
                  ? 'animate-wiggle-wrong cursor-not-allowed border-[#CBD5E1] bg-[#F1F5F9] text-[#94A3B8] opacity-55 shadow-none'
                  : BUTTON_PALETTES[idx % BUTTON_PALETTES.length]
              }`}
            >
              {syl}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Dispatcher helper
export const QuestionCard: React.FC<
  CommonCardProps & { mode: GameModeId }
> = ({ mode, ...props }) => {
  switch (mode) {
    case 'letter':
      return <GuessLetterCard {...props} />;
    case 'syllable':
      return <SyllableArrangeCard {...props} />;
    case 'match':
      return <MatchWordCard {...props} />;
    case 'missing':
      return <MissingSyllableCard {...props} />;
  }
};
