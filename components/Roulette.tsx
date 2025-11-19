'use client';

import React, { useState, useEffect } from 'react';
import { MenuItem } from '@/lib/types';
import { playTickSound } from '@/lib/utils';

interface RouletteProps {
  menus: MenuItem[];
  onComplete: (menu: MenuItem) => void;
  duration?: number;
}

export default function Roulette({ menus, onComplete, duration = 5000 }: RouletteProps) {
  const [rotation, setRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const targetIndex = Math.floor(Math.random() * menus.length);
    const targetRotation = 360 * 5 + (targetIndex * (360 / menus.length));
    const startTime = Date.now();
    const tickInterval = 100;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentRotation = targetRotation * easeOut;

      setRotation(currentRotation);

      // Update current index based on rotation
      const normalizedRotation = currentRotation % 360;
      const index = Math.floor((menus.length - (normalizedRotation / (360 / menus.length))) % menus.length);
      if (index !== currentIndex) {
        setCurrentIndex(index);
        playTickSound();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        setTimeout(() => {
          onComplete(menus[targetIndex]);
        }, 500);
      }
    };

    requestAnimationFrame(animate);
  }, [menus, duration, onComplete]);

  const getColor = (index: number): string => {
    const colors = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-orange-500',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-pulse">
          🎡 룰렛 돌리는 중...
        </h2>

        <div className="relative inline-block">
          {/* 포인터 */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 z-10">
            <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-t-[50px] border-t-yellow-400 drop-shadow-2xl animate-bounce" />
          </div>

          {/* 룰렛 휠 */}
          <div className="relative w-[500px] h-[500px] rounded-full shadow-2xl overflow-hidden border-8 border-yellow-400">
            <div
              className="absolute inset-0 transition-transform"
              style={{
                transform: `rotate(${rotation}deg)`,
                transitionDuration: '0.1s',
              }}
            >
              {menus.map((menu, index) => {
                const angle = (360 / menus.length) * index;
                const nextAngle = (360 / menus.length) * (index + 1);

                return (
                  <div
                    key={menu.id}
                    className={`absolute inset-0 ${getColor(index)}`}
                    style={{
                      clipPath: `polygon(50% 50%, ${
                        50 + 50 * Math.cos((angle - 90) * Math.PI / 180)
                      }% ${
                        50 + 50 * Math.sin((angle - 90) * Math.PI / 180)
                      }%, ${
                        50 + 50 * Math.cos((nextAngle - 90) * Math.PI / 180)
                      }% ${
                        50 + 50 * Math.sin((nextAngle - 90) * Math.PI / 180)
                      }%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        transform: `rotate(${angle + (360 / menus.length / 2)}deg)`,
                      }}
                    >
                      <div className="text-center transform -rotate-90">
                        <div className="text-3xl mb-1">{menu.emoji}</div>
                        <div className="text-sm font-bold text-white drop-shadow-lg">
                          {menu.name}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 중앙 원 */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-yellow-400">
                <div className="text-center">
                  <div className="text-4xl mb-1">{menus[currentIndex]?.emoji}</div>
                  <div className="text-xs font-bold text-gray-800">
                    {isSpinning ? '돌아가는중' : '선택!'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-white text-xl animate-pulse">
          ✨ 행운의 메뉴를 기다리세요! ✨
        </div>
      </div>
    </div>
  );
}
