'use client';

import React, { useEffect, useState, useRef } from 'react';
import { MenuItem, GameResult } from '@/lib/types';
import { playCelebrationSound, copyToClipboard } from '@/lib/utils';

interface ResultV2Props {
  selectedMenu: MenuItem;
  participants: number;
  allMenus: MenuItem[];
  luckyPerson?: number | null;
  gameMode?: string;
  onRestart: () => void;
  onNewGame: () => void;
}

export default function ResultV2({
  selectedMenu,
  participants,
  allMenus,
  luckyPerson,
  gameMode,
  onRestart,
  onNewGame
}: ResultV2Props) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    playCelebrationSound();
    setShowConfetti(true);

    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleCopyResult = async () => {
    const text = `🍽️ 점심 메뉴 추천 결과\n\n선택된 메뉴: ${selectedMenu.emoji} ${selectedMenu.name}\n참여 인원: ${participants}명${luckyPerson ? `\n행운의 번호: ${luckyPerson}번` : ''}\n\n후보 메뉴: ${allMenus.map(m => m.name).join(', ')}`;

    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareImage = () => {
    // Canvas를 사용해서 이미지 생성
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 800;
    canvas.height = 600;

    // 배경 그라디언트
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#ec4899');
    gradient.addColorStop(0.5, '#a855f7');
    gradient.addColorStop(1, '#6366f1');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);

    // 텍스트 설정
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';

    // 제목
    ctx.font = 'bold 48px Arial';
    ctx.fillText('🍽️ 점심 메뉴 추천 결과', 400, 80);

    // 메뉴 이모지
    ctx.font = '120px Arial';
    ctx.fillText(selectedMenu.emoji || '🍽️', 400, 240);

    // 메뉴 이름
    ctx.font = 'bold 56px Arial';
    ctx.fillText(selectedMenu.name, 400, 340);

    // 참여 인원
    ctx.font = '32px Arial';
    ctx.fillText(`${participants}명이 함께 먹을 오늘의 메뉴입니다!`, 400, 420);

    // 행운의 번호
    if (luckyPerson) {
      ctx.font = 'bold 36px Arial';
      ctx.fillText(`🎲 행운의 번호: ${luckyPerson}번`, 400, 480);
      ctx.font = '24px Arial';
      ctx.fillText('(계산은 이 번호가 하세요! 😄)', 400, 520);
    }

    // 하단 텍스트
    ctx.font = '20px Arial';
    ctx.fillText('Lunch Menu Game', 400, 570);

    // 이미지 다운로드
    const link = document.createElement('a');
    link.download = `점심메뉴_${selectedMenu.name}_${new Date().toLocaleDateString()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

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

      <div ref={resultRef} className="text-center max-w-4xl w-full z-10">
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

            {/* 게임 모드 표시 */}
            {gameMode === 'tournament' && (
              <div className="mb-4">
                <div className="inline-block bg-gradient-to-r from-orange-400 to-red-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  ⚔️ 토너먼트 우승 메뉴
                </div>
              </div>
            )}

            {/* 행운의 번호 */}
            {luckyPerson && (
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 mb-6 border-4 border-yellow-400 animate-glow">
                <div className="text-6xl mb-3">🎲</div>
                <h3 className="text-3xl font-bold text-orange-600 mb-2">
                  행운의 번호: {luckyPerson}번
                </h3>
                <p className="text-lg text-gray-700">
                  축하합니다! 오늘 계산은 {luckyPerson}번이 하세요! 😄
                </p>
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

          {/* 공유 버튼들 */}
          <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
            <button
              onClick={handleCopyResult}
              className="px-8 py-4 bg-gradient-to-r from-blue-400 to-cyan-500 text-white rounded-xl font-bold text-xl shadow-lg hover:from-blue-500 hover:to-cyan-600 transition-all transform hover:scale-105"
            >
              {copied ? '✅ 복사됨!' : '📋 결과 복사하기'}
            </button>

            <button
              onClick={handleShareImage}
              className="px-8 py-4 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-xl font-bold text-xl shadow-lg hover:from-purple-500 hover:to-pink-600 transition-all transform hover:scale-105"
            >
              💾 이미지로 저장
            </button>
          </div>

          {/* 게임 재시작 버튼들 */}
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
