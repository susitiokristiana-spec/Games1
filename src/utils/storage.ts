import { GameModeId, GroupChampionRecord, ScoreRecord, StoredProgress } from '../types';

const STORAGE_KEY = 'ceria_bahasa_tkb_progress_v1';

export const DEFAULT_PROGRESS: StoredProgress = {
  totalStars: 0,
  bestScores: {
    letter: 0,
    syllable: 0,
    match: 0,
    missing: 0,
  },
  challengeStars: {
    1: 0,
    2: 0,
    3: 0,
  },
  recentSessions: [],
  groupChampions: [],
};

export function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      totalStars: typeof parsed.totalStars === 'number' ? parsed.totalStars : 0,
      bestScores: {
        ...DEFAULT_PROGRESS.bestScores,
        ...(parsed.bestScores ?? {}),
      },
      challengeStars: {
        ...DEFAULT_PROGRESS.challengeStars,
        ...(parsed.challengeStars ?? {}),
      },
      recentSessions: Array.isArray(parsed.recentSessions) ? parsed.recentSessions.slice(0, 20) : [],
      groupChampions: Array.isArray(parsed.groupChampions) ? parsed.groupChampions.slice(0, 15) : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StoredProgress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota/storage errors
  }
}

export function recordGameSession(
  progress: StoredProgress,
  entry: {
    gameId?: GameModeId;
    modeLabel: string;
    score: number;
    maxScore: number;
    stars: number;
    challengeLevel?: number;
  }
): StoredProgress {
  const newBestScores = { ...progress.bestScores };
  if (entry.gameId && entry.score > (newBestScores[entry.gameId] ?? 0)) {
    newBestScores[entry.gameId] = entry.score;
  }

  const newChallengeStars = { ...progress.challengeStars };
  if (entry.challengeLevel) {
    const prev = newChallengeStars[entry.challengeLevel] ?? 0;
    if (entry.stars > prev) {
      newChallengeStars[entry.challengeLevel] = entry.stars;
    }
  }

  const session: ScoreRecord = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    date: new Date().toISOString(),
    modeLabel: entry.modeLabel,
    score: entry.score,
    maxScore: entry.maxScore,
    stars: entry.stars,
  };

  const updated: StoredProgress = {
    totalStars: progress.totalStars + entry.stars,
    bestScores: newBestScores,
    challengeStars: newChallengeStars,
    recentSessions: [session, ...progress.recentSessions].slice(0, 20),
    groupChampions: progress.groupChampions,
  };
  saveProgress(updated);
  return updated;
}

export function recordGroupChampion(
  progress: StoredProgress,
  entry: Omit<GroupChampionRecord, 'id' | 'date'>
): StoredProgress {
  const record: GroupChampionRecord = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    date: new Date().toISOString(),
    ...entry,
  };
  const updated: StoredProgress = {
    ...progress,
    totalStars: progress.totalStars + 3,
    groupChampions: [record, ...progress.groupChampions].slice(0, 15),
  };
  saveProgress(updated);
  return updated;
}

export function resetProgress(): StoredProgress {
  saveProgress(DEFAULT_PROGRESS);
  return DEFAULT_PROGRESS;
}
