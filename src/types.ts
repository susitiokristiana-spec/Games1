export type AppScreen =
  | 'HOME'
  | 'MATERIALS'
  | 'SOLO_HUB'
  | 'PLAY_LETTER'
  | 'PLAY_SYLLABLE'
  | 'PLAY_MATCH'
  | 'PLAY_MISSING'
  | 'GROUP'
  | 'CHALLENGE'
  | 'SCOREBOARD'
  | 'GUIDE';

export type GameModeId = 'letter' | 'syllable' | 'match' | 'missing';

export interface VocabItem {
  id: string;
  word: string; // Uppercase e.g. 'BOLA'
  display: string; // Title case e.g. 'Bola'
  syllables: string[]; // e.g. ['BO', 'LA']
  firstLetter: string; // e.g. 'B'
  letterChoices: string[]; // 4 options including firstLetter
  distractorSyllables: string[]; // extra syllables for distractors
  category: 'Mainan' | 'Buah' | 'Hewan' | 'Benda' | 'Tubuh' | 'Keluarga' | 'Alam';
  hintSentence: string; // Short cheerful Indonesian sentence
}

export interface ScoreRecord {
  id: string;
  date: string; // ISO string
  modeLabel: string;
  score: number;
  maxScore: number;
  stars: number;
}

export interface GroupChampionRecord {
  id: string;
  date: string;
  gameLabel: string;
  winnerName: string;
  winnerScore: number;
  teamCount: number;
  standings: { name: string; score: number }[];
}

export interface StoredProgress {
  totalStars: number;
  bestScores: Record<GameModeId, number>;
  challengeStars: Record<number, number>; // level 1,2,3 -> 0..3 stars
  recentSessions: ScoreRecord[];
  groupChampions: GroupChampionRecord[];
}

export interface TeamState {
  id: string;
  name: string;
  color: string;
  bgClass: string;
  borderClass: string;
  score: number;
  correctCount: number;
}

export const ASSETS = {
  mascot: '/src/assets/images/mascot_kancil_1797405437817.jpg',
  menuSolo: '/src/assets/images/menu_solo_adventure_1797405440391.jpg',
  menuGroup: '/src/assets/images/menu_group_classroom_1797405439460.jpg',
  menuChallenge: '/src/assets/images/menu_challenge_trophy_1797405441636.jpg',
  menuScoreboard: '/src/assets/images/menu_scoreboard_stars_1797405441840.jpg',
  menuGuide: '/src/assets/images/menu_guide_book_1797405442013.jpg',
} as const;

export const WORD_PHOTOS: Record<string, string> = {
  bola: '/src/assets/images/photo_bola_1797406584125.jpg',
  buku: '/src/assets/images/photo_buku_1797406584459.jpg',
  sapi: '/src/assets/images/photo_sapi_1797406584590.jpg',
  meja: '/src/assets/images/photo_meja_1797406585056.jpg',
  apel: '/src/assets/images/photo_apel_1797406586719.jpg',
  kucing: '/src/assets/images/photo_kucing_1797406588355.jpg',
};
