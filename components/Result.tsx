'use client';

import React, { useEffect, useState } from 'react';
import { MenuItem, GameResult } from '@/lib/types';
import { playCelebrationSound } from '@/lib/utils';

interface ResultProps {
  selectedMenu: MenuItem;
  participants: number;
  allMenus: MenuItem[];
  onRestart: () => void;
  onNewGame: () => void;
}

export default function Result({
  selectedMenu,
  participants,
  allMenus,
  onRestart,
  onNewGame
}: ResultProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    playCelebrationSound();
    setShowConfetti(true);

    // 축하 메시지 타이밍
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const confettiColors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-orange-500',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* 컨페티 애니메이션 */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className={`absolute w-3 h-3 ${
                confettiColors[i % confettiColors.length]
              } rounded-full animate-bounce`}
              style={{
                left: `${Math.random() * 100}%`,
                top: '-20px',
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="text-center max-w-4xl w-full z-10">
        <div className="animate-pop-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 animate-bounce">
            🎉 결과 발표! 🎉
          </h1>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8">
            <div className="text-8xl md:text-9xl mb-6 animate-pulse">
              {selectedMenu.emoji}
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
              {selectedMenu.name}
            </h2>

            {selectedMenu.category && (
              <div className="inline-block bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-2 rounded-full text-xl font-semibold mb-6">
                {selectedMenu.category}
              </div>
            )}

            <div className="border-t-4 border-gray-200 pt-6 mt-6">
              <p className="text-2xl text-gray-600 mb-2">
                <span className="font-bold text-purple-600">{participants}명</span>이 함께 먹을
              </p>
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                오늘의 점심 메뉴입니다!
              </p>
            </div>
          </div>

          {/* 버튼들 */}
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
            <button
              onClick={onRestart}
              className="px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl font-bold text-xl shadow-lg hover:from-green-500 hover:to-blue-600 transition-all transform hover:scale-105"
            >
              🔄 같은 메뉴로 다시 뽑기
            </button>

            <button
              onClick={onNewGame}
              className="px-8 py-4 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-xl font-bold text-xl shadow-lg hover:from-orange-500 hover:to-red-600 transition-all transform hover:scale-105"
            >
              🎮 새로운 게임 시작
            </button>
          </div>

          {/* 참여한 메뉴들 */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
            <h3 className="text-white text-xl font-bold mb-4">
              후보였던 메뉴들 ({allMenus.length}개)
            </h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {allMenus.map((menu) => (
                <div
                  key={menu.id}
                  className={`px-4 py-2 rounded-full font-semibold transition-all ${
                    menu.id === selectedMenu.id
                      ? 'bg-yellow-400 text-gray-900 scale-110 ring-4 ring-white'
                      : 'bg-white/50 text-white'
                  }`}
                >
                  {menu.emoji} {menu.name}
                </div>
              ))}
            </div>
          </div>

          {/* 재미있는 메시지 */}
          <div className="mt-8 text-white text-lg animate-pulse">
            ✨ 맛있게 드세요! ✨
          </div>
        </div>
      </div>
    </div>
  );
}
