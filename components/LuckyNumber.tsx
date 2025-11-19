'use client';

import React, { useState, useEffect } from 'react';
import { playTickSound, playCelebrationSound } from '@/lib/utils';

interface LuckyNumberProps {
  participants: number;
  onComplete: (number: number) => void;
  duration?: number;
}

export default function LuckyNumber({ participants, onComplete, duration = 3000 }: LuckyNumberProps) {
  const [currentNumber, setCurrentNumber] = useState<number>(1);
  const [isSpinning, setIsSpinning] = useState<boolean>(true);
  const [finalNumber, setFinalNumber] = useState<number | null>(null);

  useEffect(() => {
    const luckyNum = Math.floor(Math.random() * participants) + 1;
    setFinalNumber(luckyNum);

    const startTime = Date.now();
    const tickInterval = 100;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      if (progress >= 1) {
        clearInterval(interval);
        setIsSpinning(false);
        setCurrentNumber(luckyNum);
        playCelebrationSound();
        setTimeout(() => {
          onComplete(luckyNum);
        }, 1500);
        return;
      }

      // 랜덤하게 숫자 변경
      setCurrentNumber(Math.floor(Math.random() * participants) + 1);
      playTickSound();
    }, tickInterval);

    return () => clearInterval(interval);
  }, [participants, duration]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 flex items-center justify-center p-4">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-pulse">
          🎲 행운의 번호 뽑기!
        </h2>

        {/* 번호판 */}
        <div className="bg-gradient-to-b from-yellow-400 to-orange-500 rounded-3xl p-12 shadow-2xl mb-8">
          <div className={`text-9xl font-bold text-white mb-4 ${
            isSpinning ? 'animate-pulse' : 'animate-bounce'
          }`}>
            {currentNumber}
          </div>

          <div className="text-2xl font-bold text-white/80 mb-4">
            / {participants}명
          </div>

          <div className={`inline-block bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full font-bold text-xl text-white ${
            isSpinning ? 'animate-pulse' : ''
          }`}>
            {isSpinning ? '추첨 중...' : '당첨!'}
          </div>
        </div>

        {/* 설명 */}
        <div className="text-white text-xl space-y-2">
          <p className="animate-pulse">✨ {currentNumber}번이 선택될까요? ✨</p>
          {!isSpinning && (
            <div className="mt-6 bg-yellow-400 text-gray-900 px-8 py-4 rounded-full inline-block font-bold text-2xl animate-bounce">
              🎉 축하합니다! {finalNumber}번! 🎉
            </div>
          )}
        </div>

        {/* 참여자 목록 */}
        <div className="mt-8 grid grid-cols-5 md:grid-cols-10 gap-2 max-w-4xl mx-auto">
          {Array.from({ length: participants }, (_, i) => i + 1).map(num => (
            <div
              key={num}
              className={`aspect-square rounded-lg flex items-center justify-center font-bold transition-all ${
                num === currentNumber
                  ? 'bg-yellow-400 text-gray-900 scale-125 shadow-xl'
                  : 'bg-white/20 text-white'
              }`}
            >
              {num}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
