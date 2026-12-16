import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, RotateCcw, Trophy, Users } from 'lucide-react';
import { GameModeId, TeamState, VocabItem } from '../types';
import { CORE_SYLLABLE_IDS, getRandomVocab, VOCAB_LIST } from '../data/vocab';
import { playFanfare, playPop, speakIndonesian } from '../utils/audio';
import { QuestionCard, QuestionOutcome } from './games/QuestionWidgets';

interface GroupGameViewProps {
  onRecordChampion: (entry: {
    gameLabel: string;
    winnerName: string;
    winnerScore: number;
    teamCount: number;
    standings: { name: string; score: number }[];
  }) => void;
  onCelebrate: () => void;
  onBack: () => void;
}

type GroupModeChoice = 'mixed' | GameModeId;

const TEAM_PRESETS: Omit<TeamState, 'score' | 'correctCount'>[] = [
  {
    id: 't1',
    name: 'Kelompok Matahari',
    color: '#D97706',
    bgClass: 'bg-[#FEF3C7]',
    borderClass: 'border-[#F59E0B]',
  },
  {
    id: 't2',
    name: 'Kelompok Pelangi',
    color: '#0284C7',
    bgClass: 'bg-[#E0F2FE]',
    borderClass: 'border-[#0EA5E9]',
  },
  {
    id: 't3',
    name: 'Kelompok Bintang',
    color: '#16A34A',
    bgClass: 'bg-[#DCFCE7]',
    borderClass: 'border-[#22C55E]',
  },
  {
    id: 't4',
    name: 'Kelompok Ceria',
    color: '#E11D48',
    bgClass: 'bg-[#FFE4E6]',
    borderClass: 'border-[#FB7185]',
  },
];

const GAME_OPTIONS: { id: GroupModeChoice; label: string }[] = [
  { id: 'mixed', label: 'Campuran Seru' },
  { id: 'letter', label: 'Tebak Huruf' },
  { id: 'syllable', label: 'Susun Suku Kata' },
  { id: 'match', label: 'Cari Kata & Gambar' },
  { id: 'missing', label: 'Lengkapi Suku Kata' },
];

interface GroupTurn {
  item: VocabItem;
  mode: GameModeId;
}

