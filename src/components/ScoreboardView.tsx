import React, { useState } from 'react';
import { ArrowLeft, Star, Trash2, Trophy, Users } from 'lucide-react';
import { GameModeId, StoredProgress } from '../types';

interface ScoreboardViewProps {
  progress: StoredProgress;
  onReset: () => void;
  onBack: () => void;
}

const GAME_LABELS: { id: GameModeId; label: string; colorClass: string }[] = [
  { id: 'letter', label: 'Tebak Huruf', colorClass: 'bg-[#E0F2FE] border-[#38BDF8] text-[#0C4A6E]' },
  { id: 'syllable', label: 'Susun Suku Kata', colorClass: 'bg-[#FEF3C7] border-[#FBBF24] text-[#78350F]' },
  { id: 'match', label: 'Cari Kata & Gambar', colorClass: 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]' },
  { id: 'missing', label: 'Lengkapi Suku Kata', colorClass: 'bg-[#FFE4E6] border-[#FB7185] text-[#881337]' },
];

export const ScoreboardView: React.FC<ScoreboardViewProps> = ({
  progress,
  onReset,
  onBack,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="toy-btn font-display flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#D6C2A3] bg-white px-5 py-2.5 text-base font-semibold text-[#4A3A32] shadow-[0_3px_0_#D6C2A3]"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Kembali ke Beranda</span>
        </button>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#E2E8F0] bg-white px-4 py-2 text-sm font-bold text-[#64748B] hover:border-[#FDA4AF] hover:text-[#BE123C]"
          >
            <Trash2 className="h-4 w-4" />
            <span>Hapus Skor</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#BE123C]">Yakin hapus semua skor?</span>
            <button
              type="button"
              onClick={() => {
                onReset();
                setConfirmReset(false);
              }}
              className="cursor-pointer rounded-xl bg-[#E11D48] px-3.5 py-1.5 text-sm font-bold text-white"
            >
              Ya, Hapus
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="cursor-pointer rounded-xl bg-[#E2E8F0] px-3.5 py-1.5 text-sm font-bold text-[#334155]"
            >
              Batal
            </button>
          </div>
        )}
      </div>

      {/* Total Stars Hero */}
      <div className="mb-7 flex flex-col items-center justify-between gap-4 rounded-[2rem] border-3 border-[#FBBF24] bg-[#FEF3C7] p-6 shadow-[0_7px_0_#FDE68A] sm:flex-row sm:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-[#D97706] shadow-sm">
            <Trophy className="h-10 w-10" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-[#78350F]">
              Papan Skor & Bintang
            </h1>
            <p className="text-sm font-semibold text-[#92400E]">
              Semua pencapaianmu tersimpan di perangkat ini!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white px-6 py-3 shadow-sm">
          <Star className="h-8 w-8 fill-[#FACC15] text-[#D97706]" />
          <span className="font-display text-4xl font-bold text-[#78350F] tabular-nums">
            {progress.totalStars}
          </span>
          <span className="text-sm font-bold text-[#92400E]">Bintang</span>
        </div>
      </div>

      {/* Best Scores per Individual Game */}
      <section className="mb-7">
        <h2 className="font-display mb-4 text-2xl font-bold text-[#2C221E]">
          Skor Terbaik Bermain Sendiri
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GAME_LABELS.map((g) => (
            <div
              key={g.id}
              className={`rounded-3xl border-3 ${g.colorClass} p-5 shadow-[0_5px_0_rgba(92,75,66,0.08)]`}
            >
              <p className="font-display text-lg font-bold">{g.label}</p>
              <p className="font-display mt-2 text-4xl font-bold tabular-nums">
                {progress.bestScores[g.id] ?? 0}
                <span className="ml-1 text-base font-semibold opacity-75">/ 60</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Challenge Level Stars */}
      <section className="mb-7">
        <h2 className="font-display mb-4 text-2xl font-bold text-[#2C221E]">
          Bintang Tantangan Bahasa Indonesia
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { lvl: 1, name: 'Level 1: Pemula Ceria' },
            { lvl: 2, name: 'Level 2: Sahabat Kata' },
            { lvl: 3, name: 'Level 3: Jagoan Bahasa' },
          ].map((item) => {
            const count = progress.challengeStars[item.lvl] ?? 0;
            return (
              <div
                key={item.lvl}
                className="flex items-center justify-between rounded-3xl border-3 border-[#EFE2C6] bg-white p-5"
              >
                <span className="font-display text-lg font-bold text-[#2C221E]">
                  {item.name}
                </span>
                <div className="flex items-center gap-1" aria-label={`${count} dari 3 bintang`}>
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`h-6 w-6 ${
                        s <= count
                          ? 'fill-[#FACC15] text-[#D97706]'
                          : 'fill-[#E2E8F0] text-[#CBD5E1]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Group Champions & Recent Play Log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border-3 border-[#EFE2C6] bg-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-6 w-6 text-[#15803D]" />
            <h2 className="font-display text-2xl font-bold text-[#2C221E]">
              Juara Bermain Bersama
            </h2>
          </div>

          {progress.groupChampions.length === 0 ? (
            <p className="py-6 text-center text-sm font-semibold text-[#8C7568]">
              Belum ada pertandingan kelompok. Ayo coba menu Bermain Bersama di kelas!
            </p>
          ) : (
            <ul className="divide-y divide-[#F3E8D2]">
              {progress.groupChampions.slice(0, 6).map((champ) => (
                <li key={champ.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-display text-lg font-bold text-[#14532D]">
                      {champ.winnerName}
                    </p>
                    <p className="text-xs font-semibold text-[#6B574C]">
                      {champ.gameLabel} · {champ.teamCount} kelompok
                    </p>
                  </div>
                  <span className="font-display text-xl font-bold text-[#D97706] tabular-nums">
                    {champ.winnerScore} poin
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-3xl border-3 border-[#EFE2C6] bg-white p-6">
          <h2 className="font-display mb-4 text-2xl font-bold text-[#2C221E]">
            Riwayat Bermain Terbaru
          </h2>

          {progress.recentSessions.length === 0 ? (
            <p className="py-6 text-center text-sm font-semibold text-[#8C7568]">
              Belum ada riwayat permainan. Ayo mulai bermain supaya bintangmu bertambah!
            </p>
          ) : (
            <ul className="divide-y divide-[#F3E8D2]">
              {progress.recentSessions.slice(0, 6).map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <p className="font-display text-lg font-bold text-[#2C221E]">
                      {s.modeLabel}
                    </p>
                    <p className="text-xs font-semibold text-[#6B574C]">
                      {new Date(s.date).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="font-display text-lg font-bold text-[#D95D2B]">
                      {s.score}/{s.maxScore}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#B45309]">
                      <Star className="h-4 w-4 fill-[#FACC15] text-[#D97706]" />
                      {s.stars}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
