import React from 'react';
import { ArrowLeft, Volume2, Users, Hand } from 'lucide-react';
import { ASSETS } from '../types';
import { speakIndonesian } from '../utils/audio';

interface InstructionsViewProps {
  onBack: () => void;
}

const STEPS = [
  {
    title: '1. Tebak Huruf',
    body: 'Lihat gambar lucu lalu dengarkan katanya. Pilih huruf pertama yang benar dari 4 kotak berwarna!',
    bgClass: 'bg-[#E0F2FE] border-[#38BDF8] text-[#0C4A6E]',
  },
  {
    title: '2. Susun Suku Kata',
    body: 'Susun potongan suku kata acak supaya membentuk kata yang tepat. Contoh: BU + KU = BUKU. Anak bisa menggeser (drag) atau cukup mengetuk (tap) kotaknya!',
    bgClass: 'bg-[#FEF3C7] border-[#FBBF24] text-[#78350F]',
  },
  {
    title: '3. Cari Kata & Gambar',
    body: 'Cocokkan gambar dengan tulisannya, atau baca satu kata lalu temukan gambar yang sesuai.',
    bgClass: 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]',
  },
  {
    title: '4. Lengkapi Suku Kata',
    body: 'Temukan satu suku kata yang hilang agar nama gambar menjadi lengkap. Tekan tombol Petunjuk jika butuh bantuan!',
    bgClass: 'bg-[#FFE4E6] border-[#FB7185] text-[#881337]',
  },
];

export const InstructionsView: React.FC<InstructionsViewProps> = ({ onBack }) => {
  const guideAudio =
    'Ayo bermain! Pilih permainan favoritmu, tekan tombol suara untuk mendengarkan soal, dan kumpulkan banyak bintang!';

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

      <div className="mb-7 flex flex-col items-center gap-6 rounded-[2rem] border-3 border-[#FB7185] bg-[#FFE4E6] p-6 shadow-[0_7px_0_#FECDD3] sm:flex-row sm:p-8">
        <div className="h-32 w-32 shrink-0 overflow-hidden rounded-3xl bg-[#FFFBF2] p-2">
          <img
            src={ASSETS.mascot}
            alt="Kancil menjelaskan cara bermain"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </div>
        <div className="text-center sm:text-left">
          <h1 className="font-display text-3xl font-bold text-[#881337] sm:text-4xl">
            Panduan Bermain
          </h1>
          <p className="mt-2 text-base font-semibold text-[#4A3A32]">
            Mudah dipakai sendiri oleh anak TK B di laptop, tablet, maupun layar kelas!
          </p>
          <button
            type="button"
            onClick={() => speakIndonesian(guideAudio)}
            className="toy-btn font-display mt-4 inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#E11D48] bg-white px-5 py-2.5 text-base font-bold text-[#BE123C] shadow-[0_3px_0_#FDA4AF]"
          >
            <Volume2 className="h-5 w-5" />
            <span>Dengarkan Panduan</span>
          </button>
        </div>
      </div>

      <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.title} className={`rounded-3xl border-3 ${s.bgClass} p-6`}>
            <h2 className="font-display text-2xl font-bold">{s.title}</h2>
            <p className="mt-2 text-base font-semibold leading-relaxed text-[#4A3A32]">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-[2rem] border-3 border-[#EFE2C6] bg-white p-6 sm:p-8">
        <h2 className="font-display mb-5 text-2xl font-bold text-[#2C221E]">
          Tips untuk Guru & Orang Tua
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0284C7]">
              <Volume2 className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#2C221E]">Suara & Musik</h3>
            <p className="text-sm font-medium leading-relaxed text-[#5C4B42]">
              Tombol speaker di tiap soal akan membacakan pertanyaan dalam Bahasa Indonesia. Musik latar bisa dimatikan kapan saja dari pojok kanan atas.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#16A34A]">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#2C221E]">Bermain di Kelas</h3>
            <p className="text-sm font-medium leading-relaxed text-[#5C4B42]">
              Gunakan menu Bermain Bersama untuk 2–4 kelompok. Guru juga bisa menekan tombol + pada papan skor tim untuk memberi +5 bintang semangat!
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#D97706]">
              <Hand className="h-6 w-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#2C221E]">Ramah Layar Sentuh</h3>
            <p className="text-sm font-medium leading-relaxed text-[#5C4B42]">
              Semua tombol dirancang besar. Pada Susun Suku Kata, anak dapat menyeret kotak maupun sekadar mengetuknya agar lebih mudah di tablet dan papan interaktif.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
