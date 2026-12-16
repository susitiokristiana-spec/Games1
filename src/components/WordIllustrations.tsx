import React, { useState } from 'react';
import { WORD_PHOTOS } from '../types';

interface WordIllustrationProps {
  id: string;
  className?: string;
}

// Displays crisp real studio photographs for core words (with SVG fallback),
// and cohesive warm storybook vector illustrations for remaining words.
export const WordIllustration: React.FC<WordIllustrationProps> = ({ id, className = 'w-40 h-40' }) => {
  const [failedId, setFailedId] = useState<string | null>(null);
  const photoSrc = WORD_PHOTOS[id];
  const stroke = '#4A3228';

  if (photoSrc && failedId !== id) {
    return (
      <div className="inline-flex items-center justify-center overflow-hidden rounded-2xl bg-[#FFFDF7] select-none">
        <img
          key={id}
          src={photoSrc}
          alt={`Foto ${id}`}
          referrerPolicy="no-referrer"
          onError={() => setFailedId(id)}
          className={`${className} rounded-2xl object-cover shadow-xs`}
        />
      </div>
    );
  }

  const renderGraphic = () => {
    switch (id) {
      case 'bola':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Bola">
            <ellipse cx="80" cy="136" rx="46" ry="10" fill="#00000014" />
            <circle cx="80" cy="78" r="54" fill="#FFFFFF" stroke={stroke} strokeWidth="5" />
            <path d="M80 24 A54 54 0 0 1 124 47 L105 64 L80 54 Z" fill="#EF4444" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M80 24 A54 54 0 0 0 36 47 L55 64 L80 54 Z" fill="#3B82F6" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <polygon points="80,54 105,68 96,98 64,98 55,68" fill="#4A3228" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M36 47 L55 68 L35 96 A54 54 0 0 1 36 47 Z" fill="#FACC15" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M124 47 L105 68 L125 96 A54 54 0 0 0 124 47 Z" fill="#22C55E" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M64 98 L96 98 L108 124 A54 54 0 0 1 52 124 Z" fill="#EF4444" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <ellipse cx="58" cy="48" rx="14" ry="7" transform="rotate(-28 58 48)" fill="#FFFFFF" opacity="0.55" />
          </svg>
        );

      case 'buku':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Buku">
            <ellipse cx="80" cy="136" rx="52" ry="10" fill="#00000014" />
            <rect x="30" y="24" width="96" height="106" rx="12" fill="#3B82F6" stroke={stroke} strokeWidth="5" />
            <path d="M30 112 Q30 100 44 100 L126 100 L126 122 Q126 130 116 130 L42 130 Q30 130 30 118 Z" fill="#FEF3C7" stroke={stroke} strokeWidth="4.5" />
            <line x1="46" y1="112" x2="116" y2="112" stroke="#D4B483" strokeWidth="3" strokeLinecap="round" />
            <line x1="46" y1="121" x2="112" y2="121" stroke="#D4B483" strokeWidth="3" strokeLinecap="round" />
            <rect x="30" y="24" width="22" height="106" rx="6" fill="#2563EB" stroke={stroke} strokeWidth="5" />
            <polygon points="88,44 93,56 106,57 96,65 99,78 88,71 77,78 80,65 70,57 83,56" fill="#FDE047" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M98 100 L110 100 L110 134 L104 126 L98 134 Z" fill="#EF4444" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          </svg>
        );

      case 'sapi':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Sapi">
            <ellipse cx="80" cy="136" rx="48" ry="10" fill="#00000014" />
            {/* Horns */}
            <path d="M46 42 Q32 24 44 20 Q52 20 56 36" fill="#FDE68A" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            <path d="M114 42 Q128 24 116 20 Q108 20 104 36" fill="#FDE68A" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            {/* Ears */}
            <ellipse cx="30" cy="60" rx="18" ry="11" transform="rotate(-18 30 60)" fill="#FFFFFF" stroke={stroke} strokeWidth="4.5" />
            <ellipse cx="30" cy="61" rx="10" ry="6" transform="rotate(-18 30 61)" fill="#FDA4AF" />
            <ellipse cx="130" cy="60" rx="18" ry="11" transform="rotate(18 130 60)" fill="#FFFFFF" stroke={stroke} strokeWidth="4.5" />
            <ellipse cx="130" cy="61" rx="10" ry="6" transform="rotate(18 130 61)" fill="#FDA4AF" />
            {/* Head */}
            <rect x="34" y="34" width="92" height="88" rx="40" fill="#FFFFFF" stroke={stroke} strokeWidth="5" />
            {/* Spot */}
            <path d="M84 36 Q116 38 122 68 Q108 78 92 66 Q80 56 84 36 Z" fill="#4A3228" />
            {/* Eyes */}
            <circle cx="60" cy="68" r="6" fill={stroke} />
            <circle cx="62" cy="66" r="2" fill="#FFFFFF" />
            <circle cx="100" cy="68" r="6" fill={stroke} />
            <circle cx="102" cy="66" r="2" fill="#FFFFFF" />
            {/* Snout */}
            <rect x="44" y="82" width="72" height="38" rx="19" fill="#FECDD3" stroke={stroke} strokeWidth="4.5" />
            <ellipse cx="64" cy="99" rx="5" ry="7" fill={stroke} />
            <ellipse cx="96" cy="99" rx="5" ry="7" fill={stroke} />
            <path d="M72 110 Q80 116 88 110" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            {/* Hair tuft */}
            <path d="M70 36 Q80 22 90 36" fill="#4A3228" />
          </svg>
        );

      case 'meja':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Meja">
            <ellipse cx="80" cy="134" rx="58" ry="10" fill="#00000014" />
            {/* Back legs */}
            <rect x="38" y="82" width="12" height="44" rx="5" fill="#B45309" stroke={stroke} strokeWidth="4" />
            <rect x="110" y="82" width="12" height="44" rx="5" fill="#B45309" stroke={stroke} strokeWidth="4" />
            {/* Front legs */}
            <rect x="24" y="84" width="14" height="50" rx="5" fill="#D97706" stroke={stroke} strokeWidth="4.5" />
            <rect x="122" y="84" width="14" height="50" rx="5" fill="#D97706" stroke={stroke} strokeWidth="4.5" />
            {/* Tabletop side */}
            <rect x="16" y="68" width="128" height="20" rx="8" fill="#B45309" stroke={stroke} strokeWidth="4.5" />
            {/* Tabletop surface */}
            <polygon points="16,72 36,46 124,46 144,72" fill="#F59E0B" stroke={stroke} strokeWidth="4.5" strokeLinejoin="round" />
            {/* Cute wood sheen */}
            <line x1="46" y1="56" x2="96" y2="56" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" />
            {/* Little cup on table */}
            <rect x="94" y="34" width="22" height="24" rx="5" fill="#38BDF8" stroke={stroke} strokeWidth="3.5" />
            <line x1="100" y1="34" x2="96" y2="20" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="108" y1="34" x2="112" y2="18" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        );

      case 'apel':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Apel">
            <ellipse cx="80" cy="136" rx="42" ry="9" fill="#00000014" />
            <path d="M80 42 Q80 22 92 18" fill="none" stroke="#78350F" strokeWidth="7" strokeLinecap="round" />
            <path d="M84 36 Q104 16 122 30 Q106 48 84 36 Z" fill="#22C55E" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <path
              d="M80 44 C56 30 24 46 28 84 C32 118 58 134 80 124 C102 134 128 118 132 84 C136 46 104 30 80 44 Z"
              fill="#EF4444"
              stroke={stroke}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <ellipse cx="54" cy="68" rx="9" ry="18" transform="rotate(18 54 68)" fill="#FCA5A5" opacity="0.7" />
            {/* Cute smile */}
            <circle cx="66" cy="88" r="4.5" fill={stroke} />
            <circle cx="94" cy="88" r="4.5" fill={stroke} />
            <path d="M72 98 Q80 105 88 98" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );

      case 'kucing':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Kucing">
            <ellipse cx="80" cy="136" rx="46" ry="9" fill="#00000014" />
            {/* Ears */}
            <polygon points="36,68 42,24 72,48" fill="#FB923C" stroke={stroke} strokeWidth="4.5" strokeLinejoin="round" />
            <polygon points="44,58 47,36 63,50" fill="#FDA4AF" />
            <polygon points="124,68 118,24 88,48" fill="#FB923C" stroke={stroke} strokeWidth="4.5" strokeLinejoin="round" />
            <polygon points="116,58 113,36 97,50" fill="#FDA4AF" />
            {/* Face */}
            <ellipse cx="80" cy="84" rx="50" ry="44" fill="#FDBA74" stroke={stroke} strokeWidth="5" />
            {/* Stripes */}
            <path d="M72 42 L74 56 M80 41 L80 58 M88 42 L86 56" stroke="#C2410C" strokeWidth="4.5" strokeLinecap="round" />
            {/* Eyes */}
            <circle cx="58" cy="80" r="7" fill={stroke} />
            <circle cx="60" cy="77" r="2.5" fill="#FFFFFF" />
            <circle cx="102" cy="80" r="7" fill={stroke} />
            <circle cx="104" cy="77" r="2.5" fill="#FFFFFF" />
            {/* Blush */}
            <ellipse cx="46" cy="92" rx="8" ry="5" fill="#FB7185" opacity="0.55" />
            <ellipse cx="114" cy="92" rx="8" ry="5" fill="#FB7185" opacity="0.55" />
            {/* Nose & mouth */}
            <polygon points="73,90 87,90 80,99" fill="#F43F5E" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <path d="M80 99 Q72 109 64 102 M80 99 Q88 109 96 102" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            {/* Whiskers */}
            <path d="M22 86 L42 90 M20 98 L40 97 M138 86 L118 90 M140 98 L120 97" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case 'ikan':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Ikan">
            <ellipse cx="80" cy="134" rx="44" ry="8" fill="#00000014" />
            {/* Bubbles */}
            <circle cx="134" cy="40" r="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
            <circle cx="122" cy="24" r="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            {/* Tail */}
            <polygon points="48,80 14,50 24,80 14,110" fill="#F97316" stroke={stroke} strokeWidth="4.5" strokeLinejoin="round" />
            {/* Top fin */}
            <path d="M62 46 Q82 22 102 48 Z" fill="#FACC15" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            {/* Body */}
            <ellipse cx="86" cy="80" rx="50" ry="36" fill="#38BDF8" stroke={stroke} strokeWidth="5" />
            {/* Stripes */}
            <path d="M68 47 Q60 80 68 113" fill="none" stroke="#FDE047" strokeWidth="9" strokeLinecap="round" />
            <path d="M90 45 Q84 80 90 115" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
            {/* Side fin */}
            <path d="M84 84 Q70 98 86 106 Q98 98 84 84 Z" fill="#F97316" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            {/* Eye */}
            <circle cx="114" cy="70" r="9" fill="#FFFFFF" stroke={stroke} strokeWidth="3.5" />
            <circle cx="116" cy="70" r="4.5" fill={stroke} />
            <circle cx="118" cy="68" r="1.8" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M124 84 Q131 87 134 81" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );

      case 'kuda':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Kuda">
            <ellipse cx="80" cy="136" rx="46" ry="9" fill="#00000014" />
            {/* Mane */}
            <path d="M52 38 Q30 62 34 94 Q50 86 58 106 L74 44 Z" fill="#78350F" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            {/* Ears */}
            <polygon points="62,38 56,16 78,28" fill="#B45309" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="94,38 104,16 112,34" fill="#B45309" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            {/* Head */}
            <path d="M56 36 Q84 22 108 42 L126 92 Q128 118 100 124 Q70 128 60 100 Z" fill="#D97706" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            {/* Snout */}
            <ellipse cx="106" cy="100" rx="22" ry="19" fill="#FDE68A" stroke={stroke} strokeWidth="4" />
            <circle cx="100" cy="96" r="3.5" fill={stroke} />
            <circle cx="114" cy="96" r="3.5" fill={stroke} />
            <path d="M98 109 Q106 115 116 108" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            {/* Blaze */}
            <path d="M84 36 Q96 58 98 84 L86 84 Q82 60 76 38 Z" fill="#FEF3C7" />
            {/* Eyes */}
            <circle cx="76" cy="66" r="6" fill={stroke} />
            <circle cx="78" cy="64" r="2" fill="#FFFFFF" />
            <circle cx="102" cy="64" r="5.5" fill={stroke} />
            <circle cx="104" cy="62" r="2" fill="#FFFFFF" />
          </svg>
        );

      case 'baju':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Baju">
            <ellipse cx="80" cy="136" rx="44" ry="8" fill="#00000014" />
            <path
              d="M54 32 L18 52 L32 82 L48 74 L48 128 Q48 134 56 134 L104 134 Q112 134 112 128 L112 74 L128 82 L142 52 L106 32 Q80 48 54 32 Z"
              fill="#34D399"
              stroke={stroke}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M54 32 Q80 56 106 32" fill="none" stroke="#FEF08A" strokeWidth="7" strokeLinecap="round" />
            <rect x="48" y="114" width="64" height="10" fill="#10B981" />
            <polygon points="80,62 84,72 95,73 87,80 89,91 80,85 71,91 73,80 65,73 76,72" fill="#FDE047" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
          </svg>
        );

      case 'topi':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Topi">
            <ellipse cx="80" cy="126" rx="54" ry="10" fill="#00000014" />
            {/* Crown */}
            <path d="M28 96 C28 48 64 34 90 42 C118 50 124 78 124 96 Z" fill="#F43F5E" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            {/* White panel */}
            <path d="M56 96 C58 58 76 42 94 44 C108 46 116 70 116 96 Z" fill="#FEF3C7" stroke={stroke} strokeWidth="4" />
            {/* Button on top */}
            <circle cx="80" cy="37" r="7" fill="#FACC15" stroke={stroke} strokeWidth="4" />
            {/* Visor */}
            <path d="M78 96 Q118 86 146 106 Q128 120 78 112 Z" fill="#3B82F6" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            {/* Brim trim */}
            <path d="M24 96 L84 96 L84 112 L28 106 Q20 102 24 96 Z" fill="#FB7185" stroke={stroke} strokeWidth="4.5" strokeLinejoin="round" />
            {/* Star badge */}
            <circle cx="88" cy="70" r="10" fill="#FACC15" stroke={stroke} strokeWidth="3" />
          </svg>
        );

      case 'roti':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Roti">
            <ellipse cx="80" cy="134" rx="50" ry="9" fill="#00000014" />
            <path
              d="M36 74 C22 70 22 44 46 38 C60 34 100 34 114 38 C138 44 138 70 124 74 L122 122 Q122 130 112 130 L48 130 Q38 130 38 122 Z"
              fill="#D97706"
              stroke={stroke}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M44 74 C34 70 34 50 52 46 C64 42 96 42 108 46 C126 50 126 70 116 74 L114 118 Q114 123 108 123 L52 123 Q46 123 46 118 Z"
              fill="#FEF3C7"
            />
            {/* Butter pat */}
            <rect x="66" y="72" width="28" height="24" rx="5" transform="rotate(-10 80 84)" fill="#FDE047" stroke={stroke} strokeWidth="3.5" />
            {/* Smile */}
            <circle cx="62" cy="106" r="4" fill={stroke} />
            <circle cx="98" cy="106" r="4" fill={stroke} />
            <path d="M74 109 Q80 115 86 109" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case 'mata':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Mata">
            <ellipse cx="80" cy="130" rx="46" ry="8" fill="#00000014" />
            {/* Lashes */}
            <path d="M44 54 L34 38 M64 44 L60 26 M80 42 L80 22 M96 44 L100 26 M116 54 L126 38" stroke={stroke} strokeWidth="5.5" strokeLinecap="round" />
            {/* Eye shape */}
            <path d="M16 82 Q80 22 144 82 Q80 142 16 82 Z" fill="#FFFFFF" stroke={stroke} strokeWidth="5.5" strokeLinejoin="round" />
            {/* Iris */}
            <circle cx="80" cy="82" r="28" fill="#38BDF8" stroke={stroke} strokeWidth="4" />
            <circle cx="80" cy="82" r="14" fill={stroke} />
            {/* Sparkles */}
            <circle cx="90" cy="70" r="7" fill="#FFFFFF" />
            <circle cx="70" cy="92" r="3.5" fill="#FFFFFF" />
          </svg>
        );

      case 'kaki':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Kaki">
            <ellipse cx="80" cy="136" rx="50" ry="9" fill="#00000014" />
            {/* Left sneaker leg */}
            <rect x="44" y="24" width="32" height="58" rx="10" fill="#FDE68A" stroke={stroke} strokeWidth="4.5" />
            <rect x="40" y="64" width="40" height="22" rx="6" fill="#FFFFFF" stroke={stroke} strokeWidth="4.5" />
            <line x1="40" y1="74" x2="80" y2="74" stroke="#3B82F6" strokeWidth="4" />
            {/* Shoe */}
            <path d="M36 82 L82 82 L86 98 Q128 100 132 120 L132 128 L34 128 Z" fill="#EF4444" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            <rect x="32" y="118" width="102" height="14" rx="7" fill="#FFFFFF" stroke={stroke} strokeWidth="4.5" />
            {/* Laces */}
            <line x1="84" y1="92" x2="96" y2="86" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <line x1="92" y1="100" x2="104" y2="94" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );

      case 'gigi':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Gigi">
            <ellipse cx="80" cy="136" rx="40" ry="9" fill="#00000014" />
            <path
              d="M46 34 C28 34 26 62 36 86 L46 124 C50 136 66 136 70 120 L76 102 C78 96 82 96 84 102 L90 120 C94 136 110 136 114 124 L124 86 C134 62 132 34 114 34 C100 34 90 42 80 42 C70 42 60 34 46 34 Z"
              fill="#FFFFFF"
              stroke={stroke}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <circle cx="64" cy="70" r="5" fill={stroke} />
            <circle cx="96" cy="70" r="5" fill={stroke} />
            <path d="M70 82 Q80 92 90 82" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            {/* Sparkles */}
            <polygon points="128,28 131,38 141,41 131,44 128,54 125,44 115,41 125,38" fill="#FDE047" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="28" cy="48" r="5" fill="#7DD3FC" />
          </svg>
        );

      case 'pisang':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Pisang">
            <ellipse cx="84" cy="136" rx="48" ry="9" fill="#00000014" />
            <path d="M104 26 L112 42" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
            <path
              d="M112 36 C126 78 98 128 32 118 C24 116 20 104 28 98 C72 104 94 74 96 38 Z"
              fill="#FACC15"
              stroke={stroke}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d="M96 42 C90 78 68 106 32 104"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="26" cy="108" r="5" fill="#78350F" />
            {/* Cute face */}
            <circle cx="88" cy="84" r="4" fill={stroke} />
            <circle cx="101" cy="76" r="4" fill={stroke} />
            <path d="M90 92 Q99 95 104 86" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case 'rumah':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Rumah">
            <ellipse cx="80" cy="138" rx="58" ry="9" fill="#00000014" />
            {/* Chimney */}
            <rect x="102" y="34" width="18" height="32" rx="4" fill="#94A3B8" stroke={stroke} strokeWidth="4" />
            {/* House body */}
            <rect x="34" y="72" width="92" height="62" rx="6" fill="#FEF3C7" stroke={stroke} strokeWidth="5" />
            {/* Roof */}
            <polygon points="16,78 80,24 144,78" fill="#EF4444" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            {/* Door */}
            <rect x="66" y="92" width="28" height="42" rx="14" fill="#D97706" stroke={stroke} strokeWidth="4.5" />
            <circle cx="87" cy="115" r="3" fill="#FDE047" />
            {/* Windows */}
            <rect x="44" y="88" width="16" height="16" rx="4" fill="#7DD3FC" stroke={stroke} strokeWidth="3.5" />
            <rect x="100" y="88" width="16" height="16" rx="4" fill="#7DD3FC" stroke={stroke} strokeWidth="3.5" />
            {/* Grass */}
            <circle cx="28" cy="128" r="10" fill="#22C55E" stroke={stroke} strokeWidth="3.5" />
            <circle cx="132" cy="128" r="10" fill="#22C55E" stroke={stroke} strokeWidth="3.5" />
          </svg>
        );

      case 'bunga':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Bunga">
            <ellipse cx="80" cy="138" rx="34" ry="8" fill="#00000014" />
            {/* Stem & leaves */}
            <path d="M80 78 L80 134" stroke="#16A34A" strokeWidth="9" strokeLinecap="round" />
            <path d="M78 112 Q46 98 44 122 Q62 128 78 112 Z" fill="#22C55E" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            <path d="M82 104 Q114 90 116 114 Q98 120 82 104 Z" fill="#22C55E" stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
            {/* Petals */}
            {[0, 60, 120, 180, 240, 300].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 80 + Math.cos(rad) * 28;
              const cy = 60 + Math.sin(rad) * 28;
              return <circle key={angle} cx={cx} cy={cy} r="20" fill="#FB7185" stroke={stroke} strokeWidth="4.5" />;
            })}
            {/* Center */}
            <circle cx="80" cy="60" r="21" fill="#FDE047" stroke={stroke} strokeWidth="4.5" />
            <circle cx="72" cy="56" r="4" fill={stroke} />
            <circle cx="88" cy="56" r="4" fill={stroke} />
            <path d="M72 65 Q80 73 88 65" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        );

      case 'daun':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Daun">
            <ellipse cx="80" cy="136" rx="40" ry="8" fill="#00000014" />
            <path
              d="M36 126 C22 66 64 24 128 28 C134 94 94 134 36 126 Z"
              fill="#22C55E"
              stroke={stroke}
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M24 136 L112 46" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
            <path d="M56 102 L54 74 M56 102 L84 104 M78 80 L76 54 M78 80 L104 82" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
            <ellipse cx="64" cy="58" rx="8" ry="16" transform="rotate(42 64 58)" fill="#86EFAC" opacity="0.65" />
          </svg>
        );

      case 'mobil':
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Mobil">
            <ellipse cx="80" cy="128" rx="60" ry="9" fill="#00000014" />
            {/* Roof */}
            <path d="M42 74 L58 42 Q64 36 74 36 L104 36 Q114 36 120 46 L132 74 Z" fill="#EF4444" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            {/* Windows */}
            <path d="M54 70 L64 46 L82 46 L82 70 Z" fill="#BAE6FD" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M90 46 L108 46 L120 70 L90 70 Z" fill="#BAE6FD" stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
            {/* Body */}
            <rect x="18" y="70" width="126" height="42" rx="18" fill="#EF4444" stroke={stroke} strokeWidth="5" />
            {/* Headlight */}
            <circle cx="136" cy="90" r="7" fill="#FDE047" stroke={stroke} strokeWidth="3.5" />
            {/* Stripe */}
            <line x1="28" y1="90" x2="122" y2="90" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
            {/* Wheels */}
            <circle cx="48" cy="112" r="18" fill="#334155" stroke={stroke} strokeWidth="4.5" />
            <circle cx="48" cy="112" r="8" fill="#E2E8F0" />
            <circle cx="114" cy="112" r="18" fill="#334155" stroke={stroke} strokeWidth="4.5" />
            <circle cx="114" cy="112" r="8" fill="#E2E8F0" />
          </svg>
        );

      case 'guru':
      default:
        return (
          <svg viewBox="0 0 160 160" className={className} aria-label="Gambar Guru">
            <ellipse cx="80" cy="136" rx="46" ry="9" fill="#00000014" />
            {/* Hair back */}
            <circle cx="80" cy="64" r="38" fill="#4A3228" />
            {/* Shoulders/shirt */}
            <path d="M36 134 C38 102 60 94 80 94 C100 94 122 102 124 134 Z" fill="#0EA5E9" stroke={stroke} strokeWidth="5" strokeLinejoin="round" />
            {/* Collar */}
            <polygon points="80,96 66,112 80,106 94,112" fill="#FFFFFF" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            {/* Face */}
            <circle cx="80" cy="68" r="30" fill="#FCD3A1" stroke={stroke} strokeWidth="4.5" />
            {/* Hair bangs */}
            <path d="M50 62 Q66 40 86 48 Q102 44 110 62 Q100 30 78 30 Q54 30 50 62 Z" fill="#4A3228" />
            {/* Glasses */}
            <circle cx="68" cy="68" r="9" fill="#FFFFFF" opacity="0.55" stroke={stroke} strokeWidth="3.5" />
            <circle cx="92" cy="68" r="9" fill="#FFFFFF" opacity="0.55" stroke={stroke} strokeWidth="3.5" />
            <line x1="77" y1="68" x2="83" y2="68" stroke={stroke} strokeWidth="3.5" />
            {/* Eyes */}
            <circle cx="68" cy="68" r="3.5" fill={stroke} />
            <circle cx="92" cy="68" r="3.5" fill={stroke} />
            {/* Smile */}
            <path d="M70 81 Q80 90 90 81" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            {/* Pointer/book */}
            <rect x="108" y="102" width="28" height="32" rx="4" fill="#FACC15" stroke={stroke} strokeWidth="3.5" />
          </svg>
        );
    }
  };

  return <div className="inline-flex items-center justify-center select-none">{renderGraphic()}</div>;
};
