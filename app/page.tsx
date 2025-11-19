'use client';

import React, { useState, useEffect } from 'react';
import SetupV2 from '@/components/SetupV2';
import SlotMachine from '@/components/SlotMachine';
import Roulette from '@/components/Roulette';
import CardFlip from '@/components/CardFlip';
import Tournament from '@/components/Tournament';
import LuckyNumber from '@/components/LuckyNumber';
import ResultV2 from '@/components/ResultV2';
import History from '@/components/History';
import { MenuItem, GameState, GameResult, AnimationType, GameSettings } from '@/lib/types';
import { saveToLocalStorage, loadFromLocalStorage } from '@/lib/utils';

const HISTORY_KEY = 'lunch-menu-game-history';

type GameStep = 'setup' | 'playing' | 'lucky-number' | 'result';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    step: 'setup',
    gameMode: 'normal',
    participants: 4,
    menus: [],
    selectedMenu: null,
    luckyPerson: null,
    history: [],
    settings: {},
  });

  const [animationType, setAnimationType] = useState<AnimationType>('roulette');
  const [showHistory, setShowHistory] = useState(false);
  const [tempSelectedMenu, setTempSelectedMenu] = useState<MenuItem | null>(null);

  // 히스토리 로드
  useEffect(() => {
    const history = loadFromLocalStorage<GameResult[]>(HISTORY_KEY, []);
    setGameState(prev => ({ ...prev, history }));
  }, []);

  // 게임 시작
  const handleStart = (
    participants: number,
    menus: MenuItem[],
    gameMode: 'normal' | 'tournament',
    settings: GameSettings
  ) => {
    // 게임 모드에 따라 애니메이션 선택
    let animation: AnimationType;
    if (gameMode === 'tournament') {
      animation = 'tournament';
    } else {
      const animations: AnimationType[] = ['roulette', 'slot', 'card'];
      animation = animations[Math.floor(Math.random() * animations.length)];
    }
    setAnimationType(animation);

    setGameState({
      ...gameState,
      step: 'playing',
      gameMode,
      participants,
      menus,
      selectedMenu: null,
      luckyPerson: null,
      settings,
    });
  };

  // 애니메이션 완료 후 행운의 번호 or 결과로 이동
  const handleAnimationComplete = (menu: MenuItem) => {
    setTempSelectedMenu(menu);

    if (gameState.settings.luckyNumber) {
      // 행운의 번호 뽑기로 이동
      setGameState({
        ...gameState,
        step: 'lucky-number',
        selectedMenu: menu,
      });
    } else {
      // 바로 결과로 이동
      saveResult(menu, null);
    }
  };

  // 행운의 번호 뽑기 완료
  const handleLuckyNumberComplete = (number: number) => {
    saveResult(tempSelectedMenu!, number);
  };

  // 결과 저장
  const saveResult = (menu: MenuItem, luckyNumber: number | null) => {
    const result: GameResult = {
      date: new Date().toISOString(),
      selectedMenu: menu.name,
      participants: gameState.participants,
      menus: gameState.menus.map(m => m.name),
      luckyPerson: luckyNumber || undefined,
      gameMode: gameState.gameMode,
    };

    const updatedHistory = [...gameState.history, result];
    saveToLocalStorage(HISTORY_KEY, updatedHistory);

    setGameState({
      ...gameState,
      step: 'result',
      selectedMenu: menu,
      luckyPerson: luckyNumber,
      history: updatedHistory,
    });
  };

  // 같은 메뉴로 다시 시작
  const handleRestart = () => {
    handleStart(
      gameState.participants,
      gameState.menus,
      gameState.gameMode,
      gameState.settings
    );
  };

  // 새로운 게임
  const handleNewGame = () => {
    setGameState({
      ...gameState,
      step: 'setup',
      selectedMenu: null,
      luckyPerson: null,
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

      {/* Setup 화면 */}
      {gameState.step === 'setup' && (
        <SetupV2 onStart={handleStart} history={gameState.history} />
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
          {animationType === 'tournament' && (
            <Tournament
              menus={gameState.menus}
              onComplete={handleAnimationComplete}
            />
          )}
        </>
      )}

      {/* 행운의 번호 뽑기 */}
      {gameState.step === 'lucky-number' && (
        <LuckyNumber
          participants={gameState.participants}
          onComplete={handleLuckyNumberComplete}
          duration={3000}
        />
      )}

      {/* 결과 화면 */}
      {gameState.step === 'result' && gameState.selectedMenu && (
        <ResultV2
          selectedMenu={gameState.selectedMenu}
          participants={gameState.participants}
          allMenus={gameState.menus}
          luckyPerson={gameState.luckyPerson}
          gameMode={gameState.gameMode}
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
