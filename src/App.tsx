/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AppScreen, GameModeId, StoredProgress } from './types';
import { playPop, setBackgroundMusic, stopSpeaking } from './utils/audio';
import {
  loadProgress,
  recordGameSession,
  recordGroupChampion,
  resetProgress,
} from './utils/storage';
import { TopBar } from './components/TopBar';
import { MainMenu } from './components/MainMenu';
import { SoloHub } from './components/SoloHub';
import { SoloGameView } from './components/games/SoloGameView';
import { GroupGameView } from './components/GroupGameView';
import { ChallengeView } from './components/ChallengeView';
import { ScoreboardView } from './components/ScoreboardView';
import { InstructionsView } from './components/InstructionsView';
import { MaterialsView } from './components/MaterialsView';
import { ConfettiBurst } from './components/ConfettiBurst';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('HOME');
  const [materialTab, setMaterialTab] = useState<GameModeId>('letter');
  const [musicOn, setMusicOn] = useState(false);
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    return () => {
      setBackgroundMusic(false);
      stopSpeaking();
    };
  }, []);

  const navigate = useCallback((next: AppScreen) => {
    playPop();
    stopSpeaking();
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      setBackgroundMusic(next);
      return next;
    });
  }, []);

  const triggerCelebration = useCallback(() => {
    setConfettiKey((k) => k + 1);
    setConfettiActive(true);
    window.setTimeout(() => setConfettiActive(false), 1400);
  }, []);

  const handleFinishSession = useCallback(
    (result: {
      gameId?: GameModeId;
      modeLabel: string;
      score: number;
      maxScore: number;
      stars: number;
      challengeLevel?: number;
    }) => {
      setProgress((prev) => recordGameSession(prev, result));
    },
    []
  );

  const handleRecordChampion = useCallback(
    (entry: {
      gameLabel: string;
      winnerName: string;
      winnerScore: number;
      teamCount: number;
      standings: { name: string; score: number }[];
    }) => {
      setProgress((prev) => recordGroupChampion(prev, entry));
    },
    []
  );

  const handleResetScores = useCallback(() => {
    playPop();
    setProgress(resetProgress());
  }, []);

  const openMaterials = useCallback(
    (tab: GameModeId) => {
      setMaterialTab(tab);
      navigate('MATERIALS');
    },
    [navigate]
  );

  const renderScreen = () => {
    switch (screen) {
      case 'MATERIALS':
        return (
          <MaterialsView
            initialTab={materialTab}
            onStartGame={navigate}
            onBack={() => navigate('HOME')}
          />
        );
      case 'SOLO_HUB':
        return (
          <SoloHub
            progress={progress}
            onSelectGame={navigate}
            onOpenMaterials={openMaterials}
            onBack={() => navigate('HOME')}
          />
        );
      case 'PLAY_LETTER':
        return (
          <SoloGameView
            mode="letter"
            onFinishSession={handleFinishSession}
            onCelebrate={triggerCelebration}
            onOpenMaterials={openMaterials}
            onBack={() => navigate('SOLO_HUB')}
          />
        );
      case 'PLAY_SYLLABLE':
        return (
          <SoloGameView
            mode="syllable"
            onFinishSession={handleFinishSession}
            onCelebrate={triggerCelebration}
            onOpenMaterials={openMaterials}
            onBack={() => navigate('SOLO_HUB')}
          />
        );
      case 'PLAY_MATCH':
        return (
          <SoloGameView
            mode="match"
            onFinishSession={handleFinishSession}
            onCelebrate={triggerCelebration}
            onOpenMaterials={openMaterials}
            onBack={() => navigate('SOLO_HUB')}
          />
        );
      case 'PLAY_MISSING':
        return (
          <SoloGameView
            mode="missing"
            onFinishSession={handleFinishSession}
            onCelebrate={triggerCelebration}
            onOpenMaterials={openMaterials}
            onBack={() => navigate('SOLO_HUB')}
          />
        );
      case 'GROUP':
        return (
          <GroupGameView
            onRecordChampion={handleRecordChampion}
            onCelebrate={triggerCelebration}
            onBack={() => navigate('HOME')}
          />
        );
      case 'CHALLENGE':
        return (
          <ChallengeView
            progress={progress}
            onFinishChallenge={handleFinishSession}
            onCelebrate={triggerCelebration}
            onBack={() => navigate('HOME')}
          />
        );
      case 'SCOREBOARD':
        return (
          <ScoreboardView
            progress={progress}
            onReset={handleResetScores}
            onBack={() => navigate('HOME')}
          />
        );
      case 'GUIDE':
        return <InstructionsView onBack={() => navigate('HOME')} />;
      case 'HOME':
      default:
        return <MainMenu totalStars={progress.totalStars} onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <ConfettiBurst active={confettiActive} triggerKey={confettiKey} />
      <TopBar
        currentScreen={screen}
        musicOn={musicOn}
        onNavigate={navigate}
        onToggleMusic={handleToggleMusic}
      />
      <main className="flex-1 pb-10">{renderScreen()}</main>
      <footer className="border-t-2 border-[#EFE2C6] bg-[#FFF8E7]/70 py-4 text-center text-sm font-semibold text-[#7A6356]">
        Ceria Bahasa · Fun Bahasa Indonesia Games untuk TK B
      </footer>
    </div>
  );
}
