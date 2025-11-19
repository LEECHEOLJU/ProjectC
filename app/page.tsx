'use client';

import React, { useState, useEffect } from 'react';
import Setup from '@/components/Setup';
import SlotMachine from '@/components/SlotMachine';
import Roulette from '@/components/Roulette';
import CardFlip from '@/components/CardFlip';
import Result from '@/components/Result';
import History from '@/components/History';
import { MenuItem, GameState, GameResult, AnimationType } from '@/lib/types';
import { saveToLocalStorage, loadFromLocalStorage } from '@/lib/utils';

const HISTORY_KEY = 'lunch-menu-game-history';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    step: 'setup',
    participants: 4,
    menus: [],
    selectedMenu: null,
    history: [],
  });

  const [animationType, setAnimationType] = useState<AnimationType>('roulette');
  const [showHistory, setShowHistory] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // 히스토리 로드
  useEffect(() => {
    const history = loadFromLocalStorage<GameResult[]>(HISTORY_KEY, []);
    setGameState(prev => ({ ...prev, history }));
  }, []);

  // 게임 시작
  const handleStart = (participants: number, menus: MenuItem[]) => {
    // 랜덤하게 애니메이션 선택
    const animations: AnimationType[] = ['roulette', 'slot', 'card'];
    const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
    setAnimationType(randomAnimation);

    setGameState({
      ...gameState,
      step: 'playing',
      participants,
      menus,
      selectedMenu: null,
    });
  };

  // 애니메이션 완료
  const handleAnimationComplete = (menu: MenuItem) => {
    const result: GameResult = {
      date: new Date().toISOString(),
      selectedMenu: menu.name,
      participants: gameState.participants,
      menus: gameState.menus.map(m => m.name),
    };

    const updatedHistory = [...gameState.history, result];
    saveToLocalStorage(HISTORY_KEY, updatedHistory);

    setGameState({
      ...gameState,
      step: 'result',
      selectedMenu: menu,
      history: updatedHistory,
    });
  };

  // 같은 메뉴로 다시 시작
  const handleRestart = () => {
    handleStart(gameState.participants, gameState.menus);
  };

  // 새로운 게임
  const handleNewGame = () => {
    setGameState({
      ...gameState,
      step: 'setup',
      selectedMenu: null,
    });
  };

  // 히스토리 삭제
  const handleClearHistory = () => {
    if (confirm('정말로 모든 게임 기록을 삭제하시겠습니까?')) {
      saveToLocalStorage(HISTORY_KEY, []);
      setGameState({
        ...gameState,
        history: [],
      });
    }
  };

  return (
    <div className="relative">
      {/* 히스토리 버튼 (setup과 result 화면에서만 표시) */}
      {(gameState.step === 'setup' || gameState.step === 'result') && (
        <button
          onClick={() => setShowHistory(true)}
          className="fixed top-4 right-4 z-40 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold shadow-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
        >
          📊 게임 기록 ({gameState.history.length})
        </button>
      )}

      {/* 사운드 토글 버튼 */}
      {(gameState.step === 'setup' || gameState.step === 'result') && (
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="fixed top-4 right-48 z-40 px-4 py-3 bg-gray-700 text-white rounded-full font-bold shadow-lg hover:bg-gray-800 transition-all"
          title={soundEnabled ? '사운드 끄기' : '사운드 켜기'}
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
      )}

      {/* Setup 화면 */}
      {gameState.step === 'setup' && (
        <Setup onStart={handleStart} />
      )}

      {/* 게임 애니메이션 */}
      {gameState.step === 'playing' && (
        <>
          {animationType === 'roulette' && (
            <Roulette
              menus={gameState.menus}
              onComplete={handleAnimationComplete}
              duration={5000}
            />
          )}
          {animationType === 'slot' && (
            <SlotMachine
              menus={gameState.menus}
              onComplete={handleAnimationComplete}
              duration={5000}
            />
          )}
          {animationType === 'card' && (
            <CardFlip
              menus={gameState.menus}
              onComplete={handleAnimationComplete}
              duration={6000}
            />
          )}
        </>
      )}

      {/* 결과 화면 */}
      {gameState.step === 'result' && gameState.selectedMenu && (
        <Result
          selectedMenu={gameState.selectedMenu}
          participants={gameState.participants}
          allMenus={gameState.menus}
          onRestart={handleRestart}
          onNewGame={handleNewGame}
        />
      )}

      {/* 히스토리 모달 */}
      {showHistory && (
        <History
          history={gameState.history}
          onClose={() => setShowHistory(false)}
          onClear={handleClearHistory}
        />
      )}
    </div>
  );
}
