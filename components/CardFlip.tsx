'use client';

import React, { useState, useEffect } from 'react';
import { MenuItem } from '@/lib/types';
import { shuffleArray, playTickSound } from '@/lib/utils';

interface CardFlipProps {
  menus: MenuItem[];
  onComplete: (menu: MenuItem) => void;
  duration?: number;
}

export default function CardFlip({ menus, onComplete, duration = 6000 }: CardFlipProps) {
  const [cards, setCards] = useState<MenuItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<Set<number>>(new Set());
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  useEffect(() => {
    // 카드 섞기
    const shuffled = shuffleArray([...menus]);
    setCards(shuffled);

    // 순차적으로 카드 뒤집기
    const targetIndex = Math.floor(Math.random() * shuffled.length);
    const flipDelay = duration / shuffled.length;

    shuffled.forEach((_, index) => {
      setTimeout(() => {
        setFlippedIndices(prev => new Set([...prev, index]));
        playTickSound();

        // 마지막 카드일 때
        if (index === shuffled.length - 1) {
          setTimeout(() => {
            setSelectedIndex(targetIndex);
            setTimeout(() => {
              onComplete(shuffled[targetIndex]);
            }, 1000);
          }, 500);
        }
      }, index * flipDelay);
    });
  }, [menus, duration]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-teal-900 to-green-900 flex items-center justify-center p-4">
      <div className="text-center max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-pulse">
          🃏 카드 뒤집는 중...
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
          {cards.map((menu, index) => {
            const isFlipped = flippedIndices.has(index);
            const isSelected = index === selectedIndex;

            return (
              <div
                key={`${menu.id}-${index}`}
                className="perspective-1000"
                style={{ perspective: '1000px' }}
              >
                <div
                  className={`relative w-full aspect-[3/4] transition-transform duration-700 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  } ${isSelected ? 'scale-110 z-10' : ''}`}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* 카드 뒷면 */}
                  <div
                    className={`absolute inset-0 rounded-xl shadow-xl backface-hidden ${
                      isSelected ? 'ring-4 ring-yellow-400 animate-glow' : ''
                    }`}
                    style={{
                      backfaceVisibility: 'hidden',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-6xl opacity-30">🍽️</div>
                    </div>
                  </div>

                  {/* 카드 앞면 */}
                  <div
                    className={`absolute inset-0 bg-white rounded-xl shadow-xl backface-hidden flex flex-col items-center justify-center p-4 ${
                      isSelected ? 'ring-4 ring-yellow-400 animate-glow' : ''
                    }`}
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div className="text-5xl mb-3">{menu.emoji}</div>
                    <div className="text-lg font-bold text-gray-800 text-center break-words">
                      {menu.name}
                    </div>
                    {menu.category && (
                      <div className="text-xs text-gray-500 mt-2 bg-gray-100 px-2 py-1 rounded">
                        {menu.category}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {selectedIndex >= 0 && (
          <div className="bg-yellow-400 text-gray-900 py-4 px-8 rounded-full inline-block font-bold text-2xl shadow-lg animate-bounce">
            🎉 선택 완료! 🎉
          </div>
        )}

        <div className="mt-8 text-white text-xl animate-pulse">
          ✨ 카드를 뒤집고 있습니다... ✨
        </div>
      </div>
    </div>
  );
}
