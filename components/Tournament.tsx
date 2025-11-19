'use client';

import React, { useState, useEffect } from 'react';
import { MenuItem } from '@/lib/types';
import { shuffleArray, playTickSound, playCelebrationSound } from '@/lib/utils';

interface TournamentProps {
  menus: MenuItem[];
  onComplete: (menu: MenuItem) => void;
}

export default function Tournament({ menus, onComplete }: TournamentProps) {
  const [currentRound, setCurrentRound] = useState<MenuItem[][]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [winners, setWinners] = useState<MenuItem[]>([]);
  const [allRounds, setAllRounds] = useState<MenuItem[][][]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [highlightedOption, setHighlightedOption] = useState<number | null>(null);

  // 토너먼트 초기화
  useEffect(() => {
    const shuffled = shuffleArray([...menus]);
    const pairs: MenuItem[][] = [];

    // 2의 배수로 맞추기
    let items = [...shuffled];
    const nextPowerOf2 = Math.pow(2, Math.ceil(Math.log2(items.length)));
    while (items.length < nextPowerOf2) {
      items.push(items[Math.floor(Math.random() * shuffled.length)]);
    }

    // 페어 만들기
    for (let i = 0; i < items.length; i += 2) {
      pairs.push([items[i], items[i + 1]]);
    }

    setCurrentRound(pairs);
    setAllRounds([[...pairs]]);
  }, [menus]);

  // 메뉴 선택 애니메이션
  const handleSelect = (selectedIndex: number) => {
    if (isAnimating) return;

    setIsAnimating(true);
    playTickSound();

    // 하이라이트 애니메이션
    let count = 0;
    const interval = setInterval(() => {
      setHighlightedOption(count % 2);
      playTickSound();
      count++;

      if (count >= 10) {
        clearInterval(interval);
        setHighlightedOption(selectedIndex);
        playCelebrationSound();

        setTimeout(() => {
          const winner = currentRound[currentMatchIndex][selectedIndex];
          const newWinners = [...winners, winner];
          setWinners(newWinners);

          if (currentMatchIndex < currentRound.length - 1) {
            // 다음 매치로
            setCurrentMatchIndex(currentMatchIndex + 1);
            setHighlightedOption(null);
            setIsAnimating(false);
          } else {
            // 라운드 종료
            if (newWinners.length === 1) {
              // 토너먼트 종료
              setTimeout(() => {
                onComplete(newWinners[0]);
              }, 1500);
            } else {
              // 다음 라운드로
              setTimeout(() => {
                const nextRoundPairs: MenuItem[][] = [];
                for (let i = 0; i < newWinners.length; i += 2) {
                  nextRoundPairs.push([newWinners[i], newWinners[i + 1]]);
                }
                setCurrentRound(nextRoundPairs);
                setAllRounds([...allRounds, [...nextRoundPairs]]);
                setCurrentMatchIndex(0);
                setWinners([]);
                setHighlightedOption(null);
                setIsAnimating(false);
              }, 1500);
            }
          }
        }, 1000);
      }
    }, 100);
  };

  if (currentRound.length === 0 || !currentRound[currentMatchIndex]) {
    return null;
  }

  const currentMatch = currentRound[currentMatchIndex];
  const roundNumber = Math.log2(currentRound.length * 2);
  const totalMatches = currentRound.length;

  const getRoundName = () => {
    if (currentRound.length === 1) return '🏆 결승전';
    if (currentRound.length === 2) return '🥇 준결승';
    if (currentRound.length === 4) return '🥈 8강';
    return `${currentRound.length * 2}강`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-pulse">
            ⚔️ 메뉴 배틀 토너먼트
          </h1>
          <div className="text-2xl text-yellow-300 font-bold mb-2">
            {getRoundName()}
          </div>
          <div className="text-white text-lg">
            매치 {currentMatchIndex + 1} / {totalMatches}
          </div>
        </div>

        {/* 현재 매치 */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {currentMatch.map((menu, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={isAnimating}
              className={`relative bg-white rounded-3xl shadow-2xl p-8 transition-all duration-300 transform ${
                highlightedOption === index
                  ? 'scale-110 ring-8 ring-yellow-400 animate-glow'
                  : highlightedOption === null
                  ? 'hover:scale-105 hover:shadow-yellow-400/50'
                  : 'scale-95 opacity-50'
              } ${isAnimating ? 'cursor-wait' : 'cursor-pointer'}`}
            >
              <div className="text-8xl mb-4">{menu.emoji}</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {menu.name}
              </h2>
              {menu.category && (
                <div className="inline-block bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {menu.category}
                </div>
              )}

              {highlightedOption === index && (
                <div className="absolute inset-0 flex items-center justify-center bg-yellow-400/20 rounded-3xl">
                  <div className="text-6xl animate-bounce">⭐</div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* VS 표시 */}
        <div className="text-center mb-8">
          <div className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full text-4xl font-bold shadow-lg animate-pulse">
            VS
          </div>
        </div>

        {/* 진행 상황 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-xl">토너먼트 진행</h3>
            <div className="text-yellow-300 font-bold">
              {winners.length} / {currentRound.length} 완료
            </div>
          </div>

          {/* 진행 바 */}
          <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-blue-500 h-full transition-all duration-500"
              style={{
                width: `${(winners.length / currentRound.length) * 100}%`,
              }}
            />
          </div>

          {/* 우승자 목록 */}
          {winners.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {winners.map((winner, i) => (
                <div
                  key={i}
                  className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold animate-pop-in"
                >
                  ✓ {winner.emoji} {winner.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 설명 */}
        <div className="mt-8 text-center text-white text-lg animate-pulse">
          {isAnimating ? '⏳ 선택 중...' : '👆 클릭해서 원하는 메뉴를 선택하세요!'}
        </div>
      </div>
    </div>
  );
}