export const GroupGameView: React.FC<GroupGameViewProps> = ({
  onRecordChampion,
  onCelebrate,
  onBack,
}) => {
  const [phase, setPhase] = useState<'SETUP' | 'PLAY' | 'PODIUM'>('SETUP');
  const [teamCount, setTeamCount] = useState(2);
  const [teamNames, setTeamNames] = useState<string[]>(TEAM_PRESETS.map((t) => t.name));
  const [roundsPerTeam, setRoundsPerTeam] = useState(2);
  const [modeChoice, setModeChoice] = useState<GroupModeChoice>('mixed');

  const [teams, setTeams] = useState<TeamState[]>([]);
  const [turns, setTurns] = useState<GroupTurn[]>([]);
  const [turnIndex, setTurnIndex] = useState(0);
  const [answered, setAnswered] = useState(false);

  const startGame = () => {
    playPop();
    const activeTeams: TeamState[] = TEAM_PRESETS.slice(0, teamCount).map((preset, i) => ({
      ...preset,
      name: teamNames[i].trim() || preset.name,
      score: 0,
      correctCount: 0,
    }));

    const totalTurns = teamCount * roundsPerTeam;
    const pool =
      modeChoice === 'syllable'
        ? VOCAB_LIST.filter((v) => CORE_SYLLABLE_IDS.includes(v.id))
        : VOCAB_LIST;
    const chosenItems = getRandomVocab(totalTurns, pool);
    const modesCycle: GameModeId[] = ['letter', 'syllable', 'match', 'missing'];

    const generatedTurns: GroupTurn[] = chosenItems.map((item, i) => ({
      item,
      mode: modeChoice === 'mixed' ? modesCycle[i % modesCycle.length] : modeChoice,
    }));

    setTeams(activeTeams);
    setTurns(generatedTurns);
    setTurnIndex(0);
    setAnswered(false);
    setPhase('PLAY');
    speakIndonesian(`Giliran pertama, ${activeTeams[0].name}!`);
  };

  const activeTeamIdx = teams.length > 0 ? turnIndex % teams.length : 0;
  const activeTeam = teams[activeTeamIdx];

  const handleAnswered = (outcome: QuestionOutcome) => {
    setTeams((prev) =>
      prev.map((t, i) =>
        i === activeTeamIdx
          ? {
              ...t,
              score: t.score + outcome.pointsEarned,
              correctCount: t.correctCount + (outcome.correct ? 1 : 0),
            }
          : t
      )
    );
    setAnswered(true);
  };

  const handleBonusStar = (idx: number) => {
    playPop();
    setTeams((prev) =>
      prev.map((t, i) => (i === idx ? { ...t, score: t.score + 5 } : t))
    );
  };

  const handleNextTurn = () => {
    playPop();
    if (turnIndex + 1 >= turns.length) {
      const sorted = [...teams].sort((a, b) => b.score - a.score);
      const label = GAME_OPTIONS.find((g) => g.id === modeChoice)?.label ?? 'Campuran Seru';
      onRecordChampion({
        gameLabel: label,
        winnerName: sorted[0].name,
        winnerScore: sorted[0].score,
        teamCount: teams.length,
        standings: sorted.map((t) => ({ name: t.name, score: t.score })),
      });
      playFanfare();
      onCelebrate();
      speakIndonesian(`Selamat untuk ${sorted[0].name}!`);
      setPhase('PODIUM');
    } else {
      const nextIdx = turnIndex + 1;
      setTurnIndex(nextIdx);
      setAnswered(false);
      const nextTeam = teams[nextIdx % teams.length];
      speakIndonesian(`Sekarang giliran ${nextTeam.name}!`);
    }
  };

  // SETUP SCREEN
  if (phase === 'SETUP') {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        <button
          type="button"
          onClick={onBack}
          className="toy-btn font-display mb-6 flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-5 py-2.5 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="rounded-[2.25rem] border-3 border-[#4ADE80] bg-white p-6 shadow-[0_8px_0_#BBF7D0] sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
              <Users className="h-8 w-8" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-[#2C221E]">
                Bermain Bersama
              </h1>
              <p className="text-sm font-semibold text-[#6B574C]">
                Cocok untuk layar kelas atau bermain bergiliran bersama teman!
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="font-display mb-2 block text-lg font-bold text-[#2C221E]">
                Jumlah Kelompok
              </label>
              <div className="flex gap-3">
                {[2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      playPop();
                      setTeamCount(num);
                    }}
                    className={`toy-btn font-display flex-1 cursor-pointer rounded-2xl border-3 py-3 text-xl font-bold ${
                      teamCount === num
                        ? 'border-[#15803D] bg-[#22C55E] text-white shadow-[0_4px_0_#15803D]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]'
                    }`}
                  >
                    {num} Tim
                  </button>
                ))}
              </div>

              <label className="font-display mt-5 mb-2 block text-lg font-bold text-[#2C221E]">
                Giliran per Kelompok
              </label>
              <div className="flex gap-3">
                {[2, 3].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      playPop();
                      setRoundsPerTeam(r);
                    }}
                    className={`toy-btn font-display flex-1 cursor-pointer rounded-2xl border-3 py-3 text-lg font-bold ${
                      roundsPerTeam === r
                        ? 'border-[#0284C7] bg-[#0EA5E9] text-white shadow-[0_4px_0_#0284C7]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]'
                    }`}
                  >
                    {r} Soal
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-display mb-2 block text-lg font-bold text-[#2C221E]">
                Nama Kelompok
              </label>
              <div className="flex flex-col gap-3">
                {TEAM_PRESETS.slice(0, teamCount).map((preset, i) => (
                  <input
                    key={preset.id}
                    type="text"
                    value={teamNames[i]}
                    maxLength={24}
                    onChange={(e) => {
                      const next = [...teamNames];
                      next[i] = e.target.value;
                      setTeamNames(next);
                    }}
                    className={`w-full rounded-2xl border-3 ${preset.borderClass} ${preset.bgClass} px-4 py-2.5 text-lg font-bold text-[#2C221E] focus:outline-none focus:ring-4 focus:ring-[#0EA5E9]/30`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="font-display mb-2 block text-lg font-bold text-[#2C221E]">
              Pilih Jenis Permainan
            </label>
            <div className="flex flex-wrap gap-3">
              {GAME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playPop();
                    setModeChoice(opt.id);
                  }}
                  className={`toy-btn font-display cursor-pointer rounded-2xl border-3 px-5 py-2.5 text-base font-bold ${
                    modeChoice === opt.id
                      ? 'border-[#C2410C] bg-[#F97316] text-white shadow-[0_4px_0_#C2410C]'
                      : 'border-[#CBD5E1] bg-white text-[#475569]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={startGame}
              className="toy-btn font-display cursor-pointer rounded-2xl border-3 border-[#15803D] bg-[#22C55E] px-10 py-4 text-2xl font-bold text-white shadow-[0_6px_0_#15803D]"
            >
              Mulai Bermain Bersama!
            </button>
          </div>
        </div>
      </div>
    );
  }

  // PODIUM FINALE
  if (phase === 'PODIUM') {
    const sorted = [...teams].sort((a, b) => b.score - a.score);
    const isTie = sorted.length > 1 && sorted[0].score === sorted[1].score;
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="animate-pop-in rounded-[2.25rem] border-3 border-[#FBBF24] bg-white p-7 text-center shadow-[0_10px_0_#FDE68A] sm:p-10">
          <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#FEF3C7] text-[#D97706]">
            <Trophy className="h-12 w-12" />
          </div>
          <h2 className="font-display text-3xl font-bold text-[#2C221E] sm:text-4xl">
            {isTie ? 'Seri! Semua Hebat!' : `Selamat, ${sorted[0].name}!`}
          </h2>
          <p className="mt-2 text-lg font-semibold text-[#6B574C]">
            Terima kasih sudah bermain kompak dan ceria bersama!
          </p>

          <div className="my-7 flex flex-col gap-3">
            {sorted.map((t, i) => (
              <div
                key={t.id}
                className={`flex items-center justify-between rounded-2xl border-3 ${t.borderClass} ${t.bgClass} px-5 py-4 text-left`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-display text-3xl font-bold text-[#2C221E] tabular-nums">
                    #{i + 1}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#2C221E]">
                    {t.name}
                  </span>
                </div>
                <span className="font-display text-3xl font-bold text-[#2C221E] tabular-nums">
                  {t.score} poin
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={startGame}
              className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#15803D] bg-[#22C55E] px-8 py-3.5 text-xl font-bold text-white shadow-[0_5px_0_#15803D]"
            >
              <RotateCcw className="h-5 w-5" />
              <span>Main Ronde Baru</span>
            </button>
            <button
              type="button"
              onClick={() => setPhase('SETUP')}
              className="toy-btn font-display cursor-pointer rounded-2xl border-3 border-[#CBD5E1] bg-white px-7 py-3.5 text-xl font-bold text-[#334155] shadow-[0_5px_0_#CBD5E1]"
            >
              Atur Kelompok
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ACTIVE TURN PLAY
  const currentTurn = turns[turnIndex];

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">
      {/* Live Team Scoreboard Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setPhase('SETUP')}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-4 py-2 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Keluar</span>
        </button>

        <span className="text-base font-bold text-[#5C4B42] tabular-nums">
          Giliran {turnIndex + 1} / {turns.length}
        </span>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {teams.map((t, i) => {
          const isActive = i === activeTeamIdx;
          return (
            <div
              key={t.id}
              className={`rounded-2xl border-3 p-3 transition-transform ${
                isActive
                  ? `${t.borderClass} ${t.bgClass} scale-[1.03] shadow-[0_5px_0_rgba(44,34,30,0.14)]`
                  : 'border-[#E5DAC5] bg-white/85 opacity-85'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display truncate text-base font-bold text-[#2C221E]">
                  {t.name}
                </p>
                <button
                  type="button"
                  onClick={() => handleBonusStar(i)}
                  title="Beri +5 bintang semangat"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/90 text-[#15803D] shadow-sm hover:scale-110"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <p className="font-display mt-1 text-2xl font-bold text-[#2C221E] tabular-nums">
                {t.score} <span className="text-xs font-semibold text-[#6B574C]">poin</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Turn Banner */}
      {activeTeam && (
        <div
          className={`mb-4 rounded-2xl border-3 ${activeTeam.borderClass} ${activeTeam.bgClass} px-5 py-3 text-center`}
        >
          <p className="font-display text-2xl font-bold text-[#2C221E]">
            Giliran {activeTeam.name}!
          </p>
        </div>
      )}

      <div className="animate-pop-in rounded-[2.25rem] border-3 border-[#EFE2C6] bg-white p-6 shadow-[0_8px_0_rgba(92,75,66,0.1)] sm:p-8">
        <QuestionCard
          key={`group_${turnIndex}_${currentTurn.item.id}`}
          mode={currentTurn.mode}
          item={currentTurn.item}
          onAnswered={handleAnswered}
          onCelebrate={onCelebrate}
          allowRetry={false}
        />

        {answered && (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleNextTurn}
              className="toy-btn font-display animate-pop-in flex cursor-pointer items-center gap-2 rounded-2xl border-3 border-[#C2410C] bg-[#F97316] px-9 py-4 text-2xl font-bold text-white shadow-[0_5px_0_#C2410C]"
            >
              <span>
                {turnIndex + 1 >= turns.length ? 'Lihat Juara!' : 'Giliran Selanjutnya'}
              </span>
              <ArrowRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
