'use client';

import React, { useState, useEffect } from 'react';
import { MenuItem } from '@/lib/types';
import { shuffleArray, playTickSound } from '@/lib/utils';

interface SlotMachineProps {
  menus: MenuItem[];
  onComplete: (menu: MenuItem) => void;
  duration?: number;
}

export default function SlotMachine({ menus, onComplete, duration = 5000 }: SlotMachineProps) {
  const [currentIndices, setCurrentIndices] = useState<number[]>([0, 0, 0]);
  const [isSpinning, setIsSpinning] = useState<boolean>(true);
  const [shuffledMenus, setShuffledMenus] = useState<MenuItem[]>([]);

  useEffect(() => {
    setShuffledMenus(shuffleArray([...menus, ...menus, ...menus]));
  }, [menus]);

  useEffect(() => {
    if (!isSpinning) return;

    const targetMenu = menus[Math.floor(Math.random() * menus.length)];
    const spinInterval = 50;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += spinInterval;
      const progress = elapsed / duration;

      if (progress >= 1) {
        clearInterval(interval);
        setIsSpinning(false);
        setTimeout(() => {
          onComplete(targetMenu);
        }, 500);
        return;
      }

      // 각 릴이 다른 속도로 멈춤
      const newIndices = currentIndices.map((_, slotIndex) => {
        const stopPoint = 0.6 + (slotIndex * 0.15);
        if (progress < stopPoint) {
          playTickSound();
          return Math.floor(Math.random() * shuffledMenus.length);
        }
        return currentIndices[slotIndex];
      });

      setCurrentIndices(newIndices);
    }, spinInterval);

    return () => clearInterval(interval);
  }, [isSpinning]);

  const getDisplayMenus = (slotIndex: number) => {
    const index = currentIndices[slotIndex];
    const prevIndex = (index - 1 + shuffledMenus.length) % shuffledMenus.length;
    const nextIndex = (index + 1) % shuffledMenus.length;
    return [
      shuffledMenus[prevIndex],
      shuffledMenus[index],
      shuffledMenus[nextIndex],
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 flex items-center justify-center p-4">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-pulse">
          🎰 슬롯머신 돌리는 중...
        </h2>

        <div className="bg-gradient-to-b from-yellow-400 to-orange-500 rounded-3xl p-8 shadow-2xl">
          <div className="flex gap-4 justify-center mb-6">
            {[0, 1, 2].map((slotIndex) => {
              const displayMenus = getDisplayMenus(slotIndex);
              const stopped = currentIndices[slotIndex] !== 0 || !isSpinning;

              return (
                <div
                  key={slotIndex}
                  className={`bg-white rounded-2xl overflow-hidden shadow-xl ${
                    stopped ? 'ring-4 ring-green-500' : ''
                  }`}
                  style={{
                    width: '180px',
                    height: '420px',
                  }}
                >
                  <div
                    className={`transition-transform ${
                      isSpinning && !stopped ? 'duration-100' : 'duration-500'
                    }`}
                    style={{
                      transform: `translateY(-140px)`,
                    }}
                  >
                    {displayMenus.map((menu, i) => (
                      <div
                        key={`${slotIndex}-${i}`}
                        className="h-[140px] flex flex-col items-center justify-center border-b-4 border-gray-200 p-4"
                      >
                        <div className="text-5xl mb-2">{menu?.emoji || '🍽️'}</div>
                        <div className="text-lg font-bold text-gray-800 text-center">
                          {menu?.name || '???'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-red-600 text-white py-3 px-6 rounded-full inline-block font-bold text-xl shadow-lg animate-bounce">
            {isSpinning ? '돌아가는 중...' : '완료!'}
          </div>
        </div>

        <div className="mt-8 text-white text-xl animate-pulse">
          ✨ 오늘의 점심 메뉴를 선택하는 중... ✨
        </div>
      </div>
    </div>
  );
}
